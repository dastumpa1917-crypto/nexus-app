
'use strict';
/* ================= Nexus 2.8: PARABITS — coins, Quests (rewarded-ad slot), Store, cosmetics (globals pb*) ================= */
(function () {
  const s = document.createElement('style');
  s.textContent = `
.pbcoin{display:inline-flex;align-items:center;justify-content:center;width:1.25em;height:1.25em;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff6c8 0,#FACC15 35%,#F59E0B 70%,#b45309 100%);color:#7c2d12;font-weight:900;font-size:.8em;box-shadow:0 0 10px #facc1588,inset 0 -2px 0 #0002;flex:none;font-family:"Space Grotesk",sans-serif}
.pbchip{display:inline-flex;align-items:center;gap:6px;border:1px solid #facc1555;background:linear-gradient(135deg,#facc1522,#f59e0b14);color:#fde68a;font-weight:800;font-size:14px;padding:6px 11px 6px 7px;border-radius:999px;flex:none;font-family:"Space Grotesk",sans-serif}
.pbchip.bump{animation:pbbump .6s}
@keyframes pbbump{30%{transform:scale(1.25)}60%{transform:scale(.95)}}
.pbx{position:fixed;inset:0;z-index:125;background:radial-gradient(120% 60% at 50% 0%,#2a1650 0%,#0B0B10 60%);color:#fff;display:flex;flex-direction:column;animation:pbin .22s ease}
@keyframes pbin{from{opacity:0;transform:translateY(16px)}}
.pbx .ph{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 14px) 14px 10px}
.pbx .ph b{flex:1;font-size:21px;font-family:"Space Grotesk",sans-serif}
.pbx .pb-back{width:40px;height:40px;border-radius:50%;border:1px solid #ffffff22;background:#ffffff10;color:#fff;font-size:18px}
.pbx .sc{flex:1;overflow:auto;padding:4px 14px calc(env(safe-area-inset-bottom,0px) + 30px)}
.pb-hero{display:flex;align-items:center;gap:14px;padding:18px;border-radius:24px;background:linear-gradient(135deg,#7C3AED,#DB2777 60%,#F59E0B);box-shadow:0 14px 40px #db277744;margin-bottom:14px}
.pb-hero .pbcoin{font-size:38px}.pb-hero small{display:block;opacity:.85;font-weight:700}.pb-hero b{font-size:32px;font-family:"Space Grotesk",sans-serif}
.pb-card{display:flex;align-items:center;gap:12px;padding:14px;border-radius:20px;background:#ffffff0c;border:1px solid #ffffff14;margin-bottom:10px}
.pb-card .ic{width:48px;height:48px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:24px;background:linear-gradient(135deg,#8B5CF6,#EC4899);flex:none}
.pb-card .tx{flex:1;min-width:0}.pb-card .tx b{display:block}.pb-card .tx small{color:#ffffffaa;font-weight:600}
.pb-btn{border:0;border-radius:14px;padding:10px 14px;font-weight:800;color:#1a1033;background:linear-gradient(135deg,#FDE68A,#FACC15);flex:none;font-size:14px}
.pb-btn[disabled]{background:#ffffff1a;color:#ffffff77}
.pb-btn.sec{background:#ffffff14;color:#fff;border:1px solid #ffffff22}
.pb-btn.on{background:linear-gradient(135deg,#22C55E,#16A34A);color:#fff}
.pb-bar{height:6px;border-radius:9px;background:#ffffff14;margin-top:6px;overflow:hidden}.pb-bar i{display:block;height:100%;background:linear-gradient(90deg,#22D3EE,#8B5CF6)}
.pb-h{font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#ffffff88;margin:18px 2px 8px}
.pb-note{font-size:12px;color:#ffffff77;text-align:center;margin:14px 6px}
.pb-tabs{display:flex;gap:6px;overflow-x:auto;padding:2px 0 10px;scrollbar-width:none}.pb-tabs::-webkit-scrollbar{display:none}
.pb-tabs button{flex:none;border:1px solid #ffffff1f;background:#ffffff0d;color:#fff;border-radius:999px;padding:9px 14px;font-weight:800;font-size:13px}
.pb-tabs button.on{background:linear-gradient(135deg,#8B5CF6,#EC4899);border-color:transparent}
.pb-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.pb-item{border-radius:20px;background:#ffffff0c;border:1px solid #ffffff14;padding:12px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}
.pb-item.eq{border-color:#22C55E;box-shadow:0 0 0 1px #22C55E inset}
.pb-item .pv{height:96px;width:100%;display:flex;align-items:center;justify-content:center;border-radius:14px;background:#00000033;position:relative;overflow:hidden}
.pb-item b{font-size:14px}.pb-item .pr{display:flex;align-items:center;gap:5px;font-weight:800;color:#fde68a;font-size:13px}
.pb-item .pb-btn{width:100%}
.pb-item .pv .pbmini{width:100%;height:100%;border-radius:12px;position:relative}
.pb-item .pv .pbbub{display:inline-block;padding:9px 14px;border-radius:20px;border-top-right-radius:8px;background:linear-gradient(135deg,#7C3AED,#DB2777);color:#fff;font-weight:600;font-size:14px;position:relative}
/* ad placeholder */
.pbad{position:fixed;inset:0;z-index:140;background:linear-gradient(160deg,#111827,#1e1b4b 50%,#3b0764);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:24px}
.pbad .tag{position:absolute;top:calc(env(safe-area-inset-top,0px) + 16px);left:16px;background:#FACC15;color:#111;font-weight:900;font-size:12px;padding:4px 9px;border-radius:7px}
.pbad .x{position:absolute;top:calc(env(safe-area-inset-top,0px) + 10px);right:14px;min-width:44px;height:44px;border-radius:22px;border:1px solid #ffffff33;background:#0006;color:#fff;font-weight:800;padding:0 12px}
.pbad .ring{width:150px;height:150px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:54px;font-weight:900;font-family:"Space Grotesk",sans-serif;background:conic-gradient(#FACC15 calc(var(--p,0)*1%),#ffffff1a 0);position:relative}
.pbad .ring::before{content:"";position:absolute;inset:10px;border-radius:50%;background:#1e1b4b}
.pbad .ring span{position:relative}
.pbad h2{margin:0;font-size:22px;font-family:"Space Grotesk",sans-serif}.pbad p{margin:0;color:#ffffffaa;max-width:300px}
.pbad .rw{display:flex;align-items:center;gap:8px;font-weight:900;font-size:20px;color:#fde68a}
.pbgain{position:fixed;left:50%;top:40%;z-index:150;transform:translate(-50%,-50%);font-size:44px;font-weight:900;color:#FDE68A;text-shadow:0 4px 30px #f59e0b;pointer-events:none;animation:pbgain 1.6s ease forwards;font-family:"Space Grotesk",sans-serif;display:flex;align-items:center;gap:10px}
@keyframes pbgain{0%{opacity:0;transform:translate(-50%,-20%) scale(.6)}20%{opacity:1;transform:translate(-50%,-50%) scale(1.15)}70%{opacity:1}100%{opacity:0;transform:translate(-50%,-120%) scale(1)}}
/* ---- cosmetics: PFP animations (ring) ---- */
.av[data-pbr]::after{display:none}
.av[data-pbr]::before{content:"";position:absolute;inset:-4px;border-radius:50%;padding:3px;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none;animation:pbspin 2.6s linear infinite}
@keyframes pbspin{to{transform:rotate(360deg)}}
.av[data-pbr=ring_neon]::before{background:#22D3EE;animation:none}
.av[data-pbr=ring_neon]{animation:pbneon 1.6s ease-in-out infinite}
@keyframes pbneon{50%{box-shadow:0 0 6px 2px #22D3EE,0 0 18px 4px #22D3EE88}}
.av[data-pbr=ring_rainbow]::before{background:conic-gradient(#ff004c,#ff9a00,#ffe600,#2bff00,#00d5ff,#7a00ff,#ff004c)}
.av[data-pbr=ring_fire]::before{background:conic-gradient(#ef4444,#f97316,#facc15,#f97316,#ef4444);animation-duration:1.4s}
.av[data-pbr=ring_fire]{animation:pbfire 1.2s ease-in-out infinite}
@keyframes pbfire{50%{box-shadow:0 0 12px 3px #f97316aa}}
.av[data-pbr=ring_galaxy]::before{background:conic-gradient(#8B5CF6,#1e1b4b,#EC4899,#22D3EE,#1e1b4b,#8B5CF6);animation-duration:5s}
.av[data-pbr=ring_galaxy]{box-shadow:0 0 14px #8b5cf688}
/* ---- PFP edit (frames / stickers) ---- */
.pbfx{position:absolute;pointer-events:none;font-style:normal;line-height:1;font-size:calc(var(--pbs,40px)*.42);z-index:2;animation:pbbob 2.4s ease-in-out infinite;filter:drop-shadow(0 2px 3px #0008)}
@keyframes pbbob{50%{transform:translateY(-8%) rotate(var(--pbrot,0deg))}}
.pbfx[data-k=frame_crown]{top:-34%;left:50%;margin-left:calc(var(--pbs,40px)*-.21);--pbrot:-6deg}
.pbfx[data-k=frame_halo]{top:-30%;left:50%;margin-left:calc(var(--pbs,40px)*-.21)}
.pbfx[data-k=frame_star]{top:-12%;right:-14%}
.pbfx[data-k=frame_heart]{bottom:-8%;left:-12%}
.pbfx[data-k=frame_fire]{bottom:-10%;left:-12%}
.pbfx[data-k=frame_cat]{top:-22%;left:-14%;--pbrot:-12deg}
/* ---- message animations (sent bubbles) ---- */
.msg[data-pbb=bub_glow] .txt{animation:pbglow 1.8s ease-in-out infinite}
@keyframes pbglow{50%{box-shadow:0 0 14px 3px #f0abfc99,0 0 30px #a855f766}}
.msg[data-pbb=bub_neon] .txt{border:1.5px solid #22D3EE!important;box-shadow:0 0 10px #22d3ee88,inset 0 0 8px #22d3ee44!important;animation:pbneonb 2s ease-in-out infinite}
@keyframes pbneonb{50%{border-color:#EC4899!important;box-shadow:0 0 14px #ec489999,inset 0 0 8px #ec489944}}
.msg[data-pbb=bub_rainbow] .txt{background:linear-gradient(90deg,#ff004c,#ff9a00,#e6c800,#20c400,#00b5e0,#7a00ff,#ff004c)!important;background-size:300% 100%!important;color:#fff!important;animation:pbflow 4s linear infinite;text-shadow:0 1px 2px #0006}
@keyframes pbflow{to{background-position:300% 0}}
.msg[data-pbb=bub_sparkle] .txt{position:relative}
.msg[data-pbb=bub_sparkle] .txt::after{content:"✨";position:absolute;top:-10px;right:-8px;font-size:15px;animation:pbspark 1.6s ease-in-out infinite;pointer-events:none}
.msg[data-pbb=bub_sparkle] .txt::before{content:"✦";position:absolute;bottom:-6px;left:-6px;font-size:11px;color:#fde68a;animation:pbspark 1.6s ease-in-out .8s infinite;pointer-events:none}
@keyframes pbspark{0%,100%{opacity:.2;transform:scale(.6) rotate(0)}50%{opacity:1;transform:scale(1.15) rotate(20deg)}}
.msg[data-pbb=bub_pop]:nth-last-child(-n+2) .txt{animation:pbpop .55s cubic-bezier(.3,1.6,.5,1) both}
.msg[data-pbb=bub_pop] .txt{box-shadow:0 0 0 2px #FACC1555}
@keyframes pbpop{0%{transform:scale(.3);opacity:0}100%{transform:scale(1);opacity:1}}
/* ---- profile animations (banner) ---- */
.prof-banner[data-pbp]{overflow:hidden}
.prof-banner[data-pbp]>.pbbg{position:absolute;inset:0;pointer-events:none;z-index:0}
.prof-banner[data-pbp]{overflow:visible}
.pbbg{border-radius:inherit;overflow:hidden}
.pbbg.prof_aurora{background:linear-gradient(120deg,#22D3EE88,#8B5CF688,#EC489988,#22C55E88,#22D3EE88);background-size:400% 400%;animation:pbaur 7s ease infinite}
@keyframes pbaur{50%{background-position:100% 50%}}
.pbbg.prof_wave{background:repeating-linear-gradient(115deg,#8B5CF600 0 18px,#22D3EE55 18px 22px,#8B5CF600 22px 40px);background-size:200% 100%;animation:pbflow 6s linear infinite}
.pbbg.prof_stars{background-image:radial-gradient(2px 2px at 20% 30%,#fff,transparent),radial-gradient(2px 2px at 70% 20%,#fff,transparent),radial-gradient(1.5px 1.5px at 40% 70%,#fff,transparent),radial-gradient(2px 2px at 85% 60%,#fde68a,transparent),radial-gradient(1.5px 1.5px at 10% 80%,#fff,transparent),radial-gradient(2px 2px at 55% 45%,#c4b5fd,transparent),linear-gradient(#1e1b4b99,#3b076499);animation:pbtw 2.2s ease-in-out infinite}
@keyframes pbtw{50%{filter:brightness(1.6)}}
.pbbg.prof_fire{background:linear-gradient(0deg,#ef4444cc,#f97316aa 35%,#facc1555 60%,transparent);background-size:100% 200%;animation:pbfirebg 1.6s ease-in-out infinite alternate}
@keyframes pbfirebg{to{background-position:0 100%;filter:hue-rotate(-15deg) brightness(1.2)}}
.pb-item .pv .pbmini.prof-prev{background:linear-gradient(135deg,#5865F2,#1e1f22)}
@media (prefers-reduced-motion:reduce){.av[data-pbr]::before,.av[data-pbr],.pbfx,.msg[data-pbb] .txt,.pbbg{animation:none!important}}
`;
  document.head.appendChild(s);
})();
const PB = { me: null, cos: {}, want: new Set(), t: 0 };
const PB_CATS = [['ring', '💫 PFP animations'], ['frame', '🎨 PFP edit'], ['bubble', '💬 Message animations'], ['profile', '🌌 Profile animations']];
const pbCoin = () => '<span class="pbcoin">P</span>';
async function pbLoad() { try { PB.me = await api('/pb/me'); pbChips(); } catch (e) {} return PB.me; }
function pbChips() { document.querySelectorAll('[data-pbbal]').forEach(e => { e.textContent = PB.me ? PB.me.bal : '…'; }); }
function pbGain(n) {
  const g = document.createElement('div'); g.className = 'pbgain'; g.innerHTML = `${n < 0 ? '−' + Math.abs(n) : '+' + n} ${pbCoin()}`; document.body.appendChild(g); setTimeout(() => g.remove(), 1700);
  document.querySelectorAll('.pbchip').forEach(c => { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); });
}
function pbScreen(title) {
  const el = document.createElement('div'); el.className = 'pbx';
  el.innerHTML = `<div class="ph"><button class="pb-back" aria-label="Back">←</button><b>${title}</b><span class="pbchip">${pbCoin()}<span data-pbbal>${PB.me ? PB.me.bal : '…'}</span></span></div><div class="sc"></div>`;
  el.nxBack = () => el.remove(); el.querySelector('.pb-back').onclick = () => el.remove();
  app.appendChild(el); return el;
}
(function () { const prev = window.nexusBack; window.nexusBack = function () { const a = document.querySelector('.pbad'); if (a) return true; const v = [...document.querySelectorAll('.pbx')].pop(); if (v && v.nxBack) { v.nxBack(); return true; } return prev ? prev.apply(this, arguments) : false; }; })();

