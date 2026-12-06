
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>BAAZIGAR – Play Online Minus Taas Card Game | Taas Ki Mehfil</title>
<meta name="description" content="Play BAAZIGAR, a free online Indian Taash card game inspired by Minus Taas Ki Mehfil. Enjoy 4-player trick-taking, Hukum, Bol bidding, scoring and virtual Coins directly in your browser.">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#071e16">
<meta name="author" content="BAAZIGAR">
<meta property="og:type" content="website">
<meta property="og:site_name" content="BAAZIGAR">
<meta property="og:title" content="BAAZIGAR – Play Online Minus Taas Card Game">
<meta property="og:description" content="Play a desi Indian Taash card game online. Enjoy Minus Taas Ki Mehfil, Hukum, Bol bidding and scoring in your browser.">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="BAAZIGAR – Online Minus Taas Card Game">
<meta name="twitter:description" content="Play the desi Minus Taas card game online. No app download required.">
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "BAAZIGAR – Minus Taas Ki Mehfil",
  "applicationCategory": "GameApplication",
  "operatingSystem": "Any",
  "browserRequirements": "Requires JavaScript and a modern web browser",
  "description": "A browser-based Indian Taash card game with four players, trick-taking, Hukum, Bol bidding, score tracking and virtual Coins.",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "INR"
  },
  "genre": ["Card Game", "Indian Traditional Game", "Trick-taking Game"]
}
</script>

<style>
:root{
 --felt:#08752e;
 --blue:#b8dcff;
 --ink:#153c5d;
 --gold:#ffd45b;
}
*{box-sizing:border-box}
html,body{
 margin:0;width:100%;height:100%;
 overflow:hidden;
 font-family:Arial,Helvetica,sans-serif;
 background:#064b20;color:white;
}
button{font:inherit;cursor:pointer}

