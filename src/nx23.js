/* nx23.js — v3.5 HITS: official YouTube (youtube-nocookie IFrame) + Spotify playlist EMBEDS. Namespace: nxhits* / window.NXHITS only.
   No downloading, no ripping, no ad-blocking: the players are the providers' own embeds, ads included. */
(function () {
  const $e = (s, r) => (r || document).querySelector(s);
  const h = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tst = m => { try { toast(m); } catch (e) {} };
  const CATS = [['hindi', '🇮🇳 Hindi / Bollywood'], ['global', '🌍 Global / English'], ['punjabi', '🎶 Punjabi'], ['more', '➕ More playlists']];
  const X = window.NXHITS = { list: null, staff: 0, at: 0, cur: null, slot: null };
  const css = document.createElement('style');
  css.textContent = `
.nxhits-note{margin:0 14px 10px;padding:9px 12px;border-radius:12px;background:var(--bg2,#101017);border:1px solid var(--line,rgba(255,255,255,.08));font-size:12.5px;color:var(--dim,#aab)}
.nxhits-h{display:flex;align-items:center;justify-content:space-between;font-weight:800;font-size:15px;margin:14px 14px 8px}
.nxhits-h small{font-weight:600;color:var(--dim,#aab);font-size:11.5px}
.nxhits-row{display:flex;gap:10px;overflow-x:auto;padding:0 14px 4px;scrollbar-width:none}.nxhits-row::-webkit-scrollbar{display:none}
.nxhits-card{flex:0 0 142px;border:0;border-radius:16px;padding:12px;text-align:left;color:#fff;cursor:pointer;min-height:108px;display:flex;flex-direction:column;justify-content:space-between;position:relative}
.nxhits-card.yt{background:linear-gradient(140deg,#ff0033,#7a0019)}.nxhits-card.sp{background:linear-gradient(140deg,#1ed760,#0c5a2a)}
.nxhits-card.on{outline:3px solid #fff}
.nxhits-card b{font-size:14px;line-height:1.2}.nxhits-card small{font-size:11px;opacity:.85}
.nxhits-card .src{font-size:11px;font-weight:800;letter-spacing:.3px;opacity:.95}
.nxhits-card .off{position:absolute;top:8px;right:8px;font-size:10px;background:#000a;border-radius:6px;padding:2px 5px}
.nxhits-player{margin:0 14px 6px;border-radius:16px;overflow:hidden;background:#000;position:relative}
.nxhits-player iframe{display:block;width:100%;border:0}
.nxhits-ph{display:flex;align-items:center;justify-content:space-between;margin:6px 14px 10px;font-size:12.5px;color:var(--dim,#aab)}
.nxhits-ph b{color:var(--text,#fff)}
.nxhits-mg{width:calc(100% - 28px);margin:14px 14px 4px}
.nxhits-mrow{display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid var(--line,rgba(255,255,255,.08));font-size:13px}
.nxhits-mrow .t{flex:1;min-width:0}.nxhits-mrow .t small{display:block;color:var(--dim,#aab);font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nxhits-mrow button{font-size:12px;padding:6px 9px}
`;
  document.head.appendChild(css);
  const srcName = p => p.src === 'yt' ? 'YouTube' : 'Spotify';
  const isOn = p => (p.src === 'yt') ? !!(window.NXYT && window.NXYT.active && window.NXYT.cur && window.NXYT.cur.id === p.id) : !!(X.cur && X.cur.id === p.id);
  const card = (p, k) => `<button class="nxhits-card ${p.src} ${isOn(p) ? 'on' : ''}" data-hp="${p.id}" data-hk="${k}">${p.hidden ? '<span class="off">hidden</span>' : ''}<span class="src">${p.src === 'yt' ? '▶ YouTube' : '● Spotify'}</span><span><b>${h(p.title)}</b><br><small>${h(p.author || srcName(p))}</small></span></button>`;
  function embedUrl(p) {
    if (p.src === 'yt') return 'https://www.youtube-nocookie.com/embed/videoseries?list=' + encodeURIComponent(p.pid) + '&autoplay=1&playsinline=1&rel=0';
    return 'https://open.spotify.com/embed/playlist/' + encodeURIComponent(p.pid) + '?utm_source=generator&theme=0';
  }
  function playerHtml() {
    const p = X.cur; if (!p) return '';
    const ht = p.src === 'yt' ? 'style="aspect-ratio:16/9;height:auto"' : 'height="380"';
    return `<div class="nxhits-player"><iframe id="nxhitsif" src="${embedUrl(p)}" ${ht} title="${h(p.title)}" allow="autoplay; encrypted-media; clipboard-write; picture-in-picture; fullscreen" allowfullscreen loading="eager" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
      <div class="nxhits-ph"><span>Now: <b>${h(p.title)}</b> · ${srcName(p)}</span><button class="btn sm" id="nxhitsstop">✕ Close</button></div>`;
  }
  function draw() {
    const s = X.slot; if (!s || !document.body.contains(s)) return;
    const all = X.list || [];
    const vis = X.staff ? all : all.filter(p => !p.hidden);
    let html = `<div class="nxhits-note">🎧 Full songs via the official YouTube player.</div><div id="nxhitspl">${playerHtml()}</div>`;
    if (!X.list) html += '<div class="nxmu-empty">Loading hits… 🔥</div>';
    else if (!vis.length) html += '<div class="nxmu-empty">No playlists yet.</div>';
    else {
      const today = vis.filter(p => p.today && !p.hidden);
      if (today.length) html += `<div class="nxhits-h">📅 Today's Top <small>charts update daily</small></div><div class="nxhits-row">${today.map(p => card(p, 't')).join('')}</div>`;
      for (const [c, label] of CATS) { const l = vis.filter(p => (p.cat || 'more') === c); if (l.length) html += `<div class="nxhits-h">${label}</div><div class="nxhits-row">${l.map(p => card(p, c)).join('')}</div>`; }
    }
    if (X.staff) html += `<button class="btn full nxhits-mg" id="nxhitsmg">⚙️ Manage Playlists</button>`;
    html += `<div class="nxmu-credit">Playlists play in the official YouTube player. YouTube may show its own ads. Songs belong to their artists and labels. YouTube songs keep playing while you move around Nexus (mini player). They stop if you close the app or lock the phone: that is YouTube's rule, only YouTube Premium in YouTube's own app plays in the background.</div>`;
    s.innerHTML = html; bind();
  }
  function bind() {
    const s = X.slot;
    s.querySelectorAll('[data-hp]').forEach(b => b.onclick = () => { const p = (X.list || []).find(x => x.id === Number(b.dataset.hp)); if (p) X.openPl(p); });
    const st = $e('#nxhitsstop', s); if (st) st.onclick = () => X.stopEmbed();
    const mg = $e('#nxhitsmg', s); if (mg) mg.onclick = () => X.manage();
  }
  X.openPl = function (p) {
    // v3.6: YouTube playlists open the persistent music-style popup player (nx24.js); it keeps playing across the app
    if (p.src === 'yt' && window.NXYT) { X.stopEmbed(); window.NXYT.open(p); return; }
    // v3.7: Spotify playlists play in the persistent Spotify player (nx26.js); it keeps playing across the app too
    if (p.src === 'sp' && window.NXSP) { X.stopEmbed(); window.NXSP.open({ uri: 'spotify:playlist:' + p.pid, kind: 'playlist', title: p.title, artist: p.author || 'Spotify playlist', url: 'https://open.spotify.com/playlist/' + p.pid, thumb: p.thumb || '' }); return; }
    try { window.NXMU && window.NXMU.pause(); } catch (e) {}
    try { window.NXYT && window.NXYT.close(); } catch (e) {}
    X.cur = p; draw();
    const pl = $e('#nxhitspl', X.slot); if (pl) pl.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  X.stopEmbed = function () { if (!X.cur) return; X.cur = null; const pl = X.slot && $e('#nxhitspl', X.slot); if (pl) pl.innerHTML = ''; if (X.slot) X.slot.querySelectorAll('.nxhits-card.on').forEach(b => b.classList.remove('on')); };
  X.load = async function (force) {
    if (!force && X.list && Date.now() - X.at < 5 * 60e3) return draw();
    try { const d = await api('/mu/pl'); X.list = d.playlists || []; X.staff = d.staff ? 1 : 0; X.at = Date.now(); } catch (e) { if (!X.list) { X.list = []; tst(e.message || 'Could not load hits'); } }
    draw();
  };
  X.redraw = function () { draw(); };
  X.mount = function (slot) { if (!slot) return; X.slot = slot; X.cur = null; draw(); X.load(); try { window.NXYT && window.NXYT.loadApi().catch(() => {}); } catch (e) {} try { api('/mu/yt/warm').catch(() => {}); } catch (e) {} };
  // ---------- Owner / Elders: add (paste link), hide, Today's Top, remove ----------
  X.manage = function () {
    const rows = () => (X.list || []).map(p => `<div class="nxhits-mrow"><span>${p.src === 'yt' ? '▶️' : '🟢'}</span><span class="t"><b>${h(p.title)}</b><small>${h(p.author || srcName(p))} · ${h(p.cat || 'more')}${p.by_name ? ' · added by @' + h(p.by_name) : ''}${p.hidden ? ' · HIDDEN' : ''}</small></span>
      <button class="btn sm ${p.today ? '' : 'ghost'}" data-mt="${p.id}" title="Today's Top">${p.today ? '📅 On' : '📅 Off'}</button><button class="btn sm ghost" data-mh="${p.id}">${p.hidden ? 'Unhide' : 'Hide'}</button>${p.builtin ? '' : `<button class="btn sm ghost" data-mr="${p.id}">🗑</button>`}</div>`).join('');
    const v = sheet(`<div class="nxmu-form"><h2>⚙️ Playlists</h2><p class="sub">Paste a public <b>YouTube</b> playlist link. It shows in the Playlist tab for everyone. Official charts update daily by themselves.</p>
      <input class="in" id="nxhitsu" placeholder="https://www.youtube.com/playlist?list=…" autocomplete="off">
      <input class="in" id="nxhitst" placeholder="Name (optional — taken from the playlist)" maxlength="80" style="margin-top:8px">
      <select class="in" id="nxhitsc" style="margin-top:8px">${CATS.map(([c, l]) => `<option value="${c}" ${c === 'more' ? 'selected' : ''}>${l}</option>`).join('')}</select>
      <label style="display:flex;gap:8px;align-items:center;margin:10px 2px;font-size:13px"><input type="checkbox" id="nxhitsd"> Show in 📅 Today's Top</label>
      <button class="btn full" id="nxhitsadd">➕ Add playlist</button>
      <div id="nxhitsrows" style="margin-top:12px">${rows()}</div></div>`);
    const root = v && v.querySelector ? v : document;
    const redraw = () => { const r = $e('#nxhitsrows', root); if (r) { r.innerHTML = rows(); wire(); } draw(); };
    const act = async (path, body, msg) => { try { await api(path, { body }); tst(msg); await X.load(true); redraw(); } catch (e) { tst(e.message || 'Failed'); } };
    function wire() {
      root.querySelectorAll('[data-mh]').forEach(b => b.onclick = () => { const p = X.list.find(x => x.id === Number(b.dataset.mh)); act('/mu/pl/' + p.id + '/hide', { on: !p.hidden }, p.hidden ? 'Visible again' : 'Hidden from Playlist tab'); });
      root.querySelectorAll('[data-mt]').forEach(b => b.onclick = () => { const p = X.list.find(x => x.id === Number(b.dataset.mt)); act('/mu/pl/' + p.id + '/today', { on: !p.today }, p.today ? "Removed from Today's Top" : "Added to Today's Top"); });
      root.querySelectorAll('[data-mr]').forEach(b => b.onclick = async () => { const p = X.list.find(x => x.id === Number(b.dataset.mr)); if ((await NXUI.confirm('Remove "' + p.title + '" from Playlists?'))) act('/mu/pl/' + p.id + '/remove', {}, 'Removed'); });
    }
    wire();
    const add = $e('#nxhitsadd', root);
    add.onclick = async () => {
      const url = $e('#nxhitsu', root).value.trim(); if (!url) return tst('Paste a playlist link first');
      add.disabled = true; add.textContent = 'Checking link…';
      try { const d = await api('/mu/pl', { body: { url, title: $e('#nxhitst', root).value.trim(), cat: $e('#nxhitsc', root).value, today: $e('#nxhitsd', root).checked } }); tst('Added: ' + d.title + ' 🔥'); $e('#nxhitsu', root).value = ''; $e('#nxhitst', root).value = ''; await X.load(true); redraw(); }
      catch (e) { tst(e.message || 'Could not add'); }
      add.disabled = false; add.textContent = '➕ Add playlist';
    };
  };
  // Owner Dashboard / Elders open this from their panel
  window.nxhitsManage = function () { try { if (window.nxmuOpen) window.nxmuOpen('hits'); } catch (e) {} setTimeout(() => X.load(true).then(() => X.staff ? X.manage() : tst('Only the Owner and Elders can manage Playlists')), 300); };
})();