/* ---------- rewarded-ad slot ----------
   PLACEHOLDER today: no ad network account yet (AdMob needs a parent's 18+ account + bank).
   To plug in real ads later, replace PBAD.show():
     • AdMob rewarded (Android APK): call window.NexusAndroid.showRewardedAd(adUnitId, token); the app calls window.pbAdResult(token, true) on onUserEarnedReward.
       Kid-safe settings: RequestConfiguration.setTagForChildDirectedTreatment(TRUE), setTagForUnderAgeOfConsent(TRUE), setMaxAdContentRating(MAX_AD_CONTENT_RATING_G);
       turn on Server-Side Verification (SSV) so Google calls the server, and grant in /api/pb/ad/claim only after the SSV callback.
     • Unity Ads / AppLovin MAX rewarded work the same way (show → reward callback → claim with the token).
   The server already enforces: token per ad, minimum watch time, 10 ads/day, 30 s between ads, one grant per token. */
const PBAD = {
  provider: 'placeholder',
  show(secs) {
    return new Promise(resolve => {
      const el = document.createElement('div'); el.className = 'pbad';
      el.innerHTML = `<span class="tag">AD</span><button class="x" disabled>${secs}s</button><div class="ring"><span>${secs}</span></div>
        <h2>Ad placeholder</h2><p>Real ads are coming soon. Watch to the end to get your reward.</p><div class="rw">+50 ${pbCoin()} Parabits</div>`;
      document.body.appendChild(el);
      const t0 = Date.now(); let done = false; const ring = el.querySelector('.ring'), x = el.querySelector('.x');
      const iv = setInterval(() => {
        const el2 = (Date.now() - t0) / 1000; const left = Math.max(0, Math.ceil(secs - el2));
        ring.style.setProperty('--p', Math.min(100, el2 / secs * 100)); ring.querySelector('span').textContent = left || '✓'; x.textContent = left ? left + 's' : '✕ Claim';
        if (!left && !done) { done = true; x.disabled = false; clearInterval(iv); }
      }, 100);
      x.onclick = () => { if (!done) return; el.remove(); resolve(true); };
    });
  }
};
async function pbWatchAd(btn) {
  if (btn) btn.disabled = true;
  let st; try { st = await api('/pb/ad/start', { body: {} }); } catch (x) { toast(x.message); if (btn) btn.disabled = false; return; }
  const ok = await PBAD.show(st.secs || 15); if (!ok) return;
  try { const r = await api('/pb/ad/claim', { body: { token: st.token } }); if (r.granted) pbGain(r.granted); await pbLoad(); } catch (x) { toast(x.message); }
  pbDrawQuests();
}

