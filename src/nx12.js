'use strict';
/* ================= Nexus Media Chat (Obsidian Prism): chronological stream, swipe-to-reply quotes, emoji bar, photo/video/text attachments, comments ================= */
(function () {
  const s = document.createElement('style');
  s.textContent = `
.mcw-tab{position:relative;display:flex;flex-direction:column;height:100%;min-height:0;background:linear-gradient(180deg,#07070d,#0b0612)}
.mcw-list{flex:1;min-height:0;padding:10px 10px 14px;display:flex;flex-direction:column;gap:10px;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.mcw-older{align-self:center;font-size:12px;font-weight:800;color:#c4b5fd;background:rgba(139,92,246,.14);border:1px solid rgba(139,92,246,.3);border-radius:999px;padding:6px 14px;margin:2px 0 4px;cursor:pointer}
.mcw-day{align-self:center;font-size:11px;font-weight:800;color:#cbd5e1;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.08);border-radius:999px;padding:3px 11px}
.mcw-m{display:flex;gap:8px;align-items:flex-end;position:relative;touch-action:pan-y;transition:transform .18s;will-change:transform}
.mcw-m.drag{transition:none}
.mcw-m.mine{flex-direction:row-reverse}
.mcw-m .av{flex:none}
.mcw-sw{position:absolute;left:4px;top:50%;transform:translateY(-50%) scale(.6);opacity:0;font-size:20px;width:32px;height:32px;border-radius:50%;background:#ffffff14;display:flex;align-items:center;justify-content:center;transition:opacity .1s,transform .1s;pointer-events:none}
.mcw-b{max-width:82%;min-width:0;background:linear-gradient(165deg,rgba(20,17,34,.95),rgba(11,6,18,.98));border:1px solid rgba(139,92,246,.22);border-radius:20px;border-bottom-left-radius:6px;padding:8px 9px 5px;color:#ECEBF5;box-shadow:0 8px 24px rgba(0,0,0,.42)}
.mcw-m.mine .mcw-b{background:linear-gradient(135deg,#6D28D9,#BE185D 65%,#E11D48);border:1px solid rgba(255,255,255,.18);border-bottom-left-radius:20px;border-bottom-right-radius:6px;color:#fff}
.mcw-m.flash .mcw-b{animation:mcwflash 1.4s ease}
@keyframes mcwflash{0%,60%{box-shadow:0 0 0 3px #FBBF24,0 0 24px #FBBF24aa}100%{box-shadow:0 8px 24px rgba(0,0,0,.42)}}
.mcw-nm{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:#c4b5fd;padding:0 4px 4px}
.mcw-nm small{font-weight:600;color:#ffffff88;font-size:11px}
.mcw-m.mine .mcw-nm{color:#fff}
.mcw-tx{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.4;font-size:15px;padding:2px 5px 3px}
.mcw-tx.big{font-size:19px;font-weight:800;text-align:center;border-radius:14px;padding:20px 14px;font-family:"Space Grotesk","Plus Jakarta Sans",sans-serif;text-shadow:0 2px 10px #0005;color:#fff}
.mcw-b .mc-car{border-radius:14px;overflow:hidden;width:min(66vw,300px);max-width:100%}
.mcw-b .mc-track img{aspect-ratio:4/5;max-height:50vh;object-fit:cover}
.mcw-b video,.mcw-b iframe{width:min(66vw,300px);max-width:100%;max-height:50vh;border-radius:14px;background:#000;display:block;border:0}
.mcw-cap{white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;line-height:1.38;padding:6px 5px 0}
.mcw-q{display:flex;gap:8px;align-items:center;width:100%;text-align:left;border:0;border-left:3px solid #A78BFA;background:#00000044;border-radius:10px;padding:5px 8px 5px 6px;margin:0 0 6px;color:inherit;font:inherit;cursor:pointer;min-width:min(58vw,230px)}
.mcw-m.mine .mcw-q{background:#ffffff24;border-left-color:#fff}
.mcw-q img,.mcw-q .qt{flex:none;width:44px;height:44px;border-radius:8px;object-fit:cover}.mcw-q img{background:#000}
.mcw-rbar[hidden]{display:none!important}
.mcw-q .qt{display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:800;color:#fff;overflow:hidden;padding:3px;text-align:center;line-height:1.1}
.mcw-q span{flex:1;min-width:0;font-size:12.5px;line-height:1.3;opacity:.92;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.mcw-q b{display:block;font-size:11.5px;color:#C4B5FD}.mcw-m.mine .mcw-q b{color:#fff}
.mcw-ft{display:flex;align-items:center;gap:2px;padding:4px 0 0}
.mcw-ft button{display:inline-flex;align-items:center;gap:4px;background:none;border:0;color:#ffffffcc;font-size:12px;font-weight:800;padding:4px 6px;border-radius:999px;cursor:pointer}
.mcw-ft button:active{background:#ffffff14}
.mcw-ft button svg{width:15px;height:15px}
.mcw-ft button.liked{color:#F43F5E}
.mcw-ft .mcw-cmb{background:#ffffff14}
.mcw-ft .sp{flex:1}
.mcw-ft small{font-size:10.5px;color:#ffffff77;padding:0 4px}
.mcw-new{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(var(--mcw-comp,76px) + 12px);background:linear-gradient(135deg,#8B5CF6,#E11D48);color:#fff;font-weight:800;font-size:12.5px;border:0;border-radius:999px;padding:7px 14px;box-shadow:0 8px 24px #0008;z-index:6;cursor:pointer}
.mcw-rbar{display:flex;align-items:center;gap:8px;margin:0 10px;padding:7px 10px;border-left:3px solid #8B5CF6;background:rgba(19,14,34,.95);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-radius:14px 14px 0 0;font-size:13px}
.mcw-rbar img,.mcw-rbar .qt{flex:none;width:38px;height:38px;border-radius:8px;object-fit:cover}
.mcw-rbar .qt{display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:800;color:#fff;overflow:hidden;padding:2px;text-align:center}
.mcw-rbar div{flex:1;min-width:0}.mcw-rbar b{display:block;color:#C4B5FD;font-size:12px}
.mcw-rbar span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#ffffffcc}
.mcw-rbar button{background:#ffffff14;border:0;color:#fff;width:28px;height:28px;border-radius:50%;font-size:14px;flex:none;cursor:pointer}
.mcw-comp{position:relative;z-index:5;flex:none;background:rgba(7,7,13,.96);border-top:1px solid rgba(139,92,246,.22)}
.mcw-comp .composer{padding:8px 10px calc(10px + env(safe-area-inset-bottom,0px))}
.mcw-comp .cbtn.plus{background:linear-gradient(135deg,#8B5CF6,#E11D48);color:#fff;box-shadow:0 6px 18px rgba(225,29,72,.3)}
.mcw-comp .cbtn.plus svg{width:22px;height:22px}
.mcw-emos{display:flex;gap:4px;overflow-x:auto;padding:6px 10px 2px;scrollbar-width:none}
.mcw-emos::-webkit-scrollbar{display:none}
.mcw-emos[hidden]{display:none!important}
.mcw-emos button{flex:none;font-size:20px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);border-radius:10px;width:36px;height:34px;cursor:pointer}
.mcw-vis{background:none;border:0;font-size:17px;width:32px;height:34px;flex:none;border-radius:50%;align-self:flex-end;cursor:pointer}
.mcw-emobtn{background:none;border:0;font-size:18px;width:32px;height:34px;flex:none;border-radius:50%;align-self:flex-end;cursor:pointer}
.mcw-empty{margin:auto;text-align:center;color:#ffffffaa;padding:40px 20px;font-weight:600}
.mcw-empty .big{font-size:46px;margin-bottom:8px}
`;
  document.head.appendChild(s);
})();

