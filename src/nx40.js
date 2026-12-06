/* Nexus v39c (NX39C): friend-finder replies pushed privately (reply to a bot) + styles. */
(function () {
  if (window.NX39C) return; const NX39C = window.NX39C = {};
  const css = document.createElement('style');
  css.textContent = `.nx39c-ff{display:flex;flex-direction:column;gap:6px;margin:8px 0 4px}
.nx39c-ffrow{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:8px 10px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.08);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:inherit;cursor:pointer}
.nx39c-ffrow .t{flex:1;display:flex;flex-direction:column;min-width:0}.nx39c-ffrow .t small{opacity:.75;white-space:normal}
.nx39c-go{font-size:12px;opacity:.8;white-space:nowrap}.nx39c-ffnote{opacity:.7}`;
  document.head.appendChild(css);
  const orig = window.onEvent;
  if (typeof orig === 'function') window.onEvent = function (ev, d) {
    if (ev === 'bteph') { try { if (S.chat && d && S.chat.id === d.conv_id && window.NXBT_showEph) window.NXBT_showEph(d.ephemeral, d.u); } catch (e) {} return; }
    return orig.apply(this, arguments);
  };
})();

/* ---- v39c: Notes row shows friends' notes (same age group, no blocks; server decides) ---- */
(function () {
  const N = window.NX39C; N.notes = []; N.notesAt = 0;
  async function loadNotes(force) {
    if (typeof S === 'undefined' || !S.me) return; if (!force && Date.now() - N.notesAt < 60000) return; N.notesAt = Date.now();
    try { const d = await api('/bt39c/notes'); const sig = JSON.stringify(d.notes || []); if (sig !== N.sig) { N.sig = sig; N.notes = d.notes || []; try { if (typeof refreshListUI === 'function') refreshListUI(); } catch (e) {} } } catch (e) {}
  }
  N.loadNotes = loadNotes;
  if (typeof window.notesRow === 'function') {
    window.notesRow = function () {
      loadNotes(false);
      const dms = (S.convs || []).filter(c => c.type === 'dm').map(other);
      const seen = new Set([S.me.id]); const items = [{ ...S.me, mine: true }];
      for (const u of N.notes) if (!seen.has(u.id)) { seen.add(u.id); const d = dms.find(x => x.id === u.id); items.push({ ...(d || {}), ...u }); }
      for (const u of dms.filter(u => u.note)) if (!seen.has(u.id)) { seen.add(u.id); items.push(u); }
      for (const u of dms.filter(u => !u.note)) if (!seen.has(u.id)) { seen.add(u.id); items.push(u); }
      return `<div class="notes">${items.slice(0, 16).map(u => `<button class="note-it" data-note="${u.id}"><span class="note-b ${u.note ? '' : 'empty'}">${u.note ? esc(u.note) : (u.mine ? '+ Note' : '…')}</span>${avatar(u, 54, !u.mine, 'var(--bg2)')}<small>${u.mine ? 'Your note' : esc(u.display_name)}</small></button>`).join('')}</div>`;
    };
  }
  // a friend with a note but no chat yet: open their profile instead of a missing chat
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.note-it[data-note]'); if (!b || e.target.closest('.nxnm-chip')) return;
    const id = +b.dataset.note; if (typeof S === 'undefined' || id === S.me.id) return;
    const has = (S.convs || []).some(c => c.type === 'dm' && other(c).id === id);
    if (!has) { e.stopPropagation(); e.preventDefault(); try { profileSheet(id); } catch (x) {} }
  }, true);
  setTimeout(() => loadNotes(true), 2500);
})();

/* ---- v39c: Server settings → 🤖 Bots → 💬 Auto-chat ---- */
(function () {
  async function paint(card, sid) {
    let d; try { d = await api('/bt39c/ac/' + sid); } catch (e) { return; }
    let el = card.querySelector('#nx39cac'); if (!el) { el = document.createElement('div'); el.id = 'nx39cac'; card.appendChild(el); }
    const locked = !d.unlocked, nochat = !d.has_chat_bot;
    const note = locked ? `🔒 Add ${d.min}+ bots to unlock Auto-chat (this server has ${d.n_bots}).` : nochat ? 'Add Mimi, Roxy or Jimmi to use Auto-chat.' : d.on ? 'Mimi, Roxy and Jimmi join in without “/”: they answer “hi” and casual questions, and start a fun chat when it’s quiet (not at night).' : 'Off: bots answer only to “/” and replies.';
    el.innerHTML = `<div class="nx39c-acrow" style="display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);${locked || nochat ? 'opacity:.55' : ''}">
      <span class="grow" style="flex:1"><b>💬 Auto-chat</b><br><small style="opacity:.8">${esc(note)}</small></span>
      <label style="display:flex;align-items:center;gap:6px"><input type="checkbox" id="nx39cacsw" ${d.set_on ? 'checked' : ''} ${locked || nochat || !d.can_manage ? 'disabled' : ''} style="width:22px;height:22px"></label></div>`;
    const sw = el.querySelector('#nx39cacsw');
    sw.onchange = async () => { try { await api('/bt39c/ac/' + sid, { body: { on: sw.checked } }); toast(sw.checked ? '💬 Auto-chat ON' : 'Auto-chat OFF'); paint(card, sid); } catch (x) { toast(x.message); sw.checked = !sw.checked; } };
  }
  window.NX39C.paintAc = paint;
  new MutationObserver(() => {
    const card = document.getElementById('nxbtcard');
    if (card && !card.dataset.nx39c && window.NXPV && NXPV.cur) { card.dataset.nx39c = '1'; paint(card, NXPV.cur); }
  }).observe(document.body, { childList: true, subtree: true });
})();