/* ---------- QUESTS ---------- */
let pbQ = null;
async function pbOpenQuests() { pbQ = pbScreen('Quests'); pbQ.nxBack = () => { pbQ.remove(); pbQ = null; }; pbQ.querySelector('.pb-back').onclick = pbQ.nxBack; pbDrawQuests(); await pbLoad(); pbDrawQuests(); }
let pbTick = null;
function pbDrawQuests() {
  if (!pbQ || !pbQ.isConnected) return; const d = PB.me; const sc = pbQ.querySelector('.sc');
  if (!d) { sc.innerHTML = '<div class="pb-note">Loading…</div>'; return; }
  const a = d.ad; const full = a.done >= a.cap;
  sc.innerHTML = `<div class="pb-hero">${pbCoin()}<div style="flex:1"><small>Your Parabits</small><b data-pbbal>${d.bal}</b></div><button class="pb-btn sec" data-go="store">🛍️ Store</button></div>
    <div class="pb-h">Watch & earn</div>
    <div class="pb-card"><span class="ic">📺</span><span class="tx"><b>Watch an ad → +${a.reward} ${pbCoin()}</b><small>${full ? 'All done for today. Come back tomorrow!' : `${a.done}/${a.cap} today`}</small><div class="pb-bar"><i style="width:${Math.round(a.done / a.cap * 100)}%"></i></div></span>
      <button class="pb-btn" data-ad ${full || a.wait > 0 ? 'disabled' : ''}>${full ? 'Done' : a.wait > 0 ? `${a.wait}s` : 'Watch'}</button></div>
    <div class="pb-h">Daily quests</div>
    ${d.quests.map(q => `<div class="pb-card"><span class="ic" style="background:linear-gradient(135deg,#22D3EE,#8B5CF6)">${q.id === 'login' ? '📅' : '💬'}</span><span class="tx"><b>${esc(q.title)}</b><small>+${q.reward} Parabits${q.goal ? ` · ${q.progress}/${q.goal}` : ''}</small>${q.goal ? `<div class="pb-bar"><i style="width:${Math.round(q.progress / q.goal * 100)}%"></i></div>` : ''}</span>
      <button class="pb-btn ${q.done ? 'on' : ''}" data-q="${q.id}" ${q.done || !q.ready ? 'disabled' : ''}>${q.done ? '✓' : q.ready ? 'Claim' : 'Go'}</button></div>`).join('')}
    <p class="pb-note">Parabits are free in-app coins for cosmetics. They can't be bought with money or turned into money.</p>`;
  sc.querySelector('[data-ad]').onclick = e => pbWatchAd(e.currentTarget);
  sc.querySelector('[data-go=store]').onclick = () => pbOpenStore();
  sc.querySelectorAll('[data-q]').forEach(b => b.onclick = async () => { b.disabled = true; try { const r = await api('/pb/quest/claim', { body: { id: b.dataset.q } }); if (r.granted) pbGain(r.granted); await pbLoad(); } catch (x) { toast(x.message); } pbDrawQuests(); });
  clearTimeout(pbTick); if (a.wait > 0 && !full) pbTick = setTimeout(() => { if (PB.me) { PB.me.ad.wait = Math.max(0, PB.me.ad.wait - 1); pbDrawQuests(); } }, 1000);
}