const mcwS = { list: [], more: true, loading: false, reply: null, vis: (localStorage.getItem('mcw_vis') === 'public' ? 'public' : 'friends') };
const MCW_BGS = ['p', 'o', 'b', 'g', 'd'];
const MCW_EMOS = ['😀', '😂', '❤️', '🔥', '😍', '👏', '👀', '🙌', '😭', '✨', '🎉', '💯', '💜', '🖤', '🚀'];
const mcwName = u => (typeof profLabel === 'function' ? profLabel(u) : ((u && (u.display_name || u.username)) || 'PARADOX'));
function mcwTime(t) { const d = new Date(t); return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); }
function mcwDay(t) { const d = new Date(t), n = new Date(), y = new Date(); y.setDate(n.getDate() - 1); if (d.toDateString() === n.toDateString()) return 'Today'; if (d.toDateString() === y.toDateString()) return 'Yesterday'; return d.toLocaleDateString([], { day: 'numeric', month: 'short', year: d.getFullYear() === n.getFullYear() ? undefined : 'numeric' }); }

function mcwQuoteInner(q) {
  if (!q || q.gone) return `<span class="qt" style="background:#333">🚫</span><span><b>Original</b>This post was deleted</span>`;
  const label = q.kind === 'text' ? '' : (q.kind === 'reel' ? '🎬 Video/Reel' : (q.n > 1 ? `📷 ${q.n} photos` : '📷 Photo'));
  const thumb = q.kind === 'text'
    ? (MCW_BGS.includes(q.tag) ? `<span class="qt mc-bg-${q.tag}">${esc((q.caption || '').slice(0, 40))}</span>` : '')
    : (q.media && /^(https?:|data:|blob:)/i.test(q.media) && q.kind !== 'reel' ? `<img src="${esc(q.media)}" alt="" loading="lazy">` : `<span class="qt" style="background:#1c162d">🎬</span>`);
  return `${thumb}<span><b>${esc(mcwName(q.user))}</b>${esc(q.caption || label)}${q.caption && label ? ' · ' + label : ''}</span>`;
}

