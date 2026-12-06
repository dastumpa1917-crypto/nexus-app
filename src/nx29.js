// Nexus v38 — 🎵 Music on Notes (NXNM). Pick a Playlist song or a Song-tab added song; the note shows "♪ Title · Singer"; tap plays in the global player + mini bar.
(function () {
  const NXNM = window.NXNM = { cache: {}, at: {} };
  const css = document.createElement('style');
  css.textContent = `.nxnm-chip{display:inline-flex;align-items:center;gap:5px;max-width:100%;margin-top:4px;padding:3px 9px;border-radius:99px;background:linear-gradient(135deg,#8B5CF6cc,#EC4899cc);color:#fff;font-size:11.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;border:0;line-height:1.4}
.note-it .nxnm-chip{position:absolute;left:50%;transform:translateX(-50%);top:-6px;max-width:92px;font-size:9.5px;padding:1px 6px;z-index:2}.note-it{position:relative}
.nxnm-pick{display:flex;align-items:center;gap:10px;width:100%;padding:8px 4px;background:none;border:0;border-bottom:1px solid #ffffff12;color:var(--text,#fff);text-align:left}
.nxnm-pick img{width:44px;height:44px;border-radius:8px;object-fit:cover;flex:none;background:#2a2440}.nxnm-pick b{display:block;font-size:14px}.nxnm-pick small{color:var(--dim,#aaa)}
.nxnm-sec{font-size:12px;font-weight:800;color:var(--dim,#aaa);margin:10px 0 2px;text-transform:uppercase}.nxnm-cur{display:flex;align-items:center;gap:8px;margin:8px 0}`;
  document.head.appendChild(css);
  const label = m => `♪ ${m.title}${m.artist ? ' · ' + m.artist : ''}`;
  NXNM.chip = m => m ? `<button type="button" class="nxnm-chip" data-nmplay="${m.user_id}" title="Play">${esc(label(m))}</button>` : '';
  NXNM.play = function (m) {
    if (!m) return;
    if (m.src === 'sp') { if (window.NXSG && m.song_id) return window.NXSG.play({ id: m.song_id, platform: 'sp', ext: m.ext, title: m.title, artist: m.artist, thumb: m.thumb, url: 'https://open.spotify.com/track/' + m.ext }); return toast('Open the Song tab to play this one'); }
    if (window.NXYT) window.NXYT.open({ src: 'yt', id: 0, pid: 'n:' + m.ext, title: m.title, author: m.artist, ids: [m.ext], song: { id: m.song_id || 0, platform: 'yt', ext: m.ext, title: m.title, artist: m.artist, thumb: m.thumb } }, 0, m.ext);
    else toast('Music player not ready');
  };
  NXNM.load = async function (ids, force) {
    const need = ids.filter(id => force || !NXNM.at[id] || Date.now() - NXNM.at[id] > 60000);
    if (need.length) { try { const d = await api('/nm/of?ids=' + need.join(',')); for (const id of need) { NXNM.cache[id] = d.music[id] || null; NXNM.at[id] = Date.now(); } } catch (e) {} }
    return ids.map(id => NXNM.cache[id]);
  };
  // song picker: Playlist songs + Song-tab added songs (same search as the Music tab)
  NXNM.picker = function (after) {
    const v = sheet(`<h2>🎵 Add music to your note</h2><input class="in" id="nxnmq" placeholder="Search a song or singer…" autocomplete="off"><div id="nxnmres"><p class="sub">Type at least 2 letters.</p></div>`);
    const q = v.querySelector('#nxnmq'), res = v.querySelector('#nxnmres'); let tm = 0, last = [];
    const row = (x, i) => `<button class="nxnm-pick" data-i="${i}"><img src="${esc(x.thumb || '')}" alt="" onerror="this.style.visibility='hidden'"><span><b>${esc(x.title)}</b><small>${esc(x.artist || '')} · ${x.src === 'sp' ? 'Spotify' : 'YouTube Music'}</small></span></button>`;
    q.oninput = () => { clearTimeout(tm); tm = setTimeout(async () => {
      const s = q.value.trim(); if (s.length < 2) { res.innerHTML = '<p class="sub">Type at least 2 letters.</p>'; return; }
      res.innerHTML = '<p class="sub">Searching…</p>';
      let d; try { d = await api('/mu/search?q=' + encodeURIComponent(s)); } catch (x) { res.innerHTML = `<p class="sub">${esc(x.message)}</p>`; return; }
      const hits = (d.hits || []).map(h => ({ kind: 'yt', v: h.v, t: h.t, a: h.a, title: h.t, artist: h.a, thumb: 'https://i.ytimg.com/vi/' + h.v + '/mqdefault.jpg', src: 'yt' }));
      const songs = (d.songs || []).map(g => ({ kind: 'sg', id: g.id, title: g.title, artist: g.artist, thumb: g.thumb, src: g.platform === 'sp' ? 'sp' : 'yt' }));
      last = [...hits, ...songs];
      res.innerHTML = last.length ? `${hits.length ? '<div class="nxnm-sec">🔥 Playlist songs</div>' + hits.map((x, i) => row(x, i)).join('') : ''}${songs.length ? '<div class="nxnm-sec">🎵 Added songs</div>' + songs.map((x, i) => row(x, i + hits.length)).join('') : ''}` : '<p class="sub">Not available 😕 — add it in Music → 🎵 Song → ➕</p>';
      res.querySelectorAll('[data-i]').forEach(b => b.onclick = async () => {
        const x = last[+b.dataset.i];
        try { const r = await api('/nm/set', { body: { song: x.kind === 'sg' ? { src: 'sg', id: x.id } : { src: 'yt', v: x.v, t: x.t, a: x.a } } }); NXNM.cache[S.me.id] = r.music; NXNM.at[S.me.id] = Date.now(); v.close(); toast('🎵 Music added to your note'); NXNM.paint(true); if (after) after(r.music); } catch (e) { toast(e.message); }
      });
    }, 300); };
    setTimeout(() => q.focus(), 150);
  };
  // the note sheet gets "🎵 Add music"
  const hookSheet = n => {
    const inp = n.querySelector('#note, #nxnote'); if (!inp || n.querySelector('.nxnm-box')) return;
    const box = document.createElement('div'); box.className = 'nxnm-box';
    const draw = () => { const m = NXNM.cache[S.me.id]; box.innerHTML = m ? `<div class="nxnm-cur">${NXNM.chip(m)}<button type="button" class="btn sm sec" data-nmchg>Change</button><button type="button" class="btn sm sec" data-nmrm>Remove</button></div>` : `<button type="button" class="btn sm sec" data-nmadd style="margin-top:8px">🎵 Add music</button>`;
      const a = box.querySelector('[data-nmadd]'), c = box.querySelector('[data-nmchg]'), r = box.querySelector('[data-nmrm]'), p = box.querySelector('[data-nmplay]');
      if (a) a.onclick = () => NXNM.picker(draw); if (c) c.onclick = () => NXNM.picker(draw); if (p) p.onclick = () => NXNM.play(NXNM.cache[S.me.id]);
      if (r) r.onclick = async () => { try { await api('/nm/set', { body: { song: null } }); NXNM.cache[S.me.id] = null; draw(); NXNM.paint(true); toast('Music removed'); } catch (e) { toast(e.message); } }; };
    inp.insertAdjacentElement('afterend', box); NXNM.load([S.me.id]).then(draw);
  };
  // paint chips: notes bar, own banner note, other profile note
  NXNM.paint = async function (force) {
    if (!S || !S.me) return;
    const spots = [];
    document.querySelectorAll('.note-it[data-note]').forEach(b => spots.push([b, +b.dataset.note]));
    document.querySelectorAll('.pnote').forEach(b => { if (!b.closest('.upage')) spots.push([b.parentElement, S.me.id, b]); });
    document.querySelectorAll('.upage').forEach(pg => { const pill = pg.querySelector('.status-pill') || pg.querySelector('.up-seen'); const uid = +(pg.getAttribute('data-nmuid') || 0); if (pill && uid) spots.push([pill.parentElement, uid, pill]); });
    if (!spots.length) return;
    await NXNM.load([...new Set(spots.map(s => s[1]))], force);
    for (const [host, uid, after] of spots) {
      const m = NXNM.cache[uid]; let c = host.querySelector(`:scope > .nxnm-chip[data-nmplay="${uid}"]`);
      if (!m) { if (c) c.remove(); continue; }
      if (c && c.textContent === label(m)) continue; if (c) c.remove();
      const t = document.createElement('div'); t.innerHTML = NXNM.chip(m); c = t.firstElementChild;
      c.onclick = e => { e.stopPropagation(); e.preventDefault(); NXNM.play(NXNM.cache[uid]); };
      if (after) after.insertAdjacentElement('afterend', c); else host.appendChild(c);
    }
  };
  if (typeof profileSheet === 'function') { const orig = profileSheet; window.profileSheet = profileSheet = async function (uid) { const r = await orig.apply(this, arguments); try { const pages = document.querySelectorAll('.upage'); const pg = pages[pages.length - 1]; if (pg && uid) { pg.setAttribute('data-nmuid', uid); NXNM.paint(); } } catch (e) {} return r; }; }
  new MutationObserver(ms => {
    let any = false;
    for (const m of ms) for (const n of m.addedNodes) { if (!(n instanceof HTMLElement)) continue; if (n.classList.contains('veil')) hookSheet(n); any = true; }
    if (any) { clearTimeout(NXNM._t); NXNM._t = setTimeout(() => NXNM.paint(), 120); }
  }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
})();