/* ---------- STORE ---------- */
let pbS = null, pbCat = 'ring';
async function pbOpenStore(cat) { if (cat) pbCat = cat; pbS = pbScreen('Store'); pbS.nxBack = () => { pbS.remove(); pbS = null; }; pbS.querySelector('.pb-back').onclick = pbS.nxBack; pbDrawStore(); await pbLoad(); pbDrawStore(); }
function pbPreview(it) {
  const me = S.me || {};
  if (it.slot === 'ring' || it.slot === 'frame') { const h = avatar(me, 58, false).replace('<span class="av"', `<span class="av" data-pbprev="1" ${it.slot === 'ring' ? `data-pbr="${it.id}"` : ''} `); return it.slot === 'frame' ? h.replace(/<\/span>$/, `<i class="pbfx" data-k="${it.id}" style="--pbs:58px">${it.emoji}</i></span>`) : h; }
  if (it.slot === 'bubble') return `<div class="msg" data-pbb="${it.id}" style="padding:0"><span class="txt pbbub">hey bestie 👋</span></div>`;
  return `<div class="pbmini prof-prev"><div class="pbbg ${it.id}"></div></div>`;
}
function pbDrawStore() {
  if (!pbS || !pbS.isConnected) return; const d = PB.me; const sc = pbS.querySelector('.sc');
  if (!d) { sc.innerHTML = '<div class="pb-note">Loading…</div>'; return; }
  const items = d.items.filter(i => i.slot === pbCat);
  sc.innerHTML = `<div class="pb-tabs">${PB_CATS.map(([k, l]) => `<button data-cat="${k}" class="${k === pbCat ? 'on' : ''}">${l}</button>`).join('')}</div>
    <div class="pb-grid">${items.map(it => { const own = d.owned.includes(it.id), eq = d.equip[it.slot] === it.id;
      return `<div class="pb-item ${eq ? 'eq' : ''}"><div class="pv">${pbPreview(it)}</div><b>${it.emoji} ${esc(it.name)}</b>${own ? '<span class="pr" style="color:#86efac">Owned</span>' : `<span class="pr">${pbCoin()} ${it.price}</span>`}
        <button class="pb-btn ${eq ? 'on' : own ? 'sec' : ''}" data-it="${it.id}">${eq ? '✓ Equipped' : own ? 'Equip' : 'Buy'}</button></div>`; }).join('')}</div>
    <p class="pb-note">Equipped items show to everyone: on your profile, your avatar and your sent messages. Tap ✓ Equipped to take it off.</p>
    <button class="pb-btn sec" style="width:100%;margin-top:4px" data-go="quests">🏆 Earn more Parabits</button>`;
  sc.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { pbCat = b.dataset.cat; pbDrawStore(); });
  sc.querySelector('[data-go=quests]').onclick = () => { pbS.remove(); pbS = null; if (!pbQ) pbOpenQuests(); };
  sc.querySelectorAll('[data-it]').forEach(b => b.onclick = () => pbItemTap(b.dataset.it, b));
}
async function pbItemTap(id, b) {
  const d = PB.me; const it = d.items.find(x => x.id === id); if (!it) return;
  const own = d.owned.includes(id), eq = d.equip[it.slot] === id;
  b.disabled = true;
  try {
    if (!own) {
      if (d.bal < it.price) { toast(`Not enough Parabits — you need ${it.price - d.bal} more. Watch ads in Quests!`); b.disabled = false; return; }
      if (!(await NXUI.confirm(`Buy ${it.name} for ${it.price} Parabits?`))) { b.disabled = false; return; }
      await api('/pb/buy', { body: { item: id } }); toast(`${it.emoji} ${it.name} unlocked & equipped!`);
    } else await api('/pb/equip', { body: { slot: it.slot, item: eq ? null : id } });
    await pbLoad(); if (S.me) { PB.cos[S.me.id] = { ...(PB.me.equip || {}), t: Date.now() }; pbDecorate(); }
  } catch (x) { toast(x.message); }
  pbDrawStore();
}