.table{
 position:relative;width:100vw;height:100dvh;
 min-height:560px;overflow:hidden;
 background:
  radial-gradient(ellipse at center,#16883a 0%,#08702d 58%,#03491d 100%) padding-box,
  linear-gradient(135deg,#fff1ad 0%,#b47b22 16%,#f8df91 32%,#805018 50%,#e7c36d 68%,#9b681d 84%,#fff0a8 100%) border-box;
 border:12px solid transparent;
 box-shadow:
  inset 0 0 50px #002e12,
  inset 0 0 0 3px #fff4,
  0 0 0 3px #684515,
  0 0 14px #0009;
}
.table:before{
 content:"";position:absolute;inset:10px;
 border:2px solid #ffe9a0a8;
 border-radius:18px;pointer-events:none;
 box-shadow:inset 0 0 0 1px #ffffff26;
}
.table:after{
 content:"";position:absolute;inset:4px;
 border:1px solid #fff8;
 border-radius:14px;pointer-events:none;
}

.topbar{
 position:absolute;top:14px;left:16px;right:16px;
 display:flex;justify-content:space-between;
 z-index:50;pointer-events:none;
}
.topbar>div{display:flex;gap:8px;pointer-events:auto}

.tool{
 border:1px solid #333;border-radius:12px;
 background:#f6f6f6;color:#183d5d;
 padding:9px 12px;box-shadow:0 2px 4px #0005;
 font-weight:bold;transition:.2s;
}
.tool{font-size:18px;min-width:42px}
.tool.active{background:#ffd45b;color:#153c5d}

.status{
 position:absolute;top:70px;left:50%;
 transform:translateX(-50%);z-index:45;
 background:var(--blue);color:var(--ink);
 border:2px solid #123c62;border-radius:12px;
 padding:8px 18px;min-width:310px;
 text-align:center;font-weight:bold;
 box-shadow:0 3px 5px #0004;
}
.status small{display:block;font-size:12px;margin-top:3px}

.notice{
 position:absolute;top:76px;left:16px;
 z-index:45;background:white;color:#222;
 border:1px solid #333;border-radius:10px;
 padding:12px 16px;font-size:14px;
 font-weight:bold;max-width:260px;
 box-shadow:0 2px 5px #0004;
}

/* PLAYER SEATS */
.seat{
 position:absolute;z-index:50;
 text-align:center;min-width:125px;
}
.seat .avatar{
 font-size:35px;
 filter:drop-shadow(0 2px 2px #0005);
 margin-bottom:-5px;
}
.seat .trump-marker{
 display:none; width:max-content; margin:0 auto 4px; padding:3px 9px;
 border:1px solid #b78a16; border-radius:7px; background:#fff4c7;
 color:#8a5200; font-size:19px; font-weight:900; line-height:1.1;
 box-shadow:0 1px 3px #0004;
}
.seat .name{
 background:var(--blue);color:#15466e;
 border:1px solid #163d60;border-radius:10px;
 padding:9px 12px;font-weight:bold;
 box-shadow:0 2px 4px #0004;white-space:nowrap;
}
.seat .score{
 background:#a7d4ff;color:#17486f;
 border:1px solid #163d60;border-top:0;
 border-radius:0 0 8px 8px;
 padding:5px;font-size:13px;font-weight:bold;
}
.seat.top{top:26px;left:50%;transform:translateX(-50%)}
.seat.left{left:12px;top:43%;transform:translateY(-50%)}
.seat.right{right:12px;top:43%;transform:translateY(-50%)}
.seat.bottom{
 bottom:190px;left:50%;
 transform:translateX(-50%);
}

/* PLAYER HANDS */
.hand{
 position:absolute;z-index:10;
 display:flex;justify-content:center;
 align-items:flex-end;
}
.hand.top{
 top:8px;left:50%;transform:translateX(-50%);
 width:360px;height:145px;
}
.hand.left{
 left:10px;top:50%;transform:translateY(-50%);
 width:170px;height:360px;flex-direction:column;
}
.hand.right{
 right:10px;top:50%;transform:translateY(-50%);
 width:170px;height:360px;flex-direction:column;
}
.hand.bottom{
 bottom:-3px;left:50%;transform:translateX(-50%);
 width:min(94vw,1120px);height:220px;
 align-items:flex-end;
}

/* CARDS */
.card{
 position:relative;flex:0 0 auto;
 width:clamp(60px,6.5vw,91px);
 height:clamp(91px,9.6vw,132px);
 background:#fff;border:1.5px solid #1b1b1b;
 border-radius:10px;color:#111;
 box-shadow:0 3px 7px #0005;
 user-select:none;
 transition:
  transform .3s ease,
  filter .25s ease,
  opacity .25s ease;
 overflow:hidden;
}
.card .corner{
 position:absolute;top:6px;left:7px;
 font-size:clamp(17px,1.8vw,25px);
 font-weight:800;line-height:1;
}
.card .corner span{
 display:block;
 font-size:clamp(15px,1.5vw,21px);
 margin-top:3px;
}
.card .pip{
 position:absolute;inset:0;
 display:grid;place-items:center;
 font-size:clamp(36px,4.5vw,58px);
 opacity:.96;
}
.card.red{color:#c51f36}
.card.black{color:#111111}
/* Selected Hukum suit: subtle 2px border on matching cards only */
.hand.bottom .card.trump-card{border:3px solid #d6a51d !important; box-shadow:0 0 0 2px #fff0b8,0 0 9px #d6a51d99,0 3px 7px #0005 !important;}

.hand.bottom .card{
 margin-left:clamp(-27px,-1.8vw,-13px);
 cursor:pointer;
}
.hand.bottom .card:first-child{margin-left:0}

/* LEGAL CARDS */
.hand.bottom .card.legal{
 transform:translateY(-9px);
 filter:none;
 opacity:1;
 z-index:15;
}

/* INVALID CARDS - 5% LIGHT BLUR */
.hand.bottom .card.illegal{
 transform:translateY(0);
 filter:blur(.35px);
 opacity:.97;
 cursor:not-allowed;
}

/* CARD CLICK HIGHLIGHT */
.hand.bottom .card.legal:hover{
 transform:translateY(-14px);
}

/* OPPONENT CARDS */
.hand.top .card{
 width:58px;height:85px;
 margin-left:-24px;
}
.hand.top .card:first-child{margin-left:0}

.hand.left .card,.hand.right .card{
 width:82px;height:116px;
 margin-top:-67px;
 transform:rotate(90deg);
}
.hand.left .card:first-child,
.hand.right .card:first-child{margin-top:0}

/* CARD BACK */
.back{
 background:repeating-linear-gradient(
 45deg,#f8faff 0 4px,#dce8f8 4px 6px
 );
 border:5px solid white;
 outline:1px solid #1a2c4d;
}
.back:before{
 content:"";position:absolute;inset:4px;
 border:2px solid #1a3766;border-radius:4px;
 background:repeating-linear-gradient(
 135deg,#fff 0 3px,#244878 3px 5px
 );
}
.back:after{
 content:"✥";position:absolute;inset:0;
 display:grid;place-items:center;
 color:#173d70;font-size:30px;
 text-shadow:0 1px white;
}

/* CENTER */
.center{
 position:absolute;left:50%;top:48%;
 transform:translate(-50%,-50%);
 width:min(460px,58vw);height:360px;
 z-index:5;
}
.play-slot{
 position:absolute;width:100px;height:142px;
 display:grid;place-items:center;
}
.play-slot .card{
 width:clamp(70px,7.5vw,100px);
 height:clamp(103px,10.5vw,142px);
}
#slot1{
 top:0;left:50%;
 transform:translateX(-50%);
}
#slot3{
 right:0;top:50%;
 transform:translateY(-50%);
}
#slot0{
 bottom:0;left:50%;
 transform:translateX(-50%);
}
#slot2{
 left:0;top:50%;
 transform:translateY(-50%);
}

/* NO NAMES UNDER CENTER CARDS */
.play-slot label{display:none!important}

/* CARD ARRIVAL */
.play-slot .card{
 animation:cardEnter .35s ease-out;
}
@keyframes cardEnter{
 from{
  opacity:0;
  transform:scale(.88) translateY(-10px);
 }
 to{opacity:1}
}

/* ALL CARDS MOVE TO WINNER TOGETHER */
.play-slot .card.collect-top,
.play-slot .card.collect-right,
.play-slot .card.collect-bottom,
.play-slot .card.collect-left{
 transition:
  transform .65s cubic-bezier(.25,.8,.25,1),
  opacity .65s ease-in-out;
 opacity:0;
 z-index:60;
}
.play-slot .card.collect-top{
 transform:translateY(-230px) scale(.55);
}
.play-slot .card.collect-right{
 transform:translateX(250px) scale(.55);
}
.play-slot .card.collect-bottom{
 transform:translateY(230px) scale(.55);
}
.play-slot .card.collect-left{
 transform:translateX(-250px) scale(.55);
}

/* MESSAGE */
.message{
 position:absolute;left:50%;
 top:calc(48% + 145px);
 transform:translateX(-50%);
 z-index:45;background:#082f1dcc;
 padding:8px 14px;border-radius:10px;
 font-size:14px;text-align:center;
 max-width:85vw;
}

/* ROUND WINNER CELEBRATION */
.celebration{position:relative;overflow:hidden;margin:10px -4px 14px;padding:14px 10px 12px;border-radius:14px;background:linear-gradient(135deg,#fff4c4,#ffe08a 48%,#fff7d8);border:2px solid #d4a437;box-shadow:0 5px 18px #9b741c44}
.celebration .trophy{font-size:42px;animation:trophyBounce .75s ease-in-out infinite alternate}
.celebration h3{margin:5px 0;color:#8b5700;font-size:23px;letter-spacing:.5px}
.celebration .winner-names{font-weight:800;color:#17486f;font-size:17px;margin:5px 0}
.celebration .party-line{font-size:13px;color:#654b20;margin:4px 0}
.celebration .confetti{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.celebration .confetti i{position:absolute;top:-15px;width:7px;height:12px;border-radius:2px;animation:confettiFall 2.6s linear infinite;left:var(--x);background:var(--c);animation-delay:var(--d)}
.celebration .balloons{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.celebration .balloons i{position:absolute;bottom:-65px;left:var(--x);width:25px;height:32px;border-radius:50% 50% 46% 46%;background:var(--c);box-shadow:inset -5px -5px 0 #0002;animation:balloonRise 2.1s ease-out var(--d) forwards}
.celebration .balloons i:after{content:"";position:absolute;left:11px;bottom:-12px;width:1px;height:14px;background:#777}
@keyframes balloonRise{0%{transform:translateY(0) scale(.8);opacity:0}15%{opacity:1}78%{transform:translateY(-185px) scale(1);opacity:1}90%{transform:translateY(-195px) scale(1.35);opacity:.9}100%{transform:translateY(-205px) scale(1.8);opacity:0}}
@keyframes confettiFall{to{transform:translateY(240px) rotate(620deg);opacity:.1}}
@keyframes trophyBounce{to{transform:translateY(-7px) rotate(5deg)}}
/* NEW GAME MODE PICKER: colorful 31 / 51 target selection */
#gameModeModal{z-index:140;background:rgba(1,13,24,.88);backdrop-filter:blur(5px)}
#gameModeModal .mode-dialog{max-width:560px;padding:25px 22px;background:linear-gradient(145deg,#fff8df,#e8f4ff 55%,#fff);border:3px solid #d6ad50;box-shadow:0 0 0 5px #173e5b,0 18px 45px #0009}
.mode-dialog h2{font-size:clamp(22px,4vw,30px);color:#123d60;margin:0 0 8px}
.mode-dialog .mode-subtitle{font-size:15px;color:#526779;margin:0 0 20px}
.mode-options{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.mode-option{border:2px solid #d5a63e;border-radius:18px;padding:18px 12px;cursor:pointer;color:#173b59;background:linear-gradient(145deg,#fff,#ffedb5);box-shadow:0 6px 14px #183b5b25;transition:transform .15s,box-shadow .15s}
.mode-option:last-child{background:linear-gradient(145deg,#e7f5ff,#b9e0ff);border-color:#3c8dc1}
.mode-option:hover{transform:translateY(-3px);box-shadow:0 10px 18px #183b5b35}
.mode-option strong{display:block;font-size:clamp(30px,6vw,42px);line-height:1.1}
.mode-option span{display:block;font-size:14px;font-weight:800;margin-top:6px}
.mode-dialog .mode-foot{font-size:12px;color:#65788a;margin:17px 0 0}
@media(max-width:520px){#gameModeModal .mode-dialog{padding:20px 13px}.mode-options{gap:10px}.mode-option{padding:17px 7px}.mode-option span{font-size:12px}}
/* MODALS */
.modal{
 position:absolute;inset:0;
 background:#0009;display:none;
 place-items:center;z-index:100;padding:20px;
}
.modal.show{display:grid}
.dialog{
 background:white;color:#173b59;
 border-radius:18px;padding:24px;
 max-width:440px;width:100%;
 box-shadow:0 10px 35px #0008;text-align:center;
}
.dialog h2{margin:0 0 12px}
.dialog p{line-height:1.5}
.dialog button{margin:6px}
/* SUIT-COLOR BUTTONS: vivid suit colors, gold borders and gentle motion */
.stage1-suit,.color-pick,.final-hukum-suit{
 border:2px solid #b58b37 !important;
 border-radius:12px !important;
 font-weight:900 !important;
 letter-spacing:.2px;
 transition:transform .18s ease,box-shadow .18s ease,filter .18s ease,border-color .18s ease !important;
 box-shadow:0 3px 0 rgba(65,45,12,.22),0 4px 10px rgba(0,0,0,.12) !important;
 position:relative;
 overflow:hidden;
}
.stage1-suit[data-suit="♠"],.color-pick[data-suit="♠"],.final-hukum-suit[data-suit="♠"]{
 color:#111111 !important;background:linear-gradient(145deg,#f4f4f4,#d7d7d7) !important;border-color:#333333 !important;
}
.stage1-suit[data-suit="♥"],.color-pick[data-suit="♥"],.final-hukum-suit[data-suit="♥"]{
 color:#bd1535 !important;background:linear-gradient(145deg,#fff0f2,#ffc8d1) !important;border-color:#dc4966 !important;
}
.stage1-suit[data-suit="♦"],.color-pick[data-suit="♦"],.final-hukum-suit[data-suit="♦"]{
 color:#a94b08 !important;background:linear-gradient(145deg,#fff6e6,#ffd9a5) !important;border-color:#d58a32 !important;
}
.stage1-suit[data-suit="♣"],.color-pick[data-suit="♣"],.final-hukum-suit[data-suit="♣"]{
 color:#111111 !important;background:linear-gradient(145deg,#f4f4f4,#d7d7d7) !important;border-color:#333333 !important;
}
.stage1-suit:hover,.color-pick:hover,.final-hukum-suit:hover{
 transform:translateY(-3px) scale(1.015) !important;
 filter:saturate(1.18) brightness(1.025);
 box-shadow:0 5px 0 rgba(65,45,12,.18),0 9px 18px rgba(0,0,0,.2) !important;
}
.stage1-suit.active,.color-pick.active,.final-hukum-suit.active{
 outline:3px solid #ffd34e !important;
 outline-offset:2px;
 border-color:#9b6b08 !important;
 transform:translateY(-2px) scale(1.025) !important;
 box-shadow:0 0 0 5px rgba(255,211,78,.24),0 0 18px rgba(255,211,78,.65),0 4px 10px #0003 !important;
 animation:suitSelectedGlow 1.35s ease-in-out infinite alternate;
}
@keyframes suitSelectedGlow{
 from{filter:brightness(1);}
 to{filter:brightness(1.12) saturate(1.16);}
}
@media(prefers-reduced-motion:reduce){
 .stage1-suit,.color-pick,.final-hukum-suit{transition:none !important;animation:none !important}
 .stage1-suit:hover,.color-pick:hover,.final-hukum-suit:hover{transform:none !important}
}

/* SIDE-BY-SIDE FINAL BID TABLES */
#bidModal .dialog{max-width:820px;width:min(94vw,820px)}
.bid-choice-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch}
.bid-panel{border:1px solid #9aa9b7;border-radius:13px;padding:13px;background:#f8fbff;min-width:0}
.bid-panel h3{margin:0 0 10px;font-size:17px;color:#153c5d}
.bid-panel .tool{font-size:16px;padding:9px 6px;margin:0;min-width:0}
.bid-number-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.bid-color-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:10px}
.bid-panel .tool.active{background:#ffd45b;color:#153c5d;border-color:#9b7614}
.bid-panel .hint{font-size:12px;line-height:1.4;color:#526477;min-height:34px;margin:8px 0 0}
@media(max-width:620px){
 #bidModal{overflow-y:auto;align-items:center}
 #bidModal .dialog{max-height:92vh;overflow-y:auto;padding:15px;width:96vw}
 .bid-choice-grid{grid-template-columns:1fr 1fr;gap:7px}
 .bid-panel{padding:8px 6px}
 .bid-panel h3{font-size:13px}
 .bid-panel .tool{font-size:13px;padding:8px 3px}
 .bid-number-grid{gap:5px}
 .bid-color-grid{gap:5px}
 .bid-panel .hint{font-size:10px}
}

/* COMPACT GAME TABLE + LIVE SCOREBOARD */
.scoreboard{
 position:absolute;right:18px;top:125px;width:clamp(205px,19vw,285px);
 z-index:35;background:rgba(245,250,255,.96);color:#153c5d;
 border:2px solid #173f63;border-radius:13px;overflow:hidden;
 box-shadow:0 4px 12px #001b0d88;
}
.scoreboard h3{margin:0;padding:11px 10px;text-align:center;background:#b8dcff;color:#153c5d;font-size:17px;border-bottom:1px solid #52799a}
.scoreboard table{width:100%;border-collapse:collapse;font-size:12px;text-align:center;table-layout:auto}
.scoreboard th{background:#e1efff;padding:8px 3px;font-size:11px;white-space:nowrap}
.scoreboard td{padding:9px 3px;border-top:1px solid #c5d6e6;font-weight:bold;font-size:11px}
.scoreboard tr.current td{background:#fff2c7}
.scoreboard .player-name{text-align:left;padding-left:10px;white-space:nowrap}
/* Keep the playing surface in the left section, leaving room for scores. */
.status{left:39%;min-width:270px}
.seat.top,.seat.bottom{left:39%}
.seat.right{right:calc(22% + 12px)}
.hand.top,.hand.bottom{left:39%}
.hand.right{right:calc(22% + 10px)}
.center{left:39%;width:min(420px,40vw)}

/* MOBILE */
@media(max-width:700px){
 .scoreboard{right:7px;top:115px;width:clamp(150px,31vw,205px)}
 .scoreboard h3{font-size:13px;padding:7px 4px}
 .scoreboard table{font-size:9px}
 .scoreboard th{font-size:8px;padding:5px 1px}
 .scoreboard td{font-size:9px;padding:6px 1px}
 .scoreboard .player-name{padding-left:5px}
 .status{left:38%;min-width:155px;max-width:42vw;font-size:11px}
 .seat.top,.seat.bottom{left:38%}
 .seat.right{right:calc(31% + 3px)}
 .hand.top,.hand.bottom{left:38%}
 .hand.right{right:calc(31% - 20px)}
 .center{left:38%;width:38vw}

 .table{border-width:4px;min-height:500px}

 .notice{
  top:66px;left:8px;font-size:11px;
  max-width:155px;padding:8px;
 }

 .status{
  top:65px;min-width:185px;
  padding:6px 8px;font-size:13px;
 }

 .seat{min-width:90px}
 .seat .avatar{font-size:26px}
 .seat .name{font-size:11px;padding:6px 7px}
 .seat .score{font-size:10px;padding:3px}

 .seat.top{top:18px}
 .seat.left{left:3px;top:42%}
 .seat.right{right:3px;top:42%}
 .seat.bottom{bottom:155px}

 .hand.top{
  width:230px;height:95px;top:2px;
 }
 .hand.top .card{
  width:39px;height:59px;margin-left:-17px;
 }

 .hand.left{
  left:-20px;width:100px;height:240px;
 }
 .hand.right{
  right:-20px;width:100px;height:240px;
 }
 .hand.left .card,.hand.right .card{
  width:56px;height:80px;margin-top:-47px;
 }

 .hand.bottom{
  width:98vw;height:165px;bottom:0;
  justify-content:flex-start;
  padding-left:8px;overflow:visible;
 }
 .hand.bottom .card{
  width:clamp(43px,11vw,62px);
  height:clamp(67px,17vw,91px);
  border-radius:7px;margin-left:-18px;
 }
 .hand.bottom .card .corner{
  font-size:15px;top:4px;left:5px;
 }
 .hand.bottom .card .corner span{font-size:13px}
 .hand.bottom .card .pip{font-size:32px}

 .center{
  top:46%;width:250px;height:290px;
 }
 .play-slot{width:70px;height:103px}
 .play-slot .card{width:70px;height:103px}

 #slot1{top:0}
 #slot0{bottom:0}
 #slot2{left:0}
 #slot3{right:0}

 .play-slot .card.collect-top{
  transform:translateY(-180px) scale(.55);
 }
 .play-slot .card.collect-right{
  transform:translateX(160px) scale(.55);
 }
 .play-slot .card.collect-bottom{
  transform:translateY(180px) scale(.55);
 }
 .play-slot .card.collect-left{
  transform:translateX(-160px) scale(.55);
 }

 .message{
  top:calc(46% + 155px);
  font-size:11px;
 }
}


/* MOBILE LAYOUT REWORK: fit the full game to a phone screen */
@media (max-width:700px){
  html,body{width:100%;height:100%;height:100dvh;overflow:hidden}
  .table{
    width:100vw;height:100dvh;min-height:0;
    border-width:3px;overflow:hidden;
  }
  .table:before{inset:6px;border-radius:14px}

  .topbar{top:7px;left:8px;right:8px}
  .topbar>div{gap:5px}
  .tool{min-width:36px;padding:7px 9px;font-size:16px;border-radius:9px}

  /* Keep info and score readable without covering the players */
  .notice{
    top:55px;left:8px;max-width:43vw;width:43vw;
    padding:7px 8px;font-size:10px;line-height:1.25;
  }
  .scoreboard{
    top:55px;right:8px;width:49vw;max-width:245px;
    border-width:1px;border-radius:9px;
  }
  .scoreboard h3{font-size:12px;padding:5px 3px}
  .scoreboard table{font-size:9px}
  .scoreboard th{font-size:8px;padding:4px 1px}
  .scoreboard td{font-size:9px;padding:5px 1px}
  .scoreboard .player-name{padding-left:4px}

  .status{
    top:150px;left:50%;transform:translateX(-50%);
    width:calc(100vw - 24px);min-width:0;max-width:420px;
    padding:6px 8px;font-size:12px;line-height:1.2;
  }
  .status small{font-size:10px}

  .seat{min-width:76px}
  .seat .avatar{font-size:23px;margin-bottom:-3px}
  .seat .trump-marker{font-size:14px;padding:2px 6px;margin-bottom:2px}
  .seat .name{font-size:11px;padding:5px 7px;border-radius:7px}
  .seat .score{font-size:9px;padding:3px 2px;white-space:nowrap}

  .seat.top{top:205px;left:50%;transform:translateX(-50%)}
  .seat.left{left:5px;top:49%;transform:translateY(-50%)}
  .seat.right{right:5px;top:49%;transform:translateY(-50%)}
  .seat.bottom{bottom:clamp(105px,12vh,155px);left:50%;transform:translateX(-50%)}

  .hand.top{
    top:205px;left:50%;transform:translateX(-50%);
    width:190px;height:75px;
  }
  .hand.top .card{width:34px;height:51px;margin-left:-15px;border-radius:5px}
  .hand.left,.hand.right{
    top:50%;width:58px;height:210px;
    transform:translateY(-50%);
  }
  .hand.left{left:0}
  .hand.right{right:0}
  .hand.left .card,.hand.right .card{
    width:42px;height:61px;margin-top:-38px;border-radius:5px;
  }

  .hand.bottom{
    left:0;bottom:0;transform:none;
    width:100vw;height:clamp(100px,14vh,145px);
    justify-content:center;align-items:flex-end;
    padding:0 5px 5px;overflow:visible;
  }
  .hand.bottom .card{
    width:clamp(29px,8.2vw,52px);
    height:clamp(48px,13.5vw,82px);
    margin-left:clamp(-17px,-3.2vw,-10px);
    border-radius:6px;
  }
  .hand.bottom .card:first-child{margin-left:0}
  .hand.bottom .card .corner{font-size:clamp(11px,3.2vw,16px);top:3px;left:3px}
  .hand.bottom .card .corner span{font-size:clamp(10px,2.8vw,14px);margin-top:1px}
  .hand.bottom .card .pip{font-size:clamp(22px,6vw,34px)}
  .hand.bottom .card.legal{transform:translateY(-6px)}
  .hand.bottom .card.legal:hover{transform:translateY(-8px)}

  .center{
    top:52%;left:50%;transform:translate(-50%,-50%);
    width:min(190px,48vw);height:220px;
  }
  .play-slot{width:55px;height:80px}
  .play-slot .card{width:55px;height:80px;border-radius:6px}
  .play-slot .card .corner{font-size:13px;top:3px;left:4px}
  .play-slot .card .corner span{font-size:11px}
  .play-slot .card .pip{font-size:27px}
  .play-slot .card.collect-top{transform:translateY(-115px) scale(.55)}
  .play-slot .card.collect-right{transform:translateX(100px) scale(.55)}
  .play-slot .card.collect-bottom{transform:translateY(115px) scale(.55)}
  .play-slot .card.collect-left{transform:translateX(-100px) scale(.55)}

  .message{
    top:calc(52% + 125px);left:50%;max-width:75vw;
    font-size:10px;padding:6px 9px;
  }

  .dialog{padding:16px;max-width:94vw}
  #bidModal .dialog{max-height:90dvh}
}


/* PORTRAIT PHONE FIX: readable 13-card hand and separated player areas */
@media (max-width:700px) and (orientation:portrait){
  html,body{
    width:100%;height:100%;height:100dvh;overflow:hidden;
    overscroll-behavior:none;
  }
  .table{
    width:100vw;height:100dvh;min-height:0;
    border-width:5px;overflow:hidden;
  }
  .table:before{inset:6px;border-radius:12px}
  .table:after{inset:2px;border-radius:10px}

  .topbar{top:5px;left:6px;right:6px}
  .topbar>div{gap:5px}
  .tool{min-width:34px;padding:6px 8px;font-size:15px;border-radius:9px}

  /* Top information row */
  .notice{
    top:52px;left:7px;width:37vw;max-width:155px;
    padding:6px 7px;font-size:9px;line-height:1.2;
    z-index:46;
  }
  .scoreboard{
    top:50px;right:6px;width:45vw;max-width:190px;
    border-width:1px;border-radius:8px;
  }
  .scoreboard h3{font-size:11px;padding:4px 2px}
  .scoreboard table{font-size:8px;table-layout:fixed}
  .scoreboard th{font-size:7px;padding:3px 1px}
  .scoreboard td{font-size:8px;padding:4px 1px;overflow-wrap:anywhere}
  .scoreboard .player-name{padding-left:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

  /* Status stays in the middle and never covers the scoreboard */
  .status{
    top:42%;left:50%;transform:translate(-50%,-50%);
    width:auto;min-width:0;max-width:70vw;
    padding:5px 8px;font-size:10px;line-height:1.2;
    z-index:42;
  }
  .status small{font-size:9px}

  /* Seats */
  .seat{min-width:0;width:clamp(76px,25vw,105px);z-index:32}
  .seat .avatar{font-size:21px;margin-bottom:-3px}
  .seat .trump-marker{font-size:12px;padding:2px 5px;margin-bottom:2px}
  .seat .name{font-size:10px;padding:4px 5px;border-radius:7px;overflow:hidden;text-overflow:ellipsis}
  .seat .score{font-size:8px;padding:3px 1px;white-space:nowrap;overflow:hidden}
  .seat.top{
    top:clamp(145px,22vh,205px);left:50%;
    transform:translateX(-50%);
  }
  .seat.left{left:4px;top:49%;transform:translateY(-50%)}
  .seat.right{right:4px;top:49%;transform:translateY(-50%)}
  .seat.bottom{
    left:50%;bottom:clamp(74px,10vh,100px);
    transform:translateX(-50%);
  }

  /* Opponent hands: keep card backs behind the name plates */
  .hand.top{
    top:clamp(115px,17vh,155px);left:50%;
    transform:translateX(-50%);
    width:92vw;height:54px;overflow:hidden;
    justify-content:center;align-items:flex-start;
  }
  .hand.top .card{
    width:clamp(22px,6vw,30px);height:42px;
    margin-left:clamp(-12px,-2.6vw,-8px);
    border-radius:4px;flex-shrink:0;
  }
  .hand.top .card:first-child{margin-left:0}

  .hand.left,.hand.right{
    top:50%;width:48px;height:clamp(190px,30vh,270px);
    transform:translateY(-50%);
    justify-content:flex-start;align-items:center;
    overflow:hidden;
  }
  .hand.left{left:0}
  .hand.right{right:0}
  .hand.left .card,.hand.right .card{
    width:35px;height:50px;
    margin-top:-31px;transform:none;
    border-radius:4px;flex-shrink:0;
  }
  .hand.left .card:first-child,.hand.right .card:first-child{margin-top:0}

  /* User's 13 cards: calculate overlap so every card stays on screen */
  .hand.bottom{
    left:0;right:0;bottom:0;width:100%;
    height:clamp(86px,13vh,112px);
    transform:none;justify-content:center;align-items:flex-end;
    padding:0 3px 5px;overflow:visible;
    z-index:25;
  }
  .hand.bottom .card{
    width:clamp(24px,7.25vw,43px);
    height:clamp(43px,12.2vw,68px);
    margin-left:clamp(-15px,-2.25vw,-8px);
    border-radius:5px;flex:0 1 auto;
  }
  .hand.bottom .card:first-child{margin-left:0}
  .hand.bottom .card .corner{
    top:3px;left:3px;font-size:clamp(10px,3vw,15px);
  }
  .hand.bottom .card .corner span{
    font-size:clamp(9px,2.6vw,13px);margin-top:1px;
  }
  .hand.bottom .card .pip{font-size:clamp(19px,5.6vw,31px)}
  .hand.bottom .card.legal{transform:translateY(-5px)}
  .hand.bottom .card.legal:hover{transform:translateY(-5px)}

  /* Four cards in the centre */
  .center{
    top:52%;left:50%;transform:translate(-50%,-50%);
    width:min(160px,44vw);height:180px;
  }
  .play-slot{width:45px;height:66px}
  .play-slot .card{width:45px;height:66px;border-radius:5px}
  .play-slot .card .corner{font-size:11px;top:3px;left:3px}
  .play-slot .card .corner span{font-size:9px}
  .play-slot .card .pip{font-size:22px}
  .play-slot .card.collect-top{transform:translateY(-90px) scale(.55)}
  .play-slot .card.collect-right{transform:translateX(82px) scale(.55)}
  .play-slot .card.collect-bottom{transform:translateY(90px) scale(.55)}
  .play-slot .card.collect-left{transform:translateX(-82px) scale(.55)}
  .message{
    top:calc(52% + 100px);left:50%;
    max-width:72vw;font-size:9px;padding:5px 7px;
  }

  /* Modals fit within phone height; both bid panels remain readable */
  .modal{padding:8px;overflow-y:auto;align-items:center}
  .dialog{width:94vw;max-width:94vw;max-height:92dvh;overflow-y:auto;padding:14px 12px;border-radius:15px}
  .dialog h2{font-size:21px;margin-bottom:7px}
  .dialog p{font-size:12px;line-height:1.35;margin:7px 0}
  #bidModal .dialog{width:96vw;max-width:96vw;max-height:92dvh;padding:10px 8px}
  .bid-choice-grid{grid-template-columns:1fr 1fr;gap:6px}
  .bid-panel{padding:7px 5px;border-radius:9px}
  .bid-panel h3{font-size:11px;margin-bottom:6px}
  .bid-panel .tool{font-size:11px;padding:7px 2px}
  .bid-number-grid,.bid-color-grid{gap:4px}
  .bid-panel .hint{font-size:9px;line-height:1.25;min-height:28px;margin-top:5px}
  .dialog button{font-size:13px;padding:8px 5px;margin:4px}
}

/* Very narrow phones: slightly tighter cards without hiding their rank/suit */
@media (max-width:380px) and (orientation:portrait){
  .hand.bottom .card{
    width:clamp(22px,6.9vw,27px);
    height:clamp(40px,11.5vw,48px);
    margin-left:-9px;
  }
  .hand.bottom .card:first-child{margin-left:0}
  .hand.bottom .card .corner{font-size:10px;top:2px;left:2px}
  .hand.bottom .card .corner span{font-size:9px}
  .hand.bottom .card .pip{font-size:18px}
  .scoreboard{width:43vw}
  .seat .score{font-size:7px}
}


/* TOTAL SCORE panel: live scores are displayed above the Minus Taas Ki Mehfil artwork. */
.mehfil-panel{justify-content:flex-start;gap:14px;padding-top:clamp(18px,2.2vw,30px)}
.mehfil-panel .scoreboard{
  display:block !important;position:relative;inset:auto;width:100%;max-width:680px;
  margin:0 auto 4px;z-index:5;background:rgba(239,247,255,.97);color:#153c5d;
  border:2px solid #cda85c;border-radius:13px;overflow:hidden;
  box-shadow:0 5px 16px #0005;
}
.mehfil-panel .scoreboard h3{margin:0;padding:9px 10px;text-align:center;background:linear-gradient(90deg,#ffe6a1,#c99a43);color:#17364c;font-size:17px;border-bottom:1px solid #98702f;letter-spacing:.5px}
.mehfil-panel .scoreboard table{width:100%;border-collapse:collapse;font-size:13px;text-align:center;table-layout:fixed}
.mehfil-panel .scoreboard th{background:#dcecff;padding:7px 5px;font-size:11px;white-space:nowrap}
.mehfil-panel .scoreboard td{padding:8px 5px;border-top:1px solid #c5d6e6;font-weight:700;font-size:12px}
.mehfil-panel .scoreboard tr.current td{background:#fff0bd}
.mehfil-panel .scoreboard .player-name{text-align:left;padding-left:12px;white-space:nowrap}
.mehfil-panel .mehfil-kicker{margin-top:4px;margin-bottom:12px}
@media(max-width:700px){
 .mehfil-panel{gap:12px;padding:20px 14px 28px}
 .mehfil-panel .scoreboard{max-width:none;margin-bottom:2px}
 .mehfil-panel .scoreboard h3{font-size:15px;padding:8px 5px}
 .mehfil-panel .scoreboard table{font-size:11px}
 .mehfil-panel .scoreboard th{font-size:10px;padding:6px 2px}
 .mehfil-panel .scoreboard td{font-size:10px;padding:7px 2px}
 .mehfil-panel .scoreboard .player-name{padding-left:7px}
}


/* Responsive game + original Minus Taas Ki Mehfil intro panel */
html,body{height:auto;min-height:100%;overflow-x:hidden;overflow-y:auto}
body{background:#071e16}
.app-layout{
  width:100%;min-height:100vh;
  display:grid;grid-template-columns:minmax(0,1.12fr) minmax(360px,.88fr);
  align-items:stretch;gap:0;padding:12px;
  background:radial-gradient(ellipse at top,#172a25 0%,#101815 65%,#080d0b 100%);
}
.app-layout>.table{
  width:100%;height:calc(100vh - 24px);min-height:600px;
  border-radius:3px;
}
.app-layout>.mehfil-panel{grid-column:2;grid-row:1;}

.mehfil-panel{
  min-width:0;min-height:calc(100vh - 24px);position:relative;
  display:flex;flex-direction:column;justify-content:center;
  padding:clamp(18px,3vw,46px);
  overflow:hidden;color:#fff5d8;
  background:
    radial-gradient(circle at 80% 20%,#f0c56b22 0 2px,transparent 3px),
    radial-gradient(ellipse at 75% 30%,#1a5960 0%,#102d3b 48%,#091b2a 100%);
  border:1px solid #cda85c;border-left:0;
  box-shadow:inset 0 0 0 5px #d6b56a22,inset 0 0 55px #020a12aa;
}
.mehfil-kicker{font-size:10px;letter-spacing:3px;color:#e9c878;font-weight:800;margin-bottom:22px}
.mehfil-art{
  min-height:390px;position:relative;display:flex;align-items:center;
  padding:clamp(20px,3vw,42px);
  border:1px solid #cda85c;border-radius:22px;
  background:linear-gradient(135deg,#163e4d 0%,#102d47 52%,#0a1c31 100%);
  box-shadow:0 16px 35px #0008,inset 0 0 35px #c79d4a14;
  overflow:hidden;
}
.mehfil-art:before,.mehfil-art:after{
  content:"";position:absolute;pointer-events:none;border:1px solid #d6b56a55;border-radius:16px;
}
.mehfil-art:before{inset:8px}
.mehfil-art:after{inset:14px;border-style:dashed;opacity:.45}
.mehfil-copy{position:relative;z-index:3;max-width:68%}
.mehfil-eyebrow{font-size:10px;letter-spacing:2px;color:#f1d58e;font-weight:800}
.mehfil-copy h1{font-size:clamp(36px,5.2vw,76px);line-height:.9;margin:18px 0 12px;font-weight:1000;letter-spacing:-2px;color:#ffe08a;text-shadow:0 4px 0 #7b4b17,0 9px 18px #0009}
.mehfil-copy h1 span{display:block;font-size:.48em;line-height:1.15;letter-spacing:1px;color:#fff5df;margin-top:9px}
.mehfil-copy p{font-size:clamp(13px,1.4vw,18px);color:#e8e4d7;margin:18px 0}
.mehfil-rule{width:74px;height:3px;background:#e4bd67;margin:20px 0}
.mehfil-tags{display:flex;flex-wrap:wrap;gap:7px}
.mehfil-tags span{padding:7px 10px;border:1px solid #d9b76a88;border-radius:20px;color:#f5d98f;font-size:11px;font-weight:800;background:#081c2c88}
.mehfil-note{font-size:12px;color:#c7d4d5;margin-top:22px;line-height:1.5}
.mehfil-cards{position:absolute;right:7%;top:50%;width:36%;height:230px;transform:translateY(-50%)}
.mehfil-card{
  position:absolute;width:clamp(82px,10vw,140px);height:clamp(125px,15vw,205px);
  border:5px solid #fff8e8;border-radius:12px;background:linear-gradient(145deg,#fff 0%,#f4ead7 100%);
  box-shadow:0 12px 24px #0009;color:#122b40;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
}
.mehfil-card b{position:absolute;top:8px;left:10px;font-size:clamp(20px,2.4vw,34px)}
.mehfil-card span{font-size:clamp(44px,5vw,68px)}
.mehfil-card.card-one{left:0;top:25px;transform:rotate(-18deg);color:#bd2834}
.mehfil-card.card-two{left:31%;top:0;transform:rotate(1deg)}
.mehfil-card.card-three{right:0;top:28px;transform:rotate(17deg);color:#bd2834}
.mehfil-seal{
  position:absolute;right:6%;bottom:9%;z-index:4;width:62px;height:62px;border-radius:50%;
  display:grid;place-content:center;text-align:center;background:linear-gradient(145deg,#ffe59b,#b47a25);
  border:3px solid #fff0bd;color:#57350e;font-weight:1000;font-size:21px;box-shadow:0 5px 12px #0008;
}
.mehfil-seal small{font-size:8px;letter-spacing:1px}
.mehfil-footer{text-align:center;color:#c9b77f;font-size:9px;letter-spacing:2px;margin-top:22px}
.mehfil-footer span{color:#f6d77e;margin:0 7px}

/* On phones the game is the first full screen; intro panel is below and reached by scrolling. */
@media(max-width:700px){
  html,body{width:100%;height:auto;min-height:100%;overflow-x:hidden;overflow-y:auto}
  .app-layout{display:flex;flex-direction:column;gap:0;padding:0;min-height:0}
  .app-layout>.table{
    flex:0 0 100svh;width:100vw;height:100svh;height:100dvh;
    min-height:560px;border-radius:0;
  }
  .mehfil-panel{
    flex:0 0 auto;width:100%;min-height:82svh;
    padding:24px 18px 30px;border-left:1px solid #cda85c;
    border-top:0;
  }
  .mehfil-kicker{font-size:9px;letter-spacing:2px;margin-bottom:16px}
  .mehfil-art{min-height:440px;padding:24px 18px;align-items:flex-start}
  .mehfil-copy{max-width:100%;padding-top:4px}
  .mehfil-copy h1{font-size:clamp(43px,12vw,68px);margin-top:15px}
  .mehfil-copy h1 span{font-size:.43em}
  .mehfil-copy p{font-size:14px;max-width:90%}
  .mehfil-cards{top:auto;bottom:34px;right:8%;width:75%;height:175px;transform:none;opacity:.96}
  .mehfil-card{width:90px;height:135px}
  .mehfil-card b{font-size:22px}
  .mehfil-card span{font-size:48px}
  .mehfil-seal{right:7%;bottom:7%;width:52px;height:52px;font-size:18px}
  .mehfil-footer{font-size:8px;line-height:1.6;letter-spacing:1px}
}


/* BOT HAND SPACING: keep all opponent cards inside the table and leave clear room behind Radhika. */
@media (min-width:701px){
  /* Samar - top row */
  .hand.top{
    width:min(430px,46%);
    height:120px;
    top:12px;
  }
  .hand.top .card{
    width:46px;
    height:68px;
    margin-left:-20px;
    border-radius:7px;
  }
  .hand.top .card:first-child{margin-left:0}

  /* Ananya - left row: smaller cards, tucked neatly toward the outer edge */
  .hand.left{
    left:-12px;
    width:135px;
    height:330px;
  }
  .hand.left .card{
    width:58px;
    height:84px;
    margin-top:-52px;
    border-radius:8px;
    transform:rotate(90deg) scale(.88);
    transform-origin:center;
  }
  .hand.left .card:first-child{margin-top:0}

  /* Radhika - right row: smaller and shifted farther back into the free space */
  .hand.right{
    right:-34px;
    width:135px;
    height:330px;
  }
  .hand.right .card{
    width:58px;
    height:84px;
    margin-top:-52px;
    border-radius:8px;
    transform:rotate(90deg) scale(.82);
    transform-origin:center;
  }
  .hand.right .card:first-child{margin-top:0}
}


/* FINAL DESKTOP POSITION FIX: right opponent mirrors left opponent; user hand centered inside table */
@media (min-width:701px){
  /* Priya/Radhika side cards should sit close to the seat, matching Shreya's layout */
  .hand.right{
    right:calc(22% + 10px) !important;
    left:auto !important;
    width:135px !important;
    height:330px !important;
    top:50% !important;
    transform:translateY(-50%) !important;
    justify-content:center !important;
    align-items:center !important;
  }
  .hand.right .card{
    width:58px !important;
    height:84px !important;
    margin-top:-52px !important;
    transform:rotate(90deg) scale(.88) !important;
    transform-origin:center !important;
  }
  .hand.right .card:first-child{margin-top:0 !important}

  /* Keep all 13 of the user's cards centered within the green game table */
  .hand.bottom{
    left:50% !important;
    right:auto !important;
    width:96% !important;
    max-width:96% !important;
    transform:translateX(-50%) !important;
    justify-content:center !important;
    padding-left:0 !important;
    padding-right:0 !important;
    box-sizing:border-box !important;
    overflow:visible !important;
  }
}


/* Align each opponent's card stack exactly with that player's seat center */
@media (min-width:701px){
  /* Kavya: centered above the top seat */
  .hand.top{
    left:50% !important;
    right:auto !important;
    transform:translateX(-50%) !important;
    justify-content:center !important;
  }

  /* Rohan: center card stack on the left seat */
  .hand.left{
    left:-12px !important;
    right:auto !important;
    width:135px !important;
    transform:translateY(-50%) !important;
    justify-content:center !important;
    align-items:center !important;
  }

  /* Aditya: mirror Rohan so the stack is centered on the right seat,
     instead of being pushed toward the middle of the table */
  .hand.right{
    right:-12px !important;
    left:auto !important;
    width:135px !important;
    transform:translateY(-50%) !important;
    justify-content:center !important;
    align-items:center !important;
  }
}


/* Keep played trick cards in a balanced cross at the exact center of the green table.
   This also prevents the left-side played card from covering Rohan's name/seat. */
@media (min-width:701px){
  .center{
    left:50% !important;
    top:48% !important;
    width:min(420px,48vw) !important;
    height:340px !important;
    transform:translate(-50%,-50%) !important;
  }
  #slot1{
    top:0 !important;
    left:50% !important;
    right:auto !important;
    transform:translateX(-50%) !important;
  }
  #slot0{
    bottom:0 !important;
    left:50% !important;
    right:auto !important;
    transform:translateX(-50%) !important;
  }
  #slot2{
    left:0 !important;
    right:auto !important;
    top:50% !important;
    transform:translateY(-50%) !important;
  }
  #slot3{
    right:0 !important;
    left:auto !important;
    top:50% !important;
    transform:translateY(-50%) !important;
  }
}
/* On phones, keep the four played cards centered in the game table too. */
@media (max-width:700px){
  .center{
    left:50% !important;
    top:52% !important;
    width:min(190px,52vw) !important;
    height:180px !important;
    transform:translate(-50%,-50%) !important;
  }
  #slot1{left:50% !important;right:auto !important;top:0 !important;transform:translateX(-50%) !important}
  #slot0{left:50% !important;right:auto !important;bottom:0 !important;transform:translateX(-50%) !important}
  #slot2{left:0 !important;right:auto !important;top:50% !important;transform:translateY(-50%) !important}
  #slot3{right:0 !important;left:auto !important;top:50% !important;transform:translateY(-50%) !important}
}


/* Distinct app sections: green game table and classic blue Mehfil panel */
.app-layout{gap:12px !important;padding:12px !important}
.app-layout>.table{
  border:8px solid #b7a46a !important;
  box-shadow:0 0 0 2px #6f501f,0 8px 22px #0008,inset 0 0 50px #002e12 !important;
}
.mehfil-panel{
  border:2px solid #b9954b !important;
  border-radius:8px !important;
  box-shadow:inset 0 0 0 5px #d6b56a22,inset 0 0 55px #020a12aa,0 8px 22px #0008 !important;
}
@media(max-width:700px){
  .app-layout{gap:12px !important;padding:0 !important}
  .app-layout>.table{border:5px solid #b7a46a !important}
  .mehfil-panel{border:2px solid #b9954b !important;border-radius:8px !important}
}


/* Both side-by-side tables use the same MINUS TAAS KI MEHFIL teal background */
.app-layout>.table{
  background:
    radial-gradient(ellipse at 75% 30%,#1a5960 0%,#102d3b 48%,#091b2a 100%) padding-box,
    linear-gradient(135deg,#fff1ad 0%,#b47b22 16%,#f8df91 32%,#805018 50%,#e7c36d 68%,#9b681d 84%,#fff0a8 100%) border-box !important;
  box-shadow:inset 0 0 50px #020a12aa,inset 0 0 0 3px #fff4,0 0 0 3px #684515,0 0 14px #0009 !important;
}


/* Player labels: align with each player's own hand, keep every card unobstructed */
@media (min-width:701px){
  /* Top player's name goes below the top row of cards */
  .seat.top{
    top:112px !important;
    left:50% !important;
    right:auto !important;
    transform:translateX(-50%) !important;
    width:125px !important;
  }

  /* Side names sit just inside their vertical card stacks, centered on the stack */
  .seat.left{
    left:112px !important;
    right:auto !important;
    top:50% !important;
    transform:translateY(-50%) !important;
    width:125px !important;
  }
  .seat.right{
    right:112px !important;
    left:auto !important;
    top:50% !important;
    transform:translateY(-50%) !important;
    width:125px !important;
  }

  /* Reduce player-name text and label size by about 10% */
  .seat .name{
    font-size:90% !important;
    padding:8px 10px !important;
    box-sizing:border-box !important;
  }
}

/* Keep labels centered and compact on phones too; avoid covering cards */
@media (max-width:700px){
  .seat .name{
    font-size:90% !important;
    padding:4px 4px !important;
    box-sizing:border-box !important;
  }
  .seat.top{
    top:clamp(135px,20vh,185px) !important;
    left:50% !important;
    transform:translateX(-50%) !important;
  }
  .seat.left{
    left:clamp(82px,21vw,112px) !important;
    top:50% !important;
    transform:translateY(-50%) !important;
  }
  .seat.right{
    right:clamp(82px,21vw,112px) !important;
    top:50% !important;
    transform:translateY(-50%) !important;
  }
}


/* CLEAN PLAYER LABELS: hide robot/person icons and center all name plates */
.seat .avatar{display:none !important}

/* Remove the floating "Your turn — choose a card" prompt */
.message{display:none !important}

.seat{min-width:0 !important;text-align:center !important}
.seat .name{
  font-size:90% !important;
  padding:8px 10px !important;
  line-height:1.15 !important;
  text-align:center !important;
  box-sizing:border-box !important;
}
.seat .score{
  font-size:90% !important;
  padding:4px 5px !important;
  line-height:1.15 !important;
  text-align:center !important;
  box-sizing:border-box !important;
}

/* Desktop: top and bottom labels centered; side labels beside their own card stacks */
@media(min-width:701px){
  .seat.top{
    top:154px !important;
    left:50% !important;
    right:auto !important;
    transform:translateX(-50%) !important;
    width:125px !important;
  }
  .seat.left{
    left:104px !important;
    right:auto !important;
    top:50% !important;
    transform:translateY(-50%) !important;
    width:112px !important;
  }
  .seat.right{
    right:104px !important;
    left:auto !important;
    top:50% !important;
    transform:translateY(-50%) !important;
    width:112px !important;
  }
  .seat.bottom{
    left:50% !important;
    right:auto !important;
    bottom:190px !important;
    transform:translateX(-50%) !important;
    width:150px !important;
  }
}

/* Phones: keep all four name/score labels centered in their own seat areas */
@media(max-width:700px){
  .seat .name{font-size:90% !important;padding:4px 5px !important}
  .seat .score{font-size:90% !important;padding:3px 2px !important}
  .seat.top{
    top:clamp(165px,24vh,220px) !important;
    left:50% !important;right:auto !important;
    transform:translateX(-50%) !important;
    width:clamp(76px,25vw,105px) !important;
  }
  .seat.left{
    left:60px !important;right:auto !important;
    top:49% !important;transform:translateY(-50%) !important;
    width:clamp(76px,23vw,100px) !important;
  }
  .seat.right{
    right:60px !important;left:auto !important;
    top:49% !important;transform:translateY(-50%) !important;
    width:clamp(76px,23vw,100px) !important;
  }
  .seat.bottom{
    left:50% !important;right:auto !important;
    bottom:clamp(74px,10vh,100px) !important;
    transform:translateX(-50%) !important;
    width:clamp(110px,40vw,155px) !important;
  }
}


/* FINAL SEAT + HAND REFINEMENT */
@media (min-width:701px){
  /* Trump/suit marker returns to the top edge, above the top player's cards */
  .seat.top .trump-marker{
    display:block;
    position:absolute;
    top:-132px;
    left:50%;
    transform:translateX(-50%);
    margin:0;
    white-space:nowrap;
    z-index:60;
  }
  /* Top player's name and score sit immediately below their card row */
  .seat.top{
    top:154px !important;
    left:50% !important;
    right:auto !important;
    transform:translateX(-50%) !important;
    width:175px !important;
  }

  /* Side players: labels sit beside their own card stacks without narrow wrapping */
  .seat.left{
    left:106px !important;
    right:auto !important;
    top:50% !important;
    transform:translateY(-50%) !important;
    width:155px !important;
  }
  .seat.right{
    right:106px !important;
    left:auto !important;
    top:50% !important;
    transform:translateY(-50%) !important;
    width:155px !important;
  }

  /* You: centered above the hand, with enough width for a readable score */
  .seat.bottom{
    left:50% !important;
    right:auto !important;
    bottom:190px !important;
    transform:translateX(-50%) !important;
    width:225px !important;
  }

  .seat .name{
    width:100% !important;
    font-size:90% !important;
    text-align:center !important;
    white-space:nowrap !important;
    padding:7px 8px !important;
  }
  .seat .score{
    width:100% !important;
    font-size:90% !important;
    text-align:center !important;
    white-space:normal !important;
    overflow-wrap:anywhere;
    line-height:1.15 !important;
    padding:4px 5px !important;
  }

  /* Slightly larger 13-card hand, centered and lifted from the bottom edge */
  .hand.bottom{
    left:50% !important;
    right:auto !important;
    bottom:8px !important;
    width:96% !important;
    height:126px !important;
    transform:translateX(-50%) !important;
    justify-content:center !important;
    align-items:flex-end !important;
    padding:0 6px 4px !important;
    overflow:visible !important;
  }
  .hand.bottom .card{
    width:clamp(58px,6.4vw,68px) !important;
    height:clamp(92px,11vh,110px) !important;
    flex:0 1 auto !important;
    margin-left:-13px !important;
  }
  .hand.bottom .card:first-child{margin-left:0 !important}
}

/* Phone layout: retain compact arrangement while centering the player's labels */
@media (max-width:700px){
  .seat.top .trump-marker{
    display:block;
    position:absolute;
    top:-34px;
    left:50%;
    transform:translateX(-50%);
    margin:0;
    font-size:12px;
    padding:2px 5px;
    white-space:nowrap;
    z-index:60;
  }
  .seat.top{
    top:clamp(165px,24vh,220px) !important;
    left:50% !important;
    right:auto !important;
    transform:translateX(-50%) !important;
    width:clamp(100px,30vw,140px) !important;
  }
  .seat.left{
    left:clamp(60px,17vw,92px) !important;
    right:auto !important;
    top:49% !important;
    transform:translateY(-50%) !important;
    width:clamp(100px,27vw,125px) !important;
  }
  .seat.right{
    right:clamp(60px,17vw,92px) !important;
    left:auto !important;
    top:49% !important;
    transform:translateY(-50%) !important;
    width:clamp(100px,27vw,125px) !important;
  }
  .seat.bottom{
    left:50% !important;
    right:auto !important;
    bottom:clamp(92px,12vh,125px) !important;
    transform:translateX(-50%) !important;
    width:clamp(150px,48vw,205px) !important;
  }
  .seat .name{
    width:100% !important;
    font-size:90% !important;
    text-align:center !important;
    white-space:nowrap !important;
  }
  .seat .score{
    width:100% !important;
    font-size:90% !important;
    text-align:center !important;
    white-space:normal !important;
    line-height:1.12 !important;
    padding:3px 3px !important;
  }
  .hand.bottom{
    bottom:5px !important;
    height:clamp(100px,15vh,125px) !important;
    padding-bottom:5px !important;
    align-items:flex-end !important;
  }
}


/* USER-MARKED BLACK AREAS: put labels and cards directly in these zones */
@media (min-width:701px){
  /* Top player label */
  .seat.top{
    top:112px !important;
    left:50% !important;
    right:auto !important;
    width:118px !important;
    transform:translateX(-50%) !important;
    z-index:55 !important;
  }

  /* Left and right player labels: centered in the marked rectangles */
  .seat.left{
    left:80px !important;
    right:auto !important;
    top:50% !important;
    width:105px !important;
    transform:translateY(-50%) !important;
    z-index:55 !important;
  }
  .seat.right{
    right:80px !important;
    left:auto !important;
    top:50% !important;
    width:105px !important;
    transform:translateY(-50%) !important;
    z-index:55 !important;
  }

  /* You label: centered in the lower marked rectangle, above the hand */
  .seat.bottom{
    left:50% !important;
    right:auto !important;
    bottom:164px !important;
    width:152px !important;
    transform:translateX(-50%) !important;
    z-index:55 !important;
  }

  .seat .name,.seat .score{
    display:block !important;
    width:100% !important;
    text-align:center !important;
    white-space:normal !important;
    overflow-wrap:normal !important;
    line-height:1.12 !important;
  }
  .seat .name{font-size:90% !important;padding:6px 4px !important}
  .seat .score{font-size:90% !important;padding:3px 3px !important}

  /* Move the player's 13 cards into the full lower marked strip.
     Do not allow flex-shrink: each card keeps a readable size. */
  .hand.bottom{
    left:50% !important;
    right:auto !important;
    bottom:10px !important;
    width:calc(100% - 44px) !important;
    height:150px !important;
    transform:translateX(-50%) !important;
    display:flex !important;
    justify-content:center !important;
    align-items:flex-end !important;
    flex-wrap:nowrap !important;
    padding:0 3px 5px !important;
    overflow:visible !important;
    z-index:20 !important;
  }
  .hand.bottom .card{
    width:clamp(48px,6.2vw,66px) !important;
    height:clamp(86px,13vh,116px) !important;
    flex:0 0 auto !important;
    margin-left:clamp(-12px,-1vw,-6px) !important;
  }
  .hand.bottom .card:first-child{margin-left:0 !important}
}

/* On phones, preserve the same four-seat arrangement and keep the hand inside view */
@media (max-width:700px){
  .seat.top{
    top:clamp(145px,22vh,190px) !important;
    left:50% !important;right:auto !important;
    width:clamp(95px,29vw,125px) !important;
    transform:translateX(-50%) !important;
  }
  .seat.left{
    left:clamp(54px,14vw,78px) !important;
    right:auto !important;top:49% !important;
    width:clamp(90px,25vw,112px) !important;
    transform:translateY(-50%) !important;
  }
  .seat.right{
    right:clamp(54px,14vw,78px) !important;
    left:auto !important;top:49% !important;
    width:clamp(90px,25vw,112px) !important;
    transform:translateY(-50%) !important;
  }
  .seat.bottom{
    left:50% !important;right:auto !important;
    bottom:clamp(112px,16vh,145px) !important;
    width:clamp(130px,43vw,175px) !important;
    transform:translateX(-50%) !important;
  }
  .seat .name,.seat .score{
    display:block !important;width:100% !important;
    text-align:center !important;white-space:normal !important;
    line-height:1.12 !important;
  }
  .hand.bottom{
    left:50% !important;right:auto !important;
    bottom:8px !important;width:calc(100% - 16px) !important;
    height:clamp(110px,17vh,140px) !important;
    transform:translateX(-50%) !important;
    justify-content:center !important;align-items:flex-end !important;
    flex-wrap:nowrap !important;overflow:visible !important;
    padding:0 2px 4px !important;
  }
  .hand.bottom .card{
    width:clamp(24px,7.2vw,46px) !important;
    height:clamp(48px,13vh,84px) !important;
    flex:0 0 auto !important;
    margin-left:clamp(-12px,-1.7vw,-5px) !important;
  }
  .hand.bottom .card:first-child{margin-left:0 !important}
  .hand.bottom .card .corner{font-size:clamp(10px,2.8vw,15px) !important}
  .hand.bottom .card .corner span{font-size:clamp(9px,2.4vw,13px) !important}
  .hand.bottom .card .pip{font-size:clamp(18px,5vw,31px) !important}
}


/* FINAL FIX: You's 13-card hand fills the lower table width */
@media (min-width:701px){
  .hand.bottom{
    left:50% !important;
    right:auto !important;
    width:calc(100% - 28px) !important;
    bottom:14px !important;
    height:150px !important;
    transform:translateX(-50%) !important;
    display:flex !important;
    flex-wrap:nowrap !important;
    justify-content:center !important;
    align-items:flex-end !important;
    gap:0 !important;
    padding:0 2px 4px !important;
    overflow:visible !important;
  }
  .hand.bottom .card{
    box-sizing:border-box !important;
    width:clamp(74px,7.6vw,82px) !important;
    min-width:clamp(74px,7.6vw,82px) !important;
    max-width:clamp(74px,7.6vw,82px) !important;
    height:clamp(112px,14vh,130px) !important;
    flex:0 0 clamp(74px,7.6vw,82px) !important;
    margin-left:-8px !important;
  }
  .hand.bottom .card:first-child{margin-left:0 !important}
}


/* LATEST UI FIX: show trump marker, relocate round status, compact player labels */
.notice{display:none !important;}
.status{
  top:76px !important;
  left:16px !important;
  right:auto !important;
  transform:none !important;
  width:min(260px,29vw) !important;
  min-width:0 !important;
  max-width:260px !important;
  padding:9px 12px !important;
  text-align:left !important;
  z-index:47 !important;
}
.status small{font-size:11px !important;}
.seat .trump-marker{
  display:block !important;
  width:max-content !important;
  margin:0 auto 3px !important;
  position:relative !important;
  z-index:55 !important;
}
/* Reduce only name and Bol/Won plates by about 30%, without shrinking avatars/cards */
.seat .name{
  font-size:11px !important;
  padding:6px 8px !important;
  line-height:1.05 !important;
  border-radius:7px !important;
}
.seat .score{
  font-size:9px !important;
  padding:3px 4px !important;
  line-height:1.1 !important;
  border-radius:0 0 6px 6px !important;
}
@media(max-width:700px){
  .status{
    top:53px !important;left:8px !important;right:auto !important;
    width:42vw !important;max-width:180px !important;
    padding:6px 7px !important;font-size:10px !important;
    line-height:1.15 !important;
  }
  .status small{font-size:9px !important;}
  .seat .name{font-size:8px !important;padding:3px 4px !important;}
  .seat .score{font-size:6px !important;padding:2px 2px !important;}
  .seat .trump-marker{font-size:12px !important;padding:2px 5px !important;}
  .seat.top{top:clamp(145px,22vh,205px) !important;}
}



/* FINAL POSITION FIX: keep You label just above the cards, not too high */
@media (min-width:701px){
  .seat.bottom{
    bottom:172px !important;
    z-index:70 !important;
  }
  .seat.top .trump-marker{
    display:block !important;
    position:absolute !important;
    top:-112px !important;
    left:50% !important;
    transform:translateX(-50%) !important;
    z-index:100 !important;
    margin:0 !important;
    white-space:nowrap !important;
  }
}
@media (max-width:700px){
  .seat.bottom{
    bottom:clamp(118px,16vh,145px) !important;
    z-index:70 !important;
  }
  .seat.top .trump-marker{
    display:block !important;
    position:absolute !important;
    top:-108px !important;
    left:50% !important;
    transform:translateX(-50%) !important;
    z-index:100 !important;
    margin:0 !important;
    white-space:nowrap !important;
  }
}
/* HUKUM / SELECTED SUIT MARKER: fixed to the game table top, not the player seat */
.table > .trump-marker{
  display:none;
  position:absolute !important;
  top:12px !important;
  left:50% !important;
  transform:translateX(-50%) !important;
  z-index:220 !important;
  width:max-content !important;
  margin:0 !important;
  padding:4px 11px !important;
  border:1px solid #b78a16 !important;
  border-radius:8px !important;
  background:#fff1b8 !important;
  color:#805000 !important;
  font-size:18px !important;
  font-weight:900 !important;
  line-height:1.1 !important;
  white-space:nowrap !important;
  box-shadow:0 2px 5px #0006 !important;
  pointer-events:none !important;
}
@media(max-width:700px){
  .table > .trump-marker{top:8px !important;font-size:14px !important;padding:3px 8px !important;}
}


/* MOBILE: keep the game as the first screen and place the Mehfil panel below it in normal page flow.
   The document, not an inner fixed-height wrapper, owns vertical scrolling. */
@media (max-width:700px){
  html, body{
    width:100% !important;
    height:auto !important;
    min-height:100% !important;
    overflow-x:hidden !important;
    overflow-y:auto !important;
    -webkit-overflow-scrolling:touch;
  }
  body{display:block !important;}
  .app-layout{
    display:flex !important;
    flex-direction:column !important;
    align-items:stretch !important;
    width:100% !important;
    height:auto !important;
    min-height:0 !important;
    overflow:visible !important;
    gap:0 !important;
    padding:0 !important;
  }
  .app-layout > .table{
    position:relative !important;
    flex:0 0 100dvh !important;
    width:100% !important;
    height:100dvh !important;
    min-height:560px !important;
    max-height:none !important;
    overflow:hidden !important;
  }
  .app-layout > .mehfil-panel{
    position:relative !important;
    display:flex !important;
    flex:0 0 auto !important;
    width:100% !important;
    height:auto !important;
    min-height:82svh !important;
    max-height:none !important;
    margin:0 !important;
    overflow:visible !important;
    border-top:2px solid #b9954b !important;
  }
}



/* MOBILE ONLY: move side-player name/score plates to the outer edges so they never cover played cards. */
@media (max-width:700px) and (orientation:portrait){
  .seat.left,.seat.right{
    width:clamp(58px,18vw,76px) !important;
    min-width:0 !important;
    top:49% !important;
    transform:translateY(-50%) !important;
    z-index:18 !important;
  }
  .seat.left{left:2px !important;right:auto !important}
  .seat.right{right:2px !important;left:auto !important}
  .seat.left .name,.seat.right .name{
    width:100% !important;
    padding:4px 2px !important;
    font-size:9px !important;
    white-space:nowrap !important;
    overflow:hidden !important;
    text-overflow:ellipsis !important;
  }
  .seat.left .score,.seat.right .score{
    width:100% !important;
    padding:3px 1px !important;
    font-size:7px !important;
    line-height:1.05 !important;
    white-space:normal !important;
    overflow-wrap:anywhere !important;
  }
  /* Played cards must remain visually above the side labels if they approach. */
  .center{z-index:26 !important}
}

/* LAPTOP / DESKTOP VIEWPORT FIT: keep the complete game and side panel inside
   the visible browser area at normal 100% zoom. */
@media (min-width:701px){
  html,body{
    width:100%;height:100%;min-height:0;
    overflow:hidden !important;
  }
  .app-layout{
    box-sizing:border-box !important;
    width:100vw !important;height:100vh !important;height:100dvh !important;
    min-height:0 !important;
    padding:clamp(4px,.65vw,10px) !important;
    gap:clamp(6px,.65vw,10px) !important;
    grid-template-columns:minmax(0,1.14fr) minmax(290px,.86fr) !important;
    align-items:stretch !important;
    overflow:hidden !important;
  }
  .app-layout>.table{
    box-sizing:border-box !important;
    width:100% !important;height:100% !important;
    min-width:0 !important;min-height:0 !important;
    max-height:100% !important;
  }
  .app-layout>.mehfil-panel{
    box-sizing:border-box !important;
    width:100% !important;height:100% !important;
    min-width:0 !important;min-height:0 !important;
    max-height:100% !important;
    padding:clamp(12px,2vw,30px) !important;
    justify-content:center !important;
  }
  .mehfil-art{
    min-height:0 !important;
    height:min(58vh,480px) !important;
    padding:clamp(14px,2.2vw,34px) !important;
  }
  .mehfil-kicker{margin-bottom:clamp(8px,1.6vh,18px) !important}
  .mehfil-footer{margin-top:clamp(8px,1.6vh,18px) !important}
  .modal{max-height:100dvh !important;overflow-y:auto !important}
  .dialog{max-height:calc(100dvh - 24px) !important;overflow-y:auto !important}
}

/* Short laptop displays (e.g. 1366x768): compact the card rows and artwork
   without requiring browser zoom-out. */
@media (min-width:701px) and (max-height:820px){
  .app-layout{padding:5px !important;gap:6px !important}
  .app-layout>.table{border-width:6px !important}
  .hand.bottom{height:clamp(96px,16vh,124px) !important;bottom:8px !important}
  .hand.bottom .card{height:clamp(82px,13vh,104px) !important;width:clamp(48px,5.2vw,68px) !important}
  .hand.top{height:clamp(72px,12vh,96px) !important}
  .hand.top .card{height:clamp(54px,9vh,68px) !important;width:clamp(34px,3.6vw,46px) !important}
  .hand.left,.hand.right{height:clamp(220px,42vh,300px) !important}
  .hand.left .card,.hand.right .card{height:clamp(58px,10vh,78px) !important;width:clamp(42px,4.5vw,58px) !important}
  .mehfil-art{height:min(54vh,390px) !important}
  .mehfil-copy h1{font-size:clamp(32px,4.5vw,62px) !important}
  .mehfil-cards{height:clamp(150px,27vh,205px) !important}
  .mehfil-card{height:clamp(105px,17vh,150px) !important;width:clamp(68px,8vw,112px) !important}
}

@media (min-width:701px) and (max-height:680px){
  .mehfil-panel{padding:8px 14px !important}
  .mehfil-art{height:48vh !important;padding:12px !important}
  .mehfil-kicker,.mehfil-footer{font-size:8px !important;margin:5px 0 !important}
  .hand.bottom{height:88px !important}
  .hand.bottom .card{height:74px !important}
}



/* AI player urgency reminders shown when the human card timer reaches 35 seconds */
#botUrgencyReminder{
 position:absolute;left:50%;bottom:clamp(112px,17%,158px);transform:translateX(-50%);
 z-index:95;display:none;align-items:center;gap:9px;
 width:min(520px,86%);padding:10px 15px;border-radius:14px;
 background:linear-gradient(135deg,#fff8df,#ffe39a);
 border:2px solid #d2a13b;color:#173b5b;
 box-shadow:0 5px 18px #0005;font-size:clamp(13px,1.2vw,16px);
 font-weight:900;line-height:1.4;text-align:center;pointer-events:none;
}
#botUrgencyReminder.show{display:flex;animation:botNudgeIn .22s ease-out}
#botUrgencyReminder{flex-direction:column;align-items:center;gap:3px}
#botUrgencyReminder .bot-urgency-name{display:block;white-space:nowrap;color:#9b4b12;font-weight:1000}
#botUrgencyReminder .bot-urgency-text{display:block;flex:0 1 auto}
@keyframes botNudgeIn{from{opacity:0;transform:translate(-50%,8px)}to{opacity:1;transform:translate(-50%,0)}}
@media(max-width:700px){
 #botUrgencyReminder{bottom:clamp(105px,19%,135px);width:92%;padding:8px 10px;font-size:12px}
}

/* Per-turn decision countdown */
.turn-countdown{position:absolute;top:clamp(58px,7vh,82px);right:clamp(12px,2vw,24px);z-index:40;display:none;align-items:center;gap:8px;padding:8px 14px;border:2px solid #d4a84d;border-radius:12px;background:linear-gradient(135deg,#fff4ce,#ffd66b);color:#173d5d;font-weight:900;font-size:clamp(17px,1.7vw,23px);box-shadow:0 3px 12px rgba(0,0,0,.28);font-variant-numeric:tabular-nums}
.turn-countdown.warning{background:linear-gradient(135deg,#ffe4e4,#ff9b9b);border-color:#c52b36;color:#8e101b;animation:timerPulse .7s infinite alternate}
@keyframes timerPulse{from{transform:scale(1)}to{transform:scale(1.045)}}


/* Compact final Run/Hukum selector so the player's hand remains visible. */
#bidModal .dialog.run-choice-compact{
 width:min(96vw,900px) !important;max-width:900px !important;
 max-height:86vh !important;overflow-y:auto !important;
 padding:16px 17px !important;border-radius:16px !important;
}
#bidModal .dialog.run-choice-compact #bidStageContent>div{
 gap:11px !important;align-items:start !important;
}
#bidModal .dialog.run-choice-compact .bid-panel{
 padding:11px !important;border-radius:11px !important;
}
#bidModal .dialog.run-choice-compact .bid-panel h3{
 font-size:16.5px !important;margin:0 0 9px !important;line-height:1.15 !important;
}
#bidModal .dialog.run-choice-compact .bid-number-grid,
#bidModal .dialog.run-choice-compact .bid-color-grid{gap:6px !important;margin-bottom:6px !important}
#bidModal .dialog.run-choice-compact .bid-panel .tool{
 font-size:15px !important;padding:8px 6px !important;min-height:37px !important;
}
#bidModal .dialog.run-choice-compact #bidStageContent .bid-panel>div[style*="border:2px solid"]{
 padding:7px 7px !important;margin:4px 0 6px !important;font-size:12px !important;
}
#bidModal .dialog.run-choice-compact #bidStageContent .bid-panel>div[style*="border:2px solid"] span[style*="font-size:76px"]{
 font-size:50px !important;
}
#bidModal .dialog.run-choice-compact #bidStageContent .bid-panel>div[style*="border:2px solid"] span[style*="font-size:28px"]{
 font-size:21px !important;
}
#bidModal .dialog.run-choice-compact #bidPreview{font-size:13px !important;margin:5px 0 !important}
@media(max-width:700px){
 #bidModal .dialog.run-choice-compact{width:96vw !important;max-width:96vw !important;max-height:82dvh !important;padding:10px 8px !important}
 #bidModal .dialog.run-choice-compact .bid-panel{padding:8px 6px !important}
 #bidModal .dialog.run-choice-compact .bid-panel h3{font-size:12px !important}
 #bidModal .dialog.run-choice-compact .bid-panel .tool{font-size:12px !important;padding:7px 3px !important}
 #bidModal .dialog.run-choice-compact #bidStageContent .bid-panel>div[style*="border:2px solid"] span[style*="font-size:76px"]{font-size:40px !important}
 #bidModal .dialog.run-choice-compact #bidStageContent .bid-panel>div[style*="border:2px solid"] span[style*="font-size:28px"]{font-size:17px !important}
}


/* PHONE HAND FIX: keep all 13 cards legible instead of flex-shrinking them. */
@media (max-width:700px) and (orientation:portrait){
  .hand.bottom{
    height:clamp(112px,16vh,142px) !important;
    padding:0 4px 6px !important;
    justify-content:flex-start !important;
    overflow-x:auto !important; overflow-y:visible !important;
    flex-wrap:nowrap !important;
    scrollbar-width:thin;
    z-index:60 !important;
  }
  .hand.bottom .card{
    flex:0 0 clamp(42px,10vw,50px) !important;
    width:clamp(42px,10vw,50px) !important;
    min-width:clamp(42px,10vw,50px) !important;
    height:clamp(76px,16vw,88px) !important;
    margin-left:clamp(-17px,-3.6vw,-14px) !important;
    border-radius:6px !important;
  }
  .hand.bottom .card:first-child{margin-left:0 !important}
  .hand.bottom .card .corner{font-size:clamp(14px,3.8vw,18px) !important;top:4px !important;left:4px !important}
  .hand.bottom .card .corner span{font-size:clamp(12px,3.1vw,15px) !important}
  .hand.bottom .card .pip{font-size:clamp(27px,7vw,36px) !important}
  #bidModal .dialog.run-choice-compact{max-height:76dvh !important}
}
@media (max-width:380px) and (orientation:portrait){
  .hand.bottom .card{flex-basis:42px !important;width:42px !important;min-width:42px !important;height:72px !important}
}



/* MOBILE SCOREBOARD: show the same live Total Score panel below the game when scrolling */
@media (max-width:700px){
  html, body{
    height:auto !important;
    min-height:100% !important;
    overflow-x:hidden !important;
    overflow-y:auto !important;
    -webkit-overflow-scrolling:touch !important;
    overscroll-behavior-y:contain;
  }
  body{display:block !important}
  .app-layout{
    display:flex !important;
    flex-direction:column !important;
    width:100% !important;
    height:auto !important;
    min-height:0 !important;
    overflow:visible !important;
    padding:0 !important;
    gap:0 !important;
  }
  .app-layout > .table{
    position:relative !important;
    flex:0 0 auto !important;
    width:100% !important;
    height:100dvh !important;
    min-height:560px !important;
    max-height:none !important;
    overflow:hidden !important;
  }
  .app-layout > .mehfil-panel{
    display:flex !important;
    position:relative !important;
    flex:0 0 auto !important;
    width:100% !important;
    height:auto !important;
    min-height:0 !important;
    max-height:none !important;
    overflow:visible !important;
    padding:16px 12px 24px !important;
    margin:0 !important;
    gap:12px !important;
  }
  .mehfil-panel > .scoreboard{
    display:block !important;
    position:relative !important;
    inset:auto !important;
    order:0 !important;
    flex:0 0 auto !important;
    width:100% !important;
    max-width:none !important;
    margin:0 auto 8px !important;
    z-index:5 !important;
  }
  .mehfil-panel > .mehfil-kicker{order:1 !important}
  .mehfil-panel > .mehfil-art{order:2 !important}
  .mehfil-panel > .mehfil-footer{order:3 !important}
}

</style>
<style>

/* PHONE HAND: 6 cards in the upper row, 7 cards in the lower row */
@media (max-width:700px){
  .hand.bottom#hand0{
    left:50% !important;
    right:auto !important;
    bottom:4px !important;
    width:calc(100% - 16px) !important;
    height:clamp(158px,19vh,178px) !important;
    transform:translateX(-50%) !important;
    display:grid !important;
    grid-template-columns:repeat(7,minmax(0,1fr)) !important;
    grid-template-rows:repeat(2,minmax(0,1fr)) !important;
    column-gap:3px !important;
    row-gap:5px !important;
    justify-content:stretch !important;
    align-items:end !important;
    padding:3px 2px 4px !important;
    overflow:visible !important;
    z-index:30 !important;
  }
  .hand.bottom#hand0 .card{
    width:100% !important;
    min-width:0 !important;
    max-width:none !important;
    height:clamp(66px,8.8vh,78px) !important;
    margin:0 !important;
    flex:none !important;
    border-radius:6px !important;
    align-self:end !important;
  }
  /* First six cards sit in the upper row, around the old You-score area */
  .hand.bottom#hand0 .card:nth-child(1){grid-row:1;grid-column:1}
  .hand.bottom#hand0 .card:nth-child(2){grid-row:1;grid-column:2}
  .hand.bottom#hand0 .card:nth-child(3){grid-row:1;grid-column:3}
  .hand.bottom#hand0 .card:nth-child(4){grid-row:1;grid-column:4}
  .hand.bottom#hand0 .card:nth-child(5){grid-row:1;grid-column:5}
  .hand.bottom#hand0 .card:nth-child(6){grid-row:1;grid-column:6}
  /* Remaining seven cards form the lower row */
  .hand.bottom#hand0 .card:nth-child(n+7){grid-row:2}
  .hand.bottom#hand0 .card:nth-child(7){grid-column:1}
  .hand.bottom#hand0 .card:nth-child(8){grid-column:2}
  .hand.bottom#hand0 .card:nth-child(9){grid-column:3}
  .hand.bottom#hand0 .card:nth-child(10){grid-column:4}
  .hand.bottom#hand0 .card:nth-child(11){grid-column:5}
  .hand.bottom#hand0 .card:nth-child(12){grid-column:6}
  .hand.bottom#hand0 .card:nth-child(13){grid-column:7}
  .hand.bottom#hand0 .card .corner{
    top:3px !important;left:4px !important;
    font-size:clamp(12px,3.3vw,16px) !important;
  }
  .hand.bottom#hand0 .card .corner span{
    font-size:clamp(11px,2.9vw,14px) !important;
  }
  .hand.bottom#hand0 .card .pip{
    font-size:clamp(25px,7vw,34px) !important;
  }
  /* Keep You and Bol/Won label above the upper row, not underneath cards */
  .seat.bottom{
    left:50% !important;
    right:auto !important;
    bottom:clamp(176px,21vh,196px) !important;
    width:clamp(118px,38vw,155px) !important;
    transform:translateX(-50%) !important;
    z-index:75 !important;
  }
  .seat.bottom .name,.seat.bottom .score{
    padding:2px 4px !important;
    font-size:clamp(9px,2.5vw,11px) !important;
    line-height:1.05 !important;
  }
}



/* MOBILE SCOREBOARD: show the same live Total Score panel below the game when scrolling */
@media (max-width:700px){
  html, body{
    height:auto !important;
    min-height:100% !important;
    overflow-x:hidden !important;
    overflow-y:auto !important;
    -webkit-overflow-scrolling:touch !important;
    overscroll-behavior-y:contain;
  }
  body{display:block !important}
  .app-layout{
    display:flex !important;
    flex-direction:column !important;
    width:100% !important;
    height:auto !important;
    min-height:0 !important;
    overflow:visible !important;
    padding:0 !important;
    gap:0 !important;
  }
  .app-layout > .table{
    position:relative !important;
    flex:0 0 auto !important;
    width:100% !important;
    height:100dvh !important;
    min-height:560px !important;
    max-height:none !important;
    overflow:hidden !important;
  }
  .app-layout > .mehfil-panel{
    display:flex !important;
    position:relative !important;
    flex:0 0 auto !important;
    width:100% !important;
    height:auto !important;
    min-height:0 !important;
    max-height:none !important;
    overflow:visible !important;
    padding:16px 12px 24px !important;
    margin:0 !important;
    gap:12px !important;
  }
  .mehfil-panel > .scoreboard{
    display:block !important;
    position:relative !important;
    inset:auto !important;
    order:0 !important;
    flex:0 0 auto !important;
    width:100% !important;
    max-width:none !important;
    margin:0 auto 8px !important;
    z-index:5 !important;
  }
  .mehfil-panel > .mehfil-kicker{order:1 !important}
  .mehfil-panel > .mehfil-art{order:2 !important}
  .mehfil-panel > .mehfil-footer{order:3 !important}
}

</style>

<style id="mobile-modal-card-visibility-fix">
/* Keep the player's cards visible below bidding windows on phones.
   The modal content scrolls internally instead of covering the hand. */
@media (max-width:700px) and (orientation:portrait){
  #bidModal.modal.show, #modal.modal.show{
    align-items:flex-start !important;
    justify-items:center !important;
    padding: max(10px, 4dvh) 8px 8px !important;
    overflow-y:auto !important;
  }
  #bidModal .dialog, #modal .dialog{
    max-height:61dvh !important;
    height:auto !important;
    overflow-y:auto !important;
    overscroll-behavior:contain !important;
    margin:0 auto !important;
  }
  #bidModal .dialog.run-choice-compact{
    max-height:61dvh !important;
  }
  /* Preserve the two-row hand at the bottom of the table, outside the modal. */
  .hand.bottom#hand0{z-index:30 !important;}
}
@media (max-width:700px) and (orientation:landscape){
  #bidModal.modal.show, #modal.modal.show{
    align-items:flex-start !important; padding:5px !important; overflow-y:auto !important;
  }
  #bidModal .dialog, #modal .dialog{max-height:72dvh !important;overflow-y:auto !important;}
}


/* MOBILE SCOREBOARD: show the same live Total Score panel below the game when scrolling */
@media (max-width:700px){
  html, body{
    height:auto !important;
    min-height:100% !important;
    overflow-x:hidden !important;
    overflow-y:auto !important;
    -webkit-overflow-scrolling:touch !important;
    overscroll-behavior-y:contain;
  }
  body{display:block !important}
  .app-layout{
    display:flex !important;
    flex-direction:column !important;
    width:100% !important;
    height:auto !important;
    min-height:0 !important;
    overflow:visible !important;
    padding:0 !important;
    gap:0 !important;
  }
  .app-layout > .table{
    position:relative !important;
    flex:0 0 auto !important;
    width:100% !important;
    height:100dvh !important;
    min-height:560px !important;
    max-height:none !important;
    overflow:hidden !important;
  }
  .app-layout > .mehfil-panel{
    display:flex !important;
    position:relative !important;
    flex:0 0 auto !important;
    width:100% !important;
    height:auto !important;
    min-height:0 !important;
    max-height:none !important;
    overflow:visible !important;
    padding:16px 12px 24px !important;
    margin:0 !important;
    gap:12px !important;
  }
  .mehfil-panel > .scoreboard{
    display:block !important;
    position:relative !important;
    inset:auto !important;
    order:0 !important;
    flex:0 0 auto !important;
    width:100% !important;
    max-width:none !important;
    margin:0 auto 8px !important;
    z-index:5 !important;
  }
  .mehfil-panel > .mehfil-kicker{order:1 !important}
  .mehfil-panel > .mehfil-art{order:2 !important}
  .mehfil-panel > .mehfil-footer{order:3 !important}
}

</style>

<style id="mobile-scoreboard-sibling-layout-fix">
@media (max-width:700px){
  html, body{height:auto !important; min-height:100% !important; overflow-x:hidden !important; overflow-y:auto !important;}
  body{display:block !important; width:100% !important;}
  .app-layout{display:flex !important; flex-direction:column !important; width:100% !important; height:auto !important; min-height:0 !important; overflow:visible !important; padding:0 !important; gap:0 !important;}
  .app-layout > .table{flex:0 0 auto !important; width:100% !important; height:100dvh !important; min-height:560px !important; max-height:none !important; overflow:hidden !important;}
  .app-layout > .mehfil-panel{display:flex !important; flex:0 0 auto !important; position:relative !important; inset:auto !important; width:100% !important; height:auto !important; min-height:0 !important; max-height:none !important; overflow:visible !important; flex-direction:column !important; padding:16px 12px 24px !important; margin:0 !important; gap:12px !important; order:1 !important;}
  .app-layout > .mehfil-panel > .scoreboard{display:block !important; position:relative !important; inset:auto !important; order:0 !important; flex:0 0 auto !important; width:100% !important; max-width:none !important; margin:0 auto 8px !important; z-index:5 !important; visibility:visible !important; opacity:1 !important;}
  .app-layout > .mehfil-panel > .mehfil-kicker{order:1 !important;}
  .app-layout > .mehfil-panel > .mehfil-art{order:2 !important;}
  .app-layout > .mehfil-panel > .mehfil-footer{order:3 !important;}
}
</style>


<style id="compact-player-labels">
.seat .score{font-size:12px !important;line-height:1.2 !important;padding:5px 6px !important;white-space:nowrap !important;}
@media(max-width:700px){.seat .score{font-size:10px !important;padding:4px 3px !important;}}
</style>
<style id="scoreboard-layout-restored">
/* Desktop: game table left, scoreboard and Mehfil panel on the right. */
@media (min-width:701px){
  html,body{width:100%;height:auto;min-height:100%;overflow-x:hidden;overflow-y:auto}
  body>.app-layout{
    display:grid !important;
    grid-template-columns:minmax(0,1.12fr) minmax(360px,.88fr) !important;
    align-items:stretch !important;gap:0 !important;padding:12px !important;
    width:100% !important;min-height:100vh !important;
  }
  body>.app-layout>.table{
    display:block !important;position:relative !important;
    width:100% !important;height:calc(100vh - 24px) !important;
    min-height:600px !important;grid-column:1 !important;
  }
  body>.app-layout>.mehfil-panel{
    display:flex !important;position:relative !important;inset:auto !important;
    grid-column:2 !important;grid-row:1 !important;
    flex-direction:column !important;justify-content:flex-start !important;
    min-width:0 !important;min-height:calc(100vh - 24px) !important;
    width:auto !important;height:auto !important;overflow:hidden !important;
  }
  body>.app-layout>.mehfil-panel>.scoreboard{
    display:block !important;position:relative !important;inset:auto !important;
    width:100% !important;max-width:680px !important;margin:0 auto 4px !important;
    transform:none !important;z-index:5 !important;
  }
}
/* Phone: game first; scroll down to the separate score panel. */
@media (max-width:700px){
  html,body{display:block !important;width:100% !important;height:auto !important;min-height:100% !important;overflow-x:hidden !important;overflow-y:auto !important}
  body>.app-layout{
    display:flex !important;flex-direction:column !important;align-items:stretch !important;
    width:100% !important;height:auto !important;min-height:0 !important;
    overflow:visible !important;gap:0 !important;padding:0 !important;margin:0 !important;
  }
  body>.app-layout>.table{
    display:block !important;position:relative !important;order:0 !important;
    flex:0 0 100dvh !important;width:100% !important;height:100dvh !important;
    min-height:560px !important;max-height:none !important;margin:0 !important;
    transform:none !important;z-index:1 !important;
  }
  body>.app-layout>.mehfil-panel{
    display:flex !important;position:relative !important;inset:auto !important;order:1 !important;
    flex:0 0 auto !important;flex-direction:column !important;
    width:100% !important;height:auto !important;min-height:0 !important;max-height:none !important;
    margin:0 !important;transform:none !important;overflow:visible !important;z-index:2 !important;
    padding:18px 12px 28px !important;
  }
  body>.app-layout>.mehfil-panel>.scoreboard{
    display:block !important;position:relative !important;inset:auto !important;order:0 !important;
    flex:0 0 auto !important;width:100% !important;max-width:none !important;height:auto !important;
    margin:0 0 10px !important;transform:none !important;visibility:visible !important;
    opacity:1 !important;z-index:2 !important;
  }
  body>.app-layout>.mehfil-panel>.mehfil-kicker{order:1 !important}
  body>.app-layout>.mehfil-panel>.mehfil-art{order:2 !important}
  body>.app-layout>.mehfil-panel>.mehfil-footer{order:3 !important}
}
</style>


<style id="FINAL_LAYOUT_OVERRIDE_2026">
/* One authoritative layout override: desktop split-screen, phone vertical scroll. */
html, body { margin:0 !important; width:100% !important; min-width:0 !important; }
body > .app-layout { box-sizing:border-box !important; }
@media (min-width:701px) {
  html, body { height:100% !important; min-height:100% !important; overflow:hidden !important; }
  body > .app-layout {
    display:grid !important;
    grid-template-columns:minmax(0, 1.12fr) minmax(320px, .88fr) !important;
    grid-template-rows:minmax(0, 1fr) !important;
    align-items:stretch !important;
    width:100vw !important; height:100vh !important; min-height:0 !important;
    padding:10px !important; gap:10px !important; margin:0 !important;
    overflow:hidden !important;
  }
  body > .app-layout > .table {
    grid-column:1 !important; grid-row:1 !important;
    display:block !important; position:relative !important;
    width:100% !important; height:100% !important; min-width:0 !important;
    min-height:0 !important; max-height:none !important; margin:0 !important;
    overflow:hidden !important; z-index:1 !important;
  }
  body > .app-layout > .mehfil-panel {
    grid-column:2 !important; grid-row:1 !important;
    display:flex !important; position:relative !important; inset:auto !important;
    flex-direction:column !important; justify-content:flex-start !important;
    align-self:stretch !important; width:100% !important; height:100% !important;
    min-width:0 !important; min-height:0 !important; max-height:none !important;
    margin:0 !important; padding:clamp(12px,1.8vw,28px) !important;
    overflow-y:auto !important; overflow-x:hidden !important;
    visibility:visible !important; opacity:1 !important; transform:none !important;
    z-index:2 !important;
    background:radial-gradient(ellipse at 75% 30%,#1a5960 0%,#102d3b 48%,#091b2a 100%) !important;
    border:2px solid #b9954b !important; border-radius:8px !important;
  }
  body > .app-layout > .mehfil-panel > .scoreboard {
    display:block !important; position:relative !important; inset:auto !important;
    order:0 !important; flex:0 0 auto !important; align-self:stretch !important;
    width:100% !important; max-width:none !important; height:auto !important;
    margin:0 auto 12px !important; transform:none !important;
    visibility:visible !important; opacity:1 !important; z-index:3 !important;
  }
}
@media (max-width:700px) {
  html, body {
    display:block !important; width:100% !important; height:auto !important;
    min-height:100% !important; overflow-x:hidden !important; overflow-y:auto !important;
    -webkit-overflow-scrolling:touch !important;
  }
  body { margin:0 !important; }
  body > .app-layout {
    display:flex !important; flex-direction:column !important; align-items:stretch !important;
    width:100% !important; height:auto !important; min-height:0 !important;
    margin:0 !important; padding:0 !important; gap:0 !important; overflow:visible !important;
  }
  body > .app-layout > .table {
    display:block !important; position:relative !important; order:0 !important;
    flex:0 0 100svh !important; width:100% !important;
    height:100svh !important; min-height:600px !important; max-height:none !important;
    margin:0 !important; overflow:hidden !important; transform:none !important; z-index:1 !important;
  }
  body > .app-layout > .mehfil-panel {
    display:flex !important; position:relative !important; inset:auto !important; order:1 !important;
    flex:0 0 auto !important; flex-direction:column !important; align-self:stretch !important;
    width:100% !important; height:auto !important; min-height:0 !important; max-height:none !important;
    margin:0 !important; padding:18px 12px 28px !important; gap:12px !important;
    overflow:visible !important; transform:none !important; visibility:visible !important;
    opacity:1 !important; z-index:2 !important;
    background:radial-gradient(ellipse at 75% 30%,#1a5960 0%,#102d3b 48%,#091b2a 100%) !important;
    border:2px solid #b9954b !important; border-radius:8px !important;
  }
  body > .app-layout > .mehfil-panel > .scoreboard {
    display:block !important; position:relative !important; inset:auto !important;
    order:0 !important; flex:0 0 auto !important; align-self:stretch !important;
    width:100% !important; max-width:none !important; height:auto !important;
    margin:0 0 8px !important; transform:none !important;
    visibility:visible !important; opacity:1 !important; z-index:3 !important;
  }
  body > .app-layout > .mehfil-panel > .mehfil-kicker { order:1 !important; }
  body > .app-layout > .mehfil-panel > .mehfil-art { order:2 !important; }
  body > .app-layout > .mehfil-panel > .mehfil-footer { order:3 !important; }
}
</style>


<style id="phone-scoreboard-after-scroll-final">
/* Phone only: keep the live score table in normal document flow BELOW the game.
   It must never overlay the cards or appear behind the game background. */
@media screen and (max-width:700px){
  html, body{
    display:block !important; width:100% !important; height:auto !important;
    min-height:100% !important; overflow-x:hidden !important; overflow-y:auto !important;
    position:static !important;
  }
  body > .app-layout{
    display:flex !important; flex-direction:column !important;
    align-items:stretch !important; width:100% !important;
    height:auto !important; min-height:0 !important;
    margin:0 !important; padding:0 !important; gap:0 !important;
    overflow:visible !important; position:static !important;
  }
  body > .app-layout > .table{
    display:block !important; position:relative !important;
    order:0 !important; flex:0 0 auto !important;
    width:100% !important; height:100svh !important;
    min-height:600px !important; max-height:none !important;
    margin:0 !important; overflow:hidden !important;
  }
  body > .app-layout > .mehfil-panel{
    display:flex !important; position:static !important; inset:auto !important;
    order:1 !important; flex:0 0 auto !important;
    flex-direction:column !important; align-self:stretch !important;
    box-sizing:border-box !important; width:100% !important;
    height:auto !important; min-height:0 !important; max-height:none !important;
    margin:0 !important; padding:20px 12px 30px !important; gap:14px !important;
    overflow:visible !important; transform:none !important;
    visibility:visible !important; opacity:1 !important;
    border-radius:0 !important; z-index:auto !important;
  }
  body > .app-layout > .mehfil-panel > .scoreboard{
    display:block !important; position:static !important; inset:auto !important;
    order:0 !important; flex:0 0 auto !important; align-self:stretch !important;
    box-sizing:border-box !important; width:100% !important;
    max-width:none !important; height:auto !important; max-height:none !important;
    margin:0 0 10px !important; transform:none !important;
    visibility:visible !important; opacity:1 !important;
    overflow:visible !important; z-index:auto !important;
  }
  body > .app-layout > .mehfil-panel > .mehfil-kicker{order:1 !important}
  body > .app-layout > .mehfil-panel > .mehfil-art{order:2 !important}
  body > .app-layout > .mehfil-panel > .mehfil-footer{order:3 !important}
}
</style>


<style id="baazigar-profile-coins-style">
#profileModal{z-index:300;background:rgba(3,10,20,.94);backdrop-filter:blur(7px)}
#profileModal .profile-dialog{width:min(92vw,480px);max-height:90vh;overflow:auto;padding:24px;background:linear-gradient(145deg,#fff8df,#eaf3ff);border:3px solid #d6ad50;border-radius:20px;box-shadow:0 20px 60px #000b;color:#14283a}
#profileModal h2{text-align:center;margin:4px 0 8px;font-size:26px}
#profileModal .profile-field{display:block;font-weight:800;margin:15px 0 7px}
#profileModal input,#profileModal select{box-sizing:border-box;width:100%;padding:13px;border:2px solid #c5a75d;border-radius:10px;font-size:16px;background:#fff;color:#14283a}
#profileModal .profile-balance{margin:14px 0;padding:12px;border-radius:12px;background:#173e5b;color:#fff;display:flex;justify-content:space-between;align-items:center}
#profileModal .profile-balance strong{color:#ffd66b;font-size:22px}
#profileModal .profile-start{width:100%;padding:14px;border:0;border-radius:12px;background:linear-gradient(135deg,#173e5b,#246b82);color:#fff;font-size:17px;font-weight:900;margin-top:14px;cursor:pointer}
#coinHud{position:absolute;left:50%;top:12px;transform:translateX(-50%);z-index:110;background:#142f43;color:#ffe08a;border:1px solid #d6ad50;border-radius:20px;padding:5px 12px;font-size:12px;font-weight:900;white-space:nowrap}
@media(max-width:700px){#coinHud{top:44px;font-size:11px}}
</style>

<style id="baazigar-ad-layout-redesign">
/* Original BAAZIGAR layout: wide play area + independent information/ad rail.
   This is a fresh composition, not a copy of the reference website. */
html,body{background:#08151f}
body{overflow-x:hidden}
.app-layout{
  grid-template-columns:minmax(0,1.72fr) minmax(300px,.78fr) !important;
  gap:14px !important;
  padding:14px !important;
  align-items:stretch !important;
}
.app-layout>.table{
  min-width:0;
  height:calc(100vh - 28px) !important;
  min-height:640px !important;
  border-radius:18px !important;
  border:7px solid #b78b42 !important;
  background:
    radial-gradient(ellipse at 48% 42%,#174b55 0%,#10333d 58%,#0b222d 100%) padding-box,
    linear-gradient(135deg,#f4d98d,#8c642d,#f7e3a5) border-box !important;
  box-shadow:0 12px 30px #0007,inset 0 0 0 2px #ffffff24 !important;
}
.mehfil-panel{
  min-width:0;
  min-height:calc(100vh - 28px) !important;
  padding:18px !important;
  gap:14px !important;
  justify-content:flex-start !important;
  border:1px solid #c49b55 !important;
  border-radius:18px !important;
  background:linear-gradient(155deg,#173a49 0%,#102b3b 52%,#091c2b 100%) !important;
}
.mehfil-panel>.scoreboard{
  order:1;
  width:100% !important;
  max-width:none !important;
  margin:0 !important;
}
.baazigar-sidebar-ad{
  order:2;
  width:min(100%,336px);
  min-height:250px;
  margin:2px auto 4px;
}
.mehfil-kicker{order:3;margin:0 0 2px !important;letter-spacing:2px}
.mehfil-art{
  order:4;
  min-height:230px !important;
  padding:22px !important;
  border-radius:16px !important;
  background:linear-gradient(145deg,#1b4654,#102d43 60%,#0b2032) !important;
}
.mehfil-copy{max-width:100% !important}
.mehfil-copy h1{font-size:clamp(34px,3vw,54px) !important}
.mehfil-copy p{max-width:78%;font-size:14px !important}
.mehfil-cards{width:30%;right:5%;opacity:.8}
.mehfil-card{width:clamp(58px,6vw,92px);height:clamp(90px,9vw,132px)}
.mehfil-card b{font-size:22px}
.mehfil-card span{font-size:42px}
.mehfil-seal{width:48px;height:48px;font-size:17px}
.mehfil-footer{order:5;margin-top:0 !important}
.baazigar-seo-content{order:6}
.baazigar-ad-slot{
  position:relative;
  display:flex;
  align-items:center;
  justify-content:center;
  flex-direction:column;
  gap:9px;
  box-sizing:border-box;
  border:1px dashed #9aa9b5;
  border-radius:12px;
  background:linear-gradient(145deg,#f3f6fa,#e6edf5);
  color:#536477;
  overflow:hidden;
}
.baazigar-ad-slot .ad-label{
  position:absolute;top:7px;right:9px;
  color:#788797;font-size:9px;font-weight:800;letter-spacing:1.4px;
}
.ad-placeholder-inner{
  display:flex;flex-direction:column;align-items:center;gap:5px;
  color:#637386;text-align:center;
}
.ad-placeholder-inner strong{font-size:17px;color:#42566b}
.ad-placeholder-inner small{font-size:11px;letter-spacing:.4px}
.baazigar-bottom-ad{
  width:min(100% - 28px,970px);
  min-height:110px;
  margin:0 auto 18px;
}
.baazigar-bottom-ad .ad-placeholder-inner strong{font-size:15px}
@media(max-width:900px) and (min-width:701px){
  .app-layout{grid-template-columns:minmax(0,1.45fr) minmax(270px,.8fr) !important;padding:9px !important;gap:9px !important}
  .mehfil-panel{padding:12px !important}
  .mehfil-art{min-height:210px !important;padding:16px !important}
  .mehfil-cards{opacity:.45}
}
@media(max-width:700px){
  .app-layout{display:flex !important;flex-direction:column !important;padding:0 !important;gap:0 !important}
  .app-layout>.table{
    order:1;width:100vw !important;height:100dvh !important;
    min-height:560px !important;border-radius:0 !important;
  }
  .mehfil-panel{
    order:3;width:100% !important;min-height:0 !important;
    padding:18px 14px 22px !important;gap:13px !important;
    border-radius:0 !important;
  }
  .mehfil-panel>.scoreboard{order:1}
  .baazigar-sidebar-ad{
    order:2;width:min(100%,336px);min-height:250px;
    margin:4px auto 8px;
  }
  .mehfil-kicker{order:3}
  .mehfil-art{order:4;min-height:290px !important;padding:18px !important}
  .mehfil-copy{max-width:100% !important}
  .mehfil-copy h1{font-size:clamp(38px,11vw,58px) !important}
  .mehfil-copy p{max-width:95%}
  .mehfil-cards{width:55%;right:5%;bottom:12px;top:auto;opacity:.65}
  .mehfil-footer{order:5}
  .baazigar-seo-content{order:6}
  .baazigar-bottom-ad{
    width:calc(100% - 24px);min-height:100px;margin:12px auto 18px;
  }
}
</style>


<style id="top-coin-leaderboard-style">
.top-coin-board{grid-column:1;grid-row:2;order:2;width:100%;box-sizing:border-box;margin:18px 0 24px;align-self:start;background:linear-gradient(145deg,#f7fbff,#e5f0fb);border:1px solid #9dbbd5;border-radius:13px;overflow:hidden;box-shadow:0 5px 15px #001b3325;color:#153b5a}
.top-coin-board h3{margin:0;padding:10px 12px;text-align:center;background:linear-gradient(90deg,#ffe8a6,#d7ad53);color:#17364c;font-size:16px;border-bottom:1px solid #b78c3e}
.top-coin-subtitle{text-align:center;padding:6px 8px;color:#536b80;font-size:11px;font-weight:700}
.top-coin-board table{width:100%;border-collapse:collapse;table-layout:fixed;text-align:center;font-size:12px}
.top-coin-board th{background:#dcecff;padding:7px 4px;font-size:11px}
.top-coin-board td{padding:8px 4px;border-top:1px solid #c9d9e8;font-weight:700}
.top-coin-board tbody tr:nth-child(even){background:#f1f6fc}
.top-coin-board tbody tr:first-child td{background:#fff0bd;color:#704b08;font-weight:900}
.top-coin-board .top-coin-empty{color:#61778a;font-weight:500}
.top-coin-more{display:block;margin:9px auto 11px;padding:7px 18px;border:1px solid #9c7836;border-radius:18px;background:#173e58;color:#fff;font-weight:800;cursor:pointer}
@media(max-width:700px){.top-coin-board{order:2;grid-column:1;grid-row:auto;width:calc(100% - 24px);margin:18px 12px 22px}.top-coin-board h3{font-size:14px;padding:8px}.top-coin-board table{font-size:11px}.top-coin-board th{font-size:10px;padding:6px 3px}.top-coin-board td{padding:7px 3px}}
</style>


<style id="top-coin-below-hand-final-position">
@media (min-width:701px){
  body>.app-layout>.table{grid-column:1 !important;grid-row:1 !important;}
  body>.app-layout>.mehfil-panel{grid-column:2 !important;grid-row:1 !important;}
  body>.app-layout>#topCoinBoard{grid-column:1 !important;grid-row:2 !important;width:100% !important;margin:12px 0 18px !important;align-self:start !important;position:relative !important;z-index:5 !important;}
}
@media (max-width:700px){
  .app-layout{display:flex !important;flex-direction:column !important;gap:0 !important;}
  body>.app-layout>.table{order:0 !important;}
  body>.app-layout>#topCoinBoard{order:1 !important;width:calc(100% - 24px) !important;margin:12px 12px 18px !important;flex:0 0 auto !important;position:relative !important;z-index:5 !important;}
  body>.app-layout>.mehfil-panel{order:2 !important;}
}
</style>


<style id="baazigar-community-directly-under-13-cards">
/* Bring the leaderboard and community block closer to the visible 13-card hand. */
@media (min-width:701px){
  body>.app-layout>.table{height:calc(100vh - 160px) !important; min-height:600px !important; margin-bottom:160px !important;}
  body>.app-layout>#topCoinBoard{margin-top:8px !important; margin-bottom:4px !important;}
  body>.app-layout>#baazigarCommunity{margin-top:4px !important;}
}
</style>
</head>

<body>
<div class="baazigar-action-bar" id="baazigarActionBar" aria-label="Game actions" style="display:none">
 <div id="surrenderPanel" class="surrender-panel" aria-live="polite" style="display:none">
  <div class="surrender-heading">BAAZI STATUS</div>
  <div class="surrender-stats"><span>Aapka Bol</span><strong id="surrenderBol">-</strong></div>
  <div class="surrender-stats"><span>Ab tak Run</span><strong id="surrenderWon">0</strong></div>
  <button type="button" id="surrenderBtn" class="surrender-button">SURRENDER</button>
  <div class="surrender-hint">Kabhi bhi baazi chhod sakte hain</div>
 </div>
</div>
<div class="app-layout">
<div class="table">

 <div class="topbar">
  <div>
   <button class="tool" id="helpBtn">ℹ️</button>
   <button class="tool" id="newBtn">↻</button>
  </div>
  <div>
   <button class="tool" id="soundBtn">🔔</button>
   <button class="tool" id="scoreBtn">🏆</button>
  </div>
 </div>
 <div id="coinHud">🪙 100 Coins • Baazi: 50</div>
 <div class="turn-countdown" id="turnCountdown" aria-live="polite" aria-label="Aapki baari ka countdown">⏳ <span id="turnCountdownValue">40</span> सेकंड</div>
 <div id="botUrgencyReminder" aria-live="polite"><span class="bot-urgency-name" id="botUrgencyName"></span><span class="bot-urgency-text" id="botUrgencyText"></span></div>


 <div class="notice" id="notice">
  Review your first 5 cards and choose Hukum or PASS.
 </div>



 <div class="status" id="status">
  BAAZIGAR <small>4 players • Trick Taking</small>
 </div>

 <div class="trump-marker" id="topTrumpMarker" aria-label="Selected Hukum"></div>
 <div class="seat top">
  <div class="avatar">🤖</div>
  <div class="name" id="botNameTop">Aarav</div>
  <div class="score" id="score1">Bol: -</div>
 </div>

 <div class="seat left">
  <div class="avatar">🤖</div>
  <div class="name" id="botNameLeft">Priya</div>
  <div class="score" id="score2">Bol: -</div>
 </div>

 <div class="seat right">
  <div class="avatar">🤖</div>
  <div class="name" id="botNameRight">Kabir</div>
  <div class="score" id="score3">Bol: -</div>
 </div>

 <div class="seat bottom">
  <div class="avatar">🧑</div>
  <div class="name">You</div>
  <div class="score" id="score0">Bol: -</div>
 </div>

 <div class="hand top" id="hand1"></div>
 <div class="hand left" id="hand2"></div>
 <div class="hand right" id="hand3"></div>

 <div class="center" id="center">
  <div class="play-slot" id="slot1"></div>
  <div class="play-slot" id="slot3"></div>
  <div class="play-slot" id="slot0"></div>
  <div class="play-slot" id="slot2"></div>
 </div>

 <div class="hand bottom" id="hand0"></div>

 <div class="message" id="message" style="display:none"></div>


 <!-- PLAYER PROFILE AND COIN ENTRY -->
 <div class="modal show" id="profileModal" role="dialog" aria-modal="true" aria-labelledby="profileTitle">
  <div class="dialog profile-dialog">
   <div style="text-align:center;font-size:38px">♠ ♥ ♦ ♣</div>
   <h2 id="profileTitle">BAAZIGAR</h2>
   <p style="text-align:center;margin:0;color:#536579">Apna naam aur baazi ke Coins chunein</p>
   <label class="profile-field" for="playerNameInput">Aapka naam</label>
   <input id="playerNameInput" maxlength="20" autocomplete="nickname" placeholder="Apna naam likhein">
   <div class="profile-balance"><span>Aapka Coin Balance</span><strong id="profileCoinBalance">100 🪙</strong></div>
   <label class="profile-field" for="stakeSelect">Kitne Coins ki baazi?</label>
   <select id="stakeSelect"></select>
   <p id="coinRefillNote" style="font-size:12px;color:#536579;margin:8px 0 0">Coins 50 se kam hone par 100 playing Coins automatically milenge.</p>
   <button type="button" class="profile-start" id="profileContinue">Aage Badhein</button>
  </div>
 </div>

 <!-- GAME TARGET SELECTION MODAL -->
 <div class="modal show" id="gameModeModal" role="dialog" aria-modal="true" aria-labelledby="gameModeTitle">
  <div class="dialog mode-dialog">
   <div style="font-size:38px;margin-bottom:5px">🏆 🃏 🎉</div>
   <h2 id="gameModeTitle">Aap kaunsi Baazi khelna chahte hain?</h2>
   <p class="mode-subtitle">Game shuru karne se pehle apna target score chunein.</p>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px">
    <button type="button" class="tool active" id="chooseComputerMode">🤖 Computer Mode</button>
    <button type="button" class="tool" id="chooseOnlineMode">🌐 Online Friends</button>
   </div>
   <div class="mode-options">
    <button type="button" class="mode-option" id="choose31"><strong>31</strong><span>31 POINTS KI BAAZI</span><span>Chhoti aur tez baazi ⚡</span></button>
    <button type="button" class="mode-option" id="choose51"><strong>51</strong><span>51 POINTS KI BAAZI</span><span>Lambi aur mazedaar baazi 👑</span></button>
   </div>
   <p class="mode-foot">Aapke chune hue target par pahunchne wala pehla khiladi game jeetega.</p>
  </div>
 </div>

 <!-- ONLINE ROOM LOBBY -->
 <div class="modal" id="onlineLobbyModal" role="dialog" aria-modal="true">
  <div class="dialog" style="max-width:460px">
   <h2>🌐 Online Friends Room</h2><p style="font-size:13px;color:#536579">Private room banayein aur 6-digit code/WhatsApp link sirf apne doston ko bhejein. 2, 3 ya 4 human players khel sakte hain; khaali seats AI bots ke liye rahengi.</p>
   <button class="tool" id="createOnlineRoom" style="width:100%">🔒 Private Room Banayein</button>
   <div style="display:flex;gap:6px;margin-top:10px"><input id="joinRoomCode" maxlength="6" inputmode="numeric" placeholder="6-digit code" style="flex:1;min-width:0;padding:10px;text-align:center;letter-spacing:3px"><button class="tool" id="joinOnlineRoom">Join</button></div>
   <div id="onlineRoomInfo" style="display:none;background:#edf6ff;color:#173b59;padding:12px;border-radius:10px;margin-top:12px"><b>ROOM CODE</b><div id="onlineRoomCode" style="font-size:30px;letter-spacing:5px;font-weight:900"></div><button class="tool" id="copyRoomCode">Copy Code</button><div id="onlinePlayers" style="text-align:left;margin-top:8px"></div><p id="onlineRoomStatus" style="font-size:12px"></p></div>
   <p id="onlineError" style="color:#b42332;font-size:12px"></p><button class="tool" id="closeOnlineLobby" style="width:100%">Back</button>
  </div>
 </div>
 <!-- INFO MODAL -->
 <div class="modal" id="modal">
  <div class="dialog">
   <h2 id="modalTitle">Baazigar</h2>
   <p id="modalText"></p>
   <button class="tool" id="restartAfterWin" style="display:none;width:100%;margin:12px 0 8px;font-weight:800" type="button">🔄 Nayi Baazi Shuru Karein</button>
   <button class="tool" id="closeModal">Close</button>
  </div>
 </div>

 <!-- BIDDING MODAL: THREE STAGES -->
 <div class="modal" id="bidModal">
  <div class="dialog">
   <h2 id="bidTitle" style="margin-bottom:5px">Select Hukum</h2>
   <p id="bidDescription" style="font-size:13px;margin-bottom:18px;color:#555">Pehle 5 patton ko dekhkar Hukum chunein ya Pass karein.</p>
   <div id="bidStageContent"></div>
   <div id="bidPreview" style="font-size:14px;font-weight:bold;color:#17486f;margin:8px 0 12px"></div>
   <button class="tool" id="confirmBidBtn" style="width:100%;margin-top:5px" disabled>Confirm</button>
  </div>
 </div>

</div>

<style id="top-coin-placement-final">
@media (min-width:701px){
 body>.app-layout{grid-template-rows:auto auto !important;align-items:start !important;row-gap:0 !important;}
 body>.app-layout>.table{grid-column:1 !important;grid-row:1 !important;}
 body>.app-layout>#topCoinBoard{grid-column:1 !important;grid-row:2 !important;width:100% !important;margin:12px 0 18px !important;position:relative !important;align-self:start !important;}
 body>.app-layout>.mehfil-panel{grid-column:2 !important;grid-row:1 / span 2 !important;}
}
@media (max-width:700px){
 body>.app-layout{display:flex !important;flex-direction:column !important;gap:0 !important;}
 body>.app-layout>.table{order:0 !important;}
 body>.app-layout>#topCoinBoard{order:1 !important;width:calc(100% - 24px) !important;margin:12px 12px 18px !important;position:relative !important;}
 body>.app-layout>.mehfil-panel{order:2 !important;}
}
</style>

 <section class="top-coin-board" id="topCoinBoard" aria-label="Top coin balance leaderboard">
  <h3>🪙 TOP COIN BALANCE</h3>
  <div class="top-coin-subtitle">Sabse zyada Coins wale players</div>
  <table><thead><tr><th>Rank</th><th>Player</th><th>Coins</th></tr></thead>
   <tbody id="topCoinLeaderboardBody"><tr><td colspan="3" class="top-coin-empty">Leaderboard load ho rahi hai...</td></tr></tbody>
  </table>
  <button type="button" id="topCoinShowMore" class="top-coin-more" style="display:none">Show More</button>
 </section>

<section class="mehfil-panel" aria-label="Minus Taas Ki Mehfil introduction">
 <aside class="scoreboard" aria-label="Live scoreboard">
  <h3>🏆 TOTAL SCORE</h3>
  <table>
   <thead><tr><th>Player</th><th>Bol</th><th>Won</th><th>Total Score</th></tr></thead>
   <tbody id="scoreboardBody">
    <tr><td class="player-name">You</td><td>-</td><td>0</td><td>0</td></tr>
    <tr><td class="player-name">Johnny</td><td>-</td><td>0</td><td>0</td></tr>
    <tr><td class="player-name">B-4</td><td>-</td><td>0</td><td>0</td></tr>
    <tr><td class="player-name">Cherry 2000</td><td>-</td><td>0</td><td>0</td></tr>
   </tbody>
  </table>
 </aside>



  <!-- Temporary BAAZIGAR promotion: replace with AdSense after approval. -->
  <div class="baazigar-ad-slot baazigar-sidebar-ad sindoor-promo-slot" aria-label="SINDOOR Haryanvi short film promotion">
    <a class="sindoor-promo-link" href="https://www.facebook.com/share/1FmKbXFd1a/" target="_blank" rel="noopener noreferrer" aria-label="Open Haryanvi Cinema Facebook page">
      <img class="sindoor-promo-image" src="data:image/jpeg;base64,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" alt="SINDOOR – Haryanvi short film teaser by Haryanvi Cinema">
    </a>
  </div>

  <div class="mehfil-kicker">BAAZIGAR • DESI CARD GAME EXPERIENCE</div>
  <div class="mehfil-art">
    <div class="mehfil-copy">
      <div class="mehfil-eyebrow">TAASH KHELO • MEHFIL JAMAO</div>
      <h1>MINUS <span>TAAS KI MEHFIL</span></h1>
      <p>Har chaal mein dimaag, har baazi mein mazaa.</p>
      <div class="mehfil-rule"></div>
      <div class="mehfil-tags"><span>♠ HUKUM</span><span>♥ PAAN</span><span>♦ EENT</span><span>♣ CHIDI</span></div>
      <div class="mehfil-note">Apni chaal chuno. Apna Bol lagao. Mehfil jamao.</div>
    </div>
    <div class="mehfil-cards" aria-hidden="true">
      <div class="mehfil-card card-one"><b>A</b><span>♠</span></div>
      <div class="mehfil-card card-two"><b>K</b><span>♥</span></div>
      <div class="mehfil-card card-three"><b>Q</b><span>♦</span></div>
    </div>
    <div class="mehfil-seal">13<br><small>TAASH</small></div>
  </div>
  <div class="mehfil-footer">MINUS TAAS KI MEHFIL <span>•</span> EK NAYA DESI CARD GAME EXPERIENCE</div>

  <!-- Helpful, visible search content: written for players, not keyword stuffing. -->
  <section class="baazigar-seo-content" aria-labelledby="baazigar-about-title">
    <h2 id="baazigar-about-title">Play BAAZIGAR – Online Indian Taash Card Game</h2>
    <p>BAAZIGAR is a browser-based desi card game inspired by the traditional Minus Taas Ki Mehfil experience. Play a four-player Taash game with three computer opponents, choose your Hukum, make your Bol, follow the suit and try to win tricks. Start playing directly in your browser without downloading an app.</p>
    <h3>How to play Minus Taas</h3>
    <p>Review your cards, select Hukum when prompted and place your Bol. During each trick, follow the lead suit whenever you can. Track the tricks you win and your total score on the live scoreboard. Choose a 31-point or 51-point game and enjoy a classic Indian playing-card experience.</p>
    <h3>Game features</h3>
    <ul>
      <li>Four-player online-style card game with three AI opponents.</li>
      <li>Traditional Taash suits: Hukum (Spades), Paan (Hearts), Eent (Diamonds) and Chidi (Clubs).</li>
      <li>Bol bidding, trick-taking and live score tracking.</li>
      <li>31-point and 51-point game modes.</li>
      <li>Virtual Coins for in-game play; Coins are not real money.</li>
      <li>Play on desktop, tablet or mobile browser.</li>
    </ul>
    <h3>Frequently asked questions</h3>
    <details><summary>Is BAAZIGAR free to play?</summary><p>Yes. You can open the game in a modern web browser and play without paying real money. Coins shown in the game are virtual game tokens only.</p></details>
    <details><summary>Can I play this Taash game on my mobile?</summary><p>Yes. The game layout is designed to work on mobile phones as well as desktop browsers.</p></details>
    <details><summary>What is Minus Taas Ki Mehfil?</summary><p>It is a four-player trick-taking card game experience where players use Hukum, Bol bidding, tricks and scores to compete.</p></details>
    <details><summary>Do I need to download an app?</summary><p>No app download is required. Open the website in your browser and start the game.</p></details>
  </section>
</section>
</div>

<!-- Responsive banner ad space; connect an ad provider after site approval. -->
<div class="baazigar-ad-slot baazigar-bottom-ad" aria-label="Advertisement space">
  <span class="ad-label">ADVERTISEMENT</span>
  <div class="ad-placeholder-inner">
    <strong>BAAZIGAR Ad Space</strong>
    <small>Responsive banner • 728 × 90</small>
  </div>
</div>

<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js"></script>
<script>
window.addEventListener('DOMContentLoaded',()=>{

 const suits=['♠','♥','♣','♦']; // Display order: Hukum, Paan, Chidi, Eent
 const ranks=['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
 // Firebase room lobby connection
 const firebaseConfig={apiKey:"AIzaSyCZysVXuHm5ywIJCOVDrwxbKiM30sMRsfw",authDomain:"baazigar-e77bc.firebaseapp.com",databaseURL:"https://baazigar-e77bc-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"baazigar-e77bc",storageBucket:"baazigar-e77bc.firebasestorage.app",messagingSenderId:"971444192218",appId:"1:971444192218:web:47fb39f9672f213ed0f6e3"};
 let fbAuth=null,fbDb=null,activeRoomCode=null,roomCallback=null,selectedPlayMode='computer',onlineUser=null;
 try{if(window.firebase&&!firebase.apps.length)firebase.initializeApp(firebaseConfig);fbAuth=firebase.auth();fbDb=firebase.database();}catch(e){console.error(e);}
 async function onlineLogin(){if(!fbAuth||!fbDb)throw Error('Firebase SDK load nahi hua. Internet check karein.');if(!fbAuth.currentUser)await fbAuth.signInAnonymously();onlineUser=fbAuth.currentUser;return onlineUser;}
 function roomError(t){$('onlineError').textContent=t||'';}
 function listenRoom(code){if(roomCallback&&activeRoomCode)fbDb.ref('rooms/'+activeRoomCode).off('value',roomCallback);activeRoomCode=code;roomCallback=s=>{let d=s.val();if(!d)return;let ps=Object.values(d.players||{});let botCount=Math.max(0,4-ps.length);let humanRows=ps.map((p,i)=>(i+1)+'. '+p.name+(p.uid===onlineUser.uid?' (You)':'')).join('<br>');let botRows=Array.from({length:botCount},(_,i)=>(ps.length+i+1)+'. 🤖 Computer Bot '+(i+1)).join('<br>');$('onlinePlayers').innerHTML=humanRows+(botRows?'<br>'+botRows:'');$('onlineRoomStatus').textContent=ps.length+' human player(s) connected + '+botCount+' AI bot(s) = 4 seats. 4 dost hona compulsory nahi hai.';$('onlineRoomInfo').style.display='block';};fbDb.ref('rooms/'+code).on('value',roomCallback);fbDb.ref('rooms/'+code+'/players/'+onlineUser.uid).onDisconnect().remove().catch(()=>{});}
 async function createRoom(){try{roomError('Connecting...');let u=await onlineLogin(),code,ref,snap;do{code=String(Math.floor(100000+Math.random()*900000));ref=fbDb.ref('rooms/'+code);snap=await ref.get();}while(snap.exists());await ref.set({code,status:'waiting',hostUid:u.uid,createdAt:firebase.database.ServerValue.TIMESTAMP,players:{[u.uid]:{uid:u.uid,name:playerProfileName||'Player'}}});listenRoom(code);$('onlineRoomCode').textContent=code;roomError('');}catch(e){roomError(e.message+' — Realtime Database Rules check karein.');}}
 async function joinRoom(){try{
  let code=$('joinRoomCode').value.replace(/\D/g,'');
  if(!/^\d{6}$/.test(code)){roomError('6-digit code daalein.');return;}
  roomError('Room check ho raha hai...');
  let u=await onlineLogin(),ref=fbDb.ref('rooms/'+code);
  // Verify the room from the server before writing the joining player's own record.
  let roomSnap=await ref.once('value');
  if(!roomSnap.exists()){roomError('Ye room code Firebase mein nahi mila. Host se latest code lein.');return;}
  let roomData=roomSnap.val()||{},currentPlayers=roomData.players||{};
  if(currentPlayers[u.uid]){listenRoom(code);$('onlineRoomCode').textContent=code;roomError('');return;}
  if(Object.keys(currentPlayers).length>=4){roomError('Is room ki 4 human seats bhar chuki hain.');return;}
  // Write directly to this user's child node. The previous room-level transaction
  // could abort with a null local transaction snapshot even after a successful read.
  let playerRef=ref.child('players').child(u.uid);
  await playerRef.set({uid:u.uid,name:playerProfileName||'Player'});
  let verifySnap=await ref.once('value');
  if(!verifySnap.exists()||!verifySnap.child('players').child(u.uid).exists()){
   roomError('Aapka naam room mein save nahi hua. Firebase Rules check karein.');return;
  }
  listenRoom(code);$('onlineRoomCode').textContent=code;roomError('');
 }catch(e){console.error('BAAZIGAR join error:',e);roomError('Join error: '+(e&&e.message?e.message:String(e)));}}
 let playerProfileName=localStorage.getItem('baazigarPlayerName')||'';
 let coinBalance=Math.max(0,Number(localStorage.getItem('baazigarCoinBalance')||0));
 let selectedStake=50;
 let activeStake=0; // Immutable stake charged for the current game
 let stakeCharged=false;
 let coinGameSettled=false;
 if(coinBalance<50){coinBalance+=100;localStorage.setItem('baazigarCoinBalance',String(coinBalance));}
 let names=[playerProfileName||'You','Aarav','Priya','Kabir'];

 // Fresh Indian names for the three AI seats on every new game.
 const indianNames=[
  'Aarav','Vivaan','Aditya','Arjun','Krishna','Rohan','Rahul','Karan','Ishaan','Dev',
  'Yash','Samar','Manav','Reyansh','Atharv','Nikhil','Varun','Mohit','Harsh','Ankit',
  'Priya','Ananya','Aanya','Diya','Isha','Kavya','Meera','Riya','Saanvi','Aditi',
  'Pooja','Neha','Simran','Muskan','Tanya','Nisha','Ira','Avni','Kiara','Sneha',
  'Anushka','Payal','Sakshi','Shreya','Mahi','Radhika','Tanvi','Jhanvi','Pari','Navya'
 ];
 function assignFreshPlayerNames(){
  let previous=[];
  try{previous=JSON.parse(localStorage.getItem('baazigarLastBotNames')||'[]');}catch(e){}
  let pool=shuffle([...indianNames]);
  let chosen=pool.slice(0,3);
  if(chosen.join('|')===previous.join('|')) chosen=pool.slice(3,6);
  names=[playerProfileName||'You',...chosen];
  const bottomName=document.querySelector('.seat.bottom .name');if(bottomName)bottomName.textContent=names[0];
  try{localStorage.setItem('baazigarLastBotNames',JSON.stringify(chosen));}catch(e){}
  const seatNameIds=['','botNameTop','botNameLeft','botNameRight'];
  for(let p=1;p<=3;p++){
   const el=$(seatNameIds[p]);
   if(el)el.textContent=names[p];
  }
 }

 // Clockwise order:
 // Cherry -> Johnny -> B-4 -> You
 const NEXT_PLAYER=[3,2,0,1];
 const nextPlayer=p=>NEXT_PLAYER[p];

 let hands=[[],[],[],[]];
 let fullDeck=[];
 let trick=[];

 let tricksWon=[0,0,0,0];
 let bids=['-','-','-','-'];
 let bidTargets=[null,null,null,null];
 let totalScores=[0,0,0,0];
 let gameOver=false;
 let targetScore=null; // chosen game length: 31 or 51 points

 let turn=0;
 let trumpSuit=null;
 let phase='bid';
 let round=1;
 // Opening lead rotates clockwise: You -> right -> top -> left -> You.
 let roundStarter=0;
 let makerId=0;
 let animationBusy=false;
 let botTimer=null;
 let bidStage=1;
 let selectedTrump=null;
 let selectedHukumRun=null;
 let selectedHukumSuit=null;
 let selectedColor=null;
 let selectedColorRun=null;
 let firstHukumPassed=false;
 let firstHukumChoices=['PASS','PASS','PASS','PASS'];
 let playerAuctionInfo=['-','-','-','-'];
 let auctionCalls=['-','-','-','-'];
 let allPassedFirstStage=false;
 let selectedBidType='color';
 // Sequential bidding: the opening bidder rotates each round.
 let auctionOrder=[];
 let auctionIndex=0;
 let currentAuctionPlayer=-1;
 let colorBidQueue=[];
 let colorBidIndex=0;
 let fallbackBidQueue=[];
 let fallbackBidIndex=0;
 let minimumColorBid=5;
 let auctionWinner=-1;
 let colorChooser=-1;
 let chooserCommitmentLocked=false;
 let auctionWinningBid=0;
 let auctionWinningSuit='♠';
 let fallbackAuction=false;
 let runChoiceQueue=[];
 let runChoiceIndex=0;
 let selectedRunTarget=null;
 let selectedFinalHukumSuit=null;
 let selectedFinalHukumBid=null;
 let runChoiceConfirmed=false;
 let finalHukumConfirmed=false;

 const $=id=>document.getElementById(id);

 // Human decision timer: 40 seconds for each bidding table and each card turn.
 const DECISION_SECONDS=40;
 let decisionTimerId=null;
 let decisionSecondsLeft=DECISION_SECONDS;
 let decisionTimerContext=null;
 let decisionTimerToken=0;
 let botUrgencyTimeouts=[];
 let botUrgencyHideTimeout=null;
 let botUrgencySequenceStarted=false;
 const botUrgencyLines=[
  'जल्दी करो यार, टाइम खत्म हो रहा है!',
  'प्लीज़ जल्दी पत्ता डालो, सब इंतज़ार कर रहे हैं।',
  'अरे भाई, चाल चलो! सिर्फ़ कुछ सेकंड बचे हैं।',
  'जल्दी करो दोस्त, खेल आगे बढ़ाते हैं।',
  'सोच लिया हो तो पत्ता डाल दो, टाइम निकल रहा है।',
  'भाई प्लीज़, देर मत करो—चाल चलो!',
  'अब आपकी बारी है, जल्दी से कार्ड डालिए।',
  'टाइम कम बचा है, फटाफट चाल चलो!'
 ];
 function hideBotUrgencyReminder(){
  const box=$('botUrgencyReminder');if(box){box.classList.remove('show');box.style.display='none';}
  if(botUrgencyHideTimeout!==null){clearTimeout(botUrgencyHideTimeout);botUrgencyHideTimeout=null;}
 }
 function clearBotUrgencyReminders(){
  botUrgencyTimeouts.forEach(t=>clearTimeout(t));botUrgencyTimeouts=[];
  hideBotUrgencyReminder();botUrgencySequenceStarted=false;
 }
 function showBotUrgencyReminder(playerIndex,line){
  const box=$('botUrgencyReminder'),name=$('botUrgencyName'),message=$('botUrgencyText');
  if(!box||!name||!message)return;
  name.textContent=(names[playerIndex]||'खिलाड़ी')+' :';
  message.textContent=line;
  box.style.display='flex';box.classList.add('show');
  if(botUrgencyHideTimeout!==null)clearTimeout(botUrgencyHideTimeout);
  botUrgencyHideTimeout=setTimeout(()=>{box.classList.remove('show');box.style.display='none';botUrgencyHideTimeout=null;},3000);
 }
 function startBotUrgencyReminders(){
  if(botUrgencySequenceStarted||phase!=='play'||turn!==0||gameOver)return;
  botUrgencySequenceStarted=true;
  // One reminder at 35s, 25s and 15s remaining. Each stays visible for 3 seconds.
  const botSeats=[1,2,3].sort(()=>Math.random()-.5);
  [0,10000,20000].forEach((delay,i)=>{
   const t=setTimeout(()=>{
    if(phase!=='play'||turn!==0||gameOver||decisionTimerContext!=='card')return;
    const line=botUrgencyLines[Math.floor(Math.random()*botUrgencyLines.length)];
    showBotUrgencyReminder(botSeats[i],line);
   },delay);
   botUrgencyTimeouts.push(t);
  });
 }
 function stopDecisionTimer(){
  decisionTimerToken++;
  if(decisionTimerId!==null){clearInterval(decisionTimerId);decisionTimerId=null;}
  decisionTimerContext=null;
  clearBotUrgencyReminders();
  const box=$('turnCountdown');if(box){box.style.display='none';box.classList.remove('warning');}
 }
 function paintDecisionTimer(){
  const box=$('turnCountdown'),value=$('turnCountdownValue');
  if(!box||!value)return;
  value.textContent=String(decisionSecondsLeft);
  box.style.display='flex';
  box.classList.toggle('warning',decisionSecondsLeft<=10);
 }
 let topCoinRows=[];let topCoinExpanded=false;let topCoinListenerAttached=false;
 function renderTopCoinLeaderboard(){
  const body=$('topCoinLeaderboardBody'),more=$('topCoinShowMore');if(!body)return;
  const rows=topCoinExpanded?topCoinRows:topCoinRows.slice(0,5);body.innerHTML='';
  if(!rows.length){body.innerHTML='<tr><td colspan="3" class="top-coin-empty">Abhi leaderboard mein koi player nahi hai.</td></tr>';if(more)more.style.display='none';return;}
  rows.forEach((r,i)=>{const tr=document.createElement('tr');[String(i+1),r.name||'Player',String(Math.max(0,Number(r.coins)||0))+' 🪙'].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.appendChild(td);});body.appendChild(tr);});
  if(more){more.style.display=topCoinRows.length>5?'block':'none';more.textContent=topCoinExpanded?'Show Less':'Show More';}
 }
 async function publishCoinBalance(){
  try{const u=await onlineLogin();if(!u||!fbDb)return;await fbDb.ref('leaderboard/'+u.uid).update({uid:u.uid,name:(playerProfileName||'Player').slice(0,20),coins:Math.max(0,Number(coinBalance)||0),updatedAt:firebase.database.ServerValue.TIMESTAMP});}
  catch(e){console.warn('Top Coin leaderboard update failed:',e&&e.message?e.message:e);}
 }
 function startTopCoinLeaderboard(){
  if(!fbDb||topCoinListenerAttached)return;topCoinListenerAttached=true;
  fbDb.ref('leaderboard').on('value',snap=>{const data=snap.val()||{};topCoinRows=Object.values(data).filter(x=>x&&typeof x==='object').map(x=>({name:String(x.name||'Player').slice(0,20),coins:Math.max(0,Number(x.coins)||0)})).sort((a,b)=>b.coins-a.coins||a.name.localeCompare(b.name));renderTopCoinLeaderboard();},err=>{console.warn('Top Coin leaderboard read failed:',err&&err.message?err.message:err);const body=$('topCoinLeaderboardBody');if(body)body.innerHTML='<tr><td colspan="3" class="top-coin-empty">Leaderboard load nahi ho paayi. Firebase Rules check karein.</td></tr>';});
 }
 const topCoinMoreBtn=$('topCoinShowMore');if(topCoinMoreBtn)topCoinMoreBtn.addEventListener('click',()=>{topCoinExpanded=!topCoinExpanded;renderTopCoinLeaderboard();});
 function saveCoinBalance(){localStorage.setItem('baazigarCoinBalance',String(coinBalance));updateCoinUI();publishCoinBalance();}
 window.addEventListener('baazigar:daily-reward',e=>{const bonus=Math.max(0,Number(e.detail&&e.detail.coins)||0);if(!bonus)return;coinBalance+=bonus;saveCoinBalance();});
 function updateCoinUI(){
  const balanceEl=$('profileCoinBalance');if(balanceEl)balanceEl.textContent=coinBalance+' 🪙';
  const hud=$('coinHud');if(hud)hud.textContent=`🪙 ${coinBalance} Coins • Baazi: ${stakeCharged&&!coinGameSettled?activeStake:selectedStake}`;
  const select=$('stakeSelect');
  if(select){
   const current=Number(select.value)||selectedStake;
   select.innerHTML='';
   for(let n=50;n<=500;n+=50){
    if(n<=coinBalance){
     const o=document.createElement('option');o.value=String(n);o.textContent=n+' Coins';select.appendChild(o);
    }
   }
   if(!select.options.length){
    const o=document.createElement('option');o.value='50';o.textContent='50 Coins';select.appendChild(o);
   }
   const affordable=Math.floor(coinBalance/50)*50;
   const nextStake=Math.min(current,affordable||50);
   select.value=String(nextStake);
   // Never overwrite the stake in the middle of a game. The current game's
   // charged amount is kept separately in activeStake.
   if(!stakeCharged||coinGameSettled)selectedStake=Number(select.value)||50;
  }
 }
 function settleCoinGame(winnerIndex){
  if(coinGameSettled||!stakeCharged)return;
  coinGameSettled=true;
  const playedStake=activeStake||selectedStake;
  if(winnerIndex===0){
   coinBalance+=playedStake*2;
   $('notice').textContent+=` Aap jeete! ${playedStake*2} Coins wapas mile.`;
  }else{
   $('notice').textContent+=` Aapki ${playedStake} Coins ki baazi haar gayi.`;
   // Give one 100-Coin refill after a completed game only when the balance
   // is too low to enter another baazi. Opening/closing the profile cannot farm Coins.
   if(coinBalance<50)coinBalance+=100;
  }
  stakeCharged=false;
  activeStake=0;
  saveCoinBalance();
 }
 function openProfileModal(){
  $('playerNameInput').value=playerProfileName;
  updateCoinUI();
  $('profileModal').classList.add('show');
 }
 $('profileContinue').addEventListener('click',()=>{
  const val=$('playerNameInput').value.trim();if(!val){alert('Apna naam likhein.');$('playerNameInput').focus();return;}
  playerProfileName=val.slice(0,20);localStorage.setItem('baazigarPlayerName',playerProfileName);names[0]=playerProfileName;publishCoinBalance();
  selectedStake=Number($('stakeSelect').value)||50;if(selectedStake>coinBalance){alert('Aapke paas itne Coins nahi hain.');return;}
  const bottomName=document.querySelector('.seat.bottom .name');if(bottomName)bottomName.textContent=playerProfileName;
  $('profileModal').classList.remove('show');$('gameModeModal').classList.add('show');render();
 });
 $('stakeSelect').addEventListener('change',e=>{selectedStake=Number(e.target.value)||50;updateCoinUI();});

 function startDecisionTimer(context){
  stopDecisionTimer();
  const token=++decisionTimerToken;
  decisionTimerContext=context;
  decisionSecondsLeft=DECISION_SECONDS;
  paintDecisionTimer();
  decisionTimerId=setInterval(()=>{
   if(token!==decisionTimerToken){clearInterval(decisionTimerId);return;}
   decisionSecondsLeft--;
   paintDecisionTimer();
   if(decisionTimerContext==='card'&&decisionSecondsLeft===35)startBotUrgencyReminders();
   if(decisionSecondsLeft<=0){
    clearInterval(decisionTimerId);decisionTimerId=null;
    const expiredContext=decisionTimerContext;decisionTimerContext=null;
    handleDecisionTimeout(expiredContext);
   }
  },1000);
 }
 function startHumanTurnTimer(){
  if(phase==='play'&&turn===0&&!gameOver&&!animationBusy)startDecisionTimer('card');
  else stopDecisionTimer();
 }
 // Automatically play the human player's final remaining card when it is legal.
 // Bots already play automatically through botLoop(); this covers the human seat.
 function autoPlayFinalHumanCard(){
  if(phase!=='play'||turn!==0||gameOver||animationBusy||hands[0].length!==1)return false;
  const onlyCard=legalCards(0);
  if(onlyCard.length!==1)return false;
  stopDecisionTimer();
  clearTimeout(botTimer);
  $('message').textContent='Aapka aakhri card apne aap table par ja raha hai.';
  $('notice').textContent='Aakhri bacha hua card automatically play ho raha hai.';
  setTimeout(()=>{
   if(phase!=='play'||turn!==0||gameOver||animationBusy||hands[0].length!==1)return;
   const currentLegal=legalCards(0);
   if(currentLegal.length===1)playCard(0,currentLegal[0]);
  },450);
  return true;
 }
 function handleDecisionTimeout(context){
  const box=$('turnCountdown');if(box){box.style.display='none';box.classList.remove('warning');}
  if(context==='card'){
   if(phase!=='play'||turn!==0||animationBusy)return;
   const card=botChoice(0); // Same legal-card strategy used by the AI, applied to the human hand.
   if(card){$('notice').textContent='समय पूरा हुआ — आपके लिए अपने आप एक सही पत्ता चला दिया गया।';playCard(0,card);}
   return;
  }
  if(context!=='bid'||!$('bidModal').classList.contains('show')||currentAuctionPlayer!==0)return;
  $('notice').textContent='समय पूरा हुआ — उपलब्ध पत्तों के हिसाब से चुनाव अपने आप कर दिया गया।';
  if(bidStage===1){
   const choice=chooseComputerFirstFiveSuit(0);
   if(choice==='PASS'){firstHukumPassed=true;selectedTrump=null;}
   else{firstHukumPassed=false;selectedTrump=choice;}
   $('confirmBidBtn').click();
   return;
  }
  if(bidStage===2){
   if(fallbackAuction){
    const best=suits.map(s=>({s,score:estimateHandStrength(hands[0],s)})).sort((a,b)=>b.score-a.score)[0];
    selectedBidType='hukum';selectedHukumRun=Math.max(2,Math.min(13,estimateHandStrength(hands[0],best.s)));selectedColorRun=null;
    $('confirmBidBtn').click();
   }else{
    selectedColorRun=Math.max(5,Math.min(13,estimateHandStrength(hands[0],firstHukumChoices[colorChooser]||trumpSuit)));
    $('confirmBidBtn').click();
   }
   return;
  }
  if(bidStage===3){
   // Timeout completes only the unfinished table(s). The two selections stay independent.
   if(!runChoiceConfirmed){
    if(selectedRunTarget===null){
     let autoRun=Math.max(2,Math.min(13,estimateHandStrength(hands[0],trumpSuit)));
     const order=(runChoiceQueue&&runChoiceQueue.length)?runChoiceQueue:[...auctionOrder];
     const last=order[order.length-1];
     if(last===0){const others=bidTargets.reduce((sum,v,i)=>sum+(i===0?0:(Number(v)||0)),0);autoRun=Math.max(autoRun,12-others);}
     selectedRunTarget=Math.max(2,Math.min(13,autoRun));
    }
    runChoiceConfirmed=true;
   }
   finishHumanRunAndHukumChoice();
   return;
  }
 }

 function makeDeck(){
  let d=[];
  for(const s of suits){
   for(let i=0;i<13;i++){
    d.push({s,r:ranks[i],v:i+2});
   }
  }
  return d;
 }

 function shuffle(a){
  for(let i=a.length-1;i>0;i--){
   let j=Math.floor(Math.random()*(i+1));
   [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
 }

 function cardHTML(c,back=false){

  if(back)return `<div class="card back"></div>`;

  // Standard playing-card colours: both black suits (Hukam/Chidi) are black;
  // both red suits (Paan/Eent) are red. Suit symbols remain distinct.
  let red=c.s==='♥'||c.s==='♦';

  return `
   <div class="card ${red?'red':'black'}">
    <div class="corner">${c.r}<span>${c.s}</span></div>
    <div class="pip">${c.s}</div>
   </div>
  `;
 }

 function getActiveHukumForSorting(){
  // The suit chosen by the first-five-card Hukum chooser is authoritative
  // while bids are being declared; after that, use the locked trumpSuit.
  const chooserSuit=(colorChooser>=0 && firstHukumChoices[colorChooser] && firstHukumChoices[colorChooser]!=='PASS')
   ? firstHukumChoices[colorChooser] : null;
  return chooserSuit || trumpSuit || null;
 }

 function sortHand(h){
  // Keep all four suits grouped, with the selected Hukum suit always at the far RIGHT.
  // Arrange the other three suits so black/red colours alternate wherever possible.
  // ♠ Hukam and ♣ Chidi are black; ♥ Paan and ♦ Eent are red.
  // The chosen Hukum suit is always last and receives the existing trump-card border.
  // Cards within each suit are ordered by rank.
  const activeHukum=getActiveHukumForSorting();
  const orderByHukum={
   '♥':['♣','♦','♠','♥'], // Chidi, Eent, Hukam, Paan
   '♦':['♣','♥','♠','♦'], // Chidi, Paan, Hukam, Eent
   '♠':['♦','♣','♥','♠'], // Eent, Chidi, Paan, Hukam
   '♣':['♦','♠','♥','♣']  // Eent, Hukam, Paan, Chidi
  };
  const suitOrder=activeHukum&&orderByHukum[activeHukum]
   ? orderByHukum[activeHukum]
   : ['♦','♣','♥','♠'];
  const suitIndex=s=>{
   const i=suitOrder.indexOf(s);
   return i<0?suitOrder.length:i;
  };
  h.sort((a,b)=>suitIndex(a.s)-suitIndex(b.s)||a.v-b.v);
 }

 /* START GAME */
 function startRound(){

  stopDecisionTimer();
  clearTimeout(botTimer);

  hands=[[],[],[],[]];
  trick=[];
  turn=roundStarter;
  trumpSuit=null;
  phase='bid';
  bidStage=1;
  selectedTrump=null;
  selectedHukumRun=null;
  selectedHukumSuit=null;
  selectedColor=null;
  selectedColorRun=null;
  bidMode=null;
  firstHukumPassed=false;
  firstHukumChoices=['PASS','PASS','PASS','PASS'];
  playerAuctionInfo=['-','-','-','-'];
  auctionCalls=['-','-','-','-'];
  allPassedFirstStage=false;
  colorChooser=-1;
  chooserCommitmentLocked=false;
  selectedBidType='color';
  runChoiceQueue=[];runChoiceIndex=0;selectedRunTarget=null;
  selectedFinalHukumSuit=null;selectedFinalHukumBid=null;runChoiceConfirmed=false;finalHukumConfirmed=false;

  bids=['-','-','-','-'];
  bidTargets=[null,null,null,null];
  tricksWon=[0,0,0,0];

  animationBusy=false;

  $('modal').classList.remove('show');
  $('bidModal').classList.remove('show');

  fullDeck=shuffle(makeDeck());

  // First deal: 5 cards to each player for the Hukum / PASS decision.
  // The remaining 32 cards stay in the deck until Step 1 is confirmed.
  for(let i=0;i<4;i++){
   hands[i]=fullDeck.slice(i*5,(i*5)+5);
  }

  hands.forEach(sortHand);
  firstHukumChoices=['PASS','PASS','PASS','PASS'];

  render();

  $('notice').textContent='Sabhi players apne pehle 5 patte dekhkar Hukum ya PASS chun rahe hain.';
  $('message').style.display='none';

  setTimeout(()=>{
   startFirstChoiceAuction();
  },500);
 }

 /* FIND CURRENT WINNER OF THE CARDS ALREADY PLAYED */
 function getCurrentWinner(plays){

  if(!plays.length)return null;

  const ledSuit=plays[0].card.s;

  let winner=plays[0];

  for(let i=1;i<plays.length;i++){

   const current=plays[i];

   const winnerIsTrump=winner.card.s===trumpSuit;
   const currentIsTrump=current.card.s===trumpSuit;

   if(currentIsTrump&&!winnerIsTrump){

    winner=current;

   }else if(currentIsTrump&&winnerIsTrump){

    if(current.card.v>winner.card.v){
     winner=current;
    }

   }else if(!winnerIsTrump&&!currentIsTrump){

    if(current.card.s===ledSuit&&
       winner.card.s!==ledSuit){

     winner=current;

    }else if(current.card.s===winner.card.s&&
             current.card.v>winner.card.v){

     winner=current;

    }

   }

  }

  return winner;
 }

 /*
  SMART LEGAL CARD RULES

  1. Follow the led suit if available.
  2. If a higher card of that suit is available,
     player must play a higher card.
  3. If no higher card is available,
     a lower card of the same suit is allowed.
  4. If player has no led suit, play trump if available.
  5. If a higher trump is available, play higher trump.
  6. If no led suit and no trump, any card is allowed.
 */

 function legalCards(p){

  const hand=hands[p];

  if(!hand.length)return [];

  // First player can lead any card
  if(trick.length===0){
   return [...hand];
  }

  const ledSuit=trick[0].card.s;

  // Find cards of the suit led
  const sameSuit=hand.filter(c=>c.s===ledSuit);

  // If player has led suit
  if(sameSuit.length){

   const currentWinner=getCurrentWinner(trick);

   // SPECIAL CASE: another player has already cut the led suit with Hukum.
   // In this one situation, if we still hold the led suit, ANY card of
   // that led suit is legal (even a smaller one). We must still follow suit;
   // we cannot throw a different suit or waste another Hukum card.
   const hukumHasCut = ledSuit!==trumpSuit &&
    trick.some(play=>play.card.s===trumpSuit);

   if(hukumHasCut){
    return sameSuit;
   }

   // In every other situation, beat the current winning card with a
   // higher card of the led suit when one is available.
   // Must beat the current winning card if possible
   const higherCards=sameSuit.filter(c=>
    c.v>currentWinner.card.v
   );

   return higherCards.length?higherCards:sameSuit;
  }

  // Player has no led suit: check whether Hukum has already cut.
  const trumpCards=hand.filter(c=>c.s===trumpSuit);
  const hukumAlreadyCut = ledSuit!==trumpSuit &&
   trick.some(play=>play.card.s===trumpSuit);

  if(trumpCards.length){

   const currentWinner=getCurrentWinner(trick);

   if(hukumAlreadyCut && currentWinner.card.s===trumpSuit){
    // If a BIGGER Hukum (cut) is still in hand, it must be played.
    // If only smaller Hukum cards remain, player may discard ANY suit.
    const biggerCuts=trumpCards.filter(c=>
     c.v>currentWinner.card.v
    );

    return biggerCuts.length ? biggerCuts : [...hand];
   }

   // Hukum has not cut yet: any Hukum must be used when player
   // cannot follow the led suit.
   if(currentWinner.card.s!==trumpSuit){
    return trumpCards;
   }

   // Hukum is already winning; if a higher Hukum is available,
   // the player must overtake it. Otherwise smaller Hukum is allowed.
   const higherTrump=trumpCards.filter(c=>
    c.v>currentWinner.card.v
   );

   return higherTrump.length?higherTrump:trumpCards;
  }

  // No led suit and no Hukum: any card
  return [...hand];
 }

 /* RENDER */
 function updateSurrenderPanel(){
  const panel=$('surrenderPanel');
  if(!panel)return;
  const canSurrender=phase==='play'&&!gameOver&&Number.isFinite(Number(bidTargets[0]))&&Number(bidTargets[0])>0;
  panel.style.display=canSurrender?'flex':'none';
  const actionBar=$('baazigarActionBar');
  if(actionBar)actionBar.style.display=canSurrender?'flex':'none';
  if(!canSurrender)return;
  $('surrenderBol').textContent=String(Number(bidTargets[0])||0);
  $('surrenderWon').textContent=String(Number(tricksWon[0])||0);
 }

 function render(){

  // Re-apply the dynamic Hukum grouping on every render so a suit chosen
  // during bidding is never left in its old default position.
  hands.forEach(sortHand);

  for(let p=0;p<4;p++){

   const el=$('hand'+p);
   el.innerHTML='';

   if(p===0){

    hands[p].forEach(c=>{

     let wrap=document.createElement('div');
     wrap.innerHTML=cardHTML(c);

     let node=wrap.firstElementChild;

     // Highlight only cards belonging to the selected Hukum suit.
     if(trumpSuit && c.s===trumpSuit) node.classList.add('trump-card');

     if(phase==='play'&&turn===0){

      const legal=legalCards(0).includes(c);

      node.classList.add(legal?'legal':'illegal');

     }

     // Direct click: no separate Play button
     node.addEventListener('click',()=>{

      if(phase!=='play'||turn!==0||animationBusy)return;

      if(!legalCards(0).includes(c)){

       showInvalidMessage(c);
       return;

      }

      playCard(0,c);

     });

     el.appendChild(node);

    });

   }else{

    hands[p].forEach(()=>{

     let wrap=document.createElement('div');
     wrap.innerHTML=cardHTML(null,true);

     el.appendChild(wrap.firstElementChild);

    });

   }

   const displayBid=bids[p]==='pass'?'Pass':bids[p];
   // Keep each player's seat label compact and readable: only Bol and Won.
   $('score'+p).textContent=
    `Bol: ${displayBid}  |  Won: ${tricksWon[p]}`;

  }

  const scoreboardBody=$('scoreboardBody');
  if(scoreboardBody){
   scoreboardBody.innerHTML=names.map((name,p)=>{
    const bid=bids[p]??'-';
    return `<tr class="${turn===p&&phase==='play'?'current':''}"><td class="player-name">${name}</td><td><strong>Bol: ${bid}</strong></td><td><strong>Won: ${tricksWon[p]}</strong></td><td>${totalScores[p]}</td></tr>`;
   }).join('');
  }

  const trumpMarker=$('topTrumpMarker');
  if(trumpMarker){
   if(trumpSuit){
    const suitNames={'♠':'Hukam','♥':'Paan','♦':'Eent','♣':'Chidi'};
    trumpMarker.textContent=`${trumpSuit} ${suitNames[trumpSuit]||trumpSuit}`;
    trumpMarker.style.display='block';
   }else{trumpMarker.textContent='';trumpMarker.style.display='none';}
  }

  let trickNum=13-hands[0].length+1;
  let trumpText=trumpSuit?` • Hukum: ${trumpSuit}`:'';

  $('status').innerHTML=
   `ROUND ${round} <small>${phase==='bid'?'Declare Bol':`Trick ${trickNum}/13${trumpText}`}</small>`;
  updateSurrenderPanel();

 }

 function showInvalidMessage(c){

  if(trick.length===0)return;

  const ledSuit=trick[0].card.s;
  const haveSuit=hands[0].some(x=>x.s===ledSuit);
  const currentWinner=getCurrentWinner(trick);

  if(haveSuit){

   const hukumHasCut = ledSuit!==trumpSuit &&
    trick.some(play=>play.card.s===trumpSuit);

   if(c.s!==ledSuit){

    $('notice').textContent=
     `You must play ${ledSuit}.`;

   }else if(hukumHasCut){

    $('notice').textContent=
     `Hukum has cut the trick. Any ${ledSuit} card is allowed.`;

   }else{

    $('notice').textContent=
     `You must play a higher ${ledSuit} card if available.`;

   }

  }else if(c.s!==trumpSuit&&hands[0].some(x=>x.s===trumpSuit)){

   const hukumAlreadyCut = ledSuit!==trumpSuit &&
    trick.some(play=>play.card.s===trumpSuit);
   const biggerCuts=hands[0].filter(x=>
    x.s===trumpSuit && x.v>currentWinner.card.v
   );

   if(hukumAlreadyCut && currentWinner.card.s===trumpSuit && !biggerCuts.length){
    $('notice').textContent=
     `Only smaller Hukum remains. You may play any suit.`;
   }else if(hukumAlreadyCut && currentWinner.card.s===trumpSuit && biggerCuts.length){
    $('notice').textContent=
     `A bigger Hukum is available. You must play the bigger cut.`;
   }else{
    $('notice').textContent=
     `You have no ${ledSuit}. Play Hukum ${trumpSuit}.`;
   }

  }else{

   $('notice').textContent=
    'This card is not valid for this turn.';

  }

 }

 /* SEQUENTIAL AUCTION SYSTEM
    - Every round starts bidding from roundStarter, then clockwise.
    - Each player sees their first five cards and chooses a colour or PASS.
    - If one or more choose a colour, only those players bid for the number.
      First eligible bid starts at 5; after each accepted bid the next minimum rises by 1.
    - Highest bid wins and only that player's colour becomes Hukum.
    - If everyone passes, all four compete in the Hukum 1-13 / Color 10-13 fallback auction.
 */
 let bidMode=null;
 function renderBidStage(){
  const content=$('bidStageContent');
  const title=$('bidTitle');
  const desc=$('bidDescription');
  const preview=$('bidPreview');
  const confirm=$('confirmBidBtn');
  const bidDialog=$('bidModal').querySelector('.dialog');
  const isFinalChoice=(bidStage===3);
  bidDialog.classList.toggle('run-choice-compact',isFinalChoice);
  title.style.display=isFinalChoice?'none':'';
  desc.style.display=isFinalChoice?'none':'';
  content.innerHTML='';
  confirm.disabled=true;
  confirm.style.display='block';
  const playerName=names[currentAuctionPlayer]||'Player';
  if(bidStage===1){
   title.textContent=`${playerName} — Rang Chunein ya PASS`;
   desc.textContent=`${playerName} apne pehle 5 patte dekhkar rang chunein ya PASS karein.`;
   content.innerHTML=`
    <div style="font-size:12px;font-weight:bold;color:#777;text-align:left;margin-bottom:8px">Bidding turn ${auctionIndex+1} of 4</div>
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:14px">
     <button type="button" class="tool stage1-suit" data-suit="♠">♠ Hukam</button>
     <button type="button" class="tool stage1-suit" data-suit="♥">♥ Paan</button>
     <button type="button" class="tool stage1-suit" data-suit="♦">♦ Eent</button>
     <button type="button" class="tool stage1-suit" data-suit="♣">♣ Chidi</button>
    </div>
    <button class="tool" id="passHukumBtn" style="width:100%">PASS</button>`;
   preview.textContent='Apne patte dekhkar ek rang chunein ya PASS karein.';
   content.querySelectorAll('.stage1-suit').forEach(btn=>{
    if(btn.dataset.suit===selectedTrump)btn.classList.add('active');
    btn.addEventListener('click',()=>{selectedTrump=btn.dataset.suit;firstHukumPassed=false;renderBidStage()});
   });
   const passBtn=$('passHukumBtn');
   if(firstHukumPassed)passBtn.classList.add('active');
   passBtn.addEventListener('click',()=>{firstHukumPassed=true;selectedTrump=null;renderBidStage()});
   confirm.textContent=firstHukumPassed?'Confirm PASS':selectedTrump?`Confirm ${getSuitName(selectedTrump)}`:'Select Rang / PASS';
   confirm.disabled=!(firstHukumPassed||selectedTrump);
  }else if(bidStage===2){
   title.textContent=`${playerName} — Bol Chunein`;
   if(fallbackAuction){
    desc.textContent='Sabhi ne pehle rang par PASS kiya. Hukum 1–13 ya kisi bhi rang mein Color Bol 10–13 chunein.';
    content.innerHTML=`
     <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      <section class="bid-panel"><h3>♠ Hukum Bol (1–13)</h3><div class="bid-number-grid" id="hukumNumbers">${Array.from({length:13},(_,i)=>i+1).map(n=>`<button class="tool hukum-number" data-val="${n}">${n}</button>`).join('')}</div></section>
      <section class="bid-panel"><h3>Color Bol (10–13)</h3><div class="bid-color-grid" id="colorSuitChoices">${[['♠','Hukam'],['♥','Paan'],['♦','Eent'],['♣','Chidi']].map(([s,n])=>`<button class="tool color-pick" data-suit="${s}">${s} ${n}</button>`).join('')}</div><div class="bid-number-grid" id="colorNumbers">${[10,11,12,13].map(n=>`<button class="tool color-number" data-val="${n}">${n}</button>`).join('')}</div></section>
     </div><button class="tool" id="fallbackPassBtn" style="width:100%;margin-top:10px">PASS</button>`;
    content.querySelectorAll('.hukum-number').forEach(btn=>btn.addEventListener('click',()=>{
     selectedBidType='hukum';selectedHukumRun=Number(btn.dataset.val);selectedColorRun=null;
     content.querySelectorAll('.hukum-number').forEach(b=>b.classList.toggle('active',b===btn));
     content.querySelectorAll('.color-number').forEach(b=>b.classList.remove('active'));
     updateFallbackPreview();
    }));
    content.querySelectorAll('.color-pick').forEach(btn=>btn.addEventListener('click',()=>{
     selectedColor=btn.dataset.suit;selectedBidType='color';
     content.querySelectorAll('.color-pick').forEach(b=>b.classList.toggle('active',b===btn));
     updateFallbackPreview();
    }));
    content.querySelectorAll('.color-number').forEach(btn=>btn.addEventListener('click',()=>{
     selectedColorRun=Number(btn.dataset.val);selectedBidType='color';selectedHukumRun=null;
     content.querySelectorAll('.color-number').forEach(b=>b.classList.toggle('active',b===btn));
     content.querySelectorAll('.hukum-number').forEach(b=>b.classList.remove('active'));
     updateFallbackPreview();
    }));
    $('fallbackPassBtn').addEventListener('click',()=>{selectedBidType='pass';selectedHukumRun=null;selectedColorRun=null;preview.textContent='Aapne fallback bidding mein PASS kiya.';confirm.disabled=false;confirm.textContent='Confirm PASS'});
    function updateFallbackPreview(){
     if(selectedBidType==='hukum'&&selectedHukumRun){preview.textContent=`Hukum Bol: ${selectedHukumRun}`;confirm.disabled=false;}
     else if(selectedBidType==='color'&&selectedColor&&selectedColorRun){preview.textContent=`${getSuitName(selectedColor)} Color Run: ${selectedColorRun}`;confirm.disabled=false;}
     else{preview.textContent='Hukum ya Color mein se ek poori bol chunein.';confirm.disabled=true;}
     confirm.textContent='Confirm Bol';
    }
    updateFallbackPreview();
   }else{
    const suit=firstHukumChoices[colorChooser];
    desc.textContent=`Aap pehle 5 patton ke aadhar par ${getSuitName(suit)} Hukum chun chuke hain. Pehle 5 patte dekhkar apna pehla commitment 5 se 13 Run tak chunein. Baaki players apne 13 patte dekhkar alag Run declare karenge; total Run par 13 ki limit nahi hai.`;
    const nums=Array.from({length:9},(_,i)=>i+5);
    content.innerHTML=`<section class="bid-panel" style="width:100%;box-sizing:border-box"><h3>${getSuitName(suit)} Hukum — Pehla Run Commitment (5–13)</h3><div class="bid-number-grid">${nums.map(n=>`<button class="tool color-number" data-val="${n}">${n}</button>`).join('')}</div></section>`;
    content.querySelectorAll('.color-number').forEach(btn=>btn.addEventListener('click',()=>{
     selectedColorRun=Number(btn.dataset.val);
     content.querySelectorAll('.color-number').forEach(b=>b.classList.toggle('active',b===btn));
     preview.textContent=`${getSuitName(suit)} Hukum: aapka pehla Run commitment ${selectedColorRun}`;
     confirm.textContent='Confirm Run';confirm.disabled=false;
    }));
    preview.textContent=`Pehle 5 patton ko dekhkar 5–13 ka commitment chunein.`;
   }
  }else if(bidStage===3){
   title.textContent=`${playerName} — Final Run + Final Hukum Color`;
   const maxRun=13;
   const noOneChoseColor=allPassedFirstStage||colorChooser<0;
   const chooserName=noOneChoseColor?'Kisi ne nahi':(names[colorChooser]||'Player');
   const firstColorText=noOneChoseColor?'Koi rang select nahi hua — Default Hukum (♠) rahega':`${trumpSuit} ${getSuitName(trumpSuit)}`;
   desc.textContent=noOneChoseColor
    ? 'Kisi bhi player ne pehle 5 patte dekhkar rang select nahi kiya. Isliye is round mein default Hukum ♠ hi rahega.'
    : `${chooserName} ne pehle ${getSuitName(trumpSuit)} rang chuna tha. Dono tables alag-alag confirm karein: pehle apna Run, phir Final Hukum Color Bol.`;
   content.innerHTML=`<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start">
    <section class="bid-panel" style="width:100%;box-sizing:border-box;text-align:center">
     <h3>FINAL RUN • AAPKI 13-CARD HAND</h3>
     <div style="margin:7px 0 10px;padding:12px 10px;border:2px solid #d4a84d;border-radius:12px;background:linear-gradient(135deg,#fff8e7,#fff0c9);color:#173d5d;font-size:14px;font-weight:800;line-height:1.5;box-shadow:0 2px 8px rgba(23,61,93,.14)">
      <div style="font-size:15px">रंग चुनने वाला: <span style="color:#9a4b20">${chooserName==='Kisi ne nahi'?'किसी ने नहीं':chooserName}</span></div>
      <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-top:3px">
       <span style="font-size:76px;line-height:.95;font-weight:900;color:${trumpSuit==='♥'?'#d51f3b':trumpSuit==='♦'?'#c65b13':trumpSuit==='♣'?'#111111':'#111111'};text-shadow:0 2px 3px rgba(0,0,0,.16)">${trumpSuit}</span>
       <span style="font-size:28px;font-weight:900;color:${trumpSuit==='♥'?'#c5162e':trumpSuit==='♦'?'#a94b08':trumpSuit==='♣'?'#111111':'#111111'}">${noOneChoseColor?'हुकुम में बोलें':(trumpSuit==='♥'?'पान में बोलें':trumpSuit==='♦'?'ईंट में बोलें':trumpSuit==='♣'?'चिड़ी में बोलें':'हुकुम में बोलें')}</span>
      </div>
      ${noOneChoseColor?'<div style="font-size:12px;margin-top:5px;color:#674b12">कोई रंग नहीं चुना गया — डिफॉल्ट हुकुम रहेगा</div>':''}
     </div>
     <div class="bid-number-grid" style="grid-template-columns:repeat(4,1fr)">${Array.from({length:12},(_,i)=>i+2).map(n=>`<button type="button" class="tool run-target-number" data-val="${n}" aria-label="${n} Run">${n}</button>`).join('')}</div>
     <div style="font-size:12px;font-weight:700;color:#9a4b20;margin-top:8px">Minimum 2 Run • Maximum 13 Run per player • Total par koi limit nahi</div>
     <button type="button" class="tool" id="confirmRunOnlyBtn" style="width:100%;margin-top:10px">Confirm Run</button>
    </section>
    <section class="bid-panel" style="width:100%;box-sizing:border-box;text-align:center">
     <h3>FINAL HUKUM COLOR • 10–13</h3>
     <div class="bid-color-grid" style="grid-template-columns:1fr 1fr">${[['♠','Hukam'],['♥','Paan'],['♦','Eent'],['♣','Chidi']].map(([su,n])=>{
      const style=su==='♥'?'background:#ffe1e1;color:#c5162e;border:2px solid #d94a59':su==='♦'?'background:#fff0d6;color:#b65312;border:2px solid #d58b32':su==='♣'?'background:#eeeeee;color:#111111;border:2px solid #333333':'background:#eeeeee;color:#111111;border:2px solid #333333';
      return `<button type="button" class="tool final-hukum-suit" data-suit="${su}" style="${style}">${su} ${n}</button>`;
     }).join('')}</div>
     <div class="bid-number-grid" style="grid-template-columns:repeat(4,1fr);margin-top:8px">${[10,11,12,13].map(n=>`<button type="button" class="tool final-hukum-number" data-val="${n}">${n}</button>`).join('')}</div>
     <div style="font-size:12px;font-weight:700;color:#17486f;margin-top:8px">${noOneChoseColor?'किसी ने पहले रंग नहीं चुना, इसलिए डिफॉल्ट हुकुम रहेगा। आप चाहें तो यहाँ रंग बदल सकते हैं।':'यहाँ चुना गया रंग चारों खिलाड़ियों का अंतिम हुकुम होगा। यह रन वाली टेबल से अलग है।'}</div>
     <button type="button" class="tool" id="confirmHukumOnlyBtn" style="width:100%;margin-top:10px">Confirm Hukum Color</button>
    </section>
   </div>`;
   selectedRunTarget=null;selectedFinalHukumSuit=noOneChoseColor?'♠':null;selectedFinalHukumBid=null;
   if(noOneChoseColor){const defaultSuit=content.querySelector('.final-hukum-suit[data-suit="♠"]');if(defaultSuit)defaultSuit.classList.add('active');}
   runChoiceConfirmed=false;finalHukumConfirmed=false;
   content.querySelectorAll('.run-target-number').forEach(btn=>btn.addEventListener('click',()=>{
    selectedRunTarget=Number(btn.dataset.val);
    runChoiceConfirmed=false;
    content.querySelectorAll('.run-target-number').forEach(b=>b.classList.toggle('active',b===btn));
    $('confirmRunOnlyBtn').textContent='Confirm Run';
    preview.textContent=`Aapne ${selectedRunTarget} Run select kiya. Is table ka Confirm Run dabayein.`;
   }));
   content.querySelectorAll('.final-hukum-suit').forEach(btn=>btn.addEventListener('click',()=>{
    selectedFinalHukumSuit=btn.dataset.suit;finalHukumConfirmed=false;
    content.querySelectorAll('.final-hukum-suit').forEach(b=>b.classList.toggle('active',b===btn));
    $('confirmHukumOnlyBtn').textContent='Confirm Hukum Color';
    preview.textContent=`Final Hukum rang ${getSuitName(selectedFinalHukumSuit)} select hua. Ab isi table mein 10–13 ka number select karein.`;
   }));
   content.querySelectorAll('.final-hukum-number').forEach(btn=>btn.addEventListener('click',()=>{
    selectedFinalHukumBid=Number(btn.dataset.val);finalHukumConfirmed=false;
    content.querySelectorAll('.final-hukum-number').forEach(b=>b.classList.toggle('active',b===btn));
    $('confirmHukumOnlyBtn').textContent='Confirm Hukum Color';
    preview.textContent=`Color Bol ${selectedFinalHukumBid} select hua. Hukum Color table ka Confirm dabayein.`;
   }));
   $('confirmRunOnlyBtn').addEventListener('click',()=>{
    if(selectedRunTarget===null){preview.textContent='Pehle left table se apna Run 2–13 select karein.';return;}
    if(selectedRunTarget<2||selectedRunTarget>13){preview.textContent='Har player 2 se 13 Run ke beech apna alag target chun sakta hai.';return;}
    runChoiceConfirmed=true;$('confirmRunOnlyBtn').textContent=`Run ${selectedRunTarget} Confirmed ✓`;
    preview.textContent='Aapka Run confirm ho gaya. Ab isi pehle se tay Hukum ke saath game shuru ho raha hai.';
    finishHumanRunAndHukumChoice();
   });
   $('confirmHukumOnlyBtn').addEventListener('click',()=>{
    if(!selectedFinalHukumSuit){preview.textContent='Right table mein pehle koi bhi ek Hukum rang chunein.';return;}
    if(selectedFinalHukumBid===null){preview.textContent='Right table mein 10, 11, 12 ya 13 mein se number chunein.';return;}
    finalHukumConfirmed=true;$('confirmHukumOnlyBtn').textContent='Hukum Color Confirmed ✓';
    if(runChoiceConfirmed){
     preview.textContent='Hukum Color aur Run dono alag-alag confirm ho gaye. Game shuru ho raha hai.';
     finishHumanRunAndHukumChoice();
    }else{
     preview.textContent='Aapka Hukum rang aur 10–13 confirm ho gaya. Ab left wali table mein apna Run chun kar Confirm Run dabayein. Is rang ka Hukum chaaron players par lagega.';
     startDecisionTimer('bid');
    }
   });
   // Either table may be confirmed first. Neither table changes the other's selection.
   // The game begins only after both independent confirmations are complete.
   confirm.textContent='Sirf Confirm Run dabakar game shuru karein';confirm.disabled=true;confirm.style.display='none';

  }
 }
 function getSuitName(s){return {'♠':'Hukam','♥':'Paan','♦':'Eent','♣':'Chidi'}[s]||s}
 function openBidStage(stage){bidStage=stage;renderBidStage();$('bidModal').classList.add('show');if(currentAuctionPlayer===0)startDecisionTimer('bid');}

 // Estimate likely tricks from a player's actual cards.
 function estimateHandStrength(hand, trump){
  // Estimate tricks from the actual 13-card hand. This is an independent
  // estimate for each player: it is NOT reduced to fit a table-wide total.
  const counts={'♠':0,'♥':0,'♦':0,'♣':0};
  for(const c of hand)counts[c.s]++;
  let points=0;
  const rankPower={'A':1.00,'K':0.62,'Q':0.38,'J':0.22,'10':0.12};
  for(const suit of suits){
   const cards=hand.filter(c=>c.s===suit).sort((a,b)=>b.v-a.v);
   const n=cards.length;
   if(!n)continue;
   // Aces are strong in every suit; K/Q/J gain value when supported by length.
   cards.forEach((c,index)=>{
    let v=rankPower[c.r]||0;
    if(c.r==='K' && n>=2)v+=0.10;
    if(c.r==='Q' && n>=3)v+=0.08;
    if(c.r==='J' && n>=4)v+=0.05;
    if(index>0 && c.r!=='A')v*= (n>=4?0.78:0.58);
    if(suit===trump)v*=1.28;
    points+=v;
   });
   // Trump length creates extra control; long side suits also protect honors.
   if(suit===trump){
    if(n>=2)points+=(n-1)*0.34;
    if(n>=4)points+=(n-3)*0.30;
    if(n>=6)points+=(n-5)*0.22;
   }else{
    if(n>=5)points+=(n-4)*0.16;
    if(n===1 && (cards[0].r==='A'||cards[0].r==='K'))points+=0.08;
   }
  }
  const trumpCount=counts[trump]||0;
  // A void in a side suit can create ruffing chances when trump is available.
  for(const suit of suits){
   if(suit!==trump && counts[suit]===0 && trumpCount>=2)points+=0.38;
   else if(suit!==trump && counts[suit]===1 && trumpCount>=3)points+=0.12;
  }
  // Calibrate the raw honor/length score against real trick outcomes.
  // The previous raw sum systematically overcalled: random 13-card hands
  // averaged about 3.7 predicted tricks, before the 2-trick minimum. That
  // inflated the table total in almost every round. A 0.65 calibration
  // keeps strong A/K/Q-heavy and long-trump hands higher, while ordinary
  // hands usually land around 2-3 tricks. The chooser's first-five
  // commitment remains governed by its existing 5-13 minimum rule.
  const calibrated = hand.length >= 12 ? points * 0.65 : points;
  return Math.max(0,Math.min(13,Math.round(calibrated)));
 }
 function chooseComputerFirstFiveSuit(p){
  const hand=hands[p];let bestSuit=null,bestScore=0;
  for(const suit of suits){
   const cards=hand.filter(c=>c.s===suit);
   const honors=cards.reduce((sum,c)=>sum+({A:1.15,K:0.72,Q:0.42,J:0.20,10:0.10}[c.r]||0),0);
   const score=honors+Math.max(0,cards.length-1)*0.24;
   if(score>bestScore){bestScore=score;bestSuit=suit;}
  }
  return bestScore>=0.75?bestSuit:'PASS';
 }
 function startFirstChoiceAuction(){
  // Give the human player a Hukum/colour choice in EVERY round.
  // If the human passes, AI players get their turns in the round's rotating order.
  const rotatingOrder=[roundStarter];
  for(let i=1;i<4;i++)rotatingOrder.push(nextPlayer(rotatingOrder[i-1]));
  auctionOrder=[0,...rotatingOrder.filter(p=>p!==0)];
  auctionIndex=0;currentAuctionPlayer=-1;firstHukumChoices=['PASS','PASS','PASS','PASS'];
  selectedTrump=null;firstHukumPassed=false;fallbackAuction=false;
  chooserCommitmentLocked=false;colorChooser=-1;selectedColorRun=null;
  processFirstChoiceTurn();
 }
 function processFirstChoiceTurn(){
  if(auctionIndex>=auctionOrder.length){finishFirstChoiceAuction();return;}
  currentAuctionPlayer=auctionOrder[auctionIndex];
  if(currentAuctionPlayer===0){selectedTrump=null;firstHukumPassed=false;openBidStage(1);return;}
  const choice=chooseComputerFirstFiveSuit(currentAuctionPlayer);
  firstHukumChoices[currentAuctionPlayer]=choice;
  if(choice!=='PASS'){
   colorChooser=currentAuctionPlayer;
   selectedColorRun=Math.max(5,Math.min(13,estimateHandStrength(hands[currentAuctionPlayer],choice)));
   firstHukumChoices.forEach((v,i)=>{if(i!==colorChooser&&v==='PASS')playerAuctionInfo[i]='Run declare pending';});
   finishFirstChoiceAuction();return;
  }
  auctionIndex++;processFirstChoiceTurn();
 }
 function dealRemainingCards(){
  hands[0].push(...fullDeck.slice(20,28));hands[1].push(...fullDeck.slice(28,36));
  hands[2].push(...fullDeck.slice(36,44));hands[3].push(...fullDeck.slice(44,52));
  hands.forEach(sortHand);render();
 }
 function finishFirstChoiceAuction(){
  allPassedFirstStage=firstHukumChoices.every(x=>x==='PASS');
  $('bidModal').classList.remove('show');
  dealRemainingCards();
  if(allPassedFirstStage){
   // Nobody selected a suit from the first five cards: retain default Hukum (spades).
   // The human still declares Run and chooses only the 10–13 Hukum Bol number;
   // the Hukum suit itself is fixed and cannot be changed in this all-PASS case.
   fallbackAuction=false;trumpSuit='♠';auctionWinningSuit='♠';auctionWinner=roundStarter;makerId=roundStarter;
   hands.forEach(sortHand);
   colorChooser=-1;chooserCommitmentLocked=true;
   bids=['-','-','-','-'];bidTargets=[0,0,0,0];
   playerAuctionInfo=['PASS — default Hukum','PASS — default Hukum','PASS — default Hukum','PASS — default Hukum'];
   $('notice').textContent='Kisi ne pehle 5 patton se rang nahi chuna. Is round mein default Hukum ♠ rahega.';
   runChoiceQueue=[...auctionOrder];runChoiceIndex=0;
   processRunChoiceTurn();
  }else{
   fallbackAuction=false;
   if(colorChooser<0)colorChooser=auctionOrder.find(p=>firstHukumChoices[p]!=='PASS');
   trumpSuit=firstHukumChoices[colorChooser];
   auctionWinner=colorChooser;auctionWinningSuit=trumpSuit;makerId=colorChooser;
   hands.forEach(sortHand);
   bids=['-','-','-','-'];bidTargets=[0,0,0,0];
   $('notice').textContent=`${names[colorChooser]} ne pehle 5 patton se ${getSuitName(trumpSuit)} Hukum chuna. Ab baaki players apne 13 patton ke hisaab se Run declare karenge.`;
   if(colorChooser===0){selectedColorRun=null;openBidStage(2);return;}
   bidTargets[colorChooser]=selectedColorRun;
   bids[colorChooser]=`${selectedColorRun}`;
   chooserCommitmentLocked=true;
   auctionCalls[colorChooser]=`${getSuitName(trumpSuit)} Hukum commitment: ${selectedColorRun}`;
   playerAuctionInfo[colorChooser]='Hukum chooser';
   beginOtherRunDeclarations();
  }
 }
 function registerAuctionBid(player,bid,suit,type='color'){
  if(bid>auctionWinningBid){auctionWinner=player;auctionWinningBid=bid;auctionWinningSuit=suit;}
  if(type==='hukum'){auctionCalls[player]=`Hukum Bol: ${bid}`;playerAuctionInfo[player]='PASS (first choice)';}
  else {auctionCalls[player]=`${getSuitName(suit)} Color Bol: ${bid}`;playerAuctionInfo[player]=`${getSuitName(firstHukumChoices[player])} chuna`; }
  bidTargets[player]=bid;
 }
 function beginOtherRunDeclarations(){
  runChoiceQueue=auctionOrder.filter(p=>p!==colorChooser);
  // Safety guard: the Hukum chooser has already committed 5–13 in Stage 2.
  // Never ask that player to declare a second Run in Stage 3.
  if(colorChooser>=0)runChoiceQueue=runChoiceQueue.filter(p=>p!==colorChooser);
  runChoiceIndex=0;
  processRunChoiceTurn();
 }
 function finishAuctionAndStartGame(){
  if(auctionWinner<0){auctionWinner=auctionOrder[0];auctionWinningBid=1;auctionWinningSuit='♠';}
  makerId=auctionWinner;trumpSuit=auctionWinningSuit;
  hands.forEach(sortHand);

  // The number chosen in the colour/Hukum bidding stage is already that
  // player's Run target. Do NOT open a second, duplicate Run-selection modal.
  // Players who passed receive a card-based target after the final Hukum is known.
  for(let p=0;p<4;p++){
   if(firstHukumChoices[p]==='PASS' && (!bidTargets[p] || bidTargets[p]<1)){
    playerAuctionInfo[p]='PASS';
    bidTargets[p]=Math.max(2,Math.min(13,estimateHandStrength(hands[p],trumpSuit)));
   }else if(!playerAuctionInfo[p]||playerAuctionInfo[p]==='-'){
    playerAuctionInfo[p]=firstHukumChoices[p]==='PASS'?'PASS':`${getSuitName(firstHukumChoices[p])} chuna`;
   }
   if(!bidTargets[p] || bidTargets[p]<1){
    bidTargets[p]=Math.max(2,Math.min(13,estimateHandStrength(hands[p],trumpSuit)));
   }
   bids[p]=`${bidTargets[p]}`;
  }
  $('bidModal').classList.remove('show');
  phase='play';turn=(colorChooser>=0?colorChooser:roundStarter);
  $('notice').textContent=`${getSuitName(trumpSuit)} Hukum final hai. ${colorChooser>=0?names[colorChooser]+' ne pehle rang chuna tha aur wahi pehli chaal chalega.':'Kisi ne rang nahi chuna, isliye round starter pehli chaal chalega.'} Game starts!`;
  $('message').style.display='block';
  $('message').textContent=turn===0?'Your turn to lead.':`${names[turn]} is leading.`;
  render();if(turn!==0)botLoop();else startHumanTurnTimer();
 }
 function finishRunChoicesAndStartPlay(){
  // Minimum table total is 12. Totals of 10 or less skip the card-play round
  // but still award each player the points they declared. A total of 11 is
  // not allowed: the last declarer must raise their Bol to make at least 12.
  let total=bidTargets.reduce((sum,v)=>sum+(Number(v)||0),0);
  const declarationOrder=(runChoiceQueue&&runChoiceQueue.length)?runChoiceQueue:[...auctionOrder];
  const lastDeclarer=declarationOrder[declarationOrder.length-1];
  if(total===11 && lastDeclarer!==undefined){
   const others=total-(Number(bidTargets[lastDeclarer])||0);
   const required=Math.max(2,12-others);
   if((Number(bidTargets[lastDeclarer])||0)<required){
    bidTargets[lastDeclarer]=required;
    bids[lastDeclarer]=`${required} Run`;
    total=bidTargets.reduce((sum,v)=>sum+(Number(v)||0),0);
   }
  }
  if(total<=10){finishSkippedBolRound(total);return;}
  if(total===11){
   // Defensive guard: never start a trick round with an 11 total.
   $('notice').textContent='Total Bol 11 hai. Aakhri player ko Bol badhakar total 12 karna hoga.';
   return;
  }
  $('bidModal').classList.remove('show');
  phase='play';turn=(colorChooser>=0?colorChooser:roundStarter);
  $('notice').textContent=`Hukum ${getSuitName(trumpSuit)} hai. Sabhi players ke Run lock ho gaye. ${colorChooser>=0?names[colorChooser]+' ne pehle rang chuna tha aur wahi pehli chaal chalega.':'Kisi ne rang nahi chuna, isliye round starter pehli chaal chalega.'} Game starts!`;
  $('message').style.display='block';$('message').textContent=turn===0?'Your turn to lead.':`${names[turn]} is leading.`;
  render();if(turn!==0)botLoop();else startHumanTurnTimer();
 }
 function finishSkippedBolRound(totalBol){
  stopDecisionTimer();
  clearTimeout(botTimer);
  $('bidModal').classList.remove('show');
  for(let p=0;p<4;p++) totalScores[p]+=(Number(bidTargets[p])||0);
  render();
  const winnerIndex=totalScores.findIndex(score=>score>=targetScore);
  const lines=names.map((n,i)=>`${n}: Bol ${bidTargets[i]}, Won 0, +${bidTargets[i]} points, Total Score ${totalScores[i]}`);
  $('modalTitle').textContent=winnerIndex>=0?'🏆 Game Winner!':'Round Skip — Bol Points Added';
  if(winnerIndex>=0){
   settleCoinGame(winnerIndex);
   gameOver=true;phase='over';stopDecisionTimer();
   $('modalText').innerHTML=celebrationMarkup([winnerIndex])+`<strong>${names[winnerIndex]} ne ${targetScore} points complete kar liye!</strong><br><br>${lines.join('<br>')}<br><br>Game Khatam!`;
   $('restartAfterWin').style.display='block';celebrationSound();
   $('message').textContent=`🏆 ${names[winnerIndex]} wins the game!`;
   $('notice').textContent=`${names[winnerIndex]} is the Baazigar!`;
   $('modal').classList.add('show');return;
  }
  $('restartAfterWin').style.display='none';
  $('modalText').innerHTML=`<strong>Total Bol ${totalBol} hai, isliye is round mein cards nahi khelenge.</strong><br><br>Chaaron players ko unke declared Bol ke points add kar diye gaye hain.<br><br>${lines.join('<br>')}<br><br>Agla round shuru ho raha hai...`;
  $('modal').classList.add('show');
  setTimeout(()=>{
   $('modal').classList.remove('show');
   round++;roundStarter=nextPlayer(roundStarter);startRound();
  },3500);
 }
 function processRunChoiceTurn(){
  if(runChoiceIndex>=runChoiceQueue.length){finishRunChoicesAndStartPlay();return;}
  currentAuctionPlayer=runChoiceQueue[runChoiceIndex];
  if(currentAuctionPlayer===colorChooser){runChoiceIndex++;processRunChoiceTurn();return;}
  if(currentAuctionPlayer===0){selectedRunTarget=null;openBidStage(3);return;}
  // AI estimates its target from its complete 13-card hand and the final Hukum suit.
  const estimate=estimateHandStrength(hands[currentAuctionPlayer],trumpSuit);
  let target=Math.max(2,Math.min(13,Math.round(estimate)));
  const isLastDeclarer=runChoiceIndex===runChoiceQueue.length-1;
  if(isLastDeclarer){
   const declaredBefore=bidTargets.reduce((sum,v)=>sum+(Number(v)||0),0);
   if(declaredBefore+target===11) target=Math.min(13,Math.max(target,12-declaredBefore));
  }
  bidTargets[currentAuctionPlayer]=target;
  bids[currentAuctionPlayer]=`${target} Run`;
  if(playerAuctionInfo[currentAuctionPlayer]==='-')playerAuctionInfo[currentAuctionPlayer]=firstHukumChoices[currentAuctionPlayer]==='PASS'?'PASS (first choice)':'PASS';
  runChoiceIndex++;processRunChoiceTurn();
 }
 function processColorBidTurn(){
  if(colorBidIndex>=colorBidQueue.length){finishAuctionAndStartGame();return;}
  currentAuctionPlayer=colorBidQueue[colorBidIndex];
  if(minimumColorBid>13){colorBidIndex++;processColorBidTurn();return;}
  if(currentAuctionPlayer===0){selectedColorRun=null;openBidStage(2);return;}
  const suit=firstHukumChoices[currentAuctionPlayer];
  const estimate=estimateHandStrength(hands[currentAuctionPlayer],suit);
  // Once a player selected a color after the first five cards, they must
  // now place a numeric 5–13 bid; PASS is not offered in this second step.
  const bid=Math.max(minimumColorBid,Math.min(13,Math.round(estimate)));
  if(minimumColorBid<=13){
   registerAuctionBid(currentAuctionPlayer,bid,suit);
   minimumColorBid=bid+1;
  }
  colorBidIndex++;processColorBidTurn();
 }
 function processFallbackBidTurn(){
  if(fallbackBidIndex>=fallbackBidQueue.length){finishAuctionAndStartGame();return;}
  currentAuctionPlayer=fallbackBidQueue[fallbackBidIndex];
  if(currentAuctionPlayer===0){selectedBidType='color';selectedHukumRun=null;selectedColorRun=null;selectedColor='♠';openBidStage(2);return;}
  const options=suits.map(s=>({s,b:estimateHandStrength(hands[currentAuctionPlayer],s)})).sort((a,b)=>b.b-a.b);
  const best=options[0];
  const hukum=Math.max(1,Math.min(13,estimateHandStrength(hands[currentAuctionPlayer],'♠')));
  const color=Math.max(10,Math.min(13,best.b));
  const useColor=color>=hukum+2;
  const bid=useColor?color:hukum;const suit=useColor?best.s:'♠';
  registerAuctionBid(currentAuctionPlayer,bid,suit,useColor?'color':'hukum');
  fallbackBidIndex++;processFallbackBidTurn();
 }

 function finishHumanRunAndHukumChoice(){
  // Confirm Run is the only required human action here. The right-side
  // Final Hukum Color table is intentionally not consulted or modified.
  // Keep the Hukum already selected in the first-five-card stage (or default ♠).
  if(bidStage!==3||!runChoiceConfirmed)return;
  stopDecisionTimer();
  if(selectedRunTarget===null||selectedRunTarget<2||selectedRunTarget>13)return;
  auctionWinningSuit=trumpSuit;
  bidTargets[currentAuctionPlayer]=selectedRunTarget;
  bids[currentAuctionPlayer]=`${selectedRunTarget} Run`;
  makerId=currentAuctionPlayer;
  hands.forEach(sortHand);
  // Keep the original 5-card color chooser's commitment unchanged.
  const lockedChooser=(colorChooser>=0 && colorChooser!==currentAuctionPlayer)?colorChooser:-1;
  const otherPlayers=[0,1,2,3].filter(p=>p!==currentAuctionPlayer && p!==lockedChooser);
  otherPlayers.forEach(p=>{
   const estimate=estimateHandStrength(hands[p],trumpSuit);
   const target=Math.max(2,Math.min(13,estimate));
   bidTargets[p]=target;bids[p]=`${target} Run`;
  });
  // If the combined Bol is 11, the final player in the declaration order
  // must raise their own call enough to make the total at least 12.
  const totalNow=bidTargets.reduce((sum,v)=>sum+(Number(v)||0),0);
  const declarationOrder=(runChoiceQueue&&runChoiceQueue.length)?runChoiceQueue:[...auctionOrder];
  const lastDeclarer=declarationOrder[declarationOrder.length-1];
  if(totalNow===11 && lastDeclarer===currentAuctionPlayer){
   const others=totalNow-(Number(bidTargets[currentAuctionPlayer])||0);
   const required=Math.max(2,12-others);
   if(selectedRunTarget<required){
    runChoiceConfirmed=false;
    $('confirmRunOnlyBtn').textContent='Confirm Run';
    preview.textContent=`Total Bol 11 ho raha hai. Aakhri player hone ke karan aapko kam-se-kam ${required} Run bolna hoga. Apna Run ${required} ya usse zyada select karein.`;
    return;
   }
  }else if(totalNow===11 && lastDeclarer!==undefined){
   const others=totalNow-(Number(bidTargets[lastDeclarer])||0);
   const required=Math.max(2,12-others);
   if((Number(bidTargets[lastDeclarer])||0)<required){
    bidTargets[lastDeclarer]=required;bids[lastDeclarer]=`${required} Run`;
   }
  }
  selectedRunTarget=null;selectedFinalHukumSuit=null;selectedFinalHukumBid=null;
  runChoiceConfirmed=false;finalHukumConfirmed=false;runChoiceIndex++;
  $('bidModal').classList.remove('show');
  finishRunChoicesAndStartPlay();
 }

 $('confirmBidBtn').addEventListener('click',()=>{
  stopDecisionTimer();
  if(bidStage===1){
   firstHukumChoices[currentAuctionPlayer]=firstHukumPassed?'PASS':selectedTrump;
   const choseColor=!firstHukumPassed&&!!selectedTrump;
   if(choseColor)colorChooser=currentAuctionPlayer;
   selectedTrump=null;firstHukumPassed=false;
   $('bidModal').classList.remove('show');
   if(choseColor){
    // Lock this one Hukum colour; no other player gets a separate colour choice.
    const chooser=currentAuctionPlayer;
    if(chooser===0){auctionIndex++;finishFirstChoiceAuction();}
    else{selectedColorRun=Math.max(5,Math.min(13,estimateHandStrength(hands[chooser],firstHukumChoices[chooser])));auctionIndex++;finishFirstChoiceAuction();}
   }else{auctionIndex++;processFirstChoiceTurn();}
   return;
  }
  if(bidStage===2){
   if(fallbackAuction){
    if(selectedBidType==='pass'){
     bids[currentAuctionPlayer]='PASS';bidTargets[currentAuctionPlayer]=0;
    }else if(selectedBidType==='hukum'&&selectedHukumRun){
     registerAuctionBid(currentAuctionPlayer,selectedHukumRun,'♠','hukum');
    }else if(selectedBidType==='color'&&selectedColor&&selectedColorRun){
     registerAuctionBid(currentAuctionPlayer,selectedColorRun,selectedColor,'color');
    }else return;
    fallbackBidIndex++;$('bidModal').classList.remove('show');processFallbackBidTurn();return;
   }
   if(chooserCommitmentLocked){$('bidModal').classList.remove('show');beginOtherRunDeclarations();return;}
   if(selectedColorRun&&selectedColorRun>=5&&selectedColorRun<=13){
    chooserCommitmentLocked=true;
    bidTargets[colorChooser]=selectedColorRun;
    bids[colorChooser]=`${selectedColorRun}`;
    auctionCalls[colorChooser]=`${getSuitName(trumpSuit)} Hukum commitment: ${selectedColorRun}`;
    playerAuctionInfo[colorChooser]='Hukum chooser';
   }else return;
   selectedColorRun=null;$('bidModal').classList.remove('show');
   $('notice').textContent=`Aapka ${getSuitName(trumpSuit)} mein ${bidTargets[colorChooser]} Run final ho gaya. Ab baaki 3 players apne Run declare karenge.`;
   beginOtherRunDeclarations();return;
  }
  if(bidStage===3){return;} // Stage 3 uses independent Confirm Run and Confirm Hukum buttons.

 });

 /* GAME SOUND EFFECTS: synthesized locally with Web Audio (no external files). */
 let soundEnabled=true;
 let audioContext=null;
 function getAudioContext(){
  if(!soundEnabled)return null;
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return null;
  if(!audioContext)audioContext=new AC();
  if(audioContext.state==='suspended')audioContext.resume().catch(()=>{});
  return audioContext;
 }
 function cardSound(){
  const ctx=getAudioContext();if(!ctx)return;
  const now=ctx.currentTime;
  // Soft paper/card flick with a short woody tap.
  const length=Math.floor(ctx.sampleRate*.075);
  const buffer=ctx.createBuffer(1,length,ctx.sampleRate);
  const data=buffer.getChannelData(0);
  for(let i=0;i<length;i++)data[i]=(Math.random()*2-1)*(1-i/length);
  const noise=ctx.createBufferSource();noise.buffer=buffer;
  const filter=ctx.createBiquadFilter();filter.type='highpass';filter.frequency.value=850;
  const gain=ctx.createGain();gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.13,now+.008);gain.gain.exponentialRampToValueAtTime(.0001,now+.075);
  noise.connect(filter);filter.connect(gain);gain.connect(ctx.destination);noise.start(now);noise.stop(now+.08);
  const osc=ctx.createOscillator(),og=ctx.createGain();osc.type='triangle';osc.frequency.setValueAtTime(185,now);osc.frequency.exponentialRampToValueAtTime(95,now+.055);og.gain.setValueAtTime(.0001,now);og.gain.exponentialRampToValueAtTime(.055,now+.006);og.gain.exponentialRampToValueAtTime(.0001,now+.065);osc.connect(og);og.connect(ctx.destination);osc.start(now);osc.stop(now+.07);
 }
 function celebrationSound(){
  const ctx=getAudioContext();if(!ctx)return;
  const start=ctx.currentTime;
  // Ten-second finale: repeated firework booms, sparkling crackles and applause.
  for(let index=0;index<17;index++){
   const delay=index*.58,t=start+delay;
   const boom=ctx.createOscillator(),boomGain=ctx.createGain();
   boom.type='sine';boom.frequency.setValueAtTime(112+(index%5)*13,t);
   boom.frequency.exponentialRampToValueAtTime(34,t+.48);
   boomGain.gain.setValueAtTime(.0001,t);
   boomGain.gain.exponentialRampToValueAtTime(.66,t+.02);
   boomGain.gain.exponentialRampToValueAtTime(.0001,t+.55);
   boom.connect(boomGain);boomGain.connect(ctx.destination);boom.start(t);boom.stop(t+.56);

   const length=Math.floor(ctx.sampleRate*.5),buffer=ctx.createBuffer(1,length,ctx.sampleRate),data=buffer.getChannelData(0);
   for(let j=0;j<length;j++)data[j]=(Math.random()*2-1)*Math.pow(1-j/length,1.15);
   const noise=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
   noise.buffer=buffer;filter.type='lowpass';filter.frequency.setValueAtTime(5600,t+.07);filter.frequency.exponentialRampToValueAtTime(600,t+.49);
   gain.gain.setValueAtTime(.0001,t+.06);gain.gain.exponentialRampToValueAtTime(.40,t+.10);gain.gain.exponentialRampToValueAtTime(.0001,t+.52);
   noise.connect(filter);filter.connect(gain);gain.connect(ctx.destination);noise.start(t+.06);noise.stop(t+.53);

   for(let k=0;k<9;k++){
    const ct=t+.10+Math.random()*.34,osc=ctx.createOscillator(),og=ctx.createGain();
    osc.type='triangle';osc.frequency.setValueAtTime(1000+Math.random()*2600,ct);osc.frequency.exponentialRampToValueAtTime(220+Math.random()*500,ct+.06);
    og.gain.setValueAtTime(.0001,ct);og.gain.exponentialRampToValueAtTime(.095,ct+.004);og.gain.exponentialRampToValueAtTime(.0001,ct+.07);
    osc.connect(og);og.connect(ctx.destination);osc.start(ct);osc.stop(ct+.075);
   }
  }
  // Continuous crowd applause for the full ten-second celebration.
  for(let n=0;n<112;n++){
   const t=start+n*.088+(Math.random()*.025),len=Math.floor(ctx.sampleRate*.075);
   const buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);
   for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
   const src=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),g=ctx.createGain();
   src.buffer=buf;bp.type='bandpass';bp.frequency.value=1200+Math.random()*1500;bp.Q.value=.85;
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.13,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+.078);
   src.connect(bp);bp.connect(g);g.connect(ctx.destination);src.start(t);src.stop(t+.08);
  }
 }
 function celebrationMarkup(winners){
  const namesText=winners.length?winners.map(i=>names[i]).join(' & '):'Is round mein kisi ka Bol poora nahi hua';
  const sub=winners.length?'BAAZI JEETNE PAR BADHAI HO!':'Agli baazi mein phir koshish karein!';
  const colors=['#e53e3e','#f5b700','#168b55','#3478d4','#a34acb','#ff7b36'];
  const confetti=Array.from({length:34},(_,i)=>`<i style="--x:${(i*37)%100}%;--d:${(i%9)*-.22}s;--c:${colors[i%colors.length]}"></i>`).join('');
  const balloons=Array.from({length:12},(_,i)=>`<i style="--x:${(i*23)%96}%;--d:${(i%6)*.12}s;--c:${colors[i%colors.length]}"></i>`).join('');
  return `<div class="celebration"><div class="confetti">${confetti}</div><div class="balloons">${balloons}</div><div class="trophy">🏆</div><h3>शाबाश!</h3><div class="winner-names">${namesText}</div><div class="party-line">${sub}</div><div class="party-line">👏 तालियाँ • 🎉 पटाखे • 🎊 शाबाशी!</div></div>`;
 }

 /* PLAY CARD IMMEDIATELY ON CLICK */
 function playCard(p,c){

  if(animationBusy||phase!=='play')return;

  if(!hands[p].includes(c))return;

  const legal=legalCards(p);

  if(!legal.includes(c)){

   if(p===0)showInvalidMessage(c);
   return;

  }

  // Stop the player's clock immediately when a valid card is played.
  stopDecisionTimer();
  // Sound for every card played by a human or computer.
  cardSound();

  // Remove card from hand
  hands[p]=hands[p].filter(x=>x!==c);

  // Add card to center
  trick.push({p,card:c});

  renderTrick();

  if(trick.length<4){

   turn=nextPlayer(p);

   render();

   if(turn!==0){

    stopDecisionTimer();botLoop();

   }else{

    if(!autoPlayFinalHumanCard()){
     startHumanTurnTimer();
     $('message').textContent='Your turn — choose a card.';
     $('notice').textContent='Click one of your raised cards to play it.';
    }

   }

  }else{

   $('message').textContent='All four cards played.';

   setTimeout(resolveTrick,900);

  }

 }

 /* CENTER CARDS WITHOUT NAMES */
 function renderTrick(){

  for(let p=0;p<4;p++){

   let slot=$('slot'+p);

   let t=trick.find(x=>x.p===p);

   slot.innerHTML=t?cardHTML(t.card):'';

  }

 }

 /* BOT CARD CHOICE — BID-AWARE, STRATEGIC CARD CONSERVATION */
 function botChoice(p){
  const legal=legalCards(p);
  if(!legal.length)return null;

  const target=Number(bidTargets[p]||0);
  const won=Number(tricksWon[p]||0);
  const stillNeeded=Math.max(0,target-won);
  const tricksLeft=hands[p].length;
  const byLow=[...legal].sort((a,b)=>a.v-b.v);
  const byHigh=[...legal].sort((a,b)=>b.v-a.v);

  // On a lead, choose a card in line with the remaining Bol target.
  if(trick.length===0){
   if(stillNeeded<=0)return byLow[0];
   if(stillNeeded>=tricksLeft)return byHigh[0];
   // Keep premium cards for later; use a moderate card when the target
   // is approaching, rather than always leading the smallest card.
   if(stillNeeded>=tricksLeft-1 && byHigh.length>1)return byHigh[1];
   return byLow[0];
  }

  // Find the cards that would win this trick right now.
  const winningCards=legal.filter(c=>
   getCurrentWinner([...trick,{p,card:c}]).p===p
  ).sort((a,b)=>a.v-b.v);
  const losingCards=legal.filter(c=>!winningCards.includes(c)).sort((a,b)=>a.v-b.v);

  // The bot has already met its Bol: avoid spending a winning card if
  // the game rules allow a legal losing/discard card.
  if(stillNeeded<=0){
   if(losingCards.length)return losingCards[0];
   return byLow[0];
  }

  if(winningCards.length){
   // If one more trick is enough, take it with the cheapest winning card
   // (e.g. use 7 instead of Queen/Ace when 7 already beats the table).
   // If several tricks are still required and few turns remain, step up
   // to a stronger winner (e.g. Queen, then Ace) instead of wasting time.
   if(stillNeeded>=tricksLeft)return winningCards[winningCards.length-1];
   if(stillNeeded>=tricksLeft-1 && winningCards.length>1){
    return winningCards[Math.floor((winningCards.length-1)/2)];
   }
   return winningCards[0];
  }

  // No card can take the current trick. Preserve strong cards unless
  // the remaining Bol target makes a high-card attempt urgent.
  if(stillNeeded>=tricksLeft)return byHigh[0];
  return byLow[0];
 }

 /* BOT TURN */
 function botLoop(){

  clearTimeout(botTimer);

  if(turn===0||phase!=='play'||animationBusy)return;

  botTimer=setTimeout(()=>{

   if(turn===0||phase!=='play'||animationBusy)return;

   let card=botChoice(turn);

   if(card)playCard(turn,card);

  },850);

 }

 /* WINNER */
 function resolveTrick(){

  if(trick.length!==4)return;

  const winningPlay=getCurrentWinner(trick);
  const winner=winningPlay.p;

  tricksWon[winner]++;

  animationBusy=true;

  $('message').textContent=
   `${names[winner]} wins the trick!`;

  // All four cards move at the same time
  const destination={
   1:'collect-top',
   3:'collect-right',
   0:'collect-bottom',
   2:'collect-left'
  }[winner];

  const allCards=document.querySelectorAll('.play-slot .card');

  allCards.forEach(card=>{
   card.classList.add(destination);
  });

  setTimeout(()=>{

   if(phase!=='play')return;
   trick=[];
   renderTrick();

   turn=winner;
   animationBusy=false;

   render();

   if(hands[0].length===0){

    setTimeout(finishRound,500);
    return;

   }

   setTimeout(()=>{

    if(turn===0){

     if(!autoPlayFinalHumanCard()){
      startHumanTurnTimer();
      $('message').textContent=
       'Your turn — lead the trick.';

      $('notice').textContent=
       'Click any raised card to play.';
     }

    }else{

     stopDecisionTimer();
     $('message').textContent=
      `${names[turn]} is leading the next trick.`;

     botLoop();

    }

   },400);

  },700);

 }

 /* HUMAN SURRENDER: player 0 loses their full declared Bol;
    the other three players receive their declared Bol points immediately. */
 function surrenderCurrentRound(){
  if(phase!=='play'||gameOver||!Number.isFinite(Number(bidTargets[0]))||Number(bidTargets[0])<=0)return;
  const humanBol=Number(bidTargets[0]);
  const confirmed=window.confirm(`Aapne ${humanBol} Run bole the. Surrender karne par aapke ${humanBol} points minus honge aur baaki teen players ko unke poore Bol points milenge. Kya aap surrender karna chahte hain?`);
  if(!confirmed)return;

  stopDecisionTimer();
  clearTimeout(botTimer);
  animationBusy=false;
  phase='over';

  totalScores[0]-=humanBol;
  for(let p=1;p<4;p++)totalScores[p]+=(Number(bidTargets[p])||0);
  render();

  const winnerIndex=totalScores.findIndex(score=>score>=targetScore);
  const surrenderLines=names.map((n,p)=>{
   const bol=Number(bidTargets[p]||0);
   const delta=p===0?-bol:bol;
   const sign=delta>0?'+':'';
   return `${n}: Bol ${bol}, Won ${tricksWon[p]}, ${p===0?'Surrender':'Bol Points'} (${sign}${delta}), Total Score ${totalScores[p]}`;
  });

  $('modalTitle').textContent=winnerIndex>=0?'🏆 Game Winner!':'Baazi Surrendered';
  if(winnerIndex>=0){
   settleCoinGame(winnerIndex);
   gameOver=true;
   $('modalText').innerHTML=celebrationMarkup([winnerIndex])+`<strong>${names[winnerIndex]} ne sabse pehle ${targetScore} points complete kar liye!</strong><br><br>${surrenderLines.join('<br>')}<br><br>Game Khatam!`;
   $('restartAfterWin').style.display='block';
   celebrationSound();
   $('message').textContent=`🏆 ${names[winnerIndex]} wins the game!`;
   $('notice').textContent=`${names[winnerIndex]} is the Baazigar!`;
   $('modal').classList.add('show');
   render();
   return;
  }

  $('restartAfterWin').style.display='none';
  $('modalText').innerHTML=`<strong>Aapne ${humanBol} Run par surrender kiya. Aapke ${humanBol} points minus hue; baaki teen players ko unke declared Bol ke poore points mil gaye.</strong><br><br>${surrenderLines.join('<br>')}<br><br>Agli baazi shuru ho rahi hai...`;
  $('notice').textContent=`Aapne ${humanBol} Run par surrender kiya. Agla round shuru hoga.`;
  $('modal').classList.add('show');

  setTimeout(()=>{
   $('modal').classList.remove('show');
   round++;
   roundStarter=nextPlayer(roundStarter);
   startRound();
  },3500);
 }

 /* ROUND COMPLETE */
 function finishRound(){

  stopDecisionTimer();
  clearTimeout(botTimer);

  // Meeting or exceeding the Bol earns the declared Bol points.
  // Only falling short deducts the full declared Bol. Scores may go negative.
  for(let p=0;p<4;p++){
   const target=Number(bidTargets[p]||0);
   if(tricksWon[p]>=target){
    totalScores[p]+=target;
   }else{
    totalScores[p]-=target;
   }
  }

  render();
  const winnerIndex=totalScores.findIndex(score=>score>=targetScore);
  $('modalTitle').textContent=winnerIndex>=0?'🏆 Game Winner!':'Round Complete';
  const roundLines=names.map((n,i)=>{
   const target=bidTargets[i]??'-';
   const result=tricksWon[i]>=target?'Bol Sahi':'Bol Galat';
   const delta=tricksWon[i]>=target?`+${target}`:`-${target}`;
   return `${n}: Bol ${target}, Won ${tricksWon[i]}, ${result} (${delta}), Total Score ${totalScores[i]}`;
  });
  if(winnerIndex>=0){
   settleCoinGame(winnerIndex);
   gameOver=true;
   phase='over';
   $('modalText').innerHTML=celebrationMarkup([winnerIndex])+`<strong>${names[winnerIndex]} ne sabse pehle ${targetScore} points complete kar liye!</strong><br><br>${roundLines.join('<br>')}<br><br>Game Khatam!`;
   $('restartAfterWin').style.display='block';
   celebrationSound();
   $('message').textContent=`🏆 ${names[winnerIndex]} wins the game!`;
   $('notice').textContent=`${names[winnerIndex]} is the Baazigar!`;
   $('modal').classList.add('show');
   render();
   return;
  }

  // A normal round is not the end of the full game: show only the score summary.
  // Congratulations, applause and fireworks are reserved for the final game winner.
  $('restartAfterWin').style.display='none';
  $('modalText').innerHTML='<strong>Is round ka score:</strong><br><br>'+roundLines.join('<br>')+'<br><br>Agli baazi shuru ho rahi hai...';
  $('modal').classList.add('show');

  selectedTrump=null;
  selectedHukumRun=null;
  selectedHukumSuit=null;
  selectedColor=null;
  selectedColorRun=null;
  bidMode=null;
  firstHukumPassed=false;

  setTimeout(()=>{
   $('modal').classList.remove('show');
   round++;
   roundStarter=nextPlayer(roundStarter);
   startRound();
  },3500);

 }

 /* BUTTONS */
 $('newBtn').addEventListener('click',()=>{
  stopDecisionTimer();

  if(confirm('Start a new game? Scores will reset.')){
   totalScores=[0,0,0,0];
   assignFreshPlayerNames();
   bidTargets=[null,null,null,null];
   gameOver=false;
   round=1;
   roundStarter=0;
   targetScore=null;
   $('gameModeModal').classList.remove('show');
   openProfileModal();
  }

 });

 function beginSelectedGame(points){
  if(!playerProfileName){openProfileModal();return;}
  if(coinBalance<50){coinBalance+=100;saveCoinBalance();}
  if(selectedStake>coinBalance){alert('Is baazi ke liye aapke paas kaafi Coins nahi hain.');openProfileModal();return;}
  activeStake=selectedStake;
  coinBalance-=activeStake;
  stakeCharged=true;
  coinGameSettled=false;
  saveCoinBalance();
  targetScore=points;
  round=1;
  roundStarter=0;
  totalScores=[0,0,0,0];
  gameOver=false;
  $('gameModeModal').classList.remove('show');
  $('notice').textContent=`${points} points ki baazi shuru!`;
  startRound();
 }
 $('chooseComputerMode').addEventListener('click',()=>{selectedPlayMode='computer';$('chooseComputerMode').classList.add('active');$('chooseOnlineMode').classList.remove('active');});
 $('chooseOnlineMode').addEventListener('click',()=>{selectedPlayMode='online';$('gameModeModal').classList.remove('show');$('onlineLobbyModal').classList.add('show');});
 $('createOnlineRoom').addEventListener('click',createRoom);$('joinOnlineRoom').addEventListener('click',joinRoom);
 $('copyRoomCode').addEventListener('click',async()=>{if(activeRoomCode){try{await navigator.clipboard.writeText(activeRoomCode);$('onlineRoomStatus').textContent='Code copied!';}catch(e){$('onlineRoomStatus').textContent='Room code: '+activeRoomCode;}}});
 $('closeOnlineLobby').addEventListener('click',()=>{$('onlineLobbyModal').classList.remove('show');$('gameModeModal').classList.add('show');});
 $('choose31').addEventListener('click',()=>beginSelectedGame(31));
 $('choose51').addEventListener('click',()=>beginSelectedGame(51));
 $('restartAfterWin').addEventListener('click',()=>{
  stopDecisionTimer();
  $('modal').classList.remove('show');
  $('restartAfterWin').style.display='none';
  openProfileModal();
 });

 $('helpBtn').addEventListener('click',()=>{

  $('modalTitle').textContent='Baazigar Rules';

  $('modalText').textContent=
   'Follow the suit led by the first player. If you have a higher card of that suit, you must play it. If you do not have a higher card, a lower card of that suit is allowed. If you have no card of that suit, play Hukum if available. If you have neither, play any card.';

  $('modal').classList.add('show');

 });

 $('surrenderBtn').addEventListener('click',surrenderCurrentRound);

 $('scoreBtn').addEventListener('click',()=>{

  $('modalTitle').textContent='Current Round Score';

  $('modalText').innerHTML=
   names.map((n,i)=>
    `${n}: Bid ${bidTargets[i]??'-'}, Won ${tricksWon[i]}, Total Score ${totalScores[i]}`
   ).join('<br>');

  $('modal').classList.add('show');

 });

 $('closeModal').addEventListener('click',()=>{
  $('modal').classList.remove('show');
 });

 $('soundBtn').addEventListener('click',()=>{
  soundEnabled=!soundEnabled;
  $('soundBtn').textContent=soundEnabled?'🔔':'🔕';
  $('notice').textContent=soundEnabled?'Card sounds and celebration sounds are ON.':'Game sounds are OFF.';
  if(soundEnabled){const ctx=getAudioContext();if(ctx){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=660;g.gain.value=.035;o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.07);}}
 });

 assignFreshPlayerNames();
 const savedName=$('playerNameInput');if(savedName)savedName.value=playerProfileName;updateCoinUI();onlineLogin().then(()=>{startTopCoinLeaderboard();publishCoinBalance();}).catch(e=>console.warn('Top Coin leaderboard connection pending:',e&&e.message?e.message:e));
 $('gameModeModal').classList.remove('show');
 $('profileModal').classList.add('show');

});
</script>

<style id="final-opponent-seat-label-position">
/* Keep the three opponents' name/score plates clear of their card backs. */
@media (min-width:701px){
  .table .seat.left{
    left:120px !important;
    right:auto !important;
    top:50% !important;
    width:138px !important;
    transform:translateY(-50%) !important;
    z-index:90 !important;
  }
  .table .seat.right{
    right:120px !important;
    left:auto !important;
    top:50% !important;
    width:138px !important;
    transform:translateY(-50%) !important;
    z-index:90 !important;
  }
  .table .seat.top{
    z-index:90 !important;
  }
  .table .seat.left .name,
  .table .seat.left .score,
  .table .seat.right .name,
  .table .seat.right .score{
    width:100% !important;
    box-sizing:border-box !important;
    white-space:nowrap !important;
    overflow:visible !important;
    text-align:center !important;
  }
}
</style>


<style id="baazigar-coin-hud-side-fix">
/* Keep the Coins display on the side of the game table, away from the centered Hukum/Chidi indicator. */
#coinHud{left:auto !important;right:104px !important;top:12px !important;transform:none !important;z-index:115 !important;}
@media(max-width:700px){
  #coinHud{left:auto !important;right:8px !important;top:46px !important;transform:none !important;font-size:10px !important;padding:4px 7px !important;}
}
</style>


<style id="baazigar-seo-content-style">
.baazigar-seo-content{
  width:100%;max-width:900px;margin:18px auto 0;padding:18px 20px;
  color:#e8eef2;background:#0b2230;border:1px solid #b9954b;
  border-radius:12px;line-height:1.65;font-size:14px;
}
.baazigar-seo-content h2,.baazigar-seo-content h3{color:#ffe08a;line-height:1.3}
.baazigar-seo-content h2{font-size:clamp(20px,2.2vw,27px);margin:0 0 10px}
.baazigar-seo-content h3{font-size:18px;margin:18px 0 6px}
.baazigar-seo-content p{margin:7px 0}
.baazigar-seo-content li{margin:4px 0}
.baazigar-seo-content details{padding:9px 0;border-top:1px solid #ffffff2b}
.baazigar-seo-content summary{cursor:pointer;font-weight:700;color:#fff0bd}
.baazigar-seo-content details p{padding-left:4px}
</style>


<style id="baazigar-aurora-theme-v2">
/* BAAZIGAR Aurora Arcade theme — distinct visual identity */
:root{
  --baaz-bg:#080d20;
  --baaz-panel:#111a36;
  --baaz-panel2:#182449;
  --baaz-cyan:#55f2d0;
  --baaz-violet:#9b8cff;
  --baaz-coral:#ff8b9c;
  --baaz-text:#eef4ff;
}
html,body{background:var(--baaz-bg) !important}
body{color:var(--baaz-text) !important}
.app-layout{
  grid-template-columns:minmax(0,1.78fr) minmax(285px,.68fr) !important;
  gap:13px !important;
  padding:13px !important;
  background:
    radial-gradient(ellipse at 12% 0%,#25306a55,transparent 40%),
    radial-gradient(ellipse at 90% 80%,#174b5b44,transparent 36%),
    #080d20 !important;
}
.app-layout>.table{
  min-width:0 !important;
  height:calc(100vh - 26px) !important;
  min-height:620px !important;
  border:5px solid #5964b8 !important;
  border-radius:22px !important;
  background:
    radial-gradient(ellipse at 50% 43%,#28396d 0%,#18254e 52%,#101831 100%) padding-box,
    linear-gradient(135deg,#8d83ff,#42e9d0 48%,#ff8b9c) border-box !important;
  box-shadow:0 0 0 1px #a6a0ff66,0 18px 42px #0009,inset 0 0 65px #080d20aa !important;
}
.app-layout>.table:before{
  border:1px solid #a9a5ff77 !important;
  border-radius:16px !important;
  box-shadow:inset 0 0 0 1px #55f2d022 !important;
}
.app-layout>.table:after{border:1px solid #55f2d044 !important}
.mehfil-panel{
  min-width:0 !important;
  min-height:calc(100vh - 26px) !important;
  padding:13px !important;
  gap:11px !important;
  justify-content:flex-start !important;
  border:1px solid #5964b8 !important;
  border-radius:20px !important;
  background:
    radial-gradient(circle at 90% 0%,#4e4a9b44,transparent 34%),
    linear-gradient(160deg,#151e3c,#0e1730 72%,#101e36) !important;
  box-shadow:inset 0 0 0 1px #ffffff0b,0 14px 30px #0007 !important;
}
/* Compact scoreboard: keep all four players visible without dominating the sidebar. */
.mehfil-panel>.scoreboard{
  order:1 !important;
  width:100% !important;
  max-width:none !important;
  margin:0 !important;
  border:1px solid #6471bd !important;
  border-radius:13px !important;
  background:#101a35 !important;
  color:#edf3ff !important;
  box-shadow:0 8px 18px #0005 !important;
}
.mehfil-panel .scoreboard h3{
  padding:8px 9px !important;
  background:linear-gradient(100deg,#29366d,#253e67) !important;
  color:#75f5dc !important;
  border-bottom:1px solid #5866aa !important;
  font-size:13px !important;
  letter-spacing:1.1px !important;
}
.mehfil-panel .scoreboard table{
  font-size:10px !important;
  color:#edf3ff !important;
  table-layout:fixed !important;
}
.mehfil-panel .scoreboard th{
  padding:5px 3px !important;
  background:#1a2749 !important;
  color:#aebcf5 !important;
  font-size:9px !important;
  border-bottom:1px solid #394777 !important;
}
.mehfil-panel .scoreboard td{
  padding:6px 3px !important;
  background:#121e3b !important;
  color:#eef4ff !important;
  border-top:1px solid #2a385f !important;
  font-size:10px !important;
  font-weight:700 !important;
}
.mehfil-panel .scoreboard tr:nth-child(even) td{background:#172344 !important}
.mehfil-panel .scoreboard tr.current td{
  background:#263b58 !important;
  color:#70f4d7 !important;
}
.mehfil-panel .scoreboard .player-name{
  padding-left:8px !important;
  text-align:left !important;
  overflow:hidden !important;
  text-overflow:ellipsis !important;
}
.baazigar-sidebar-ad{
  order:2 !important;
  width:min(100%,300px) !important;
  min-height:220px !important;
  margin:0 auto 2px !important;
}
.baazigar-ad-slot{
  border:1px dashed #6674b0 !important;
  border-radius:14px !important;
  background:
    radial-gradient(circle at 15% 20%,#6e65ba22 0 2px,transparent 3px),
    linear-gradient(145deg,#151f3c,#10182e) !important;
  color:#aebbe0 !important;
}
.baazigar-ad-slot .ad-label{color:#8d9ac8 !important}
.ad-placeholder-inner{color:#9eacd4 !important}
.ad-placeholder-inner strong{color:#d7e4ff !important}
.ad-placeholder-inner small{color:#8f9fc9 !important}
.mehfil-kicker{
  order:3 !important;
  margin:1px 2px 0 !important;
  color:#70f4d7 !important;
  font-size:9px !important;
  letter-spacing:2.2px !important;
}
.mehfil-art{
  order:4 !important;
  min-height:205px !important;
  padding:20px 17px !important;
  border:1px solid #5968ad !important;
  border-radius:16px !important;
  background:
    radial-gradient(circle at 82% 25%,#ff8b9c22 0 3px,transparent 4px),
    radial-gradient(ellipse at 15% 100%,#55f2d022,transparent 55%),
    linear-gradient(145deg,#202d5b,#121d3b 68%,#10182e) !important;
  box-shadow:inset 0 0 30px #070d25aa,0 9px 20px #0004 !important;
}
.mehfil-art:before{border-color:#8d8aff55 !important}
.mehfil-art:after{border-color:#55f2d033 !important}
.mehfil-copy{max-width:100% !important}
.mehfil-eyebrow{color:#ff9cab !important;letter-spacing:1.6px !important}
.mehfil-copy h1{
  color:#8cf7e1 !important;
  text-shadow:0 3px 0 #234d6a,0 8px 20px #0009 !important;
  font-size:clamp(31px,2.8vw,48px) !important;
}
.mehfil-copy h1 span{color:#f0edff !important}
.mehfil-copy p{max-width:78%;color:#d6def7 !important;font-size:13px !important}
.mehfil-rule{background:linear-gradient(90deg,#55f2d0,#9b8cff) !important}
.mehfil-tags span{
  color:#9ff8e6 !important;
  border-color:#6578bd !important;
  background:#101a35 !important;
}
.mehfil-note{color:#aebce4 !important}
.mehfil-card{
  border:3px solid #e9edff !important;
  border-radius:13px !important;
  box-shadow:0 12px 24px #0009,0 0 18px #8d8aff22 !important;
}
.mehfil-seal{
  background:linear-gradient(145deg,#6cf3d7,#4d67ba) !important;
  border:2px solid #d8fff7 !important;
  color:#101b3a !important;
}
.mehfil-footer{
  order:5 !important;
  color:#8999c9 !important;
  font-size:8px !important;
  letter-spacing:1.5px !important;
}
.mehfil-footer span{color:#55f2d0 !important}
.baazigar-seo-content{
  order:6 !important;
  margin:2px 0 0 !important;
  max-width:none !important;
  color:#dbe5ff !important;
  background:#101a34 !important;
  border:1px solid #4c5c9a !important;
  border-radius:14px !important;
}
.baazigar-seo-content h2,.baazigar-seo-content h3{color:#75f3dc !important}
.baazigar-seo-content summary{color:#ffacb8 !important}
/* Accent the game's own controls to match the new theme. */
#coinHud{
  background:#111a38 !important;
  color:#8ff8e4 !important;
  border:1px solid #7885d2 !important;
  box-shadow:0 4px 14px #0006 !important;
}
.status{
  background:#dce8ff !important;
  border-color:#7885d2 !important;
  color:#202e5b !important;
}
.notice{
  background:#e5eaff !important;
  border-color:#7885d2 !important;
  color:#202e5b !important;
}
.baazigar-bottom-ad{
  width:min(calc(100% - 26px),970px) !important;
  min-height:100px !important;
  margin:0 auto 18px !important;
}
@media(max-width:900px) and (min-width:701px){
  .app-layout{
    grid-template-columns:minmax(0,1.5fr) minmax(255px,.75fr) !important;
    gap:9px !important;padding:9px !important;
  }
  .mehfil-panel{padding:10px !important}
  .mehfil-art{min-height:185px !important;padding:14px !important}
  .mehfil-cards{opacity:.45 !important}
}
@media(max-width:700px){
  .app-layout{display:flex !important;flex-direction:column !important;gap:0 !important;padding:0 !important}
  .app-layout>.table{
    order:1 !important;width:100vw !important;height:100dvh !important;
    min-height:560px !important;border-radius:0 !important;
    border-width:4px !important;
  }
  .mehfil-panel{
    order:2 !important;width:100% !important;min-height:0 !important;
    padding:16px 12px 20px !important;gap:12px !important;
    border-radius:0 !important;
  }
  .mehfil-panel>.scoreboard{order:1 !important}
  .mehfil-panel .scoreboard h3{font-size:12px !important}
  .mehfil-panel .scoreboard th{font-size:8px !important;padding:5px 2px !important}
  .mehfil-panel .scoreboard td{font-size:9px !important;padding:6px 2px !important}
  .baazigar-sidebar-ad{order:2 !important;min-height:210px !important}
  .mehfil-kicker{order:3 !important}
  .mehfil-art{order:4 !important;min-height:260px !important;padding:17px !important}
  .mehfil-copy h1{font-size:clamp(37px,10vw,56px) !important}
  .mehfil-copy p{max-width:95% !important}
  .mehfil-cards{width:58% !important;right:4% !important;bottom:12px !important;top:auto !important;opacity:.62 !important}
  .mehfil-footer{order:5 !important}
  .baazigar-seo-content{order:6 !important}
  .baazigar-bottom-ad{width:calc(100% - 24px) !important;min-height:90px !important;margin:12px auto 18px !important}
}
</style>


<style id="baazigar-blue-classic-theme-v3">
/* BAAZIGAR Blue Classic: bright, airy card-room theme with a readable scoreboard. */
:root{
  --classic-blue:#2563b8;
  --classic-deep:#123d72;
  --classic-sky:#eaf2ff;
  --classic-line:#b7cce8;
  --classic-gold:#e4b84f;
}
html,body{background:#eaf1fb !important;color:#173b60 !important}
body{background:linear-gradient(135deg,#edf4ff 0%,#dfeaff 55%,#f6f8ff 100%) !important}
.app-layout{
  grid-template-columns:minmax(0,1.58fr) minmax(330px,.82fr) !important;
  gap:12px !important;padding:12px !important;
  background:linear-gradient(135deg,#edf4ff,#dfeaff 55%,#f7f9ff) !important;
}
.app-layout>.table{
  height:calc(100vh - 24px) !important;min-height:620px !important;
  border:7px solid #d3a84f !important;border-radius:22px !important;
  background:
    radial-gradient(ellipse at 50% 44%,#347cb8 0%,#225d98 56%,#153f70 100%) padding-box,
    linear-gradient(135deg,#f5dc91,#b98732,#f8e7b3) border-box !important;
  box-shadow:0 8px 24px #244b7833,inset 0 0 0 2px #ffffff35,inset 0 0 55px #092b5366 !important;
}
.app-layout>.table:before{
  border:2px solid #d8e9ff99 !important;border-radius:16px !important;
  box-shadow:inset 0 0 0 1px #ffffff22 !important;
}
.app-layout>.table:after{border:1px solid #ffffff77 !important}
.mehfil-panel{
  min-height:calc(100vh - 24px) !important;
  padding:16px !important;gap:13px !important;
  border:1px solid #c4d5eb !important;border-radius:18px !important;
  background:linear-gradient(180deg,#f9fbff 0%,#e9f1fc 100%) !important;
  color:#173b60 !important;
  box-shadow:0 8px 24px #244b7820,inset 0 0 0 1px #fff !important;
}
/* More width and larger type make all score columns easy to read. */
.mehfil-panel>.scoreboard{
  width:100% !important;max-width:none !important;margin:0 !important;
  border:2px solid #c2d5ed !important;border-radius:14px !important;
  background:#fff !important;color:#153b63 !important;
  box-shadow:0 5px 15px #244b7820 !important;
}
.mehfil-panel .scoreboard h3{
  padding:12px 10px !important;
  background:linear-gradient(90deg,#dcecff,#b9d6f5) !important;
  color:#153f70 !important;border-bottom:1px solid #a8c3e2 !important;
  font-size:17px !important;letter-spacing:.7px !important;
}
.mehfil-panel .scoreboard table{
  width:100% !important;table-layout:fixed !important;
  border-collapse:collapse !important;font-size:12px !important;
}
.mehfil-panel .scoreboard th{
  padding:9px 5px !important;background:#e6f1ff !important;
  color:#244f7d !important;font-size:11px !important;
  white-space:nowrap !important;border-bottom:1px solid #c6d8ec !important;
}
.mehfil-panel .scoreboard td{
  padding:11px 5px !important;background:#fff !important;
  color:#173b60 !important;border-top:1px solid #d5e1ef !important;
  font-size:12px !important;font-weight:700 !important;
}
.mehfil-panel .scoreboard tr:nth-child(even) td{background:#f2f7fd !important}
.mehfil-panel .scoreboard tr.current td{background:#fff0c7 !important;color:#173b60 !important}
.mehfil-panel .scoreboard .player-name{
  text-align:left !important;padding-left:12px !important;
  white-space:nowrap !important;overflow:hidden !important;text-overflow:ellipsis !important;
}
.baazigar-sidebar-ad{
  width:min(100%,336px) !important;min-height:250px !important;
  margin:2px auto 3px !important;
}
.baazigar-ad-slot{
  border:1px dashed #a9bfd9 !important;border-radius:12px !important;
  background:linear-gradient(145deg,#f7faff,#e6effa) !important;color:#627c9b !important;
}
.baazigar-ad-slot .ad-label{color:#7890ad !important}
.ad-placeholder-inner{color:#7890ad !important}
.ad-placeholder-inner strong{color:#45698f !important}
.ad-placeholder-inner small{color:#7890ad !important}
.mehfil-kicker{
  color:#4778aa !important;font-size:10px !important;
  letter-spacing:2px !important;margin:1px 2px 0 !important;
}
.mehfil-art{
  min-height:225px !important;padding:22px !important;
  border:1px solid #a9c6e5 !important;border-radius:16px !important;
  background:linear-gradient(135deg,#174d7e 0%,#123d68 55%,#0d2d51 100%) !important;
  box-shadow:0 10px 22px #244b7830,inset 0 0 30px #ffffff0d !important;
}
.mehfil-art:before{border-color:#d7eaff55 !important}
.mehfil-art:after{border-color:#d7eaff33 !important}
.mehfil-copy{max-width:68% !important}
.mehfil-eyebrow{color:#ffe09a !important}
.mehfil-copy h1{
  color:#ffdc83 !important;text-shadow:0 4px 0 #80531b,0 8px 18px #0008 !important;
  font-size:clamp(35px,3.2vw,54px) !important;
}
.mehfil-copy h1 span{color:#fff !important}
.mehfil-copy p{color:#e9f3ff !important;max-width:100% !important}
.mehfil-rule{background:#f3ca70 !important}
.mehfil-tags span{
  color:#ffe4a0 !important;border-color:#e2c07888 !important;background:#102e50cc !important;
}
.mehfil-note{color:#d3e5f7 !important}
.mehfil-card{box-shadow:0 12px 24px #0007 !important}
.mehfil-seal{
  background:linear-gradient(145deg,#fff0b5,#d7a13c) !important;
  border:3px solid #fff6d8 !important;color:#60400f !important;
}
.mehfil-footer{color:#6687aa !important}
.mehfil-footer span{color:#c28b2e !important}
.baazigar-seo-content{
  background:#fff !important;color:#24496e !important;
  border:1px solid #c4d7ed !important;border-radius:14px !important;
  padding:18px !important;
}
.baazigar-seo-content h2,.baazigar-seo-content h3{color:#174f83 !important}
.baazigar-bottom-ad{
  width:min(calc(100% - 24px),970px) !important;
  min-height:100px !important;margin:0 auto 16px !important;
}
.status{background:#cce4ff !important;border-color:#194c7c !important;color:#153f68 !important}
.notice{background:#fff !important;border-color:#194c7c !important;color:#153f68 !important}
#coinHud{
  background:#fff5d8 !important;color:#62420f !important;
  border:1px solid #d4a448 !important;box-shadow:0 3px 10px #0003 !important;
}
@media(max-width:900px) and (min-width:701px){
  .app-layout{grid-template-columns:minmax(0,1.42fr) minmax(300px,.86fr) !important;gap:9px !important;padding:9px !important}
  .mehfil-panel{padding:11px !important}
  .mehfil-panel .scoreboard td{padding:9px 3px !important;font-size:11px !important}
  .mehfil-panel .scoreboard th{font-size:10px !important}
  .mehfil-art{min-height:190px !important;padding:15px !important}
  .mehfil-copy{max-width:100% !important}
  .mehfil-cards{opacity:.55 !important}
}
@media(max-width:700px){
  .app-layout{display:flex !important;flex-direction:column !important;gap:0 !important;padding:0 !important}
  .app-layout>.table{order:1 !important;width:100vw !important;height:100dvh !important;min-height:560px !important;border-radius:0 !important}
  .mehfil-panel{order:2 !important;width:100% !important;min-height:0 !important;padding:14px 11px 20px !important;gap:12px !important;border-radius:0 !important}
  .mehfil-panel>.scoreboard{order:1 !important}
  .mehfil-panel .scoreboard h3{font-size:15px !important;padding:9px 5px !important}
  .mehfil-panel .scoreboard th{font-size:10px !important;padding:7px 2px !important}
  .mehfil-panel .scoreboard td{font-size:10px !important;padding:8px 2px !important}
  .mehfil-panel .scoreboard .player-name{padding-left:7px !important}
  .baazigar-sidebar-ad{order:2 !important;min-height:230px !important}
  .mehfil-kicker{order:3 !important}
  .mehfil-art{order:4 !important;min-height:285px !important;padding:18px !important}
  .mehfil-copy{max-width:100% !important}
  .mehfil-copy h1{font-size:clamp(39px,11vw,62px) !important}
  .mehfil-copy p{max-width:95% !important}
  .mehfil-cards{width:58% !important;right:5% !important;bottom:15px !important;top:auto !important;opacity:.75 !important}
  .mehfil-footer{order:5 !important}
  .baazigar-seo-content{order:6 !important}
  .baazigar-bottom-ad{width:calc(100% - 22px) !important;min-height:90px !important;margin:12px auto 18px !important}
}
</style>


<style id="sindoor-promo-ad-style">
.sindoor-promo-slot{
  width:min(100%,300px) !important;
  height:250px !important;
  min-height:250px !important;
  padding:0 !important;
  border:1px solid #d1a64b !important;
  border-radius:12px !important;
  overflow:hidden !important;
  background:#090d16 !important;
  display:flex !important;
  align-items:center !important;
  justify-content:center !important;
  box-shadow:0 7px 18px #0003 !important;
}
.sindoor-promo-link{
  display:flex !important;
  align-items:center !important;
  justify-content:center !important;
  width:100% !important;
  height:100% !important;
  overflow:hidden !important;
  text-decoration:none !important;
}
.sindoor-promo-image{
  display:block !important;
  width:100% !important;
  height:100% !important;
  max-width:100% !important;
  max-height:100% !important;
  object-fit:contain !important;
  object-position:center center !important;
  margin:auto !important;
}
.sindoor-promo-link:focus-visible{
  outline:3px solid #e8c56d !important;
  outline-offset:-4px !important;
}
@media(max-width:700px){
  .sindoor-promo-slot{
    width:min(100%,300px) !important;
    height:250px !important;
    min-height:250px !important;
  }
  .sindoor-promo-image{
    object-fit:contain !important;
  }
}
</style>


<style id="baazigar-mobile-scroll-fix">
@media(max-width:700px){
  html,body{
    display:block !important;
    width:100% !important;
    height:auto !important;
    min-height:100% !important;
    overflow-x:hidden !important;
    overflow-y:auto !important;
    -webkit-overflow-scrolling:touch !important;
  }
  body{position:relative !important}
  .app-layout{
    display:flex !important;
    flex-direction:column !important;
    align-items:stretch !important;
    width:100% !important;
    height:auto !important;
    min-height:0 !important;
    overflow:visible !important;
    padding:0 !important;
    gap:0 !important;
  }
  .app-layout>.table{
    order:1 !important;
    flex:0 0 auto !important;
    width:100% !important;
    height:100dvh !important;
    min-height:560px !important;
    max-height:none !important;
    overflow:hidden !important;
  }
  .app-layout>.mehfil-panel,
  .mehfil-panel{
    order:2 !important;
    display:flex !important;
    flex:0 0 auto !important;
    width:100% !important;
    height:auto !important;
    min-height:0 !important;
    max-height:none !important;
    overflow:visible !important;
    padding:16px 12px 22px !important;
    gap:13px !important;
    border-radius:0 !important;
  }
  .mehfil-panel>.scoreboard{
    order:1 !important;
    display:block !important;
    flex:0 0 auto !important;
    width:100% !important;
    max-width:none !important;
    height:auto !important;
    max-height:none !important;
    overflow:visible !important;
  }
  .mehfil-panel>.baazigar-sidebar-ad,
  .mehfil-panel>.sindoor-promo-slot{
    order:2 !important;
    display:flex !important;
    flex:0 0 auto !important;
    width:min(100%,300px) !important;
    height:250px !important;
    min-height:250px !important;
    margin:4px auto 8px !important;
  }
  .mehfil-panel>.mehfil-kicker{order:3 !important}
  .mehfil-panel>.mehfil-art{order:4 !important}
  .mehfil-panel>.mehfil-footer{order:5 !important}
  .mehfil-panel>.baazigar-seo-content{order:6 !important}
  .baazigar-bottom-ad{
    display:flex !important;
    width:calc(100% - 24px) !important;
    min-height:90px !important;
    margin:12px auto 18px !important;
  }
}
</style>


<style id="baazigar-mobile-scroll-hard-fix">
@media screen and (max-width:700px){
  html, body{
    display:block !important;
    position:static !important;
    width:100% !important;
    height:auto !important;
    min-height:100% !important;
    max-height:none !important;
    overflow-x:hidden !important;
    overflow-y:auto !important;
    overscroll-behavior-y:auto !important;
    -webkit-overflow-scrolling:touch !important;
  }
  body{
    margin:0 !important;
    padding:0 0 24px !important;
  }
  /* Override the earlier desktop-only body > .app-layout fixed-height grid. */
  body > .app-layout{
    display:flex !important;
    position:static !important;
    flex-direction:column !important;
    align-items:stretch !important;
    justify-content:flex-start !important;
    box-sizing:border-box !important;
    width:100% !important;
    height:auto !important;
    min-height:0 !important;
    max-height:none !important;
    margin:0 !important;
    padding:0 !important;
    gap:0 !important;
    overflow:visible !important;
    transform:none !important;
  }
  body > .app-layout > .table{
    display:block !important;
    position:relative !important;
    inset:auto !important;
    order:0 !important;
    flex:0 0 auto !important;
    box-sizing:border-box !important;
    width:100% !important;
    height:100svh !important;
    min-height:600px !important;
    max-height:none !important;
    margin:0 !important;
    overflow:hidden !important;
  }
  body > .app-layout > .mehfil-panel{
    display:flex !important;
    position:static !important;
    inset:auto !important;
    order:1 !important;
    flex:0 0 auto !important;
    flex-direction:column !important;
    align-items:stretch !important;
    justify-content:flex-start !important;
    box-sizing:border-box !important;
    width:100% !important;
    height:auto !important;
    min-height:0 !important;
    max-height:none !important;
    margin:0 !important;
    padding:18px 12px 28px !important;
    gap:14px !important;
    overflow:visible !important;
    transform:none !important;
    visibility:visible !important;
    opacity:1 !important;
    z-index:auto !important;
    border-radius:0 !important;
  }
  body > .app-layout > .mehfil-panel > .scoreboard{
    display:block !important;
    position:static !important;
    inset:auto !important;
    order:0 !important;
    flex:0 0 auto !important;
    align-self:stretch !important;
    box-sizing:border-box !important;
    width:100% !important;
    height:auto !important;
    min-height:0 !important;
    max-height:none !important;
    margin:0 0 8px !important;
    overflow:visible !important;
    transform:none !important;
    visibility:visible !important;
    opacity:1 !important;
  }
  body > .app-layout > .mehfil-panel > .baazigar-sidebar-ad,
  body > .app-layout > .mehfil-panel > .sindoor-promo-slot{
    display:flex !important;
    position:static !important;
    order:1 !important;
    flex:0 0 250px !important;
    align-self:center !important;
    width:min(100%,300px) !important;
    height:250px !important;
    min-height:250px !important;
    max-height:250px !important;
    margin:4px auto 12px !important;
    overflow:hidden !important;
    visibility:visible !important;
    opacity:1 !important;
  }
  body > .app-layout > .mehfil-panel > .mehfil-kicker{order:2 !important}
  body > .app-layout > .mehfil-panel > .mehfil-art{order:3 !important}
  body > .app-layout > .mehfil-panel > .mehfil-footer{order:4 !important}
  body > .app-layout > .mehfil-panel > .baazigar-seo-content{order:5 !important}
  body > .baazigar-bottom-ad,
  body > .app-layout ~ .baazigar-bottom-ad{
    display:flex !important;
    position:static !important;
    width:calc(100% - 24px) !important;
    height:auto !important;
    min-height:90px !important;
    margin:12px auto 24px !important;
    overflow:visible !important;
  }
}
</style>


<style id="baazigar-surrender-widget-style">
.surrender-panel{
  position:absolute;top:clamp(112px,13vh,145px);right:12px;z-index:112;
  width:154px;box-sizing:border-box;display:none;flex-direction:column;gap:5px;
  padding:8px;border:1px solid #d4a84d;border-radius:11px;
  background:linear-gradient(145deg,#fff9e8,#f5d98d);color:#183b5c;
  box-shadow:0 4px 14px #0005;font-size:11px;
}
.surrender-heading{text-align:center;font-size:9px;font-weight:900;letter-spacing:1.1px;color:#80520b;padding-bottom:3px;border-bottom:1px solid #d9bd78}
.surrender-stats{display:flex;justify-content:space-between;align-items:center;gap:5px;font-size:10px}
.surrender-stats strong{font-size:12px;color:#173d65}
.surrender-button{width:100%;padding:7px 4px;border:1px solid #9c1721;border-radius:7px;background:linear-gradient(180deg,#f36a63,#b91f2b);color:#fff;font-weight:900;font-size:11px;letter-spacing:.4px;cursor:pointer;box-shadow:0 2px 5px #0003}
.surrender-button:active{transform:translateY(1px)}
.surrender-hint{text-align:center;font-size:8px;color:#765b2a;line-height:1.2}
@media(max-width:700px){
 .surrender-panel{top:clamp(105px,14vh,138px);right:8px;width:132px;padding:6px;gap:4px}
 .surrender-heading{font-size:8px}.surrender-stats{font-size:9px}
 .surrender-button{padding:6px 3px;font-size:10px}.surrender-hint{font-size:7px}
}
</style>


<style id="baazigar-surrender-outside-table-style">
.baazigar-action-bar{
  width:100%;
  box-sizing:border-box;
  display:flex;
  justify-content:center;
  align-items:center;
  padding:9px 14px;
  background:linear-gradient(90deg,#edf4ff,#dceaff,#edf4ff);
  border-bottom:1px solid #c5d6eb;
  position:relative;
  z-index:500;
}
.baazigar-action-bar .surrender-panel{
  position:static !important;
  top:auto !important;right:auto !important;
  width:auto !important;min-width:390px !important;
  max-width:min(94vw,720px) !important;
  display:flex;
  flex-direction:row !important;
  align-items:center !important;
  justify-content:center !important;
  gap:12px !important;
  padding:8px 12px !important;
  border:1px solid #c99b3c !important;
  border-radius:10px !important;
  background:linear-gradient(100deg,#fff8e5,#f5d98d) !important;
  box-shadow:0 3px 10px #0002 !important;
}
.baazigar-action-bar .surrender-heading{
  border:0 !important;padding:0 !important;
  white-space:nowrap;font-size:10px !important;
}
.baazigar-action-bar .surrender-stats{
  white-space:nowrap;gap:5px !important;
}
.baazigar-action-bar .surrender-button{
  width:auto !important;min-width:112px !important;
  padding:9px 15px !important;white-space:nowrap;
}
.baazigar-action-bar .surrender-hint{
  max-width:125px;font-size:9px !important;
}
@media(max-width:700px){
  .baazigar-action-bar{
    position:relative !important;
    width:100% !important;
    padding:7px 8px !important;
  }
  .baazigar-action-bar .surrender-panel{
    width:100% !important;min-width:0 !important;
    max-width:100% !important;
    flex-wrap:wrap !important;
    gap:7px 10px !important;
    padding:8px !important;
  }
  .baazigar-action-bar .surrender-heading{
    flex:1 0 100%;text-align:left !important;
  }
  .baazigar-action-bar .surrender-stats{font-size:10px !important}
  .baazigar-action-bar .surrender-button{min-width:110px !important}
  .baazigar-action-bar .surrender-hint{max-width:none !important}
}
</style>


<style id="baazigar-full-page-scroll-fix">
/* Desktop: let the whole game page scroll instead of clipping the bottom hand. */
@media screen and (min-width:701px){
  html, body{
    display:block !important;
    position:static !important;
    width:100% !important;
    height:auto !important;
    min-height:100% !important;
    max-height:none !important;
    overflow-x:hidden !important;
    overflow-y:auto !important;
    overscroll-behavior-y:auto !important;
  }
  body{
    margin:0 !important;
    padding:0 0 24px !important;
  }
  .baazigar-action-bar{
    position:relative !important;
    top:auto !important;
    flex:0 0 auto !important;
  }
  body > .app-layout{
    display:grid !important;
    position:relative !important;
    grid-template-columns:minmax(0,1.42fr) minmax(300px,.86fr) !important;
    align-items:start !important;
    width:100% !important;
    height:auto !important;
    min-height:0 !important;
    max-height:none !important;
    overflow:visible !important;
    transform:none !important;
  }
  body > .app-layout > .table{
    position:relative !important;
    inset:auto !important;
    width:100% !important;
    height:max(100vh, 980px) !important;
    min-height:980px !important;
    max-height:none !important;
    margin:0 !important;
    overflow:hidden !important;
    align-self:start !important;
  }
  body > .app-layout > .mehfil-panel{
    position:relative !important;
    inset:auto !important;
    width:100% !important;
    height:auto !important;
    min-height:980px !important;
    max-height:none !important;
    overflow:visible !important;
    align-self:start !important;
  }
}
</style>


<style id="baazigar-compact-game-table">
/* Desktop: compact the play table so the full hand and upper controls fit
   in a normal browser window without making the right-side content taller. */
@media screen and (min-width:701px){
  body > .app-layout > .table{
    height:clamp(680px, 86vh, 780px) !important;
    min-height:680px !important;
    max-height:780px !important;
  }
  body > .app-layout > .mehfil-panel{
    min-height:0 !important;
    height:auto !important;
  }
}
/* Keep the mobile layout and its vertical scrolling unchanged. */
</style>


<style id="baazigar-rounded-rectangular-table">
/* Give the playing surface a clearly horizontal, rounded-rectangle shape. */
@media screen and (min-width:701px){
  body > .app-layout > .table{
    width:100% !important;
    height: min(74vh, 720px) !important;
    min-height:620px !important;
    max-height:720px !important;
    aspect-ratio: 1.42 / 1 !important;
    border-radius:34px !important;
    overflow:hidden !important;
    box-sizing:border-box !important;
  }
  body > .app-layout > .table:before{
    border-radius:26px !important;
  }
  body > .app-layout > .table:after{
    border-radius:22px !important;
  }
  body > .app-layout{
    align-items:start !important;
  }
}
/* On narrow screens retain a tall, scrollable table so cards remain usable. */
@media screen and (max-width:700px){
  body > .app-layout > .table{
    height: min(82vh, 760px) !important;
    min-height:620px !important;
    max-height:none !important;
    border-radius:24px !important;
  }
}
</style>


<style id="baazigar-professional-card-hand-below-table">
/* Desktop: keep the felt/table as a separate playing surface and show
   the player's hand in its own clear strip immediately below the table. */
@media screen and (min-width:701px){
  body > .app-layout > .table{
    overflow:visible !important;
    margin-bottom:132px !important;
    position:relative !important;
    isolation:isolate;
  }
  body > .app-layout > .table .hand.bottom{
    position:absolute !important;
    left:50% !important;
    right:auto !important;
    bottom:-124px !important;
    width:calc(100% - 28px) !important;
    max-width:calc(100% - 28px) !important;
    height:132px !important;
    transform:translateX(-50%) !important;
    display:flex !important;
    flex-wrap:nowrap !important;
    justify-content:center !important;
    align-items:flex-start !important;
    gap:0 !important;
    padding:8px 4px 8px !important;
    overflow-x:auto !important;
    overflow-y:visible !important;
    z-index:100 !important;
    box-sizing:border-box !important;
    scrollbar-width:thin;
    border-radius:14px !important;
    background:linear-gradient(180deg,rgba(235,243,255,.98),rgba(215,230,250,.98)) !important;
    border:1px solid #9eb9d8 !important;
    box-shadow:0 5px 14px rgba(10,35,65,.18) !important;
  }
  body > .app-layout > .table .hand.bottom .card{
    flex:0 0 auto !important;
    width:clamp(48px,5.4vw,66px) !important;
    min-width:clamp(48px,5.4vw,66px) !important;
    max-width:clamp(48px,5.4vw,66px) !important;
    height:clamp(78px,10vh,104px) !important;
    margin-left:clamp(-12px,-1vw,-6px) !important;
    box-shadow:0 4px 10px rgba(0,0,0,.24) !important;
  }
  body > .app-layout > .table .hand.bottom .card:first-child{
    margin-left:0 !important;
  }
}
/* On phones, keep the existing in-table hand layout and natural page scroll. */
</style>


<style id="baazigar-large-centered-hand-final-fix">
@media screen and (min-width:701px){
  /* Put the human seat/score label at the lower edge of the felt,
     leaving the hand strip completely below it. */
  body > .app-layout > .table .seat.bottom{
    bottom:10px !important;
    left:50% !important;
    transform:translateX(-50%) !important;
    z-index:35 !important;
  }

  /* Reserve enough page space for the full-size cards below the table. */
  body > .app-layout > .table{
    margin-bottom:158px !important;
    overflow:visible !important;
  }
  body > .app-layout > .table .hand.bottom{
    left:50% !important;
    right:auto !important;
    bottom:-150px !important;
    width:calc(100% - 32px) !important;
    max-width:calc(100% - 32px) !important;
    height:148px !important;
    padding:8px 8px 10px !important;
    display:flex !important;
    flex-wrap:nowrap !important;
    justify-content:center !important;
    align-items:flex-start !important;
    gap:0 !important;
    overflow-x:auto !important;
    overflow-y:hidden !important;
    transform:translateX(-50%) !important;
    z-index:100 !important;
    box-sizing:border-box !important;
    border-radius:14px !important;
    background:linear-gradient(180deg,rgba(235,243,255,.99),rgba(215,230,250,.99)) !important;
    border:1px solid #9eb9d8 !important;
    box-shadow:0 5px 14px rgba(10,35,65,.18) !important;
    scrollbar-width:thin;
  }
  body > .app-layout > .table .hand.bottom .card{
    flex:0 0 78px !important;
    width:78px !important;
    min-width:78px !important;
    max-width:78px !important;
    height:122px !important;
    min-height:122px !important;
    margin-left:-8px !important;
    border-radius:9px !important;
    box-shadow:0 4px 10px rgba(0,0,0,.25) !important;
  }
  body > .app-layout > .table .hand.bottom .card:first-child{
    margin-left:0 !important;
  }
}
@media screen and (max-width:700px){
  /* Keep the mobile hand usable and centered; page scrolling remains enabled. */
  body > .app-layout > .table .seat.bottom{
    bottom:clamp(118px,19vh,170px) !important;
    z-index:35 !important;
  }
  body > .app-layout > .table .hand.bottom{
    justify-content:flex-start !important;
    align-items:flex-end !important;
  }
}
</style>


<style id="baazigar-pro-layout-refinement-v2">
@media screen and (min-width:701px){
  /* Make the felt about 10% shorter while keeping the outside hand tray. */
  body > .app-layout > .table{
    height: min(66.5vh, 650px) !important;
    min-height: 560px !important;
    max-height: 650px !important;
    margin-bottom: 158px !important;
    overflow: visible !important;
    border-radius: 32px !important;
  }

  /* Enlarge the player's cards and use the wide available tray area. */
  body > .app-layout > .table .hand.bottom{
    width: calc(100% - 18px) !important;
    max-width: calc(100% - 18px) !important;
    height: 154px !important;
    bottom: -150px !important;
    justify-content: center !important;
    align-items: flex-start !important;
    padding: 8px 10px 10px !important;
    gap: 0 !important;
  }
  body > .app-layout > .table .hand.bottom .card{
    flex: 0 0 88px !important;
    width: 88px !important;
    min-width: 88px !important;
    max-width: 88px !important;
    height: 136px !important;
    min-height: 136px !important;
    margin-left: -8px !important;
    border-radius: 9px !important;
  }
  body > .app-layout > .table .hand.bottom .card:first-child{
    margin-left: 0 !important;
  }

  /* Move the three opponents' labels out of the central playing area,
     toward their own card stacks around the table perimeter. */
  body > .app-layout > .table .seat.top{
    top: 58px !important;
    left: 50% !important;
    right: auto !important;
    width: 126px !important;
    transform: translateX(-50%) !important;
    z-index: 32 !important;
  }
  body > .app-layout > .table .seat.left{
    left: 10px !important;
    right: auto !important;
    top: 50% !important;
    width: 116px !important;
    transform: translateY(-50%) !important;
    z-index: 32 !important;
  }
  body > .app-layout > .table .seat.right{
    right: 10px !important;
    left: auto !important;
    top: 50% !important;
    width: 116px !important;
    transform: translateY(-50%) !important;
    z-index: 32 !important;
  }

  /* Keep the four played cards in a centered, balanced cross. */
  body > .app-layout > .table .center{
    left: 50% !important;
    top: 52% !important;
    width: min(360px, 42%) !important;
    height: 280px !important;
    transform: translate(-50%,-50%) !important;
    z-index: 28 !important;
  }
  body > .app-layout > .table .play-slot{
    width: 76px !important;
    height: 112px !important;
  }
  body > .app-layout > .table .play-slot .card{
    width: 76px !important;
    height: 112px !important;
  }
}
@media screen and (max-width:700px){
  /* Preserve the existing mobile flow; only give cards a little more room. */
  body > .app-layout > .table .hand.bottom .card{
    flex: 0 0 74px !important;
    width: 74px !important;
    min-width: 74px !important;
    height: 112px !important;
  }
}
</style>


<style id="baazigar-mobile-bid-modal-hand-clearance">
/* Mobile bidding / Rang / Final Run dialogs must stop above the player's hand.
   Keep the real 5-card and 13-card hand visible below the dialog at all times. */
@media screen and (max-width:700px) and (orientation:portrait){
  #bidModal.modal.show{
    top:0 !important;
    left:0 !important;
    right:0 !important;
    bottom:clamp(174px,22vh,205px) !important;
    height:auto !important;
    min-height:0 !important;
    box-sizing:border-box !important;
    display:grid !important;
    place-items:start center !important;
    align-content:start !important;
    padding:8px 8px 6px !important;
    overflow:hidden !important;
    z-index:100 !important;
  }
  #bidModal .dialog{
    width:100% !important;
    max-width:560px !important;
    max-height:calc(100dvh - clamp(194px,25vh,225px)) !important;
    height:auto !important;
    min-height:0 !important;
    margin:0 auto !important;
    padding:15px 12px !important;
    overflow-x:hidden !important;
    overflow-y:auto !important;
    overscroll-behavior:contain !important;
    box-sizing:border-box !important;
  }
  #bidModal .dialog.run-choice-compact{
    max-height:calc(100dvh - clamp(194px,25vh,225px)) !important;
  }
  #bidModal #bidContent{
    min-width:0 !important;
    max-width:100% !important;
  }
  /* Make the two-panel final choice stack vertically and scroll inside its dialog. */
  #bidModal .dialog.run-choice-compact #bidContent > div{
    grid-template-columns:minmax(0,1fr) !important;
    gap:9px !important;
  }
  #bidModal .dialog.run-choice-compact .bid-panel{
    min-width:0 !important;
    padding:9px !important;
  }
  /* The 5/13 cards remain above the modal's bottom edge, never underneath it. */
  .hand.bottom#hand0{
    z-index:110 !important;
    bottom:4px !important;
  }
}
@media screen and (max-width:700px) and (orientation:landscape){
  #bidModal.modal.show{
    top:0 !important;left:0 !important;right:0 !important;
    bottom:clamp(108px,24vh,145px) !important;
    height:auto !important;
    padding:5px !important;
    display:grid !important;
    place-items:start center !important;
    overflow:hidden !important;
  }
  #bidModal .dialog{
    max-height:calc(100dvh - clamp(120px,27vh,160px)) !important;
    overflow-y:auto !important;
    margin:0 auto !important;
  }
  .hand.bottom#hand0{z-index:110 !important;bottom:4px !important;}
}
</style>

<style>#onlineLobbyModal .dialog{max-height:90dvh;overflow-y:auto}#onlineLobbyModal input{font:inherit;box-sizing:border-box}#playModeChoices .tool.active{background:#ffd45b;color:#153c5d}</style>
<script src="multiplayer.js"></script>
<script src="baazigar-features.js"></script>

<style id="top-coin-compact-game-layout-fix">
/* Restore compact desktop game board so all 13 cards remain visible. */
@media (min-width:701px){
  html,body{height:auto !important;min-height:100% !important;overflow-x:hidden !important;overflow-y:auto !important;}
  body>.app-layout{grid-template-rows:auto auto !important;align-items:start !important;}
  body>.app-layout>.table{height:min(68vh,620px) !important;min-height:560px !important;max-height:620px !important;overflow:hidden !important;}
  body>.app-layout>#topCoinBoard{grid-column:1 !important;grid-row:2 !important;position:relative !important;width:100% !important;max-width:none !important;margin:12px 0 18px !important;align-self:start !important;}
  body>.app-layout>.mehfil-panel{grid-column:2 !important;grid-row:1 / span 2 !important;min-height:calc(100vh - 24px) !important;}
}
@media (max-width:700px){
  html,body{height:auto !important;min-height:100% !important;overflow-x:hidden !important;overflow-y:auto !important;}
  body>.app-layout>.table{height:100dvh !important;min-height:560px !important;max-height:none !important;overflow:hidden !important;}
  body>.app-layout>#topCoinBoard{position:relative !important;width:calc(100% - 24px) !important;margin:12px 12px 18px !important;}
}
</style>

<style id="baazigar-bidding-hand-visible-final-fix">
/* Keep the opening 5 cards and the full 13-card hand visible while the
   Rang/bidding dialog is open. The dialog must not cover the player's hand. */
@media (min-width:701px){
  body > .app-layout > .table{
    overflow:visible !important;
    margin-bottom:160px !important;
    position:relative !important;
  }
  body > .app-layout > .table .hand.bottom#hand0{
    position:absolute !important;
    left:50% !important; right:auto !important;
    bottom:-150px !important;
    transform:translateX(-50%) !important;
    z-index:130 !important;
    display:flex !important;
    visibility:visible !important; opacity:1 !important;
  }
  body > .app-layout > .table #bidModal{
    z-index:100 !important;
    overflow:visible !important;
  }
}
@media (max-width:700px){
  body > .app-layout > .table{overflow:visible !important; position:relative !important;}
  body > .app-layout > .table .hand.bottom#hand0{
    z-index:130 !important; visibility:visible !important; opacity:1 !important;
    display:flex !important;
  }
  body > .app-layout > .table #bidModal{z-index:100 !important;}
}
</style>


<style id="baazigar-topcoin-community-gap-fix">
/* Keep the right-side intro panel from stretching the left column's next row. */
@media (min-width:701px){
  body>.app-layout{grid-template-rows:auto auto auto !important;row-gap:0 !important;align-items:start !important;}
  body>.app-layout>.table{grid-column:1 !important;grid-row:1 !important;}
  body>.app-layout>#topCoinBoard{grid-column:1 !important;grid-row:2 !important;margin:8px 0 4px !important;align-self:start !important;}
  body>.app-layout>.mehfil-panel{grid-column:2 !important;grid-row:1 !important;min-height:calc(100vh - 24px) !important;}
  body>.app-layout>#baazigarCommunity{grid-column:1 !important;grid-row:3 !important;width:100% !important;margin:4px 0 12px !important;align-self:start !important;}
}
@media (max-width:700px){
  body>.app-layout>#topCoinBoard{margin-bottom:6px !important;}
  body>.app-layout>#baazigarCommunity{margin-top:4px !important;}
}
</style>


<style id="baazigar-lift-leaderboards-slightly">
/* Lift both tables slightly while keeping the 13-card hand visible. */
@media (min-width:701px){
  body>.app-layout>.table{margin-bottom:60px !important;}
  body>.app-layout>#topCoinBoard{margin-top:8px !important;}
  body>.app-layout>#baazigarCommunity{margin-top:4px !important;}
}
</style>

<style id="baazigar-lift-community-350px">
/* Move both leaderboard panels upward by approximately 350px on desktop. */
@media (min-width:701px){
  /* Move both panels visually upward; do not rely on negative margins/grid row sizing. */
  body>.app-layout>#topCoinBoard,
  body>.app-layout>#baazigarCommunity{
    position:relative !important;
    top:-350px !important;
    z-index:20 !important;
  }
  body>.app-layout>.table{margin-bottom:0 !important;}
}
</style>


<style id="baazigar-mobile-bidding-compact-corrected">
/* Correct mobile auction layout: target the actual bidStageContent element. */
@media screen and (max-width:800px) and (orientation:portrait){
  #bidModal.modal.show{
    position:fixed !important; inset:0 0 158px 0 !important;
    width:100% !important; height:auto !important; min-height:0 !important;
    box-sizing:border-box !important; padding:5px 6px !important;
    display:flex !important; align-items:flex-start !important; justify-content:center !important;
    overflow:hidden !important; z-index:100 !important;
  }
  #bidModal .dialog{
    width:100% !important; max-width:560px !important;
    max-height:calc(100dvh - 178px) !important; height:auto !important; min-height:0 !important;
    margin:0 auto !important; padding:8px 9px !important;
    box-sizing:border-box !important; overflow-x:hidden !important; overflow-y:auto !important;
  }
  #bidModal #bidTitle{font-size:18px !important; line-height:1.08 !important; margin:0 0 4px !important; text-align:center !important; overflow-wrap:anywhere !important;}
  #bidModal #bidDescription{font-size:11px !important; line-height:1.2 !important; margin:0 0 5px !important; text-align:center !important;}
  #bidModal #bidStageContent{min-width:0 !important; width:100% !important;}
  #bidModal #bidStageContent > div[style*="display:grid"]{gap:6px !important; margin-bottom:6px !important;}
  #bidModal #bidStageContent .stage1-suit,
  #bidModal #bidStageContent #passHukumBtn,
  #bidModal #confirmBidBtn,
  #bidModal #bidStageContent .tool{
    min-height:34px !important; height:auto !important; padding:5px 4px !important;
    font-size:13px !important; line-height:1.1 !important; border-radius:9px !important;
  }
  #bidModal #bidPreview{font-size:11px !important; line-height:1.15 !important; margin:4px 0 5px !important;}
  #bidModal #confirmBidBtn{margin-top:3px !important;}
  #bidModal .dialog p{line-height:1.2 !important;}
  .hand.bottom#hand0{z-index:130 !important; visibility:visible !important; opacity:1 !important;}
}
@media screen and (max-width:800px) and (orientation:landscape){
  #bidModal.modal.show{position:fixed !important; inset:0 0 112px 0 !important; padding:4px !important; overflow:hidden !important;}
  #bidModal .dialog{max-height:calc(100dvh - 124px) !important; padding:7px !important; overflow-y:auto !important;}
  #bidModal #bidTitle{font-size:17px !important; line-height:1.1 !important;}
  #bidModal #bidDescription{font-size:11px !important; margin-bottom:4px !important;}
  #bidModal #bidStageContent .stage1-suit,#bidModal #bidStageContent #passHukumBtn,#bidModal #confirmBidBtn{min-height:32px !important;padding:4px !important;font-size:12px !important;}
}
</style>


<style id="baazigar-mobile-bidding-final-overhaul">
@media screen and (max-width:800px) and (orientation:portrait){
  #bidModal.modal.show{
    position:fixed !important; inset:0 0 120px 0 !important;
    display:flex !important; align-items:flex-start !important; justify-content:center !important;
    padding:6px 8px !important; overflow:hidden !important; box-sizing:border-box !important;
    background:rgba(0,0,0,.52) !important; z-index:9999 !important;
  }
  #bidModal .dialog{
    width:100% !important; max-width:560px !important;
    height:auto !important; min-height:0 !important;
    max-height:min(430px, calc(100dvh - 270px)) !important;
    margin:0 auto !important; padding:9px 10px 10px !important;
    box-sizing:border-box !important; overflow-x:hidden !important; overflow-y:auto !important;
    border-radius:18px !important;
  }
  #bidModal #bidTitle{font-size:19px !important; line-height:1.08 !important; margin:0 0 3px !important; padding:0 2px !important; text-align:center !important;}
  #bidModal #bidDescription{font-size:11px !important; line-height:1.15 !important; margin:0 0 5px !important; text-align:center !important;}
  #bidModal #bidStageContent{width:100% !important; min-width:0 !important;}
  #bidModal #bidStageContent > div[style*="display:grid"]{gap:5px !important; margin:0 0 6px !important;}
  #bidModal #bidStageContent .stage1-suit{
    display:flex !important; align-items:center !important; justify-content:center !important;
    width:100% !important; height:44px !important; min-height:44px !important; max-height:44px !important;
    padding:2px 4px !important; margin:0 !important; font-size:14px !important; line-height:1 !important;
    border-radius:10px !important; box-sizing:border-box !important;
  }
  #bidModal #bidStageContent #passHukumBtn,
  #bidModal #confirmBidBtn{
    width:100% !important; height:42px !important; min-height:42px !important; max-height:42px !important;
    padding:2px 5px !important; margin:5px 0 0 !important; font-size:14px !important;
    line-height:1 !important; border-radius:10px !important; box-sizing:border-box !important;
  }
  #bidModal #bidPreview{font-size:11px !important; line-height:1.12 !important; margin:4px 0 4px !important;}
  #bidModal .dialog p{line-height:1.15 !important;}
  #bidModal #coinHud{top:7px !important; right:8px !important; left:auto !important; font-size:10px !important; padding:3px 6px !important;}
  .hand.bottom#hand0{z-index:130 !important; visibility:visible !important; opacity:1 !important;}
}
@media screen and (max-width:800px) and (orientation:landscape){
  #bidModal.modal.show{position:fixed !important; inset:0 0 90px 0 !important; padding:4px !important; overflow:hidden !important; z-index:9999 !important;}
  #bidModal .dialog{max-height:calc(100dvh - 100px) !important; padding:7px !important; overflow-y:auto !important;}
  #bidModal #bidStageContent .stage1-suit,#bidModal #bidStageContent #passHukumBtn,#bidModal #confirmBidBtn{height:36px !important;min-height:36px !important;padding:3px !important;font-size:12px !important;}
}
</style>





<style id="baazigar-mobile-hand-five-and-thirteen-final">
/* Mobile hand layout:
   - Opening 5 cards use the full available hand width (large, readable cards).
   - Full 13-card hand uses 6 cards on the first row and 7 on the second row. */
@media screen and (max-width:700px) and (orientation:portrait){
  body > .app-layout > .table .hand.bottom#hand0{
    position:absolute !important;
    left:50% !important; right:auto !important; bottom:4px !important;
    width:calc(100% - 18px) !important;
    height:clamp(154px,19vh,176px) !important;
    min-height:clamp(154px,19vh,176px) !important;
    max-height:clamp(154px,19vh,176px) !important;
    transform:translateX(-50%) !important;
    display:grid !important;
    grid-template-columns:repeat(7,minmax(0,1fr)) !important;
    grid-template-rows:repeat(2,minmax(0,1fr)) !important;
    gap:5px 3px !important;
    padding:4px !important; margin:0 !important;
    box-sizing:border-box !important;
    align-items:stretch !important; justify-content:stretch !important;
    overflow:visible !important; z-index:130 !important;
  }
  body > .app-layout > .table .hand.bottom#hand0 .card{
    display:block !important;
    width:100% !important; min-width:0 !important; max-width:none !important;
    height:100% !important; min-height:0 !important; max-height:none !important;
    margin:0 !important; padding:0 !important; flex:none !important;
    box-sizing:border-box !important; border-radius:6px !important;
    align-self:stretch !important; justify-self:stretch !important;
    overflow:hidden !important;
  }
  /* Exactly five opening cards: five wide columns, centered and using the full hand tray. */
  body > .app-layout > .table .hand.bottom#hand0:not(:has(.card:nth-child(6))){
    grid-template-columns:repeat(5,minmax(0,1fr)) !important;
    grid-template-rows:minmax(0,1fr) !important;
    height:clamp(112px,15vh,138px) !important;
    min-height:clamp(112px,15vh,138px) !important;
    max-height:clamp(112px,15vh,138px) !important;
    align-items:stretch !important;
  }
  body > .app-layout > .table .hand.bottom#hand0:not(:has(.card:nth-child(6))) .card{
    grid-row:1 !important; grid-column:auto !important;
    height:100% !important;
  }
  /* Full 13-card hand: first six across the top, remaining seven across bottom. */
  body > .app-layout > .table .hand.bottom#hand0:has(.card:nth-child(13)) .card:nth-child(-n+6){grid-row:1 !important}
  body > .app-layout > .table .hand.bottom#hand0:has(.card:nth-child(13)) .card:nth-child(1){grid-column:1 !important}
  body > .app-layout > .table .hand.bottom#hand0:has(.card:nth-child(13)) .card:nth-child(2){grid-column:2 !important}
  body > .app-layout > .table .hand.bottom#hand0:has(.card:nth-child(13)) .card:nth-child(3){grid-column:3 !important}
  body > .app-layout > .table .hand.bottom#hand0:has(.card:nth-child(13)) .card:nth-child(4){grid-column:4 !important}
  body > .app-layout > .table .hand.bottom#hand0:has(.card:nth-child(13)) .card:nth-child(5){grid-column:5 !important}
  body > .app-layout > .table .hand.bottom#hand0:has(.card:nth-child(13)) .card:nth-child(6){grid-column:6 !important}
  body > .app-layout > .table .hand.bottom#hand0:has(.card:nth-child(13)) .card:nth-child(n+7){grid-row:2 !important}
  body > .app-layout > .table .hand.bottom#hand0:has(.card:nth-child(13)) .card:nth-child(7){grid-column:1 !important}
  body > .app-layout > .table .hand.bottom#hand0:has(.card:nth-child(13)) .card:nth-child(8){grid-column:2 !important}
  body > .app-layout > .table .hand.bottom#hand0:has(.card:nth-child(13)) .card:nth-child(9){grid-column:3 !important}
  body > .app-layout > .table .hand.bottom#hand0:has(.card:nth-child(13)) .card:nth-child(10){grid-column:4 !important}
  body > .app-layout > .table .hand.bottom#hand0:has(.card:nth-child(13)) .card:nth-child(11){grid-column:5 !important}
  body > .app-layout > .table .hand.bottom#hand0:has(.card:nth-child(13)) .card:nth-child(12){grid-column:6 !important}
  body > .app-layout > .table .hand.bottom#hand0:has(.card:nth-child(13)) .card:nth-child(13){grid-column:7 !important}
  body > .app-layout > .table .hand.bottom#hand0 .card .corner{top:3px !important;left:4px !important;font-size:clamp(11px,3.1vw,15px) !important;line-height:1 !important}
  body > .app-layout > .table .hand.bottom#hand0 .card .corner span{font-size:clamp(10px,2.8vw,13px) !important}
  body > .app-layout > .table .hand.bottom#hand0 .card .pip{font-size:clamp(22px,6vw,32px) !important}
}
</style>

</body>
</html>


