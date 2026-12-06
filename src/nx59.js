/* Nexus v46 (NX46): 💰 Parabits economy UI + 🎁 Daily Lucky Box (FREE, once a day) + 9 new PFP animations + animated friend faces in the chat list + 📣 house ads.
   Server enforces prices, the 25-Parabit ad reward + 10/day cap and the once-per-24h box (worker.js v46). Namespace NX46 / .nx46-* classes. */
(function () {
  if (window.NX46) return; const NX46 = window.NX46 = { v: 46, box: null, ha: null, typing: {} };
  const css = document.createElement('style'); css.id = 'nx46css'; css.textContent = `
/* ===== new PFP animations (slot ring) ===== */
.av[data-pbr^=ring_]::before{will-change:transform}
.av[data-pbr=ring_soft]::before{background:linear-gradient(135deg,#c4b5fd,#f9a8d4,#a5b4fc);animation:nx46breathe 3.6s ease-in-out infinite}
.av[data-pbr=ring_soft]{animation:nx46softglow 3.6s ease-in-out infinite}
@keyframes nx46breathe{0%,100%{opacity:.55;transform:scale(1)}50%{opacity:1;transform:scale(1.035)}}
@keyframes nx46softglow{0%,100%{box-shadow:0 0 4px 1px #a78bfa33}50%{box-shadow:0 0 16px 5px #c4b5fd77}}
.av[data-pbr=ring_heart]::before{background:linear-gradient(135deg,#fb7185,#f472b6,#fda4af);animation:nx46beat 1.7s ease-in-out infinite}
.av[data-pbr=ring_heart]{animation:nx46beatglow 1.7s ease-in-out infinite}
@keyframes nx46beat{0%,40%,100%{transform:scale(1)}12%{transform:scale(1.07)}24%{transform:scale(1.02)}32%{transform:scale(1.06)}}
@keyframes nx46beatglow{0%,40%,100%{box-shadow:0 0 4px #fb718544}12%,32%{box-shadow:0 0 14px 4px #fb7185aa}}
.av[data-pbr=ring_ripple]::before{background:linear-gradient(135deg,#22d3ee,#38bdf8,#5eead4);animation:none}
.av[data-pbr=ring_ripple]::after{display:block;content:"";position:absolute;inset:-4px;border-radius:50%;padding:0;background:none;-webkit-mask:none;mask:none;border:2px solid #67e8f9;animation:nx46ripple 2.6s cubic-bezier(.2,.6,.35,1) infinite;pointer-events:none}
.av[data-pbr=ring_ripple]{box-shadow:0 0 10px #22d3ee55}
@keyframes nx46ripple{0%{transform:scale(1);opacity:.85}100%{transform:scale(1.5);opacity:0}}
.av[data-pbr=ring_sparkle]::before{background:conic-gradient(#fef9c3,#fde68a,#ffffff,#c7d2fe,#fef9c3);animation:pbspin 9s linear infinite;opacity:.9}
.av[data-pbr=ring_sparkle]::after{display:block;content:"";position:absolute;inset:-9px;border-radius:50%;padding:0;-webkit-mask:none;mask:none;pointer-events:none;
  background:radial-gradient(circle at 50% 3%,#fff 0 1.6px,#fde68a99 2.4px,transparent 4px),radial-gradient(circle at 95% 38%,#fff 0 1.2px,transparent 3px),radial-gradient(circle at 80% 88%,#fff 0 1.8px,#fde68a88 2.6px,transparent 4px),radial-gradient(circle at 12% 78%,#fff 0 1.2px,transparent 3px),radial-gradient(circle at 8% 25%,#fff 0 1.5px,#c7d2fe99 2.4px,transparent 4px);
  animation:pbspin 14s linear infinite,nx46twinkle 2.2s ease-in-out infinite alternate}
@keyframes nx46twinkle{0%{opacity:.35}100%{opacity:1}}
.av[data-pbr=ring_aurora]::before{background:conic-gradient(#34d399,#22d3ee,#818cf8,#c084fc,#f472b6,#34d399);animation:pbspin 7s linear infinite;filter:saturate(1.2)}
.av[data-pbr=ring_aurora]::after{display:block;content:"";position:absolute;inset:-8px;border-radius:50%;padding:6px;background:conic-gradient(#34d39999,#22d3ee99,#818cf899,#c084fc99,#f472b699,#34d39999);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;filter:blur(5px);animation:pbspin 11s linear infinite reverse,nx46auro 5s ease-in-out infinite alternate;pointer-events:none}
@keyframes nx46auro{0%{opacity:.35}100%{opacity:.9}}
.av[data-pbr=ring_orbit]::before{background:conic-gradient(from 0deg,#ffffff10 0 55%,#60a5fa66 80%,#bfdbfe 96%,#fff 100%);animation:pbspin 2.6s linear infinite}
.av[data-pbr=ring_orbit]::after{display:block;content:"";position:absolute;inset:-6px;border-radius:50%;padding:0;-webkit-mask:none;mask:none;background:radial-gradient(circle at 50% 3px,#fff 0 2.6px,#93c5fdcc 3.6px,transparent 6px);animation:pbspin 2.6s linear infinite;pointer-events:none;filter:drop-shadow(0 0 3px #93c5fd)}
.av[data-pbr=ring_firefly]::before{background:linear-gradient(135deg,#fde047,#fb923c,#facc15);animation:nx46breathe 3s ease-in-out infinite}
.av[data-pbr=ring_firefly]::after{display:block;content:"";position:absolute;inset:-12px;border-radius:50%;padding:0;-webkit-mask:none;mask:none;pointer-events:none;
  background:radial-gradient(circle at 20% 80%,#fef08a 0 1.8px,#facc1588 3px,transparent 5px),radial-gradient(circle at 78% 70%,#fef08a 0 1.5px,#facc1588 2.6px,transparent 4.5px),radial-gradient(circle at 52% 92%,#fff7ad 0 2px,#fde04788 3.2px,transparent 5px),radial-gradient(circle at 90% 30%,#fef08a 0 1.3px,transparent 3.5px),radial-gradient(circle at 10% 35%,#fef08a 0 1.4px,transparent 3.5px);
  animation:nx46float 3.4s ease-in-out infinite}
@keyframes nx46float{0%{transform:translateY(4px);opacity:0}25%{opacity:1}75%{opacity:.9}100%{transform:translateY(-12px);opacity:0}}
.av[data-pbr=ring_flame]::before{background:conic-gradient(#ef4444,#f97316,#facc15,#fb923c,#ef4444,#f97316,#ef4444);animation:pbspin 3.2s linear infinite;filter:blur(.4px)}
.av[data-pbr=ring_flame]::after{display:block;content:"";position:absolute;inset:-9px;border-radius:50%;padding:7px;background:radial-gradient(circle,#fde68a 40%,#f97316 65%,#ef4444);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;filter:blur(4px);animation:nx46flick 1.4s ease-in-out infinite;pointer-events:none;transform-origin:50% 60%}
@keyframes nx46flick{0%,100%{opacity:.55;transform:scale(1,1)}20%{opacity:.8;transform:scale(1.03,1.06)}45%{opacity:.6;transform:scale(.99,1.02)}70%{opacity:.85;transform:scale(1.02,1.07)}}
.av[data-pbr=ring_gold]::before{background:conic-gradient(#b45309,#f59e0b,#fde68a,#fffbeb,#fbbf24,#b45309,#f59e0b,#fde68a,#b45309);animation:pbspin 5s linear infinite}
.av[data-pbr=ring_gold]{box-shadow:0 0 12px #fbbf2455}
.av[data-pbr=ring_gold]::after{display:block;content:"";position:absolute;inset:-10px;border-radius:50%;padding:0;-webkit-mask:none;mask:none;pointer-events:none;background:radial-gradient(circle at 86% 14%,#fff 0 1.6px,#fde68acc 2.6px,transparent 5px);animation:nx46twinkle 1.6s ease-in-out infinite alternate}
/* polish of the 4 older animations: smoother + softer */
.av[data-pbr=ring_neon]{animation:nx46neon 2.4s ease-in-out infinite}
@keyframes nx46neon{0%,100%{box-shadow:0 0 3px 1px #22D3EE66,0 0 8px #22D3EE33}50%{box-shadow:0 0 8px 2px #22D3EE,0 0 20px 5px #22D3EE77}}
.av[data-pbr=ring_rainbow]::before{animation-duration:3.4s;filter:saturate(.9) blur(.3px)}
.av[data-pbr=ring_fire]::before{filter:blur(.35px)}
.av[data-pbr=ring_fire]{animation:nx46fireglow 1.6s ease-in-out infinite}
@keyframes nx46fireglow{0%,100%{box-shadow:0 0 6px 1px #f9731666}50%{box-shadow:0 0 14px 4px #f97316aa}}
/* ===== animated friend faces in the chat list + notes bar ===== */
.nx46-f{display:inline-block;line-height:1;transform-origin:50% 85%;animation:nx46alive 6s ease-in-out infinite}
@keyframes nx46alive{0%,100%{transform:translateY(0) rotate(0)}18%{transform:translateY(-6%) rotate(-5deg)}36%{transform:translateY(0) rotate(0)}54%{transform:translateY(-4%) rotate(5deg)}72%{transform:translateY(0) rotate(0)}86%{transform:scale(1,1)}89%{transform:scale(1.04,.84)}92%{transform:scale(1,1)}}
.nx46-typing .nx46-f{animation:nx46talk .55s ease-in-out infinite}
@keyframes nx46talk{0%,100%{transform:scale(1,1) rotate(0)}30%{transform:scale(1.07,.93) rotate(-4deg)}65%{transform:scale(.97,1.05) rotate(3deg)}}
.nx46-typing>img{animation:nx46talkimg .6s ease-in-out infinite}
@keyframes nx46talkimg{50%{transform:scale(1.04)}}
.nx46-tb{position:absolute;top:-6px;right:-10px;z-index:3;display:flex;gap:2px;align-items:center;padding:4px 5px;border-radius:10px 10px 10px 3px;background:#fff;box-shadow:0 2px 8px #0006;animation:nx46pop .25s ease-out;pointer-events:none}
.nx46-tb b{width:4px;height:4px;border-radius:50%;background:#6366f1;animation:nx46dot 1s ease-in-out infinite}
.nx46-tb b:nth-child(2){animation-delay:.15s}.nx46-tb b:nth-child(3){animation-delay:.3s}
@keyframes nx46dot{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-3px);opacity:1}}
@keyframes nx46pop{from{transform:scale(.3);opacity:0}to{transform:scale(1);opacity:1}}
.nx46-row .av .dot.online{animation:nx46on 2.8s ease-out infinite}
@keyframes nx46on{0%{box-shadow:0 0 0 0 #22c55e99}70%{box-shadow:0 0 0 6px #22c55e00}100%{box-shadow:0 0 0 0 #22c55e00}}
.nx46-typtxt{color:#a5b4fc!important;font-style:italic}
.nx46-off,.nx46-off::before,.nx46-off::after,.nx46-off *,.nx46-off *::before,.nx46-off *::after{animation-play-state:paused!important}
/* ===== 🎁 Daily Lucky Box ===== */
.nx46-entry{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;margin:0 0 12px;border-radius:16px;border:1px solid #fbbf2455;background:linear-gradient(120deg,#78350f66,#831843aa);color:#fff;text-align:left;font:inherit;cursor:pointer;position:relative;overflow:hidden}
.nx46-entry .gi{font-size:30px;animation:nx46wob 2.6s ease-in-out infinite}
.nx46-entry b{display:block;font-size:15px}.nx46-entry small{color:#fde68acc;font-size:12px}
.nx46-entry .go{background:#facc15;color:#111;font-weight:900;border-radius:10px;padding:7px 11px;font-size:13px}
.nx46-entry .go.wait{background:#ffffff22;color:#fff}
.nx46-entry::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,#ffffff22 50%,transparent 70%);transform:translateX(-100%);animation:nx46shine 3.5s ease-in-out infinite}
@keyframes nx46shine{60%,100%{transform:translateX(100%)}}
.pbx.nx46-box{z-index:128}
.nx46-box .sc{padding:14px 16px 90px}
.nx46-hero{text-align:center;margin:4px 0 14px}.nx46-hero h2{margin:0 0 4px;font-family:"Space Grotesk",sans-serif;font-size:22px}.nx46-hero p{margin:0;color:var(--dim,#aaa);font-size:13px}
.nx46-free{display:inline-block;margin-top:8px;background:#22c55e22;color:#86efac;border:1px solid #22c55e55;border-radius:20px;padding:3px 10px;font-size:12px;font-weight:800}
.nx46-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:8px 0 18px}
.nx46-gift{position:relative;aspect-ratio:1/1;border:0;background:none;padding:0;cursor:pointer;animation:nx46wob 3s ease-in-out infinite;transform-origin:50% 90%}
.nx46-gift:nth-child(2){animation-delay:-.5s}.nx46-gift:nth-child(3){animation-delay:-1s}.nx46-gift:nth-child(4){animation-delay:-1.5s}.nx46-gift:nth-child(5){animation-delay:-2s}.nx46-gift:nth-child(6){animation-delay:-2.5s}
@keyframes nx46wob{0%,70%,100%{transform:rotate(0)}76%{transform:rotate(-6deg)}82%{transform:rotate(5deg)}88%{transform:rotate(-3deg)}94%{transform:rotate(1deg)}}
.nx46-gift .bx{position:absolute;left:12%;right:12%;bottom:8%;height:56%;border-radius:8px;background:linear-gradient(160deg,var(--g1),var(--g2));box-shadow:inset 0 -6px 0 #0002,0 8px 18px #0006}
.nx46-gift .bx::before{content:"";position:absolute;left:50%;top:0;bottom:0;width:16%;transform:translateX(-50%);background:linear-gradient(#fde68a,#f59e0b)}
.nx46-gift .ld{position:absolute;left:6%;right:6%;bottom:58%;height:18%;border-radius:7px;background:linear-gradient(160deg,var(--g1),var(--g2));filter:brightness(1.15);box-shadow:0 3px 6px #0005;transition:transform .5s cubic-bezier(.3,1.6,.5,1),opacity .5s}
.nx46-gift .ld::before{content:"";position:absolute;left:50%;top:0;bottom:0;width:17%;transform:translateX(-50%);background:linear-gradient(#fde68a,#f59e0b)}
.nx46-gift .ld::after{content:"";position:absolute;left:50%;bottom:92%;width:44%;height:70%;transform:translateX(-50%);border:4px solid #fbbf24;border-bottom:0;border-radius:50% 50% 0 0}
.nx46-gift .q{position:absolute;left:0;right:0;bottom:22%;text-align:center;font-weight:900;font-size:20px;color:#fff;text-shadow:0 2px 4px #0008}
.nx46-grid.done .nx46-gift{animation:none;opacity:.25;transform:scale(.92);transition:opacity .4s,transform .4s;cursor:default}
.nx46-grid.done .nx46-gift.pick{opacity:1;transform:scale(1.08)}
.nx46-gift.shake{animation:nx46shake .7s ease-in-out}
@keyframes nx46shake{0%,100%{transform:rotate(0)}15%{transform:rotate(-10deg)}30%{transform:rotate(9deg)}45%{transform:rotate(-8deg)}60%{transform:rotate(6deg)}75%{transform:rotate(-3deg)}}
.nx46-gift.open .ld{transform:translateY(-70%) rotate(-24deg);opacity:0}
.nx46-gift .rays{position:absolute;inset:-30%;border-radius:50%;background:repeating-conic-gradient(#fde68a55 0 10deg,transparent 10deg 30deg);opacity:0;pointer-events:none}
.nx46-gift.open .rays{animation:nx46rays 1.6s ease-out forwards}
@keyframes nx46rays{0%{opacity:0;transform:scale(.4) rotate(0)}30%{opacity:1}100%{opacity:0;transform:scale(1.2) rotate(60deg)}}
.nx46-grid.locked .nx46-gift{filter:grayscale(.7) brightness(.7);animation:none;cursor:default}
.nx46-res{margin:0 0 16px;padding:16px;border-radius:18px;background:linear-gradient(135deg,#312e81,#831843);text-align:center;animation:nx46pop .45s cubic-bezier(.3,1.5,.5,1)}
.nx46-res .big{font-size:30px;font-weight:900;color:#fde68a;font-family:"Space Grotesk",sans-serif;display:flex;align-items:center;justify-content:center;gap:8px}
.nx46-res .av-w{display:flex;justify-content:center;margin:6px 0 10px}
.nx46-res p{margin:4px 0 10px;color:#ffffffcc;font-size:13px}
.nx46-wait{text-align:center;margin:0 0 16px;padding:12px;border-radius:14px;background:#ffffff0d}
.nx46-wait b{font-size:22px;font-family:"Space Grotesk",sans-serif;display:block}
.nx46-tbl{border-radius:14px;background:#ffffff0a;padding:6px 12px;margin:0 0 12px}
.nx46-tbl div{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #ffffff10;font-size:14px}.nx46-tbl div:last-child{border:0}
.nx46-tbl span:last-child{font-weight:800;color:#fde68a}
.nx46-pool{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:8px 0 12px}
.nx46-pool div{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 4px;border-radius:12px;background:#ffffff08;font-size:11px;text-align:center}
.nx46-pool .ow{color:#86efac;font-weight:800}
.nx46-h{font-weight:800;margin:14px 0 6px;font-size:14px}
.nx46-note{color:var(--dim,#999);font-size:12px;line-height:1.45}
.nx46-sparks{position:fixed;inset:0;pointer-events:none;z-index:160}
.nx46-sparks i{position:absolute;width:8px;height:8px;border-radius:2px;animation:nx46spark 1.3s ease-out forwards}
@keyframes nx46spark{0%{transform:translate(0,0) rotate(0);opacity:1}100%{transform:translate(var(--dx),var(--dy)) rotate(540deg);opacity:0}}
/* ===== 📣 house ads ===== */
.nx46-ha{position:relative;display:flex;align-items:center;gap:11px;margin:8px 12px 6px;padding:11px 34px 11px 12px;border-radius:14px;background:linear-gradient(120deg,var(--h1),var(--h2));color:#fff;overflow:hidden;min-height:58px}
.nx46-ha::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#0007,#0003)}
.nx46-ha>*{position:relative}
.nx46-ha .e{font-size:26px;flex:none}
.nx46-ha .t{flex:1;min-width:0}.nx46-ha .t b{display:block;font-size:14px}.nx46-ha .t small{display:block;font-size:12px;color:#ffffffd9;line-height:1.3}
.nx46-ha .c{flex:none;border:0;border-radius:9px;background:#fff;color:#111;font-weight:800;font-size:12px;padding:7px 10px;cursor:pointer}
.nx46-ha .x{position:absolute;top:4px;right:4px;width:26px;height:26px;border:0;border-radius:13px;background:#0005;color:#fff;font-size:13px;cursor:pointer}
.nx46-ha .sp{position:absolute;left:12px;top:5px;font-size:9px;font-weight:800;letter-spacing:.5px;color:#ffffffaa}
.nx46-ha.fade>*:not(.x){animation:nx46fade .45s ease}
@keyframes nx46fade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
.pbad .nx46-adc{width:min(320px,86vw);border-radius:20px;padding:22px 18px;background:linear-gradient(140deg,var(--h1),var(--h2));box-shadow:0 20px 50px #0008}
.pbad .nx46-adc .e{font-size:54px}.pbad .nx46-adc h2{margin:8px 0 6px}.pbad .nx46-adc p{color:#ffffffdd}
.pbad .nx46-adc button{margin-top:12px;border:0;border-radius:12px;background:#fff;color:#111;font-weight:900;padding:10px 16px;font-size:14px}
.nx46-hae .ad{border:1px solid #ffffff1a;border-radius:12px;padding:10px;margin:8px 0;display:grid;gap:6px}
.nx46-hae .ad .r{display:flex;gap:6px}.nx46-hae .ad .r .in{flex:1}
.nx46-tag{position:absolute;top:6px;left:6px;z-index:2;background:#facc15;color:#111;font-size:9px;font-weight:900;padding:2px 6px;border-radius:6px}
@media (prefers-reduced-motion:reduce){.av[data-pbr],.av[data-pbr]::before,.av[data-pbr]::after,.nx46-f,.nx46-typing>img,.nx46-tb b,.nx46-row .av .dot.online,.nx46-entry .gi,.nx46-entry::after,.nx46-gift,.nx46-gift .rays,.nx46-res,.nx46-sparks i,.nx46-ha.fade>*{animation:none!important}.nx46-gift .ld{transition:none}}
`;
  document.head.appendChild(css);
  const RED = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coin = () => (typeof pbCoin === 'function' ? pbCoin() : '🪙');
  const E_ = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  const fmtLeft = ms => { ms = Math.max(0, ms); const h = Math.floor(ms / 3600e3), m = Math.floor(ms % 3600e3 / 60e3), s = Math.floor(ms % 60e3 / 1000); return h ? `${h}h ${String(m).padStart(2, '0')}m` : `${m}m ${String(s).padStart(2, '0')}s`; };

  /* ---------- 🎁 Daily Lucky Box ---------- */
  NX46.loadBox = async function () { try { NX46.box = await api('/v46/box'); NX46.box.at = Date.now(); } catch (e) {} return NX46.box; };
  const boxReady = () => { const b = NX46.box; if (!b) return false; return b.ready || (b.next_at && Date.now() - b.at + b.now >= b.next_at); };
  const boxLeft = () => { const b = NX46.box; return b ? b.next_at - (b.now + (Date.now() - b.at)) : 0; };
  function entryHtml() {
    const r = boxReady(); const b = NX46.box;
    return `<button type="button" class="nx46-entry" data-nx46box="1"><span class="gi">🎁</span><span style="flex:1"><b>Daily Lucky Box</b><small>${!b ? 'Free every day · pick 1 of 6' : r ? 'Free today! Pick 1 of 6 boxes' : 'Next free box in ' + fmtLeft(boxLeft())}</small></span><span class="go ${r || !b ? '' : 'wait'}">${!b || r ? 'FREE' : '⏳'}</span></button>`;
  }
  NX46.entryHtml = entryHtml;
  let boxScr = null, boxT = 0;
  NX46.openBox = async function () {
    if (boxScr && boxScr.isConnected) boxScr.remove();
    boxScr = typeof pbScreen === 'function' ? pbScreen('🎁 Daily Lucky Box') : null; if (!boxScr) return;
    boxScr.classList.add('nx46-box'); const me = boxScr; me.nxBack = () => { me.remove(); clearInterval(boxT); if (boxScr === me) boxScr = null; };
    me.querySelector('.pb-back').onclick = me.nxBack;
    me.querySelector('.sc').innerHTML = '<div class="pb-note">Loading…</div>';
    await NX46.loadBox(); drawBox();
  };
  function giftHtml(i) { const C = [['#8b5cf6', '#6d28d9'], ['#ec4899', '#be185d'], ['#06b6d4', '#0e7490'], ['#22c55e', '#15803d'], ['#f97316', '#c2410c'], ['#3b82f6', '#1d4ed8']][i]; return `<button type="button" class="nx46-gift" data-g="${i}" style="--g1:${C[0]};--g2:${C[1]}" aria-label="Box ${i + 1}"><span class="rays"></span><span class="bx"></span><span class="ld"></span><span class="q">?</span></button>`; }
  function infoHtml(b) {
    return `<div class="nx46-h">What can be inside (chances)</div><div class="nx46-tbl">${b.table.map(t => `<div><span>${t.emoji} ${E_(t.label)}</span><span>${t.chance}%</span></div>`).join('')}</div>
      <div class="nx46-h">Animations you can win <small style="color:var(--dim)">(${b.pool_left} left for you)</small></div>
      <div class="nx46-pool">${b.pool.map(p => `<div>${typeof nxpsAv === 'function' ? nxpsAv(S.me, 40, { ring: p.id }) : p.emoji}<span>${p.emoji} ${E_(p.name)}</span>${p.owned ? '<span class="ow">✓ Owned</span>' : ''}</div>`).join('')}</div>
      <p class="nx46-note">${E_(b.fallback)}<br>🎁 The Lucky Box is always <b>free</b>: one box every 24 hours. It never costs Parabits and you can't pay to open more. Every box has the same chances.</p>`;
  }
  function drawBox(result) {
    if (!boxScr || !boxScr.isConnected) return; const sc = boxScr.querySelector('.sc'); const b = NX46.box;
    if (!b) { sc.innerHTML = '<div class="pb-note">Could not load the Lucky Box. Try again.</div>'; return; }
    const ready = boxReady() && !result;
    let top = '';
    if (result) {
      const r = result.reward;
      top = r.kind === 'item'
        ? `<div class="nx46-res"><div style="font-size:13px;color:#fde68a;font-weight:800">YOU WON A PFP ANIMATION</div><div class="av-w">${nxpsAv(S.me, 84, { ring: r.item.id })}</div><div class="big" style="font-size:22px">${E_(r.item.emoji + ' ' + r.item.name)}</div><p>It's yours to keep. Worth ${r.item.price} Parabits in the Shop.</p><button class="pb-btn" data-nx46eq="${E_(r.item.id)}">✨ Equip now</button></div>`
        : `<div class="nx46-res"><div style="font-size:13px;color:#fde68a;font-weight:800">YOU WON</div><div class="big">+${r.amt} ${coin()}</div><p>Parabits added. Balance: ${result.bal}</p></div>`;
      top += `<div class="nx46-wait"><small>Next free box in</small><b data-nx46left>${fmtLeft(boxLeft())}</b></div>`;
    } else if (!ready) {
      top = `<div class="nx46-wait"><small>You opened today's box. Next free box in</small><b data-nx46left>${fmtLeft(boxLeft())}</b>${b.last ? `<small style="color:var(--dim)">Last time: ${b.last.kind === 'item' ? '✨ ' + E_((b.pool.find(p => p.id === b.last.val) || {}).name || 'an animation') : '+' + E_(b.last.val) + ' Parabits'}</small>` : ''}</div>`;
    }
    sc.innerHTML = `<div class="nx46-hero"><h2>${ready ? 'Pick a box!' : result ? '🎉 Nice!' : 'Come back tomorrow'}</h2><p>${ready ? 'Tap one of the 6 boxes. What\u2019s inside is a surprise.' : 'One free box every 24 hours.'}</p><span class="nx46-free">FREE · once a day</span></div>
      ${result ? top : ''}<div class="nx46-grid ${result ? 'done' : ready ? '' : 'locked'}">${[0, 1, 2, 3, 4, 5].map(giftHtml).join('')}</div>${result ? '' : top}${infoHtml(b)}`;
    if (result) { const g = sc.querySelector(`[data-g="${result.pick}"]`); if (g) g.classList.add('pick', 'open'); }
    if (ready) sc.querySelectorAll('[data-g]').forEach(g => g.onclick = () => openGift(+g.dataset.g, g));
    const eq = sc.querySelector('[data-nx46eq]'); if (eq) eq.onclick = async () => { eq.disabled = true; try { await api('/pb/equip', { body: { slot: 'ring', item: eq.dataset.nx46eq } }); await pbLoad(); if (S.me) { PB.cos[S.me.id] = { ...(PB.me.equip || {}), t: Date.now() }; pbDecorate(); } eq.textContent = '✓ Equipped'; toast('✨ Equipped! Everyone sees it now.'); } catch (x) { toast(x.message); eq.disabled = false; } };
    clearInterval(boxT); if (!ready) boxT = setInterval(() => { const el = boxScr && boxScr.querySelector('[data-nx46left]'); if (!el) return clearInterval(boxT); const l = boxLeft(); el.textContent = fmtLeft(l); if (l <= 0) { clearInterval(boxT); NX46.loadBox().then(() => drawBox()); } }, 1000);
  }
  let opening = false;
  async function openGift(i, g) {
    if (opening) return; opening = true;
    const grid = g.parentElement; grid.querySelectorAll('[data-g]').forEach(x => x.onclick = null);
    g.style.animation = 'none'; void g.offsetWidth; g.style.animation = ''; g.classList.add('shake');
    let r; const wait = new Promise(z => setTimeout(z, RED() ? 0 : 750));
    try { r = await api('/v46/box/open', { body: { pick: i } }); } catch (x) { await wait; opening = false; toast(x.message); await NX46.loadBox(); drawBox(); return; }
    await wait; g.classList.remove('shake'); g.classList.add('open');
    if (!RED()) sparks(g);
    await new Promise(z => setTimeout(z, RED() ? 0 : 500));
    NX46.box = r.state; NX46.box.at = Date.now(); opening = false;
    if (r.reward.kind === 'pb') { try { pbGain(r.reward.amt); } catch (e) {} }
    try { await pbLoad(); } catch (e) {}
    drawBox(r); refreshEntries();
  }
  function sparks(el) {
    const rc = el.getBoundingClientRect(); const w = document.createElement('div'); w.className = 'nx46-sparks'; const cs = ['#facc15', '#f472b6', '#22d3ee', '#a3e635', '#c084fc', '#fb923c'];
    let h = ''; for (let k = 0; k < 26; k++) { const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 110; h += `<i style="left:${rc.left + rc.width / 2}px;top:${rc.top + rc.height / 2}px;background:${cs[k % 6]};--dx:${(Math.cos(a) * d).toFixed(0)}px;--dy:${(Math.sin(a) * d - 40).toFixed(0)}px"></i>`; }
    w.innerHTML = h; document.body.appendChild(w); setTimeout(() => w.remove(), 1500);
  }
  function refreshEntries() { document.querySelectorAll('.nx46-entry').forEach(e => { const n = document.createElement('div'); n.innerHTML = entryHtml(); const b = n.firstElementChild; b.onclick = NX46.openBox; e.replaceWith(b); }); }
  // entry points: Quests screen (under the balance) and the top of the Shop
  function injectEntries() {
    const q = [...document.querySelectorAll('.pbx:not(.nx46-box):not(.nxps-shop) .sc')].find(sc => sc.querySelector('.pb-hero')); if (q && !q.querySelector('.nx46-entry')) { const hero = q.querySelector('.pb-hero'); hero.insertAdjacentHTML('afterend', entryHtml()); q.querySelector('.nx46-entry').onclick = NX46.openBox; if (!NX46.box) NX46.loadBox().then(refreshEntries); }
    const bd = document.querySelector('.nxps-shop .nxbd'); if (bd && bd.firstElementChild && !bd.querySelector('.nx46-entry') && !/Loading/.test(bd.textContent.slice(0, 40))) { bd.insertAdjacentHTML('afterbegin', entryHtml()); bd.querySelector('.nx46-entry').onclick = NX46.openBox; if (!NX46.box) NX46.loadBox().then(refreshEntries); }
    // "NEW" tags on the 9 new animations in the Shop
    document.querySelectorAll('.nxps-it[data-open^="ring_"]').forEach(c => { if (c.querySelector('.nx46-tag')) return; const it = typeof nxpsItem === 'function' && nxpsItem(c.dataset.open); if (it && it.nw46) c.insertAdjacentHTML('afterbegin', '<span class="nx46-tag">NEW</span>'); });
  }
  setInterval(() => { try { if (document.querySelector('.nx46-entry .go.wait')) refreshEntries(); } catch (e) {} }, 30000);
  const prevBack = window.nexusBack; window.nexusBack = function () { if (boxScr && boxScr.isConnected) { boxScr.nxBack(); return true; } return prevBack ? prevBack.apply(this, arguments) : false; };

  /* ---------- 📣 house ads (Owner-controlled promos for Paradox's own things; no ad network, no tracking) ---------- */
  NX46.loadHa = async function () { try { NX46.ha = await api('/v46/ha'); NX46.ha.at = Date.now(); } catch (e) {} return NX46.ha; };
  let haIdx = Math.floor(Math.random() * 4), haT = 0;
  const haHidden = () => { try { return Date.now() - (+localStorage.getItem('nx46_ha_hide') || 0) < 12 * 3600e3; } catch (e) { return false; } };
  function haGo(a) {
    if (!a) return;
    if (a.action === 'box') return NX46.openBox(); if (a.action === 'shop') return typeof pbOpenStore === 'function' && pbOpenStore('ring'); if (a.action === 'quests') return typeof pbOpenQuests === 'function' && pbOpenQuests();
    if (a.url && /^https:\/\//.test(a.url)) window.open(a.url, '_blank', 'noopener');
  }
  NX46.haGo = haGo;
  function haCardHtml(a) { return `<span class="sp">SPONSORED BY NEXUS</span><span class="e">${E_(a.emoji)}</span><span class="t"><b>${E_(a.title)}</b><small>${E_(a.text)}</small></span><button type="button" class="c">${E_(a.cta)}</button><button type="button" class="x" aria-label="Hide">✕</button>`; }
  function paintHa(card) {
    const h = NX46.ha; const list = (h && h.on && h.items) || []; if (!list.length) { card.remove(); return; }
    const a = list[haIdx % list.length]; card.style.setProperty('--h1', a.c1 || '#6366f1'); card.style.setProperty('--h2', a.c2 || '#ec4899');
    card.innerHTML = haCardHtml(a); card.classList.remove('fade'); void card.offsetWidth; card.classList.add('fade');
    card.querySelector('.c').onclick = e => { e.stopPropagation(); haGo(a); };
    card.querySelector('.x').onclick = e => { e.stopPropagation(); try { localStorage.setItem('nx46_ha_hide', String(Date.now())); } catch (x) {} card.remove(); };
  }
  function injectHa() {
    if (typeof S === 'undefined' || !S.me || S.tab !== 'chat' || S.rail !== 'home') return;
    const p = document.getElementById('panel'); const sc = p && p.querySelector('.scroll'); if (!sc || sc.querySelector('.nx46-ha')) return;
    if (haHidden()) return;
    if (!NX46.ha || Date.now() - NX46.ha.at > 10 * 60e3) { if (!NX46.haL) { NX46.haL = 1; NX46.loadHa().then(() => { NX46.haL = 0; injectHa(); }); } if (!NX46.ha) return; }
    if (!NX46.ha.on || !(NX46.ha.items || []).length) return;
    const card = document.createElement('div'); card.className = 'nx46-ha'; card.setAttribute('role', 'complementary'); card.setAttribute('aria-label', 'Nexus promo');
    const notes = sc.querySelector('.notes'); if (notes) notes.after(card); else sc.prepend(card);
    paintHa(card);
  }
  clearInterval(haT); haT = setInterval(() => { try { if (document.hidden) return; const c = document.querySelector('#panel .nx46-ha'); if (!c) return; haIdx++; paintHa(c); } catch (e) {} }, 9000);
  // the rewarded-ad placeholder now shows a house ad (no ad network yet); reward text comes from the server (25)
  if (typeof PBAD === 'object' && PBAD) {
    PBAD.show = function (secs) {
      return new Promise(resolve => {
        const reward = (PB.me && PB.me.ad && PB.me.ad.reward) || 25;
        const list = ((NX46.ha && NX46.ha.on && NX46.ha.items) || []).filter(a => a.url); const a = list.length ? list[Math.floor(Math.random() * list.length)] : null;
        const el = document.createElement('div'); el.className = 'pbad';
        el.innerHTML = `<span class="tag">AD</span><button class="x" disabled>${secs}s</button>${a ? `<div class="nx46-adc" style="--h1:${E_(a.c1)};--h2:${E_(a.c2)}"><div class="e">${E_(a.emoji)}</div><h2>${E_(a.title)}</h2><p>${E_(a.text)}</p><button type="button" data-nx46ad>${E_(a.cta)}</button></div>` : '<h2>Nexus</h2><p>Thanks for watching!</p>'}
          <div class="ring" style="width:90px;height:90px;font-size:32px"><span>${secs}</span></div><div class="rw">+${reward} ${coin()} Parabits</div>`;
        document.body.appendChild(el);
        const cb = el.querySelector('[data-nx46ad]'); if (cb) cb.onclick = () => haGo(a);
        const t0 = Date.now(); let done = false; const ring = el.querySelector('.ring'), x = el.querySelector('.x');
        const iv = setInterval(() => { const e2 = (Date.now() - t0) / 1000; const left = Math.max(0, Math.ceil(secs - e2)); ring.style.setProperty('--p', Math.min(100, e2 / secs * 100)); ring.querySelector('span').textContent = left || '✓'; x.textContent = left ? left + 's' : '✕ Claim'; if (!left && !done) { done = true; x.disabled = false; clearInterval(iv); } }, 100);
        x.onclick = () => { if (!done) return; el.remove(); resolve(true); };
      });
    };
    if (!NX46.ha) setTimeout(() => { try { if (typeof S !== 'undefined' && S.me) NX46.loadHa(); } catch (e) {} }, 3000);
  }
  // Owner: Elders Panel → 👑 Owner → 📣 House ads (turn on/off, edit, reset)
  function haEditorHtml(h) {
    const ad = (a, i) => `<div class="ad" data-i="${i}"><div class="r"><input class="in" data-f="emoji" maxlength="8" style="max-width:56px" value="${E_(a.emoji)}"><input class="in" data-f="title" maxlength="40" placeholder="Title" value="${E_(a.title)}"></div>
      <input class="in" data-f="text" maxlength="90" placeholder="Short text" value="${E_(a.text)}">
      <div class="r"><input class="in" data-f="link" placeholder="https://… or box / shop / quests" value="${E_(a.action || a.url || '')}"><input class="in" data-f="cta" maxlength="20" style="max-width:110px" placeholder="Button" value="${E_(a.cta)}"></div>
      <div class="r"><input type="color" data-f="c1" value="${E_(a.c1 || '#6366f1')}"><input type="color" data-f="c2" value="${E_(a.c2 || '#ec4899')}"><span style="flex:1"></span><button class="btn sm sec" data-rm="${i}">Remove</button></div></div>`;
    return `<h4>📣 House ads</h4><p class="sub">Free promos for your own things (your Instagram, Nova, the Lucky Box…). They show at the top of the chat list (people can hide them) and in the "watch an ad" screen. Never inside chats or calls. Links must start with https://.</p>
      <label style="display:flex;align-items:center;gap:8px;margin:6px 0"><input type="checkbox" id="nx46haon" ${h.on ? 'checked' : ''}> Show house ads</label>
      <div id="nx46hal">${(h.items || []).map(ad).join('')}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm sec" id="nx46haadd">+ Add</button><button class="btn sm" id="nx46hasave">Save</button><button class="btn sm sec" id="nx46hareset">Reset to default</button></div><div class="err" id="nx46haerr"></div>`;
  }
  async function injectHaEditor() {
    const gs = document.getElementById('gsave'); if (!gs || !S.me || S.me.role !== 'owner') return; const card = gs.closest('.pcard'); if (!card || card.parentElement.querySelector('.nx46-hae')) return;
    const box = document.createElement('div'); box.className = 'pcard nx46-hae'; box.innerHTML = '<h4>📣 House ads</h4><p class="sub">Loading…</p>'; card.after(box);
    const h = await NX46.loadHa(); if (!h) return; let items = JSON.parse(JSON.stringify(h.items || []));
    const read = () => { box.querySelectorAll('.ad').forEach(d => { const i = +d.dataset.i; const g = f => d.querySelector(`[data-f=${f}]`).value.trim(); const l = g('link'); const o = { id: items[i] && items[i].id || 'ad' + i, emoji: g('emoji'), title: g('title'), text: g('text'), cta: g('cta'), c1: g('c1'), c2: g('c2') }; if (['box', 'shop', 'quests'].includes(l)) o.action = l; else o.url = l; items[i] = o; }); };
    const paint = () => {
      box.innerHTML = haEditorHtml({ on: box.dataset.on ? box.dataset.on === '1' : h.on, items });
      box.querySelector('#nx46haon').onchange = e => { box.dataset.on = e.target.checked ? '1' : '0'; };
      box.querySelector('#nx46haadd').onclick = () => { read(); if (items.length >= 6) return toast('Max 6 ads'); items.push({ emoji: '📣', title: '', text: '', cta: 'Open', url: 'https://', c1: '#6366f1', c2: '#ec4899' }); paint(); };
      box.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { read(); items.splice(+b.dataset.rm, 1); paint(); });
      box.querySelector('#nx46hasave').onclick = async () => { read(); try { const r = await api('/v46/ha', { body: { on: box.querySelector('#nx46haon').checked, items } }); NX46.ha = { ...r, at: Date.now() }; items = r.items; toast('House ads saved ✓'); paint(); } catch (x) { box.querySelector('#nx46haerr').textContent = x.message; } };
      box.querySelector('#nx46hareset').onclick = async () => { try { const r = await api('/v46/ha', { body: { reset: true, on: true } }); NX46.ha = { ...r, at: Date.now() }; items = r.items; box.dataset.on = '1'; toast('Back to the default ads'); paint(); } catch (x) { box.querySelector('#nx46haerr').textContent = x.message; } };
    };
    paint();
  }

  /* ---------- animated friend faces in the chat list (rows + notes bar) and the open DM header ---------- */
  let io = null;
  try { io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('nx46-off', !e.isIntersecting)), { rootMargin: '40px' }); } catch (e) {}
  function faceify(a) {
    if (a.dataset.nx46f) return; a.dataset.nx46f = '1';
    if (io) io.observe(a);
    if (a.querySelector(':scope > img')) return;
    const tn = [...a.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()); if (!tn) return;
    const s = document.createElement('span'); s.className = 'nx46-f'; s.textContent = tn.textContent; s.style.animationDelay = (-Math.random() * 6).toFixed(2) + 's'; s.style.animationDuration = (5 + Math.random() * 2.5).toFixed(2) + 's'; a.replaceChild(s, tn);
  }
  function setTyping(a, on) {
    a.classList.toggle('nx46-typing', on); let tb = a.querySelector(':scope > .nx46-tb');
    if (on && !tb) { tb = document.createElement('i'); tb.className = 'nx46-tb'; tb.innerHTML = '<b></b><b></b><b></b>'; a.appendChild(tb); } else if (!on && tb) tb.remove();
  }
  const isTyping = cid => { const t = NX46.typing[cid]; return !!(t && Date.now() - t.at < 4500); };
  function decorateChat() {
    if (typeof S === 'undefined' || !S.me) return;
    const p = document.getElementById('panel');
    if (p && S.rail === 'home') {
      p.querySelectorAll('[data-conv]').forEach(row => {
        row.classList.add('nx46-row'); const a = row.querySelector('.av'); if (!a) return; faceify(a);
        const cid = +row.dataset.conv; const on = isTyping(cid); setTyping(a, on);
        const sub = row.querySelector('.t .s'); if (sub) { if (on && !sub.dataset.nx46o) { sub.dataset.nx46o = sub.textContent; sub.textContent = 'typing…'; sub.classList.add('nx46-typtxt'); } else if (!on && sub.dataset.nx46o != null) { sub.textContent = sub.dataset.nx46o; delete sub.dataset.nx46o; sub.classList.remove('nx46-typtxt'); } }
      });
      p.querySelectorAll('.notes .note-it').forEach(it => { it.classList.add('nx46-row'); const a = it.querySelector('.av'); if (!a) return; faceify(a); const uid = +it.dataset.note; const cid = Object.keys(NX46.typing).find(k => NX46.typing[k].uid === uid && isTyping(k)); setTyping(a, !!cid); });
      const ub = p.querySelector('.userbar .av'); if (ub) faceify(ub);
    }
    // open DM: header avatar talks while the friend types
    const sh = document.querySelector('.shead'); if (sh && S.chat && S.chat.conv && S.chat.conv.type === 'dm') { const a = sh.querySelector('.av'); if (a) { faceify(a); setTyping(a, isTyping(S.chat.id)); } }
  }
  NX46.decorateChat = decorateChat;
  if (typeof onEvent === 'function') {
    const o = onEvent; const nw = function (ev, d) {
      try {
        if (ev === 'typing' && d && d.conv_id && d.user_id !== (S.me && S.me.id)) { NX46.typing[d.conv_id] = { uid: d.user_id, at: Date.now() }; decorateChat(); setTimeout(decorateChat, 4700); }
        else if ((ev === 'msg' || ev === 'message') && d) { const cid = d.conv_id || (d.m && d.m.conv_id) || (d.msg && d.msg.conv_id); if (cid && NX46.typing[cid]) { delete NX46.typing[cid]; setTimeout(decorateChat, 50); } }
      } catch (e) {}
      return o.apply(this, arguments);
    };
    try { onEvent = nw; } catch (e) {} window.onEvent = nw;
  }

  /* ---------- one observer for everything above ---------- */
  let raf = 0; const run = () => { raf = 0; try { decorateChat(); injectEntries(); injectHa(); injectHaEditor(); } catch (e) {} };
  new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(run); }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  setInterval(run, 2000);
})();
