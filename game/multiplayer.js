/* BAAZIGAR – Real-Time Online Multiplayer Engine (Firebase RTDB) */
(function () {
  window.addEventListener('load', () => {
    const $ = id => document.getElementById(id);
    if (!window.firebase || !$('onlineLobbyModal')) return;

    const fbAuth = firebase.auth();
    const fbDb = firebase.database();

    const SUITS = ['♠', '♥', '♣', '♦'];
    const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
    const SUIT_NAME = s => ({ '♠': 'Hukam', '♥': 'Paan', '♦': 'Eent', '♣': 'Chidi' }[s] || s);
    const CLOCKWISE = [0, 3, 1, 2]; // Bottom(0) -> Right(3) -> Top(1) -> Left(2)
    const NEXT_SEAT = [3, 2, 0, 1];
    const nextSeat = s => NEXT_SEAT[s];

    let onlineUser = null;
    let activeRoomCode = null;
    let isOnlineActive = false;
    let isHost = false;
    let mySeat = 0;
    let targetScore = 31;
    let seatsMeta = [];
    let fullDeck = [];
    let allHands = [[], [], [], []];
    // Immutable snapshot: bot bidding must be based only on the first five cards.
    let firstFiveHands = [[], [], [], []];
    let myHand = [];
    let state = null;
    let botTimer = null;
    let animBusy = false;

    // Add "Start Online Game" button inside existing lobby info box
    let startBtn = $('startOnlineGameBtn');
    if (!startBtn && $('onlineRoomInfo')) {
      startBtn = document.createElement('button');
      startBtn.id = 'startOnlineGameBtn';
      startBtn.className = 'tool active';
      startBtn.style.cssText = 'display:none;width:100%;margin-top:10px;padding:11px;font-weight:900;';
      startBtn.textContent = '🚀 Start Online Game';
      $('onlineRoomInfo').appendChild(startBtn);
    }

    // Replace existing lobby button listeners cleanly so there is no conflict
    function resetBtn(id) {
      const oldEl = $(id);
      if (!oldEl) return null;
      const newEl = oldEl.cloneNode(true);
      oldEl.parentNode.replaceChild(newEl, oldEl);
      return newEl;
    }

    const btnCreate = resetBtn('createOnlineRoom');
    const btnJoin = resetBtn('joinOnlineRoom');
    const btnCopy = resetBtn('copyRoomCode');

    async function ensureLogin() {
      if (!fbAuth.currentUser) await fbAuth.signInAnonymously();
      onlineUser = fbAuth.currentUser;
      return onlineUser;
    }

    function getPlayerName() {
      return ($('playerNameInput')?.value || localStorage.getItem('baazigarPlayerName') || 'Player').trim().slice(0, 20);
    }

    function setErr(msg) {
      if ($('onlineError')) $('onlineError').textContent = msg || '';
    }

    // ================= CARD & RULE HELPERS =================
    function makeDeck() {
      const d = [];
      for (const s of SUITS) for (let i = 0; i < 13; i++) d.push({ s, r: RANKS[i], v: i + 2 });
      for (let i = d.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [d[i], d[j]] = [d[j], d[i]];
      }
      return d;
    }

    function sortHand(h, trump) {
      const map = { '♥': ['♣', '♦', '♠', '♥'], '♦': ['♣', '♥', '♠', '♦'], '♠': ['♦', '♣', '♥', '♠'], '♣': ['♦', '♠', '♥', '♣'] };
      const ord = (trump && map[trump]) ? map[trump] : ['♦', '♣', '♥', '♠'];
      h.sort((a, b) => ord.indexOf(a.s) - ord.indexOf(b.s) || a.v - b.v);
    }

    function getWinner(plays, trump) {
      if (!plays.length) return null;
      const led = plays[0].card.s;
      let win = plays[0];
      for (let i = 1; i < plays.length; i++) {
        const cur = plays[i], wT = win.card.s === trump, cT = cur.card.s === trump;
        if (cT && !wT) win = cur;
        else if (cT && wT && cur.card.v > win.card.v) win = cur;
        else if (!wT && !cT && cur.card.s === led && (win.card.s !== led || cur.card.v > win.card.v)) win = cur;
      }
      return win;
    }

    function legalCards(hand, trick, trump, seat = -1) {
      if (!hand.length) return [];
      if (!trick.length) return [...hand];
      const led = trick[0].card.s;
      const same = hand.filter(c => c.s === led);
      if (state && state.teamMode && seat >= 0 && trick.length) {
        const current = getWinner(trick, trump);
        const partner = seat===0?1:seat===1?0:seat===2?3:2;
        if (current && current.p===partner) {
          if (same.length) {
            const safe=same.filter(c=>c.v<=current.card.v);
            return safe.length?safe:same;
          }
          const discards=hand.filter(c=>c.s!==trump);
          if(discards.length)return [discards.reduce((a,c)=>c.v<a.v?c:a,discards[0])];
          const lowTrump=hand.filter(c=>c.s===trump).sort((a,b)=>a.v-b.v);
          return lowTrump.length?[lowTrump[0]]:[...hand];
        }
      }
      if (same.length) {
        const cut = led !== trump && trick.some(t => t.card.s === trump);
        if (cut) return same;
        const w = getWinner(trick, trump);
        const hi = same.filter(c => c.v > w.card.v);
        return hi.length ? hi : same;
      }
      const trumps = hand.filter(c => c.s === trump);
      if (trumps.length) {
        const w = getWinner(trick, trump);
        if (w.card.s === trump) {
          const big = trumps.filter(c => c.v > w.card.v);
          return big.length ? big : [...hand];
        }
        return trumps;
      }
      return [...hand];
    }

    function estimateStrength(hand, trump) {
      let pts = 0;
      for (const s of SUITS) {
        const cs = hand.filter(c => c.s === s).sort((a, b) => b.v - a.v);
        cs.forEach((c, idx) => {
          let v = ({ A: 1, K: 0.65, Q: 0.4, J: 0.2 }[c.r] || 0);
          if (idx > 0 && c.r !== 'A') v *= 0.65;
          if (s === trump) v *= 1.25;
          pts += v;
        });
        if (s === trump && cs.length >= 3) pts += (cs.length - 2) * 0.35;
      }
      return Math.max(2, Math.min(13, Math.round(pts * (hand.length >= 12 ? 0.68 : 1))));
    }


    // Bot auction decision: evaluate ONLY the five cards dealt before the color choice.
    // Scale honor strength and suit/trump length into a 5-13 run estimate.
    function estimateFiveCardRun(hand, trump) {
      if (!Array.isArray(hand) || hand.length !== 5) return 2;
      const rankPower = { A: 1.00, K: 0.68, Q: 0.42, J: 0.24, '10': 0.12 };
      let points = 0;
      const counts = { '♠': 0, '♥': 0, '♣': 0, '♦': 0 };

      for (const card of hand) counts[card.s] = (counts[card.s] || 0) + 1;

      for (const suit of SUITS) {
        const cards = hand.filter(c => c.s === suit).sort((a, b) => b.v - a.v);
        const n = cards.length;
        if (!n) continue;

        cards.forEach((card, index) => {
          let value = rankPower[card.r] || 0;
          if (card.r === 'K' && n >= 2) value += 0.10;
          if (card.r === 'Q' && n >= 3) value += 0.08;
          if (card.r === 'J' && n >= 4) value += 0.05;
          if (index > 0 && card.r !== 'A') value *= (n >= 3 ? 0.78 : 0.58);
          if (suit === trump) value *= 1.28;
          points += value;
        });

        if (suit === trump) {
          if (n >= 2) points += (n - 1) * 0.34;
          if (n >= 4) points += (n - 3) * 0.30;
        } else if (n === 1 && (cards[0].r === 'A' || cards[0].r === 'K')) {
          points += 0.08;
        }
      }

      const trumpCount = counts[trump] || 0;
      for (const suit of SUITS) {
        if (suit !== trump && counts[suit] === 0 && trumpCount >= 2) points += 0.38;
        else if (suit !== trump && counts[suit] === 1 && trumpCount >= 3) points += 0.12;
      }

      // Conservative estimate from ONLY the opening five cards.
      // Weak hands must PASS; do not automatically raise just because another
      // player has bid. 7 is the absolute auction ceiling.
      if (points < 1.00) return 0;
      return Math.max(5, Math.min(7, Math.floor(4 + points * 0.90)));
    }

    // Estimate a realistic RUN from the complete 13-card hand and the final Hukum.
    // This is intentionally separate from the opening 5-card auction estimate.
    function estimateFullHandRun(hand, trump) {
      if (!Array.isArray(hand) || hand.length !== 13) return 2;
      let expected = 0;
      const honor = { A: 1.0, K: 0.62, Q: 0.34, J: 0.16 };
      const counts = Object.fromEntries(SUITS.map(s => [s, hand.filter(c => c.s === s).length]));
      for (const suit of SUITS) {
        const cards = hand.filter(c => c.s === suit).sort((a,b) => b.v-a.v);
        const n = cards.length;
        cards.forEach((c, i) => {
          let v = honor[c.r] || 0;
          if (c.r === 'K' && n >= 2) v += 0.12;
          if (c.r === 'Q' && n >= 3) v += 0.08;
          if (i > 0 && c.r !== 'A') v *= 0.55;
          if (suit === trump) v *= 1.25;
          expected += v;
        });
        if (suit === trump && n >= 2) expected += (n - 1) * 0.38;
        if (suit !== trump && n === 0 && (counts[trump] || 0) >= 3) expected += 0.55;
      }
      // Keep bot declarations conservative; no automatic jump to 7/13.
      return Math.max(2, Math.min(13, Math.round(expected * 0.82)));
    }

    function botChooseSuit(hand) {
      let best = 'PASS', maxS = 0.85;
      for (const s of SUITS) {
        const cs = hand.filter(c => c.s === s);
        const sc = cs.reduce((a, c) => a + ({ A: 1.1, K: 0.7, Q: 0.4 }[c.r] || 0), 0) + Math.max(0, cs.length - 1) * 0.25;
        if (sc > maxS) { maxS = sc; best = s; }
      }
      return best;
    }

    function botPickCard(seat) {
      const hand = allHands[seat];
      const leg = legalCards(hand, state.trick, state.trumpSuit, seat);
      if (!leg.length) return null;
      const need = Math.max(0, state.bidTargets[seat] - state.tricksWon[seat]);
      const byLow = [...leg].sort((a, b) => a.v - b.v);
      if (!state.trick.length) return need >= hand.length ? byLow[byLow.length - 1] : byLow[0];
      const wins = leg.filter(c => getWinner([...state.trick, { p: seat, card: c }], state.trumpSuit).p === seat).sort((a, b) => a.v - b.v);
      if (need <= 0) {
        const lose = leg.filter(c => !wins.includes(c)).sort((a, b) => a.v - b.v);
        return lose.length ? lose[0] : byLow[0];
      }
      return wins.length ? wins[0] : byLow[0];
    }

    function logicalToVisual(logicalSeat) {
      const myIdx = CLOCKWISE.indexOf(mySeat);
      const sIdx = CLOCKWISE.indexOf(logicalSeat);
      return CLOCKWISE[(sIdx - myIdx + 4) % 4];
    }

    function cardHTML(c, back = false) {
      if (back) return '<div class="card back"></div>';
      const red = c.s === '♥' || c.s === '♦';
      const suitClass = c.s === '♥' ? 'hearts' : c.s === '♦' ? 'diamonds' : c.s === '♣' ? 'clubs' : 'spades';
      const rank = String(c.r), suit = c.s;
      const pipHTML = [[50,34],[50,76]].map(([x,y]) =>
        `<span class="pip-mark fixed-two-pip" style="left:${x}%;top:${y}%">${suit}</span>`
      ).join('');
      const isTrump = !!(state && state.trumpSuit && suit === state.trumpSuit);
      return `<div class="card online-two-pip-card ${red?'red':'black'} ${suitClass} rank-${rank.toLowerCase()} ${isTrump?'trump-card':''}">
        <div class="corner top-corner">${rank}<span>${suit}</span></div>
        <div class="pip-layout standard-pips fixed-two-pips">${pipHTML}</div>
      </div>`;
    }

    // ================= RENDER ONLINE STATE =================
    function renderOnline() {
      if (!isOnlineActive || !state) return;
      sortHand(myHand, state.trumpSuit);

      const seatNameEls = [
        document.querySelector('.seat.bottom .name'),
        $('botNameTop'),
        $('botNameLeft'),
        $('botNameRight')
      ];

      for (let s = 0; s < 4; s++) {
        const v = logicalToVisual(s);
        const m = seatsMeta[s];
        if (seatNameEls[v]) seatNameEls[v].textContent = m.name + (m.type === 'bot' ? ' 🤖' : '');
        if ($('score' + v)) $('score' + v).textContent = `Bol: ${state.bids[s]} | Won: ${state.tricksWon[s]}`;

        const handEl = $('hand' + v);
        if (!handEl) continue;
        handEl.innerHTML = '';

        if (v === 0) {
          const leg = (state.phase === 'play' && state.turn === mySeat) ? legalCards(myHand, state.trick, state.trumpSuit, mySeat) : [];
          myHand.forEach(c => {
            const wrap = document.createElement('div');
            wrap.innerHTML = cardHTML(c);
            const node = wrap.firstElementChild;
            if (state.trumpSuit && c.s === state.trumpSuit) node.classList.add('trump-card');
            if (state.phase === 'play' && state.turn === mySeat) {
              const isLeg = leg.some(x => x.s === c.s && x.r === c.r);
              node.classList.add(isLeg ? 'legal' : 'illegal');
              node.onclick = () => {
                if (isLeg && !animBusy) sendAction({ type: 'play', card: c });
              };
            }
            handEl.appendChild(node);
          });
        } else {
          const cnt = state.handCounts[s] || 0;
          handEl.dataset.count = String(cnt);
          // Three overlapping backs are enough to identify the opponent's hand;
          // the badge above shows the actual remaining card count.
          for (let i = 0; i < Math.min(3, cnt); i++) {
            const wrap = document.createElement('div');
            wrap.innerHTML = cardHTML(null, true);
            handEl.appendChild(wrap.firstElementChild);
          }
        }
      }

      // Render Center Trick
      for (let s = 0; s < 4; s++) {
        const v = logicalToVisual(s);
        const t = (state.trick || []).find(x => x.p === s);
        if ($('slot' + v)) $('slot' + v).innerHTML = t ? cardHTML(t.card) : '';
      }

      // Scoreboard: Team Mode must use the same two-team summary as Offline Team.
      if ($('scoreboardBody')) {
        if (state.teamMode) {
          const teamRows = [
            { id: 0, seats: [0, 1], label: `Team A (${seatsMeta[0].name} + ${seatsMeta[1].name})` },
            { id: 1, seats: [2, 3], label: `Team B (${seatsMeta[2].name} + ${seatsMeta[3].name})` }
          ];
          $('scoreboardBody').innerHTML = teamRows.map(team => {
            const [a, b] = team.seats;
            const runA = Number(state.bidTargets?.[a]) || 0;
            const runB = Number(state.bidTargets?.[b]) || 0;
            const teamBol = runA + runB;
            const teamWon = (Number(state.tricksWon?.[a]) || 0) + (Number(state.tricksWon?.[b]) || 0);
            const teamScore = Number(state.totalScores?.[a]) || Number(state.totalScores?.[b]) || 0;
            const isCurrent = state.phase === 'play' && team.seats.includes(state.turn);
            return `<tr class="${isCurrent ? 'current' : ''}">
              <td class="player-name">${team.label}</td>
              <td><strong>${teamBol}</strong></td>
              <td><strong>${seatsMeta[a].name}: ${runA} + ${seatsMeta[b].name}: ${runB}</strong></td>
              <td><strong>${teamWon}</strong></td>
              <td>${teamScore}</td>
            </tr>`;
          }).join('');
        } else {
          $('scoreboardBody').innerHTML = seatsMeta.map((m, s) =>
            `<tr class="${state.phase === 'play' && state.turn === s ? 'current' : ''}">
              <td class="player-name">${m.name}</td>
              <td><strong>Bol: ${state.bids[s]}</strong></td>
              <td><strong>Won: ${state.tricksWon[s]}</strong></td>
              <td>${state.totalScores[s]}</td>
            </tr>`
          ).join('');
        }
      }

      // Trump Marker & Status
      const tm = $('topTrumpMarker');
      if (tm) {
        if (state.trumpSuit) { tm.textContent = `${state.trumpSuit} ${SUIT_NAME(state.trumpSuit)}`; tm.style.display = 'block'; }
        else tm.style.display = 'none';
      }
      if ($('status')) {
        const trickNum = Math.min(13, 13 - (state.handCounts[mySeat] || 0) + 1);
        $('status').innerHTML = `ONLINE ROUND ${state.round} <small>${state.notice || ('Trick ' + trickNum + '/13')}</small>`;
      }

      // Bidding Modal
      if ((state.phase === 'bid1' || state.phase === 'bid2' || state.phase === 'bid3' || state.phase === 'teamBid') && state.turn === mySeat) {
        openOnlineBidModal();
      } else if ($('bidModal')) {
        $('bidModal').classList.remove('show');
      }
    }

    function openOnlineBidModal() {
      const modal = $('bidModal');
      const content = $('bidStageContent');
      const btn = resetBtn('confirmBidBtn');
      if (!modal || !content || !btn) return;

      let selSuit = null, passed = false, selRun = null;
      let finalHukumSuit = state.trumpSuit || '♠';
      let finalHukumBid = null;
      let hukumConfirmed = false;

      btn.disabled = true;
      btn.style.display = 'none';

      const dialog = modal.querySelector('.dialog');
      const title = $('bidTitle');
      const desc = $('bidDescription');
      const preview = $('bidPreview');

      if (state.phase === 'teamBid') {
        if (dialog) dialog.classList.add('run-choice-compact');
        if (title) title.style.display = 'none';
        if (desc) desc.style.display = 'none';
        content.innerHTML = `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:start">
            <section class="bid-panel" style="text-align:center">
              <h3>TEAM RUN • 0–13</h3>
              <div class="bid-number-grid" style="grid-template-columns:repeat(4,1fr)">
                ${Array.from({length:14},(_,n)=>`<button type="button" class="tool online-team-run" data-val="${n}">${n}</button>`).join('')}
              </div>
              <button class="tool" id="confirmTeamRun" style="width:100%;margin-top:8px">Confirm Run</button>
            </section>
            <section class="bid-panel" style="text-align:center">
              <h3>FINAL HUKUM • 10–13</h3>
              <div class="bid-color-grid" style="grid-template-columns:1fr 1fr">
                ${[['♠','Hukam'],['♥','Paan'],['♦','Eent'],['♣','Chidi']].map(([su,n])=>`<button class="tool team-hukum-suit" data-suit="${su}">${su} ${n}</button>`).join('')}
              </div>
              <div class="bid-number-grid" style="grid-template-columns:repeat(4,1fr);margin-top:7px">
                ${[10,11,12,13].map(n=>`<button class="tool team-hukum-number" data-val="${n}">${n}</button>`).join('')}
              </div>
              <button class="tool" id="confirmTeamHukum" style="width:100%;margin-top:8px">Confirm Hukum</button>
            </section>
          </div>`;
        let teamRun=null, teamSuit=null, teamHukum=null;
        content.querySelectorAll('.online-team-run').forEach(b=>b.onclick=()=>{
          teamRun=Number(b.dataset.val);
          content.querySelectorAll('.online-team-run').forEach(x=>x.classList.toggle('active',x===b));
        });
        content.querySelectorAll('.team-hukum-suit').forEach(b=>b.onclick=()=>{
          teamSuit=b.dataset.suit;
          content.querySelectorAll('.team-hukum-suit').forEach(x=>x.classList.toggle('active',x===b));
        });
        content.querySelectorAll('.team-hukum-number').forEach(b=>b.onclick=()=>{
          teamHukum=Number(b.dataset.val);
          content.querySelectorAll('.team-hukum-number').forEach(x=>x.classList.toggle('active',x===b));
        });
        $('confirmTeamRun').onclick=()=>{
          if(teamRun===null){if(preview)preview.textContent='0–13 mein Run chunein.';return;}
          modal.classList.remove('show');
          sendAction({type:'teamBid',mode:'run',run:teamRun});
        };
        $('confirmTeamHukum').onclick=()=>{
          if(!teamSuit||teamHukum===null){if(preview)preview.textContent='Hukum rang aur 10–13 chunein.';return;}
          modal.classList.remove('show');
          sendAction({type:'teamBid',mode:'hukum',hukumSuit:teamSuit,run:teamHukum});
        };
      } else if (state.phase === 'bid1') {
        if (dialog) dialog.classList.remove('run-choice-compact');
        if (title) title.style.display = '';
        if (desc) desc.style.display = '';
        const highest = Number(state.highestColorBid) || 0;
        const minBid = Math.max(5, highest + 1);
        title.textContent = 'Step 1: Rang aur Bol Chunein';
        desc.textContent = highest > 0
          ? `Pichhli boli ${highest} hai. Ab ${minBid}–7 ya PASS chunein.`
          : 'Pehle 5 patte dekhkar Rang aur 5–7 ki boli chunein.';
        content.innerHTML = `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">
            <button class="tool stage1-suit" data-suit="♠">♠ Hukam</button>
            <button class="tool stage1-suit" data-suit="♥">♥ Paan</button>
            <button class="tool stage1-suit" data-suit="♦">♦ Eent</button>
            <button class="tool stage1-suit" data-suit="♣">♣ Chidi</button>
          </div>
          <div style="font-weight:800;margin:8px 0">Bol Number (${minBid}–7)</div>
          <div id="colorBidNumbers" style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:10px">
            ${Array.from({length:Math.max(0,8-minBid)},(_,i)=>minBid+i).map(n=>`<button type="button" class="tool stage1-number" data-bid="${n}">${n}</button>`).join('')}
          </div>
          <button class="tool" id="onlinePass1" style="width:100%">PASS</button>`;
        content.querySelectorAll('.stage1-suit').forEach(b => b.onclick = () => {
          selSuit = b.dataset.suit;
          content.querySelectorAll('.stage1-suit').forEach(x => x.classList.toggle('active', x === b));
          updateColorConfirm();
        });
        content.querySelectorAll('.stage1-number').forEach(b => b.onclick = () => {
          selRun = Number(b.dataset.bid);
          content.querySelectorAll('.stage1-number').forEach(x => x.classList.toggle('active', x === b));
          updateColorConfirm();
        });
        function updateColorConfirm() {
          passed = false;
          $('onlinePass1').classList.remove('active');
          btn.disabled = !(selSuit && selRun);
          btn.style.display = (selSuit && selRun) ? 'block' : 'none';
          btn.textContent = selSuit && selRun ? `Confirm ${SUIT_NAME(selSuit)} – ${selRun}` : 'Rang aur Number chunein';
          if (preview) preview.textContent = selSuit && selRun
            ? `${SUIT_NAME(selSuit)} – ${selRun} Run ki boli`
            : 'Pehle Rang aur number dono chunein';
        }
        $('onlinePass1').onclick = () => {
          passed = true; selSuit = null; selRun = null;
          content.querySelectorAll('.stage1-suit,.stage1-number').forEach(x => x.classList.remove('active'));
          $('onlinePass1').classList.add('active');
          if (preview) preview.textContent = 'PASS selected';
          btn.disabled = false;
          btn.style.display = 'block';
          btn.textContent = 'Confirm PASS';
        };
        btn.onclick = () => {
          modal.classList.remove('show');
          sendAction({ type: 'bid1', choice: passed ? 'PASS' : selSuit, bid: passed ? 0 : selRun });
        };
      } else if (state.phase === 'bid3') {
        if (dialog) dialog.classList.add('run-choice-compact');
        if (title) title.style.display = 'none';
        if (desc) desc.style.display = 'none';
        const finalSuit = state.trumpSuit || '♠';
        content.innerHTML = `
          <section class="bid-panel" style="text-align:center;width:100%;box-sizing:border-box">
            <h3>FINAL HUKUM • RUN DOBARA CHUNEIN</h3>
            <div style="margin:7px 0 10px;padding:10px 8px;border:2px solid #d4a84d;border-radius:12px;background:linear-gradient(135deg,#fff8e7,#fff0c9);color:#173d5d;font-size:17px;font-weight:900">
              ${finalSuit} ${SUIT_NAME(finalSuit)} FINAL HUKUM
            </div>
            <div style="font-size:13px;font-weight:800;margin-bottom:8px">Aapki pehle wali RUN boli purane rang par thi. Ab final Hukum ke hisaab se 13 cards dekhkar RUN chunein.</div>
            <div class="bid-number-grid" style="grid-template-columns:repeat(4,1fr)">
              ${Array.from({length:12},(_,i)=>i+2).map(n=>`<button type="button" class="tool final-rebid-number" data-val="${n}">${n}</button>`).join('')}
            </div>
            <button type="button" class="tool" id="confirmFinalRebid" style="width:100%;margin-top:10px">Confirm Final RUN</button>
          </section>`;
        let finalRun = null;
        content.querySelectorAll('.final-rebid-number').forEach(b=>b.onclick=()=>{
          finalRun=Number(b.dataset.val);
          content.querySelectorAll('.final-rebid-number').forEach(x=>x.classList.toggle('active',x===b));
          if(preview) preview.textContent=`Final Hukum ${SUIT_NAME(finalSuit)} • RUN ${finalRun}`;
        });
        $('confirmFinalRebid').onclick=()=>{
          if(finalRun===null){if(preview)preview.textContent='Final Hukum ke hisaab se RUN chunein.';return;}
          modal.classList.remove('show');
          sendAction({type:'bid3',run:finalRun});
        };
      } else {
        if (dialog) dialog.classList.add('run-choice-compact');
        if (title) title.style.display = 'none';
        if (desc) desc.style.display = 'none';

        const isChooser = state.colorChooser === mySeat;
        const chooserName = state.colorChooser >= 0
          ? (seatsMeta[state.colorChooser]?.name || 'Player')
          : 'किसी ने नहीं';
        const minRun = isChooser ? Math.max(5, Number(state.highestColorBid) || 5) : 2;
        const headerText = isChooser ? 'तुमने Rang चुना है' : `रंग चुनने वाला: ${chooserName}`;
        const trumpText = state.trumpSuit ? `${state.trumpSuit} ${SUIT_NAME(state.trumpSuit)}` : 'Default Hukam';

        if (isChooser) {
          // Rang chooser gets ONLY the Run table and must honour the winning opening bid.
          content.innerHTML = `
            <section class="bid-panel" style="text-align:center;width:100%;box-sizing:border-box">
              <h3>FINAL RUN • AAPKI 13-CARD HAND</h3>
              <div style="margin:7px 0 10px;padding:10px 8px;border:2px solid #d4a84d;border-radius:12px;background:linear-gradient(135deg,#fff8e7,#fff0c9);color:#173d5d;font-size:14px;font-weight:800;line-height:1.45">
                <div>${headerText}</div>
                <div style="font-size:22px;margin-top:4px">${trumpText}</div>
                <div style="font-size:12px;margin-top:4px">Aapki winning boli ${minRun} hai. Run ${minRun}–13 mein se chunein.</div>
              </div>
              <div class="bid-number-grid" style="grid-template-columns:repeat(4,1fr)">
                ${Array.from({length:14-minRun},(_,i)=>i+minRun).map(n=>`<button type="button" class="tool online-run-number" data-val="${n}">${n}</button>`).join('')}
              </div>
              <button type="button" class="tool" id="confirmOnlineRun" style="width:100%;margin-top:10px">Confirm Run</button>
            </section>`;
          content.querySelectorAll('.online-run-number').forEach(b => b.onclick = () => {
            selRun = Number(b.dataset.val);
            content.querySelectorAll('.online-run-number').forEach(x => x.classList.toggle('active', x === b));
            if (preview) preview.textContent = `Aapka pehla Run ${selRun} confirm karein.`;
          });
          $('confirmOnlineRun').onclick = () => {
            if (selRun === null || selRun < minRun || selRun > 13) {
              if (preview) preview.textContent = `Aapko kam se kam ${minRun} Run chunna hoga.`;
              return;
            }
            modal.classList.remove('show');
            sendAction({ type: 'bid2', mode: 'run', run: selRun });
          };
        } else {
          // Other players choose exactly ONE independent table: Run OR Hukum Color.
          content.innerHTML = `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start">
              <section class="bid-panel" style="text-align:center">
                <h3>RUN • 2–13</h3>
                <div style="margin:7px 0;padding:9px;border:2px solid #d4a84d;border-radius:10px;background:#fff5dc;color:#173d5d;font-weight:800">${headerText}<br><span style="font-size:18px">${trumpText}</span></div>
                <div class="bid-number-grid" style="grid-template-columns:repeat(4,1fr)">
                  ${Array.from({length:12},(_,i)=>i+2).map(n=>`<button type="button" class="tool online-run-number" data-val="${n}">${n}</button>`).join('')}
                </div>
                <button type="button" class="tool" id="confirmOnlineRun" style="width:100%;margin-top:8px">Choose RUN</button>
              </section>
              <section class="bid-panel" style="text-align:center">
                <h3>HUKUM COLOR • 10–13</h3>
                <div class="bid-color-grid" style="grid-template-columns:1fr 1fr">
                  ${[['♠','Hukam'],['♥','Paan'],['♦','Eent'],['♣','Chidi']].map(([su,n])=>`<button type="button" class="tool final-hukum-suit" data-suit="${su}">${su} ${n}</button>`).join('')}
                </div>
                <div class="bid-number-grid" style="grid-template-columns:repeat(4,1fr);margin-top:8px">
                  ${[10,11,12,13].map(n=>`<button type="button" class="tool final-hukum-number" data-val="${n}">${n}</button>`).join('')}
                </div>
                <button type="button" class="tool" id="confirmOnlineHukum" style="width:100%;margin-top:8px">Choose Hukum Color</button>
              </section>
            </div>`;

          content.querySelectorAll('.online-run-number').forEach(b=>b.onclick=()=>{
            selRun=Number(b.dataset.val);
            content.querySelectorAll('.online-run-number').forEach(x=>x.classList.toggle('active',x===b));
            if(preview) preview.textContent=`Aapne ${selRun} Run chuna. Sirf RUN option confirm hoga.`;
          });
          content.querySelectorAll('.final-hukum-suit').forEach(b=>b.onclick=()=>{
            finalHukumSuit=b.dataset.suit;
            content.querySelectorAll('.final-hukum-suit').forEach(x=>x.classList.toggle('active',x===b));
            if(preview) preview.textContent=`${SUIT_NAME(finalHukumSuit)} rang chuna. Ab 10–13 mein se number chunein.`;
          });
          content.querySelectorAll('.final-hukum-number').forEach(b=>b.onclick=()=>{
            finalHukumBid=Number(b.dataset.val);
            content.querySelectorAll('.final-hukum-number').forEach(x=>x.classList.toggle('active',x===b));
            if(preview) preview.textContent=`Hukum Color ${finalHukumBid} chuna. Confirm karein.`;
          });
          $('confirmOnlineRun').onclick=()=>{
            if(selRun===null){if(preview)preview.textContent='Pehle RUN table mein 2–13 ka number chunein.';return;}
            modal.classList.remove('show');
            sendAction({type:'bid2',mode:'run',run:selRun});
          };
          $('confirmOnlineHukum').onclick=()=>{
            if(!finalHukumSuit){if(preview)preview.textContent='Pehle Hukum Color ka rang chunein.';return;}
            if(finalHukumBid===null){if(preview)preview.textContent='Ab Hukum Color ka 10–13 number chunein.';return;}
            // The 10–13 Hukum Color table is also this player's RUN bid.
            // Confirming it completes both Hukum and RUN; do not open a second 2–13 table.
            const chosenSuit = finalHukumSuit;
            const chosenHukumBid = finalHukumBid;
            modal.classList.remove('show');
            sendAction({
              type:'bid2', mode:'hukum', hukumSuit:chosenSuit,
              hukumBid:chosenHukumBid, run:chosenHukumBid
            });
          };
        }
      }
      modal.classList.add('show');
    }

    // ================= HOST-AUTHORITATIVE ENGINE =================
    function sendAction(act) {
      act.seat = mySeat;
      if (isHost) handleHostAction(act);
      else fbDb.ref(`rooms/${activeRoomCode}/actions`).push({ ...act, uid: onlineUser.uid, ts: Date.now() });
    }

    function pushState() {
      if (!isHost || !activeRoomCode) return;
      const updates = {};
      updates[`rooms/${activeRoomCode}/state`] = state;
      seatsMeta.forEach((m, s) => {
        if (m.type === 'human' && m.uid) updates[`rooms/${activeRoomCode}/privateHands/${m.uid}`] = allHands[s];
      });
      fbDb.ref().update(updates).catch(console.error);
    }

    function hostStartRound() {
      clearTimeout(botTimer);
      fullDeck = makeDeck();
      allHands = [fullDeck.slice(0, 5), fullDeck.slice(5, 10), fullDeck.slice(10, 15), fullDeck.slice(15, 20)];
      firstFiveHands = allHands.map(h => h.map(c => ({ ...c })));
      allHands.forEach(h => sortHand(h, null));
      const order = [state.roundStarter];
      for (let i = 1; i < 4; i++) order.push(nextSeat(order[i - 1]));

      if (state.teamMode) {
        allHands = [fullDeck.slice(0,13), fullDeck.slice(13,26), fullDeck.slice(26,39), fullDeck.slice(39,52)];
        allHands.forEach(h => sortHand(h, state.trumpSuit || '♠'));
        state.phase = 'teamBid';
        state.trumpSuit = state.trumpSuit || '♠';
        state.colorChooser = -1;
        state.leadPlayer = -1;
        state.hukumLeadPlayer = -1;
        state.bidTargets = [0,0,0,0];
        state.bids = ['-','-','-','-'];
        state.tricksWon = [0,0,0,0];
        state.trick = [];
        state.handCounts = [13,13,13,13];
        state.teamBidIndex = 0;
        const aScore = (state.totalScores[0]||0) + (state.totalScores[1]||0);
        const bScore = (state.totalScores[2]||0) + (state.totalScores[3]||0);
        const first = aScore >= bScore ? [1,0] : [2,3];
        const second = aScore >= bScore ? [2,3] : [1,0];
        state.teamBidOrder = [...first,...second];
        state.turn = state.teamBidOrder[0];
        state.notice = `${seatsMeta[state.turn].name} pehle Team Run bolega.`;
        myHand = [...allHands[mySeat]];
        pushState(); renderOnline(); scheduleBot();
        return;
      }

      state.phase = 'bid1';
      state.trumpSuit = null;
      state.colorChooser = -1;
      state.leadPlayer = -1;
      state.hukumLeadPlayer = -1;
      state.hukumWinningBid = 0;
      state.hukumWinnerBidIndex = -1;
      state.bid3Order = [];
      state.bid3Index = 0;
      state.highestColorBid = 0;
      state.roundScored = false;
      state.colorBidPasses = 0;
      state.colorBidLastRaiser = -1;
      state.bid2Order = order.slice();
      state.bidModes = [null, null, null, null];
      state.hukumChoices = [null, null, null, null];
      state.bidOrder = order;
      state.bidIndex = 0;
      state.turn = order[0];
      state.bids = ['-', '-', '-', '-'];
      state.bidTargets = [0, 0, 0, 0];
      state.tricksWon = [0, 0, 0, 0];
      state.trick = [];
      state.handCounts = [5, 5, 5, 5];
      state.notice = `${seatsMeta[state.turn].name} Hukum chun raha hai...`;

      myHand = [...allHands[mySeat]];
      pushState(); renderOnline(); scheduleBot();
    }

    function handleHostAction(act) {
      if (!state || act.seat !== state.turn || animBusy) return;

      if (state.phase === 'teamBid' && act.type === 'teamBid') {
        const run = Number(act.run);
        if (!Number.isInteger(run) || run < 0 || run > 13) return;
        const partner = (act.seat === 0 ? 1 : act.seat === 1 ? 0 : act.seat === 2 ? 3 : 2);
        if (act.mode === 'hukum') {
          if (!SUITS.includes(act.hukumSuit) || run < 10 || run > 13) return;
          state.trumpSuit = act.hukumSuit;
          state.bidTargets[act.seat] = run;
          state.bids[act.seat] = `Hukum ${act.hukumSuit} • Run ${run}`;
          state.bidTargets[partner] = 0;
          state.bids[partner] = '0 (Partner Hukum)';
          state.hukumLeadPlayer = act.seat;
          allHands.forEach(h=>sortHand(h,state.trumpSuit));
        } else {
          state.bidTargets[act.seat] = run;
          state.bids[act.seat] = `Run: ${run}`;
        }
        state.teamBidIndex = (Number(state.teamBidIndex)||0)+1;
        while(state.teamBidIndex < state.teamBidOrder.length &&
          state.bids[state.teamBidOrder[state.teamBidIndex]] !== '-') state.teamBidIndex++;
        if (state.teamBidIndex >= state.teamBidOrder.length) {
          const a = state.bidTargets[0]+state.bidTargets[1];
          const b = state.bidTargets[2]+state.bidTargets[3];
          state.phase='play';
          state.leadPlayer=state.hukumLeadPlayer>=0?state.hukumLeadPlayer:state.roundStarter;
          state.turn=state.leadPlayer;
          state.notice=`Team A Run ${a} • Team B Run ${b}`;
        } else {
          state.turn=state.teamBidOrder[state.teamBidIndex];
          state.notice=`${seatsMeta[state.turn].name} apni Team Run bolega.`;
        }
        myHand=[...allHands[mySeat]];
        pushState();renderOnline();scheduleBot();
        return;
      }

      if (state.phase === 'bid1' && act.type === 'bid1') {
        if (act.choice !== 'PASS') {
          const minBid = Math.max(5, (Number(state.highestColorBid) || 0) + 1);
          const bid = Math.max(minBid, Math.min(7, Number(act.bid) || minBid));
          state.highestColorBid = bid;
          state.bids[act.seat] = String(bid); // show bid number only; keep selected suit hidden in the bid display
          state.bidTargets[act.seat] = bid;
          state.colorChooser = act.seat;
          state.trumpSuit = act.choice;
          state.colorBidLastRaiser = act.seat;
          state.colorBidPasses = 0;
        } else {
          state.colorBidPasses = (Number(state.colorBidPasses) || 0) + 1;
        }

        // After a raise, all other seats get a chance to overcall.
        // Three consecutive passes end the auction after a bid;
        // four passes end it when nobody opened.
        const passesNeeded = state.highestColorBid > 0 ? 3 : 4;
        // A legal bid of 7 wins immediately: no higher bid is permitted.
        if (state.highestColorBid >= 7 || state.colorBidPasses >= passesNeeded) {
          if (state.highestColorBid <= 0) {
            state.colorChooser = -1;
            state.trumpSuit = '♠';
          }
          dealRestAndBid2();
        } else {
          state.bidIndex = (Number(state.bidIndex) + 1) % 4;
          state.turn = state.bidOrder[state.bidIndex];
          state.notice = state.highestColorBid > 0
            ? `${seatsMeta[state.turn].name} ki baari: ${state.highestColorBid + 1}–13 ya PASS`
            : `${seatsMeta[state.turn].name} Rang aur 5–13 ki boli chunein`;
          pushState(); renderOnline(); scheduleBot();
        }
        return;
      }

      if (state.phase === 'bid2' && act.type === 'bid2') {
        const isChooser = state.colorChooser === act.seat;
        const run = Number(act.run);
        const minR = isChooser ? Math.max(5, Number(state.highestColorBid) || 5) : 2;
        if (!Number.isInteger(run) || run < minR || run > 13) return;

        if (act.mode === 'hukum' && !isChooser) {
          const suitOK = SUITS.includes(act.hukumSuit);
          const hukumBid = Number(act.hukumBid);
          if (!suitOK || !Number.isInteger(hukumBid) || hukumBid < 10 || hukumBid > 13 || run !== hukumBid) return;
          state.hukumChoices[act.seat] = { suit: act.hukumSuit, bid: hukumBid };
          state.bidModes[act.seat] = 'hukum+run';
          // The selected 10–13 Hukum number is also this player's RUN bid.
          state.bidTargets[act.seat] = hukumBid;
          state.bids[act.seat] = `Hukum ${act.hukumSuit} ${hukumBid} • Run: ${hukumBid}`;
          // Highest Hukum number wins. Any earlier RUN bids are invalidated
          // because they were declared before this final Hukum was known.
          if (hukumBid > (Number(state.hukumWinningBid) || 0)) {
            state.hukumWinningBid = hukumBid;
            state.trumpSuit = act.hukumSuit;
            state.hukumLeadPlayer = act.seat;
            state.hukumWinnerBidIndex = state.bidIndex;
          }
        } else {
          state.bidModes[act.seat] = 'run';
          state.bidTargets[act.seat] = run;
          state.bids[act.seat] = `Run: ${run}`;
        }

        state.bidIndex++;
        if (state.bidIndex >= 4) {
          // If a Hukum Color bid was selected after earlier players had
          // declared RUN, those earlier players must re-declare under the
          // winning Hukum. Later players already bid after that Hukum was set.
          const winnerIndex = Number(state.hukumWinnerBidIndex);
          const reBidSeats = winnerIndex > 0
            ? state.bid2Order.slice(0, winnerIndex).filter(seat => seat !== state.hukumLeadPlayer)
            : [];
          if (reBidSeats.length) {
            state.phase = 'bid3';
            state.bid3Order = reBidSeats;
            state.bid3Index = 0;
            for (const seat of reBidSeats) {
              state.bidTargets[seat] = 0;
              state.bids[seat] = '-';
              state.bidModes[seat] = 'run-final';
            }
            state.turn = state.bid3Order[0];
            state.notice = `${seatsMeta[state.turn].name} final Hukum ${SUIT_NAME(state.trumpSuit)} mein RUN dobara batayega.`;
          } else {
            state.phase = 'play';
            state.leadPlayer = state.hukumLeadPlayer >= 0
              ? state.hukumLeadPlayer
              : (state.colorChooser >= 0 ? state.colorChooser : state.roundStarter);
            state.turn = state.leadPlayer;
            state.notice = `${seatsMeta[state.turn].name} pehla card dalega.`;
          }
        } else {
          state.turn = state.bid2Order[state.bidIndex];
          state.notice = `${seatsMeta[state.turn].name} apni bidding complete kar raha hai...`;
        }
        allHands.forEach(h => sortHand(h, state.trumpSuit));
        myHand = [...allHands[mySeat]];
        pushState(); renderOnline(); scheduleBot();
        return;
      }

      if (state.phase === 'bid3' && act.type === 'bid3') {
        const run = Number(act.run);
        if (!Number.isInteger(run) || run < 2 || run > 13) return;
        state.bidTargets[act.seat] = run;
        state.bids[act.seat] = `Run: ${run} (${SUIT_NAME(state.trumpSuit)} final Hukum)`;
        state.bidIndex = (Number(state.bidIndex) || 0) + 1;
        state.bid3Index = (Number(state.bid3Index) || 0) + 1;
        if (state.bid3Index >= state.bid3Order.length) {
          state.phase = 'play';
          state.leadPlayer = state.hukumLeadPlayer >= 0
            ? state.hukumLeadPlayer
            : (state.colorChooser >= 0 ? state.colorChooser : state.roundStarter);
          state.turn = state.leadPlayer;
          state.notice = `${seatsMeta[state.turn].name} pehla card dalega.`;
        } else {
          state.turn = state.bid3Order[state.bid3Index];
          state.notice = `${seatsMeta[state.turn].name} final Hukum mein RUN dobara batayega.`;
        }
        pushState(); renderOnline(); scheduleBot();
        return;
      }

      if (state.phase === 'play' && act.type === 'play') {
        const hand = allHands[act.seat];
        const cObj = hand.find(c => c.s === act.card.s && c.r === act.card.r);
        if (!cObj) return;
        const leg = legalCards(hand, state.trick, state.trumpSuit, act.seat);
        if (!leg.some(c => c.s === cObj.s && c.r === cObj.r)) return;

        allHands[act.seat] = hand.filter(c => !(c.s === cObj.s && c.r === cObj.r));
        state.handCounts[act.seat] = allHands[act.seat].length;
        state.trick.push({ p: act.seat, card: cObj });
        myHand = [...allHands[mySeat]];

        if (state.trick.length < 4) {
          state.turn = nextSeat(act.seat);
          state.notice = `${seatsMeta[state.turn].name} ki baari hai`;
          pushState(); renderOnline(); scheduleBot();
        } else {
          animBusy = true;
          pushState(); renderOnline();
          setTimeout(() => {
            const win = getWinner(state.trick, state.trumpSuit).p;
            state.tricksWon[win]++;
            state.trick = [];
            state.turn = win;
            state.notice = `${seatsMeta[win].name} ne haath jeeta!`;
            animBusy = false;
            if (state.handCounts[0] === 0) hostFinishRound();
            else { pushState(); renderOnline(); scheduleBot(); }
          }, 1100);
        }
      }
    }

    function dealRestAndBid2() {
      allHands[0].push(...fullDeck.slice(20, 28));
      allHands[1].push(...fullDeck.slice(28, 36));
      allHands[2].push(...fullDeck.slice(36, 44));
      allHands[3].push(...fullDeck.slice(44, 52));
      allHands.forEach(h => sortHand(h, state.trumpSuit));
      state.handCounts = [13, 13, 13, 13];
      state.phase = 'bid2';
      state.leadPlayer = state.colorChooser >= 0 ? state.colorChooser : state.roundStarter;
      state.hukumLeadPlayer = -1;
      state.bid2Order = state.colorChooser >= 0
        ? [state.colorChooser, ...state.bidOrder.filter(seat => seat !== state.colorChooser)]
        : state.bidOrder.slice();
      state.bidIndex = 0;
      state.turn = state.bid2Order[0];
      state.notice = state.colorChooser >= 0
        ? `${seatsMeta[state.turn].name} ne Rang chuna tha; sabse pehle apna Run batayega.`
        : `Hukum: ${SUIT_NAME(state.trumpSuit)} • ${seatsMeta[state.turn].name} apni bidding table choose karega...`;
      myHand = [...allHands[mySeat]];
      pushState(); renderOnline(); scheduleBot();
    }

    function hostFinishRound() {
      // Guard against duplicate scoring if the last-trick callback fires more than once.
      if (!isHost || !state || state.roundScored) return;
      state.roundScored = true;
      if (state.teamMode) {
        const aBid=(Number(state.bidTargets[0])||0)+(Number(state.bidTargets[1])||0);
        const bBid=(Number(state.bidTargets[2])||0)+(Number(state.bidTargets[3])||0);
        const aWon=(Number(state.tricksWon[0])||0)+(Number(state.tricksWon[1])||0);
        const bWon=(Number(state.tricksWon[2])||0)+(Number(state.tricksWon[3])||0);
        const aOld=Math.max(Number(state.totalScores[0])||0,Number(state.totalScores[1])||0);
        const bOld=Math.max(Number(state.totalScores[2])||0,Number(state.totalScores[3])||0);
        const aNew=aOld+(aWon>=aBid?aBid:-aBid);
        const bNew=bOld+(bWon>=bBid?bBid:-bBid);
        state.totalScores=[aNew,aNew,bNew,bNew];
        const teamWinner=aNew>=state.targetScore?0:(bNew>=state.targetScore?2:-1);
        state.phase=teamWinner>=0?'gameOver':'roundOver';
        state.lastWinner=teamWinner;
        pushState();renderOnline();showResultModal(teamWinner);
        if(teamWinner<0)setTimeout(()=>{$('modal')?.classList.remove('show');state.round++;state.roundStarter=nextSeat(state.roundStarter);hostStartRound();},3500);
        return;
      }
      for (let s = 0; s < 4; s++) {
        const target = Number(state.bidTargets[s]) || 0;
        const won = Number(state.tricksWon[s]) || 0;
        if (target <= 0) continue;
        // A bid succeeds when the player makes at least the declared number of runs.
        state.totalScores[s] += (won >= target) ? target : -target;
      }
      const winIdx = state.totalScores.findIndex(sc => sc >= state.targetScore);
      state.phase = winIdx >= 0 ? 'gameOver' : 'roundOver';
      state.lastWinner = winIdx;
      pushState(); renderOnline(); showResultModal(winIdx);
      if (winIdx < 0) {
        setTimeout(() => {
          $('modal')?.classList.remove('show');
          state.round++;
          state.roundStarter = nextSeat(state.roundStarter);
          hostStartRound();
        }, 3500);
      }
    }

    function showResultModal(winIdx) {
      if (state.teamMode) {
        const aBid=(Number(state.bidTargets[0])||0)+(Number(state.bidTargets[1])||0);
        const bBid=(Number(state.bidTargets[2])||0)+(Number(state.bidTargets[3])||0);
        const aWon=(Number(state.tricksWon[0])||0)+(Number(state.tricksWon[1])||0);
        const bWon=(Number(state.tricksWon[2])||0)+(Number(state.tricksWon[3])||0);
        const lines=`Team A (${seatsMeta[0].name} + ${seatsMeta[1].name}): Run ${aBid}, Won ${aWon}, Total <b>${state.totalScores[0]}</b><br>Team B (${seatsMeta[2].name} + ${seatsMeta[3].name}): Run ${bBid}, Won ${bWon}, Total <b>${state.totalScores[2]}</b>`;
        $('modalTitle').textContent = winIdx >= 0 ? '🏆 Team Game Winner!' : `Round ${state.round} Complete`;
        $('modalText').innerHTML = (winIdx >= 0 ? `<h3>शाबाश! Team ${winIdx===0?'A':'B'} Jeet Gayi! 🎉</h3><br>` : '') + lines;
      } else {
        const lines = seatsMeta.map((m, s) => `${m.name}: Bol ${state.bidTargets[s]}, Won ${state.tricksWon[s]} → Total: <b>${state.totalScores[s]}</b>`).join('<br>');
        $('modalTitle').textContent = winIdx >= 0 ? '🏆 Game Winner!' : `Round ${state.round} Complete`;
        $('modalText').innerHTML = (winIdx >= 0 ? `<h3>शाबाश! ${seatsMeta[winIdx].name} Jeet Gaye! 🎉</h3><br>` : '') + lines;
      }
      $('modal').classList.add('show');
    }

    function scheduleBot() {
      clearTimeout(botTimer);
      if (!isHost || animBusy || !state) return;
      if (seatsMeta[state.turn]?.type !== 'bot') return;
      botTimer = setTimeout(() => {
        const s = state.turn;
        if (state.phase === 'teamBid') {
          const run = Math.max(0, Math.min(13, estimateFullHandRun(allHands[s], state.trumpSuit || '♠')));
          handleHostAction({type:'teamBid',seat:s,mode:'run',run});
        }
        else if (state.phase === 'bid1') {
          const openingFive = firstFiveHands[s];
          const highest = Number(state.highestColorBid) || 0;
          const minBid = Math.max(5, highest + 1);
          let bestSuit = null;
          let bestEstimate = 0;
          for (const suit of SUITS) {
            const estimate = estimateFiveCardRun(openingFive, suit);
            if (estimate > bestEstimate) { bestEstimate = estimate; bestSuit = suit; }
          }
          if (bestSuit && bestEstimate >= minBid && minBid <= 7) {
            handleHostAction({ type: 'bid1', seat: s, choice: bestSuit, bid: bestEstimate });
          } else {
            handleHostAction({ type: 'bid1', seat: s, choice: 'PASS', bid: 0 });
          }
        }
        else if (state.phase === 'bid2') {
          const fullHandEstimate = estimateFullHandRun(allHands[s], state.trumpSuit);
          const minRun = state.colorChooser === s ? Math.max(5, Number(state.highestColorBid) || 5) : 2;
          const run = Math.max(minRun, Math.min(13, fullHandEstimate));
          handleHostAction({ type: 'bid2', seat: s, mode: 'run', run });
        }
        else if (state.phase === 'bid3') {
          const fullHandEstimate = estimateFullHandRun(allHands[s], state.trumpSuit);
          const run = Math.max(2, Math.min(13, fullHandEstimate));
          handleHostAction({ type: 'bid3', seat: s, run });
        }
        else if (state.phase === 'play') {
          const c = botPickCard(s);
          if (c) handleHostAction({ type: 'play', seat: s, card: c });
        }
      }, 850);
    }

    // ================= ROOM LISTENERS =================
    function attachRoom(code) {
      activeRoomCode = code;
      const roomRef = fbDb.ref('rooms/' + code);

      roomRef.on('value', snap => {
        const d = snap.val();
        if (!d) { setErr('Room band ho gaya.'); return; }
        isHost = (d.hostUid === onlineUser.uid);
        window.baazigarOnlineGameType = d.gameType || 'single';
        const ps = Object.values(d.players || {}).sort((a, b) => (a.joinedAt || 0) - (b.joinedAt || 0));
        const botNames = ['Aarav', 'Priya', 'Kabir', 'Rohan'];
        seatsMeta = [0, 1, 2, 3].map(i => ps[i]
          ? { seat: i, type: 'human', uid: ps[i].uid, name: ps[i].name }
          : { seat: i, type: 'bot', uid: 'bot' + i, name: botNames[i] });
        const me = seatsMeta.find(m => m.uid === onlineUser.uid);
        if (me) mySeat = me.seat;

        $('onlineRoomCode').textContent = code;
        $('onlinePlayers').innerHTML = seatsMeta.map((m, i) =>
          `${i + 1}. ${m.name} ${m.type === 'bot' ? '🤖 Bot' : (m.uid === onlineUser.uid ? '(You)' : '(Friend)')}`
        ).join('<br>');
        $('onlineRoomStatus').textContent = `${ps.length} Human + ${4 - ps.length} AI Bot = 4 Seats Ready`;
        $('onlineRoomInfo').style.display = 'block';
        if (startBtn) startBtn.style.display = (isHost && d.status === 'waiting') ? 'block' : 'none';

        if (d.status === 'playing' && d.state) {
          isOnlineActive = true;
          $('onlineLobbyModal').classList.remove('show');
          $('gameModeModal')?.classList.remove('show');
          if (!isHost) {
            state = d.state;
            if (!state.trick) state.trick = [];
            renderOnline();
            if (state.phase === 'roundOver' || state.phase === 'gameOver') showResultModal(state.lastWinner);
            else $('modal')?.classList.remove('show');
          }
        }
      });

      fbDb.ref(`rooms/${code}/privateHands/${onlineUser.uid}`).on('value', snap => {
        if (!isHost && snap.exists()) {
          myHand = snap.val() || [];
          renderOnline();
        }
      });

      fbDb.ref(`rooms/${code}/actions`).on('child_added', snap => {
        if (!isHost) return;
        const act = snap.val();
        snap.ref.remove();
        if (act) handleHostAction(act);
      });
    }

    // ================= LOBBY EVENTS =================
    if (btnCreate) {
      btnCreate.onclick = async () => {
        try {
          setErr('Room ban raha hai...');
          const u = await ensureLogin();
          const code = String(Math.floor(100000 + Math.random() * 900000));
          await fbDb.ref('rooms/' + code).set({
            code, status: 'waiting', hostUid: u.uid, targetScore, gameType: (window.baazigarOnlineGameType || 'single'),
            players: { [u.uid]: { uid: u.uid, name: getPlayerName(), joinedAt: Date.now() } }
          });
          setErr('');
          attachRoom(code);
        } catch (e) { setErr(e.message); }
      };
    }

    if (btnJoin) {
      btnJoin.onclick = async () => {
        try {
          const code = ($('joinRoomCode')?.value || '').replace(/\D/g, '');
          if (code.length !== 6) { setErr('6-digit code daalein.'); return; }
          setErr('Join ho raha hai...');
          const u = await ensureLogin();
          const ref = fbDb.ref('rooms/' + code);
          const snap = await ref.once('value');
          if (!snap.exists()) { setErr('Invalid room code.'); return; }
          const ps = snap.val().players || {};
          if (!ps[u.uid] && Object.keys(ps).length >= 4) { setErr('Room full hai (4/4).'); return; }
          await ref.child('players/' + u.uid).set({ uid: u.uid, name: getPlayerName(), joinedAt: Date.now() });
          setErr('');
          attachRoom(code);
        } catch (e) { setErr(e.message); }
      };
    }

    if (btnCopy) {
      btnCopy.onclick = () => {
        navigator.clipboard?.writeText($('onlineRoomCode').textContent);
        btnCopy.textContent = '✅ Copied!';
        setTimeout(() => btnCopy.textContent = 'Copy Code', 1500);
      };
    }

    if (startBtn) {
      startBtn.onclick = async () => {
        if (!isHost || !activeRoomCode) return;
        isOnlineActive = true;
        state = {
          phase: 'bid1', round: 1, targetScore, teamMode: ((window.baazigarOnlineGameType || (()=>{try{return localStorage.getItem('baazigarOnlineGameType')}catch(e){return 'single'}})()) === 'team'),
          gameType: (window.baazigarOnlineGameType || (()=>{try{return localStorage.getItem('baazigarOnlineGameType')}catch(e){return 'single'}})() || 'single'), roundStarter: 0, turn: 0,
          trumpSuit: null, colorChooser: -1, leadPlayer: -1, hukumLeadPlayer: -1, hukumWinningBid: 0, hukumWinnerBidIndex: -1, bid3Order: [], bid3Index: 0, bidOrder: [0, 3, 1, 2], bid2Order: [0, 3, 1, 2], bidIndex: 0,
          bids: ['-', '-', '-', '-'], bidTargets: [0, 0, 0, 0], tricksWon: [0, 0, 0, 0],
          totalScores: [0, 0, 0, 0], roundScored: false, trick: [], handCounts: [0, 0, 0, 0], lastWinner: -1, notice: ''
        };
        await fbDb.ref(`rooms/${activeRoomCode}/status`).set('playing');
        $('onlineLobbyModal').classList.remove('show');
        hostStartRound();
      };
    }
  });
})();
