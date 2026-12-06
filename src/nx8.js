
'use strict';
/* ================= Nexus 2.7: real full-screen viewer + YouTube-style player (globals nxv*) ================= */
(function () {
  const s = document.createElement('style');
  s.textContent = `
.nxv-ph{position:fixed;inset:0;z-index:125;background:#000;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;animation:nxcIn .18s ease}
.nxv-bg{position:absolute;inset:-40px;background-size:cover;background-position:center;filter:blur(30px) brightness(.45) saturate(1.3);transform:scale(1.15);transition:opacity .2s}
.nxv-track{position:absolute;inset:0;display:flex;will-change:transform}
.nxv-sl{flex:0 0 100%;width:100%;height:100%;display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative}
.nxv-sl img{max-width:100%;max-height:100%;object-fit:contain;transform-origin:0 0;will-change:transform;-webkit-user-drag:none;pointer-events:none;opacity:0;transition:opacity .2s}
.nxv-sl img.ok{opacity:1}
.nxv-spin{position:absolute;width:34px;height:34px;border-radius:50%;border:3px solid #fff3;border-top-color:#fff;animation:nxvspin .8s linear infinite}
@keyframes nxvspin{to{transform:rotate(360deg)}}
.nxv-top{position:absolute;top:0;left:0;right:0;z-index:3;display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 14px;background:linear-gradient(#000a,#0000);color:#fff;font-weight:800;transition:opacity .2s}
.nxv-top span{flex:1;text-align:center;opacity:.85;font-size:14px}
.nxv-save{position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 22px);left:50%;transform:translateX(-50%);z-index:3;display:flex;align-items:center;gap:6px;padding:10px 18px;border-radius:999px;border:1px solid #fff3;background:#14121eb3;backdrop-filter:blur(12px);color:#fff;font-weight:700;transition:opacity .2s}
.nxv-ph.hideui .nxv-top,.nxv-ph.hideui .nxv-save{opacity:0;pointer-events:none}
.nxv-box{position:relative;background:#000;overflow:hidden;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.nxv-box video{display:block;width:100%;max-height:70vh;object-fit:contain;background:#000}
.nxv-box.nxv-fs{position:fixed;inset:0;z-index:140;display:flex;align-items:center;justify-content:center}
.nxv-box.nxv-fs video{max-height:none;height:100%}
.nxv-box.nxv-rot{width:100vh;height:100vw;inset:auto;left:50%;top:50%;transform:translate(-50%,-50%) rotate(90deg)}
.nxv-ui{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;background:linear-gradient(#0000 55%,#000b);opacity:1;transition:opacity .25s}
.nxv-box.idle .nxv-ui{opacity:0}
.nxv-box.idle .nxv-ui *{pointer-events:none}
.nxv-big{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:64px;height:64px;border-radius:50%;border:0;background:#0008;color:#fff;font-size:26px;backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center}
.nxv-bar{display:flex;align-items:center;gap:10px;padding:0 12px;color:#fff;font:700 12px 'Space Grotesk',sans-serif}
.nxv-scrub{position:relative;flex:1;height:26px;display:flex;align-items:center;touch-action:none;cursor:pointer}
.nxv-scrub::before{content:'';position:absolute;left:0;right:0;height:4px;border-radius:4px;background:#ffffff40}
.nxv-scrub .buf,.nxv-scrub .fill{position:absolute;left:0;height:4px;border-radius:4px}
.nxv-scrub .buf{background:#ffffff66}.nxv-scrub .fill{background:linear-gradient(90deg,#8B5CF6,#EC4899)}
.nxv-scrub .knob{position:absolute;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:#fff;box-shadow:0 0 0 4px #ec489955}
.nxv-scrub .tip{position:absolute;bottom:24px;transform:translateX(-50%);background:#000c;padding:4px 8px;border-radius:8px;display:none;white-space:nowrap}
.nxv-scrub.drag .tip{display:block}
.nxv-btns{display:flex;align-items:center;gap:4px;padding:2px 8px 8px}
.nxv-btns button{border:0;background:none;color:#fff;font-weight:800;font-size:15px;min-width:38px;height:36px;border-radius:10px}
.nxv-btns button.on{background:#ffffff22}
.nxv-btns .g{flex:1}
.nxv-ind{position:absolute;top:42%;transform:translateY(-50%);background:#000a;color:#fff;font-weight:800;padding:10px 14px;border-radius:14px;opacity:0;transition:opacity .2s;pointer-events:none;z-index:2;font-size:14px}
.nxv-ind.show{opacity:1}
.nxv-ind.c{left:50%;transform:translate(-50%,-50%)}.nxv-ind.l{left:12%}.nxv-ind.r{right:12%}
.nxv-menu{position:absolute;right:10px;bottom:56px;background:#17131fee;border:1px solid #ffffff22;border-radius:14px;padding:6px;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;z-index:3}
.nxv-menu button{border:0;background:#ffffff10;color:#fff;border-radius:10px;padding:9px 6px;font-weight:800;font-size:13px}
.nxv-menu button.on{background:linear-gradient(135deg,#8B5CF6,#EC4899)}
`;
  document.head.appendChild(s);
})();
const nxvFmt = s => { s = Math.max(0, s || 0); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = Math.floor(s % 60); return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };

