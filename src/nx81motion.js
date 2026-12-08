/* ===== Nexus Signature Motion & Physics Engine (nx81motion.js) =====
   Water ripples, multi-layer liquid wave headers, staggered spring lists,
   and swipe-down-to-dismiss bottom sheets. Zero heavy CPU loops, 60fps mobile safe. */
(function () {
  'use strict';
  if (window.NXMotion) return;

  const prefersReduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Tactile Water-Ripple Touch Feedback */
  const RIPPLE_SEL = '.btn, nav.bottom button, .quick button, .row, .mitem, .reel-open-btn, .nx-apk-btn, .nx-wave-tap';
  document.addEventListener('pointerdown', function (e) {
    if (prefersReduced()) return;
    const target = e.target && e.target.closest ? e.target.closest(RIPPLE_SEL) : null;
    if (!target || target.disabled) return;
    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (e.clientX ? e.clientX - rect.left : rect.width / 2);
    const y = (e.clientY ? e.clientY - rect.top : rect.height / 2);
    const sp = document.createElement('span');
    sp.className = 'nx-ripple';
    sp.style.left = x + 'px';
    sp.style.top = y + 'px';
    target.appendChild(sp);
    setTimeout(() => { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 540);
  }, { passive: true });

  /* 2. Multi-Layered Liquid Wave Header & Dividers */
  function waveSvg(color, cls) {
    return `<svg class="nx-wave-svg ${cls}" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0,28 C150,52 300,4 450,28 C600,52 750,4 900,28 C1050,52 1125,18 1200,28 L1200,60 L0,60 Z" fill="${color}"/>
    </svg>`;
  }

  let heroRaf = 0;
  function mountAuthWave() {
    const auth = document.querySelector('.auth');
    if (!auth || auth.querySelector('.nx-wave-hero')) return;
    const hero = document.createElement('div');
    hero.className = 'nx-wave-hero';
    hero.innerHTML = `<canvas aria-hidden="true"></canvas>${waveSvg('rgba(139,92,246,0.22)', 'l1')}${waveSvg('rgba(225,29,72,0.14)', 'l2')}`;
    auth.prepend(hero);

    if (prefersReduced()) return;
    const cv = hero.querySelector('canvas');
    const ctx = cv && cv.getContext && cv.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      const w = hero.clientWidth || window.innerWidth;
      const h = hero.clientHeight || 118;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    if (heroRaf) cancelAnimationFrame(heroRaf);
    const pts = Array.from({ length: 14 }, (_, i) => ({
      x: Math.random(),
      y: 0.15 + Math.random() * 0.65,
      r: 1 + (i % 3) * 0.6,
      sp: 0.25 + Math.random() * 0.35,
      c: i % 3 === 0 ? '#E11D48' : '#A78BFA'
    }));
    const t0 = performance.now();
    const tick = now => {
      if (!document.body.contains(hero)) { heroRaf = 0; return; }
      if (document.visibilityState === 'visible') {
        const W = hero.clientWidth || 360, H = hero.clientHeight || 118;
        const sec = (now - t0) / 1000;
        ctx.clearRect(0, 0, W, H);
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          const px = ((p.x + sec * 0.03 * p.sp) % 1) * W;
          const py = p.y * H + Math.sin(sec * 1.6 + i) * 6;
          ctx.globalAlpha = 0.25 + 0.22 * Math.sin(sec * 2 + i);
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, 6.2832);
          ctx.fill();
        }
      }
      heroRaf = requestAnimationFrame(tick);
    };
    heroRaf = requestAnimationFrame(tick);
  }

  function decorateHeaders() {
    if (prefersReduced()) return;
    document.querySelectorAll('#panel .phead, #main .tab > .phead').forEach(ph => {
      if (ph.nextElementSibling && ph.nextElementSibling.classList && ph.nextElementSibling.classList.contains('nx-wave-div')) return;
      const div = document.createElement('div');
      div.className = 'nx-wave-div';
      div.innerHTML = `<svg viewBox="0 0 1200 14" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,7 C200,14 400,0 600,7 C800,14 1000,0 1200,7" fill="none" stroke="url(#nxWaveGrad)" stroke-width="1.5" stroke-opacity="0.45"/>
        <defs><linearGradient id="nxWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#8B5CF6"/><stop offset="50%" stop-color="#E11D48"/><stop offset="100%" stop-color="#8B5CF6"/></linearGradient></defs>
      </svg>`;
      ph.insertAdjacentElement('afterend', div);
    });
  }

  /* 3. Staggered Spring Entrance for Lists */
  function staggerList() {
    if (prefersReduced()) return;
    const sels = ['#panel .row:not(.nx-stagger)', '#reelsFeed .reel-card:not(.nx-stagger)', '#postsFeed .fbpost:not(.nx-stagger)'];
    sels.forEach(sel => {
      const els = document.querySelectorAll(sel);
      for (let i = 0; i < els.length; i++) {
        els[i].style.setProperty('--nx-i', String(Math.min(i, 9)));
        els[i].classList.add('nx-stagger');
      }
    });
  }

  /* 4. Next Best Upgrade: Swipe-Down-to-Dismiss Bottom Sheets */
  function bindSheetSwipe(veil) {
    if (!veil || veil._nxSwipeBound) return;
    const sh = veil.querySelector('.sheet');
    if (!sh) return;
    veil._nxSwipeBound = true;
    let y0 = 0, dy = 0, dragging = false;
    const start = (y, target) => {
      if (sh.scrollTop > 2) return;
      if (!target.closest('.grab, h2')) return;
      y0 = y; dy = 0; dragging = true;
      sh.style.transition = 'none';
    };
    const move = (y, ev) => {
      if (!dragging) return;
      dy = Math.max(0, y - y0);
      sh.style.transform = `translate3d(0,${dy}px,0)`;
      if (dy > 8 && ev && ev.cancelable) ev.preventDefault();
    };
    const end = () => {
      if (!dragging) return;
      dragging = false;
      sh.style.transition = '';
      if (dy > 95) {
        veil.classList.add('closing');
        setTimeout(() => { if (veil.close) veil.close(); else veil.remove(); }, 200);
      } else {
        sh.style.transform = '';
      }
      dy = 0;
    };
    sh.addEventListener('touchstart', e => start(e.touches[0].clientY, e.target), { passive: true });
    sh.addEventListener('touchmove', e => move(e.touches[0].clientY, e), { passive: false });
    sh.addEventListener('touchend', end);
    sh.addEventListener('touchcancel', end);
  }

  function scan() {
    mountAuthWave();
    decorateHeaders();
    staggerList();
    document.querySelectorAll('.veil').forEach(bindSheetSwipe);
  }

  let timer = 0;
  const obs = new MutationObserver(() => {
    if (timer) return;
    timer = requestAnimationFrame(() => { timer = 0; scan(); });
  });
  const root = document.getElementById('app') || document.body;
  obs.observe(root, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan);
  else scan();

  if ('serviceWorker' in navigator && window.isSecureContext && !window.NexusAndroid && !window.Capacitor) {
    const swBase = window.location.origin + (window.location.pathname.endsWith('/') ? window.location.pathname : window.location.pathname.replace(/[^/]*$/, ''));
    navigator.serviceWorker.register(new URL('sw.js', swBase).href, { scope: swBase }).catch(() => {});
  }

  window.NXMotion = { scan, mountAuthWave, staggerList };
})();