function mcwBody(p) {
  if (p.kind === 'text' || (!p.media && p.caption)) {
    const q = p.reply ? `<button class="mcw-q" data-mcwgo="${p.reply.id}" aria-label="Jump to original message">${mcwQuoteInner(p.reply)}</button>` : '';
    const big = !p.reply && MCW_BGS.includes(p.tag);
    return q + `<div class="mcw-tx ${big ? 'big mc-bg-' + p.tag : ''}" data-dbl="${p.id}">${linkify(p.caption || '')}</div>`;
  }
  if (p.kind === 'reel') {
    const ig = window.NXSB?.parseReelUrl ? window.NXSB.parseReelUrl(p.media) : null;
    const yt = typeof nxParseVideoUrl === 'function' ? nxParseVideoUrl(p.media) : null;
    let frame = '';
    if (ig) {
      frame = `<iframe src="${esc(ig.embedUrl)}" title="Reel ${esc(ig.code)}" style="aspect-ratio:9/14;min-height:320px;background:#fff" loading="lazy" allowfullscreen></iframe>`;
    } else if (yt && yt.isYouTube) {
      frame = `<iframe src="${esc(yt.embedUrl)}" title="Video" style="aspect-ratio:16/9" allowfullscreen></iframe>`;
    } else {
      frame = `<video src="${esc(p.media)}" ${p.thumb ? `poster="${esc(p.thumb)}"` : ''} controls playsinline preload="metadata"></video>`;
    }
    return frame + (p.caption ? `<div class="mcw-cap">${linkify(p.caption)}</div>` : '');
  }
  const imgs = Array.isArray(p.images) && p.images.length ? p.images : [p.media];
  const n = imgs.length;
  return `<div class="post-img" data-dbl="${p.id}" style="background:none;position:relative"><div class="mc-car" data-car="${p.id}"><div class="mc-track">${imgs.map((u, i) => `<img src="${esc(u)}" alt="photo ${i + 1} of ${n}" loading="lazy" data-ci="${i}">`).join('')}</div>${n > 1 ? `<div class="mc-dots">${imgs.map((u, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div><span class="mc-cnt">1/${n}</span>` : ''}</div><span class="bigheart">❤️</span></div>${p.caption ? `<div class="mcw-cap">${linkify(p.caption)}</div>` : ''}`;
}

function mcwMsg(p) {
  const mine = S.me && p.user && p.user.id === S.me.id;
  return `<div class="mcw-m ${mine ? 'mine' : ''}" data-mid="${p.id}"><span class="mcw-sw">↩️</span>${avatar({ ...p.user, status: 'offline' }, 32, false)}<div class="mcw-b">
    <div class="mcw-nm">${mine ? 'You' : esc(mcwName(p.user)) + rb(p.user)}<small>${p.visibility === 'public' ? '🌍' : '👥'}</small></div>
    ${mcwBody(p)}
    <div class="mcw-ft"><button data-like="${p.id}" class="${p.liked ? 'liked' : ''}" aria-label="Like">${p.liked ? IC.heartF : IC.heart}<span>${p.likes ? fmtNum(p.likes) : ''}</span></button><button class="mcw-cmb" data-cm="${p.id}" aria-label="Comments">💬<span>${fmtNum(p.comments || 0)}</span></button><button data-mcwrep="${p.id}" aria-label="Reply">↩️</button>${p.media && p.kind !== 'text' ? `<button data-dl="${esc(p.media)}" aria-label="Save">⬇️</button>` : ''}<span class="sp"></span><small>${mcwTime(p.created_at)}</small><button data-pmenu="${p.id}" aria-label="More">${IC.dots}</button></div>
  </div></div>`;
}

function mcwDraw(keep) {
  const f = document.getElementById('mcwfeed'); if (!f) return;
  const nearBottom = f.scrollHeight - f.scrollTop - f.clientHeight < 140;
  const oldH = f.scrollHeight, oldTop = f.scrollTop;
  if (!mcwS.list.length) {
    f.innerHTML = `<div class="mcw-empty"><div class="big">💬</div>Media Chat is ready.<br>Send a message like "Hii", or tap ➕ to share photos &amp; Reels!</div>`;
    return;
  }
  let last = '', h = mcwS.more ? `<button class="mcw-older" id="mcwolder">Load older</button>` : '';
  for (const p of mcwS.list) {
    const d = mcwDay(p.created_at);
    if (d !== last) { h += `<div class="mcw-day">${d}</div>`; last = d; }
    h += mcwMsg(p);
  }
  f.innerHTML = h;
  if (typeof bindPostActions === 'function') bindPostActions(f, mcwS.list, () => mcwDraw('keep'));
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
  const start = (x, y, target) => {
    const tr = target.closest && target.closest('.mc-track');
    dead = !!(tr && tr.scrollLeft > 4) || !!(target.closest && target.closest('video,iframe'));
    x0 = x; y0 = y; dx = 0; on = false;
  };
  const move = (x, y, ev) => {
    if (dead) return;
    const ddx = x - x0, ddy = y - y0;
    if (!on) {
      if (Math.abs(ddy) > 12 && Math.abs(ddy) > Math.abs(ddx)) { dead = true; return; }
      if (ddx > 12 && ddx > Math.abs(ddy) * 1.3) { on = true; el.classList.add('drag'); } else return;
    }
    dx = Math.max(0, Math.min(90, ddx - 12));
    el.style.transform = `translateX(${dx}px)`;
    if (sw) { sw.style.opacity = Math.min(1, dx / 55); sw.style.transform = `translateY(-50%) translateX(${-dx * 0.6}px) scale(${0.6 + Math.min(0.4, dx / 140)})`; }
    if (ev && ev.cancelable) ev.preventDefault();
  };
  const end = () => {
    if (on) {
      el.classList.remove('drag'); el.style.transform = '';
      if (sw) { sw.style.opacity = 0; sw.style.transform = ''; }
      if (dx >= 55) { try { navigator.vibrate && navigator.vibrate(15); } catch (e) {} mcwSetReply(mcwS.list.find(p => p.id === +el.dataset.mid)); }
    }
    on = false; dead = false; dx = 0;
  };
  el.addEventListener('touchstart', e => { const t = e.touches[0]; start(t.clientX, t.clientY, e.target); }, { passive: true });
  el.addEventListener('touchmove', e => { const t = e.touches[0]; move(t.clientX, t.clientY, e); }, { passive: false });
  el.addEventListener('touchend', end); el.addEventListener('touchcancel', end);
  el.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    start(e.clientX, e.clientY, e.target);
    const mv = ev => move(ev.clientX, ev.clientY);
    const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); end(); };
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
  });
}

