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
      const modal = $('bidModal'), content = $('bidStageContent'), btn = resetBtn('confirmBidBtn');
      if (!modal || !content || !btn) return;
      let selSuit = null, passed = false, selRun = null;
      btn.disabled = true;
      btn.style.display = 'block';

      if (state.phase === 'bid1') {
        $('bidTitle').textContent = 'Step 1: Hukum Chunein ya PASS';
        $('bidDescription').textContent = 'Pehle 5 patte dekhkar Hukum chunein ya PASS karein.';
        content.innerHTML = `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">
            <button class="tool stage1-suit" data-suit="♠">♠ Hukam</button>
            <button class="tool stage1-suit" data-suit="♥">♥ Paan</button>
            <button class="tool stage1-suit" data-suit="♦">♦ Eent</button>
            <button class="tool stage1-suit" data-suit="♣">♣ Chidi</button>
          </div>
          <button class="tool" id="onlinePass1" style="width:100%">PASS</button>`;
        content.querySelectorAll('.stage1-suit').forEach(b => b.onclick = () => {
          selSuit = b.dataset.suit; passed = false;
          content.querySelectorAll('.stage1-suit').forEach(x => x.classList.toggle('active', x === b));
          $('onlinePass1').classList.remove('active');
          $('bidPreview').textContent = `Selected Hukum: ${SUIT_NAME(selSuit)}`;
          btn.disabled = false;
        });
        $('onlinePass1').onclick = () => {
          passed = true; selSuit = null;
          content.querySelectorAll('.stage1-suit').forEach(x => x.classList.remove('active'));
          $('onlinePass1').classList.add('active');
          $('bidPreview').textContent = 'PASS selected';
          btn.disabled = false;
        };
      } else {
        const minR = (state.colorChooser === mySeat) ? 5 : 2;
        $('bidTitle').textContent = `Step 2: Apna Bol Chunein (${minR}–13)`;
        $('bidDescription').textContent = `Final Hukum: ${state.trumpSuit} ${SUIT_NAME(state.trumpSuit)}`;
        const nums = Array.from({ length: 14 - minR }, (_, i) => i + minR);
        content.innerHTML = `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${nums.map(n => `<button class="tool o-run" data-v="${n}">${n}</button>`).join('')}</div>`;
        content.querySelectorAll('.o-run').forEach(b => b.onclick = () => {
          selRun = Number(b.dataset.v);
          content.querySelectorAll('.o-run').forEach(x => x.classList.toggle('active', x === b));
          $('bidPreview').textContent = `Bol: ${selRun} Run`;
          btn.disabled = false;
        });
      }

      btn.onclick = () => {
        modal.classList.remove('show');
        if (state.phase === 'bid1') sendAction({ type: 'bid1', choice: passed ? 'PASS' : selSuit });
        else sendAction({ type: 'bid2', run: selRun });
      };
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
          state.colorChooser = act.seat;
          state.trumpSuit = act.choice;
          dealRestAndBid2();
        } else {
          state.bidIndex++;
          if (state.bidIndex >= 4) { state.trumpSuit = '♠'; dealRestAndBid2(); }
          else {
            state.turn = state.bidOrder[state.bidIndex];
            state.notice = `${seatsMeta[state.turn].name} Hukum chun raha hai...`;
            pushState(); renderOnline(); scheduleBot();
          }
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
        if (state.phase === 'bid1') handleHostAction({ type: 'bid1', seat: s, choice: botChooseSuit(allHands[s]) });
        else if (state.phase === 'bid2') handleHostAction({ type: 'bid2', seat: s, run: Math.max(state.colorChooser === s ? 5 : 2, estimateStrength(allHands[s], state.trumpSuit)) });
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