/* ---- v39c: 🎵 Music on Notes picker: Nexus songs, Hits, Originals, Audius + YouTube (when the key is set) ---- */
(function () {
  const NXNM = window.NXNM; if (!NXNM) return;
  const origPlay = NXNM.play;
  NXNM.play = function (m) {
    if (m && (m.src === 'au' || m.src === 'or') && window.NXMU && NXMU.play) {
      const t = m.src === 'au' ? { t: 'a:' + m.ext, src: 'audius', id: m.ext, title: m.title, artist: m.artist, art: m.thumb, art_s: m.thumb, stream: 'https://api.audius.co/v1/tracks/' + encodeURIComponent(m.ext) + '/stream?app_name=Nexus', via: 'Audius' }
        : { t: 'o:' + m.ext, src: 'orig', id: +m.ext, title: m.title, artist: m.artist, art: m.thumb, art_s: m.thumb, stream: '/api/mu/o/' + m.ext + '/stream', via: 'Nexus Originals' };
      try { return NXMU.play([t], 0); } catch (e) { return toast('Music player not ready'); }
    }
    return origPlay.apply(this, arguments);
  };
  NXNM.picker = function (after) {
    const v = sheet(`<h2>🎵 Add music to your note</h2><input class="in" id="nxnmq" placeholder="Search a song or singer…" autocomplete="off"><div id="nxnmres"><p class="sub">Type at least 2 letters.</p></div>`);
    v.style.zIndex = '170'; // above the note editor (z 150): it opened behind it, so nobody could pick a song
    const q = v.querySelector('#nxnmq'), res = v.querySelector('#nxnmres'); let tm = 0, seq = 0, last = [];
    const SRC = { yt: 'YouTube Music', sg: 'Nexus', au: 'Audius', or: 'Nexus Original', ys: 'YouTube' };
    const row = (x, i) => `<button class="nxnm-pick" data-i="${i}"><img src="${esc(x.thumb || '')}" alt="" onerror="this.style.visibility='hidden'"><span><b>${esc(x.title)}</b><small>${esc(x.artist || '')} · ${SRC[x.kind] || ''}</small></span></button>`;
    const draw = (secs) => {
      last = []; let html = '';
      for (const [t, list] of secs) { if (!list.length) continue; html += `<div class="nxnm-sec">${t}</div>` + list.map(x => { last.push(x); return row(x, last.length - 1); }).join(''); }
      res.innerHTML = html || '<p class="sub">Not found 😕 Try another name, or paste a YouTube link in Music.</p>';
      res.querySelectorAll('[data-i]').forEach(b => b.onclick = async () => {
        const x = last[+b.dataset.i]; let song;
        if (x.kind === 'sg') song = { src: 'sg', id: x.id }; else if (x.kind === 'au') song = { src: 'au', id: x.id, t: x.title, a: x.artist, thumb: x.thumb }; else if (x.kind === 'or') song = { src: 'or', id: x.id }; else song = { src: 'yt', v: x.v, t: x.title, a: x.artist };
        try { const r = await api('/nm/set', { body: { song } }); NXNM.cache[S.me.id] = r.music; NXNM.at[S.me.id] = Date.now(); v.close(); toast('🎵 Music added to your note'); NXNM.paint(true); if (after) after(r.music); } catch (e) { toast(e.message); }
      });
    };
    q.oninput = () => { clearTimeout(tm); tm = setTimeout(async () => {
      const s = q.value.trim(); const my = ++seq; if (s.length < 2) { res.innerHTML = '<p class="sub">Type at least 2 letters.</p>'; return; }
      res.innerHTML = '<p class="sub">Searching…</p>';
      let d = {}; try { d = await api('/mu/search?q=' + encodeURIComponent(s)); } catch (x) { if (my === seq) res.innerHTML = `<p class="sub">${esc(x.message)}</p>`; return; }
      if (my !== seq) return;
      const songs = (d.songs || []).filter(g => g.platform !== 'sp').map(g => ({ kind: 'sg', id: g.id, title: g.title, artist: g.artist, thumb: g.thumb }));
      const hits = (d.hits || []).map(h => ({ kind: 'yt', v: h.v, title: h.t, artist: h.a, thumb: 'https://i.ytimg.com/vi/' + h.v + '/mqdefault.jpg' }));
      const origs = (d.originals || []).slice(0, 6).map(o => ({ kind: 'or', id: o.id, title: o.title, artist: o.artist, thumb: o.art_s || o.art }));
      const aud = (d.tracks || []).slice(0, 8).map(t => ({ kind: 'au', id: t.id, title: t.title, artist: t.artist, thumb: t.art_s || t.art }));
      const secs = [['🎵 Nexus songs', songs], ['🔥 Hits', hits], ['⭐ Nexus Originals', origs], ['🎧 Audius', aud]];
      draw(secs);
      try { const y = await api('/yt/search?q=' + encodeURIComponent(s)); if (my !== seq) return; const yi = (y.items || []).slice(0, 8).map(x => ({ kind: 'ys', v: x.v, title: x.t, artist: x.a, thumb: x.th }));
        if (yi.length) draw([...secs, ['▶️ YouTube', yi]]); } catch (e) {}
    }, 600); };
    setTimeout(() => q.focus(), 150);
  };
})();