function mcwSetReply(p) {
  if (!p) return; mcwS.reply = p;
  const q = { id: p.id, kind: p.kind, media: p.kind === 'reel' ? (p.thumb || '') : p.media, n: (p.images || []).length || 1, caption: String(p.caption || '').slice(0, 140), tag: p.tag, user: p.user };
  const bar = document.getElementById('mcwrbar'); if (!bar) return;
  const thumb = p.kind === 'text' ? (MCW_BGS.includes(p.tag) ? `<span class="qt mc-bg-${p.tag}">${esc(q.caption.slice(0, 30))}</span>` : '') : (q.media ? `<img src="${esc(q.media)}" alt="">` : '');
  bar.innerHTML = `${thumb}<div><b>↩️ Replying to ${esc(S.me && p.user.id === S.me.id ? 'yourself' : mcwName(p.user))}</b><span>${esc(q.caption || (p.kind === 'reel' ? '🎬 Video/Reel' : (q.n > 1 ? `📷 ${q.n} photos` : '📷 Photo')))}</span></div><button type="button" aria-label="Cancel reply" id="mcwrx">✕</button>`;
  bar.hidden = false; document.getElementById('mcwrx').onclick = mcwClearReply;
  const t = document.getElementById('mcwt'); if (t) t.focus();
  mcwCompH();
}
function mcwClearReply() { mcwS.reply = null; const bar = document.getElementById('mcwrbar'); if (bar) { bar.hidden = true; bar.innerHTML = ''; } mcwCompH(); }
function mcwCompH() { const t = document.querySelector('.mcw-tab'); const c = document.getElementById('mcwcomp'); if (t && c) t.style.setProperty('--mcw-comp', c.offsetHeight + 'px'); }

