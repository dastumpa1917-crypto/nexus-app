/* Nexus v51 (nx51c): 40 shop cosmetics. Avatar decorations, nameplates, PFP effects, profile frames.
   Draws the markup for the new items by wrapping the existing renderers (nxpsDeco, nxpsAv, nxpsCard, nxpsMini),
   keeps the decorations on the same .nxps-deco hook the shop already uses, and pauses animations off-screen. */
(function () {
  'use strict';
  if (window.NX51C) return;
  const N = window.NX51C = { v: 51 };
  const cosOf = uid => { try { return (typeof pbCosOf === 'function' && pbCosOf(uid)) || null; } catch (e) { return null; } };
  const esc2 = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const f2 = n => (Math.round(n * 10) / 10).toString();

  /* ---- 1. avatar decorations: markup per item (CSS lives in nx51cos.css) ---- */
  function decoParts(id) {
    const sp = (k, n, inner, extra) => `<i class="nx51c-sp" style="--a:${f2(k * 360 / n)}deg;${extra || ''}">${inner || ''}</i>`;
    const I = (cls, st) => `<i class="nx51c-anim ${cls}" style="${st}"></i>`;
    switch (id) {
      case 'deco_x51_glitch':
        return [[10, -6, 30, 0], [84, 70, 26, .6], [46, 92, 16, 1.1], [30, -8, 22, 1.7]].map(([t, l, w, d]) => I('nx51c-gl', `top:${t}%;left:${l}%;width:${w}%;animation-delay:${d}s`)).join('');
      case 'deco_x51_sakura': {
        let s = ''; for (let k = 0; k < 6; k++) s += sp(k, 6); return `<i class="nx51c-anim nx51c-orb">${s}</i>`;
      }
      case 'deco_x51_crystal':
        return [[6, 4, 11, 26], [17, 2, 9, 36], [27, 5, 8, 20], [2, 14, 7, 16], [13, 16, 6, 18]].map(([x, y, w, h], k) => I('nx51c-cr', `left:${x}%;bottom:${y}%;width:${w}%;height:${h}%;animation-delay:${(k * .4).toFixed(1)}s`)).join('');
      case 'deco_x51_flame_aura':
        return [[8, 0], [20, .2], [33, .5], [46, .1], [59, .4], [72, .7], [84, .3]].map(([x, d]) => I('nx51c-fl', `left:${x}%;animation-delay:${d}s`)).join('');
      case 'deco_x51_starlight': {
        let s = ''; const pts = []; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; pts.push(`${f2(50 + 41 * Math.sin(a))},${f2(50 - 41 * Math.cos(a))}`); }
        s += `<svg class="nx51c-anim nx51c-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts.join(' ')} ${pts[0]}" fill="none" stroke="#cbd5e1" stroke-opacity=".45" stroke-width=".5"/><polyline points="${pts[0]} ${pts[2]} ${pts[4]} ${pts[0]}" fill="none" stroke="#e2e8f0" stroke-opacity=".3" stroke-width=".4"/></svg>`;
        for (let k = 0; k < 6; k++) s += `<i class="nx51c-anim nx51c-sp nx51c-st" style="--a:${f2(k * 60)}deg;--dl:${f2(k * .4)}s"></i>`;
        return s;
      }
      case 'deco_x51_pixel':
        return [[8, 14], [8, 70], [88, 14], [88, 70]].map(([t, l]) => I('nx51c-hb', `top:${t}%;left:${l}%;animation-delay:${(t / 40).toFixed(2)}s`)).join('');
      case 'deco_x51_angel':
        return I('nx51c-wg nx51c-wl', '') + I('nx51c-wg nx51c-wr', '');
      case 'deco_x51_tentacle':
        return [[2, -4, .0], [5, 14, .5], [8, 40, 1.0], [3, 70, 1.5]].map(([i, r, d]) => I('nx51c-ar', `inset:${i}%;--r:${r}deg;--dl:${d}s`)).join('');
      default: return '';
    }
  }
  function decoHtml(id, size) {
    const fs = Math.max(8, Math.round((size || 80) * .2));
    return `<i class="nxps-deco nx51c-anim" data-d="${esc2(id)}" style="font-size:${fs}px">${decoParts(id)}</i>`;
  }
  N.decoHtml = decoHtml;

  /* ---- 2. PFP effect overlay (an <i> inside the avatar) ---- */
  const fxHtml = id => `<i class="nx51c-anim nx51c-fx" data-fx="${esc2(id)}"></i>`;

  /* ---- wrap the existing renderers (globals in the classic scripts) ---- */
  const wrap = (name, fn) => { const o = window[name]; if (typeof o !== 'function') return; window[name] = function () { try { return fn.call(this, o, arguments); } catch (e) { return o.apply(this, arguments); } }; };
  wrap('nxpsDeco', (o, a) => { const id = a[0]; if (typeof id === 'string' && id.indexOf('deco_x51_') === 0) return decoHtml(id, a[1]); return o.apply(this, a); });
  wrap('nxpsAv', (o, a) => { const h = o.apply(this, a); const c = a[2] || {}; if (!c.pfx) return h; return h.replace('<span class="av"', `<span class="av" data-fx="${esc2(c.pfx)}"`).replace(/<\/span>$/, fxHtml(c.pfx) + '</span>'); });
  wrap('nxpsCard', (o, a) => {
    let h = o.apply(this, a); const c = (a[0] && a[0].cos) || {};
    if (c.pframe) h = h.replace('<div class="nxps-card">', `<div class="nxps-card nx51c-pf nx51c-anim nx51c-pf-${esc2(c.pframe)}">`);
    if (c.nameplate) h = h.replace('<h3>', `<h3 class="nx51c-np nx51c-anim" data-np="${esc2(c.nameplate)}">`);
    return h;
  });
  wrap('nxpsMini', (o, a) => {
    const id = a[0]; const it = typeof nxpsItem === 'function' ? nxpsItem(id) : null; const me = (typeof S !== 'undefined' && S.me) || {};
    if (it && it.slot === 'nameplate') return `<div class="nxps-mini"><div class="mb" style="display:flex;align-items:center;justify-content:center"><span class="nx51c-np nx51c-anim" data-np="${esc2(id)}" style="font-size:14px;font-weight:700">${esc2(me.display_name || me.username || 'PARADOX')}</span></div></div>`;
    if (it && it.slot === 'pframe') return `<div class="nxps-mini"><div class="mb nx51c-pf nx51c-anim nx51c-pf-${esc2(id)}" style="position:relative">${nxpsAv(me, 46)}</div></div>`;
    if (it && it.slot === 'pfx') return `<div class="nxps-mini">${nxpsAv(me, 64, { pfx: id })}</div>`;
    return o.apply(this, a);
  });

  /* ---- 3. decorate what is already on screen: name plates, profile frames, avatar overlays ---- */
  function setNp(el, id) {
    if (id) { if (el.dataset.np !== id) el.dataset.np = id; if (!el.classList.contains('nx51c-np')) el.classList.add('nx51c-np'); el.classList.add('nx51c-anim'); }
    else if (el.dataset.np || el.classList.contains('nx51c-np')) { delete el.dataset.np; el.classList.remove('nx51c-np', 'nx51c-anim'); }
  }
  function setPf(el, id) {
    const cur = [...el.classList].find(c => c.indexOf('nx51c-pf-') === 0);
    if (id) { if (cur === 'nx51c-pf-' + id) return; if (cur) el.classList.remove(cur); el.classList.add('nx51c-pf', 'nx51c-pf-' + id, 'nx51c-anim'); }
    else if (cur) { el.classList.remove(cur, 'nx51c-pf'); }
  }
  function decorate() {
    if (typeof S === 'undefined' || !S.me || typeof pbCosOf !== 'function') return;
    // avatars: the PFP effect overlay and a data hook for the picture filter
    document.querySelectorAll('.av[data-pv]:not([data-pbprev])').forEach(a => {
      const c = cosOf(+a.dataset.pv); const want = (c && c.pfx) || ''; const cur = a.querySelector(':scope > .nx51c-fx');
      if (want) { if (a.dataset.fx !== want) a.dataset.fx = want; if (!cur) a.insertAdjacentHTML('beforeend', fxHtml(want)); else if (cur.dataset.fx !== want) cur.dataset.fx = want; }
      else { if (a.dataset.fx) delete a.dataset.fx; if (cur) cur.remove(); }
    });
    // chat names: nameplate behind the name
    document.querySelectorAll('.msg .meta > b[data-uid]').forEach(n => { const uid = +n.dataset.uid; if (!(uid > 0)) return; const c = cosOf(uid); setNp(n, (c && c.nameplate) || ''); });
    // profile pages: name plate on the name, frame on the page
    document.querySelectorAll('.prof-name').forEach(n => {
      const pg = n.closest('.upage'); if (!pg) return;
      const scr = n.closest('.upscroll, .viewer, .sheet, .screen, .scr, #profile, .page') || n.parentElement.parentElement;
      const av = (scr || document).querySelector('.prof-av [data-pv], .prof-banner [data-pv]') || (scr && scr.parentElement && scr.parentElement.querySelector('.prof-av [data-pv], .prof-banner [data-pv]'));
      if (!av) return; const c = cosOf(+av.dataset.pv) || {};
      setNp(n, c.nameplate || ''); setPf(pg, c.pframe || '');
    });
    // own profile tab
    const sc = document.querySelector('.pscroll'); const tab = sc && sc.parentElement;
    if (tab && S.tab === 'profile') { const c = cosOf(S.me.id) || {}; setPf(tab, c.pframe || ''); }
  }
  N.decorate = decorate;

  /* ---- 4. animate only when on screen ---- */
  let io = null;
  function watch() {
    if (!('IntersectionObserver' in window)) return;
    if (!io) io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('nx51c-paused', !e.isIntersecting)), { rootMargin: '60px' });
    document.querySelectorAll('.nx51c-anim:not([data-x51w])').forEach(el => { el.dataset.x51w = '1'; io.observe(el); });
  }

  let raf = 0;
  const run = () => { raf = 0; try { decorate(); watch(); } catch (e) {} };
  const sched = () => { if (!raf) raf = requestAnimationFrame(run); };
  new MutationObserver(sched).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  if (typeof pbDecorate === 'function') { const o = pbDecorate; window.pbDecorate = function () { const r = o.apply(this, arguments); sched(); return r; }; }
  window.addEventListener('load', sched);
})();
