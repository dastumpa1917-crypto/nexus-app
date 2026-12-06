/* nx22.js — v3.4 MUSIC: Audius (legal, free, ad-free) + Nexus Originals. Namespace: nxmu* / window.NXMU only. */
(function () {
  if (window.NXMU) return;
  const M = window.NXMU = { q: [], i: -1, shuffle: false, repeat: 'off', hist: [], liked: new Set(), likedLoaded: false, errs: 0, tab: 'hits', time: 'week', genre: 'All', cache: {}, orig: null };
  const $e = (s, r) => (r || document).querySelector(s);
  const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = s => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const abs = u => !u ? '' : /^https?:/.test(u) ? u : location.origin + u;
  const tst = m => { try { toast(m); } catch (e) {} };
  const staff = () => (typeof S !== 'undefined') && S.me && (S.me.role === 'owner' || S.me.role === 'elder');
  const streamOf = t => t.stream || (String(t.t).startsWith('o:') ? '/api/mu/o/' + t.t.slice(2) + '/stream' : 'https://api.audius.co/v1/tracks/' + encodeURIComponent(String(t.t).slice(2)) + '/stream?app_name=Nexus');
  const IC2 = {
    play: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1.3"/><rect x="14" y="4.5" width="4" height="15" rx="1.3"/></svg>',
    next: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 6.2v11.6a.9.9 0 0 0 1.4.75L15 12.75a.9.9 0 0 0 0-1.5L6.4 5.45A.9.9 0 0 0 5 6.2z"/><rect x="16.5" y="5" width="2.6" height="14" rx="1"/></svg>',
    prev: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 6.2v11.6a.9.9 0 0 1-1.4.75L9 12.75a.9.9 0 0 1 0-1.5l8.6-5.8A.9.9 0 0 1 19 6.2z"/><rect x="4.9" y="5" width="2.6" height="14" rx="1"/></svg>',
    shuf: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
    rep: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
    heart: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.3 3.1 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.8 0 6 3.8 4.5 7.3C19.5 16.4 12 21 12 21z"/></svg>',
    heartF: '<svg viewBox="0 0 24 24" width="22" height="22" fill="#EC4899" stroke="#EC4899" stroke-width="2"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.3 3.1 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.8 0 6 3.8 4.5 7.3C19.5 16.4 12 21 12 21z"/></svg>',
    queue: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h13M3 12h13M3 18h8"/><path d="M17 15v6l4-3z" fill="currentColor"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></svg>',
    down: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>',
    note: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  };
  M.IC = IC2;
  // ---------- styles ----------
  const css = document.createElement('style'); css.id = 'nxmu-css';
  css.textContent = `
.nxmu-mini{position:fixed;z-index:35;display:none;align-items:center;gap:8px;height:58px;padding:0 8px 0 7px;border-radius:18px;background:rgba(26,22,44,.86);-webkit-backdrop-filter:blur(18px) saturate(1.6);backdrop-filter:blur(18px) saturate(1.6);border:1px solid rgba(255,255,255,.1);box-shadow:0 10px 30px rgba(0,0,0,.5);color:#fff;overflow:hidden;transition:bottom .2s,top .2s,width .2s,border-radius .2s}
.nxmu-mini img,.nxmu-mini .nxmu-noart{width:44px;height:44px;border-radius:11px;object-fit:cover;flex:none;background:linear-gradient(135deg,#8B5CF6,#EC4899);display:grid;place-items:center}
.nxmu-mini.playing img{animation:nxmuPulse 2.4s ease-in-out infinite}
@keyframes nxmuPulse{50%{transform:scale(.94)}}
.nxmu-mt{flex:1;min-width:0;display:flex;flex-direction:column;cursor:pointer}
.nxmu-mt b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nxmu-mt small{font-size:12px;color:#bdb6d6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nxmu-mini button{background:none;border:0;color:#fff;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;cursor:pointer;flex:none;padding:0}
.nxmu-mini button.pp{background:#fff;color:#111}
.nxmu-mini .x{color:#9d97b5;font-size:15px;width:26px}
.nxmu-mprog{position:absolute;left:0;right:0;bottom:0;height:2.5px;background:rgba(255,255,255,.08)}
.nxmu-mprog i{display:block;height:100%;width:0;background:linear-gradient(90deg,#8B5CF6,#EC4899)}
.nxmu-mini.dot{width:52px!important;height:52px;padding:4px;border-radius:50%;gap:0}
.nxmu-mini.dot>*:not(img):not(.nxmu-noart){display:none}
.nxmu-mini.dot img,.nxmu-mini.dot .nxmu-noart{width:42px;height:42px;border-radius:50%}
.nxmu-mini.dot.playing img{animation:spin 6s linear infinite}
body.nxmu-on #app .scroll,body.nxmu-on #app .nxmu-body{padding-bottom:84px}
body.nxmu-on #app .main .fab{translate:0 -66px}
.nxmu-full{position:fixed;inset:0;z-index:45;display:flex;flex-direction:column;color:#fff;background:#0b0912;animation:nxmuUp .28s cubic-bezier(.2,.9,.3,1)}
@keyframes nxmuUp{from{transform:translateY(40%);opacity:0}}
.nxmu-full .bgart{position:absolute;inset:-40px;background-size:cover;background-position:center;filter:blur(40px) brightness(.45) saturate(1.4);z-index:-1}
.nxmu-fh{display:flex;align-items:center;padding:calc(10px + env(safe-area-inset-top)) 12px 6px;gap:6px}
.nxmu-fh .ttl{flex:1;text-align:center;font-size:12px;color:#cfc8e8;letter-spacing:.06em;text-transform:uppercase}
.nxmu-fh button,.nxmu-fx button{background:none;border:0;color:#fff;cursor:pointer;width:44px;height:44px;border-radius:50%;display:grid;place-items:center}
.nxmu-fbody{flex:1;display:flex;flex-direction:column;padding:6px 26px 18px;min-height:0;max-width:520px;width:100%;margin:0 auto;box-sizing:border-box}
.nxmu-fart{width:100%;aspect-ratio:1;max-height:42vh;object-fit:cover;border-radius:22px;box-shadow:0 24px 60px rgba(0,0,0,.6);background:linear-gradient(135deg,#8B5CF6,#EC4899);align-self:center;max-width:42vh}
.nxmu-fti{margin-top:22px;display:flex;align-items:center;gap:10px}
.nxmu-fti span{flex:1;min-width:0}.nxmu-fti b{display:block;font-size:21px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:"Space Grotesk",sans-serif}
.nxmu-fti small{display:block;color:#cfc8e8;font-size:14px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nxmu-via{display:inline-flex;align-items:center;gap:5px;margin-top:6px;font-size:12px;color:#a78bfa;text-decoration:none;font-weight:600}
.nxmu-seek{margin-top:18px}.nxmu-seek input{width:100%;accent-color:#EC4899}
.nxmu-times{display:flex;justify-content:space-between;font-size:12px;color:#bdb6d6;margin-top:2px}
.nxmu-fx{display:flex;align-items:center;justify-content:space-between;margin-top:10px}
.nxmu-fx .big{width:70px;height:70px;background:#fff;color:#111}
.nxmu-fx .big svg{width:30px;height:30px}
.nxmu-fx .on{color:#EC4899}.nxmu-fx .rep1{position:relative}.nxmu-fx .rep1::after{content:"1";position:absolute;font-size:9px;font-weight:800;right:9px;top:9px}
.nxmu-f2{display:flex;justify-content:space-around;margin-top:14px}
.nxmu-f2 button{background:rgba(255,255,255,.08);border:0;color:#fff;border-radius:14px;padding:9px 14px;display:flex;align-items:center;gap:6px;font-size:13px;font-weight:600;cursor:pointer}
.nxmu-qlist{flex:1;overflow:auto;margin-top:8px}
.nxmu-note{font-size:11.5px;color:#8f89a8;text-align:center;margin-top:12px;line-height:1.4}
.nxmu-body{flex:1;overflow:auto;padding:0 0 20px}
.nxmu-tabs{display:flex;gap:6px;padding:4px 14px 8px}
.nxmu-tabs button{flex:1;border:1px solid var(--line,rgba(255,255,255,.08));background:var(--bg2,#101017);color:var(--text,#fff);border-radius:14px;padding:9px 4px;font-weight:700;font-size:13px;cursor:pointer}
.nxmu-tabs button.on{background:linear-gradient(135deg,#8B5CF6,#C026D3 55%,#EC4899);border-color:transparent;color:#fff}
.nxmu-seg{display:flex;gap:6px;padding:2px 14px 6px}
.nxmu-seg button{border:0;border-radius:999px;padding:7px 14px;font-weight:700;font-size:12.5px;background:rgba(255,255,255,.06);color:var(--text,#fff);cursor:pointer}
.nxmu-seg button.on{background:#fff;color:#111}
.nxmu-chips{display:flex;gap:6px;overflow-x:auto;padding:4px 14px 8px;scrollbar-width:none}
.nxmu-chips::-webkit-scrollbar{display:none}
.nxmu-chips button{flex:none;border:1px solid rgba(255,255,255,.1);border-radius:999px;padding:6px 12px;background:none;color:var(--text,#fff);font-size:12.5px;font-weight:600;cursor:pointer}
.nxmu-chips button.on{background:rgba(139,92,246,.25);border-color:#8B5CF6}
.nxmu-upd{font-size:11.5px;color:var(--dim,#8f89a8);padding:0 16px 6px}
.nxmu-row{display:flex;align-items:center;gap:11px;padding:7px 14px;cursor:pointer}
.nxmu-row:active{background:rgba(255,255,255,.04)}
.nxmu-row .n{width:20px;text-align:center;font-size:13px;color:var(--dim,#8f89a8);font-weight:700;flex:none}
.nxmu-row img,.nxmu-row .nxmu-noart{width:50px;height:50px;border-radius:12px;object-fit:cover;flex:none;background:linear-gradient(135deg,#8B5CF6,#EC4899);display:grid;place-items:center;color:#fff}
.nxmu-row .tt{flex:1;min-width:0}
.nxmu-row .tt b{display:block;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nxmu-row .tt small{display:block;font-size:12.5px;color:var(--dim,#a9a3c0);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nxmu-row .tt em{font-style:normal;font-size:10.5px;color:#a78bfa;font-weight:700}
.nxmu-row.cur .tt b{color:#EC4899}
.nxmu-row .more{background:none;border:0;color:var(--dim,#a9a3c0);font-size:20px;width:36px;height:36px;cursor:pointer;flex:none}
.nxmu-eq{display:inline-flex;gap:2px;align-items:flex-end;height:12px;margin-right:4px}
.nxmu-eq i{width:3px;background:#EC4899;border-radius:2px;animation:nxmuEq .9s ease-in-out infinite}
.nxmu-eq i:nth-child(2){animation-delay:.2s}.nxmu-eq i:nth-child(3){animation-delay:.4s}
@keyframes nxmuEq{0%,100%{height:3px}50%{height:12px}}
.nxmu-empty{text-align:center;color:var(--dim,#a9a3c0);padding:40px 24px;font-size:14px;line-height:1.5}
.nxmu-up{margin:4px 14px 10px;display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:16px;background:linear-gradient(135deg,rgba(139,92,246,.22),rgba(236,72,153,.18));border:1px solid rgba(236,72,153,.3);color:var(--text,#fff);cursor:pointer;width:calc(100% - 28px);text-align:left;font-size:14px}
.nxmu-up b{display:block}.nxmu-up small{color:var(--dim,#cfc8e8)}
.nxmu-credit{font-size:11.5px;color:var(--dim,#8f89a8);text-align:center;padding:14px 22px;line-height:1.5}
.nxmu-credit a{color:#a78bfa}
.nxmu-hb{font-size:19px}
.nxmu-card{display:flex;align-items:center;gap:10px;padding:8px 10px 8px 8px;border-radius:16px;background:linear-gradient(135deg,rgba(139,92,246,.22),rgba(236,72,153,.14));border:1px solid rgba(255,255,255,.1);max-width:290px;cursor:pointer;margin-top:2px;color:var(--text,#fff);text-align:left}
.nxmu-card img,.nxmu-card .nxmu-noart{width:54px;height:54px;border-radius:12px;object-fit:cover;flex:none;background:linear-gradient(135deg,#8B5CF6,#EC4899);display:grid;place-items:center}
.nxmu-card span{flex:1;min-width:0}.nxmu-card b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nxmu-card small{display:block;font-size:12px;color:var(--dim,#cfc8e8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nxmu-card em{font-style:normal;font-size:10.5px;color:#a78bfa;font-weight:700}
.nxmu-card .cp{width:38px;height:38px;border-radius:50%;background:#fff;color:#111;display:grid;place-items:center;flex:none}
.nxmu-form label.ck{display:flex;gap:10px;align-items:flex-start;font-size:13.5px;margin:12px 0;line-height:1.4}
.nxmu-form label.ck input{width:20px;height:20px;flex:none;margin-top:1px;accent-color:#EC4899}
.nxmu-pick{display:flex;align-items:center;gap:10px;padding:12px;border:1px dashed rgba(255,255,255,.2);border-radius:14px;margin:8px 0;cursor:pointer;font-size:14px}
.nxmu-bar{height:6px;border-radius:4px;background:rgba(255,255,255,.1);overflow:hidden;margin:10px 0;display:none}.nxmu-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#8B5CF6,#EC4899);transition:width .2s}
`;
  document.head.appendChild(css);
  // ---------- audio engine ----------
  const au = document.createElement('audio'); au.id = 'nxmu-audio'; au.preload = 'auto'; au.setAttribute('playsinline', ''); au.setAttribute('controlslist', 'nodownload');
  document.body.appendChild(au); M.audio = au;
  M.IC2 = IC2; // v3.6: shared icons for the YouTube Hits player (nx24.js)
  const cur = () => M.q[M.i];
  M.cur = cur;
  function setMeta(t) {
    if (!('mediaSession' in navigator) || !t) return;
    const art = abs(t.art || t.art_s);
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist, album: t.via === 'Audius' ? 'via Audius · Nexus' : 'Nexus Originals',
        artwork: art ? [{ src: art, sizes: '480x480', type: 'image/jpeg' }] : [{ src: location.origin + '/icon-512.png', sizes: '512x512', type: 'image/png' }] });
    } catch (e) {}
  }
  function posState() { try { if ('mediaSession' in navigator && navigator.mediaSession.setPositionState && isFinite(au.duration) && au.duration > 0) navigator.mediaSession.setPositionState({ duration: au.duration, playbackRate: au.playbackRate || 1, position: Math.min(au.currentTime, au.duration) }); } catch (e) {} }
  if ('mediaSession' in navigator) {
    const ms = navigator.mediaSession; const set = (a, f) => { try { ms.setActionHandler(a, f); } catch (e) {} };
    set('play', () => au.play()); set('pause', () => au.pause()); set('stop', () => au.pause());
    set('previoustrack', () => M.prev()); set('nexttrack', () => M.next(true));
    set('seekto', d => { if (d && isFinite(d.seekTime)) au.currentTime = d.seekTime; posState(); });
    set('seekbackward', d => { au.currentTime = Math.max(0, au.currentTime - ((d && d.seekOffset) || 10)); posState(); });
    set('seekforward', d => { au.currentTime = Math.min(au.duration || 1e9, au.currentTime + ((d && d.seekOffset) || 10)); posState(); });
  }
  function load(autoplay) {
    const t = cur(); if (!t) return;
    au.src = streamOf(t); setMeta(t);
    if (autoplay) au.play().catch(() => {});
    M.draw();
  }
  M.play = function (list, idx) { M.q = (list || []).filter(Boolean).slice(0, 300); M.i = Math.max(0, Math.min(idx || 0, M.q.length - 1)); M.hist = []; M.errs = 0; load(true); };
  M.pause = function () { try { au.pause(); } catch (e) {} };
  au.addEventListener('play', () => { try { window.NXHITS && window.NXHITS.stopEmbed(); } catch (e) {} });
  M.toggle = function () { if (!cur()) return; if (au.paused) au.play().catch(e => tst('Could not play: ' + (e.message || e))); else au.pause(); };
  M.next = function (user) {
    if (!M.q.length) return;
    if (M.repeat === 'one' && !user) { au.currentTime = 0; au.play().catch(() => {}); return; }
    M.hist.push(M.i);
    if (M.shuffle && M.q.length > 1) { let j; do { j = Math.floor(Math.random() * M.q.length); } while (j === M.i); M.i = j; }
    else if (M.i + 1 < M.q.length) M.i++;
    else if (M.repeat === 'all' || user) M.i = 0;
    else { au.pause(); au.currentTime = 0; M.draw(); return; }
    load(true);
  };
  M.prev = function () {
    if (!M.q.length) return;
    if (au.currentTime > 4) { au.currentTime = 0; return; }
    if (M.hist.length) M.i = M.hist.pop(); else M.i = (M.i - 1 + M.q.length) % M.q.length;
    load(true);
  };
  M.addNext = function (t) { if (!cur()) return M.play([t], 0); M.q.splice(M.i + 1, 0, t); tst('Plays next ▶️'); M.draw(); };
  M.addQueue = function (t) { if (!cur()) return M.play([t], 0); M.q.push(t); tst('Added to queue'); M.draw(); };
  M.stop = function () { au.pause(); au.removeAttribute('src'); au.load(); M.q = []; M.i = -1; if ('mediaSession' in navigator) { try { navigator.mediaSession.metadata = null; navigator.mediaSession.playbackState = 'none'; } catch (e) {} } M.draw(); };
  au.addEventListener('ended', () => M.next(false));
  au.addEventListener('play', () => { M.errs = 0; try { navigator.mediaSession.playbackState = 'playing'; } catch (e) {} M.draw(); });
  au.addEventListener('pause', () => { try { navigator.mediaSession.playbackState = 'paused'; } catch (e) {} M.draw(); });
  au.addEventListener('loadedmetadata', posState);
  let lastPos = 0;
  au.addEventListener('timeupdate', () => {
    const p = au.duration ? au.currentTime / au.duration : 0;
    const pr = $e('#nxmu-mini .nxmu-mprog i'); if (pr) pr.style.width = (p * 100).toFixed(2) + '%';
    const sk = $e('#nxmu-seek'); if (sk && !sk._drag) { sk.max = au.duration || 0; sk.value = au.currentTime; }
    const tc = $e('#nxmu-tc'); if (tc) tc.textContent = fmt(au.currentTime);
    const td = $e('#nxmu-td'); if (td) td.textContent = fmt(au.duration || (cur() || {}).dur);
    if (Date.now() - lastPos > 5000) { lastPos = Date.now(); posState(); }
  });
  au.addEventListener('error', () => {
    if (!cur()) return; M.errs++;
    if (M.errs > 3) { tst('Songs are not loading. Check your internet.'); au.pause(); return; }
    tst('Could not play this song, skipping…'); setTimeout(() => M.next(true), 900);
  });
  // a call or voice recording takes the mic: pause music so it doesn't play into the call
  try {
    const md = navigator.mediaDevices;
    if (md && md.getUserMedia && !md._nxmu) { const og = md.getUserMedia.bind(md); md.getUserMedia = function (c) { if (c && c.audio && !au.paused) { au.pause(); tst('Music paused'); } return og(c); }; md._nxmu = 1; }
  } catch (e) {}
  // ---------- mini player ----------
  const mini = document.createElement('div'); mini.id = 'nxmu-mini'; mini.className = 'nxmu-mini';
  document.body.appendChild(mini);
  const artTag = (t, cls) => (t && (t.art_s || t.art)) ? `<img src="${h(t.art_s || t.art)}" alt="" loading="lazy" ${cls ? `class="${cls}"` : ''} onerror="this.outerHTML='<div class=&quot;nxmu-noart&quot;>🎵</div>'">` : '<div class="nxmu-noart">🎵</div>';
  M.artTag = artTag;
  function drawMini() {
    const t = cur();
    if (!t) { mini.style.display = 'none'; document.body.classList.remove('nxmu-on'); return; }
    mini.innerHTML = `${artTag(t)}<span class="nxmu-mt" data-a="open"><b>${h(t.title)}</b><small>${h(t.artist)} · ${t.via === 'Audius' ? 'via Audius' : '⭐ Nexus Original'}</small></span>
      <button data-a="prev" aria-label="Previous">${IC2.prev}</button><button class="pp" data-a="pp" aria-label="${au.paused ? 'Play' : 'Pause'}">${au.paused ? IC2.play : IC2.pause}</button><button data-a="next" aria-label="Next">${IC2.next}</button><button class="x" data-a="x" aria-label="Close player">✕</button>
      <div class="nxmu-mprog"><i style="width:${au.duration ? (au.currentTime / au.duration * 100) : 0}%"></i></div>`;
    mini.classList.toggle('playing', !au.paused);
    place();
  }
  mini.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); const a = b ? b.dataset.a : (mini.classList.contains('dot') ? 'open' : 'open');
    e.stopPropagation();
    if (a === 'pp') M.toggle(); else if (a === 'next') M.next(true); else if (a === 'prev') M.prev(); else if (a === 'x') M.stop(); else M.openFull();
  });
  function place() {
    if (!cur() || !((typeof S !== 'undefined') && S.token)) { if (cur() && !((typeof S !== 'undefined') && S.token)) M.stop(); mini.style.display = 'none'; document.body.classList.remove('nxmu-on'); return; }
    const appEl = document.getElementById('app'); if (!appEl) return;
    const a = appEl.getBoundingClientRect(); const vh = window.innerHeight;
    const chat = document.getElementById('chat'); const nav = appEl.querySelector('nav.bottom'); const scr = appEl.querySelector('.screen');
    const full = document.getElementById('nxmu-full');
    if (full) { mini.style.display = 'none'; return; }
    mini.style.display = 'flex'; document.body.classList.add('nxmu-on');
    const chatOpen = chat && chat.offsetParent !== null && !(scr && scr.id === 'nxmu');
    mini.classList.toggle('dot', !!chatOpen);
    if (chatOpen) { mini.style.top = (a.top + 64) + 'px'; mini.style.bottom = 'auto'; mini.style.left = (a.right - 64) + 'px'; mini.style.width = '52px'; return; }
    mini.style.top = 'auto'; mini.style.left = (a.left + 10) + 'px'; mini.style.width = (a.width - 20) + 'px';
    if (!scr && nav && nav.offsetParent !== null) { const n = nav.getBoundingClientRect(); mini.style.bottom = Math.max(8, vh - n.top + 8) + 'px'; }
    else mini.style.bottom = Math.max(10, vh - a.bottom + 10) + 'px';
  }
  M.place = place;
  setInterval(place, 400); window.addEventListener('resize', place);
  // ---------- full player ----------
  M.openFull = function (showQ) {
    if (!cur()) return;
    let f = document.getElementById('nxmu-full'); if (f) f.remove();
    f = document.createElement('div'); f.id = 'nxmu-full'; f.className = 'nxmu-full'; f._q = !!showQ; document.body.appendChild(f);
    drawFull(); place();
    history.pushState && history.pushState({ nxmu: 1 }, ''); 
  };
  M.closeFull = function () { const f = document.getElementById('nxmu-full'); if (f) { f.remove(); place(); } };
  window.addEventListener('popstate', () => { if (document.getElementById('nxmu-full')) M.closeFull(); });
  function drawFull() {
    const f = document.getElementById('nxmu-full'); const t = cur(); if (!f) return; if (!t) { f.remove(); return; }
    const liked = M.liked.has(t.t);
    const qhtml = M.q.map((x, i) => `<div class="nxmu-row ${i === M.i ? 'cur' : ''}" data-qi="${i}"><span class="n">${i === M.i && !au.paused ? '<span class="nxmu-eq"><i></i><i></i><i></i></span>' : i + 1}</span>${artTag(x)}<span class="tt"><b>${h(x.title)}</b><small>${h(x.artist)}</small></span>${i !== M.i ? `<button class="more" data-qx="${i}" aria-label="Remove from queue">✕</button>` : ''}</div>`).join('');
    f.innerHTML = `<div class="bgart" style="background-image:url('${h(abs(t.art || ''))}')"></div>
      <div class="nxmu-fh"><button data-f="close" aria-label="Close">${IC2.down}</button><span class="ttl">${f._q ? 'Up next · ' + M.q.length + ' songs' : (t.via === 'Audius' ? 'Playing from Audius' : 'Nexus Originals')}</span><button data-f="more" aria-label="More">⋯</button></div>
      <div class="nxmu-fbody">
        ${f._q ? `<div class="nxmu-qlist">${qhtml}</div>` : `${t.art ? `<img class="nxmu-fart" src="${h(t.art)}" alt="">` : '<div class="nxmu-fart" style="display:grid;place-items:center;font-size:80px">🎵</div>'}
        <div class="nxmu-fti"><span><b>${h(t.title)}</b><small>${h(t.artist)}</small>
          ${t.via === 'Audius' ? `<a class="nxmu-via" href="${h(t.link || 'https://audius.co')}" target="_blank" rel="noopener">🎧 via Audius · open track ↗</a>` : '<span class="nxmu-via">⭐ Nexus Original · made by a Nexus creator</span>'}</span>
          <button data-f="like" style="background:none;border:0;color:#fff;cursor:pointer" aria-label="Like">${liked ? IC2.heartF : IC2.heart}</button></div>`}
        <div class="nxmu-seek"><input type="range" id="nxmu-seek" min="0" step="0.5" max="${au.duration || t.dur || 0}" value="${au.currentTime || 0}" aria-label="Seek"><div class="nxmu-times"><span id="nxmu-tc">${fmt(au.currentTime)}</span><span id="nxmu-td">${fmt(au.duration || t.dur)}</span></div></div>
        <div class="nxmu-fx"><button data-f="shuf" class="${M.shuffle ? 'on' : ''}" aria-label="Shuffle">${IC2.shuf}</button><button data-f="prev" aria-label="Previous">${IC2.prev}</button>
          <button data-f="pp" class="big" aria-label="${au.paused ? 'Play' : 'Pause'}">${au.paused ? IC2.play : IC2.pause}</button><button data-f="next" aria-label="Next">${IC2.next}</button>
          <button data-f="rep" class="${M.repeat !== 'off' ? 'on' : ''} ${M.repeat === 'one' ? 'rep1' : ''}" aria-label="Repeat ${M.repeat}">${IC2.rep}</button></div>
        <div class="nxmu-f2"><button data-f="queue">${IC2.queue}${f._q ? 'Now playing' : 'Queue'}</button><button data-f="share">${IC2.share}Send</button>${f._q ? `<button data-f="like">${liked ? IC2.heartF : IC2.heart}Like</button>` : ''}</div>
        <div class="nxmu-note">No ads · keeps playing while you use Nexus · lock-screen controls in your browser</div>
      </div>`;
    const sk = $e('#nxmu-seek', f);
    sk.oninput = () => { sk._drag = 1; const tc = $e('#nxmu-tc', f); if (tc) tc.textContent = fmt(sk.value); };
    sk.onchange = () => { au.currentTime = Number(sk.value); sk._drag = 0; posState(); };
    f.onclick = e => {
      const qi = e.target.closest('[data-qi]'), qx = e.target.closest('[data-qx]'), b = e.target.closest('[data-f]');
      if (qx) { const i = Number(qx.dataset.qx); M.q.splice(i, 1); if (i < M.i) M.i--; M.hist = []; drawFull(); return; }
      if (qi) { M.hist.push(M.i); M.i = Number(qi.dataset.qi); load(true); return; }
      if (!b) return; const a = b.dataset.f;
      if (a === 'close') { if (history.state && history.state.nxmu) history.back(); else M.closeFull(); }
      else if (a === 'pp') M.toggle(); else if (a === 'next') M.next(true); else if (a === 'prev') M.prev();
      else if (a === 'shuf') { M.shuffle = !M.shuffle; tst(M.shuffle ? 'Shuffle on 🔀' : 'Shuffle off'); drawFull(); }
      else if (a === 'rep') { M.repeat = M.repeat === 'off' ? 'all' : M.repeat === 'all' ? 'one' : 'off'; tst({ off: 'Repeat off', all: 'Repeat all 🔁', one: 'Repeat this song 🔂' }[M.repeat]); drawFull(); }
      else if (a === 'like') M.like(cur());
      else if (a === 'queue') { f._q = !f._q; drawFull(); }
      else if (a === 'share') M.share(cur());
      else if (a === 'more') M.menu(cur(), true);
    };
  }
  M.draw = function () { drawMini(); if (document.getElementById('nxmu-full')) drawFull(); const s = document.getElementById('nxmu'); if (s && s._mark) s._mark(); };
  // ---------- likes / share / report / hide ----------
  M.loadLiked = async function () { try { const d = await api('/mu/liked_ids'); M.liked = new Set(d.ids); M.likedLoaded = true; } catch (e) {} };
  M.like = async function (t) {
    if (!t) return; const on = !M.liked.has(t.t);
    try { await api('/mu/like', { body: { track: t.t, on } }); if (on) M.liked.add(t.t); else M.liked.delete(t.t); tst(on ? 'Saved to My Liked ❤️' : 'Removed from My Liked'); M.cache.liked = null; M.draw(); }
    catch (x) { tst(x.message); }
  };
  M.share = async function (t) {
    if (!t) return;
    try { if (!S.convs.length && typeof sync === 'function') await sync(true); } catch (e) {}
    const list = (S.convs || []).filter(c => c.type === 'dm' || c.type === 'group');
    const v = sheet(`<h2>Send song</h2><div class="sharepre">${artTag(t)}<span><b>${h(t.title)}</b><small>${h(t.artist)} · ${t.via === 'Audius' ? 'via Audius' : 'Nexus Original'}</small></span></div>
      <label class="search">${IC.search}<input id="nxmushq" placeholder="Search friends and groups" aria-label="Search"></label><div id="nxmushl" class="shlistbox"></div>`);
    v.style.zIndex = 50;
    const draw = () => {
      const q = ($e('#nxmushq', v).value || '').toLowerCase();
      const rows = list.filter(c => !q || convTitle(c).toLowerCase().includes(q));
      $e('#nxmushl', v).innerHTML = rows.length ? rows.map(c => `<div class="row" style="margin:0">${convAvatar(c, 40)}<span class="t"><span class="n">${h(convTitle(c))}</span><span class="s">${c.type === 'group' ? (c.members || []).length + ' members' : '@' + h((other(c) || {}).username || '')}</span></span><button class="btn sm" data-to="${c.id}">Send</button></div>`).join('') : '<p class="note">No chats yet. Add friends first.</p>';
      v.querySelectorAll('[data-to]').forEach(b => b.onclick = async () => {
        b.disabled = true; b.textContent = '…';
        try { await api(`/conv/${b.dataset.to}/messages`, { body: { kind: 'song', track: t.t } }); b.textContent = 'Sent ✓'; b.classList.add('sec'); }
        catch (x) { tst(x.message); b.disabled = false; b.textContent = 'Send'; }
      });
    };
    $e('#nxmushq', v).oninput = draw; draw();
  };
  M.menu = function (t, fromFull) {
    if (!t) return; const isA = t.via === 'Audius' || String(t.t).startsWith('a:'); const mine = t.user_id && S.me && t.user_id === S.me.id;
    const v = sheet(`<div class="sharepre">${artTag(t)}<span><b>${h(t.title)}</b><small>${h(t.artist)}</small></span></div><div class="mgroup">
      ${fromFull ? '' : `<button class="mitem" data-m="next"><span style="font-size:18px">▶️</span><span class="grow">Play next</span></button><button class="mitem" data-m="queue"><span style="font-size:18px">➕</span><span class="grow">Add to queue</span></button>`}
      <button class="mitem" data-m="like"><span style="font-size:18px">${M.liked.has(t.t) ? '💔' : '❤️'}</span><span class="grow">${M.liked.has(t.t) ? 'Remove from My Liked' : 'Save to My Liked'}</span></button>
      <button class="mitem" data-m="share"><span style="font-size:18px">📤</span><span class="grow">Send to a chat</span></button>
      ${isA && t.link ? `<a class="mitem" href="${h(t.link)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><span style="font-size:18px">🎧</span><span class="grow">Open on Audius ↗</span></a>` : ''}
      ${!mine ? `<button class="mitem" data-m="report"><span style="font-size:18px">🚩</span><span class="grow">Report song</span></button>` : ''}
      ${isA && staff() ? `<button class="mitem" data-m="hide"><span style="font-size:18px">🙈</span><span class="grow">Hide from Nexus <small style="color:var(--dim)">(Elders)</small></span></button>` : ''}
      ${!isA && (staff() || mine) ? `<button class="mitem" data-m="remove" style="color:#f23f43"><span style="font-size:18px">🗑️</span><span class="grow">Remove song</span></button>` : ''}
    </div>`);
    v.style.zIndex = 50;
    v.querySelectorAll('[data-m]').forEach(b => b.onclick = async () => {
      const a = b.dataset.m; v.close();
      if (a === 'next') M.addNext(t); else if (a === 'queue') M.addQueue(t); else if (a === 'like') M.like(t); else if (a === 'share') M.share(t);
      else if (a === 'report') { const r = (await NXUI.ask('Why are you reporting this song?', '')); if (r === null) return; try { await api('/mu/report', { body: { track: t.t, reason: r } }); tst('Reported. An Elder will check it 🛡️'); } catch (x) { tst(x.message); } }
      else if (a === 'hide') { if (!(await NXUI.confirm('Hide "' + t.title + '" from Nexus for everyone?'))) return; try { await api('/mu/hide', { body: { track: t.t, title: t.title } }); tst('Hidden from Nexus'); M.cache = {}; if (cur() && cur().t === t.t) M.next(true); M.reload && M.reload(); } catch (x) { tst(x.message); } }
      else if (a === 'remove') { if (!(await NXUI.confirm('Remove "' + t.title + '"?'))) return; try { await api('/mu/o/' + t.t.slice(2) + '/remove', { body: {} }); tst('Song removed'); M.orig = null; if (cur() && cur().t === t.t) M.next(true); M.reload && M.reload(); } catch (x) { tst(x.message); } }
    });
  };
  // ---------- Music screen ----------
  const GEN = ['All', 'Hip-Hop/Rap', 'Electronic', 'Pop', 'Lo-Fi', 'R&B/Soul', 'House', 'Dubstep', 'Rock', 'Alternative', 'Ambient', 'Acoustic', 'Latin', 'World', 'Jazz', 'Classical'];
  const GL = { 'All': '🔥 All', 'Hip-Hop/Rap': '🎤 Hip-Hop', 'Electronic': '⚡ Electronic', 'Pop': '💖 Pop', 'Lo-Fi': '🌙 Lo-Fi', 'R&B/Soul': '🎷 R&B', 'House': '🏠 House', 'Dubstep': '🔊 Dubstep', 'Rock': '🎸 Rock', 'Alternative': '🌀 Alternative', 'Ambient': '🌊 Ambient', 'Acoustic': '🪕 Acoustic', 'Latin': '💃 Latin', 'World': '🌍 World', 'Jazz': '🎺 Jazz', 'Classical': '🎻 Classical' };
  const ago = t => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : Math.round(m / 60) + ' h ago'; };
  window.nxmuOpen = M.open = function (tab) {
    if (tab) M.tab = tab;
    const scr = openScreen('nxmu'); let list = [], busy = true, err = '', info = '', q = '', searching = false, sres = null, canUp = 0;
    if (!M.likedLoaded) M.loadLiked();
    const rowH = (t, i, arr) => `<div class="nxmu-row ${cur() && cur().t === t.t ? 'cur' : ''}" data-i="${i}" data-l="${arr}"><span class="n">${cur() && cur().t === t.t && !au.paused ? '<span class="nxmu-eq"><i></i><i></i><i></i></span>' : i + 1}</span>${artTag(t)}<span class="tt"><b>${h(t.title)}</b><small>${h(t.artist)}</small><em>${t.via === 'Audius' ? '🎧 via Audius' : '⭐ Nexus Original'}${t.dur ? ' · ' + fmt(t.dur) : ''}</em></span><button class="more" data-mo="${i}" data-l="${arr}" aria-label="More">⋯</button></div>`;
    const lists = {};
    const draw = () => {
      let body = '';
      if (searching) {
        body = `<div style="padding:4px 14px 8px"><input class="in" id="nxmuq" placeholder="🔍 Search songs, artists…" value="${h(q)}" autocomplete="off" enterkeyhint="search"></div>`;
        if (sres) { lists.s1 = sres.originals || []; lists.s2 = sres.tracks || []; const yh = sres.hits || [];
          body += (yh.length ? '<div class="nxmu-upd">🔥 Playlists · YouTube (full songs)</div>' + yh.map((x, i) => `<div class="nxmu-row nxyt-hrow" data-yh="${i}"><span class="n">▶</span><img src="https://i.ytimg.com/vi/${h(x.v)}/mqdefault.jpg" alt="" loading="lazy" style="width:72px;height:41px;border-radius:9px"><span class="tt"><b>${h(x.t)}</b><small>${window.NXSG ? window.NXSG.badge('yt') : ''} ${h(x.a)}</small><em style="color:#ff6b81">🔥 ${h(x.pl)} · #${x.i + 1}</em></span><button class="more nxyt-hplay" aria-label="Play">▶</button></div>`).join('') : '')
            + ((lists.sg = sres.songs || []).length && window.NXSG ? '<div class="nxmu-upd">🎶 Added by Nexus users</div>' + window.NXSG.rowsHtml(lists.sg, 'sg') : '')
            + (!yh.length && !(sres.songs || []).length && !sres.blocked && window.NXSG ? window.NXSG.notFoundHtml(q) + ((lists.s1.length || lists.s2.length) ? '<div class="nxmu-upd" style="opacity:.8">Other results (Originals / Audius covers)</div>' : '') : '')
            + (lists.s1.length ? '<div class="nxmu-upd">⭐ Nexus Originals</div>' + lists.s1.map((t, i) => rowH(t, i, 's1')).join('') : '') + (lists.s2.length ? '<div class="nxmu-upd">🎧 From Audius</div>' + lists.s2.map((t, i) => rowH(t, i, 's2')).join('') : '')
            + (!yh.length && !lists.s1.length && !lists.s2.length && !(sres.songs || []).length && (sres.blocked || !window.NXSG) ? `<div class="nxmu-empty">${sres.blocked ? '🙈 Try a different search.' : 'No songs found.'}</div>` : ''); }
        else if (busy) body += '<div class="nxmu-empty">Searching…</div>';
        else body += '<div class="nxmu-empty">Type at least 2 letters.<br><small>Searches every Playlist, songs added by Nexus users, Nexus Originals and Audius.</small></div>';
      } else {
        body = `<div class="nxmu-tabs"><button data-t="hits" class="${M.tab === 'hits' ? 'on' : ''}">🔥 Playlist</button><button data-t="trending" class="${M.tab === 'trending' ? 'on' : ''}">🎵 Song</button><button data-t="orig" class="${M.tab === 'orig' ? 'on' : ''}">⭐ Originals</button><button data-t="liked" class="${M.tab === 'liked' ? 'on' : ''}">❤️ Liked</button><button data-t="mypl" class="${M.tab === 'mypl' ? 'on' : ''}">📁 My Playlists</button></div>`;
        if (M.tab === 'hits') body += '<div id="nxhitsslot"></div>'; else if (M.tab === 'mypl') body += '<div id="nxuplslot"></div>'; else {
        if (M.tab === 'trending') body += '<div id="nxsgslot"></div>';
        if (M.tab === 'trending') body += `<div class="nxmu-seg"><button data-tm="week" class="${M.time === 'week' ? 'on' : ''}">This week</button><button data-tm="month" class="${M.time === 'month' ? 'on' : ''}">This month</button></div>
          <div class="nxmu-chips">${GEN.map(g => `<button data-g="${h(g)}" class="${M.genre === g ? 'on' : ''}">${GL[g] || h(g)}</button>`).join('')}</div>${info ? `<div class="nxmu-upd">${info}</div>` : ''}`;
        if (M.tab === 'orig') body += canUp ? `<button class="nxmu-up" id="nxmuup"><span style="font-size:26px">⬆️</span><span><b>Upload your own song</b><small>MP3 / M4A / OGG · max 15 MB · only music you made</small></span></button>` : `<div class="nxmu-upd" style="padding:4px 16px 10px">⭐ Songs made by Nexus creators. Want to share your own music? Switch to a <b>Creator account</b> in Settings.</div>`;
        lists.m = list;
        if (busy && !list.length) body += '<div class="nxmu-empty">Loading songs… 🎵</div>';
        else if (err) body += `<div class="nxmu-empty">😕 ${h(err)}<br><br><button class="btn sm" id="nxmuretry">Try again</button></div>`;
        else if (!list.length) body += `<div class="nxmu-empty">${M.tab === 'liked' ? 'No liked songs yet.<br>Tap ❤️ on a song to save it here.' : M.tab === 'orig' ? 'No originals yet. Be the first creator to upload a song! 🎤' : 'No songs here right now.'}</div>`;
        else body += list.map((t, i) => rowH(t, i, 'm')).join('');
      }
        }
      if (searching || M.tab !== 'hits') body += `<div class="nxmu-credit">Songs in Trending and Search come from <a href="https://audius.co" target="_blank" rel="noopener">Audius</a>, a free music platform for independent artists. Credit goes to each artist — tap “via Audius” to open a song there.<br>No ads · no downloads · songs marked explicit or 18+ are skipped.</div>`;
      scr.innerHTML = `<div class="shead"><button class="back" id="nxmuback" aria-label="Back">${IC.back}</button><span class="ttl"><b>🎵 Music</b><small>Free &amp; legal</small></span><button class="iconbtn" id="nxmusr" aria-label="${searching ? 'Close search' : 'Search'}">${searching ? '✕' : IC.search}</button></div><div class="nxmu-body" id="nxmubody">${body}</div>`;
      if (!searching && M.tab === 'trending' && window.NXSG) { try { window.NXSG.mountSong($e('#nxsgslot', scr)); } catch (e) { console.warn('songs', e); } }
      if (!searching && M.tab === 'hits' && window.NXHITS) { try { window.NXHITS.mount($e('#nxhitsslot', scr)); } catch (e) { console.warn('hits', e); } }
      if (!searching && M.tab === 'mypl' && window.NXUPL) { try { window.NXUPL.mount($e('#nxuplslot', scr)); } catch (e) { console.warn('mypl', e); } }
      $e('#nxmuback', scr).onclick = () => { if (searching) { searching = false; draw(); return; } closeScreen(scr); renderTab(); };
      $e('#nxmusr', scr).onclick = () => { searching = !searching; sres = null; busy = false; draw(); if (searching) setTimeout(() => { const i = $e('#nxmuq', scr); if (i) i.focus(); }, 50); };
      scr.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { M.tab = b.dataset.t; load(); });
      scr.querySelectorAll('[data-tm]').forEach(b => b.onclick = () => { M.time = b.dataset.tm; load(); });
      scr.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { M.genre = b.dataset.g; load(); });
      const rt = $e('#nxmuretry', scr); if (rt) rt.onclick = () => { M.cache = {}; load(); };
      const up = $e('#nxmuup', scr); if (up) up.onclick = () => M.upload(() => { M.orig = null; load(); });
      const qi = $e('#nxmuq', scr); let tm;
      if (qi) qi.oninput = () => { clearTimeout(tm); tm = setTimeout(async () => { q = qi.value.trim(); if (q.length < 2) { sres = null; return; } busy = true; try { sres = await api('/mu/search?q=' + encodeURIComponent(q)); } catch (x) { sres = { tracks: [], originals: [] }; tst(x.message); } busy = false; const pos = qi.selectionStart; draw(); const n = $e('#nxmuq', scr); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} } }, 450); };
      { const ab = $e('#nxsgaddb', scr); if (ab) ab.onclick = () => window.NXSG && window.NXSG.openAdd(); const nf = $e('#nxsgnf', scr); if (nf) nf.onclick = () => window.NXSG && window.NXSG.openAdd(); if (window.NXSG) window.NXSG.bindRows(scr, lists); }
      scr.querySelectorAll('[data-yh]').forEach(r => r.onclick = () => { const x = ((sres && sres.hits) || [])[Number(r.dataset.yh)]; if (x && window.NXYT) window.NXYT.open({ src: 'yt', id: x.plid, pid: x.pid, title: x.pl, author: '' }, x.i, x.v); });
      scr.querySelectorAll('[data-mo]').forEach(b => b.onclick = e => { e.stopPropagation(); M.menu(lists[b.dataset.l][Number(b.dataset.mo)]); });
      scr.querySelectorAll('[data-i]').forEach(r => r.onclick = () => { const L = lists[r.dataset.l]; const i = Number(r.dataset.i); if (cur() && cur().t === L[i].t) { M.openFull(); return; } M.play(L, i); });
    };
    scr._mark = () => { if (document.getElementById('nxmu') === scr && !(M.tab === 'hits' && !searching)) { const b = $e('#nxmubody', scr); const st = b ? b.scrollTop : 0; draw(); const b2 = $e('#nxmubody', scr); if (b2) b2.scrollTop = st; } };
    async function load() {
      if (M.tab === 'hits' || M.tab === 'mypl') { busy = false; err = ''; draw(); return; }
      busy = true; err = ''; info = ''; const key = M.tab === 'trending' ? 'tr:' + M.time + ':' + M.genre : M.tab;
      const c = M.cache[key]; list = c && Date.now() - c.at < 5 * 60e3 ? c.list : []; if (c) info = c.info || '';
      draw(); if (c && Date.now() - c.at < 5 * 60e3) { busy = false; if (M.tab !== 'orig') return; }
      try {
        let d;
        if (M.tab === 'trending') { d = await api(`/mu/trending?time=${M.time}&genre=${encodeURIComponent(M.genre)}`); list = d.tracks; info = `Top ${d.tracks.length} on Audius · updated ${ago(d.updated_at)} · refreshes every 30 min`; }
        else if (M.tab === 'orig') { d = await api('/mu/orig'); list = d.originals; canUp = d.can_upload; }
        else { d = await api('/mu/likes'); list = d.tracks; }
        M.cache[key] = { at: Date.now(), list, info };
      } catch (x) { err = x.message; }
      busy = false; if (document.getElementById('nxmu') === scr) draw();
    }
    M.reload = () => { M.cache = {}; if (document.getElementById('nxmu') === scr) load(); };
    load();
  };
  // ---------- upload an original ----------
  M.upload = function (done) {
    let file = null, cover = null, dur = 0;
    const v = sheet(`<div class="nxmu-form"><h2>⬆️ Upload your song</h2><p class="sub">Only songs <b>you made yourself</b>. No covers or songs by other artists — they will be removed.</p>
      <label class="nxmu-pick" id="nxmufp">🎵 <span id="nxmufn" style="flex:1">Choose song (MP3, M4A, OGG · max 15 MB)</span><input type="file" id="nxmuf" accept="audio/mpeg,audio/mp3,audio/mp4,audio/x-m4a,audio/aac,audio/ogg,.mp3,.m4a,.ogg" hidden></label>
      <label class="nxmu-pick" id="nxmucp">🖼️ <span id="nxmucn" style="flex:1">Choose cover picture (optional)</span><input type="file" id="nxmuc" accept="image/jpeg,image/png,image/webp" hidden></label>
      <input class="in" id="nxmut" placeholder="Song title" maxlength="80">
      <label class="ck"><input type="checkbox" id="nxmuok"><span><b>This is my own music, I own the rights.</b><br><small style="color:var(--dim)">I made it, or everyone who made it agreed. It is not a song by another artist.</small></span></label>
      <div class="nxmu-bar" id="nxmubar"><i></i></div><div class="err" id="nxmuerr"></div>
      <button class="btn full" id="nxmugo">Upload song</button></div>`);
    const err = m => { $e('#nxmuerr', v).textContent = m || ''; };
    $e('#nxmuf', v).onchange = e => {
      const f = e.target.files[0]; if (!f) return; err('');
      if (f.size > 15 * 1024 * 1024) { err('Song too big (max 15 MB)'); return; }
      if (!/\.(mp3|m4a|ogg|aac|mp4)$/i.test(f.name) && !/^audio\//.test(f.type)) { err('Only MP3, M4A or OGG songs'); return; }
      file = f; $e('#nxmufn', v).textContent = '✅ ' + f.name + ' (' + (f.size / 1048576).toFixed(1) + ' MB)';
      const t = $e('#nxmut', v); if (!t.value) t.value = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 80);
      try { const a = new Audio(); a.preload = 'metadata'; a.src = URL.createObjectURL(f); a.onloadedmetadata = () => { dur = a.duration || 0; URL.revokeObjectURL(a.src); }; } catch (e) {}
    };
    $e('#nxmuc', v).onchange = e => { const f = e.target.files[0]; if (!f) return; if (f.size > 6 * 1024 * 1024) { err('Picture too big (max 6 MB)'); return; } cover = f; $e('#nxmucn', v).textContent = '✅ ' + f.name; };
    $e('#nxmugo', v).onclick = async () => {
      err(''); const title = $e('#nxmut', v).value.trim();
      if (!file) return err('Choose your song file first');
      if (!title) return err('Give your song a title');
      if (!$e('#nxmuok', v).checked) return err('Tick the box: this must be your own music');
      const btn = $e('#nxmugo', v); btn.disabled = true; btn.textContent = 'Uploading…';
      const bar = $e('#nxmubar', v); bar.style.display = 'block';
      try {
        let coverUrl = '';
        if (cover) coverUrl = (await api('/upload', { raw: cover, type: cover.type })).url;
        const up = await new Promise((res, rej) => {
          const x = new XMLHttpRequest(); x.open('POST', '/api/mu/upload'); if (S.token) x.setRequestHeader('authorization', 'Bearer ' + S.token);
          x.setRequestHeader('content-type', file.type || 'audio/mpeg');
          x.upload.onprogress = e => { if (e.lengthComputable) bar.firstChild.style.width = (e.loaded / e.total * 100).toFixed(1) + '%'; };
          x.onload = () => { let d = {}; try { d = JSON.parse(x.responseText); } catch (e) {} if (x.status >= 200 && x.status < 300) res(d); else rej(new Error(d.error || ('Upload failed (' + x.status + ')'))); };
          x.onerror = () => rej(new Error('No internet connection'));
          x.send(file);
        });
        await api('/mu/orig', { body: { key: up.key, title, cover: coverUrl, rights: true, dur } });
        v.close(); tst('Your song is live in Originals 🎉'); done && done();
      } catch (x) { err(x.message); btn.disabled = false; btn.textContent = 'Upload song'; }
    };
  };
  // ---------- song card in chats (kind 'song') ----------
  const cardHtml = s => `<button type="button" class="nxmu-card" data-nxmu-song="${h(JSON.stringify({ t: s.t, title: s.title, artist: s.artist, art: s.art || '', dur: s.dur || 0, via: s.via, link: s.link || '' }))}">${artTag(s)}<span><b>${h(s.title)}</b><small>${h(s.artist)}</small><em>${s.via === 'Audius' ? '🎧 via Audius' : '⭐ Nexus Original'} · tap to play</em></span><span class="cp">${IC2.play}</span></button>`;
  M.cardHtml = cardHtml;
  if (typeof shareHtml === 'function') { const o = shareHtml; window.shareHtml = function (m) { try { const mt = metaOf(m); if (mt && mt.song) return cardHtml(mt.song); } catch (e) {} return o.apply(this, arguments); }; }
  if (typeof msgHtml === 'function') { const o2 = window.msgHtml; window.msgHtml = function (m) { if (m && m.kind === 'song') { const a = Array.prototype.slice.call(arguments); a[0] = Object.assign({}, m, { kind: 'share' }); return o2.apply(this, a); } return o2.apply(this, arguments); }; }
  document.addEventListener('click', e => {
    const c = e.target.closest && e.target.closest('[data-nxmu-song]'); if (!c) return;
    e.stopPropagation(); e.preventDefault();
    let s; try { s = JSON.parse(c.dataset.nxmuSong); } catch (x) { return; }
    if (cur() && cur().t === s.t) { M.openFull(); return; }
    M.play([s], 0);
  }, true);
  // ---------- 🎵 entry button in every tab header ----------
  function addEntry() {
    const appEl = document.getElementById('app'); if (!appEl || !((typeof S !== 'undefined') && S.token)) return;
    appEl.querySelectorAll('#main .phead:not([data-nxmu])').forEach(ph => {
      ph.setAttribute('data-nxmu', '1');
      const b = document.createElement('button'); b.className = 'iconbtn nxmu-hb'; b.setAttribute('aria-label', 'Music'); b.title = 'Music'; b.innerHTML = IC2.note;
      b.onclick = e => { e.stopPropagation(); M.open(); };
      const g = ph.querySelector('.grow'); if (g && g.nextSibling) ph.insertBefore(b, g.nextSibling); else ph.appendChild(b);
    });
  }
  let pend = false;
  new MutationObserver(() => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; addEntry(); }); }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  addEntry();
})();
