// nx53-splash: Classic Obsidian Prism opening animation.
// Plays once per app launch (sessionStorage), tap anywhere to skip, finishes cleanly at 2.55s (CSS safety stop at 3.2s).
(function () {
  var root = document.getElementById('nx53-splash');
  if (!root) return;
  if (document.documentElement.classList.contains('nx53-skip')) { root.parentNode.removeChild(root); return; }
  var finished = false, raf = 0, timers = [];
  function remove() { if (root.parentNode) root.parentNode.removeChild(root); }
  function dismiss() {
    if (finished) return;
    finished = true;
    if (raf) cancelAnimationFrame(raf);
    timers.forEach(clearTimeout);
    root.classList.add('nx53-fade');
    setTimeout(remove, 460);
  }
  root.addEventListener('pointerdown', dismiss, { passive: true });
  timers.push(setTimeout(dismiss, 2550));
  try {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timers.push(setTimeout(dismiss, 1000));
      return;
    }
    var cv = root.querySelector('canvas'), ctx = cv && cv.getContext && cv.getContext('2d');
    if (!ctx) return;
    var W = root.clientWidth || window.innerWidth, H = root.clientHeight || window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var baseR = Math.min(W, H) * 0.28;
    if (baseR < 110) baseR = 110;
    if (baseR > 190) baseR = 190;
    var stars = [], i;
    for (i = 0; i < 18; i++) {
      stars.push({
        a: (i / 18) * Math.PI * 2 + (Math.random() - 0.5) * 0.28,
        r: baseR * (0.72 + Math.random() * 0.75),
        s: 1 + Math.random() * 1.4,
        sp: (i % 2 === 0 ? 1 : -1) * (0.14 + Math.random() * 0.16),
        c: i % 3 === 0 ? '#EC4899' : i % 3 === 1 ? '#22D3EE' : '#A78BFA'
      });
    }

    var DUR = 2500, t0 = performance.now();
    function frame(now) {
      raf = 0; if (finished) return;
      var el = now - t0, p = Math.min(el / DUR, 1), sec = el / 1000;
      var fadeIn = Math.min(el / 550, 1);
      var fadeOut = p > 0.8 ? 1 - (p - 0.8) / 0.2 : 1;
      var alpha = fadeIn * Math.max(0, fadeOut);

      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.translate(W / 2, H / 2 - 22);

      // Subtle concentric orbital arcs
      ctx.globalAlpha = 0.22 * alpha;
      ctx.strokeStyle = '#8B5CF6';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, baseR, sec * 0.55, sec * 0.55 + Math.PI * 1.25);
      ctx.stroke();

      ctx.globalAlpha = 0.16 * alpha;
      ctx.strokeStyle = '#EC4899';
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 1.24, -sec * 0.38 + 1.1, -sec * 0.38 + 1.1 + Math.PI * 0.95);
      ctx.stroke();

      // Subtle drifting prism starlight points
      for (i = 0; i < stars.length; i++) {
        var st = stars[i], ang = st.a + st.sp * sec;
        var sx = Math.cos(ang) * st.r, sy = Math.sin(ang) * st.r;
        ctx.globalAlpha = (0.28 + 0.25 * Math.sin(sec * 2.5 + i)) * alpha;
        ctx.fillStyle = st.c;
        ctx.beginPath();
        ctx.arc(sx, sy, st.s, 0, 6.2832);
        ctx.fill();
      }
      ctx.restore();

      if (p < 1) raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
  } catch (err) {
    dismiss();
  }
})();