async function mcwGoto(id) {
  const el = document.querySelector(`#mcwfeed [data-mid="${id}"]`);
  if (el) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); return; }
  try { const d = await api('/post/' + id); if (d.post && typeof openPostSheet === 'function') openPostSheet(d.post); } catch (x) { toast(x.message || 'That post is gone'); }
}

async function mcwLoad(silent) {
  try {
    const scope = (typeof S !== 'undefined' && S.media?.scope) || 'all';
    const d = await api('/feed?kind=mix&scope=' + encodeURIComponent(scope));
    const got = (d.posts || []).slice().reverse();
    if (!silent || !mcwS.list.length) {
      mcwS.list = got;
      mcwS.more = (d.posts || []).length >= 50;
      if (typeof S !== 'undefined' && S.media) S.media.posts = d.posts || [];
      mcwDraw();
      return;
    }
    const have = new Map(mcwS.list.map(p => [p.id, p]));
    let added = 0;
    for (const p of got) {
      if (have.has(p.id)) {
        const o = have.get(p.id);
        o.likes = p.likes; o.comments = p.comments; o.liked = p.liked; o.reply = p.reply;
      } else { mcwS.list.push(p); added++; }
    }
    const ids = new Set(got.map(p => p.id));
    const minId = got.length ? got[0].id : 0;
    mcwS.list = mcwS.list.filter(p => p.id < minId || ids.has(p.id));
    mcwS.list.sort((a, b) => a.id - b.id);
    if (typeof S !== 'undefined' && S.media) S.media.posts = (d.posts || []);
    const f = document.getElementById('mcwfeed');
    const near = f && f.scrollHeight - f.scrollTop - f.clientHeight < 140;
    mcwDraw('keep');
    if (added && f && !near) mcwNewPill(added);
  } catch (x) {
    if (!silent) {
      const f = document.getElementById('mcwfeed');
      if (f) f.innerHTML = `<div class="mcw-empty">${esc(x.message)}</div>`;
    }
  }
}

