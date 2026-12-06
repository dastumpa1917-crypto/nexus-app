// Nexus v39 — 📁 My Playlists (private: only you see them) + glass song menus. Namespace NXUPL.
(function () {
  const U = window.NXUPL = {};
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const css = document.createElement('style'); css.textContent = `
  .nxupl-top{display:flex;gap:8px;align-items:center;margin:6px 12px 10px}.nxupl-top .grow{flex:1;font-size:13px;color:var(--muted,#bbb)}
  .nxupl-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 12px 12px}
  .nxupl-card{position:relative;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);border-radius:18px;padding:10px;text-align:left;color:var(--text,#fff);font:inherit;cursor:pointer}
  .nxupl-card .cv{width:100%;aspect-ratio:1;border-radius:12px;background:linear-gradient(135deg,#8B5CF6,#EC4899);display:grid;place-items:center;font-size:40px;overflow:hidden}.nxupl-card .cv img{width:100%;height:100%;object-fit:cover}
  .nxupl-card b{display:block;margin-top:8px;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nxupl-card small{color:var(--dim,#888)}
  .nxupl-row{display:flex;align-items:center;gap:10px;padding:8px 12px;cursor:pointer}.nxupl-row img,.nxupl-row .ph{width:44px;height:44px;border-radius:10px;object-fit:cover;background:#333;display:grid;place-items:center;flex:none}
  .nxupl-row .tt{flex:1;min-width:0}.nxupl-row .tt b,.nxupl-row .tt small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nxupl-row .tt small{color:var(--dim,#888)}
  .nxupl-row button{background:none;border:0;color:var(--muted,#bbb);font-size:18px;padding:6px;cursor:pointer}
  .nxupl-lock{display:inline-block;font-size:11px;padding:2px 8px;border-radius:999px;background:rgba(255,255,255,.08);color:var(--muted,#bbb)}`;
  document.head.appendChild(css);
  let slot = null, open = null;
  U.mount = function (el) { slot = el; if (open) U.openPl(open, true); else U.drawList(); };
  U.drawList = async function () {
    if (!slot) return; slot.innerHTML = '<div class="nxmu-empty">Loading your playlists…</div>';
    let d; try { d = await api('/up/pl'); } catch (e) { slot.innerHTML = `<div class="nxmu-empty">😕 ${h(e.message)}</div>`; return; }
    slot.innerHTML = `<div class="nxupl-top"><span class="grow">🔒 Private: only you can see your playlists.</span><button class="btn sm" data-x="new">➕ New</button></div>` +
      (d.playlists.length ? `<div class="nxupl-grid">${d.playlists.map(p => `<button class="nxupl-card" data-pl="${p.id}"><div class="cv">${p.art ? `<img src="${h(p.art)}" alt="" loading="lazy">` : '🎶'}</div><b>${h(p.name)}</b><small>${p.n} song${p.n === 1 ? '' : 's'}</small></button>`).join('')}</div>`
        : '<div class="nxmu-empty">No playlists yet.<br>Make one, then add songs from any song\'s ⋯ menu.</div>');
    slot.querySelector('[data-x=new]').onclick = async () => { const n = await NXUI.ask('Name your new playlist', { placeholder: 'e.g. Study vibes 📚' }); if (!n) return; try { await api('/up/pl', { body: { name: n } }); toast('Playlist created 📁'); U.drawList(); } catch (e) { toast(e.message); } };
    slot.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => U.openPl(+b.dataset.pl));
  };
  U.openPl = async function (id, quiet) {
    open = id; if (!slot) return; if (!quiet) slot.innerHTML = '<div class="nxmu-empty">Loading…</div>';
    let d; try { d = await api('/up/pl/' + id); } catch (e) { open = null; toast(e.message); return U.drawList(); }
    const items = d.items;
    slot.innerHTML = `<div class="nxupl-top"><button class="btn sm sec" data-x="back">←</button><span class="grow"><b style="color:var(--text)">${h(d.playlist.name)}</b> · ${items.length} song${items.length === 1 ? '' : 's'} <span class="nxupl-lock">🔒 private</span></span>${items.length ? '<button class="btn sm" data-x="play">▶ Play</button>' : ''}<button class="btn sm sec" data-x="more">⋯</button></div>` +
      (items.length ? items.map((s, i) => `<div class="nxupl-row" data-i="${i}">${s.art ? `<img src="${h(s.art)}" alt="" loading="lazy">` : '<span class="ph">🎵</span>'}<span class="tt"><b>${h(s.title)}</b><small>${h(s.artist || '')}${s.kind === 'song' ? ' · YouTube Music' : s.via ? ' · ' + h(s.via) : ''}</small></span><button data-rm="${i}" aria-label="Remove">✕</button></div>`).join('')
        : '<div class="nxmu-empty">Empty playlist.<br>Tap ⋯ on any song → 📁 Add to playlist.</div>');
    slot.querySelector('[data-x=back]').onclick = () => { open = null; U.drawList(); };
    const audio = items.filter(s => s.kind !== 'song');
    const playAt = i => { const s = items[i]; if (!s) return; if (s.kind === 'song') { if (window.NXSG && NXSG.play) NXSG.play(s.song); return; } if (window.NXMU) NXMU.play(audio, Math.max(0, audio.indexOf(s))); };
    const pb = slot.querySelector('[data-x=play]'); if (pb) pb.onclick = () => playAt(0);
    slot.querySelector('[data-x=more]').onclick = () => {
      const v = sheet(`<h2>${h(d.playlist.name)}</h2><div class="mgroup"><button class="mitem" data-m="rn"><span style="font-size:18px">✏️</span><span class="grow">Rename</span></button><button class="mitem" data-m="del" style="color:#f23f43"><span style="font-size:18px">🗑️</span><span class="grow">Delete playlist</span></button></div>`);
      v.querySelectorAll('[data-m]').forEach(b => b.onclick = async () => { v.close();
        if (b.dataset.m === 'rn') { const n = await NXUI.ask('Rename playlist', d.playlist.name); if (!n) return; try { await api('/up/pl/' + id + '/rename', { body: { name: n } }); U.openPl(id); } catch (e) { toast(e.message); } }
        else { if (!(await NXUI.confirm(`Delete “${d.playlist.name}”? The songs stay on Nexus.`, { danger: true }))) return; try { await api('/up/pl/' + id + '/delete', { body: {} }); open = null; U.drawList(); toast('Playlist deleted'); } catch (e) { toast(e.message); } } }); };
    slot.querySelectorAll('[data-i]').forEach(r => r.onclick = e => { if (e.target.closest('[data-rm]')) return; playAt(+r.dataset.i); });
    slot.querySelectorAll('[data-rm]').forEach(b => b.onclick = async e => { e.stopPropagation(); const s = items[+b.dataset.rm]; try { await api('/up/pl/' + id + '/remove', { body: { track: s.t } }); U.openPl(id, true); } catch (x) { toast(x.message); } });
  };
  // "Add to playlist" picker (glass sheet)
  U.add = async function (track, title) {
    let d; try { d = await api('/up/pl?has=' + encodeURIComponent(track)); } catch (e) { toast(e.message); return; }
    const v = sheet(`<h2>📁 Add to playlist</h2><p class="sub">${h(title || '')}</p><div class="mgroup">
      <button class="mitem" data-new="1"><span style="font-size:18px">➕</span><span class="grow">New playlist</span></button>
      ${d.playlists.map(p => `<button class="mitem" data-pl="${p.id}"><span style="font-size:18px">${p.has ? '✅' : '🎶'}</span><span class="grow">${h(p.name)}<br><small style="color:var(--dim)">${p.n} song${p.n === 1 ? '' : 's'}${p.has ? ' · already added' : ''}</small></span></button>`).join('')}
      </div><p class="note">🔒 Your playlists are private. Only you can see them.</p>`);
    v.querySelector('[data-new]').onclick = async () => { v.close(); const n = await NXUI.ask('Name your new playlist', { placeholder: 'e.g. Gym 💪' }); if (!n) return; try { const r = await api('/up/pl', { body: { name: n, track } }); toast(r.added ? 'Added to ' + n + ' ✓' : 'Playlist created'); } catch (e) { toast(e.message); } };
    v.querySelectorAll('[data-pl]').forEach(b => b.onclick = async () => { v.close(); try { const r = await api('/up/pl/' + b.dataset.pl + '/add', { body: { track } }); toast(r.already ? 'Already in that playlist' : 'Added ✓'); } catch (e) { toast(e.message); } });
  };
  // add "📁 Add to playlist" to the Audius/Originals song menu (nx22)
  if (window.NXMU && NXMU.menu) {
    const o = NXMU.menu;
    NXMU.menu = function (t, fromFull) { const r = o.apply(this, arguments); try { if (t && t.t) { const st = [...document.querySelectorAll('.veil .sheet')].pop(); const g = st && st.querySelector('.mgroup'); if (g && !g.querySelector('[data-m=upl]')) { const b = document.createElement('button'); b.className = 'mitem'; b.dataset.m = 'upl'; b.innerHTML = '<span style="font-size:18px">📁</span><span class="grow">Add to playlist</span>'; b.onclick = ev => { ev.stopPropagation(); const v = st.closest('.veil'); v && v.close ? v.close() : v && v.remove(); U.add(t.t, t.title); }; g.insertBefore(b, g.firstChild); } } } catch (e) {} return r; };
  }
  // added songs (nx25): replace the numbered text menu with a glass sheet
  if (window.NXSG) {
    const X = window.NXSG;
    X.menu = async function (s) {
      if (!s) return; const staff = typeof isStaff === 'function' ? isStaff() : false;
      const v = sheet(`<div class="sharepre">${s.thumb ? `<img src="${h(s.thumb)}" alt="" style="width:48px;height:48px;border-radius:10px;object-fit:cover">` : ''}<span><b>${h(s.title)}</b><small>${h(s.artist || '')}</small></span></div><div class="mgroup">
        <button class="mitem" data-m="play"><span style="font-size:18px">▶️</span><span class="grow">Play</span></button>
        <button class="mitem" data-m="upl"><span style="font-size:18px">📁</span><span class="grow">Add to playlist</span></button>
        <button class="mitem" data-m="share"><span style="font-size:18px">📤</span><span class="grow">Send to a chat</span></button>
        <button class="mitem" data-m="report"><span style="font-size:18px">🚩</span><span class="grow">Report song</span></button>
        ${s.mine ? '<button class="mitem" data-m="rm" style="color:#f23f43"><span style="font-size:18px">🗑️</span><span class="grow">Remove my song</span></button>' : ''}
        ${staff ? '<button class="mitem" data-m="hide"><span style="font-size:18px">🙈</span><span class="grow">Hide <small style="color:var(--dim)">(Elders)</small></span></button><button class="mitem" data-m="rmall" style="color:#f23f43"><span style="font-size:18px">❌</span><span class="grow">Remove for everyone <small style="color:var(--dim)">(Elders)</small></span></button>' : ''}
      </div>`);
      v.querySelectorAll('[data-m]').forEach(b => b.onclick = async () => { const a = b.dataset.m; v.close();
        try {
          if (a === 'play') return X.play(s);
          if (a === 'upl') return U.add('u:' + s.id, s.title);
          if (a === 'share') { if (X.share) return X.share(s); if (window.NXMU && NXMU.share) return NXMU.share({ t: 'u:' + s.id, title: s.title, artist: s.artist, art: s.thumb }); return; }
          if (a === 'report') return X.report(s);
          if (a === 'rm') { if (!(await NXUI.confirm('Remove "' + s.title + '"?', { danger: true }))) return; await api('/mu/song/' + s.id + '/remove', { body: {} }); toast('Removed'); }
          if (a === 'hide') { await api('/mu/song/' + s.id + '/hide', { body: { on: true } }); toast('Hidden 🙈'); }
          if (a === 'rmall') { if (!(await NXUI.confirm('Remove "' + s.title + '" for everyone?', { danger: true }))) return; await api('/mu/song/' + s.id + '/remove', { body: {} }); toast('Removed'); }
        } catch (e) { toast(e.message); } });
    };
  }
})();
