/* Nexus v40 (NX40LT): 🎧 Listen together — everyone in a server who taps Join hears the same song at the same moment, with a shared queue.
   Uses the one official YouTube player (mini bar rule kept). Namespace NX40LT. */
(function () {
  if (window.NX40LT) return; const L = window.NX40LT = { sid: 0, joined: false, st: null, at: 0, lastV: '', durSent: -1, endSent: -1, panelSt: {} };
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const tst = m => { try { toast(m); } catch (e) {} };
  const css = document.createElement('style');
  css.textContent = `.nx40lt-card{display:flex;align-items:center;gap:10px;margin:8px 10px;padding:10px;border-radius:16px;background:linear-gradient(135deg,rgba(139,92,246,.28),rgba(34,211,238,.16));border:1px solid rgba(255,255,255,.16);cursor:pointer;color:inherit;width:calc(100% - 20px);text-align:left;font:inherit}
.nx40lt-card .cv{width:44px;height:44px;border-radius:10px;object-fit:cover;background:#222;display:grid;place-items:center;font-size:22px;flex:none}
.nx40lt-card .tt{flex:1;min-width:0}.nx40lt-card .tt b,.nx40lt-card .tt small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nx40lt-card small{opacity:.75;font-size:12px}
.nx40lt-card .go{padding:7px 12px;border-radius:999px;background:linear-gradient(135deg,#8B5CF6,#EC4899);font-weight:800;font-size:12px;white-space:nowrap}
.nx40lt .np{display:flex;gap:12px;align-items:center;margin:6px 0 10px}.nx40lt .np img{width:72px;height:72px;border-radius:14px;object-fit:cover}
.nx40lt .ls{display:flex;gap:4px;flex-wrap:wrap;margin:6px 0 10px}.nx40lt .ls span{font-size:12px;padding:3px 8px;border-radius:999px;background:rgba(255,255,255,.08)}
.nx40lt .ctl{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}.nx40lt .ctl button{flex:1}
.nx40lt .q{display:flex;align-items:center;gap:10px;padding:6px 4px}.nx40lt .q img{width:40px;height:40px;border-radius:8px;object-fit:cover}.nx40lt .q .tt{flex:1;min-width:0}.nx40lt .q b,.nx40lt .q small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nx40lt .q small{opacity:.7;font-size:12px}
.nx40lt .q.cur{background:rgba(139,92,246,.18);border-radius:12px}.nx40lt .q button{background:none;border:0;color:inherit;font-size:16px;cursor:pointer}
.nx40lt .res{max-height:240px;overflow:auto}`;
  document.head.appendChild(css);
  const X = () => window.NXYT;
  async function get(sid) { const d = await api('/v40/lt/' + sid); L.panelSt[sid] = d; if (sid === L.sid) { L.st = d; L.at = Date.now(); } return d; }
  async function post(path, body) { const d = await api('/v40/lt/' + L.sid + (path ? '/' + path : ''), { body: body || {} }); L.st = d; L.at = Date.now(); L.panelSt[L.sid] = d; return d; }
  L.join = async function (sid) {
    if (L.joined && L.sid !== sid) await L.leave(true);
    L.sid = sid; try { await post('join'); L.joined = true; tst('🎧 Joined Listen together'); sync(true); paintAll(); } catch (e) { tst(e.message); }
  };
  L.leave = async function (quiet) {
    const sid = L.sid; L.joined = false; try { await api('/v40/lt/' + sid + '/leave', { body: {} }); } catch (e) {}
    try { if (X() && X().active && X().cur && String(X().cur.pid || '').startsWith('lt:')) X().close(); } catch (e) {}
    L.lastV = ''; if (!quiet) tst('Left Listen together'); paintAll();
  };
  // ---------- sync engine ----------
  function playerPos() { try { return (X().player.getCurrentTime() || 0) * 1000; } catch (e) { return 0; } }
  async function sync(force) {
    if (!L.joined) return; const x = X(); if (!x) return;
    if (force || Date.now() - L.at > 6000) { try { await get(L.sid); } catch (e) {} }
    const st = L.st; if (!st || !L.joined) return;
    if (!st.joined) { try { await post('ping'); } catch (e) {} }
    const pl = st.playing;
    if (!pl) { if (x.active && L.lastV) { try { x.player.pauseVideo(); } catch (e) {} } return; }
    const want = pl.paused_pos != null ? pl.paused_pos : (Date.now() - (st.now - pl.pos) - (Date.now() - L.at) * 0) ; // server pos at fetch + time since fetch
    const pos = pl.paused_pos != null ? pl.paused_pos : pl.pos + (Date.now() - L.at);
    const curV = (x.active && x.vid) || '';
    if (curV !== pl.v || !x.active) {
      if (L.lastV === pl.v && x.active && Date.now() - (L.opening || 0) > 20000 && L.endSent !== pl.i) { L.endSent = pl.i; post('next', { from: pl.i, ended: true }).then(() => sync(true)).catch(() => {}); return; } // this song won't play here → move on
      if (L.lastV !== pl.v || !x.active) { L.lastV = pl.v; L.opening = Date.now(); x.open({ src: 'yt', id: 0, pid: 'lt:' + L.sid + ':' + pl.v, title: pl.title, author: pl.artist, ids: [pl.v] }, 0, pl.v); [700, 1600, 3200, 5000].forEach(t => setTimeout(() => { try { if (x.mode === 'pop' && L.joined) x.collapse(); } catch (e) {} }, t)); }
      return;
    }
    if (pos < 0) { try { x.player.pauseVideo(); } catch (e) {} return; }
    let ps = -1; try { ps = x.player.getPlayerState(); } catch (e) {}
    if (pl.paused_pos != null) { if (ps === 1) try { x.player.pauseVideo(); } catch (e) {} }
    else if (ps === 2 || ps === 5 || ps === -1) { try { x.player.playVideo(); } catch (e) {} }
    if (ps === 1 || ps === 2) { const d = Math.abs(playerPos() - pos); if (d > 3000) { try { x.player.seekTo(pos / 1000, true); } catch (e) {} } }
    try { const du = x.player.getDuration(); if (du > 10 && L.durSent !== pl.i) { L.durSent = pl.i; post('dur', { i: pl.i, d: Math.round(du * 1000) }).catch(() => {}); } } catch (e) {}
    if (ps === 0 && L.endSent !== pl.i) { L.endSent = pl.i; post('next', { from: pl.i, ended: true }).then(() => sync(true)).catch(() => {}); }
  }
  L.sync = sync;
  setInterval(() => { try { sync(false); } catch (e) {} }, 2000);
  setInterval(() => { if (L.joined) post('ping').catch(() => {}); }, 30000);
  // closing the YouTube player (✕) while joined = leave
  setInterval(() => { const x = X(); if (L.joined && x && !x.active && L.lastV && Date.now() - (L.opening || 0) > 8000) L.leave(true); }, 3000);
  if (typeof onEvent === 'function') { const o = onEvent; const nw = function (ev, d) { if (ev === 'lt40') { try { if (d && d.sid === L.sid) { L.at = 0; sync(true); paintSheet(); } else if (d && d.sid) get(d.sid).then(paintAll).catch(() => {}); } catch (e) {} return; } return o.apply(this, arguments); }; try { onEvent = nw; } catch (e) {} window.onEvent = nw; }
  // ---------- server panel card ----------
  function cardHtml(sid) {
    const d = L.panelSt[sid]; const me = L.joined && L.sid === sid; const pl = d && d.playing; const n = d ? d.listeners.length : 0;
    return `${pl ? `<img class="cv" src="${h(pl.art)}" alt="">` : '<span class="cv">🎧</span>'}<span class="tt"><b>🎧 Listen together</b><small>${pl ? h(pl.title) : 'Play music with everyone here'}${n ? ' · ' + n + ' listening' : ''}</small></span><span class="go">${me ? 'Open' : 'Join'}</span>`;
  }
  function paintCard() {
    if (typeof S === 'undefined' || !S.me || S.tab !== 'chat' || S.rail === 'home') return; const sid = Number(S.rail); if (!sid) return;
    const sc = document.querySelector('#panel > .scroll'); if (!sc) return;
    let c = sc.querySelector('.nx40lt-card'); if (!c) { c = document.createElement('button'); c.className = 'nx40lt-card'; c.type = 'button'; const inv = sc.querySelector('.invite-card'); if (inv) inv.after(c); else sc.prepend(c); c.onclick = async () => { if (!(L.joined && L.sid === sid)) await L.join(sid); openSheet(sid); }; c._h = ''; }
    const hv = cardHtml(sid); if (c._h !== hv) { c._h = hv; c.innerHTML = hv; }
    if (!L.panelSt[sid] || Date.now() - (L.panelSt[sid]._at || 0) > 20000) { L.panelSt[sid] = L.panelSt[sid] || null; get(sid).then(d => { d._at = Date.now(); paintCard(); }).catch(() => {}); if (L.panelSt[sid]) L.panelSt[sid]._at = Date.now(); else L.panelSt[sid] = { listeners: [], playing: null, _at: Date.now() }; }
  }
  let pt = 0; new MutationObserver(() => { if (pt) return; pt = requestAnimationFrame(() => { pt = 0; try { paintCard(); } catch (e) {} }); }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  // ---------- sheet ----------
  let sheetEl = null, sres = [];
  function sheetHtml() {
    const d = L.st || {}; const pl = d.playing; const me = (typeof S !== 'undefined' && S.me) ? S.me.id : 0;
    const ctl = pl && (me === d.host || pl.by === me);
    const up = (d.queue || []).filter(x => x.i > d.idx);
    return `<div class="nx40lt"><h2>🎧 Listen together</h2>
      ${pl ? `<div class="np"><img src="${h(pl.art)}" alt=""><div><b>${h(pl.title)}</b><br><small style="opacity:.75">${h(pl.artist || '')} · added by @${h(pl.by_name || '')}${pl.paused_pos != null ? ' · ⏸ paused' : ''}</small></div></div>` : '<p class="sub">Nothing playing. Add a song and everyone who joined hears it together.</p>'}
      <div class="ls">${(d.listeners || []).map(u => `<span>${u.id === d.host ? '🎧 DJ ' : ''}@${h(u.username)}</span>`).join('') || '<span>No one yet</span>'}</div>
      <div class="ctl">${ctl ? `<button class="btn sm" data-lt="${pl.paused_pos != null ? 'play' : 'pause'}">${pl.paused_pos != null ? '▶ Play' : '⏸ Pause'} for all</button><button class="btn sm sec" data-lt="skip">⏭ Skip</button>` : ''}<button class="btn sm sec" data-lt="leave">Leave</button></div>
      <div style="font-weight:800;margin:4px 0">Up next (${up.length})</div>${up.map(x => `<div class="q"><img src="${h(x.art)}" alt=""><span class="tt"><b>${h(x.title)}</b><small>${h(x.artist || '')} · @${h(x.by_name || '')}</small></span>${x.by === me ? `<button data-rm="${x.i}" aria-label="Remove">✕</button>` : ''}</div>`).join('') || '<p class="sub" style="margin:4px 0">Queue is empty.</p>'}
      <div style="font-weight:800;margin:12px 0 4px">➕ Add a song</div><input class="in" id="nx40ltq" placeholder="Search a song…" autocomplete="off"><div class="res" id="nx40ltres"></div></div>`;
  }
  function paintSheet() { if (!sheetEl || !sheetEl.isConnected) return; const body = sheetEl.querySelector('.nx40lt'); if (!body) return; const q = sheetEl.querySelector('#nx40ltq'); const qv = q ? q.value : ''; const foc = q && document.activeElement === q; const res = sheetEl.querySelector('#nx40ltres'); const rh = res ? res.innerHTML : '';
    body.outerHTML = sheetHtml(); const nq = sheetEl.querySelector('#nx40ltq'); nq.value = qv; if (foc) nq.focus(); sheetEl.querySelector('#nx40ltres').innerHTML = rh; bind(); }
  function bind() {
    const v = sheetEl;
    v.querySelectorAll('[data-lt]').forEach(b => b.onclick = async () => { const a = b.dataset.lt; try { if (a === 'leave') { v.close(); return L.leave(); } if (a === 'skip') await post('next', { from: L.st.idx }); else await post(a); sync(true); paintSheet(); } catch (e) { tst(e.message); } });
    v.querySelectorAll('[data-rm]').forEach(b => b.onclick = async () => { try { await post('remove', { i: +b.dataset.rm }); paintSheet(); } catch (e) { tst(e.message); } });
    const q = v.querySelector('#nx40ltq'); let tm = 0, seq = 0;
    q.oninput = () => { clearTimeout(tm); tm = setTimeout(async () => { const s = q.value.trim(); const my = ++seq; const res = v.querySelector('#nx40ltres'); if (s.length < 2) { res.innerHTML = ''; return; } res.innerHTML = '<p class="sub">Searching…</p>';
      let items = []; try { const d = await api('/mu/search?q=' + encodeURIComponent(s)); items = (d.hits || []).map(x => ({ v: x.v, t: x.t, a: x.a })).concat((d.songs || []).filter(g => g.platform === 'yt').map(g => ({ v: g.ext || g.ext_id, t: g.title, a: g.artist }))); } catch (e) {}
      try { const y = await api('/yt/search?q=' + encodeURIComponent(s)); items = items.concat((y.items || []).map(x => ({ v: x.v, t: x.t, a: x.a }))); } catch (e) {}
      if (my !== seq) return; const seen = new Set(); sres = items.filter(x => x.v && !seen.has(x.v) && seen.add(x.v)).slice(0, 12);
      res.innerHTML = sres.length ? sres.map((x, i) => `<div class="q" data-add="${i}" style="cursor:pointer"><img src="https://i.ytimg.com/vi/${h(x.v)}/mqdefault.jpg" alt=""><span class="tt"><b>${h(x.t)}</b><small>${h(x.a || '')}</small></span><span>➕</span></div>`).join('') : '<p class="sub">Not found 😕</p>';
      res.querySelectorAll('[data-add]').forEach(r => r.onclick = async () => { const x = sres[+r.dataset.add]; try { await post('add', { v: x.v, title: x.t, artist: x.a }); tst('➕ Added to the queue'); q.value = ''; res.innerHTML = ''; sync(true); paintSheet(); } catch (e) { tst(e.message); } });
    }, 500); };
  }
  function openSheet(sid) { sheetEl = sheet(sheetHtml(), () => { sheetEl = null; }); bind(); get(sid).then(paintSheet).catch(() => {}); }
  L.open = openSheet;
  function paintAll() { try { paintCard(); const c = document.querySelector('.nx40lt-card'); if (c) c._h = ''; paintCard(); } catch (e) {} paintSheet(); }
})();