function mcwNewPill() {
  const t = document.querySelector('.mcw-tab'); if (!t) return;
  let b = document.getElementById('mcwnew');
  if (!b) {
    b = document.createElement('button'); b.id = 'mcwnew'; b.className = 'mcw-new'; t.appendChild(b);
    b.onclick = () => { const f = document.getElementById('mcwfeed'); if (f) f.scrollTo({ top: f.scrollHeight, behavior: 'smooth' }); b.remove(); };
  }
  b.textContent = '⬇ New messages';
}

async function mcwOlder() {
  if (mcwS.loading || !mcwS.more || !mcwS.list.length) return;
  mcwS.loading = true;
  try {
    const d = await api('/feed?kind=mix&scope=all&before=' + mcwS.list[0].id);
    const got = (d.posts || []).slice().reverse();
    mcwS.more = (d.posts || []).length >= 50;
    mcwS.list = got.concat(mcwS.list);
    mcwDraw('older');
  } catch (x) { toast(x.message); }
  mcwS.loading = false;
}

async function mcwSend(e) {
  if (e) e.preventDefault();
  const t = document.getElementById('mcwt'); if (!t) return;
  const txt = t.value.trim(); if (!txt) return;
  const btn = document.getElementById('mcwsend'); if (btn) btn.disabled = true;
  const body = { kind: 'text', caption: txt, bg: '', visibility: mcwS.vis };
  if (mcwS.reply) body.reply_to = mcwS.reply.id;
  t.value = ''; t.style.height = '';
  try {
    await api('/post', { body });
    mcwClearReply();
    await mcwLoad(true);
    const f = document.getElementById('mcwfeed');
    if (f) f.scrollTo({ top: f.scrollHeight, behavior: 'smooth' });
  } catch (x) {
    toast(x.message);
    t.value = txt;
  }
  if (btn) btn.disabled = false;
}

function mcwVisBtn() {
  const b = document.getElementById('mcwvis');
  if (b) { b.textContent = mcwS.vis === 'public' ? '🌍' : '👥'; b.title = mcwS.vis === 'public' ? 'Everyone can see' : 'Friends only'; }
}

function mcwAttachMenu() {
  const v = sheet(`<h2>Share to Media Chat</h2>
    <div class="mgroup">
      <button class="mitem" data-mcwa="photo"><span style="font-size:20px">📸</span><span class="grow">Photos (images only, up to 10)</span><span class="chev">›</span></button>
      <button class="mitem" data-mcwa="link"><span style="font-size:20px">🎬</span><span class="grow">Instagram Reel / Video URL</span><span class="chev">›</span></button>
      <button class="mitem" data-mcwa="text"><span style="font-size:20px">Aa</span><span class="grow">Colored Text Card</span><span class="chev">›</span></button>
    </div>`);
  v.querySelector('[data-mcwa=photo]').onclick = () => { v.close(); (typeof mcNewPost === 'function' ? mcNewPost() : newPostSheet()); };
  v.querySelector('[data-mcwa=link]').onclick = () => {
    v.close();
    if (typeof S !== 'undefined') { S.media = S.media || {}; S.media.sub = 'feed'; }
    renderTab();
  };
  v.querySelector('[data-mcwa=text]').onclick = () => { v.close(); typeof mcTextPost === 'function' && mcTextPost(); };
}