/* ---------- cosmetics everywhere (avatar ring + frame, sent-message bubbles, profile banner) ---------- */
let pbFetchT = null;
function pbCosOf(uid) { const c = PB.cos[uid]; if (!c || Date.now() - c.t > 120e3) { if (!PB.want.has(uid)) { PB.want.add(uid); clearTimeout(pbFetchT); pbFetchT = setTimeout(pbFetchCos, 250); } } return c || null; }
async function pbFetchCos() {
  const ids = [...PB.want].slice(0, 100); PB.want.clear(); if (!ids.length || !S.token && !S.me) return;
  try { const r = await api('/pb/cos?ids=' + ids.join(',')); for (const k in r.cos) PB.cos[k] = { ...r.cos[k], t: Date.now() }; } catch (e) { for (const i of ids) PB.cos[i] = { t: Date.now() }; }
  pbDecorate();
}
function pbSetAttr(el, k, v) { if (v) { if (el.getAttribute(k) !== v) el.setAttribute(k, v); } else if (el.hasAttribute(k)) el.removeAttribute(k); }
function pbDecorate() {
  if (typeof S === 'undefined' || !S.me) return;
  document.querySelectorAll('.av[data-pv]:not([data-pbprev])').forEach(a => {
    const c = pbCosOf(+a.dataset.pv); if (!c) return;
    pbSetAttr(a, 'data-pbr', c.ring || '');
    let fx = a.querySelector(':scope > .pbfx');
    if (c.frame) { const it = (PB.me && PB.me.items || PB_FALLBACK).find(i => i.id === c.frame); if (!fx) { fx = document.createElement('i'); fx.className = 'pbfx'; a.appendChild(fx); } if (fx.dataset.k !== c.frame) { fx.dataset.k = c.frame; fx.textContent = it ? it.emoji : '✨'; } fx.style.setProperty('--pbs', a.style.width || '40px'); }
    else if (fx) fx.remove();
  });
  document.querySelectorAll('.msg[data-pbu]').forEach(m => { const c = pbCosOf(+m.dataset.pbu); pbSetAttr(m, 'data-pbb', c && c.bubble || ''); });
  document.querySelectorAll('.prof-banner').forEach(b => {
    const a = b.querySelector('.av[data-pv]'); if (!a) return; const c = pbCosOf(+a.dataset.pv); const v = c && c.profile || '';
    pbSetAttr(b, 'data-pbp', v); let bg = b.querySelector(':scope > .pbbg');
    if (v) { if (!bg) { bg = document.createElement('div'); b.insertBefore(bg, b.firstChild); } if (bg.className !== 'pbbg ' + v) bg.className = 'pbbg ' + v; } else if (bg) bg.remove();
  });
}
const PB_FALLBACK = [{ id: 'frame_star', emoji: '✨' }, { id: 'frame_heart', emoji: '💖' }, { id: 'frame_crown', emoji: '👑' }, { id: 'frame_fire', emoji: '🔥' }, { id: 'frame_cat', emoji: '🐱' }, { id: 'frame_halo', emoji: '😇' }];
(function () {
  if (typeof msgHtml === 'function') { const o = msgHtml; window.msgHtml = function (m) { const h = o.apply(this, arguments); if (!m || !m.user_id || m.kind === 'system' || m.kind === 'call') return h; return h.replace('<div class="msg ', `<div data-pbu="${+m.user_id}" class="msg `); }; }
  let raf = 0; const run = () => { raf = 0; try { pbHeader(); pbDecorate(); } catch (e) {} };
  new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(run); }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
})();
/* coin chip in the page headers -> Quests */
function pbHeader() {
  if (typeof S === 'undefined' || !S.me) return;
  document.querySelectorAll('.phead').forEach(h => {
    if (h.querySelector('.pbchip') || h.querySelector('[data-x=fback]')) return;
    const g = h.querySelector('.grow'); if (!g) return;
    const c = document.createElement('button'); c.type = 'button'; c.className = 'pbchip'; c.setAttribute('aria-label', 'Parabits'); c.innerHTML = `${pbCoin()}<span data-pbbal>${PB.me ? PB.me.bal : '…'}</span>`; c.onclick = pbOpenQuests;
    g.after(c);
  });
  if (!PB.me && !PB.loading) { PB.loading = true; pbLoad().then(async d => { PB.loading = false; if (d && !d.quests[0].done) { try { const r = await api('/pb/quest/claim', { body: { id: 'login' } }); if (r.granted) { pbGain(r.granted); toast('📅 Daily login: +10 Parabits'); await pbLoad(); } } catch (e) {} } }); }
}
/* profile tab: real balance + Quests / Shop buttons */
(function () {
  if (typeof renderProfileTab !== 'function') return; const o = renderProfileTab;
  renderProfileTab = function (m) {
    const r = o.apply(this, arguments);
    try {
      const card = m.querySelector('.pcard.orbs'); if (card) { const b = card.querySelector('b'); if (b) b.innerHTML = `<span data-pbbal>${PB.me ? PB.me.bal : '…'}</span> Parabits`; card.style.cursor = 'pointer'; card.onclick = () => pbOpenQuests(); const orb = card.querySelector('.orb'); if (orb) orb.outerHTML = '<span class="pbcoin" style="font-size:26px">P</span>'; }
      m.querySelectorAll('[data-x=orbs]').forEach(b => b.onclick = e => { e.stopPropagation(); pbOpenQuests(); });
      m.querySelectorAll('[data-x=quests]').forEach(b => b.onclick = () => pbOpenQuests());
      m.querySelectorAll('[data-x=shop]').forEach(b => b.onclick = () => pbOpenStore());
    } catch (e) {}
    return r;
  };
})();
/* Elders Panel → user → Give Parabits (Owner + Elders, for testing / events) */
(function () {
  if (typeof modUserSheet !== 'function') return; const o = modUserSheet;
  modUserSheet = async function (uid) {
    const r = await o.apply(this, arguments);
    setTimeout(() => {
      const anchor = [...document.querySelectorAll('[data-rcode]')].pop(); if (!anchor || anchor.parentNode.querySelector('[data-pbgrant]')) return;
      const b = document.createElement('button'); b.className = 'mitem'; b.dataset.pbgrant = 1; b.innerHTML = '<span style="font-size:18px">🪙</span><span class="grow">Give Parabits<br><small style="color:var(--dim)">For testing or events. Logged.</small></span>';
      b.onclick = () => pbGrantSheet(uid); anchor.after(b);
    }, 50);
    return r;
  };
})();
function pbGrantSheet(uid) {
  const v = sheet(`<h2>🪙 Give Parabits</h2><p class="sub">Free coins for this person (event prize, testing). Use a minus number to take some away. Every gift is in the Log.</p>
    <div class="mchips">${[50, 100, 500, 1000].map(n => `<button class="btn sm sec" data-n="${n}">+${n}</button>`).join('')}</div>
    <label class="f" for="pbga">Amount</label><input class="in" id="pbga" type="number" inputmode="numeric" value="100">
    <label class="f" for="pbgr">Reason</label><input class="in" id="pbgr" maxlength="120" placeholder="e.g. won the meme contest">
    <div class="err" id="pbge"></div><button class="btn full" id="pbgo">Give</button>`);
  const ref = Math.random().toString(36).slice(2, 10);
  v.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { $('#pbga', v).value = b.dataset.n; });
  $('#pbgo', v).onclick = async () => {
    try { const r = await api('/mod/pb/grant', { body: { user_id: uid, amount: +$('#pbga', v).value, reason: $('#pbgr', v).value.trim(), ref } }); v.close(); toast(`🪙 @${r.username} now has ${r.bal} Parabits`); }
    catch (x) { $('#pbge', v).textContent = x.message; }
  };
}