/* ---------- photos: blurred backdrop, pinch + double-tap zoom, pan, swipe between, swipe down to close ---------- */
function nxvPhotos(list, start, opts) {
  opts = opts || {}; list = (list || []).filter(Boolean); if (!list.length) return;
  document.querySelector('.nxv-ph')?.remove();
  let i = Math.max(0, Math.min(list.length - 1, start || 0));
  const el = document.createElement('div'); el.className = 'nxv-ph';
  el.innerHTML = `<div class="nxv-bg"></div><div class="nxv-track">${list.map(() => '<div class="nxv-sl"><i class="nxv-spin"></i><img alt="photo" draggable="false"></div>').join('')}</div>
    <div class="nxv-top"><button class="nxc-b" data-x aria-label="Close">✕</button><span class="nxv-n"></span><span style="width:42px"></span></div>
    ${opts.save === false ? '' : `<button class="nxv-save" data-dl="" aria-label="Save">${typeof DLI !== 'undefined' ? DLI : '⬇'} Save</button>`}`;
  app.appendChild(el);
  const track = el.querySelector('.nxv-track'), bg = el.querySelector('.nxv-bg'), slides = [...el.querySelectorAll('.nxv-sl')], save = el.querySelector('.nxv-save');
  const z = list.map(() => ({ s: 1, x: 0, y: 0 }));
  const load = k => { const im = slides[k] && slides[k].querySelector('img'); if (!im || im.src) return; im.onload = () => { im.classList.add('ok'); slides[k].querySelector('.nxv-spin')?.remove(); fit(k); }; im.onerror = () => { slides[k].querySelector('.nxv-spin')?.remove(); }; im.src = list[k]; };
  const W = () => el.clientWidth, H = () => el.clientHeight;
  // base (fit) size of image k on screen
  const base = k => { const im = slides[k].querySelector('img'); const nw = im.naturalWidth || 1, nh = im.naturalHeight || 1; const s = Math.min(W() / nw, H() / nh, nw < 200 ? 2 : 99); return { w: nw * s, h: nh * s }; };
  const apply = k => { const im = slides[k].querySelector('img'); if (!im.naturalWidth) return; const b = base(k), t = z[k]; im.style.maxWidth = 'none'; im.style.maxHeight = 'none'; im.style.width = b.w + 'px'; im.style.height = b.h + 'px'; im.style.position = 'absolute'; im.style.left = (W() - b.w) / 2 + 'px'; im.style.top = (H() - b.h) / 2 + 'px'; im.style.transform = `translate(${t.x}px,${t.y}px) scale(${t.s})`; };
  const clamp = k => { const b = base(k), t = z[k]; const mx = Math.max(0, (b.w * t.s - W()) / 2), my = Math.max(0, (b.h * t.s - H()) / 2); const cx = (b.w * (t.s - 1)) / 2, cy = (b.h * (t.s - 1)) / 2; t.x = Math.min(-cx + mx, Math.max(-cx - mx, t.x)); t.y = Math.min(-cy + my, Math.max(-cy - my, t.y)); };
  const fit = k => apply(k);
  const zoomAt = (k, ns, px, py) => { const t = z[k], b = base(k); const ox = (W() - b.w) / 2, oy = (H() - b.h) / 2; ns = Math.max(1, Math.min(5, ns)); const lx = (px - ox - t.x) / t.s, ly = (py - oy - t.y) / t.s; t.x = px - ox - lx * ns; t.y = py - oy - ly * ns; t.s = ns; if (ns === 1) { t.x = 0; t.y = 0; } clamp(k); apply(k); };
  const go = (k, anim = true) => {
    i = Math.max(0, Math.min(list.length - 1, k)); track.style.transition = anim ? 'transform .28s cubic-bezier(.2,.8,.2,1)' : 'none'; track.style.transform = `translateX(${-i * 100}%)`;
    el.querySelector('.nxv-n').textContent = list.length > 1 ? `${i + 1} / ${list.length}` : '';
    bg.style.backgroundImage = `url("${list[i].replace(/"/g, '%22')}")`; if (save) save.dataset.dl = list[i];
    load(i); load(i + 1); load(i - 1);
  };
  const close = () => { el.style.transition = 'opacity .18s'; el.style.opacity = 0; setTimeout(() => el.remove(), 180); };
  el.nxBack = close;
  el.querySelector('[data-x]').onclick = close;
  // gestures
  const P = new Map(); let g = null, lastTap = 0, tapT = null;
  el.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return; try { el.setPointerCapture(e.pointerId); } catch (x) {}
    P.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const t = z[i];
    if (P.size === 1) g = { mode: null, x0: e.clientX, y0: e.clientY, tx: t.x, ty: t.y, t0: Date.now() };
    else if (P.size === 2) { const [a, b] = [...P.values()]; g = { mode: 'pinch', d0: Math.hypot(a.x - b.x, a.y - b.y), s0: t.s, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; }
  });
  el.addEventListener('pointermove', e => {
    if (!P.has(e.pointerId) || !g) return; P.set(e.pointerId, { x: e.clientX, y: e.clientY }); const t = z[i];
    if (g.mode === 'pinch' && P.size >= 2) { const [a, b] = [...P.values()]; const ns = g.s0 * Math.hypot(a.x - b.x, a.y - b.y) / g.d0; zoomAt(i, ns, (a.x + b.x) / 2, (a.y + b.y) / 2); return; }
    const dx = e.clientX - g.x0, dy = e.clientY - g.y0;
    if (!g.mode) { if (Math.hypot(dx, dy) < 8) return; g.mode = t.s > 1.01 ? 'pan' : Math.abs(dy) > Math.abs(dx) && dy > 0 ? 'down' : 'swipe'; }
    if (g.mode === 'pan') { t.x = g.tx + dx; t.y = g.ty + dy; clamp(i); apply(i); }
    else if (g.mode === 'swipe') { track.style.transition = 'none'; const edge = (i === 0 && dx > 0) || (i === list.length - 1 && dx < 0) ? .35 : 1; track.style.transform = `translateX(calc(${-i * 100}% + ${dx * edge}px))`; }
    else if (g.mode === 'down') { const k = Math.max(0, dy); slides[i].style.transform = `translateY(${k}px) scale(${1 - Math.min(.25, k / 1600)})`; el.style.background = `rgba(0,0,0,${1 - Math.min(.8, k / 400)})`; bg.style.opacity = 1 - Math.min(1, k / 300); el.classList.add('hideui'); }
  });
  const up = e => {
    if (!P.has(e.pointerId)) return; P.delete(e.pointerId); if (!g) return;
    if (g.mode === 'pinch') { if (P.size === 0) g = null; else { const [a] = [...P.values()]; g = { mode: 'pan', x0: a.x, y0: a.y, tx: z[i].x, ty: z[i].y }; } return; }
    if (P.size) return;
    const dx = e.clientX - g.x0, dy = e.clientY - g.y0, dt = Date.now() - g.t0;
    if (g.mode === 'swipe') { const v = dx / Math.max(1, dt); go(i + ((dx < -60 || v < -.5) ? 1 : (dx > 60 || v > .5) ? -1 : 0)); }
    else if (g.mode === 'down') { if (dy > 120 || dy / Math.max(1, dt) > .7) close(); else { slides[i].style.transition = 'transform .2s'; slides[i].style.transform = ''; el.style.background = ''; bg.style.opacity = 1; el.classList.remove('hideui'); setTimeout(() => slides[i].style.transition = '', 220); } }
    else if (!g.mode) { // tap / double-tap
      const now = Date.now();
      if (now - lastTap < 280) { clearTimeout(tapT); lastTap = 0; const t = z[i]; zoomAt(i, t.s > 1.01 ? 1 : 2.6, e.clientX, e.clientY); }
      else { lastTap = now; tapT = setTimeout(() => el.classList.toggle('hideui'), 290); }
    }
    g = null;
  };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  window.addEventListener('resize', () => { if (document.body.contains(el)) { z.forEach((t, k) => { t.s = 1; t.x = 0; t.y = 0; apply(k); }); go(i, false); } });
  go(i, false);
}
// chat photos: open the new viewer with every photo of this chat (swipe between them)
window.viewImage = function (src) {
  let imgs = [...document.querySelectorAll('#msgs img.img')].map(x => x.src); let k = imgs.indexOf(src);
  if (k < 0) { imgs = [src]; k = 0; } nxvPhotos(imgs, k);
};
// profile/feed post viewer: tap a photo -> zoomable viewer
(function () {
  if (typeof ppViewer !== 'function') return; const orig = ppViewer;
  window.ppViewer = function (list, start) {
    const r = orig.apply(this, arguments);
    const el = document.querySelector('.ppv'); if (!el) return r;
    const photos = list.filter(p => p.kind === 'photo').map(p => p.media);
    el.querySelectorAll('.ppv-slide img').forEach(im => { im.style.cursor = 'zoom-in'; im.addEventListener('click', e => { e.stopPropagation(); nxvPhotos(photos, photos.indexOf(im.getAttribute('src'))); }); });
    el.querySelectorAll('.ppv-slide video').forEach(v => nxvEnhance(v, { compact: true }));
    return r;
  };
})();

