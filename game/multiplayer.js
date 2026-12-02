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

    function legalCards(hand, trick, trump) {
      if (!hand.length) return [];
      if (!trick.length) return [...hand];
      const led = trick[0].card.s;
      const same = hand.filter(c => c.s === led);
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
      const leg = legalCards(hand, state.trick, state.trumpSuit);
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
      return `<div class="card ${red ? 'red' : 'black'}"><div class="corner">${c.r}<span>${c.s}</span></div><div class="pip">${c.s}</div></div>`;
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
          const leg = (state.phase === 'play' && state.turn === mySeat) ? legalCards(myHand, state.trick, state.trumpSuit) : [];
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
          for (let i = 0; i < cnt; i++) {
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

      // Scoreboard
      if ($('scoreboardBody')) {
        $('scoreboardBody').innerHTML = seatsMeta.map((m, s) =>
          `<tr class="${state.phase === 'play' && state.turn === s ? 'current' : ''}">
            <td class="player-name">${m.name}</td>
            <td><strong>Bol: ${state.bids[s]}</strong></td>
            <td><strong>Won: ${state.tricksWon[s]}</strong></td>
            <td>${state.totalScores[s]}</td>
          </tr>`
        ).join('');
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
      if ((state.phase === 'bid1' || state.phase === 'bid2') && state.turn === mySeat) {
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

      if (state.phase === 'bid1') {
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
      } else {
        // Match Offline Mode: show BOTH final decision tables together.
        if (dialog) dialog.classList.add('run-choice-compact');
        if (title) title.style.display = 'none';
        if (desc) desc.style.display = 'none';

        const chooserName = state.colorChooser >= 0
          ? (seatsMeta[state.colorChooser]?.name || 'Player')
          : 'किसी ने नहीं';
        const noOneChoseColor = state.colorChooser < 0;
        const trumpText = noOneChoseColor ? 'हुकुम में बोलें' : `${state.trumpSuit} ${SUIT_NAME(state.trumpSuit)}`;
        content.innerHTML = `
          <div class="bid-choice-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start">
            <section class="bid-panel" style="text-align:center">
              <h3>FINAL RUN • AAPKI 13-CARD HAND</h3>
              <div style="margin:7px 0 10px;padding:10px 8px;border:2px solid #d4a84d;border-radius:12px;background:linear-gradient(135deg,#fff8e7,#fff0c9);color:#173d5d;font-size:13px;font-weight:800;line-height:1.45">
                <div>रंग चुनने वाला: <span style="color:#9a4b20">${chooserName}</span></div>
                <div style="display:flex;align-items:center;justify-content:center;gap:8px;margin-top:3px">
                  <span style="font-size:58px;line-height:1;font-weight:900;color:${state.trumpSuit === '♥' || state.trumpSuit === '♦' ? '#c5162e' : '#111'}">${state.trumpSuit || '♠'}</span>
                  <span style="font-size:22px;font-weight:900">${trumpText}</span>
                </div>
                ${noOneChoseColor ? '<div style="font-size:11px;margin-top:4px;color:#674b12">कोई रंग नहीं चुना गया — डिफॉल्ट हुकुम रहेगा</div>' : ''}
              </div>
              <div class="bid-number-grid" style="grid-template-columns:repeat(4,1fr)">
                ${Array.from({length:12}, (_, i) => i + 2).map(n => `<button type="button" class="tool online-run-number" data-val="${n}">${n}</button>`).join('')}
              </div>
              <div class="hint" style="font-size:11px;font-weight:700;color:#9a4b20;margin-top:8px">Minimum 2 Run • Maximum 13 Run per player • Total par koi limit nahi</div>
              <button type="button" class="tool" id="confirmOnlineRun" style="width:100%;margin-top:8px">Confirm Run</button>
            </section>
            <section class="bid-panel" style="text-align:center">
              <h3>FINAL HUKUM COLOR • 10–13</h3>
              <div class="bid-color-grid" style="grid-template-columns:1fr 1fr">
                ${[['♠','Hukam'],['♥','Paan'],['♦','Eent'],['♣','Chidi']].map(([su,n]) => `<button type="button" class="tool final-hukum-suit" data-suit="${su}">${su} ${n}</button>`).join('')}
              </div>
              <div class="bid-number-grid" style="grid-template-columns:repeat(4,1fr);margin-top:8px">
                ${[10,11,12,13].map(n => `<button type="button" class="tool final-hukum-number" data-val="${n}">${n}</button>`).join('')}
              </div>
              <div class="hint" style="font-size:11px;font-weight:700;color:#17486f;margin-top:8px">
                Yahan final Hukum rang aur 10–13 ka number select karein. Ye Run wali table se alag hai.
              </div>
              <button type="button" class="tool" id="confirmOnlineHukum" style="width:100%;margin-top:8px">Confirm Hukum Color</button>
            </section>
          </div>`;

        const runButtons = content.querySelectorAll('.online-run-number');
        runButtons.forEach(b => b.onclick = () => {
          selRun = Number(b.dataset.val);
          runButtons.forEach(x => x.classList.toggle('active', x === b));
          if (preview) preview.textContent = `Aapne ${selRun} Run select kiya. Confirm Run dabayein.`;
        });

        const suitButtons = content.querySelectorAll('.final-hukum-suit');
        suitButtons.forEach(b => {
          if (b.dataset.suit === finalHukumSuit) b.classList.add('active');
          b.onclick = () => {
            finalHukumSuit = b.dataset.suit;
            hukumConfirmed = false;
            suitButtons.forEach(x => x.classList.toggle('active', x === b));
            $('confirmOnlineHukum').textContent = 'Confirm Hukum Color';
            if (preview) preview.textContent = `Final Hukum rang ${SUIT_NAME(finalHukumSuit)} select hua. Ab 10–13 mein se number chunein.`;
          };
        });

        const numberButtons = content.querySelectorAll('.final-hukum-number');
        numberButtons.forEach(b => b.onclick = () => {
          finalHukumBid = Number(b.dataset.val);
          hukumConfirmed = false;
          numberButtons.forEach(x => x.classList.toggle('active', x === b));
          $('confirmOnlineHukum').textContent = 'Confirm Hukum Color';
          if (preview) preview.textContent = `Color Bol ${finalHukumBid} select hua. Hukum Color confirm karein.`;
        });

        $('confirmOnlineHukum').onclick = () => {
          if (!finalHukumSuit) {
            if (preview) preview.textContent = 'Right table mein pehle Hukum rang chunein.';
            return;
          }
          if (finalHukumBid === null) {
            if (preview) preview.textContent = 'Right table mein 10, 11, 12 ya 13 select karein.';
            return;
          }
          hukumConfirmed = true;
          $('confirmOnlineHukum').textContent = 'Hukum Color Confirmed ✓';
          if (preview) preview.textContent = 'Hukum Color select ho gaya. Ab left table mein Run select karke Confirm Run dabayein.';
        };

        $('confirmOnlineRun').onclick = () => {
          if (selRun === null || selRun < 2 || selRun > 13) {
            if (preview) preview.textContent = 'Pehle left table se apna Run 2–13 select karein.';
            return;
          }
          // Like Offline Mode, the right panel is a separate visual selection;
          // the round's actual Hukum remains the one fixed by the first-five-card choice.
          modal.classList.remove('show');
          sendAction({ type: 'bid2', run: selRun });
        };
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

      state.phase = 'bid1';
      state.trumpSuit = null;
      state.colorChooser = -1;
      state.highestColorBid = 0;
      state.colorBidPasses = 0;
      state.colorBidLastRaiser = -1;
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

      if (state.phase === 'bid1' && act.type === 'bid1') {
        if (act.choice !== 'PASS') {
          const minBid = Math.max(5, (Number(state.highestColorBid) || 0) + 1);
          const bid = Math.max(minBid, Math.min(7, Number(act.bid) || minBid));
          state.highestColorBid = bid;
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
        const minR = (state.colorChooser === act.seat) ? 5 : 2;
        const run = Math.max(minR, Math.min(13, Number(act.run) || minR));
        state.bidTargets[act.seat] = run;
        state.bids[act.seat] = String(run);
        state.bidIndex++;
        if (state.bidIndex >= 4) {
          if (state.bidTargets.reduce((a, b) => a + b, 0) === 11) {
            state.bidTargets[act.seat] += 1;
            state.bids[act.seat] = String(state.bidTargets[act.seat]);
          }
          state.phase = 'play';
          state.turn = state.colorChooser >= 0 ? state.colorChooser : state.roundStarter;
          state.notice = `${seatsMeta[state.turn].name} ki baari hai`;
        } else {
          state.turn = state.bidOrder[state.bidIndex];
          state.notice = `${seatsMeta[state.turn].name} Bol laga raha hai...`;
        }
        pushState(); renderOnline(); scheduleBot();
        return;
      }

      if (state.phase === 'play' && act.type === 'play') {
        const hand = allHands[act.seat];
        const cObj = hand.find(c => c.s === act.card.s && c.r === act.card.r);
        if (!cObj) return;
        const leg = legalCards(hand, state.trick, state.trumpSuit);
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
      state.bidIndex = 0;
      state.turn = state.bidOrder[0];
      state.notice = `Hukum: ${SUIT_NAME(state.trumpSuit)} • ${seatsMeta[state.turn].name} Bol laga raha hai...`;
      myHand = [...allHands[mySeat]];
      pushState(); renderOnline(); scheduleBot();
    }

    function hostFinishRound() {
      for (let s = 0; s < 4; s++) {
        const t = state.bidTargets[s];
        state.totalScores[s] += (state.tricksWon[s] === t) ? t : -t;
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
      const lines = seatsMeta.map((m, s) => `${m.name}: Bol ${state.bidTargets[s]}, Won ${state.tricksWon[s]} → Total: <b>${state.totalScores[s]}</b>`).join('<br>');
      $('modalTitle').textContent = winIdx >= 0 ? '🏆 Game Winner!' : `Round ${state.round} Complete`;
      $('modalText').innerHTML = (winIdx >= 0 ? `<h3>शाबाश! ${seatsMeta[winIdx].name} Jeet Gaye! 🎉</h3><br>` : '') + lines;
      $('modal').classList.add('show');
    }

    function scheduleBot() {
      clearTimeout(botTimer);
      if (!isHost || animBusy || !state) return;
      if (seatsMeta[state.turn]?.type !== 'bot') return;
      botTimer = setTimeout(() => {
        const s = state.turn;
        if (state.phase === 'bid1') {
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
          const openingFive = firstFiveHands[s];
          const fiveCardEstimate = estimateFiveCardRun(openingFive, state.trumpSuit);
          const minRun = state.colorChooser === s ? 5 : 2;
          handleHostAction({ type: 'bid2', seat: s, run: Math.max(minRun, fiveCardEstimate) });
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
            code, status: 'waiting', hostUid: u.uid, targetScore,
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
          phase: 'bid1', round: 1, targetScore, roundStarter: 0, turn: 0,
          trumpSuit: null, colorChooser: -1, bidOrder: [0, 3, 1, 2], bidIndex: 0,
          bids: ['-', '-', '-', '-'], bidTargets: [0, 0, 0, 0], tricksWon: [0, 0, 0, 0],
          totalScores: [0, 0, 0, 0], trick: [], handCounts: [0, 0, 0, 0], lastWinner: -1, notice: ''
        };
        await fbDb.ref(`rooms/${activeRoomCode}/status`).set('playing');
        $('onlineLobbyModal').classList.remove('show');
        hostStartRound();
      };
    }
  });
})();
