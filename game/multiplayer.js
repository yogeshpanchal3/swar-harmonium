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

      let selSuit = null, passed = false;
      let selRun = state.bid2RunDone?.[mySeat] ? Number(state.bidTargets?.[mySeat]) : null;
      const savedHukum = state.hukumChoices?.[mySeat] || null;
      let finalHukumSuit = savedHukum?.suit || null;
      let finalHukumBid = savedHukum?.bid ?? null;
      let hukumConfirmed = !!savedHukum;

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
        const currentHigh = Number(state.highColorBid || 0);
        const minColorBid = currentHigh ? currentHigh + 1 : 5;
        const highName = state.highColorBidder >= 0 ? (seatsMeta[state.highColorBidder]?.name || 'Player') : '';
        if (title) title.textContent = currentHigh ? 'Rang ki boli badhayein ya PASS karein' : 'Pehle 5 patte dekhkar Rang chunein';
        if (desc) desc.textContent = currentHigh
          ? `${highName} ne ${state.highColorBid} ki Rang boli lagayi hai. Aap ${minColorBid}–13 tak badha sakte hain ya PASS karein.`
          : 'Pehle 5 patte dekhkar Rang aur 5–13 mein apni boli chunein, ya PASS karein.';
        content.innerHTML = `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">
            ${[['♠','Hukam'],['♥','Paan'],['♦','Eent'],['♣','Chidi']].map(([su,n]) => `<button class="tool stage1-suit" data-suit="${su}">${su} ${n}</button>`).join('')}
          </div>
          <div style="font-weight:800;text-align:center;margin:8px 0">${currentHigh ? `Agli boli: ${minColorBid}–13` : 'Aap kitne Bol lagana chahte hain? (5–13)'}</div>
          <div class="bid-number-grid" style="display:grid;grid-template-columns:repeat(5,1fr);gap:7px">
            ${Array.from({length:Math.max(0,14-minColorBid)}, (_,i)=>i+minColorBid).map(n=>`<button type="button" class="tool stage1-bid-number" data-val="${n}">${n}</button>`).join('')}
          </div>
          <button class="tool" id="onlinePass1" style="width:100%;margin-top:10px">PASS</button>`;
        let selectedBid = null;
        content.querySelectorAll('.stage1-suit').forEach(b => b.onclick = () => {
          selSuit = b.dataset.suit;
          content.querySelectorAll('.stage1-suit').forEach(x => x.classList.toggle('active', x === b));
          if (preview) preview.textContent = `Rang ${SUIT_NAME(selSuit)} select kiya. Ab ${minColorBid}–13 mein boli chunein.`;
          updateConfirm();
        });
        content.querySelectorAll('.stage1-bid-number').forEach(b => b.onclick = () => {
          selectedBid = Number(b.dataset.val);
          content.querySelectorAll('.stage1-bid-number').forEach(x => x.classList.toggle('active', x === b));
          if (preview) preview.textContent = `${selectedBid} ki Rang boli select ki. Confirm karein.`;
          updateConfirm();
        });
        function updateConfirm() {
          const ok = !!selSuit && selectedBid !== null;
          btn.disabled = !ok;
          btn.style.display = ok ? 'block' : 'none';
          btn.textContent = ok ? `Confirm ${SUIT_NAME(selSuit)} • ${selectedBid}` : 'Rang aur Bol chunein';
        }
        $('onlinePass1').onclick = () => {
          modal.classList.remove('show');
          sendAction({ type: 'bid1', choice: 'PASS' });
        };
        btn.onclick = () => {
          if (!selSuit || selectedBid === null) return;
          modal.classList.remove('show');
          sendAction({ type: 'bid1', choice: selSuit, bid: selectedBid });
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
        const iAmChooser = state.colorChooser === mySeat;
        // The player who won the first-five-card Rang auction gets only the
        // Run table, starting at their winning Rang bid. Every other player
        // gets BOTH tables: Run 2-13 and Hukum Color 10-13.
        const showFinalColorPanel = !iAmChooser;
        const minRunBid = iAmChooser ? Math.max(5, Number(state.highColorBid || 5)) : 2;
        const trumpText = noOneChoseColor ? 'हुकुम में बोलें' : `${state.trumpSuit} ${SUIT_NAME(state.trumpSuit)}`;
        content.innerHTML = `
          <div class="bid-choice-grid" style="display:grid;grid-template-columns:${showFinalColorPanel ? '1fr 1fr' : '1fr'};gap:12px;align-items:start">
            <section class="bid-panel" style="text-align:center">
              <h3>FINAL RUN • AAPKI 13-CARD HAND</h3>
              <div style="margin:7px 0 10px;padding:10px 8px;border:2px solid #d4a84d;border-radius:12px;background:linear-gradient(135deg,#fff8e7,#fff0c9);color:#173d5d;font-size:13px;font-weight:800;line-height:1.45">
                <div>${iAmChooser ? "तुमने रंग चुना" : `रंग चुनने वाला: ${chooserName}`}</div>
                <div style="display:flex;align-items:center;justify-content:center;gap:8px;margin-top:3px">
                  <span style="font-size:58px;line-height:1;font-weight:900;color:${state.trumpSuit === '♥' || state.trumpSuit === '♦' ? '#c5162e' : '#111'}">${state.trumpSuit || '♠'}</span>
                  <span style="font-size:22px;font-weight:900">${trumpText}</span>
                </div>
                ${noOneChoseColor ? '<div style="font-size:11px;margin-top:4px;color:#674b12">कोई रंग नहीं चुना गया — डिफॉल्ट हुकुम रहेगा</div>' : ''}
              </div>
              <div class="bid-number-grid" style="grid-template-columns:repeat(4,1fr)">
                ${Array.from({length:14-minRunBid}, (_, i) => i + minRunBid).map(n => `<button type="button" class="tool online-run-number" data-val="${n}">${n}</button>`).join('')}
              </div>
              <div class="hint" style="font-size:11px;font-weight:700;color:#9a4b20;margin-top:8px">Minimum ${minRunBid} Run • Maximum 13 Run per player • Total par koi limit nahi</div>
              <button type="button" class="tool" id="confirmOnlineRun" style="width:100%;margin-top:8px">Confirm Run</button>
            </section>
            ${showFinalColorPanel ? `<section class="bid-panel" style="text-align:center">
              <h3>FINAL HUKUM COLOR • 10–13</h3>
              <div class="bid-color-grid" style="grid-template-columns:1fr 1fr">
                ${[['♠','Hukam'],['♥','Paan'],['♦','Eent'],['♣','Chidi']].map(([su,n]) => `<button type="button" class="tool final-hukum-suit" data-suit="${su}">${su} ${n}</button>`).join('')}
              </div>
              <div class="bid-number-grid" style="grid-template-columns:repeat(4,1fr);margin-top:8px">
                ${Array.from({length:4}, (_,i)=>i+10).map(n => `<button type="button" class="tool final-hukum-number" data-val="${n}">${n}</button>`).join('')}
              </div>
              <div class="hint" style="font-size:11px;font-weight:700;color:#17486f;margin-top:8px">
                Aapne Rang auction nahi jeeta. Hukum Color ke liye rang aur 10–13 mein number chunein.
              </div>
              <button type="button" class="tool" id="confirmOnlineHukum" style="width:100%;margin-top:8px">Confirm Hukum Color</button>
            </section>` : ''}
          </div>`;

        const runButtons = content.querySelectorAll('.online-run-number');
        runButtons.forEach(b => {
          if (selRun === Number(b.dataset.val)) b.classList.add('active');
          if (state.bid2RunDone?.[mySeat]) b.disabled = true;
          b.onclick = () => {
          selRun = Number(b.dataset.val);
          runButtons.forEach(x => x.classList.toggle('active', x === b));
          if (preview) preview.textContent = `Aapne ${selRun} Run select kiya. Confirm Run dabayein.`;
          };
        });
        if (state.bid2RunDone?.[mySeat]) {
          const runConfirm = content.querySelector('#confirmOnlineRun');
          if (runConfirm) { runConfirm.disabled = true; runConfirm.textContent = `Run ${selRun} Confirmed ✓`; }
        }

        const suitButtons = content.querySelectorAll('.final-hukum-suit');
        suitButtons.forEach(b => {
          if (finalHukumSuit && b.dataset.suit === finalHukumSuit) b.classList.add('active');
          b.onclick = () => {
            finalHukumSuit = b.dataset.suit;
            hukumConfirmed = false;
            suitButtons.forEach(x => x.classList.toggle('active', x === b));
            content.querySelector('#confirmOnlineHukum').textContent = 'Confirm Hukum Color';
            if (preview) preview.textContent = `Final Hukum rang ${SUIT_NAME(finalHukumSuit)} select hua. Ab 10–13 mein se number chunein.`;
          };
        });

        const numberButtons = content.querySelectorAll('.final-hukum-number');
        numberButtons.forEach(b => b.onclick = () => {
          finalHukumBid = Number(b.dataset.val);
          hukumConfirmed = false;
          numberButtons.forEach(x => x.classList.toggle('active', x === b));
          content.querySelector('#confirmOnlineHukum').textContent = 'Confirm Hukum Color';
          if (preview) preview.textContent = `Hukum Bol ${finalHukumBid} select hua. Hukum Color confirm karein.`;
        });

        const confirmHukumBtn = content.querySelector('#confirmOnlineHukum');
        if (confirmHukumBtn && (hukumConfirmed || state.bid2HukumDone?.[mySeat])) {
          confirmHukumBtn.disabled = true;
          confirmHukumBtn.textContent = 'Hukum Color Confirmed ✓';
        }
        if (confirmHukumBtn && !hukumConfirmed && !state.bid2HukumDone?.[mySeat]) confirmHukumBtn.onclick = () => {
          if (!finalHukumSuit) {
            if (preview) preview.textContent = 'Right table mein pehle Hukum rang chunein.';
            return;
          }
          if (finalHukumBid === null) {
            if (preview) preview.textContent = 'Right table mein 10, 11, 12 ya 13 select karein.';
            return;
          }
          hukumConfirmed = true;
          confirmHukumBtn.textContent = 'Hukum Color Confirmed ✓';
          confirmHukumBtn.disabled = true;
          if (preview) preview.textContent = 'Hukum Color alag se save ho gaya. Run table bhi alag se confirm karein.';
          sendAction({ type: 'bid2hukum', finalHukumSuit, finalHukumBid });
        };

        const runConfirmBtn = content.querySelector('#confirmOnlineRun');
        if (state.bid2RunDone?.[mySeat]) {
          if (runConfirmBtn) {
            runConfirmBtn.disabled = true;
            runConfirmBtn.textContent = `Run ${Number(state.bidTargets?.[mySeat] || selRun || minRunBid)} Confirmed ✓`;
          }
        } else if (runConfirmBtn) {
          runConfirmBtn.onclick = () => {
            if (selRun === null || selRun < minRunBid || selRun > 13) {
              if (preview) preview.textContent = `Pehle left table se apna Run ${minRunBid}–13 select karein.`;
              return;
            }
            runConfirmBtn.disabled = true;
            runConfirmBtn.textContent = `Run ${selRun} Confirmed ✓`;
            if (preview) preview.textContent = `Run ${selRun} Firebase ko bhej diya ja raha hai. Confirmation ka intezaar karein...`;
            // Keep the modal open: the two tables are independent and each has
            // its own confirmation. Host state will persist this choice.
            sendAction({ type: 'bid2run', run: selRun });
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
      allHands.forEach(h => sortHand(h, null));
      const order = [state.roundStarter];
      for (let i = 1; i < 4; i++) order.push(nextSeat(order[i - 1]));

      state.phase = 'bid1';
      state.trumpSuit = null;
      state.colorChooser = -1;
      state.firstChoices = ['PASS','PASS','PASS','PASS'];
      state.colorPassed = [false, false, false, false];
      state.highColorBid = 0;
      state.highColorBidder = -1;
      state.colorPassCount = 0;
      state.highColorSuit = null;
      state.finalHukumSuit = null;
      state.finalHukumBid = null;
      state.bidOrder = order;
      state.bidIndex = 0;
      state.turn = order[0];
      state.bids = ['-', '-', '-', '-'];
      state.bidTargets = [0, 0, 0, 0];
      state.bid2RunDone = [false, false, false, false];
      state.bid2HukumDone = [false, false, false, false];
      state.hukumChoices = [null, null, null, null];
      state.tricksWon = [0, 0, 0, 0];
      state.trick = [];
      state.handCounts = [5, 5, 5, 5];
      state.notice = `${seatsMeta[state.turn].name} Hukum chun raha hai...`;

      myHand = [...allHands[mySeat]];
      pushState(); renderOnline(); scheduleBot();
    }

    function handleHostAction(act) {
      if (!state || animBusy) return;
      // During the final bidding phase, Run and Hukum Color are independent
      // confirmations. Accept each pending confirmation from its own seat;
      // do not let a stale turn pointer silently discard the action.
      if (state.phase !== 'bid2' && act.seat !== state.turn) return;
      if (state.phase === 'bid2') {
        if (!Number.isInteger(Number(act.seat)) || Number(act.seat) < 0 || Number(act.seat) > 3) return;
        if (!state.bidOrder?.includes(Number(act.seat))) return;
      }

      if (state.phase === 'bid1' && act.type === 'bid1') {
        // A player who passes is out of the color auction and must not be asked again.
        if (!Array.isArray(state.colorPassed)) state.colorPassed = [false, false, false, false];
        const currentSeat = act.seat;
        const choice = act.choice === 'PASS' ? 'PASS' : act.choice;
        if (choice === 'PASS') {
          state.colorPassed[currentSeat] = true;
          state.firstChoices[currentSeat] = 'PASS';
        } else {
          const bid = Number(act.bid);
          const minBid = Number(state.highColorBid || 0) ? Number(state.highColorBid) + 1 : 5;
          if (!SUITS.includes(choice) || !Number.isInteger(bid) || bid < minBid || bid > 13) return;
          state.highColorBid = bid;
          state.highColorBidder = currentSeat;
          state.highColorSuit = choice;
          state.colorPassed[currentSeat] = false;
          state.firstChoices[currentSeat] = choice;
        }

        // Continue only with seats that have not passed, excluding the current high bidder.
        let next = -1;
        for (let step = 1; step <= 4; step++) {
          const candidate = state.bidOrder[(state.bidIndex + step) % 4];
          if (candidate === Number(state.highColorBidder)) continue;
          if (!state.colorPassed[candidate]) { next = candidate; break; }
        }

        if (next < 0) {
          const chooser = Number(state.highColorBidder);
          state.colorChooser = chooser >= 0 ? chooser : -1;
          state.trumpSuit = chooser >= 0 ? state.highColorSuit : '♠';
          state.finalHukumSuit = chooser >= 0 ? state.highColorSuit : null;
          state.finalHukumBid = chooser >= 0 ? state.highColorBid : null;
          state.notice = chooser >= 0
            ? `${seatsMeta[chooser].name} ne ${state.highColorBid} ki ${SUIT_NAME(state.trumpSuit)} Rang boli jeeti.`
            : 'Sabhi ne PASS kiya — default Hukum ♠ rahega.';
          dealRestAndBid2();
        } else {
          state.turn = next;
          state.bidIndex = state.bidOrder.indexOf(next);
          state.notice = state.highColorBid
            ? `${seatsMeta[state.turn].name}: ${state.highColorBid + 1} ya usse zyada Rang boli lagayein, ya PASS karein.`
            : `${seatsMeta[state.turn].name} pehle 5 patton se Rang chunein ya PASS karein.`;
          pushState(); renderOnline(); scheduleBot();
        }
        return;
      }

      if (state.phase === 'bid2' && (act.type === 'bid2run' || act.type === 'bid2hukum' || act.type === 'bid2')) {
        if (!Array.isArray(state.bid2RunDone)) state.bid2RunDone = [false, false, false, false];
        if (!Array.isArray(state.bid2HukumDone)) state.bid2HukumDone = [false, false, false, false];
        if (!Array.isArray(state.hukumChoices)) state.hukumChoices = [null, null, null, null];
        const seat = Number(act.seat);

        // RUN table: its confirmation is independent from Hukum Color.
        if (act.type === 'bid2run' || act.type === 'bid2') {
          if (state.bid2RunDone[seat]) return;
          const minR = state.colorChooser === seat ? Math.max(5, Number(state.highColorBid || 5)) : 2;
          const requestedRun = Number(act.run);
          if (!Number.isInteger(requestedRun) || requestedRun < minR || requestedRun > 13) {
            state.notice = `${seatsMeta[seat].name}: Run ${minR}–13 ke beech select karein.`;
            pushState(); renderOnline(); return;
          }
          state.bidTargets[seat] = requestedRun;
          state.bids[seat] = String(requestedRun);
          state.bid2RunDone[seat] = true;
        }

        // HUKUM COLOR table: save its choice separately; it never blocks RUN confirmation.
        if (act.type === 'bid2hukum' || (act.type === 'bid2' && act.finalHukumSuit)) {
          if (state.colorChooser === seat || state.bid2HukumDone[seat]) return; // Winner/confirmed seat does not get this table.
          const suit = act.finalHukumSuit;
          const hukumBid = Number(act.finalHukumBid);
          if (!SUITS.includes(suit) || !Number.isInteger(hukumBid) || hukumBid < 10 || hukumBid > 13) return;
          state.hukumChoices[seat] = { suit, bid: hukumBid };
          state.bid2HukumDone[seat] = true;
        }

        // Winner of the Rang auction only has to confirm Run.
        if (state.colorChooser >= 0) state.bid2HukumDone[state.colorChooser] = true;

        const allDone = state.bidOrder.every(s => state.bid2RunDone[s] && state.bid2HukumDone[s]);
        if (allDone) {
          // Highest independently confirmed Hukum Color bid wins; if nobody selected one, retain default ♠.
          const choices = state.bidOrder
            .filter(s => state.hukumChoices[s])
            .map(s => ({ seat: s, ...state.hukumChoices[s] }))
            .sort((a, b) => b.bid - a.bid);
          if (choices.length) {
            state.finalHukumSuit = choices[0].suit;
            state.finalHukumBid = choices[0].bid;
            state.trumpSuit = choices[0].suit;
            allHands.forEach(h => sortHand(h, state.trumpSuit));
          }
          if (state.bidTargets.reduce((a, b) => a + b, 0) === 11) {
            const last = state.bidOrder[3];
            state.bidTargets[last] += 1;
            state.bids[last] = String(state.bidTargets[last]);
          }
          state.phase = 'play';
          state.turn = state.colorChooser >= 0 ? state.colorChooser : state.roundStarter;
          state.notice = `${seatsMeta[state.turn].name} ki baari hai`;
        } else {
          // Keep the same seat while either independent table is pending; otherwise advance.
          const seatDone = state.bid2RunDone[seat] && state.bid2HukumDone[seat];
          if (seatDone) {
            const nextSeatPending = state.bidOrder.find(s => !state.bid2RunDone[s] || !state.bid2HukumDone[s]);
            if (nextSeatPending !== undefined) state.turn = nextSeatPending;
          } else {
            state.turn = seat;
          }
          state.notice = `${seatsMeta[state.turn].name}: Run aur Hukum Color ki alag-alag confirmation baaki hai.`;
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
          const suit = botChooseSuit(allHands[s]);
          const strength = Math.max(5, Math.min(13, estimateStrength(allHands[s], suit === 'PASS' ? '♠' : suit)));
          const minBid = Number(state.highColorBid || 0) ? Number(state.highColorBid) + 1 : 5;
          if (suit !== 'PASS' && strength >= minBid && minBid <= 13) {
            handleHostAction({ type: 'bid1', seat: s, choice: suit, bid: Math.max(minBid, strength) });
          } else {
            handleHostAction({ type: 'bid1', seat: s, choice: 'PASS' });
          }
        }
        else if (state.phase === 'bid2') {
          const minRun = state.colorChooser === s ? Math.max(5, Number(state.highColorBid || 5)) : 2;
          const run = Math.max(minRun, Math.min(13, estimateStrength(allHands[s], state.trumpSuit)));
          handleHostAction({ type: 'bid2run', seat: s, run });
          if (state.phase === 'bid2' && state.colorChooser !== s) {
            const suit = botChooseSuit(allHands[s]);
            handleHostAction({ type: 'bid2hukum', seat: s, finalHukumSuit: suit === 'PASS' ? '♠' : suit, finalHukumBid: Math.max(10, Math.min(13, estimateStrength(allHands[s], suit === 'PASS' ? '♠' : suit))) });
          }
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
          trumpSuit: null, colorChooser: -1, firstChoices: ['PASS','PASS','PASS','PASS'], colorPassed: [false, false, false, false], highColorBid: 0, highColorBidder: -1, colorPassCount: 0, highColorSuit: null, finalHukumSuit: null, finalHukumBid: null, bid2RunDone: [false,false,false,false], bid2HukumDone: [false,false,false,false], hukumChoices: [null,null,null,null], bidOrder: [0, 3, 1, 2], bidIndex: 0,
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
