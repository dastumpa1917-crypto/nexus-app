// nx53-splash (v53): Paradox's particle opening, adapted into the app. Plays once per app launch (sessionStorage),
// tap to skip, ends by 3.0 s (CSS hard stop at 3.5 s), reduced-motion shows a still logo for 1 s.
// Never blocks startup: the overlay sits outside #app and any error simply dismisses it.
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
  timers.push(setTimeout(dismiss, 3000));
  try {
    root.classList.add('nx53-run');
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { timers.push(setTimeout(dismiss, 1000)); return; }
    var cv = root.querySelector('canvas'), ctx = cv && cv.getContext && cv.getContext('2d');
    if (!ctx) throw new Error('no 2d context');
    var W = root.clientWidth || window.innerWidth, H = root.clientHeight || window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. Draw NEXUS on a small offscreen canvas and keep its ink pixels as targets.
    var off = document.createElement('canvas'); off.width = 600; off.height = 200;
    var oc = off.getContext('2d');
    oc.font = 'bold 110px system-ui, -apple-system, sans-serif';
    oc.textAlign = 'center'; oc.textBaseline = 'middle';
    var bw = oc.measureText('NEXUS').width || 380;
    var k = Math.min(W * 0.76, 460) / bw;           // screen px per offscreen px
    oc.fillStyle = '#000'; oc.fillRect(0, 0, 600, 200);
    oc.fillStyle = '#fff'; oc.fillText('NEXUS', 300, 100);
    var img = oc.getImageData(0, 0, 600, 200).data, pool = [], x, y;
    for (y = 0; y < 200; y += 3) for (x = 0; x < 600; x += 3)
      if (img[(y * 600 + x) * 4] > 128) pool.push([(x - 300) * k, (y - 100) * k]);
    if (!pool.length) throw new Error('no text points');
    root.style.setProperty('--nx53-sub', Math.round(40 * k + 26) + 'px');

    // 2. ~150 particles, targets spread evenly across the whole word (not just its top rows).
    var N = Math.min(150, pool.length), COLORS = ['#8b5cf6', '#3b82f6', '#6366f1', '#a855f7', '#60a5fa'], P = [], i;
    for (i = 0; i < N; i++) {
      var pt = pool[Math.floor(i * pool.length / N)];
      var sx = (Math.random() - 0.5) * W * 1.5, sy = (Math.random() - 0.5) * H * 1.5;
      P.push({ sx: sx, sy: sy, tx: pt[0], ty: pt[1], a0: Math.atan2(sy, sx), r0: Math.hypot(sx, sy),
        speed: 0.02 + Math.random() * 0.03, color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 2 + Math.random() * 1.6 });
    }

    // 3. Swirl and gather over 0-75% of 2.5 s; the "by PARADOX" line fades in from 60% (CSS, same timing).
    var DUR = 2500, t0 = performance.now();
    function frame(now) {
      raf = 0; if (finished) return;
      var el = now - t0, progress = Math.min(el / DUR, 1);
      var g = Math.min(progress / 0.75, 1), e = 1 - Math.pow(1 - g, 3), sec = el / 1000;
      ctx.clearRect(0, 0, W, H);
      ctx.save(); ctx.translate(W / 2, H / 2);
      for (var q = 0; q < P.length; q++) {
        var p = P[q], px, py;
        if (g < 1) {
          var a = p.a0 + p.speed * 60 * sec, rad = p.r0 * (1 - e);
          var ex = Math.cos(a) * rad, ey = Math.sin(a) * rad;
          px = ex + (p.tx - ex) * e; py = ey + (p.ty - ey) * e;
        } else { px = p.tx; py = p.ty; }
        ctx.globalAlpha = 0.2; ctx.fillStyle = p.color;          // soft halo, no blur filter
        ctx.beginPath(); ctx.arc(px, py, p.size * 2.2, 0, 6.2832); ctx.fill();
        ctx.globalAlpha = 1;
        ctx.beginPath(); ctx.arc(px, py, p.size * 0.7, 0, 6.2832); ctx.fill();
      }
      ctx.restore();
      if (progress < 1) raf = requestAnimationFrame(frame);
      else timers.push(setTimeout(dismiss, 100));
    }
    raf = requestAnimationFrame(frame);
  } catch (err) {
    dismiss();
  }
})();
