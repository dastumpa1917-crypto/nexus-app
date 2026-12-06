/* nx24.js — v3.6 HITS PLAYER: one persistent official YouTube IFrame player (youtube-nocookie) mounted at the app root.
   Tap a YouTube playlist in 🔥 Hits → music-style popup (video box, title, artist, seek, ⏮ ⏯ ⏭, replay, repeat, shuffle, song list).
   Close/minimise → it keeps playing: Nexus mini bar + a small visible video tile (≥200×200, YouTube's minimum player size) while you use the whole app.
   Rules kept: the player is always visible while it plays (never 1px / opacity 0), no ad-blocking, no audio extraction. Namespace: nxyt* / window.NXYT only. */
(function () {
  if (window.NXYT) return;
  const $e = (s, r) => (r || document).querySelector(s);
  const h = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tst = m => { try { toast(m); } catch (e) {} };
  const fmt = s => { s = Math.max(0, Math.floor(Number(s) || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const thumb = (id, q) => id ? 'https://i.ytimg.com/vi/' + id + '/' + (q || 'mqdefault') + '.jpg' : '';
  const authed = () => (typeof S !== 'undefined') && S && S.token;
  const X = window.NXYT = { player: null, ready: false, cur: null, active: false, mode: 'off', vid: '', idx: -1, ids: [], meta: {}, rep: 'off', shuf: false, pos: null, st: -1, t: 0, d: 0, apiP: null, nav: 0 };
  const ICF = { prev: '⏮', next: '⏭', play: '▶', pause: '⏸', down: '⌄' };
  const IC = () => (window.NXMU && window.NXMU.IC2) || {};
  const ic = k => IC()[k] || ICF[k] || '';
  const css = document.createElement('style');
  css.textContent = `
#nxyt-host{position:fixed;display:none;z-index:85;background:#000;border-radius:14px;overflow:hidden;box-shadow:0 12px 34px rgba(0,0,0,.6)}
#nxyt-host.pop{z-index:47;box-shadow:0 18px 50px rgba(0,0,0,.6)}
#nxyt-host .nxyt-fw{position:relative;width:100%;height:100%}
#nxyt-host iframe{display:block;width:100%;height:100%;border:0}
#nxyt-host .nxyt-strip{display:none;align-items:center;gap:2px;height:32px;padding:0 4px;background:rgba(20,16,34,.96);color:#fff;touch-action:none;user-select:none;-webkit-user-select:none}
#nxyt-host.tile .nxyt-strip{display:flex}
#nxyt-host .nxyt-strip button{background:none;border:0;color:#fff;width:30px;height:28px;border-radius:8px;display:grid;place-items:center;cursor:pointer;padding:0;font-size:14px}
#nxyt-host .nxyt-strip button svg{width:18px;height:18px}
#nxyt-host .nxyt-strip .grip{flex:1;cursor:grab;font-size:11px;color:#b7b0d6;text-align:center;letter-spacing:1px;overflow:hidden;white-space:nowrap}
body.nxyt-on #nxmu-mini{display:none!important} #nxyt-host.cov{z-index:35;border-radius:11px;box-shadow:none;pointer-events:none} #nxyt-host.cov.dot{border-radius:50%} #nxyt-host.cov .nxyt-strip{display:none} #nxyt-mini{transition:none!important} #nxyt-mini .nxyt-cv{position:relative;z-index:2;animation:none!important} #nxyt-mini.dot img.nxyt-cv{animation:none}
.nxyt-mini{z-index:36}
.nxyt-mini img{background:#000!important}
.nxyt-pop{z-index:46;animation:nxytFade .18s ease-out}
@keyframes nxytFade{from{opacity:0}to{opacity:1}}
.nxyt-pop .nxyt-vbox{flex:none;margin:4px 16px 0;border-radius:16px;background:rgba(0,0,0,.35)}
.nxyt-pop .nxyt-body{flex:1;min-height:0;overflow-y:auto;padding:0 0 calc(18px + env(safe-area-inset-bottom,0px))}
.nxyt-pop .nxyt-pad{padding:0 24px;max-width:520px;margin:0 auto;box-sizing:border-box}
.nxyt-q .nxmu-qlist{overflow:visible}
.nxyt-pop .nxmu-fti{margin-top:14px}
.nxyt-pop .nxyt-yt{display:inline-block;margin-top:4px;font-size:11.5px;color:#ffb4b4;text-decoration:none}
.nxyt-pop .nxyt-fx button.on{color:#ff4d6d}
.nxyt-pop .nxyt-fx .rep1{position:relative}.nxyt-pop .nxyt-fx .rep1::after{content:"1";position:absolute;font-size:9px;font-weight:800;right:4px;top:4px}
.nxyt-q h4{margin:16px 16px 6px;font-size:14px}
.nxyt-q .nxmu-row img{width:64px!important;height:36px!important;border-radius:6px!important;object-fit:cover}
.nxyt-q .nxmu-row.na{opacity:.45}
.nxyt-note{margin:12px 16px 0;font-size:11.5px;color:#a9a3c4;line-height:1.4;text-align:center}

/* ---------- v3.6 LIQUID GLASS look for Music (cards and bars blurred; long lists use cheap translucent fills) ---------- */
.nxmu-tabs button,.nxmu-chips button,.nxhits-card,.nxmu-mini,.nxyt-pop .nxmu-fx button,.nxyt-pop .nxmu-f2 button,#nxmu-full .nxmu-fx button,#nxmu-full .nxmu-f2 button,#nxyt-host .nxyt-strip,.nxhits-note{
  -webkit-backdrop-filter:blur(24px) saturate(180%);backdrop-filter:blur(24px) saturate(180%)}
.nxmu-tabs button{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 6px 18px rgba(0,0,0,.25);border-radius:18px}
.nxmu-tabs button.on{background:linear-gradient(135deg,rgba(139,92,246,.75),rgba(236,72,153,.7));border-color:rgba(255,255,255,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 8px 24px rgba(192,38,211,.35)}
.nxmu-chips button{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.15)}
.nxhits-card{border:1px solid rgba(255,255,255,.28)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 10px 26px rgba(0,0,0,.35);border-radius:20px;overflow:hidden}
.nxhits-card.yt{background:linear-gradient(140deg,rgba(255,0,51,.72),rgba(122,0,25,.62))}.nxhits-card.sp{background:linear-gradient(140deg,rgba(30,215,96,.7),rgba(12,90,42,.62))}
.nxhits-card::after,.nxmu-tabs button::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(160deg,rgba(255,255,255,.28),rgba(255,255,255,0) 45%);pointer-events:none}
.nxmu-tabs button{position:relative;overflow:hidden}
.nxhits-note{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:18px;box-shadow:inset 0 1px 0 rgba(255,255,255,.12)}
.nxmu-row{margin:4px 10px;border-radius:18px;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.08);box-shadow:inset 0 1px 0 rgba(255,255,255,.07);padding:7px 10px;transition:background .15s,transform .12s}
.nxmu-row:active,.nxhits-card:active,.nxmu-tabs button:active{transform:scale(.98);background-image:linear-gradient(160deg,rgba(255,255,255,.22),rgba(255,255,255,.04))}
.nxmu-row.cur{background:rgba(236,72,153,.12);border-color:rgba(236,72,153,.35)}
.nxmu-mini{background:rgba(30,24,52,.55)!important;border:1px solid rgba(255,255,255,.22)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 12px 34px rgba(0,0,0,.5)!important;border-radius:22px}
.nxyt-pop .nxmu-fx button,#nxmu-full .nxmu-fx button{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 6px 18px rgba(0,0,0,.3);width:50px;height:50px}
.nxyt-pop .nxmu-fx .big,#nxmu-full .nxmu-fx .big{width:74px;height:74px;background:rgba(255,255,255,.88);color:#111;border-color:rgba(255,255,255,.9);box-shadow:inset 0 1px 0 #fff,0 10px 30px rgba(255,255,255,.18)}
.nxyt-pop .nxmu-fx button:active,#nxmu-full .nxmu-fx button:active{transform:scale(.94);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 0 22px rgba(255,255,255,.35)}
.nxyt-pop .nxmu-f2 button,#nxmu-full .nxmu-f2 button{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.22);border-radius:18px}
.nxyt-glow{position:absolute;left:8%;right:8%;top:40px;height:300px;background-size:cover;background-position:center;filter:blur(46px) saturate(2);opacity:.75;z-index:-1;border-radius:50%;pointer-events:none}
.nxyt-pop .bgart{filter:blur(48px) brightness(.4) saturate(1.6)}
#nxmu-full .nxmu-fart{box-shadow:0 0 0 1px rgba(255,255,255,.18),0 30px 90px -10px rgba(236,72,153,.5),0 24px 60px rgba(0,0,0,.5)}
#nxyt-host{border:1px solid rgba(255,255,255,.25)}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){
  .nxmu-tabs button{background:#1d1830}.nxmu-mini{background:#1d1830!important}.nxyt-pop .nxmu-fx button,#nxmu-full .nxmu-fx button{background:#2a2442}.nxhits-note{background:#15121f}}
`;
  document.head.appendChild(css);

  // ---------- one persistent host at the app root (never destroyed on navigation) ----------
  const host = document.createElement('div'); host.id = 'nxyt-host';
  host.innerHTML = `<div class="nxyt-strip"><button data-y="pp" aria-label="Play or pause"></button><button data-y="next" aria-label="Next"></button><span class="grip" title="Drag to move">⋮⋮ drag</span><button data-y="open" aria-label="Open player"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></button><button data-y="x" aria-label="Close">✕</button></div><div class="nxyt-fw"><div id="nxyt-frame"></div></div>`;
  document.body.appendChild(host);
  const mini = document.createElement('div'); mini.id = 'nxyt-mini'; mini.className = 'nxmu-mini nxyt-mini'; mini.style.display = 'none';
  document.body.appendChild(mini);

  X.loadApi = function () {
    if (window.YT && window.YT.Player) return Promise.resolve();
    if (X.apiP) return X.apiP;
    X.apiP = new Promise((res, rej) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () { try { prev && prev(); } catch (e) {} res(); };
      const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.async = true;
      s.onerror = () => { X.apiP = null; rej(new Error('YouTube player could not load. Check your internet.')); };
      document.head.appendChild(s);
    });
    return X.apiP;
  };
  const P = (fn, ...a) => { try { const p = X.player; return p && typeof p[fn] === 'function' ? p[fn](...a) : undefined; } catch (e) { return undefined; } };
  const playing = () => X.st === 1 || X.st === 3;

  // ---------- open a playlist ----------
  X.open = async function (pl, index, want) {
    X.want = want || '';
    if (!pl || pl.src !== 'yt') return;
    if (!authed()) return tst('Log in first');
    try { if (window.NXMU) { window.NXMU.pause(); } } catch (e) {}
    try { window.NXSG && window.NXSG.closeSp && window.NXSG.closeSp(); } catch (e) {}
    const same = X.cur && X.cur.pid === pl.pid && X.player && X.ready;
    X.cur = pl; X.active = true; document.body.classList.add('nxyt-on');
    X.errs = 0;
    if (!same) { X.ids = pl.ids ? pl.ids.slice() : []; X.idx = pl.ids ? 0 : -1; X.vid = ''; X.t = 0; X.d = 0; }
    X.expand();
    try { await X.loadApi(); } catch (e) { tst(e.message); return; }
    if (!X.player) {
      X.player = new YT.Player('nxyt-frame', {
        host: 'https://www.youtube-nocookie.com', width: '100%', height: '100%', ...(pl.ids ? { videoId: pl.ids[0] } : {}),
        playerVars: pl.ids ? { autoplay: 1, playsinline: 1, rel: 0, origin: location.origin } : { listType: 'playlist', list: pl.pid, index: index || 0, autoplay: 1, playsinline: 1, rel: 0, origin: location.origin },
        events: {
          onReady: () => { X.ready = true; P('setLoop', X.rep === 'all'); P('playVideo'); tick(); },
          onStateChange: e => { X.st = e.data; if (e.data === 1) X.errs = 0; tick(true); },
          onError: e => { const c = e && e.data; if (X.cur && X.cur.song && window.NXSG) { try { window.NXSG.ytError(X.cur.song, c); } catch (er) {} if (X.cur.ids && X.cur.ids.length < 2) return; } X.errs = (X.errs || 0) + 1; if (X.errs > 3) { tst('Songs are not playing right now. Try again later.'); return; } tst(c === 101 || c === 150 ? 'This song can\'t play outside YouTube, skipping…' : 'Could not play this song, skipping…'); setTimeout(() => { X.nav = Date.now(); P('nextVideo'); }, 900); }
        }
      });
    } else if (same) { if (index != null) { X.nav = Date.now(); P('playVideoAt', index); } else if (!playing()) P('playVideo'); }
    else { X.nav = Date.now(); if (pl.ids) P('loadVideoById', pl.ids[0]); else P('loadPlaylist', { list: pl.pid, listType: 'playlist', index: index || 0 }); P('setLoop', X.rep === 'all'); }
    sessionHandlers();
    try { window.NXHITS && window.NXHITS.redraw && window.NXHITS.redraw(); } catch (e) {}
  };
  X.toggle = function () { if (!X.player) return; if (playing()) P('pauseVideo'); else { try { window.NXMU && window.NXMU.pause(); } catch (e) {} P('playVideo'); } };
  X.next = function () { X.nav = Date.now(); P('nextVideo'); };
  X.prev = function () { X.nav = Date.now(); if ((P('getCurrentTime') || 0) > 4) P('seekTo', 0, true); else P('previousVideo'); };
  X.replay = function () { P('seekTo', 0, true); P('playVideo'); };
  X.cycleRep = function () { X.rep = X.rep === 'off' ? 'all' : X.rep === 'all' ? 'one' : 'off'; P('setLoop', X.rep !== 'off'); tst(X.rep === 'off' ? 'Repeat off' : X.rep === 'all' ? 'Repeat playlist 🔁' : 'Repeat this song 🔂'); drawPop(); };
  X.toggleShuf = function () { X.shuf = !X.shuf; P('setShuffle', X.shuf); tst(X.shuf ? 'Shuffle on 🔀' : 'Shuffle off'); setTimeout(() => { X.ids = []; tick(true); }, 400); };
  X.close = function () {
    if (!X.active && X.mode === 'off') return;
    P('stopVideo'); X.active = false; X.st = -1; X.mode = 'off';
    const f = document.getElementById('nxyt-pop'); if (f) f.remove();
    host.style.display = 'none'; mini.style.display = 'none'; document.body.classList.remove('nxyt-on');
    try { if ('mediaSession' in navigator) { navigator.mediaSession.metadata = null; navigator.mediaSession.playbackState = 'none'; } } catch (e) {}
    try { window.NXMU && window.NXMU.place && window.NXMU.place(); window.NXMU && window.NXMU.draw && window.NXMU.draw(); } catch (e) {}
    try { window.NXHITS && window.NXHITS.redraw && window.NXHITS.redraw(); } catch (e) {}
  };

  // ---------- popup (now playing) ----------
  X.expand = function () {
    if (!X.active) return;
    let f = document.getElementById('nxyt-pop');
    if (!f) {
      f = document.createElement('div'); f.id = 'nxyt-pop'; f.className = 'nxmu-full nxyt-pop'; document.body.appendChild(f);
      if (!(typeof S !== 'undefined' && S.chat)) { try { history.pushState({ nxyt: 1 }, ''); } catch (e) {} }
    }
    X.mode = 'pop'; drawPop(true); place();
  };
  X.collapse = function () { const f = document.getElementById('nxyt-pop'); if (f) f.remove(); if (X.active) X.mode = 'tile'; place(); drawMini(); };
  window.addEventListener('popstate', () => { if (document.getElementById('nxyt-pop')) X.collapse(); });
  function curMeta() {
    const d = P('getVideoData') || {}; const id = d.video_id || X.vid; const m = X.meta[id] || {};
    return { id, title: d.title || m.title || (X.cur ? X.cur.title : 'YouTube'), artist: d.author || m.author || (X.cur ? X.cur.author : '') || 'YouTube' };
  }
  function qRows() {
    if (!X.ids.length) return '<div class="nxmu-empty" style="padding:18px">Loading songs…</div>';
    return X.ids.map((id, i) => { const m = X.meta[id] || {}; const on = i === X.idx;
      return `<div class="nxmu-row ${on ? 'cur' : ''} ${m.na ? 'na' : ''}" data-yi="${i}"><span class="n">${on && playing() ? '<span class="nxmu-eq"><i></i><i></i><i></i></span>' : i + 1}</span><img src="${thumb(id, 'mqdefault')}" alt="" loading="lazy"><span class="tt"><b>${h(m.title || (m.na ? 'Not available' : 'Song ' + (i + 1)))}</b><small>${h(m.author || '')}</small></span></div>`; }).join('');
  }
  function drawPop(full) {
    const f = document.getElementById('nxyt-pop'); if (!f) return;
    const m = curMeta();
    if (full || !f._built) {
      f._built = 1;
      f.innerHTML = `<div class="bgart"></div><div class="nxyt-glow"></div>
        <div class="nxmu-fh"><button data-p="down" aria-label="Minimise">${ic('down')}</button><span class="ttl">Playing from YouTube · ${h(X.cur ? X.cur.title : '')}</span><button data-p="x" aria-label="Stop and close" style="font-size:16px">✕</button></div>
        <div class="nxyt-vbox"></div>
        <div class="nxyt-body">
          <div class="nxyt-pad"><div class="nxmu-fti"><span><b class="nxyt-ti"></b><small class="nxyt-ar"></small><span class="nxsg-bdg yt big">${(window.NXSG && window.NXSG.ytIcon) || '▶'} YouTube Music</span><a class="nxyt-yt" target="_blank" rel="noopener">▶ Watch on YouTube ↗</a></span></div>
          <div class="nxmu-seek"><input type="range" id="nxyt-seek" min="0" step="0.5" max="0" value="0" aria-label="Seek"><div class="nxmu-times"><span id="nxyt-tc">0:00</span><span id="nxyt-td">0:00</span></div></div>
          <div class="nxmu-fx nxyt-fx"><button data-p="shuf" aria-label="Shuffle">${ic('shuf') || '🔀'}</button><button data-p="prev" aria-label="Previous">${ic('prev')}</button>
            <button data-p="pp" class="big" aria-label="Play or pause"></button><button data-p="next" aria-label="Next">${ic('next')}</button>
            <button data-p="rep" aria-label="Repeat">${ic('rep') || '🔁'}</button></div>
          <div class="nxmu-f2"><button data-p="replay">↺ Replay</button><button data-p="down">${ic('down')} Minimise</button></div></div>
          <div class="nxyt-note">Official YouTube player · YouTube may show its own ads · keeps playing while you use Nexus. It stops if you close the app or lock the phone (YouTube's rule).</div>
          <div class="nxyt-q"><h4>${X.cur && X.cur.ids ? 'Added song' : 'Songs in this playlist'}</h4><div class="nxmu-qlist nxyt-ql"></div></div>
        </div>`;
      const sk = $e('#nxyt-seek', f);
      sk.oninput = () => { sk._drag = 1; const tc = $e('#nxyt-tc', f); if (tc) tc.textContent = fmt(sk.value); };
      sk.onchange = () => { P('seekTo', Number(sk.value), true); sk._drag = 0; };
      f.onclick = e => {
        const r = e.target.closest('[data-yi]'); if (r) { X.nav = Date.now(); P('playVideoAt', Number(r.dataset.yi)); return; }
        const b = e.target.closest('[data-p]'); if (!b) return; const a = b.dataset.p;
        if (a === 'down') { if (history.state && history.state.nxyt) history.back(); else X.collapse(); }
        else if (a === 'x') { if (history.state && history.state.nxyt) history.back(); X.close(); }
        else if (a === 'pp') X.toggle(); else if (a === 'next') X.next(); else if (a === 'prev') X.prev();
        else if (a === 'replay') X.replay(); else if (a === 'rep') X.cycleRep(); else if (a === 'shuf') X.toggleShuf();
      };
      f._ql = '';
    }
    $e('.bgart', f).style.backgroundImage = m.id ? `url('${thumb(m.id, 'hqdefault')}')` : '';
    $e('.nxyt-glow', f).style.backgroundImage = m.id ? `url('${thumb(m.id, 'mqdefault')}')` : '';
    $e('.nxyt-ti', f).textContent = m.title; $e('.nxyt-ar', f).textContent = m.artist;
    const yl = $e('.nxyt-yt', f); yl.href = m.id ? 'https://www.youtube.com/watch?v=' + m.id + (X.cur ? '&list=' + X.cur.pid : '') : 'https://www.youtube.com/';
    const pp = $e('[data-p="pp"]', f); const pi = playing() ? ic('pause') : ic('play'); if (pp._i !== pi) { pp.innerHTML = pi; pp._i = pi; }
    const rp = $e('[data-p="rep"]', f); rp.classList.toggle('on', X.rep !== 'off'); rp.classList.toggle('rep1', X.rep === 'one');
    $e('[data-p="shuf"]', f).classList.toggle('on', X.shuf);
    const sk = $e('#nxyt-seek', f); if (!sk._drag) { sk.max = X.d || 0; sk.value = X.t || 0; }
    $e('#nxyt-tc', f).textContent = fmt(sk._drag ? sk.value : X.t); $e('#nxyt-td', f).textContent = fmt(X.d);
    const ql = qRows(); if (ql !== f._ql) { f._ql = ql; $e('.nxyt-ql', f).innerHTML = ql; }
  }

  // ---------- mini bar (the Nexus mini player look) ----------
  function drawMini() {
    if (!X.active || X.mode !== 'tile') { mini.style.display = 'none'; return; }
    const m = curMeta(); const key = [m.id, m.title, m.artist, playing()].join('|');
    if (mini._k !== key) {
      mini._k = key;
      mini.innerHTML = `${m.id ? `<img class="nxyt-cv" src="${h(thumb(m.id, 'mqdefault'))}" alt="" style="object-fit:cover">` : '<div class="nxmu-noart nxyt-cv">🎵</div>'}<span class="nxmu-mt" data-a="open"><b>${h(m.title)}</b><small><span class="nxsg-bdg yt">${(window.NXSG && window.NXSG.ytIcon) || '▶'} YouTube Music</span> ${h(m.artist)}</small></span>
        <button class="pp" data-a="pp" aria-label="${playing() ? 'Pause' : 'Play'}">${playing() ? ic('pause') : ic('play')}</button><button data-a="next" aria-label="Next">${ic('next')}</button><button class="x" data-a="x" aria-label="Close player">✕</button>
        <div class="nxmu-mprog"><i></i></div>`;
    }
    mini.classList.toggle('playing', playing());
    const pr = $e('.nxmu-mprog i', mini); if (pr) pr.style.width = (X.d ? X.t / X.d * 100 : 0).toFixed(2) + '%';
  }
  mini.addEventListener('click', e => { const b = e.target.closest('[data-a]'); const a = b ? b.dataset.a : 'open'; e.stopPropagation();
    if (a === 'pp') X.toggle(); else if (a === 'next') X.next(); else if (a === 'prev') X.prev(); else if (a === 'x') X.close(); else X.expand(); });
  host.addEventListener('click', e => { const b = e.target.closest('[data-y]'); if (!b) return; e.stopPropagation(); const a = b.dataset.y;
    if (a === 'pp') X.toggle(); else if (a === 'next') X.next(); else if (a === 'open') X.expand(); else if (a === 'x') X.close(); });
  // drag the tile anywhere (so it never sits on top of something he needs)
  (function () {
    const g = host.querySelector('.grip'); let s = null;
    g.addEventListener('pointerdown', e => { const r = host.getBoundingClientRect(); s = { x: e.clientX, y: e.clientY, l: r.left, t: r.top }; try { g.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
    g.addEventListener('pointermove', e => { if (!s) return; X.pos = { l: s.l + e.clientX - s.x, t: s.t + e.clientY - s.y }; place(); });
    const end = () => { s = null; }; g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
  })();

  // ---------- placement ----------
  const TW = 200, TH = 200, STRIP = 32; // YouTube's documented minimum embed viewport is 200×200
  function place() {
    if (X.active && !authed()) { X.close(); return; }
    if (!X.active) { host.style.display = 'none'; mini.style.display = 'none'; return; }
    const pop = document.getElementById('nxyt-pop');
    if (!pop && X.mode === 'pop') X.mode = 'tile';
    const vw = window.innerWidth, vh = window.innerHeight;
    if (X.mode === 'pop' && pop) {
      const vb = $e('.nxyt-vbox', pop); if (!vb) return;
      const pr = pop.getBoundingClientRect(); const w = Math.min(pr.width - 32, 640); const hh = Math.max(TH, Math.round(w * 9 / 16));
      vb.style.height = hh + 'px'; vb.style.width = w + 'px'; vb.style.marginLeft = vb.style.marginRight = 'auto';
      const r = vb.getBoundingClientRect();
      host.className = 'pop'; Object.assign(host.style, { display: 'block', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', right: 'auto', bottom: 'auto' });
      $e('.nxyt-fw', host).style.height = '100%'; mini.style.display = 'none'; return;
    }
    // collapsed (v3.7, Paradox's choice): ONLY the mini bar. Its cover is the song's thumbnail; the one persistent player keeps
    // playing tucked directly under that cover image (same size, inside the viewport, never display:none / visibility:hidden).
    const appEl = document.getElementById('app'); const a = appEl ? appEl.getBoundingClientRect() : { left: 0, right: vw, top: 0, bottom: vh, width: vw };
    const chat = document.getElementById('chat'); const nav = appEl && appEl.querySelector('nav.bottom'); const scr = appEl && appEl.querySelector('.screen');
    const chatOpen = chat && chat.offsetParent !== null && !(scr && scr.id === 'nxmu');
    drawMini();
    mini.style.display = 'flex'; mini.classList.toggle('dot', !!chatOpen);
    if (chatOpen) { mini.style.top = (a.top + 64) + 'px'; mini.style.bottom = 'auto'; mini.style.left = (a.right - 64) + 'px'; mini.style.width = '52px'; }
    else {
      mini.style.top = 'auto'; mini.style.left = (a.left + 10) + 'px'; mini.style.width = (a.width - 20) + 'px';
      let b; if (!scr && nav && nav.offsetParent !== null) { const n = nav.getBoundingClientRect(); b = Math.max(8, vh - n.top + 8); } else b = Math.max(10, vh - a.bottom + 10);
      mini.style.bottom = b + 'px';
    }
    const cv = $e('.nxyt-cv', mini); const r = cv ? cv.getBoundingClientRect() : { left: a.left + 17, top: vh - 70, width: 44, height: 44 };
    host.className = 'cov' + (chatOpen ? ' dot' : ''); $e('.nxyt-fw', host).style.height = '100%';
    Object.assign(host.style, { display: 'block', left: Math.max(0, Math.round(r.left)) + 'px', top: Math.max(0, Math.round(r.top)) + 'px', width: Math.round(r.width) + 'px', height: Math.round(r.height) + 'px', right: 'auto', bottom: 'auto' });
    drawMini();
  }
  X.place = place;
  setInterval(place, 400); window.addEventListener('resize', place);

  // ---------- state polling: time, current song, song list, titles ----------
  let metaBusy = false;
  async function fetchMeta() {
    if (metaBusy || !X.ids.length || !authed()) return;
    const order = []; const c = Math.max(0, X.idx);
    for (let k = 0; k < X.ids.length; k++) { const i = (c + k) % X.ids.length; order.push(X.ids[i]); }
    const need = order.filter(id => !X.meta[id]).slice(0, 25); if (!need.length) return;
    metaBusy = true;
    try { const d = await api('/mu/yt/meta?ids=' + need.join(',')); Object.assign(X.meta, d.items || {}); need.forEach(id => { if (!X.meta[id]) X.meta[id] = { title: '', author: '' }; }); }
    catch (e) { } metaBusy = false; tick();
  }
  let lastIdx = -1;
  function tick(force) {
    if (!X.player || !X.ready || !X.active) { if (X.active) drawPop(); return; }
    X.t = P('getCurrentTime') || 0; X.d = P('getDuration') || 0;
    const st = P('getPlayerState'); if (typeof st === 'number') X.st = st;
    const single = !!(X.cur && X.cur.ids); const ids = single ? X.cur.ids : P('getPlaylist'); if (Array.isArray(ids) && ids.length && ids.join() !== X.ids.join()) { X.ids = ids.slice(0, 200); fetchMeta(); }
    const idx = single ? 0 : P('getPlaylistIndex'); const d = P('getVideoData') || {};
    if (single) X.want = '';
    if (X.want && X.ids.length) { const wi = X.ids.indexOf(X.want); const w = X.want; if (d.video_id === w || wi < 0) X.want = ''; else if (typeof idx === 'number' && idx !== wi) { X.want = ''; X.nav = Date.now(); P('playVideoAt', wi); return; } }
    if (typeof idx === 'number' && idx >= 0) {
      if (X.rep === 'one' && lastIdx >= 0 && idx !== lastIdx && Date.now() - X.nav > 2500) { X.nav = Date.now(); P('playVideoAt', lastIdx); return; }
      X.idx = idx; lastIdx = idx;
    }
    if (d.video_id && d.video_id !== X.vid) { X.vid = d.video_id; if (d.title) X.meta[d.video_id] = Object.assign({}, X.meta[d.video_id], { title: d.title, author: d.author || '' }); setMeta(); fetchMeta(); }
    else if (force) setMeta();
    try { if ('mediaSession' in navigator) navigator.mediaSession.playbackState = playing() ? 'playing' : 'paused'; } catch (e) {}
    drawPop(); drawMini();
  }
  setInterval(() => { if (X.active) tick(); }, 500);

  // ---------- Media Session (lock-screen / notification info where the browser allows) ----------
  function setMeta() {
    if (!('mediaSession' in navigator) || !X.active) return;
    const m = curMeta(); if (!m.id) return;
    try { navigator.mediaSession.metadata = new MediaMetadata({ title: m.title, artist: m.artist, album: (X.cur ? X.cur.title : 'YouTube') + ' · Nexus',
      artwork: [{ src: thumb(m.id, 'mqdefault'), sizes: '320x180', type: 'image/jpeg' }, { src: thumb(m.id, 'hqdefault'), sizes: '480x360', type: 'image/jpeg' }] }); } catch (e) {}
  }
  let handlersSet = false;
  function sessionHandlers() {
    if (handlersSet || !('mediaSession' in navigator)) return; handlersSet = true;
    const ms = navigator.mediaSession; const set = (a, f) => { try { ms.setActionHandler(a, f); } catch (e) {} };
    const au = () => window.NXMU && window.NXMU.audio;
    set('play', () => { if (X.active) P('playVideo'); else if (au()) au().play().catch(() => {}); });
    set('pause', () => { if (X.active) P('pauseVideo'); else if (au()) au().pause(); });
    set('stop', () => { if (X.active) P('pauseVideo'); else if (au()) au().pause(); });
    set('previoustrack', () => { if (X.active) X.prev(); else if (window.NXMU) window.NXMU.prev(); });
    set('nexttrack', () => { if (X.active) X.next(); else if (window.NXMU) window.NXMU.next(true); });
    set('seekto', d => { if (!d || !isFinite(d.seekTime)) return; if (X.active) P('seekTo', d.seekTime, true); else if (au()) au().currentTime = d.seekTime; });
    set('seekbackward', d => { const o = (d && d.seekOffset) || 10; if (X.active) P('seekTo', Math.max(0, (P('getCurrentTime') || 0) - o), true); else if (au()) au().currentTime = Math.max(0, au().currentTime - o); });
    set('seekforward', d => { const o = (d && d.seekOffset) || 10; if (X.active) P('seekTo', (P('getCurrentTime') || 0) + o, true); else if (au()) au().currentTime += o; });
  }

  // ---------- only one thing plays at a time ----------
  function hookAudio() {
    const au = window.NXMU && window.NXMU.audio; if (!au || au._nxyt) return; au._nxyt = 1;
    au.addEventListener('play', () => { if (X.active) X.close(); });
  }
  hookAudio(); setTimeout(hookAudio, 1500);
  // a call or voice recording takes the mic: pause the YouTube song too
  try {
    const md = navigator.mediaDevices;
    if (md && md.getUserMedia && !md._nxyt) { const og = md.getUserMedia.bind(md); md.getUserMedia = function (c) { if (c && c.audio && X.active && playing()) { P('pauseVideo'); tst('Music paused'); } return og(c); }; md._nxyt = 1; }
  } catch (e) {}
})();
