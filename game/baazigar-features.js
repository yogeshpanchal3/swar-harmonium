/* BAAZIGAR community features: daily rewards, friends, profiles, tournaments and result sharing. */
(() => {
  'use strict';
  window.addEventListener('DOMContentLoaded', () => {
    const $ = id => document.getElementById(id);
    if (!window.firebase || !firebase.database || !firebase.auth) return;
    const db = firebase.database();
    const auth = firebase.auth();
    const name = () => (localStorage.getItem('baazigarPlayerName') || $('playerNameInput')?.value || 'Player').trim().slice(0,20) || 'Player';
    const weekKey = () => {
      const d = new Date();
      const jan1 = new Date(d.getFullYear(),0,1);
      const week = Math.ceil((((d - jan1) / 86400000) + jan1.getDay()+1) / 7);
      return `${d.getFullYear()}-W${String(week).padStart(2,'0')}`;
    };
    let uid = null, stats = {games:0,wins:0};
    const css = document.createElement('style');
    css.textContent = `
      #baazigarCommunity{width:100%;max-width:100%;margin:12px 0 20px;padding:14px;border:1px solid #c6a75b;border-radius:16px;background:linear-gradient(145deg,#fff8df,#eaf3ff);color:#173b59;box-shadow:0 4px 14px #0002;}
      #baazigarCommunity h3{margin:0 0 10px;font-size:19px}#baazigarCommunity .community-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
      #baazigarCommunity button,#baazigarInviteRoom,#baazigarShareResult{border:0;border-radius:10px;padding:11px 9px;background:#173e5b;color:white;font-weight:800;cursor:pointer;min-height:42px}
      #baazigarCommunity .community-stat{background:#fff;border:1px solid #d7c58e;border-radius:10px;padding:10px;text-align:center;font-weight:800}
      #baazigarCommunity .community-stat strong{display:block;font-size:20px;color:#a46b08}#baazigarCommunity .community-note{font-size:12px;color:#536579;margin:9px 0 0}
      #baazigarTournamentRows{margin-top:8px;font-size:13px;line-height:1.8}#baazigarTournamentRows div{display:flex;justify-content:space-between;border-bottom:1px solid #d9dfdf;padding:3px 2px}
      #baazigarInviteRoom{display:block;width:100%;margin-top:8px;background:#16834a}
      #baazigarShareResult{display:none;width:100%;margin-top:8px;background:#a46b08}
      @media(max-width:700px){#baazigarCommunity .community-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    `;
    document.head.appendChild(css);
    const panel = document.createElement('section');
    panel.id = 'baazigarCommunity';
    panel.innerHTML = `<h3>🎮 BAAZIGAR COMMUNITY</h3>
      <div class="community-grid">
        <button id="baazigarDailyReward">🎁 Daily Reward</button>
        <button id="baazigarMyProfile">👤 Winner Profile</button>
        <button id="baazigarJoinTournament">🏆 Weekly Tournament</button>
        <div class="community-stat"><strong id="baazigarGames">0</strong>Total Games</div>
        <div class="community-stat"><strong id="baazigarWins">0</strong>Wins</div>
        <div class="community-stat"><strong id="baazigarWinRate">0%</strong>Win Rate</div>
      </div>
      <div id="baazigarTournamentRows"><b>इस हफ्ते की रैंकिंग</b><div>Loading...</div></div>
      <p class="community-note" id="baazigarCommunityNote">Daily reward aur tournament progress aapke Firebase account se sync honge.</p>`;
    const board = $('topCoinBoard');
    if (board?.parentNode) board.insertAdjacentElement('afterend', panel);
    const invite = document.createElement('button');
    invite.id = 'baazigarInviteRoom'; invite.type = 'button'; invite.textContent = '📲 WhatsApp पर Room Invite भेजें';
    $('onlineRoomInfo')?.appendChild(invite);
    const share = document.createElement('button');
    share.id = 'baazigarShareResult'; share.type = 'button'; share.textContent = '🖼️ जीत का Result Poster Share करें';
    $('modalText')?.insertAdjacentElement('afterend', share);

    async function login(){
      if(!auth.currentUser) await auth.signInAnonymously();
      uid = auth.currentUser.uid; return uid;
    }
    function note(t){const el=$('baazigarCommunityNote');if(el)el.textContent=t;}
    function renderStats(){
      $('baazigarGames').textContent=stats.games||0; $('baazigarWins').textContent=stats.wins||0;
      $('baazigarWinRate').textContent=(stats.games?Math.round(stats.wins/stats.games*100):0)+'%';
    }
    async function loadStats(){
      await login(); const snap=await db.ref(`playerStats/${uid}`).once('value');
      stats=snap.val()||{games:0,wins:0}; renderStats();
    }
    async function dailyReward(){
      try{
        await login(); const today=new Date().toISOString().slice(0,10); const ref=db.ref(`dailyRewards/${uid}`);
        const claim=await ref.transaction(old=>{old=old||{};if(old.lastClaim===today)return;return {lastClaim:today,claims:(Number(old.claims)||0)+1,updatedAt:Date.now()};});
        if(!claim.committed){note('आज का Daily Reward आप पहले ही ले चुके हैं। कल फिर आइए!');return;}
        window.dispatchEvent(new CustomEvent('baazigar:daily-reward',{detail:{coins:50}}));
        note('🎉 आज के 50 Bonus Coins आपके Coin Balance में जोड़ दिए गए!');
      }catch(e){note('Daily Reward save nahi hua. Firebase Rules check karein: '+e.message);}
    }
    async function tournamentJoin(){
      try{
        await login(); const wk=weekKey();
        await db.ref(`weeklyTournament/${wk}/${uid}`).transaction(old=>({uid,name:name(),games:Number(old?.games)||0,wins:Number(old?.wins)||0,joinedAt:old?.joinedAt||firebase.database.ServerValue.TIMESTAMP,updatedAt:Date.now()}));
        note(`आप ${wk} Weekly Tournament में शामिल हो गए हैं। इस हफ्ते पूरी हुई baaziyon के आधार पर रैंक बनेगी।`);
        loadTournament();
      }catch(e){note('Tournament join nahi ho paya. Firebase Rules check karein: '+e.message);}
    }
    async function loadTournament(){
      try{
        await login(); const snap=await db.ref(`weeklyTournament/${weekKey()}`).once('value');
        const rows=Object.values(snap.val()||{}).sort((a,b)=>(b.wins-a.wins)||(b.games-a.games));
        const host=$('baazigarTournamentRows'); if(!host)return;
        host.innerHTML='<b>🏆 इस हफ्ते की रैंकिंग</b>'+(rows.length?rows.slice(0,10).map((r,i)=>`<div><span>${i+1}. ${escapeHtml(r.name||'Player')}</span><b>${Number(r.wins)||0} Wins / ${Number(r.games)||0} Games</b></div>`).join(''):'<div>अभी कोई खिलाड़ी शामिल नहीं हुआ।</div>');
      }catch(e){const host=$('baazigarTournamentRows');if(host)host.innerHTML='<b>🏆 इस हफ्ते की रैंकिंग</b><div>Ranking load नहीं हुई। Firebase Realtime Database Rules में weeklyTournament पर authenticated read/write permission publish करें।</div>';console.warn('Weekly tournament ranking load failed:',e&&e.message?e.message:e);}
    }
    function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
    async function recordFinishedGame(won){
      try{
        await login();
        const statsRef=db.ref(`playerStats/${uid}`); let updated;
        await statsRef.transaction(old=>{old=old||{games:0,wins:0};updated={games:(Number(old.games)||0)+1,wins:(Number(old.wins)||0)+(won?1:0)};return {...updated,name:name(),updatedAt:Date.now()};});
        stats=updated||stats;renderStats();
        const wk=weekKey(),tRef=db.ref(`weeklyTournament/${wk}/${uid}`);
        await tRef.transaction(old=>{old=old||{uid,name:name(),games:0,wins:0};return {...old,uid,name:name(),games:(Number(old.games)||0)+1,wins:(Number(old.wins)||0)+(won?1:0),updatedAt:Date.now()};});
        loadTournament();
      }catch(e){console.warn('BAAZIGAR stats update failed',e);note('Stats sync nahi hue. Firebase Rules check karein.');}
    }
    function shareInvite(){
      const code=$('onlineRoomCode')?.textContent?.trim();
      if(!code){note('पहले Online Friends में Room बनाएं, फिर Invite भेजें।');return;}
      const url=new URL(location.href);url.searchParams.set('room',code);
      const msg=`BAAZIGAR में मेरे साथ Minus Taas खेलो! Private Room Code: ${code}\nJoin: ${url.toString()}`;
      window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank','noopener');
    }
    function makePoster(){
      const title=$('modalTitle')?.textContent||'BAAZIGAR Result';
      const body=($('modalText')?.innerText||'Game Result').replace(/\s+/g,' ').slice(0,420);
      const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');
      const g=x.createLinearGradient(0,0,1080,1350);g.addColorStop(0,'#063b25');g.addColorStop(1,'#0b7440');x.fillStyle=g;x.fillRect(0,0,1080,1350);
      x.strokeStyle='#f5d477';x.lineWidth=18;x.strokeRect(34,34,1012,1282);
      x.textAlign='center';x.fillStyle='#ffe08a';x.font='bold 82px Arial';x.fillText('BAAZIGAR',540,190);
      x.fillStyle='#fff';x.font='bold 54px Arial';x.fillText(title.slice(0,32),540,330);
      x.fillStyle='#fff4d4';x.font='bold 34px Arial';
      const words=body.split(' ');let line='',y=455;for(const w of words){const test=line?line+' '+w:w;if(x.measureText(test).width>850){x.fillText(line,540,y);line=w;y+=62;if(y>1130)break;}else line=test;}if(line&&y<=1130)x.fillText(line,540,y);
      x.fillStyle='#f5d477';x.font='bold 30px Arial';x.fillText('Play with Friends • Weekly Tournament',540,1240);
      return new Promise(resolve=>c.toBlob(resolve,'image/png'));
    }
    async function shareResult(){
      try{const blob=await makePoster();if(!blob)throw Error('Poster create nahi hua');const file=new File([blob],'BAAZIGAR-Result.png',{type:'image/png'});
        if(navigator.canShare?.({files:[file]})&&navigator.share){await navigator.share({title:'BAAZIGAR Result',text:'Meri BAAZIGAR game ka result!',files:[file]});}
        else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='BAAZIGAR-Result.png';a.click();URL.revokeObjectURL(a.href);note('Result poster download ho gaya. Ab ise WhatsApp par share kar sakte hain.');}
      }catch(e){if(e.name!=='AbortError')note('Poster share nahi ho paya: '+e.message);}
    }
    $('baazigarDailyReward')?.addEventListener('click',dailyReward);
    $('baazigarMyProfile')?.addEventListener('click',()=>{loadStats().then(()=>alert(`👤 ${name()}\nTotal Games: ${stats.games}\nWins: ${stats.wins}\nWin Rate: ${stats.games?Math.round(stats.wins/stats.games*100):0}%\nCoins: ${$('profileCoinBalance')?.textContent||'--'}`)).catch(e=>note(e.message));});
    $('baazigarJoinTournament')?.addEventListener('click',tournamentJoin);
    invite.addEventListener('click',shareInvite);share.addEventListener('click',shareResult);
    // Share a room link by opening it with ?room=123456; auto-fill the code for the guest.
    const roomParam=new URL(location.href).searchParams.get('room');
    if(roomParam&&/^\d{6}$/.test(roomParam)){const input=$('joinRoomCode');if(input)input.value=roomParam;}
    // Detect the final result dialog once per game and save human stats.
    let lastResult='';
    const resultObserver=new MutationObserver(()=>{
      const title=$('modalTitle')?.textContent||'',body=$('modalText')?.innerText||'';
      if(!/Game Winner/i.test(title)||!body||body===lastResult)return;
      lastResult=body;
      const won=body.includes(name()+' ne ')||body.includes(name()+' ने ');
      recordFinishedGame(won);share.style.display='block';
    });
    if($('modal'))resultObserver.observe($('modal'),{subtree:true,childList:true,characterData:true});
    login().then(()=>Promise.all([loadStats(),loadTournament()])).catch(e=>{note('Firebase sign-in/connect nahi hua. Community data load nahi ho saka.');console.warn('BAAZIGAR community Firebase connection failed:',e&&e.message?e.message:e);});
  });
})();
