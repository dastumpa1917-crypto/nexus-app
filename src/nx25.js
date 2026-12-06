/* nx25.js — v3.7 ADDED SONGS: ➕ paste ONE YouTube Music / YouTube / Spotify song link → name, singer and cover come from the
   platforms' official oEmbed → 🌍 Public (everyone in your age group can find it) or private (My Songs). Duplicates → "Already available ✅".
   YouTube songs play in the persistent official YouTube player (nx24); Spotify songs play in Spotify's official track embed.
   Kid safety: report, Owner/Elders hide/remove, bad-word filter (server), under-18 and 18+ lists are separate, 20 adds/day, blocked embeds leave search.
   Namespace: nxsg* / window.NXSG only. */
(function () {
  if (window.NXSG) return;
  const X = window.NXSG = {};
  const $e = (s, r) => (r || document).querySelector(s);
  const h = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tst = m => { try { (window.toast || window.tst || alert)(m); } catch (e) {} };
  const API = async (p, body) => { const o = { method: body ? 'POST' : 'GET', headers: { 'content-type': 'application/json' } }; if (typeof S !== 'undefined' && S.token) o.headers.authorization = 'Bearer ' + S.token; if (body) o.body = JSON.stringify(body);
    const r = await fetch('/api' + p, o); let j = {}; try { j = await r.json(); } catch (e) {} if (!r.ok) { const er = new Error(j.error || ('Error ' + r.status)); er.status = r.status; throw er; } return j; };
  X.ytIcon = '<svg class="nxsg-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FF0033"/><circle cx="12" cy="12" r="5.6" fill="none" stroke="#fff" stroke-width="1.3"/><path d="M10.2 9.3v5.4l4.5-2.7z" fill="#fff"/></svg>';
  X.spIcon = '<svg class="nxsg-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1DB954"/><path d="M6.6 9.4c3.6-1.1 7.6-.8 10.9 1M7.2 12.4c3-.8 6.2-.5 8.9 1M7.8 15.2c2.4-.6 4.8-.4 6.9.8" fill="none" stroke="#111" stroke-width="1.5" stroke-linecap="round"/></svg>';
  X.badge = (pf, big) => pf === 'sp' ? `<span class="nxsg-bdg sp${big ? ' big' : ''}">${X.spIcon} Spotify</span>` : `<span class="nxsg-bdg yt${big ? ' big' : ''}">${X.ytIcon} YouTube Music</span>`;
  const css = document.createElement('style');
  css.textContent = `
.nxsg-bdg{display:inline-flex;align-items:center;gap:3px;font-size:10.5px;font-weight:700;padding:1px 6px 1px 2px;border-radius:999px;vertical-align:middle;white-space:nowrap;margin-right:3px}
.nxsg-bdg.yt{background:rgba(255,0,51,.16);color:#ff8a9e}.nxsg-bdg.sp{background:rgba(29,185,84,.16);color:#5be38d}
.nxsg-bdg.big{font-size:12px;padding:2px 9px 2px 3px;margin:6px 0 2px}.nxsg-ic{width:13px;height:13px;flex:none}.nxsg-bdg.big .nxsg-ic{width:16px;height:16px}
.nxsg-top{display:flex;align-items:center;gap:10px;margin:2px 14px 8px;padding:9px 12px;border-radius:18px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.13);cursor:pointer}.nxsg-top span{flex:1}.nxsg-top b{display:block;font-size:14px}.nxsg-top small{font-size:11.5px;color:#a59fc0}
.nxsg-add{width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.1);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#fff;font-size:18px;display:grid;place-items:center;cursor:pointer;flex:none;margin-right:4px;padding:0}
.nxsg-ov{position:fixed;inset:0;z-index:70;background:rgba(6,4,14,.62);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);display:flex;align-items:flex-end;justify-content:center;animation:nxsgIn .18s ease-out}
@keyframes nxsgIn{from{opacity:0}to{opacity:1}}
.nxsg-sh{width:100%;max-width:560px;max-height:92vh;overflow:auto;background:linear-gradient(180deg,rgba(40,32,70,.92),rgba(18,14,32,.97));-webkit-backdrop-filter:blur(24px) saturate(180%);backdrop-filter:blur(24px) saturate(180%);border:1px solid rgba(255,255,255,.14);border-bottom:0;border-radius:26px 26px 0 0;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 -10px 40px rgba(0,0,0,.5);color:#fff;padding:14px 16px 26px}
.nxsg-hd{display:flex;align-items:center;gap:8px;margin-bottom:10px}.nxsg-hd b{flex:1;font-size:17px}.nxsg-hd button{background:rgba(255,255,255,.1);border:0;color:#fff;width:34px;height:34px;border-radius:50%;font-size:15px;cursor:pointer}
.nxsg-in{width:100%;box-sizing:border-box;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:14px;color:#fff;padding:12px 13px;font-size:15px;outline:none}
.nxsg-in:focus{border-color:#a78bfa}.nxsg-lbl{font-size:12px;color:#b9b2d6;margin:10px 2px 4px;display:block}
.nxsg-hint{font-size:12px;color:#a59fc0;margin:7px 2px 0;line-height:1.4}
.nxsg-pv{display:flex;gap:12px;align-items:center;margin-top:12px;padding:10px;border-radius:18px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12)}
.nxsg-pv img{width:84px;height:84px;border-radius:14px;object-fit:cover;flex:none;background:#222}
.nxsg-pv .tt{flex:1;min-width:0}.nxsg-pv .tt b{display:block;font-size:15px;line-height:1.25;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.nxsg-pv .tt small{display:block;color:#c9c3e3;margin-top:2px}
.nxsg-tg{display:flex;align-items:center;gap:10px;margin-top:12px;padding:11px 12px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);cursor:pointer}
.nxsg-tg span{flex:1}.nxsg-tg b{display:block;font-size:14px}.nxsg-tg small{color:#a59fc0;font-size:12px}
.nxsg-sw{width:46px;height:28px;border-radius:999px;background:rgba(255,255,255,.2);position:relative;flex:none;transition:background .2s}.nxsg-sw:after{content:'';position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:left .2s}
.nxsg-tg.on .nxsg-sw{background:#22c55e}.nxsg-tg.on .nxsg-sw:after{left:21px}
.nxsg-go{width:100%;margin-top:14px;border:0;border-radius:16px;padding:13px;font-size:16px;font-weight:800;color:#fff;background:linear-gradient(135deg,#8B5CF6,#EC4899);cursor:pointer;box-shadow:0 8px 24px rgba(139,92,246,.35)}
.nxsg-go:disabled{opacity:.5}.nxsg-go.sec{background:rgba(255,255,255,.1);box-shadow:none;font-weight:700;font-size:14px;padding:11px}
.nxsg-msg{margin-top:12px;padding:12px;border-radius:16px;font-size:14px;line-height:1.4}.nxsg-msg.ok{background:rgba(34,197,94,.14);border:1px solid rgba(34,197,94,.35)}.nxsg-msg.err{background:rgba(242,63,67,.13);border:1px solid rgba(242,63,67,.35)}
.nxsg-msg.big{font-size:17px;font-weight:800;text-align:center}
.nxsg-h4{margin:18px 2px 6px;font-size:14px;color:#d9d3f3}
.nxsg-row{cursor:pointer}.nxsg-row img{width:72px;height:41px;border-radius:9px;object-fit:cover}.nxsg-row.sq img{width:44px;height:44px}
.nxsg-row .tt em{font-style:normal;font-size:11px;color:#a59fc0}
.nxsg-nf{text-align:center;padding:26px 16px 10px;color:#ddd}.nxsg-nf b{display:block;font-size:17px;margin-bottom:10px}
.nxsg-nf button{border:0;border-radius:999px;padding:11px 18px;font-size:15px;font-weight:800;color:#fff;background:linear-gradient(135deg,#8B5CF6,#EC4899);cursor:pointer;box-shadow:0 8px 24px rgba(139,92,246,.35)}
.nxsg-sp .art{width:min(70vw,300px);aspect-ratio:1;border-radius:22px;object-fit:cover;display:block;margin:4px auto 12px;box-shadow:0 14px 40px rgba(0,0,0,.55)}
.nxsg-sp .ti{text-align:center}.nxsg-sp .ti b{display:block;font-size:19px}.nxsg-sp .ti small{display:block;color:#c9c3e3;font-size:14px;margin-top:2px}
.nxsg-sp iframe{width:100%;height:152px;border:0;border-radius:14px;margin-top:12px;background:#121212}
.nxsg-mrow{display:flex;gap:10px;align-items:center;padding:9px;margin:6px 0;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1)}
.nxsg-mrow img{width:48px;height:48px;border-radius:10px;object-fit:cover;flex:none}.nxsg-mrow .tt{flex:1;min-width:0}.nxsg-mrow .tt b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nxsg-mrow .tt small{display:block;font-size:11.5px;color:#b9b2d6}
.nxsg-mrow button{border:0;border-radius:10px;padding:7px 9px;font-size:12px;font-weight:700;color:#fff;background:rgba(255,255,255,.12);cursor:pointer;flex:none}.nxsg-mrow button.red{background:rgba(242,63,67,.3)}
.nxsg-chips{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 8px}.nxsg-chips button{border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.07);color:#fff;border-radius:999px;padding:6px 11px;font-size:12.5px;cursor:pointer}.nxsg-chips button.on{background:#8B5CF6;border-color:#8B5CF6}
`;
  document.head.appendChild(css);
  const ov = (id, inner) => { X.close(id); const o = document.createElement('div'); o.className = 'nxsg-ov'; o.id = id; o.innerHTML = `<div class="nxsg-sh">${inner}</div>`; o.addEventListener('click', e => { if (e.target === o) X.close(id); }); document.body.appendChild(o); return o; };
  X.close = id => { const o = document.getElementById(id); if (o) o.remove(); };
  const isStaff = () => typeof S !== 'undefined' && S.me && (S.me.role === 'owner' || S.me.role === 'elder');

  // ---------- play ----------
  X.play = function (s) {
    if (!s) return;
    if (s.platform === 'sp') return X.openSp(s);
    X.close('nxsg-add');
    if (window.NXYT) window.NXYT.open({ src: 'yt', id: 0, pid: 'u:' + s.id, title: s.title, author: s.artist, ids: [s.ext], song: s }, 0, s.ext);
  };
  X.closeSp = () => { X.close('nxsg-sp'); try { window.NXSP && window.NXSP.close(); } catch (e) {} };
  X.openSp = function (s) { if (true) { toast('Spotify isn’t on Nexus anymore 🎵'); return; } // v39: Spotify removed
    if (window.NXSP) { X.close('nxsg-add'); return window.NXSP.open({ uri: 'spotify:track:' + s.ext, kind: 'track', title: s.title, artist: s.artist, thumb: s.thumb, url: s.url, song: s }); }
    try { window.NXYT && window.NXYT.close(); } catch (e) {}
    try { window.NXMU && window.NXMU.pause(); } catch (e) {}
    X.close('nxsg-add');
    const o = ov('nxsg-sp', `<div class="nxsg-hd"><b>Now playing</b><button data-x aria-label="Close">✕</button></div>
      <div class="nxsg-sp">${s.thumb ? `<img class="art" src="${h(s.thumb)}" alt="">` : ''}<div class="ti"><b>${h(s.title)}</b><small>${h(s.artist || '')}</small>${X.badge('sp', true)}</div>
      <iframe src="https://open.spotify.com/embed/track/${encodeURIComponent(s.ext)}?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Spotify player"></iframe>
      <div class="nxsg-hint" style="text-align:center">🎧 30-sec preview unless logged in to Spotify · tap ▶ in the Spotify player</div>
      <div style="display:flex;gap:8px;margin-top:12px"><a class="nxsg-go sec" style="text-align:center;text-decoration:none;flex:1" href="${h(s.url)}" target="_blank" rel="noopener">Open in Spotify ↗</a><button class="nxsg-go sec" style="flex:none;width:auto;padding:11px 16px" data-rep>🚩 Report</button></div></div>`);
    o.querySelector('[data-x]').onclick = () => X.closeSp();
    o.querySelector('[data-rep]').onclick = () => X.report(s);
    try { history.pushState && history.pushState({ nxsg: 1 }, ''); } catch (e) {}
  };
  window.addEventListener('popstate', () => { X.close('nxsg-sp'); X.close('nxsg-add'); X.close('nxsg-mg'); });
  X.ytError = function (s, code) {
    if (code === 101 || code === 150) { tst('Can\'t play here 😕 — the label blocks this song outside YouTube. It is hidden from search now.'); API('/mu/song/' + s.id + '/cantplay', { code }).catch(() => {}); }
    else tst('Could not play this song right now.');
  };
  X.report = async function (s) {
    const r = (await NXUI.ask('Why are you reporting this song?', '')); if (r === null) return;
    try { await API('/mu/report', { track: 'u:' + s.id, reason: r }); tst('Reported. An Elder will check it 🛡️'); } catch (e) { tst(e.message); }
  };
  X.menu = async function (s) {
    const staff = isStaff();
    const opts = ['1 = 🚩 Report this song'].concat(s.mine ? ['2 = 🗑 Remove my song'] : []).concat(staff ? ['3 = 🙈 Hide (Elders)', '4 = ❌ Remove for everyone (Elders)'] : []);
    const a = (await NXUI.ask(s.title + '\n\n' + opts.join('\n'), '')); if (!a) return;
    try {
      if (a.trim() === '1') return X.report(s);
      if (a.trim() === '2' && s.mine) { await API('/mu/song/' + s.id + '/remove', {}); tst('Removed'); }
      if (a.trim() === '3' && staff) { await API('/mu/song/' + s.id + '/hide', { on: true }); tst('Hidden 🙈'); }
      if (a.trim() === '4' && staff) { if (!(await NXUI.confirm('Remove "' + s.title + '" for everyone?'))) return; await API('/mu/song/' + s.id + '/remove', {}); tst('Removed'); }
    } catch (e) { tst(e.message); }
  };
  // ---------- rows (search, My Songs) ----------
  X.rowsHtml = (list, key) => list.map((s, i) => `<div class="nxmu-row nxsg-row ${s.platform === 'sp' ? 'sq' : ''}" data-sg="${i}" data-sgl="${key}"><span class="n">▶</span><img src="${h(s.thumb || '')}" alt="" loading="lazy"><span class="tt"><b>${h(s.title)}</b><small>${X.badge(s.platform)} ${h(s.artist || '')}</small><em>${s.public ? '🌍 Added by Nexus users' : '🔒 My Songs'}</em></span><button class="more" data-sgm="${i}" data-sgl="${key}" aria-label="More">⋯</button></div>`).join('');
  X.bindRows = (root, lists) => {
    root.querySelectorAll('[data-sg]').forEach(r => r.onclick = () => { const s = (lists[r.dataset.sgl] || [])[Number(r.dataset.sg)]; X.play(s); });
    root.querySelectorAll('[data-sgm]').forEach(b => b.onclick = e => { e.stopPropagation(); const s = (lists[b.dataset.sgl] || [])[Number(b.dataset.sgm)]; X.menu(s); });
  };
  X.notFoundHtml = q => `<div class="nxsg-nf"><b>Not available 😕</b><button id="nxsgnf">➕ Add this song</button><div class="nxsg-hint" style="margin-top:10px">Paste a YouTube Music or YouTube song link and it's here for everyone.</div></div>`;

  // ---------- ➕ add sheet ----------
  X.openAdd = function (pre) {
    let pv = null, ex = null, pub = true, busy = false, err = '', mine = null, left = null, tm = null, lastUrl = '', added = null;
    const o = ov('nxsg-add', '');
    const sh = o.firstChild;
    const loadMine = async () => { try { const j = await API('/mu/song/mine'); mine = j.songs; left = j.left; draw(); } catch (e) {} };
    const draw = () => {
      const url = ($e('#nxsgurl', sh) || {}).value != null ? $e('#nxsgurl', sh).value : (pre || '');
      const ti = $e('#nxsgti', sh), ar = $e('#nxsgar', sh); const tv = ti ? ti.value : (pv ? pv.title : ''), av = ar ? ar.value : (pv ? pv.artist : '');
      sh.innerHTML = `<div class="nxsg-hd"><b>➕ Add a song</b><button data-x aria-label="Close">✕</button></div>
        <input class="nxsg-in" id="nxsgurl" placeholder="Paste a song link here" value="${h(url)}" autocomplete="off" inputmode="url">
        <div class="nxsg-hint">${X.ytIcon} music.youtube.com/watch?v=…  ·  youtube.com/watch?v=…  ·  youtu.be/…<br>one song, not a playlist</div>
        ${busy ? '<div class="nxsg-msg">🔎 Finding the song…</div>' : ''}
        ${err ? `<div class="nxsg-msg err">😕 ${h(err)}</div>` : ''}
        ${ex ? `<div class="nxsg-msg ok big">Already available ✅</div><div class="nxsg-pv"><img src="${h(ex.thumb)}" alt=""><span class="tt"><b>${h(ex.title)}</b><small>${h(ex.artist)}</small>${X.badge(ex.platform)}</span></div><button class="nxsg-go" data-play="ex">▶ Play it</button>` : ''}
        ${added ? `<div class="nxsg-msg ok big">Added ✅ ${added.public ? '🌍 Public' : '🔒 My Songs'}</div><button class="nxsg-go" data-play="added">▶ Play it</button>` : ''}
        ${pv && !ex && !added ? `<div class="nxsg-pv"><img src="${h(pv.thumb)}" alt=""><span class="tt"><b>${h(tv)}</b><small>${h(av)}</small>${X.badge(pv.platform)}</span></div>
          <label class="nxsg-lbl">Song name</label><input class="nxsg-in" id="nxsgti" maxlength="140" value="${h(tv)}">
          <label class="nxsg-lbl">Singer</label><input class="nxsg-in" id="nxsgar" maxlength="80" value="${h(av)}" placeholder="Singer name">
          <div class="nxsg-tg ${pub ? 'on' : ''}" id="nxsgpub"><span><b>🌍 Public</b><small>${pub ? 'Everyone can find it in search' : 'Off: only you, in My Songs'}</small></span><i class="nxsg-sw"></i></div>
          <button class="nxsg-go" id="nxsggo" ${busy ? 'disabled' : ''}>Add song</button>` : ''}
        ${left != null ? `<div class="nxsg-hint">You can add ${left} more today.</div>` : ''}
        <div class="nxsg-h4">🎶 My Songs</div>
        ${mine == null ? '<div class="nxsg-hint">Loading…</div>' : mine.length ? mine.map((s, i) => `<div class="nxsg-mrow" data-mi="${i}"><img src="${h(s.thumb)}" alt=""><span class="tt"><b>${h(s.title)}</b><small>${X.badge(s.platform)} ${h(s.artist)} · ${s.hidden ? '🙈 hidden by Elders' : s.cant_play ? '⛔ can\'t play here' : s.public ? '🌍 public' : '🔒 private'}</small></span><button data-mp="${i}">▶</button><button data-mpub="${i}">${s.public ? '🔒' : '🌍'}</button><button class="red" data-mdel="${i}">🗑</button></div>`).join('') : '<div class="nxsg-hint">Songs you add show here.</div>'}
        ${isStaff() ? '<button class="nxsg-go sec" id="nxsgmg" style="margin-top:14px">🛡️ Manage added songs (Elders)</button>' : ''}`;
      sh.querySelector('[data-x]').onclick = () => X.close('nxsg-add');
      const ui = $e('#nxsgurl', sh);
      ui.oninput = () => { clearTimeout(tm); tm = setTimeout(check, 450); };
      ui.onpaste = () => { clearTimeout(tm); tm = setTimeout(check, 60); };
      const pb = $e('#nxsgpub', sh); if (pb) pb.onclick = () => { pub = !pub; draw(); };
      const go = $e('#nxsggo', sh); if (go) go.onclick = add;
      sh.querySelectorAll('[data-play]').forEach(b => b.onclick = () => X.play(b.dataset.play === 'ex' ? ex : added));
      sh.querySelectorAll('[data-mp]').forEach(b => b.onclick = () => X.play(mine[Number(b.dataset.mp)]));
      sh.querySelectorAll('[data-mpub]').forEach(b => b.onclick = async () => { const s = mine[Number(b.dataset.mpub)]; try { await API('/mu/song/' + s.id + '/public', { on: !s.public }); loadMine(); } catch (e) { tst(e.message); } });
      sh.querySelectorAll('[data-mdel]').forEach(b => b.onclick = async () => { const s = mine[Number(b.dataset.mdel)]; if (!(await NXUI.confirm('Remove "' + s.title + '"?'))) return; try { await API('/mu/song/' + s.id + '/remove', {}); loadMine(); } catch (e) { tst(e.message); } });
      const mg = $e('#nxsgmg', sh); if (mg) mg.onclick = () => X.manage();
    };
    const check = async () => {
      const u = ($e('#nxsgurl', sh).value || '').trim(); if (u === lastUrl) return; lastUrl = u;
      pv = null; ex = null; err = ''; added = null;
      if (u.length < 8) { draw(); return; }
      busy = true; draw();
      try { const j = await API('/mu/song/check', { url: u }); if (j.exists) { ex = j.song; setTimeout(() => { if (ex && document.getElementById('nxsg-add')) X.play(ex); }, 1600); } else pv = j.preview; }
      catch (e) { err = e.message; }
      busy = false; draw();
    };
    const add = async () => {
      if (!pv || busy) return; const u = ($e('#nxsgurl', sh).value || '').trim();
      const title = ($e('#nxsgti', sh) || {}).value, artist = ($e('#nxsgar', sh) || {}).value;
      busy = true; draw();
      try { const j = await API('/mu/song/add', { url: u, title, artist, public: pub }); if (j.exists) ex = j.song; else { added = j.song; left = j.left; } pv = null; loadMine(); X.refreshSongs(); }
      catch (e) { err = e.message; }
      busy = false; draw();
    };
    draw(); loadMine();
    try { history.pushState && history.pushState({ nxsg: 1 }, ''); } catch (e) {}
    if (pre) setTimeout(check, 50); else setTimeout(() => { const i = $e('#nxsgurl', sh); i && i.focus(); }, 80);
  };


  // ---------- Song tab (v3.7): ➕ top-left + songs added by Nexus users (public + My Songs), above the Audius songs ----------
  let songCache = null, songAt = 0, songBusy = false;
  X.mountSong = function (slot) {
    if (!slot) return; X.songSlot = slot;
    const draw = () => {
      if (!X.songSlot || !document.body.contains(X.songSlot)) return;
      const L = songCache || [];
      X.songSlot.innerHTML = `<div class="nxsg-top"><button class="nxsg-add" id="nxsgaddb" aria-label="Add a song">➕</button><span><b>Add a song</b><small>Paste a YouTube Music or YouTube song link</small></span></div>
        ${L.length ? '<div class="nxmu-upd">🎶 Added by Nexus users · My Songs</div>' + X.rowsHtml(L, 'tab') : (songCache ? '<div class="nxsg-hint" style="padding:0 16px 6px">No added songs yet. Be the first: tap ➕</div>' : '')}
        <div class="nxmu-upd">🎧 From Audius</div>`;
      X.songSlot.querySelector('#nxsgaddb').onclick = () => X.openAdd();
      X.songSlot.querySelector('.nxsg-top span').onclick = () => X.openAdd();
      X.bindRows(X.songSlot, { tab: L });
    };
    draw();
    if (!songBusy && Date.now() - songAt > 30e3) { songBusy = true; API('/mu/song/list').then(j => { songCache = j.songs || []; songAt = Date.now(); songBusy = false; draw(); }).catch(() => { songBusy = false; songCache = songCache || []; draw(); }); }
  };
  X.refreshSongs = () => { songAt = 0; if (X.songSlot && document.body.contains(X.songSlot)) X.mountSong(X.songSlot); };
  // ---------- Owner / Elders: manage added songs ----------
  X.manage = function () {
    if (!isStaff()) return tst('Only the Owner and Elders can do this');
    X.close('nxsg-add');
    let f = 'all', list = null, total = 0;
    const o = ov('nxsg-mg', ''); const sh = o.firstChild;
    const load = async () => { list = null; draw(); try { const j = await API('/mu/song/all?f=' + f); list = j.songs; total = j.total; } catch (e) { list = []; tst(e.message); } draw(); };
    const draw = () => {
      sh.innerHTML = `<div class="nxsg-hd"><b>🛡️ Added songs</b><button data-x aria-label="Close">✕</button></div>
        <div class="nxsg-hint" style="margin:0 2px 8px">${total} songs added by users. Hide or remove anything not OK for Nexus. Under-18 and 18+ users never see each other's songs.</div>
        <div class="nxsg-chips">${[['all', 'All'], ['reported', '🚩 Reported'], ['hidden', '🙈 Hidden'], ['cant', '⛔ Can\'t play']].map(([k, l]) => `<button data-f="${k}" class="${f === k ? 'on' : ''}">${l}</button>`).join('')}</div>
        ${list == null ? '<div class="nxsg-hint">Loading…</div>' : list.length ? list.map((s, i) => `<div class="nxsg-mrow"><img src="${h(s.thumb)}" alt=""><span class="tt"><b>${h(s.title)}</b><small>${X.badge(s.platform)} ${h(s.artist)}</small><small>@${h(s.by_name || '?')} · ${s.age_group === 'adult' ? '18+' : s.age_group === 'all' ? 'everyone' : 'under 18'} · ${s.public ? '🌍' : '🔒'}${s.hidden ? ' · 🙈 hidden' : ''}${s.cant_play ? ' · ⛔ can\'t play' : ''}${s.reports ? ` · <span style="color:#ff6b6b">🚩 ${s.reports}</span>` : ''}</small></span>
          <button data-pl="${i}">▶</button>${s.cant_play || s.hidden ? `<button data-rs="${i}">↩︎</button>` : `<button data-hd="${i}">🙈</button>`}<button class="red" data-rm="${i}">🗑</button></div>`).join('') : '<div class="nxsg-hint">Nothing here.</div>'}`;
      sh.querySelector('[data-x]').onclick = () => X.close('nxsg-mg');
      sh.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { f = b.dataset.f; load(); });
      const act = async (i, a, body) => { try { await API('/mu/song/' + list[i].id + '/' + a, body || {}); tst('Done ✅'); load(); } catch (e) { tst(e.message); } };
      sh.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => { X.close('nxsg-mg'); X.play(list[Number(b.dataset.pl)]); });
      sh.querySelectorAll('[data-hd]').forEach(b => b.onclick = () => act(Number(b.dataset.hd), 'hide', { on: true }));
      sh.querySelectorAll('[data-rs]').forEach(b => b.onclick = () => act(Number(b.dataset.rs), 'restore'));
      sh.querySelectorAll('[data-rm]').forEach(b => b.onclick = async () => { if ((await NXUI.confirm('Remove "' + list[Number(b.dataset.rm)].title + '" for everyone?'))) act(Number(b.dataset.rm), 'remove'); });
    };
    load();
  };
  window.nxsgManage = X.manage;
})();