/* ---------- video player: double-tap ±10 s, speed, scrub with time, loop, mute, PiP, fullscreen + landscape, brightness/volume swipe ---------- */
function nxvEnhance(v, opts) {
  if (!v || v.nxv) return; v.nxv = 1; opts = opts || {};
  v.controls = false; v.removeAttribute('controls'); v.playsInline = true;
  const box = document.createElement('div'); box.className = 'nxv-box idle'; v.parentNode.insertBefore(box, v); box.appendChild(v);
  if (opts.compact) { box.style.width = '100%'; box.style.height = '100%'; box.style.background = 'transparent'; v.style.maxHeight = '100%'; v.style.height = '100%'; }
  const pip = !!(document.pictureInPictureEnabled && v.requestPictureInPicture);
  box.insertAdjacentHTML('beforeend', `<div class="nxv-ind"></div><div class="nxv-ui"><button class="nxv-big" aria-label="Play">▶</button>
    <div class="nxv-bar"><span class="nxv-t">0:00</span><div class="nxv-scrub"><div class="buf"></div><div class="fill"></div><div class="knob"></div><div class="tip">0:00</div></div><span class="nxv-d">0:00</span></div>
    <div class="nxv-btns"><button data-a="play" aria-label="Play/pause">▶</button><button data-a="mute" aria-label="Mute">🔊</button><span class="g"></span><button data-a="speed" aria-label="Speed">1x</button><button data-a="loop" aria-label="Loop">🔁</button>${pip ? '<button data-a="pip" aria-label="Picture in picture">⧉</button>' : ''}<button data-a="fs" aria-label="Full screen">⛶</button></div></div>`);
  const $b = s => box.querySelector(s); const ind = $b('.nxv-ind'), scrub = $b('.nxv-scrub'), big = $b('.nxv-big');
  let hideT, indT, bright = 1;
  const show = () => { box.classList.remove('idle'); clearTimeout(hideT); hideT = setTimeout(() => { if (!v.paused) box.classList.add('idle'); }, 3000); };
  const flash = (txt, side) => { ind.textContent = txt; ind.className = 'nxv-ind show ' + (side || 'c'); clearTimeout(indT); indT = setTimeout(() => ind.classList.remove('show'), 700); };
  const paint = () => {
    const d = v.duration || 0, t = v.currentTime || 0, p = d ? t / d * 100 : 0;
    $b('.fill').style.width = p + '%'; $b('.knob').style.left = p + '%'; $b('.nxv-t').textContent = nxvFmt(t); $b('.nxv-d').textContent = isFinite(d) ? nxvFmt(d) : '–:–';
    try { const bf = v.buffered.length ? v.buffered.end(v.buffered.length - 1) : 0; $b('.buf').style.width = (d ? bf / d * 100 : 0) + '%'; } catch (e) {}
    const pl = v.paused ? '▶' : '⏸'; $b('[data-a=play]').textContent = pl; big.textContent = pl; big.style.display = v.paused ? 'flex' : 'none';
    $b('[data-a=mute]').textContent = v.muted || v.volume === 0 ? '🔇' : '🔊'; $b('[data-a=loop]').classList.toggle('on', v.loop);
  };
  ['timeupdate', 'play', 'pause', 'progress', 'loadedmetadata', 'volumechange', 'durationchange'].forEach(ev => v.addEventListener(ev, paint));
  v.addEventListener('pause', show); v.addEventListener('play', show);
  const toggle = () => { if (v.paused) v.play().catch(() => {}); else v.pause(); };
  const seek = d => { v.currentTime = Math.max(0, Math.min((v.duration || 0) - .1, v.currentTime + d)); };
  big.onclick = e => { e.stopPropagation(); toggle(); };
  $b('[data-a=play]').onclick = e => { e.stopPropagation(); toggle(); show(); };
  $b('[data-a=mute]').onclick = e => { e.stopPropagation(); v.muted = !v.muted; if (!v.muted && v.volume === 0) v.volume = 1; show(); };
  $b('[data-a=loop]').onclick = e => { e.stopPropagation(); v.loop = !v.loop; flash(v.loop ? '🔁 Loop on' : 'Loop off'); paint(); show(); };
  $b('[data-a=speed]').onclick = e => {
    e.stopPropagation(); const old = $b('.nxv-menu'); if (old) { old.remove(); return; }
    const m = document.createElement('div'); m.className = 'nxv-menu'; m.innerHTML = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map(r => `<button data-r="${r}" class="${v.playbackRate === r ? 'on' : ''}">${r}x</button>`).join('');
    m.onclick = ev => { ev.stopPropagation(); const b = ev.target.closest('[data-r]'); if (!b) return; v.playbackRate = +b.dataset.r; $b('[data-a=speed]').textContent = (+b.dataset.r) + 'x'; flash('⚡ ' + b.dataset.r + 'x'); m.remove(); };
    $b('.nxv-ui').appendChild(m); show();
  };
  const pb = $b('[data-a=pip]'); if (pb) pb.onclick = async e => { e.stopPropagation(); try { if (document.pictureInPictureElement) await document.exitPictureInPicture(); else await v.requestPictureInPicture(); } catch (x) { toast('Picture-in-picture not available'); } };
  // fullscreen: real fullscreen + landscape lock when possible; inside the app (WebView) a CSS fullscreen that turns landscape videos sideways
  const fsOn = () => box.classList.contains('nxv-fs') || document.fullscreenElement === box;
  const exitFs = async () => { box.classList.remove('nxv-fs', 'nxv-rot'); try { if (document.fullscreenElement) await document.exitFullscreen(); } catch (e) {} try { screen.orientation.unlock(); } catch (e) {} };
  $b('[data-a=fs]').onclick = async e => {
    e.stopPropagation(); if (fsOn()) return exitFs();
    const land = v.videoWidth > v.videoHeight; let real = false;
    if (!window.NexusAndroid && box.requestFullscreen) { try { await box.requestFullscreen(); real = true; if (land) await screen.orientation.lock('landscape').catch(() => {}); } catch (x) { real = false; } }
    box.classList.add('nxv-fs'); if (!real && land && window.innerHeight > window.innerWidth) box.classList.add('nxv-rot');
    show();
  };
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && box.classList.contains('nxv-fs') && !box.classList.contains('nxv-rot')) box.classList.remove('nxv-fs'); });
  box.nxBack = () => { if (fsOn()) { exitFs(); return true; } return false; };
  // scrub
  let sd = false; const st = e => { const r = scrub.getBoundingClientRect(); const rot = box.classList.contains('nxv-rot'); const f = rot ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width; const t = Math.max(0, Math.min(1, f)) * (v.duration || 0); $b('.tip').textContent = nxvFmt(t); $b('.tip').style.left = Math.max(0, Math.min(1, f)) * 100 + '%'; return t; };
  scrub.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); sd = true; try { scrub.setPointerCapture(e.pointerId); } catch (x) {} scrub.classList.add('drag'); v.currentTime = st(e); show(); });
  scrub.addEventListener('pointermove', e => { if (sd) { v.currentTime = st(e); show(); } });
  const se = () => { sd = false; scrub.classList.remove('drag'); }; scrub.addEventListener('pointerup', se); scrub.addEventListener('pointercancel', se);
  // gestures on the picture: tap = controls, double-tap left/right = -10/+10 s, double-tap middle = play/pause, vertical swipe left = brightness, right = volume
  let g = null, lastTap = 0, tapT = null;
  box.addEventListener('pointerdown', e => { if (e.target.closest('.nxv-btns,.nxv-scrub,.nxv-big,.nxv-menu')) return; g = { x: e.clientX, y: e.clientY, mode: null, b0: bright, v0: v.volume, id: e.pointerId }; });
  box.addEventListener('pointermove', e => {
    if (!g || e.pointerId !== g.id) return; const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.mode) { if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx) * 1.5 && fsOn()) { g.mode = 'v'; try { box.setPointerCapture(e.pointerId); } catch (x) {} } else if (Math.hypot(dx, dy) > 14) g.mode = 'x'; }
    if (g.mode === 'v') { const r = box.getBoundingClientRect(); const left = (e.clientX - r.left) < r.width / 2; const k = -dy / (r.height * .7);
      if (left) { bright = Math.max(.3, Math.min(1.6, g.b0 + k)); v.style.filter = `brightness(${bright})`; flash('☀️ ' + Math.round(bright * 100) + '%', 'l'); }
      else { v.volume = Math.max(0, Math.min(1, g.v0 + k)); v.muted = v.volume === 0; flash((v.volume ? '🔊 ' : '🔇 ') + Math.round(v.volume * 100) + '%', 'r'); } }
  });
  box.addEventListener('pointerup', e => {
    if (!g || e.pointerId !== g.id) return; const m = g.mode; g = null; if (m) return;
    const r = box.getBoundingClientRect(); const rot = box.classList.contains('nxv-rot'); const f = rot ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width; const now = Date.now();
    if (now - lastTap < 300) { clearTimeout(tapT); lastTap = 0; if (f < .35) { seek(-10); flash('⏪ 10s', 'l'); } else if (f > .65) { seek(10); flash('10s ⏩', 'r'); } else toggle(); }
    else { lastTap = now; tapT = setTimeout(() => { if (box.classList.contains('idle')) show(); else if (!v.paused) box.classList.add('idle'); }, 300); }
  });
  box.addEventListener('pointercancel', () => { g = null; });
  if (opts.compact) box.addEventListener('click', e => e.stopPropagation(), true);
  paint(); show();
}
// Open Media videos (and any other big player) get the new controls automatically
new MutationObserver(() => { document.querySelectorAll('video.player:not([data-nxv])').forEach(v => { v.dataset.nxv = 1; nxvEnhance(v); }); }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
(function () { const prev = window.nexusBack; window.nexusBack = function () { const fs = document.querySelector('.nxv-box.nxv-fs'); if (fs && fs.nxBack && fs.nxBack()) return true; const ph = document.querySelector('.nxv-ph'); if (ph && ph.nxBack) { ph.nxBack(); return true; } return prev ? prev.apply(this, arguments) : false; }; })();

function nxvPlayerOpen(src, opts) {
  opts = opts || {};
  const el = document.createElement('div'); el.className = 'nxv-ph nxv-pl'; el.style.display = 'flex'; el.style.alignItems = 'center'; el.style.justifyContent = 'center';
  el.innerHTML = `<div class="nxv-wrapv" style="width:100%"><video class="player" data-nxv="1" src="${esc(src)}" playsinline autoplay preload="auto"></video></div>
    <div class="nxv-top"><button class="nxc-b" data-x aria-label="Close">✕</button><span></span>${opts.save === false ? '<span style="width:42px"></span>' : `<button class="nxc-b" data-dl="${esc(src)}" aria-label="Save">⬇</button>`}</div>`;
  app.appendChild(el); const v = el.querySelector('video'); nxvEnhance(v); v.style.maxHeight = '100vh';
  const close = () => { v.pause(); el.remove(); }; el.nxBack = () => { const b = el.querySelector('.nxv-box'); if (b && b.nxBack && b.nxBack()) return; close(); };
  el.querySelector('[data-x]').onclick = close;
  // swipe down on the top area to close
  let y0 = null; el.querySelector('.nxv-top').addEventListener('pointerdown', e => { y0 = e.clientY; }); el.addEventListener('pointerup', e => { if (y0 !== null && e.clientY - y0 > 100) close(); y0 = null; });
  v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
}
