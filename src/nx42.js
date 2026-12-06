/* Nexus v40 (NX40AP): 🎵 Autoplay + "Up next" + ❤️ Like + ➕ Add to my playlist on the now-playing mini bar, popup and Up next rows.
   Works for YouTube (IFrame ENDED state), Nexus songs, Audius and Originals. The server picks similar songs (same artist / language / mood;
   your playlists + liked songs, Nexus songs, Hits and Originals first; YouTube only from the 24 h shared cache or one capped cached search).
   Mini bar rule kept: no visible video, only cover, title, singer and controls. Namespace NX40AP / nx40ap*. */
(function () {
  if (window.NX40AP) return; const A = window.NX40AP = { up: [], ui: 0, key: '', liked: new Set(), likedAt: 0, hist: [], busy: false, fetching: '' };
  try { A.hist = JSON.parse(sessionStorage.getItem('nx40_hist') || '[]'); } catch (e) {}
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const tst = m => { try { toast(m); } catch (e) {} };
  A.on = () => localStorage.getItem('nx40_ap') !== '0' && !(window.NX40LT && NX40LT.joined);
  const css = document.createElement('style');
  css.textContent = `.nx40mb{display:flex;align-items:center;gap:2px;flex:none}
.nx40mb button,.nx40row button.nx40b{background:none;border:0;color:inherit;font-size:17px;padding:6px 5px;cursor:pointer;line-height:1}
.nxmu-mini.dot .nx40mb,.nxmu-mini.dot .nx40un{display:none!important}
.nx40un{display:block;font-size:11px;opacity:.72;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px}
.nx40pop{margin:12px 16px 4px;display:flex;flex-direction:column;gap:8px}
.nx40acts{display:flex;gap:8px;flex-wrap:wrap}
.nx40acts button{flex:1;min-width:0;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.08);color:inherit;border-radius:14px;padding:9px 8px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}
.nx40acts button.on{background:linear-gradient(135deg,#8B5CF6,#EC4899);border-color:transparent}
.nx40uph{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:800;opacity:.9;margin-top:4px}.nx40uph .grow{flex:1}
.nx40uph button{border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);color:inherit;border-radius:999px;padding:5px 11px;font:inherit;font-size:12px;font-weight:700;cursor:pointer}
.nx40row{display:flex;align-items:center;gap:10px;padding:7px 8px;border-radius:14px;background:rgba(255,255,255,.06);cursor:pointer}
.nx40row.first{background:rgba(139,92,246,.22);border:1px solid rgba(139,92,246,.45)}
.nx40row img,.nx40row .ph{width:42px;height:42px;border-radius:9px;object-fit:cover;flex:none;background:#222;display:grid;place-items:center}
.nx40row .tt{flex:1;min-width:0}.nx40row .tt b,.nx40row .tt small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nx40row .tt small{opacity:.7;font-size:12px}
.nx40off{font-size:12px;opacity:.7;padding:4px 2px}`;
  document.head.appendChild(css);

  // ---------- what is playing now ----------
  const X = () => window.NXYT, M = () => window.NXMU;
  function ytLast() { const x = X(); if (!x) return true; if (x.cur && x.cur.ids) return true; return !(x.ids && x.ids.length) || x.idx >= x.ids.length - 1; }
  function cur() {
    const x = X(), m = M();
    if (x && x.active) { let d = {}; try { d = x.player && x.player.getVideoData ? x.player.getVideoData() : {}; } catch (e) {} const v = d.video_id || x.vid; if (!v) return null; const mt = (x.meta && x.meta[v]) || {};
      return { t: 'y:' + v, v, kind: 'yt', title: d.title || mt.title || (x.cur && x.cur.ids ? x.cur.title : '') || '', artist: d.author || mt.author || (x.cur && x.cur.ids ? x.cur.author : '') || '', art: 'https://i.ytimg.com/vi/' + v + '/mqdefault.jpg', eng: 'yt', last: ytLast() }; }
    if (m && m.q && m.q[m.i]) { const t = m.q[m.i]; return { t: t.t, kind: 'audio', title: t.title, artist: t.artist, art: t.art_s || t.art, eng: 'mu', last: m.i + 1 >= m.q.length && m.repeat !== 'all' && !m.shuffle }; }
    return null;
  }
  A.cur = cur;
  function queueNext(c) { // the next song already in the current list (not autoplay)
    if (!c || c.last) return null; const x = X(), m = M();
    if (c.eng === 'yt' && x) { const v = x.ids[x.idx + 1]; if (!v) return null; const mt = x.meta[v] || {}; return { t: 'y:' + v, v, kind: 'yt', title: mt.title || 'Next song', artist: mt.author || '', art: 'https://i.ytimg.com/vi/' + v + '/mqdefault.jpg', q: 1 }; }
    if (c.eng === 'mu' && m) { const t = m.q[m.i + 1]; if (!t) return null; return { t: t.t, kind: 'audio', title: t.title, artist: t.artist, art: t.art_s || t.art, q: 1 }; }
    return null;
  }
  A.upNext = function () { const c = cur(); if (!c) return null; const q = queueNext(c); if (q) return q; if (!A.on()) return null; return A.key === c.t ? A.up[A.ui] || null : null; };

  // ---------- server: suggestions ----------
  async function fetchUp(c, force) {
    if (!c || (!force && A.key === c.t && A.up.length) || A.fetching === c.t) return;
    A.fetching = c.t;
    try {
      const qs = new URLSearchParams({ t: c.t, ti: (c.title || '').slice(0, 150), ar: (c.artist || '').slice(0, 90), x: A.hist.slice(-40).join(','), xt: (A.titles || []).slice(-12).join('|').slice(0, 900) });
      const d = await api('/v40/ap/next?' + qs.toString());
      const now = cur(); if (!now || now.t !== c.t) return;
      A.key = c.t; A.up = (d.next || []); A.ui = 0; paintAll();
    } catch (e) {} finally { A.fetching = ''; }
  }
  A.fetchUp = fetchUp;
  function remember(t, title) { if (title) { A.titles = (A.titles || []).filter(x => x !== title); A.titles.push(String(title).slice(0, 70)); if (A.titles.length > 20) A.titles = A.titles.slice(-20); } if (!t) return; A.hist = A.hist.filter(x => x !== t); A.hist.push(t); if (A.hist.length > 60) A.hist = A.hist.slice(-60); try { sessionStorage.setItem('nx40_hist', JSON.stringify(A.hist)); } catch (e) {} }
  function play(c) {
    if (!c) return false; remember(c.t, c.title);
    try {
      if (c.kind === 'audio') { const tr = c.full; if (!tr) return false; try { X() && X().active && X().close(); } catch (e) {} M().play([tr], 0); }
      else if (c.kind === 'song' && c.song && window.NXSG && NXSG.play) NXSG.play(c.song);
      else { const v = c.v || String(c.t).slice(2); X().open({ src: 'yt', id: 0, pid: 'ap:' + v, title: c.title, author: c.artist, ids: [v] }, 0, v); setTimeout(() => { try { if (X().mode === 'pop' && A.autoCollapse) X().collapse(); } catch (e) {} }, 400); }
      return true;
    } catch (e) { return false; }
  }
  A.playNext = async function (why) {
    if (A.busy) return; A.busy = true;
    try {
      const c = cur(); let n = c && A.key === c.t ? A.up[A.ui] : null;
      if (!n && c) { await fetchUp(c, true); n = A.up[A.ui]; }
      if (!n) { if (why === 'skip') tst('No similar song found right now'); return; }
      // the song ended in the mini bar → keep it in the mini bar (do not pop the big player open)
      A.autoCollapse = why === 'ended' && !document.getElementById('nxyt-pop') && !document.getElementById('nxmu-full');
      if (play(n)) { A.key = ''; A.up = []; if (why === 'ended') tst('▶️ Autoplay: ' + (n.title || '').slice(0, 40)); }
    } finally { setTimeout(() => { A.busy = false; }, 1200); }
  };

  // ---------- hooks: song ended / next pressed on the last song ----------
  function hookYt() {
    const x = X(); if (!x || x._nx40) return;
    const on = x.next; x.next = function () { if (ytLast() && A.on() && (x.rep || 'off') === 'off') return A.playNext('skip'); return on.apply(this, arguments); };
    x._nx40 = 1;
    setInterval(() => { const p = x.player; if (p && !p._nx40 && typeof p.addEventListener === 'function') { p._nx40 = 1; try { p.addEventListener('onStateChange', e => { if (e && e.data === 0) onEnded(); }); } catch (er) {} } }, 1000);
  }
  let endedAt = 0;
  function onEnded() { // YouTube IFrame state 0 = ENDED
    const x = X(); if (!x || !x.active || !A.on() || (x.rep || 'off') !== 'off') return;
    setTimeout(() => { if (Date.now() - endedAt < 4000) return; let st = -2; try { st = x.player.getPlayerState(); } catch (e) {} if (st !== 0 || !ytLast()) return; endedAt = Date.now(); A.playNext('ended'); }, 900);
  }
  A._ended = onEnded;
  function hookMu() {
    const m = M(); if (!m || m._nx40) return; m._nx40 = 1;
    const on = m.next; m.next = function (user) { if (A.on() && m.q.length && m.i + 1 >= m.q.length && m.repeat !== 'all' && m.repeat !== 'one' && !m.shuffle) return A.playNext(user ? 'skip' : 'ended'); return on.apply(this, arguments); };
  }

  // ---------- ❤️ Like / ➕ Add ----------
  async function loadLiked(force) { if (!force && Date.now() - A.likedAt < 60000) return; A.likedAt = Date.now(); try { const d = await api('/v40/liked'); A.liked = new Set(d.ids || []); paintAll(); } catch (e) {} }
  A.loadLiked = loadLiked;
  A.isLiked = t => !!t && A.liked.has(t);
  A.like = async function (c) {
    if (!c || !c.t) return; const on = !A.liked.has(c.t);
    try { await api('/v40/like', { body: { track: c.t, on } }); if (on) A.liked.add(c.t); else A.liked.delete(c.t);
      try { const m = M(); if (m && m.liked && /^[ao]:/.test(c.t)) { if (on) m.liked.add(c.t); else m.liked.delete(c.t); if (m.cache) m.cache.liked = null; } } catch (e) {}
      tst(on ? '❤️ Added to Liked songs' : 'Removed from Liked songs'); paintAll(); } catch (e) { tst(e.message); }
  };
  A.add = async function (c) {
    if (!c || !c.t) return; if (!window.NXUPL || !NXUPL.add) return tst('Playlists are loading, try again');
    if (c.t.startsWith('y:')) { try { await api('/v40/yt/know', { body: { v: c.t.slice(2) } }); } catch (e) {} }
    NXUPL.add(c.t, c.title);
  };

  // ---------- UI: mini bars ----------
  const heart = t => A.isLiked(t) ? '❤️' : '🤍';
  function paintMini(mini, eng) {
    if (!mini || mini.style.display === 'none') return; const c = cur(); if (!c || c.eng !== eng) return;
    let mb = mini.querySelector('.nx40mb');
    if (!mb) { mb = document.createElement('span'); mb.className = 'nx40mb'; mb.innerHTML = '<button data-nx40="like" aria-label="Like">🤍</button><button data-nx40="add" aria-label="Add to my playlist">➕</button>'; const pp = mini.querySelector('[data-a="prev"], .pp'); if (pp) mini.insertBefore(mb, pp); else mini.appendChild(mb);
      mb.addEventListener('click', e => { const b = e.target.closest('[data-nx40]'); if (!b) return; e.stopPropagation(); e.preventDefault(); const c2 = cur(); if (b.dataset.nx40 === 'like') A.like(c2); else A.add(c2); }); }
    const hb = mb.querySelector('[data-nx40=like]'); const hv = heart(c.t); if (hb.textContent !== hv) hb.textContent = hv;
    const mt = mini.querySelector('.nxmu-mt'); if (mt) { const n = A.upNext(); let un = mt.querySelector('.nx40un'); const lt = window.NX40LT && NX40LT.joined; const ln = lt && NX40LT.st ? (NX40LT.st.queue || []).find(x => x.i === NX40LT.st.idx + 1) : null;
      const txt = lt ? '🎧 Listen together' + (ln ? ' · next: ' + ln.title : '') : n ? 'Up next: ' + n.title + (n.artist ? ' · ' + n.artist : '') : (A.on() ? '' : 'Autoplay off');
      if (txt) { if (!un) { un = document.createElement('small'); un.className = 'nx40un'; mt.appendChild(un); } if (un.textContent !== txt) un.textContent = txt; } else if (un) un.remove(); }
  }
  // ---------- UI: popup / full player ----------
  function rowHtml(n, i) { return `<div class="nx40row ${i === 0 ? 'first' : ''}" data-up="${i}">${n.art ? `<img src="${h(n.art)}" alt="" loading="lazy">` : '<span class="ph">🎵</span>'}<span class="tt"><b>${h(n.title)}</b><small>${h(n.artist || '')}${n.why && n.why.length ? ' · same ' + h(n.why[0]) : ''}</small></span><button class="nx40b" data-ul="${i}" aria-label="Like">${heart(n.t)}</button><button class="nx40b" data-ua="${i}" aria-label="Add to my playlist">➕</button></div>`; }
  function paintPop(f) {
    if (!f) return; const c = cur(); if (!c) return;
    let box = f.querySelector('.nx40pop');
    if (!box) { box = document.createElement('div'); box.className = 'nx40pop'; const anchor = f.querySelector('.nxmu-f2'); if (anchor) anchor.after(box); else { const b = f.querySelector('.nxyt-body, .nxmu-fbody') || f; b.appendChild(box); }
      box.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button, .nx40row'); if (!b) return; const c2 = cur(); const list = shownList();
        if (b.dataset.a === 'like') A.like(c2); else if (b.dataset.a === 'add') A.add(c2);
        else if (b.dataset.a === 'ap') { localStorage.setItem('nx40_ap', A.on() ? '0' : '1'); tst(A.on() ? '🔁 Autoplay ON' : 'Autoplay OFF'); if (A.on()) fetchUp(cur(), false); paintAll(); }
        else if (b.dataset.a === 'skip') { const q = queueNext(c2); if (q) { if (c2.eng === 'yt') X().next(); else M().next(true); } else A.playNext('skip'); }
        else if (b.dataset.a === 'other') { if (A.up.length > 1) { A.ui = (A.ui + 1) % A.up.length; paintAll(); } else fetchUp(c2, true); }
        else if (b.dataset.ul != null) A.like(list[+b.dataset.ul]); else if (b.dataset.ua != null) A.add(list[+b.dataset.ua]);
        else if (b.dataset.up != null) { const n = list[+b.dataset.up]; if (!n) return; if (n.q) { if (c2.eng === 'yt') X().next(); else M().next(true); } else { A.ui = A.up.indexOf(n); A.playNext('skip'); } } }); }
    const list = shownList(); const q = queueNext(c);
    const sig = [c.t, A.isLiked(c.t), A.on(), A.ui, list.map(n => n.t + A.isLiked(n.t)).join(',')].join('|'); if (box._sig === sig) return; box._sig = sig;
    box.innerHTML = `<div class="nx40acts"><button data-a="like" class="${A.isLiked(c.t) ? 'on' : ''}">${heart(c.t)} ${A.isLiked(c.t) ? 'Liked' : 'Like'}</button><button data-a="add">➕ Add to my playlist</button><button data-a="ap" class="${A.on() ? 'on' : ''}">🔁 Autoplay ${A.on() ? 'ON' : 'OFF'}</button></div>
      <div class="nx40uph"><span class="grow">⏭ Up next${q ? '' : A.on() ? ' · similar songs' : ''}</span>${list.length ? '<button data-a="skip">Skip ⏭</button>' : ''}${!q && A.on() ? '<button data-a="other">🔀 Another</button>' : ''}</div>
      ${list.length ? list.map(rowHtml).join('') : `<div class="nx40off">${A.on() ? 'Finding a similar song…' : 'Autoplay is off. The music stops when this song ends.'}</div>`}`;
  }
  function shownList() { const c = cur(); if (!c) return []; const q = queueNext(c); if (q) return [q]; if (!A.on() || A.key !== c.t) return []; return A.up.slice(A.ui).concat(A.up.slice(0, A.ui)).slice(0, 3); }
  function paintAll() {
    try { paintMini(document.getElementById('nxyt-mini'), 'yt'); } catch (e) {}
    try { paintMini(document.getElementById('nxmu-mini'), 'mu'); } catch (e) {}
    try { const x = X(); paintPop(x && x.active ? document.getElementById('nxyt-pop') : null); } catch (e) {}
    try { paintPop(document.getElementById('nxmu-full')); } catch (e) {}
  }
  A.paint = paintAll;
  // ---------- loop: track changes → fetch suggestions; keep UI painted ----------
  let lastT = '';
  setInterval(() => {
    if (typeof S === 'undefined' || !S.me) return; hookYt(); hookMu();
    const c = cur();
    if (c && c.t !== lastT) { lastT = c.t; remember(c.t, c.title); loadLiked(false); }
    else if (c && c.title && !(A.titles || []).includes(String(c.title).slice(0, 70))) remember('', c.title);
    if (c && c.last && A.on()) fetchUp(c, false);
    paintAll();
  }, 1200);
  // music screen "❤️ Liked" tab: point to the Liked songs playlist (YouTube songs too)
  new MutationObserver(() => {
    const slot = document.querySelector('#nxmu .nxmu-tabs button.on[data-t="liked"]'); if (!slot) return;
    const body = document.getElementById('nxmubody'); if (!body || body.querySelector('.nx40lk')) return;
    const tabs = body.querySelector('.nxmu-tabs'); if (!tabs) return;
    const card = document.createElement('button'); card.className = 'nx40lk nx40row'; card.style.margin = '6px 12px 10px'; card.style.width = 'calc(100% - 24px)'; card.style.border = '0'; card.style.color = 'inherit';
    card.innerHTML = '<span class="ph" style="background:linear-gradient(135deg,#8B5CF6,#EC4899)">❤️</span><span class="tt"><b>Liked songs</b><small>All songs you ❤️, YouTube too · 🔒 private</small></span><span>›</span>';
    card.onclick = async () => { let d; try { d = await api('/v40/liked'); } catch (e) { return tst(e.message); } if (!d.playlist) return tst('Tap ❤️ on a playing song to start your Liked songs'); const b = document.querySelector('#nxmu .nxmu-tabs button[data-t="mypl"]'); if (b) b.click(); setTimeout(() => { try { NXUPL.openPl(d.playlist); } catch (e) {} }, 350); };
    tabs.after(card);
  }).observe(document.body, { childList: true, subtree: true });
})();
