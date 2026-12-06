/* nx26.js — v3.7 PERSISTENT SPOTIFY PLAYER: ONE official Spotify embed (Spotify iFrame API: createController, loadUri, play, togglePlay, seek,
   playback_update) mounted at the app root, never destroyed on navigation. Popup shows the Spotify player; minimise → the Nexus mini bar
   (cover, title, artist, ⏯) and the embed keeps playing tucked under the cover image (inside the viewport, never display:none).
   Only one source plays at a time (Spotify / YouTube / Audius). Spotify plays 30-second previews unless the listener is logged in to Spotify.
   Namespace: nxsp* / window.NXSP only. */
(function () {
  if (window.NXSP) return;
  const X = window.NXSP = { active: false, mode: 'off', paused: true, pos: 0, dur: 0, cur: null, ctl: null };
  const $e = (s, r) => (r || document).querySelector(s);
  const h = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tst = m => { try { (window.toast || alert)(m); } catch (e) {} };
  const IC = () => (window.NXMU && window.NXMU.IC2) || {};
  const ICF = { play: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>', pause: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>', down: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>' };
  const ic = k => IC()[k] || ICF[k] || '';
  const fmt = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const authed = () => typeof S !== 'undefined' && S.token;
  const css = document.createElement('style');
  css.textContent = `
#nxsp-host{position:fixed;display:none;z-index:35;overflow:hidden;border-radius:11px;background:#121212}
#nxsp-host.pop{z-index:47;border-radius:14px;box-shadow:0 18px 50px rgba(0,0,0,.55)}
#nxsp-host.cov{pointer-events:none}#nxsp-host.cov.dot{border-radius:50%}
#nxsp-host iframe{display:block;width:100%!important;height:100%!important;border:0}
body.nxsp-on #nxmu-mini{display:none!important}
#nxsp-mini{transition:none!important;z-index:36}#nxsp-mini .nxsp-cv{position:relative;z-index:2;animation:none!important}
.nxsp-pop .nxsp-art{width:min(52vw,230px);aspect-ratio:1;border-radius:20px;object-fit:cover;display:block;margin:6px auto 10px;box-shadow:0 14px 40px rgba(0,0,0,.55);background:linear-gradient(135deg,#1DB954,#0d5c2b)}
.nxsp-pop .nxsp-ti{text-align:center;padding:0 18px}.nxsp-pop .nxsp-ti b{display:block;font-size:19px}.nxsp-pop .nxsp-ti small{display:block;color:#c9c3e3;font-size:14px;margin-top:2px}
.nxsp-vbox{margin:12px auto 0}
.nxsp-pad{padding:4px 18px 30px}
`;
  document.head.appendChild(css);
  const host = document.createElement('div'); host.id = 'nxsp-host'; host.innerHTML = '<div id="nxsp-frame"></div>'; document.body.appendChild(host);
  const mini = document.createElement('div'); mini.id = 'nxsp-mini'; mini.className = 'nxmu-mini nxyt-mini nxsp-mini'; mini.style.display = 'none'; document.body.appendChild(mini);

  X.loadApi = function () {
    if (X.api) return Promise.resolve(X.api);
    if (X.apiP) return X.apiP;
    X.apiP = new Promise((res, rej) => {
      const prev = window.onSpotifyIframeApiReady;
      window.onSpotifyIframeApiReady = api => { X.api = api; try { prev && prev(api); } catch (e) {} res(api); };
      const s = document.createElement('script'); s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true;
      s.onerror = () => { X.apiP = null; rej(new Error('Spotify player could not load. Check your internet.')); };
      document.head.appendChild(s);
    });
    return X.apiP;
  };
  const boxH = () => X.cur && X.cur.kind === 'playlist' ? 352 : 152;
  X.open = async function (item) {
    if (!item || !item.uri) return;
    if (!authed()) return tst('Log in first');
    try { window.NXYT && window.NXYT.close(); } catch (e) {}
    try { window.NXMU && window.NXMU.pause(); } catch (e) {}
    const same = X.cur && X.cur.uri === item.uri && X.ctl;
    X.cur = item; X.active = true; document.body.classList.add('nxsp-on');
    if (!same) { X.pos = 0; X.dur = 0; X.paused = true; }
    X.expand();
    let api; try { api = await X.loadApi(); } catch (e) { tst(e.message); return; }
    if (!X.ctl) {
      const el = document.getElementById('nxsp-frame');
      api.createController(el, { uri: item.uri, width: '100%', height: boxH() }, ctl => {
        X.ctl = ctl;
        ctl.addListener('ready', () => { X.ready = true; try { ctl.play(); } catch (e) {} });
        ctl.addListener('playback_update', e => { const d = (e && e.data) || {}; X.paused = !!d.isPaused; X.pos = (d.position || 0) / 1000; X.dur = (d.duration || 0) / 1000; X.buf = !!d.isBuffering; if (!X.paused) { try { window.NXMU && window.NXMU.audio && !window.NXMU.audio.paused && window.NXMU.pause(); } catch (er) {} } draw(); });
      });
    } else if (same) { if (X.paused) X.ctl.play(); }
    else { X.ctl.loadUri(item.uri); setTimeout(() => { try { X.ctl.play(); } catch (e) {} }, 700); }
  };
  X.toggle = function () { if (!X.ctl) return; if (X.paused) { try { window.NXMU && window.NXMU.pause(); } catch (e) {} } X.ctl.togglePlay(); };
  X.close = function () {
    if (!X.active) return;
    try { X.ctl && X.ctl.pause(); } catch (e) {}
    X.active = false; X.mode = 'off'; X.paused = true;
    const f = document.getElementById('nxsp-pop'); if (f) f.remove();
    host.style.display = 'none'; mini.style.display = 'none'; document.body.classList.remove('nxsp-on');
    try { window.NXMU && window.NXMU.place && window.NXMU.place(); } catch (e) {}
  };
  X.expand = function () {
    if (!X.active) return;
    let f = document.getElementById('nxsp-pop');
    if (!f) { f = document.createElement('div'); f.id = 'nxsp-pop'; f.className = 'nxmu-full nxyt-pop nxsp-pop'; document.body.appendChild(f); try { history.pushState && history.pushState({ nxsp: 1 }, ''); } catch (e) {} }
    X.mode = 'pop'; f._built = 0; draw(); place();
  };
  X.collapse = function () { const f = document.getElementById('nxsp-pop'); if (f) f.remove(); if (X.active) X.mode = 'tile'; place(); draw(); };
  window.addEventListener('popstate', () => { if (document.getElementById('nxsp-pop')) X.collapse(); });
  const badge = () => (window.NXSG && window.NXSG.badge) ? window.NXSG.badge('sp', true) : 'Spotify';
  function draw() {
    const c = X.cur || {};
    const f = document.getElementById('nxsp-pop');
    if (f && !f._built) {
      f._built = 1;
      f.innerHTML = `<div class="bgart" style="${c.thumb ? `background-image:url('${h(c.thumb)}')` : ''}"></div>
        <div class="nxmu-fh"><button data-s="down" aria-label="Minimise">${ic('down')}</button><span class="ttl">Playing from Spotify${c.kind === 'playlist' ? ' · ' + h(c.title) : ''}</span><button data-s="x" aria-label="Stop and close" style="font-size:16px">✕</button></div>
        <div class="nxsp-pad">${c.thumb ? `<img class="nxsp-art" src="${h(c.thumb)}" alt="">` : ''}
          <div class="nxsp-ti"><b>${h(c.title)}</b><small>${h(c.artist || '')}</small>${badge()}</div>
          <div class="nxsp-vbox" style="height:${boxH()}px"></div>
          <div class="nxmu-seek"><input type="range" id="nxsp-seek" min="0" step="0.5" max="0" value="0" aria-label="Seek"><div class="nxmu-times"><span id="nxsp-tc">0:00</span><span id="nxsp-td">0:00</span></div></div>
          <div class="nxmu-fx nxyt-fx"><button data-s="pp" class="big" aria-label="Play or pause"></button></div>
          <div class="nxmu-f2"><button data-s="down">${ic('down')} Minimise</button><a href="${h(c.url || '#')}" target="_blank" rel="noopener" style="color:#5be38d;text-decoration:none;align-self:center">Open in Spotify ↗</a>${c.song ? '<button data-s="rep">🚩 Report</button>' : ''}</div>
          <div class="nxyt-note">🎧 30-sec preview unless logged in to Spotify.${c.kind === 'playlist' ? ' Pick songs and skip ⏭ inside the Spotify player.' : ''} Keeps playing while you use Nexus; stops if you close the app or lock the phone.</div>
        </div>`;
      const sk = $e('#nxsp-seek', f);
      sk.oninput = () => { sk._drag = 1; $e('#nxsp-tc', f).textContent = fmt(sk.value); };
      sk.onchange = () => { try { X.ctl && X.ctl.seek(Number(sk.value)); } catch (e) {} sk._drag = 0; };
      f.onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; const a = b.dataset.s;
        if (a === 'down') { if (history.state && history.state.nxsp) history.back(); else X.collapse(); }
        else if (a === 'x') { if (history.state && history.state.nxsp) history.back(); X.close(); }
        else if (a === 'pp') X.toggle(); else if (a === 'rep' && c.song && window.NXSG) window.NXSG.report(c.song); };
    }
    if (f) {
      const pp = $e('[data-s="pp"]', f); const pi = X.paused ? ic('play') : ic('pause'); if (pp && pp._i !== pi) { pp.innerHTML = pi; pp._i = pi; }
      const sk = $e('#nxsp-seek', f); if (sk && !sk._drag) { sk.max = X.dur || 0; sk.value = X.pos || 0; $e('#nxsp-tc', f).textContent = fmt(X.pos); }
      const td = $e('#nxsp-td', f); if (td) td.textContent = fmt(X.dur);
    }
    drawMini();
  }
  function drawMini() {
    if (!X.active || X.mode !== 'tile') { mini.style.display = 'none'; return; }
    const c = X.cur || {}; const key = [c.uri, X.paused].join('|');
    if (mini._k !== key) {
      mini._k = key;
      mini.innerHTML = `${c.thumb ? `<img class="nxsp-cv" src="${h(c.thumb)}" alt="" style="object-fit:cover">` : '<div class="nxmu-noart nxsp-cv" style="background:linear-gradient(135deg,#1DB954,#0d5c2b)">🎧</div>'}<span class="nxmu-mt" data-a="open"><b>${h(c.title)}</b><small>${(window.NXSG && window.NXSG.badge) ? window.NXSG.badge('sp') : 'Spotify'} ${h(c.artist || '')}</small></span>
        <button class="pp" data-a="pp" aria-label="${X.paused ? 'Play' : 'Pause'}">${X.paused ? ic('play') : ic('pause')}</button><button class="x" data-a="x" aria-label="Close player">✕</button>
        <div class="nxmu-mprog"><i></i></div>`;
    }
    const pr = $e('.nxmu-mprog i', mini); if (pr) pr.style.width = (X.dur ? X.pos / X.dur * 100 : 0).toFixed(2) + '%';
  }
  mini.addEventListener('click', e => { const b = e.target.closest('[data-a]'); const a = b ? b.dataset.a : 'open'; e.stopPropagation();
    if (a === 'pp') X.toggle(); else if (a === 'x') X.close(); else X.expand(); });
  function place() {
    if (X.active && !authed()) { X.close(); return; }
    if (!X.active) { host.style.display = 'none'; mini.style.display = 'none'; return; }
    const pop = document.getElementById('nxsp-pop');
    if (!pop && X.mode === 'pop') X.mode = 'tile';
    const vw = window.innerWidth, vh = window.innerHeight;
    if (X.mode === 'pop' && pop) {
      const vb = $e('.nxsp-vbox', pop); if (!vb) return; const r = vb.getBoundingClientRect();
      host.className = 'pop'; Object.assign(host.style, { display: 'block', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
      mini.style.display = 'none'; return;
    }
    const appEl = document.getElementById('app'); const a = appEl ? appEl.getBoundingClientRect() : { left: 0, right: vw, top: 0, bottom: vh, width: vw };
    const chat = document.getElementById('chat'); const nav = appEl && appEl.querySelector('nav.bottom'); const scr = appEl && appEl.querySelector('.screen');
    const chatOpen = chat && chat.offsetParent !== null && !(scr && scr.id === 'nxmu');
    drawMini();
    mini.style.display = 'flex'; mini.classList.toggle('dot', !!chatOpen);
    if (chatOpen) { mini.style.top = (a.top + 64) + 'px'; mini.style.bottom = 'auto'; mini.style.left = (a.right - 64) + 'px'; mini.style.width = '52px'; }
    else { mini.style.top = 'auto'; mini.style.left = (a.left + 10) + 'px'; mini.style.width = (a.width - 20) + 'px';
      let b; if (!scr && nav && nav.offsetParent !== null) { const n = nav.getBoundingClientRect(); b = Math.max(8, vh - n.top + 8); } else b = Math.max(10, vh - a.bottom + 10); mini.style.bottom = b + 'px'; }
    const cv = $e('.nxsp-cv', mini); const r = cv ? cv.getBoundingClientRect() : { left: a.left + 17, top: vh - 70, width: 44, height: 44 };
    host.className = 'cov' + (chatOpen ? ' dot' : '');
    Object.assign(host.style, { display: 'block', left: Math.max(0, Math.round(r.left)) + 'px', top: Math.max(0, Math.round(r.top)) + 'px', width: Math.round(r.width) + 'px', height: Math.round(r.height) + 'px' });
  }
  X.place = place;
  setInterval(place, 400); window.addEventListener('resize', place);
  // only one thing plays at a time: an Audius / Original song starting stops Spotify
  function hookAudio() { const au = window.NXMU && window.NXMU.audio; if (!au || au._nxsp) return; au._nxsp = 1; au.addEventListener('play', () => { if (X.active) X.close(); }); }
  hookAudio(); setTimeout(hookAudio, 1500); setTimeout(hookAudio, 5000);
  try { const md = navigator.mediaDevices; if (md && md.getUserMedia && !md._nxsp) { const og = md.getUserMedia.bind(md); md.getUserMedia = function (c) { if (c && c.audio && X.active && !X.paused) { try { X.ctl.pause(); } catch (e) {} } return og(c); }; md._nxsp = 1; } } catch (e) {}
})();