window.mcwMount = function (m, headHtml) {
  m.innerHTML = `<div class="tab mcw-tab">${headHtml}
    <div class="scroll mcw-list" id="mcwfeed">${typeof SKEL === 'string' ? SKEL : ''}</div>
    <div id="mcwcomp" class="mcw-comp">
      <div class="mcw-emos" id="mcwemos" hidden>${MCW_EMOS.map(e => `<button type="button" data-me="${e}">${e}</button>`).join('')}</div>
      <div class="mcw-rbar" id="mcwrbar" hidden></div>
      <form class="composer" id="mcwform">
        <button type="button" class="cbtn plus" id="mcwplus" aria-label="Attach media">${IC.plus}</button>
        <div class="box">
          <textarea id="mcwt" rows="1" maxlength="1000" placeholder="Message Media Chat…" aria-label="Message"></textarea>
          <button type="button" class="mcw-emobtn" id="mcwemo" aria-label="Emoji">😊</button>
          <button type="button" class="mcw-vis" id="mcwvis" aria-label="Who can see"></button>
        </div>
        <button class="cbtn send" id="mcwsend" aria-label="Send">${IC.send}</button>
      </form>
    </div></div>`;
  mcwVisBtn();
  const plus = document.getElementById('mcwplus');
  if (plus) plus.onclick = mcwAttachMenu;
  const form = document.getElementById('mcwform');
  if (form) form.onsubmit = mcwSend;
  const visBtn = document.getElementById('mcwvis');
  if (visBtn) visBtn.onclick = () => {
    mcwS.vis = mcwS.vis === 'public' ? 'friends' : 'public';
    localStorage.setItem('mcw_vis', mcwS.vis);
    mcwVisBtn();
    toast(mcwS.vis === 'public' ? '🌍 Your messages: everyone can see' : '👥 Your messages: friends only');
  };
  const emoBtn = document.getElementById('mcwemo');
  const emoBar = document.getElementById('mcwemos');
  if (emoBtn && emoBar) {
    emoBtn.onclick = () => { emoBar.hidden = !emoBar.hidden; mcwCompH(); };
    emoBar.querySelectorAll('[data-me]').forEach(b => b.onclick = () => {
      const t = document.getElementById('mcwt');
      if (t) { t.value += b.dataset.me; t.focus(); t.oninput && t.oninput(); }
    });
  }
  const t = document.getElementById('mcwt');
  if (t) {
    t.oninput = () => { t.style.height = ''; t.style.height = Math.min(120, t.scrollHeight) + 'px'; mcwCompH(); };
    t.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !('ontouchstart' in window)) { e.preventDefault(); mcwSend(); } };
  }
  const f = document.getElementById('mcwfeed');
  if (f) f.addEventListener('scroll', () => {
    if (f.scrollTop < 40) mcwOlder();
    const nb = document.getElementById('mcwnew');
    if (nb && f.scrollHeight - f.scrollTop - f.clientHeight < 60) nb.remove();
  }, { passive: true });
  if (mcwS.reply) mcwSetReply(mcwS.reply);
  setTimeout(mcwCompH, 0);
  if (mcwS.list.length) { mcwDraw(); mcwLoad(true); } else mcwLoad(false);
};

setInterval(() => {
  if (typeof S !== 'undefined' && S.me && S.tab === 'media' && document.visibilityState === 'visible' && document.getElementById('mcwfeed') && !document.querySelector('.veil')) {
    mcwLoad(true);
  }
}, 6000);
