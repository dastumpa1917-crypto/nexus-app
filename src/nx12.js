
'use strict';
/* ================= Nexus 2.9: MEDIA CHAT as a WORLD CHAT — chat stream (newest at bottom), bottom composer (➕ photos left, text right),
   swipe-to-reply with quoted preview, 💬 comments sheet per post. All globals prefixed mcw* ================= */
(function () {
  const s = document.createElement('style');
  s.textContent = `
.mcw-tab{position:relative}
.mcw-list{padding:8px 10px 6px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
.mcw-older{align-self:center;font-size:12px;font-weight:800;color:#c4b5fd;background:#ffffff10;border:1px solid #ffffff14;border-radius:999px;padding:5px 14px;margin:2px 0 4px}
.mcw-day{align-self:center;font-size:11px;font-weight:800;color:#ffffff99;background:#ffffff0d;border-radius:999px;padding:3px 10px}
.mcw-m{display:flex;gap:8px;align-items:flex-end;position:relative;touch-action:pan-y;transition:transform .18s;will-change:transform}
.mcw-m.drag{transition:none}
.mcw-m.mine{flex-direction:row-reverse}
.mcw-m .av{flex:none}
.mcw-sw{position:absolute;left:4px;top:50%;transform:translateY(-50%) scale(.6);opacity:0;font-size:20px;width:32px;height:32px;border-radius:50%;background:#ffffff14;display:flex;align-items:center;justify-content:center;transition:opacity .1s,transform .1s;pointer-events:none}
.mcw-m.mine .mcw-sw{left:4px}
.mcw-b{max-width:80%;min-width:0;background:#1C1B27;border:1px solid #ffffff12;border-radius:20px;border-bottom-left-radius:6px;padding:7px 8px 4px;color:#ECEBF5;box-shadow:0 4px 18px #0004}
.mcw-m.mine .mcw-b{background:linear-gradient(135deg,#6D28D9,#BE185D);border:0;border-bottom-left-radius:20px;border-bottom-right-radius:6px;color:#fff}
.mcw-m.flash .mcw-b{animation:mcwflash 1.4s ease}
@keyframes mcwflash{0%,60%{box-shadow:0 0 0 3px #FBBF24,0 0 24px #FBBF24aa}100%{box-shadow:0 4px 18px #0004}}
.mcw-nm{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:#c4b5fd;padding:0 4px 4px}
.mcw-nm small{font-weight:600;color:#ffffff77;font-size:11px}
.mcw-m.mine .mcw-nm{color:#fff}
.mcw-tx{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.38;font-size:15px;padding:2px 5px 2px}
.mcw-tx.big{font-size:20px;font-weight:800;text-align:center;border-radius:14px;padding:22px 14px;font-family:"Space Grotesk","Plus Jakarta Sans",sans-serif;text-shadow:0 2px 10px #0005;color:#fff}
.mcw-b .mc-car{border-radius:14px;overflow:hidden;width:min(64vw,300px);max-width:100%}
.mcw-b .mc-track img{aspect-ratio:4/5;max-height:52vh;object-fit:cover}
.mcw-b video{width:min(64vw,300px);max-width:100%;max-height:52vh;border-radius:14px;background:#000;display:block}
.mcw-cap{white-space:pre-wrap;overflow-wrap:anywhere;font-size:14.5px;line-height:1.35;padding:6px 5px 0}
.mcw-q{display:flex;gap:8px;align-items:center;width:100%;text-align:left;border:0;border-left:3px solid #FBBF24;background:#00000033;border-radius:10px;padding:5px 8px 5px 6px;margin:0 0 5px;color:inherit;font:inherit;cursor:pointer;min-width:min(60vw,240px)}
.mcw-m.mine .mcw-q{background:#ffffff22;border-left-color:#fff}
.mcw-q img,.mcw-q .qt{flex:none;width:46px;height:46px;border-radius:8px;object-fit:cover}.mcw-q img{background:#000}
.mcw-rbar[hidden]{display:none!important}
.mcw-q .qt{display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:800;color:#fff;overflow:hidden;padding:3px;text-align:center;line-height:1.1}
.mcw-q span{flex:1;min-width:0;font-size:12.5px;line-height:1.3;opacity:.92;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.mcw-q b{display:block;font-size:11.5px;color:#FBBF24}.mcw-m.mine .mcw-q b{color:#fff}
.mcw-ft{display:flex;align-items:center;gap:2px;padding:3px 0 0}
.mcw-ft button{display:inline-flex;align-items:center;gap:4px;background:none;border:0;color:#ffffffbb;font-size:12px;font-weight:800;padding:4px 7px;border-radius:999px}
.mcw-ft button:active{background:#ffffff14}
.mcw-ft button svg{width:16px;height:16px}
.mcw-ft button.liked{color:#F472B6}
.mcw-ft .mcw-cmb{background:#ffffff14}
.mcw-ft .sp{flex:1}
.mcw-ft small{font-size:10.5px;color:#ffffff77;padding:0 4px}
.mcw-new{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(var(--mcw-comp,70px) + 10px);background:var(--grad,#8B5CF6);color:#fff;font-weight:800;font-size:12.5px;border:0;border-radius:999px;padding:7px 14px;box-shadow:0 8px 24px #0007;z-index:6}
.mcw-rbar{display:flex;align-items:center;gap:8px;margin:0 10px;padding:7px 10px;border-left:3px solid #FBBF24;background:rgba(28,27,39,.92);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-radius:14px 14px 0 0;font-size:13px}
.mcw-rbar img,.mcw-rbar .qt{flex:none;width:38px;height:38px;border-radius:8px;object-fit:cover}
.mcw-rbar .qt{display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:800;color:#fff;overflow:hidden;padding:2px;text-align:center}
.mcw-rbar div{flex:1;min-width:0}.mcw-rbar b{display:block;color:#FBBF24;font-size:12px}
.mcw-rbar span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#ffffffcc}
.mcw-rbar button{background:#ffffff14;border:0;color:#fff;width:28px;height:28px;border-radius:50%;font-size:14px;flex:none}
.mcw-comp{position:relative;z-index:5}
.mcw-comp .cbtn.plus{background:var(--grad,#8B5CF6);color:#fff;box-shadow:0 6px 18px rgba(192,38,211,.35)}
.mcw-comp .cbtn.plus svg{width:24px;height:24px}
.mcw-vis{background:none;border:0;font-size:17px;width:34px;height:34px;flex:none;border-radius:50%;align-self:flex-end}
.mcw-empty{margin:auto;text-align:center;color:#ffffffaa;padding:40px 20px;font-weight:600}
.mcw-empty .big{font-size:46px;margin-bottom:8px}
`;
  document.head.appendChild(s);
})();
const mcwS = { list: [], more: true, loading: false, reply: null, timer: null, vis: (localStorage.getItem('mcw_vis') === 'public' ? 'public' : 'friends') };
const MCW_BGS = ['p', 'o', 'b', 'g', 'd'];
function mcwTime(t) { const d = new Date(t); return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); }
function mcwDay(t) { const d = new Date(t), n = new Date(); const y = new Date(); y.setDate(n.getDate() - 1); if (d.toDateString() === n.toDateString()) return 'Today'; if (d.toDateString() === y.toDateString()) return 'Yesterday'; return d.toLocaleDateString([], { day: 'numeric', month: 'short', year: d.getFullYear() === n.getFullYear() ? undefined : 'numeric' }); }
function mcwQuoteInner(q) {
  if (!q || q.gone) return `<span class="qt" style="background:#333">🚫</span><span><b>Original</b>This post was deleted</span>`;
  const label = q.kind === 'text' ? '' : (q.kind === 'reel' ? '🎬 Video' : (q.n > 1 ? `📷 ${q.n} photos` : '📷 Photo'));
  const thumb = q.kind === 'text' ? (MCW_BGS.includes(q.tag) ? `<span class="qt mc-bg-${q.tag}">${esc(q.caption.slice(0, 40))}</span>` : '') : (q.media ? `<img src="${esc(q.media)}" alt="" loading="lazy">` : `<span class="qt" style="background:#333">🎬</span>`);
  return `${thumb}<span><b>${esc(q.user.display_name)}</b>${esc(q.caption || label)}${q.caption && label ? ' · ' + label : ''}</span>`;
}
function mcwBody(p) {
  if (p.kind === 'text') {
    const q = p.reply ? `<button class="mcw-q" data-mcwgo="${p.reply.id}" aria-label="Open the post this replies to">${mcwQuoteInner(p.reply)}</button>` : '';
    const big = !p.reply && MCW_BGS.includes(p.tag);
    return q + `<div class="mcw-tx ${big ? 'big mc-bg-' + p.tag : ''}" data-dbl="${p.id}">${linkify(p.caption)}</div>`;
  }
  if (p.kind === 'reel') return `<video src="${esc(p.media)}" ${p.thumb ? `poster="${esc(p.thumb)}"` : ''} controls playsinline preload="metadata"></video>${p.caption ? `<div class="mcw-cap">${linkify(p.caption)}</div>` : ''}`;
  const imgs = Array.isArray(p.images) && p.images.length ? p.images : [p.media]; const n = imgs.length;
  return `<div class="post-img" data-dbl="${p.id}" style="background:none;position:relative"><div class="mc-car" data-car="${p.id}"><div class="mc-track">${imgs.map((u, i) => `<img src="${esc(u)}" alt="photo ${i + 1} of ${n}" loading="lazy" data-ci="${i}">`).join('')}</div>${n > 1 ? `<div class="mc-dots">${imgs.map((u, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div><span class="mc-cnt">1/${n}</span>` : ''}</div><span class="bigheart">❤️</span></div>${p.caption ? `<div class="mcw-cap">${linkify(p.caption)}</div>` : ''}`;
}
function mcwMsg(p) {
  const mine = S.me && p.user.id === S.me.id;
  return `<div class="mcw-m ${mine ? 'mine' : ''}" data-mid="${p.id}"><span class="mcw-sw">↩️</span>${avatar({ ...p.user, status: 'offline' }, 32, false)}<div class="mcw-b">
    <div class="mcw-nm">${mine ? 'You' : esc(p.user.display_name) + rb(p.user)}<small>${p.visibility === 'public' ? '🌍' : '👥'}</small></div>
    ${mcwBody(p)}
    <div class="mcw-ft"><button data-like="${p.id}" class="${p.liked ? 'liked' : ''}" aria-label="Like">${p.liked ? IC.heartF : IC.heart}<span>${p.likes ? fmtNum(p.likes) : ''}</span></button><button class="mcw-cmb" data-cm="${p.id}" aria-label="Comments">💬<span>${fmtNum(p.comments || 0)}</span></button><button data-mcwrep="${p.id}" aria-label="Reply">↩️</button><span class="sp"></span><small>${mcwTime(p.created_at)}</small><button data-pmenu="${p.id}" aria-label="More">${IC.dots}</button></div>
  </div></div>`;
}
function mcwDraw(keep) {
  const f = document.getElementById('mcwfeed'); if (!f) return;
  const nearBottom = f.scrollHeight - f.scrollTop - f.clientHeight < 140; const oldH = f.scrollHeight, oldTop = f.scrollTop;
  if (!mcwS.list.length) { f.innerHTML = `<div class="mcw-empty"><div class="big">💬</div>Media Chat is quiet.<br>Say hi below, or tap ➕ to share photos!</div>`; return; }
  let last = '', h = mcwS.more ? `<button class="mcw-older" id="mcwolder">Load older</button>` : '';
  for (const p of mcwS.list) { const d = mcwDay(p.created_at); if (d !== last) { h += `<div class="mcw-day">${d}</div>`; last = d; } h += mcwMsg(p); }
  f.innerHTML = h;
  bindPostActions(f, mcwS.list, () => mcwDraw('keep'));
  const ob = document.getElementById('mcwolder'); if (ob) ob.onclick = mcwOlder;
  f.querySelectorAll('[data-mcwgo]').forEach(b => b.onclick = e => { e.stopPropagation(); mcwGoto(+b.dataset.mcwgo); });
  f.querySelectorAll('[data-mcwrep]').forEach(b => b.onclick = () => mcwSetReply(mcwS.list.find(x => x.id === +b.dataset.mcwrep)));
  f.querySelectorAll('.mcw-m').forEach(mcwSwipe);
  if (keep === 'older') f.scrollTop = f.scrollHeight - oldH + oldTop;
  else if (keep === 'keep' && !nearBottom) f.scrollTop = oldTop;
  else f.scrollTop = f.scrollHeight;
}
function mcwSwipe(el) {
  let x0 = 0, y0 = 0, dx = 0, on = false, dead = false;
  const sw = el.querySelector('.mcw-sw');
  const start = (x, y, target) => { const tr = target.closest && target.closest('.mc-track'); dead = !!(tr && tr.scrollLeft > 4) || !!(target.closest && target.closest('video')); x0 = x; y0 = y; dx = 0; on = false; };
  const move = (x, y, ev) => {
    if (dead) return; const ddx = x - x0, ddy = y - y0;
    if (!on) { if (Math.abs(ddy) > 12 && Math.abs(ddy) > Math.abs(ddx)) { dead = true; return; } if (ddx > 12 && ddx > Math.abs(ddy) * 1.3) { on = true; el.classList.add('drag'); } else return; }
    dx = Math.max(0, Math.min(90, ddx - 12)); el.style.transform = `translateX(${dx}px)`;
    if (sw) { sw.style.opacity = Math.min(1, dx / 55); sw.style.transform = `translateY(-50%) translateX(${-dx * 0.6}px) scale(${0.6 + Math.min(0.4, dx / 140)})`; }
    if (ev && ev.cancelable) ev.preventDefault();
  };
  const end = () => {
    if (on) { el.classList.remove('drag'); el.style.transform = ''; if (sw) { sw.style.opacity = 0; sw.style.transform = ''; } if (dx >= 55) { try { navigator.vibrate && navigator.vibrate(15); } catch (e) {} mcwSetReply(mcwS.list.find(p => p.id === +el.dataset.mid)); } }
    on = false; dead = false; dx = 0;
  };
  el.addEventListener('touchstart', e => { const t = e.touches[0]; start(t.clientX, t.clientY, e.target); }, { passive: true });
  el.addEventListener('touchmove', e => { const t = e.touches[0]; move(t.clientX, t.clientY, e); }, { passive: false });
  el.addEventListener('touchend', end); el.addEventListener('touchcancel', end);
  el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button !== 0) return; start(e.clientX, e.clientY, e.target); const mv = ev => move(ev.clientX, ev.clientY); const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); end(); }; window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); });
}
function mcwSetReply(p) {
  if (!p) return; mcwS.reply = p;
  const q = { id: p.id, kind: p.kind, media: p.kind === 'reel' ? (p.thumb || '') : p.media, n: (p.images || []).length || 1, caption: String(p.caption || '').slice(0, 140), tag: p.tag, user: p.user };
  const bar = document.getElementById('mcwrbar'); if (!bar) return;
  const thumb = p.kind === 'text' ? (MCW_BGS.includes(p.tag) ? `<span class="qt mc-bg-${p.tag}">${esc(q.caption.slice(0, 30))}</span>` : '') : (q.media ? `<img src="${esc(q.media)}" alt="">` : '');
  bar.innerHTML = `${thumb}<div><b>↩️ Replying to ${esc(S.me && p.user.id === S.me.id ? 'yourself' : p.user.display_name)}</b><span>${esc(q.caption || (p.kind === 'reel' ? '🎬 Video' : (q.n > 1 ? `📷 ${q.n} photos` : '📷 Photo')))}</span></div><button type="button" aria-label="Cancel reply" id="mcwrx">✕</button>`;
  bar.hidden = false; document.getElementById('mcwrx').onclick = mcwClearReply;
  const t = document.getElementById('mcwt'); if (t) t.focus();
  mcwCompH();
}
function mcwClearReply() { mcwS.reply = null; const bar = document.getElementById('mcwrbar'); if (bar) { bar.hidden = true; bar.innerHTML = ''; } mcwCompH(); }
function mcwCompH() { const t = document.querySelector('.mcw-tab'); const c = document.getElementById('mcwcomp'); if (t && c) t.style.setProperty('--mcw-comp', c.offsetHeight + 'px'); }
async function mcwGoto(id) {
  const el = document.querySelector(`#mcwfeed [data-mid="${id}"]`);
  if (el) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); return; }
  try { const d = await api('/post/' + id); if (typeof openPostSheet === 'function') openPostSheet(d.post); } catch (x) { toast(x.message || 'That post is gone'); }
}
async function mcwLoad(silent) {
  try {
    const d = await api('/feed?kind=mix&scope=all'); const got = (d.posts || []).slice().reverse();
    if (!silent || !mcwS.list.length) { mcwS.list = got; mcwS.more = (d.posts || []).length >= 30; S.media.posts = mcwS.list; mcwDraw(); return; }
    const have = new Map(mcwS.list.map(p => [p.id, p])); let added = 0;
    for (const p of got) { if (have.has(p.id)) { const o = have.get(p.id); o.likes = p.likes; o.comments = p.comments; o.liked = p.liked; o.reply = p.reply; } else { mcwS.list.push(p); added++; } }
    const ids = new Set(got.map(p => p.id)); const minId = got.length ? got[0].id : 0;
    mcwS.list = mcwS.list.filter(p => p.id < minId || ids.has(p.id)); // removed/deleted posts disappear
    mcwS.list.sort((a, b) => a.id - b.id); S.media.posts = mcwS.list;
    const f = document.getElementById('mcwfeed'); const near = f && f.scrollHeight - f.scrollTop - f.clientHeight < 140;
    mcwDraw('keep');
    if (added && f && !near) mcwNewPill(added);
  } catch (x) { if (!silent) { const f = document.getElementById('mcwfeed'); if (f) f.innerHTML = `<div class="mcw-empty">${esc(x.message)}</div>`; } }
}
function mcwNewPill(n) {
  const t = document.querySelector('.mcw-tab'); if (!t) return; let b = document.getElementById('mcwnew');
  if (!b) { b = document.createElement('button'); b.id = 'mcwnew'; b.className = 'mcw-new'; t.appendChild(b); b.onclick = () => { const f = document.getElementById('mcwfeed'); if (f) f.scrollTo({ top: f.scrollHeight, behavior: 'smooth' }); b.remove(); }; }
  b.textContent = `⬇ New messages`;
}
async function mcwOlder() {
  if (mcwS.loading || !mcwS.more || !mcwS.list.length) return; mcwS.loading = true;
  try { const d = await api('/feed?kind=mix&scope=all&before=' + mcwS.list[0].id); const got = (d.posts || []).slice().reverse(); mcwS.more = (d.posts || []).length >= 30; mcwS.list = got.concat(mcwS.list); S.media.posts = mcwS.list; mcwDraw('older'); } catch (x) { toast(x.message); }
  mcwS.loading = false;
}
async function mcwSend(e) {
  if (e) e.preventDefault();
  const t = document.getElementById('mcwt'); if (!t) return; const txt = t.value.trim(); if (!txt) return;
  const btn = document.getElementById('mcwsend'); if (btn) btn.disabled = true;
  const body = { kind: 'text', caption: txt, bg: '', visibility: mcwS.vis }; if (mcwS.reply) body.reply_to = mcwS.reply.id;
  t.value = ''; t.style.height = '';
  try { await api('/post', { body }); mcwClearReply(); await mcwLoad(true); const f = document.getElementById('mcwfeed'); if (f) f.scrollTop = f.scrollHeight; }
  catch (x) { toast(x.message); t.value = txt; }
  if (btn) btn.disabled = false;
}
function mcwVisBtn() { const b = document.getElementById('mcwvis'); if (b) { b.textContent = mcwS.vis === 'public' ? '🌍' : '👥'; b.title = mcwS.vis === 'public' ? 'Everyone can see' : 'Friends only'; } }
(function () {
  if (typeof renderMediaTab !== 'function') return; const prev = renderMediaTab;
  renderMediaTab = function (m) {
    if (typeof isSusp === 'function' && isSusp()) return prev.apply(this, arguments);
    S.media.grid = false;
    m.innerHTML = `<div class="tab mcw-tab"><div class="phead"><span class="grow brandtxt">Media Chat</span></div>
      <div class="scroll mcw-list" id="mcwfeed">${typeof SKEL === 'string' ? SKEL : ''}</div>
      <div id="mcwcomp" class="mcw-comp"><div class="mcw-rbar" id="mcwrbar" hidden></div>
      <form class="composer" id="mcwform"><button type="button" class="cbtn plus" id="mcwplus" aria-label="Post photos">${IC.plus}</button>
      <div class="box"><textarea id="mcwt" rows="1" maxlength="1000" placeholder="Message Media Chat…" aria-label="Message"></textarea><button type="button" class="mcw-vis" id="mcwvis" aria-label="Who can see"></button></div>
      <button class="cbtn send" id="mcwsend" aria-label="Send">${IC.send}</button></form></div></div>`;
    mcwVisBtn();
    document.getElementById('mcwplus').onclick = () => (typeof mcNewPost === 'function' ? mcNewPost() : newPostSheet());
    document.getElementById('mcwform').onsubmit = mcwSend;
    document.getElementById('mcwvis').onclick = () => { mcwS.vis = mcwS.vis === 'public' ? 'friends' : 'public'; localStorage.setItem('mcw_vis', mcwS.vis); mcwVisBtn(); toast(mcwS.vis === 'public' ? '🌍 Your messages: everyone can see' : '👥 Your messages: friends only'); };
    const t = document.getElementById('mcwt');
    t.oninput = () => { t.style.height = ''; t.style.height = Math.min(120, t.scrollHeight) + 'px'; mcwCompH(); };
    t.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !('ontouchstart' in window)) { e.preventDefault(); mcwSend(); } };
    const f = document.getElementById('mcwfeed'); f.addEventListener('scroll', () => { if (f.scrollTop < 40) mcwOlder(); const nb = document.getElementById('mcwnew'); if (nb && f.scrollHeight - f.scrollTop - f.clientHeight < 60) nb.remove(); }, { passive: true });
    if (mcwS.reply) mcwSetReply(mcwS.reply);
    setTimeout(mcwCompH, 0);
    if (S.media.posts && S.media.posts === mcwS.list && mcwS.list.length) { mcwDraw(); mcwLoad(true); } else mcwLoad(false);
  };
})();
setInterval(() => { if (S.me && S.tab === 'media' && document.visibilityState === 'visible' && document.getElementById('mcwfeed') && !document.querySelector('.veil')) mcwLoad(true); }, 6000);
