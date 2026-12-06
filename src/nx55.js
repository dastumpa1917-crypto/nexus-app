/* Nexus v40 (NX40PS): 🎵 Profile song — a permanent song card on your profile; visitors tap ▶ to play (never autoplays). Change it any time from your profile. Namespace NX40PS. */
(function () {
  if (window.NX40PS) return; const PS = window.NX40PS = { cache: {} };
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const tst = m => { try { toast(m); } catch (e) {} };
  const css = document.createElement('style');
  css.textContent = `.nx40ps{display:flex;align-items:center;gap:10px;margin:10px 0;padding:8px 10px;border-radius:14px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);max-width:360px}
.nx40ps .cv{width:44px;height:44px;border-radius:10px;object-fit:cover;background:linear-gradient(135deg,#8B5CF6,#EC4899);display:grid;place-items:center;font-size:20px;flex:none}
.nx40ps .tt{flex:1;min-width:0}.nx40ps .tt small{display:block;font-size:11px;opacity:.7}.nx40ps .tt b,.nx40ps .tt span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nx40ps .tt span{font-size:12px;opacity:.75}
.nx40ps .pl{width:38px;height:38px;border-radius:50%;border:0;background:#fff;color:#111;font-size:16px;cursor:pointer;flex:none}.nx40ps .ch{border:0;background:rgba(255,255,255,.1);color:inherit;border-radius:10px;padding:6px 9px;font:inherit;font-size:12px;cursor:pointer;flex:none}
.nx40ps.add{cursor:pointer;justify-content:flex-start}.nx40psr .row2{display:flex;align-items:center;gap:10px;padding:7px 4px;cursor:pointer;border-radius:10px}.nx40psr .row2:hover{background:rgba(255,255,255,.05)}.nx40psr img,.nx40psr .ni{width:42px;height:42px;border-radius:8px;object-fit:cover;background:#333;flex:none}.nx40psr .row2 b,.nx40psr .row2 small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nx40psr .row2 small{opacity:.7;font-size:12px}.nx40psr .sec{font-weight:800;font-size:12px;opacity:.7;margin:10px 0 2px}`;
  document.head.appendChild(css);
  async function get(uid, force) { const c = PS.cache[uid]; if (c && !force && Date.now() - c.at < 60000) return c.song; try { const d = await api('/v40/psong/' + uid); PS.cache[uid] = { song: d.song, at: Date.now() }; } catch (e) { PS.cache[uid] = { song: null, at: Date.now() }; } return PS.cache[uid].song; }
  function play(s, uid) {
    if (!s) return;
    if (s.v) { NXYT.open({ src: 'yt', id: 0, pid: 'ps:' + uid + ':' + s.v, title: s.title, author: s.artist, ids: [s.v] }, 0, s.v); return; }
    NXMU.play([{ t: s.t, title: s.title, artist: s.artist, art: s.art, art_s: s.art, stream: s.stream || undefined }], 0);
  }
  PS.play = play;
  function cardHtml(s, mine) {
    if (!s) return mine ? '<span class="cv">🎵</span><span class="tt"><b>Add a profile song</b><span>Pick a song for your profile</span></span><button class="ch" data-ps="pick">＋ Add</button>' : '';
    return `${s.art ? `<img class="cv" src="${h(s.art)}" alt="">` : '<span class="cv">🎵</span>'}<span class="tt"><small>🎵 Profile song</small><b>${h(s.title)}</b><span>${h(s.artist || '')}</span></span><button class="pl" data-ps="play" aria-label="Play">▶</button>${mine ? '<button class="ch" data-ps="pick">Change</button>' : ''}`;
  }
  function paint() {
    if (typeof S === 'undefined' || !S.me) return;
    document.querySelectorAll('.prof-name').forEach(n => {
      const scr = n.closest('.upscroll, .viewer, .sheet, .screen, .scr, #profile, .page') || n.parentElement.parentElement;
      const av = (scr || document).querySelector('.prof-av [data-pv], .prof-banner [data-pv]') || (scr && scr.parentElement && scr.parentElement.querySelector('.prof-av [data-pv], .prof-banner [data-pv]')); if (!av) return;
      const uid = +av.dataset.pv; const mine = uid === S.me.id; const after = n.parentElement.querySelector('.prof-user') || n;
      let card = n.parentElement.querySelector(':scope > .nx40ps');
      const c = PS.cache[uid]; if (!c || Date.now() - c.at > 60000) { if (!PS.cache['l' + uid]) { PS.cache['l' + uid] = 1; get(uid).then(() => { delete PS.cache['l' + uid]; paint(); }); } if (!c) return; }
      const s = c.song; const hv = cardHtml(s, mine);
      if (!hv) { if (card) card.remove(); return; }
      if (!card) { card = document.createElement('div'); card.className = 'nx40ps'; after.after(card); card._h = ''; }
      if (card._h !== hv) { card._h = hv; card.innerHTML = hv; card.classList.toggle('add', !s); }
      card.querySelectorAll('[data-ps]').forEach(b => b.onclick = e => { e.stopPropagation(); if (b.dataset.ps === 'play') play(PS.cache[uid].song, uid); else picker(); });
    });
  }
  PS.paint = paint;
  function picker() {
    const v = sheet(`<div class="nx40psr"><h2>🎵 Profile song</h2><p class="sub">It stays on your profile until you change it. Friends tap ▶ to listen.</p><input class="in" id="nx40psq" placeholder="Search Hits, Nexus songs, YouTube…" autocomplete="off"><div id="nx40psres"></div>${PS.cache[S.me.id] && PS.cache[S.me.id].song ? '<button class="btn sec" id="nx40psclr" style="width:100%;margin-top:12px">Remove profile song</button>' : ''}</div>`);
    const q = v.querySelector('#nx40psq'); const res = v.querySelector('#nx40psres'); let tm = 0, seq = 0, items = [];
    const clr = v.querySelector('#nx40psclr'); if (clr) clr.onclick = async () => { try { await api('/v40/psong/clear', { body: {} }); PS.cache[S.me.id] = { song: null, at: Date.now() }; v.close(); tst('Profile song removed'); paint(); } catch (e) { tst(e.message); } };
    q.oninput = () => { clearTimeout(tm); tm = setTimeout(async () => { const s = q.value.trim(); const my = ++seq; if (s.length < 2) { res.innerHTML = ''; return; } res.innerHTML = '<p class="sub">Searching…</p>';
      const sec = { hits: [], songs: [], orig: [], yt: [] };
      try { const d = await api('/mu/search?q=' + encodeURIComponent(s)); sec.hits = (d.hits || []).slice(0, 6).map(x => ({ t: 'y:' + x.v, title: x.t, artist: x.a, art: 'https://i.ytimg.com/vi/' + x.v + '/mqdefault.jpg' }));
        sec.songs = (d.songs || []).filter(g => g.platform === 'yt').slice(0, 6).map(g => ({ t: 'u:' + g.id, title: g.title, artist: g.artist, art: g.thumb }));
        sec.orig = (d.originals || []).slice(0, 4).map(o => ({ t: o.t, title: o.title, artist: o.artist, art: o.art })); } catch (e) {}
      try { const y = await api('/yt/search?q=' + encodeURIComponent(s)); const seen = new Set(sec.hits.map(x => x.t)); sec.yt = (y.items || []).map(x => ({ t: 'y:' + x.v, title: x.t, artist: x.a, art: 'https://i.ytimg.com/vi/' + x.v + '/mqdefault.jpg' })).filter(x => !seen.has(x.t)).slice(0, 8); } catch (e) {}
      if (my !== seq) return; items = []; let html = '';
      for (const [k, label] of [['hits', '🔥 Hits'], ['songs', '🎶 Nexus songs'], ['orig', '⭐ Nexus Originals'], ['yt', '▶️ YouTube']]) { if (!sec[k].length) continue; html += `<div class="sec">${label}</div>` + sec[k].map(x => { items.push(x); return `<div class="row2" data-i="${items.length - 1}">${x.art ? `<img src="${h(x.art)}" alt="">` : '<span class="ni"></span>'}<span style="min-width:0"><b>${h(x.title)}</b><small>${h(x.artist || '')}</small></span></div>`; }).join(''); }
      res.innerHTML = html || '<p class="sub">Not found 😕</p>';
      res.querySelectorAll('[data-i]').forEach(r => r.onclick = async () => { const x = items[+r.dataset.i]; try { const d = await api('/v40/psong', { body: { t: x.t, title: x.title, artist: x.artist, art: x.art } }); PS.cache[S.me.id] = { song: d.song, at: Date.now() }; v.close(); tst('🎵 Profile song set!'); paint(); } catch (e) { tst(e.message); } });
    }, 450); };
    setTimeout(() => q.focus(), 200);
  }
  PS.picker = picker;
  let mt = 0; new MutationObserver(() => { if (mt) return; mt = setTimeout(() => { mt = 0; try { paint(); } catch (e) {} }, 200); }).observe(document.body, { childList: true, subtree: true });
})();
