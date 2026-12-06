/* Nexus v40 (NX40SW): swipe gestures on the now-playing mini bar (touch + mouse). Right→left = ⏭ next; left→right = 🔁 replay (under 3 s in → ⏮ previous song).
   Works with Autoplay; in Listen together only the DJ / server owner / who added the song can skip (others get a toast). Tap + buttons still work. Namespace NX40SW. */
(function () {
  if (window.NX40SW) return; const W = window.NX40SW = { yh: [], lastV: '', lastMeta: null };
  const tst = m => { // own little toast that never blocks the bar (so a second quick swipe still works)
    let t = document.getElementById('nx40sw-t'); if (!t) { t = document.createElement('div'); t.id = 'nx40sw-t'; t.style.cssText = 'position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:9999;pointer-events:none;background:rgba(20,18,36,.92);color:#fff;padding:9px 16px;border-radius:999px;font-weight:800;font-size:14px;box-shadow:0 6px 24px #0006;transition:opacity .25s;opacity:0;white-space:nowrap;max-width:90vw;overflow:hidden;text-overflow:ellipsis'; document.body.appendChild(t); }
    t.textContent = m; t.style.opacity = '1'; clearTimeout(W.tt); W.tt = setTimeout(() => { t.style.opacity = '0'; }, 1300); };
  const TH = 60;
  // remember YouTube songs we played, for "previous"
  setInterval(() => { try { const x = window.NXYT; if (!x || !x.active || !x.vid) return; if (x.vid !== W.lastV) { if (W.lastV && W.lastMeta && !W.goingBack) { W.yh.push(W.lastMeta); if (W.yh.length > 30) W.yh.shift(); } W.goingBack = false; W.lastV = x.vid; }
    W.lastMeta = { v: x.vid, title: (x.cur && x.cur.title) || '', author: (x.cur && x.cur.author) || '' }; } catch (e) {} }, 1000);
  function keepMini() { [400, 900, 1600, 2600, 4000].forEach(t => setTimeout(() => { try { if (NXYT.mode === 'pop') NXYT.collapse(); } catch (e) {} }, t)); } // a swipe keeps you in the mini bar
  function lt() { return window.NX40LT && NX40LT.joined ? NX40LT : null; }
  async function next(kind) {
    const L = lt();
    if (kind === 'yt' && L && L.st && L.st.playing) { try { await api('/v40/lt/' + L.sid + '/next', { body: { from: L.st.idx } }); L.sync(true); tst('⏭ Next'); return true; } catch (e) { tst('🎧 ' + (e.message || 'Only the DJ can skip')); return false; } }
    if (kind === 'yt') { NXYT.next(); keepMini(); tst('⏭ Next'); return true; }
    NXMU.next(true); tst('⏭ Next'); return true;
  }
  function replay(kind) {
    if (kind === 'yt') {
      if (lt()) { tst('🎧 In Listen together the song plays for everyone'); return false; }
      const x = NXYT; let t = 0; try { t = x.player.getCurrentTime() || 0; } catch (e) {}
      if (t < 3 && W.yh.length) { const p = W.yh.pop(); W.goingBack = true; x.open({ src: 'yt', id: 0, pid: 'sw:' + p.v + ':' + Date.now(), title: p.title, author: p.author, ids: [p.v] }, 0, p.v); keepMini(); tst('⏮ Previous'); return true; }
      try { x.player.seekTo(0, true); x.player.playVideo(); } catch (e) {} tst('🔁 Replay'); return true;
    }
    const au = NXMU.audio; if (!au) return false;
    if (au.currentTime < 3 && NXMU.hist && NXMU.hist.length) { NXMU.prev(); tst('⏮ Previous'); return true; }
    au.currentTime = 0; au.play().catch(() => {}); tst('🔁 Replay'); return true;
  }
  W.next = next; W.replay = replay;
  function attach(el, kind) {
    if (!el || el.dataset.nx40sw) return; el.dataset.nx40sw = '1'; el.style.touchAction = 'pan-y';
    let s = null;
    el.addEventListener('pointerdown', e => { if (e.button > 0) return; if (el.classList.contains('dot')) return; s = { x: e.clientX, y: e.clientY, id: e.pointerId, sw: false }; }, true);
    el.addEventListener('pointermove', e => { if (!s || e.pointerId !== s.id) return; const dx = e.clientX - s.x, dy = e.clientY - s.y;
      if (!s.sw && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.3) { s.sw = true; try { el.setPointerCapture(e.pointerId); } catch (x) {} el.style.transition = 'none'; }
      if (s.sw) { el.style.transform = `translateX(${Math.max(-120, Math.min(120, dx * 0.7))}px)`; el.style.opacity = String(1 - Math.min(.45, Math.abs(dx) / 300)); e.preventDefault(); } }, true);
    const end = async e => { if (!s || e.pointerId !== s.id) return; const dx = e.clientX - s.x; const was = s.sw; s = null; try { el.releasePointerCapture(e.pointerId); } catch (x) {} if (!was) return;
      W.block = Date.now(); el.style.transition = 'transform .22s ease, opacity .22s ease';
      if (Math.abs(dx) >= TH) { const dir = dx < 0 ? -1 : 1; el.style.transform = `translateX(${dir * 140}px)`; el.style.opacity = '0';
        const done = dx < 0 ? await next(kind) : replay(kind);
        setTimeout(() => { el.style.transition = 'none'; el.style.transform = `translateX(${-dir * 60}px)`; requestAnimationFrame(() => { el.style.transition = 'transform .25s ease, opacity .25s ease'; el.style.transform = ''; el.style.opacity = ''; }); }, done ? 200 : 0);
      } else { el.style.transform = ''; el.style.opacity = ''; } };
    el.addEventListener('pointerup', end, true); el.addEventListener('pointercancel', e => { if (s && e.pointerId === s.id) { s = null; el.style.transform = ''; el.style.opacity = ''; } }, true);
    el.addEventListener('click', e => { if (W.block && Date.now() - W.block < 400) { e.stopPropagation(); e.preventDefault(); } }, true); // a swipe is not a tap
  }
  setInterval(() => { attach(document.getElementById('nxmu-mini'), 'mu'); attach(document.getElementById('nxyt-mini'), 'yt'); }, 1500);
})();
