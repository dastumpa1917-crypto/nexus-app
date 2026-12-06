
'use strict';
/* ================= Nexus 2.8: MEDIA CHAT — multi-photo posts (carousel), text posts, threaded replies with swipe-to-reply (globals mc*) ================= */
(function () {
  const s = document.createElement('style');
  s.textContent = `
.mc-car{position:relative;background:#000;overflow:hidden}
.mc-track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.mc-track::-webkit-scrollbar{display:none}
.mc-track img{flex:0 0 100%;width:100%;max-height:70vh;object-fit:contain;scroll-snap-align:center;background:#000;display:block;aspect-ratio:4/5}
.mc-dots{position:absolute;left:0;right:0;bottom:10px;display:flex;justify-content:center;gap:5px;pointer-events:none}
.mc-dots i{width:6px;height:6px;border-radius:50%;background:#ffffff66;transition:all .2s}
.mc-dots i.on{background:#fff;width:16px;border-radius:9px}
.mc-cnt{position:absolute;top:10px;right:10px;background:#000a;color:#fff;font-size:12px;font-weight:800;padding:3px 9px;border-radius:999px;pointer-events:none}
.mc-text{margin:6px 12px 2px;border-radius:22px;padding:34px 22px;min-height:150px;display:flex;align-items:center;justify-content:center;text-align:center;color:#fff;font-weight:800;font-size:22px;line-height:1.3;white-space:pre-wrap;overflow-wrap:anywhere;font-family:"Space Grotesk","Plus Jakarta Sans",sans-serif;text-shadow:0 2px 10px #0005}
.mc-text.small{font-size:17px;font-weight:700}
.mc-bg-p{background:linear-gradient(135deg,#7C3AED,#DB2777)}.mc-bg-o{background:linear-gradient(135deg,#F59E0B,#EF4444)}.mc-bg-b{background:linear-gradient(135deg,#06B6D4,#3B82F6)}.mc-bg-g{background:linear-gradient(135deg,#10B981,#065F46)}.mc-bg-d{background:linear-gradient(135deg,#1F2937,#111827);border:1px solid #ffffff1a}
.mc-bgs{display:flex;gap:10px;margin:10px 0}.mc-bgs button{width:38px;height:38px;border-radius:50%;border:2px solid transparent}.mc-bgs button.on{border-color:#fff;box-shadow:0 0 0 2px #8B5CF6}
.mc-thumbs{display:flex;gap:8px;overflow-x:auto;padding:4px 0 8px}.mc-thumbs .th{position:relative;flex:none;width:84px;height:104px;border-radius:12px;overflow:hidden;background:#000}.mc-thumbs .th img{width:100%;height:100%;object-fit:cover}
.mc-thumbs .th button{position:absolute;top:4px;right:4px;width:22px;height:22px;border-radius:50%;border:0;background:#000b;color:#fff;font-size:12px}
.mc-thumbs .add{flex:none;width:84px;height:104px;border-radius:12px;border:2px dashed #ffffff33;background:#ffffff08;color:#fff;font-weight:800;font-size:13px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
.pgrid .mc-tt{width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:8px;font-size:12px;font-weight:800;color:#fff;text-align:center;overflow:hidden}
/* replies (chat-like thread) */
.mc-rs{display:flex;flex-direction:column;gap:6px;min-height:120px;max-height:56vh;overflow-y:auto;padding:4px 2px 8px}
.mc-r{display:flex;gap:8px;align-items:flex-end;touch-action:pan-y;transition:transform .15s;position:relative}
.mc-r.l2{margin-left:34px}
.mc-r.mine{flex-direction:row-reverse}
.mc-r .bb{max-width:78%;background:#1C1B27;border:1px solid #ffffff12;border-radius:18px;border-bottom-left-radius:6px;padding:7px 12px 6px;color:#ECEBF5}
.mc-r.mine .bb{background:linear-gradient(135deg,#6D28D9,#BE185D);border:0;border-bottom-left-radius:18px;border-bottom-right-radius:6px;color:#fff}
.mc-r .nm{font-size:12px;font-weight:800;color:#c4b5fd}.mc-r.mine .nm{display:none}
.mc-r .tx{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.35;font-size:14.5px}
.mc-r .mt{display:flex;gap:10px;font-size:11px;color:#ffffff88;margin-top:2px}.mc-r .mt button{background:none;border:0;color:#ffffffaa;font-weight:800;font-size:11px;padding:0}
.mc-q{border-left:3px solid #A78BFA;background:#ffffff10;border-radius:8px;padding:4px 8px;margin:2px 0 4px;font-size:12px;color:#ffffffbb;max-height:3.2em;overflow:hidden}
.mc-q b{display:block;color:#c4b5fd;font-size:11px}
.mc-r .sw{position:absolute;left:-28px;top:50%;transform:translateY(-50%);opacity:0;font-size:18px}
.mc-rbar{display:flex;align-items:center;gap:8px;background:#ffffff0d;border-left:3px solid #A78BFA;border-radius:10px;padding:6px 10px;margin-top:6px;font-size:13px}
.mc-rbar span{flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.mc-rbar button{background:none;border:0;color:#fff;font-size:16px}
.mc-hint{font-size:11.5px;color:var(--dim,#888);text-align:center;margin:2px 0 6px}
`;
  document.head.appendChild(s);
})();
const MC_LABEL = 'Media Chat';
const MC_BGS = ['p', 'o', 'b', 'g', 'd'];
/* nav label + header title */
function mcLabels() {
  document.querySelectorAll('nav [data-tab=media] span, [data-tab=media] > span').forEach(s => { if (s.textContent === 'Media') s.textContent = MC_LABEL; });
}
new MutationObserver(() => mcLabels()).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
(function () {
  if (typeof renderMediaTab !== 'function') return; const o = renderMediaTab;
  renderMediaTab = function (m) {
    const r = o.apply(this, arguments);
    try {
      const g = m.querySelector('.phead .grow'); if (g && /Media/.test(g.textContent)) g.textContent = MC_LABEL;
      const ph = m.querySelector('.phead');
      if (ph && !ph.querySelector('#mctxt')) { const b = document.createElement('button'); b.className = 'iconbtn'; b.id = 'mctxt'; b.setAttribute('aria-label', 'Text post'); b.title = 'Text post'; b.innerHTML = '<span style="font-weight:900;font-size:16px;font-family:Space Grotesk,sans-serif">Aa</span>'; b.onclick = mcTextPost; ph.appendChild(b); }
      const np = m.querySelector('#newpost'); if (np) np.onclick = mcNewPost;
    } catch (e) {}
    return r;
  };
})();
/* ---------- post cards: text card + multi-photo carousel ---------- */
(function () {
  if (typeof postCard !== 'function') return; const o = postCard;
  postCard = function (p) {
    if (p && p.kind === 'text') {
      const h = o({ ...p, kind: 'photo', media: '', caption: '' });
      const bg = MC_BGS.includes(p.tag) ? p.tag : 'p';
      return h.replace(/<div class="post-img"[\s\S]*?<span class="bigheart">/, `<div class="post-img" data-dbl="${p.id}" style="background:none"><div class="mc-text mc-bg-${bg} ${p.caption.length > 140 ? 'small' : ''}">${linkify(p.caption)}</div><span class="bigheart">`)
        .replace(/<button data-dl="[^"]*"[^>]*>[\s\S]*?<\/button>/, '');
    }
    const h = o.apply(this, arguments);
    if (p && Array.isArray(p.images) && p.images.length > 1) {
      const n = p.images.length;
      return h.replace(/<img src="[^"]*" alt="[^"]*" loading="lazy">/, `<div class="mc-car" data-car="${p.id}"><div class="mc-track">${p.images.map((u, i) => `<img src="${esc(u)}" alt="photo ${i + 1} of ${n}" loading="lazy" data-ci="${i}">`).join('')}</div><div class="mc-dots">${p.images.map((u, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div><span class="mc-cnt">1/${n}</span></div>`);
    }
    return h;
  };
})();
(function () { // grid view: text tile
  if (typeof drawFeed !== 'function') return; const o = drawFeed;
  drawFeed = function () { const r = o.apply(this, arguments); try { if (S.media && S.media.grid && S.media.posts) S.media.posts.filter(p => p.kind === 'text').forEach(p => { const b = document.querySelector(`#feed [data-ph="${p.id}"]`); if (b) b.innerHTML = `<div class="mc-tt mc-bg-${MC_BGS.includes(p.tag) ? p.tag : 'p'}">${esc(p.caption.slice(0, 90))}</div>`; }); } catch (e) {} return r; };
})();
document.addEventListener('scroll', e => {
  const t = e.target; if (!t.classList || !t.classList.contains('mc-track')) return;
  const i = Math.round(t.scrollLeft / Math.max(1, t.clientWidth)); const car = t.parentNode;
  car.querySelectorAll('.mc-dots i').forEach((d, k) => d.classList.toggle('on', k === i)); const c = car.querySelector('.mc-cnt'); if (c) c.textContent = (i + 1) + '/' + t.children.length;
}, true);
let mcTapT = null;
document.addEventListener('click', e => {
  const im = e.target.closest('.mc-car img'); if (!im) return;
  if (mcTapT) { clearTimeout(mcTapT); mcTapT = null; return; } // double tap = like (handled by the post)
  mcTapT = setTimeout(() => { mcTapT = null; const list = [...im.parentNode.querySelectorAll('img')].map(x => x.getAttribute('src')); if (typeof nxvPhotos === 'function') nxvPhotos(list, +im.dataset.ci || 0); }, 320);
}, true);
/* ---------- new photo post (images only, up to 10) ---------- */
function mcPickImages() {
  return new Promise(res => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.multiple = true; i.nxcPass = true; let done = false; const fin = v => { if (!done) { done = true; res(v); } }; i.onchange = () => fin([...i.files].filter(f => /^image\//.test(f.type))); i.addEventListener('cancel', () => fin([])); (typeof nxcOrigClick === 'function' ? nxcOrigClick : HTMLInputElement.prototype.click).call(i); });
}
async function mcNewPost() {
  let files = [];
  const first = await mcPickImages(); if (!first.length) return; files = first.slice(0, 10);
  if (first.length > 10) toast('Max 10 photos — kept the first 10');
  let vis = 'friends';
  const v = sheet(`<h2>New photo post</h2><div class="mc-thumbs" id="mcth"></div>
    <textarea class="in" id="mccap" maxlength="1000" placeholder="Write a caption… (optional)"></textarea>
    <label class="f">Who can see it?</label><div class="seg"><button data-v="friends" class="on">👥 Friends only</button><button data-v="public">🌍 Everyone</button></div>
    <p class="note">Photos only (up to 10). Swipe to see them all.</p><div class="err" id="mcerr"></div><button class="btn full" id="mcgo">Share post</button>`);
  const urls = new Map();
  const draw = () => {
    const th = $('#mcth', v); if (!th) return;
    th.innerHTML = files.map((f, i) => { if (!urls.has(f)) urls.set(f, URL.createObjectURL(f)); return `<div class="th"><img src="${urls.get(f)}" alt="photo ${i + 1}"><button data-rm="${i}" aria-label="Remove">✕</button></div>`; }).join('') + (files.length < 10 ? `<button class="add" id="mcadd"><span style="font-size:22px">＋</span>Add (${files.length}/10)</button><button class="add" id="mccam"><span style="font-size:22px">📷</span>Camera</button>` : '');
    th.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { files.splice(+b.dataset.rm, 1); draw(); });
    const a = $('#mcadd', th); if (a) a.onclick = async () => { const more = await mcPickImages(); files = files.concat(more).slice(0, 10); draw(); };
    const c = $('#mccam', th); if (c) c.onclick = async () => { const f = typeof nxcPick === 'function' ? await nxcPick({ img: true }) : null; if (f) { files.push(f); files = files.slice(0, 10); draw(); } };
  };
  draw();
  v.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { vis = b.dataset.v; v.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', x === b)); });
  $('#mcgo', v).onclick = async () => {
    if (!files.length) return $('#mcerr', v).textContent = 'Add at least one photo';
    const btn = $('#mcgo', v); btn.disabled = true; $('#mcerr', v).textContent = '';
    try {
      const up = []; for (let i = 0; i < files.length; i++) { btn.textContent = `Uploading ${i + 1}/${files.length}…`; up.push(await uploadImage(files[i], 1440)); }
      await api('/post', { body: { kind: 'photo', media: up[0], images: up, caption: $('#mccap', v).value, visibility: vis } });
      v.close(); toast(files.length > 1 ? `Posted ${files.length} photos! 📸` : 'Posted! 📸'); S.media.posts = null; if (S.tab === 'media' || S.tab === 'profile') renderTab();
    } catch (x) { $('#mcerr', v).textContent = x.message; btn.disabled = false; btn.textContent = 'Share post'; }
  };
}
/* ---------- text post ---------- */
function mcTextPost() {
  let vis = 'friends', bg = 'p';
  const v = sheet(`<h2>Text post</h2><div class="mc-text mc-bg-p" id="mctp" style="margin:0 0 8px;min-height:120px">Your words here ✍️</div>
    <textarea class="in" id="mctx" maxlength="1000" placeholder="What's on your mind?"></textarea>
    <div class="mc-bgs">${MC_BGS.map(k => `<button class="mc-bg-${k} ${k === bg ? 'on' : ''}" data-bg="${k}" aria-label="Background ${k}"></button>`).join('')}</div>
    <label class="f">Who can see it?</label><div class="seg"><button data-v="friends" class="on">👥 Friends only</button><button data-v="public">🌍 Everyone</button></div>
    <div class="err" id="mcterr"></div><button class="btn full" id="mctgo">Post</button>`);
  const pv = $('#mctp', v), tx = $('#mctx', v);
  tx.oninput = () => { pv.textContent = tx.value || 'Your words here ✍️'; pv.classList.toggle('small', tx.value.length > 140); };
  v.querySelectorAll('[data-bg]').forEach(b => b.onclick = () => { bg = b.dataset.bg; v.querySelectorAll('[data-bg]').forEach(x => x.classList.toggle('on', x === b)); pv.className = 'mc-text mc-bg-' + bg + (tx.value.length > 140 ? ' small' : ''); });
  v.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { vis = b.dataset.v; v.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', x === b)); });
  $('#mctgo', v).onclick = async () => {
    const t = tx.value.trim(); if (!t) return $('#mcterr', v).textContent = 'Write something first';
    const btn = $('#mctgo', v); btn.disabled = true;
    try { await api('/post', { body: { kind: 'text', caption: t, bg, visibility: vis } }); v.close(); toast('Posted! ✍️'); S.media.posts = null; if (S.tab === 'media') renderTab(); }
    catch (x) { $('#mcterr', v).textContent = x.message; btn.disabled = false; }
  };
  setTimeout(() => tx.focus(), 200);
}
/* ---------- replies: chat-like thread, swipe right on a reply to quote it, nested 2 levels ---------- */
commentsSheet = async function (p, onChange) {
  const v = sheet(`<h2>Replies</h2><div class="mc-hint">Swipe a reply → to answer it</div><div class="mc-rs" id="cms">${SKEL || ''}</div>
    <div id="mcrb"></div>
    <form id="cmf" class="composer" style="padding:8px 0 0;background:none"><div class="box"><textarea id="cmt" rows="1" maxlength="500" placeholder="Reply…" aria-label="Reply"></textarea></div><button class="cbtn send" aria-label="Send reply">${IC.send}</button></form>`);
  let data, quote = null;
  const byId = id => data.comments.find(c => c.id === id);
  const setQuote = c => {
    quote = c; const rb = $('#mcrb', v); if (!rb) return;
    rb.innerHTML = c ? `<div class="mc-rbar"><span>↩️ Replying to <b>${esc(c.user.display_name)}</b>: ${esc(c.body.slice(0, 60))}</span><button type="button" aria-label="Cancel reply">✕</button></div>` : '';
    if (c) { rb.querySelector('button').onclick = () => setQuote(null); $('#cmt', v).focus(); }
  };
  const row = cm => {
    const mine = cm.user.id === S.me.id; const q = cm.quote_id ? byId(cm.quote_id) : null;
    return `<div class="mc-r ${cm.parent_id ? 'l2' : ''} ${mine ? 'mine' : ''}" data-rid="${cm.id}"><span class="sw">↩️</span>${avatar({ ...cm.user, status: 'offline' }, 28, false)}
      <div class="bb"><div class="nm">${esc(cm.user.display_name)}</div>${q ? `<div class="mc-q"><b>${esc(q.user.display_name)}</b>${esc(q.body.slice(0, 90))}</div>` : cm.quote_id ? '<div class="mc-q">Reply deleted</div>' : ''}<div class="tx">${linkify(cm.body)}</div>
      <div class="mt"><span>${ago(cm.created_at)}</span><button data-rq="${cm.id}">Reply</button>${mine || p.user.id === S.me.id ? `<button data-cdel="${cm.id}">Delete</button>` : `<button data-crep="${cm.id}" data-cu="${cm.user.id}">Report</button>`}</div></div></div>`;
  };
  const draw = (scroll) => {
    const c = $('#cms', v); if (!c) return;
    // order: each top-level reply followed by its replies (2 levels)
    const tops = data.comments.filter(x => !x.parent_id || !byId(x.parent_id)); const out = [];
    for (const t of tops) { out.push(t); data.comments.filter(x => x.parent_id === t.id && x !== t).forEach(x => out.push(x)); }
    c.innerHTML = out.length ? out.map(row).join('') : '<div class="empty">No replies yet. Start the chat!</div>';
    c.querySelectorAll('[data-rq]').forEach(b => b.onclick = () => setQuote(byId(+b.dataset.rq)));
    c.querySelectorAll('[data-cdel]').forEach(b => b.onclick = async () => { try { await api(`/comment/${b.dataset.cdel}/delete`, { body: {} }); data.comments = data.comments.filter(x => x.id !== +b.dataset.cdel); p.comments = Math.max(0, p.comments - 1); draw(); onChange && onChange(); } catch (x) { toast(x.message); } });
    c.querySelectorAll('[data-crep]').forEach(b => b.onclick = () => reportContent({ comment_id: +b.dataset.crep, user_id: +b.dataset.cu, post_id: p.id }));
    c.querySelectorAll('.mc-r').forEach(r => { // swipe right to reply
      let x0 = null, y0 = 0, dx = 0;
      r.addEventListener('pointerdown', e => { if (e.target.closest('button,a')) return; x0 = e.clientX; y0 = e.clientY; dx = 0; });
      r.addEventListener('pointermove', e => { if (x0 === null) return; dx = e.clientX - x0; if (Math.abs(e.clientY - y0) > 30) { x0 = null; r.style.transform = ''; return; } if (dx > 0) { r.style.transform = `translateX(${Math.min(70, dx)}px)`; r.querySelector('.sw').style.opacity = Math.min(1, dx / 60); } });
      const end = () => { if (x0 === null) return; x0 = null; r.style.transform = ''; r.querySelector('.sw').style.opacity = 0; if (dx > 55) { setQuote(byId(+r.dataset.rid)); if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) {} } };
      r.addEventListener('pointerup', end); r.addEventListener('pointercancel', end); r.addEventListener('pointerleave', end);
    });
    if (scroll) c.scrollTop = c.scrollHeight;
  };
  try { data = await api('/post/' + p.id); draw(true); } catch (x) { const c = $('#cms', v); if (c) c.innerHTML = `<div class="empty">${esc(x.message)}</div>`; return; }
  $('#cmf', v).onsubmit = async e => {
    e.preventDefault(); const t = $('#cmt', v); const body = t.value.trim(); if (!body) return; t.value = '';
    try { const d = await api(`/post/${p.id}/comment`, { body: { body, quote_id: quote ? quote.id : undefined } }); data.comments.push(d.comment); p.comments++; setQuote(null); draw(true); onChange && onChange(); }
    catch (x) { toast(x.message); t.value = body; }
  };
};
