
'use strict';
/* ================= Nexus 2.7: built-in camera + filters + photo editor + instant (globals: nxc*, nxe*, nxf*) ================= */
(function nxcStyle() {
  const s = document.createElement('style');
  s.textContent = `
.nxc,.nxe{position:fixed;inset:0;z-index:120;background:#000;color:#fff;display:flex;flex-direction:column;user-select:none;-webkit-user-select:none;touch-action:none;animation:nxcIn .18s ease;font-family:inherit}
@keyframes nxcIn{from{opacity:0;transform:scale(.985)}to{opacity:1;transform:none}}
.nxc-stage{position:relative;flex:none;width:100%;overflow:hidden;background:#000;border-radius:0 0 22px 22px}
.nxc-stage video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.nxc-stage video.mir{transform:scaleX(-1)}
.nxc-tint,.nxe-tint{position:absolute;inset:0;pointer-events:none;mix-blend-mode:soft-light}
.nxc-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .12s}
.nxc-top{position:absolute;top:0;left:0;right:0;display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 10px;background:linear-gradient(#0009,#0000);z-index:3}
.nxc-b{width:42px;height:42px;border-radius:50%;border:0;background:#ffffff26;color:#fff;font-size:19px;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);flex:none}
.nxc-b.on{background:linear-gradient(135deg,#FACC15,#F97316);color:#111}
.nxc-vo{border:0;border-radius:999px;padding:9px 14px;font-weight:800;font-size:13px;color:#fff;background:#ffffff26;backdrop-filter:blur(10px)}
.nxc-vo.lim{background:linear-gradient(135deg,#8B5CF6,#EC4899)}
.nxc-fname{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);font:800 26px 'Space Grotesk',sans-serif;text-shadow:0 2px 16px #000a;opacity:0;transition:opacity .25s;pointer-events:none;z-index:2}
.nxc-fname.show{opacity:1}
.nxc-rec{position:absolute;top:calc(env(safe-area-inset-top,0px) + 66px);left:50%;transform:translateX(-50%);background:#ef4444;color:#fff;font-weight:800;font-size:13px;padding:5px 12px;border-radius:999px;display:none;z-index:3}
.nxc.recording .nxc-rec{display:block}
.nxc-tag{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);background:#000a;padding:6px 12px;border-radius:999px;font-size:12px;font-weight:800;z-index:2;white-space:nowrap}
.nxc-bot{flex:1;display:flex;flex-direction:column;justify-content:center;gap:12px;padding:10px 0 calc(env(safe-area-inset-bottom,0px) + 12px);min-height:150px}
.nxc-filters,.nxe-filters{display:flex;gap:8px;overflow-x:auto;padding:0 14px;scrollbar-width:none;flex:none}
.nxc-filters::-webkit-scrollbar,.nxe-filters::-webkit-scrollbar{display:none}
.nxc-filters button{flex:none;border:1px solid #ffffff2a;background:#ffffff14;color:#fff;border-radius:999px;padding:7px 13px;font-weight:700;font-size:13px}
.nxc-filters button.on{background:linear-gradient(135deg,#8B5CF6,#EC4899);border-color:transparent}
.nxc-row{display:flex;align-items:center;justify-content:space-around;padding:0 18px}
.nxc-gal{width:48px;height:48px;border-radius:14px;border:2px solid #fff;background:#ffffff1a;color:#fff;font-size:20px;display:flex;align-items:center;justify-content:center}
.nxc-shut{width:80px;height:80px;border-radius:50%;border:0;padding:5px;background:conic-gradient(#EC4899 var(--p,0%),#ffffffaa var(--p,0%));display:flex;align-items:center;justify-content:center;touch-action:none}
.nxc-shut i{display:block;width:100%;height:100%;border-radius:50%;background:#fff;border:4px solid #000;transition:transform .15s,background .15s}
.nxc.snap .nxc-shut{background:conic-gradient(#FACC15,#EC4899,#8B5CF6,#FACC15)}
.nxc.recording .nxc-shut i{transform:scale(.62);background:#ef4444;border-radius:30%}
.nxc-hint{text-align:center;font-size:12px;opacity:.7}
.nxc-err{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center;background:radial-gradient(circle at 50% 30%,#2a1f55,#09080f 70%);z-index:4}
.nxc-err.show{display:flex}
.nxc-err b{font-size:20px}.nxc-err p{opacity:.8;font-size:14px;margin:0;max-width:300px}
.nxc-pill{border:0;border-radius:14px;padding:12px 18px;font-weight:800;color:#fff;background:linear-gradient(135deg,#8B5CF6,#EC4899);min-width:220px;font-size:15px}
.nxc-pill.sec{background:#ffffff1f}
.nxe-top{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 8px;flex:none}
.nxe-top b{flex:1;text-align:center;font-size:16px}
.nxe-done{border:0;border-radius:999px;padding:9px 18px;font-weight:800;color:#fff;background:linear-gradient(135deg,#8B5CF6,#EC4899)}
.nxe-stage{flex:1;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;min-height:0}
.nxe-wrap{position:relative;flex:none}
.nxe-wrap canvas{display:block;width:100%;height:100%;border-radius:6px}
.nxe-crop{position:absolute;border:2px solid #fff;box-shadow:0 0 0 9999px #000a;touch-action:none;background-image:linear-gradient(#fff5,#fff5),linear-gradient(#fff5,#fff5),linear-gradient(90deg,#fff5,#fff5),linear-gradient(90deg,#fff5,#fff5);background-size:100% 1px,100% 1px,1px 100%,1px 100%;background-position:0 33.3%,0 66.6%,33.3% 0,66.6% 0;background-repeat:no-repeat}
.nxe-h{position:absolute;width:26px;height:26px;border:4px solid #fff;touch-action:none}
.nxe-h[data-h=tl]{left:-5px;top:-5px;border-right:0;border-bottom:0}.nxe-h[data-h=tr]{right:-5px;top:-5px;border-left:0;border-bottom:0}
.nxe-h[data-h=bl]{left:-5px;bottom:-5px;border-right:0;border-top:0}.nxe-h[data-h=br]{right:-5px;bottom:-5px;border-left:0;border-top:0}
.nxe-stk{position:absolute;inset:0;overflow:hidden}
.nxe-st{position:absolute;transform:translate(-50%,-50%);white-space:pre;font-weight:800;line-height:1.1;touch-action:none;cursor:grab;text-align:center;font-family:'Plus Jakarta Sans',sans-serif}
.nxe-st.txt{text-shadow:0 2px 8px #000b}
.nxe-st.pill{padding:.18em .45em;border-radius:.35em;text-shadow:none}
.nxe-st.act{outline:2px dashed #fff8;outline-offset:4px}
.nxe-trash{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);width:54px;height:54px;border-radius:50%;background:#000a;border:2px solid #fff6;display:none;align-items:center;justify-content:center;font-size:24px;z-index:3}
.nxe-trash.show{display:flex}.nxe-trash.hot{background:#ef4444;transform:translateX(-50%) scale(1.15)}
.nxe-panel{flex:none;min-height:96px;padding:8px 0;display:flex;flex-direction:column;justify-content:center;gap:10px}
.nxe-tabs{flex:none;display:flex;justify-content:space-around;padding:4px 6px calc(env(safe-area-inset-bottom,0px) + 10px);border-top:1px solid #ffffff14}
.nxe-tabs button{border:0;background:none;color:#fff9;font-weight:700;font-size:12px;display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 8px;border-radius:12px}
.nxe-tabs button span{font-size:20px}
.nxe-tabs button.on{color:#fff;background:#ffffff14}
.nxe-chips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:0 12px}
.nxe-chips button{border:1px solid #ffffff2a;background:#ffffff12;color:#fff;border-radius:999px;padding:8px 13px;font-weight:700;font-size:13px}
.nxe-chips button.on{background:linear-gradient(135deg,#8B5CF6,#EC4899);border-color:transparent}
.nxe-filters button{flex:none;border:0;background:none;color:#fff;font-weight:700;font-size:11px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:0}
.nxe-filters .ft{position:relative;width:58px;height:58px;border-radius:12px;overflow:hidden;border:2px solid transparent}
.nxe-filters .ft img{width:100%;height:100%;object-fit:cover}
.nxe-filters button.on .ft{border-color:#EC4899}
.nxe-sl{display:flex;align-items:center;gap:10px;padding:0 18px;font-size:13px;font-weight:700}
.nxe-sl span{width:84px}.nxe-sl input{flex:1;accent-color:#EC4899}.nxe-sl em{width:36px;text-align:right;font-style:normal;opacity:.7}
.nxe-emo{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;padding:0 10px;max-height:120px;overflow:auto}
.nxe-emo button{border:0;background:none;font-size:26px;padding:4px}
.nxe-tin{position:absolute;inset:0;z-index:5;background:#000c;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px}
.nxe-tin input{width:100%;max-width:340px;background:none;border:0;border-bottom:2px solid #fff6;color:#fff;font:800 28px 'Plus Jakarta Sans',sans-serif;text-align:center;outline:none;padding:8px}
.nxe-cols{display:flex;gap:8px}.nxe-cols button{width:30px;height:30px;border-radius:50%;border:2px solid #fff5}
.nxe-cols button.on{border-color:#fff;transform:scale(1.15)}
.nxe-note{font-size:12px;opacity:.65;text-align:center;padding:0 16px}
.cbtn.nxc-inst{background:linear-gradient(135deg,#FACC15,#EC4899 55%,#8B5CF6);color:#fff;border-radius:50%}
`;
  document.head.appendChild(s);
})();

/* ---------- 15 filters (camera + editor) ---------- */
const NXF = [
  { id: 'normal', n: 'Normal', f: '' },
  { id: 'warm', n: 'Warm', f: 'sepia(.22) saturate(1.3) brightness(1.04)', t: 'rgba(255,150,40,.35)' },
  { id: 'cool', n: 'Cool', f: 'saturate(1.08) contrast(1.05) brightness(1.03)', t: 'rgba(40,130,255,.4)' },
  { id: 'bw', n: 'B&W', f: 'grayscale(1) contrast(1.15)' },
  { id: 'vintage', n: 'Vintage', f: 'sepia(.5) contrast(.9) brightness(1.06) saturate(.85)', t: 'rgba(255,200,120,.3)' },
  { id: 'vivid', n: 'Vivid', f: 'saturate(1.65) contrast(1.12)' },
  { id: 'glow', n: 'Glow', f: 'brightness(1.12) saturate(1.25) contrast(.94)', t: 'rgba(255,230,255,.45)' },
  { id: 'fade', n: 'Fade', f: 'contrast(.8) brightness(1.1) saturate(.75)' },
  { id: 'noir', n: 'Noir', f: 'grayscale(1) contrast(1.55) brightness(.9)' },
  { id: 'dream', n: 'Dream', f: 'saturate(1.3) hue-rotate(-18deg) brightness(1.07) contrast(.92)', t: 'rgba(255,90,200,.35)' },
  { id: 'sunset', n: 'Sunset', f: 'saturate(1.35) contrast(1.05) brightness(1.03)', t: 'rgba(255,90,60,.4)' },
  { id: 'cyber', n: 'Cyber', f: 'saturate(1.5) hue-rotate(25deg) contrast(1.15)', t: 'rgba(140,60,255,.4)' },
  { id: 'ocean', n: 'Ocean', f: 'saturate(.9) hue-rotate(-12deg) brightness(1.04)', t: 'rgba(0,180,220,.4)' },
  { id: 'retro', n: 'Retro 90s', f: 'sepia(.3) saturate(1.4) contrast(1.1) hue-rotate(-8deg)', t: 'rgba(255,220,0,.25)' },
  { id: 'pop', n: 'Pop', f: 'saturate(1.35) contrast(1.22) brightness(1.06)' },
];
const nxfById = id => NXF.find(x => x.id === id) || NXF[0];
const NXF_CTX = (() => { try { const c = document.createElement('canvas'); c.width = c.height = 2; const g = c.getContext('2d'); if (!('filter' in g)) return false; g.filter = 'grayscale(1)'; g.fillStyle = '#f00'; g.fillRect(0, 0, 2, 2); const d = g.getImageData(0, 0, 1, 1).data; return d[0] === d[1]; } catch (e) { return false; } })();
function nxfCss(id, adj) {
  let f = nxfById(id).f;
  if (adj) { if (adj.b !== 100) f += ` brightness(${adj.b / 100})`; if (adj.c !== 100) f += ` contrast(${adj.c / 100})`; if (adj.s !== 100) f += ` saturate(${adj.s / 100})`; }
  return f.trim();
}
// colour-matrix fallback for browsers without ctx.filter (older iPhone Safari)
function nxfMatrix(css) {
  let M = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
  const mul = A => { const R = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { let v = c === 3 ? A[r * 4 + 3] : 0; for (let k = 0; k < 3; k++) v += A[r * 4 + k] * M[k * 4 + c]; R.push(v); } M = R; };
  const re = /([a-z-]+)\(([-\d.]+)(deg)?\)/g; let m;
  while ((m = re.exec(css))) {
    const fn = m[1], a = parseFloat(m[2]);
    if (fn === 'brightness') mul([a, 0, 0, 0, 0, a, 0, 0, 0, 0, a, 0]);
    else if (fn === 'contrast') { const o = (0.5 - 0.5 * a) * 255; mul([a, 0, 0, o, 0, a, 0, o, 0, 0, a, o]); }
    else if (fn === 'saturate' || fn === 'grayscale') { const s = fn === 'saturate' ? a : 1 - a; mul([.213 + .787 * s, .715 - .715 * s, .072 - .072 * s, 0, .213 - .213 * s, .715 + .285 * s, .072 - .072 * s, 0, .213 - .213 * s, .715 - .715 * s, .072 + .928 * s, 0]); }
    else if (fn === 'sepia') { const s = 1 - a; mul([.393 + .607 * s, .769 - .769 * s, .189 - .189 * s, 0, .349 - .349 * s, .686 + .314 * s, .168 - .168 * s, 0, .272 - .272 * s, .534 - .534 * s, .131 + .869 * s, 0]); }
    else if (fn === 'hue-rotate') { const r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); mul([.213 + c * .787 - s * .213, .715 - c * .715 - s * .715, .072 - c * .072 + s * .928, 0, .213 - c * .213 + s * .143, .715 + c * .285 + s * .140, .072 - c * .072 - s * .283, 0, .213 - c * .213 - s * .787, .715 - c * .715 + s * .715, .072 + c * .928 + s * .072, 0]); }
  }
  return M;
}
function nxfApplyPixels(g, w, h, css) {
  if (!css) return; const M = nxfMatrix(css); const im = g.getImageData(0, 0, w, h), d = im.data;
  for (let i = 0; i < d.length; i += 4) { const r = d[i], gg = d[i + 1], b = d[i + 2]; d[i] = M[0] * r + M[1] * gg + M[2] * b + M[3]; d[i + 1] = M[4] * r + M[5] * gg + M[6] * b + M[7]; d[i + 2] = M[8] * r + M[9] * gg + M[10] * b + M[11]; }
  g.putImageData(im, 0, 0);
}
function nxfFinish(g, w, h, id, adj) {
  if (!NXF_CTX) nxfApplyPixels(g, w, h, nxfCss(id, adj));
  const t = nxfById(id).t; if (t) { g.save(); g.filter = 'none'; g.globalCompositeOperation = 'soft-light'; g.fillStyle = t; g.fillRect(0, 0, w, h); g.restore(); }
}
function nxfPreview(el, tintEl, id, adj) { el.style.filter = nxfCss(id, adj) || 'none'; if (tintEl) tintEl.style.background = nxfById(id).t || 'transparent'; }
/* webm from MediaRecorder has no duration -> write the real duration into Segment Info */
async function nxfFixWebm(blob, ms) {
  try {
    const buf = new Uint8Array(await blob.arrayBuffer());
    const vlen = b => { let l = 1, m = 0x80; while (l <= 8 && !(b & m)) { l++; m >>= 1; } return l; };
    const readSize = p => { const l = vlen(buf[p]); let v = buf[p] & (0xff >> l); for (let i = 1; i < l; i++) v = v * 256 + buf[p + i]; return { l, v }; };
    let p = -1; for (let i = 0; i < Math.min(buf.length - 4, 8192); i++) if (buf[i] === 0x15 && buf[i + 1] === 0x49 && buf[i + 2] === 0xA9 && buf[i + 3] === 0x66) { p = i; break; }
    if (p < 0) return blob;
    const sz = readSize(p + 4); const cs = p + 4 + sz.l, ce = cs + sz.v;
    for (let i = cs; i < ce - 1; i++) if (buf[i] === 0x44 && buf[i + 1] === 0x89 && buf[i + 2] === 0x88) { new DataView(buf.buffer, i + 3, 8).setFloat64(0, ms); return new Blob([buf], { type: blob.type }); }
    const dur = new Uint8Array(11); dur[0] = 0x44; dur[1] = 0x89; dur[2] = 0x88; new DataView(dur.buffer).setFloat64(3, ms);
    const nsz = sz.v + 11; const szb = new Uint8Array(8); szb[0] = 0x01; let x = nsz; for (let i = 7; i >= 1; i--) { szb[i] = x & 0xff; x = Math.floor(x / 256); }
    return new Blob([buf.subarray(0, p + 4), szb, buf.subarray(cs, ce), dur, buf.subarray(ce)], { type: blob.type });
  } catch (e) { return blob; }
}
function nxfRecMime() {
  if (typeof MediaRecorder === 'undefined') return '';
  for (const m of ['video/webm;codecs=vp8,opus', 'video/webm;codecs=vp9,opus', 'video/webm', 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4']) { try { if (MediaRecorder.isTypeSupported(m)) return m; } catch (e) {} }
  return '';
}
async function nxfRecordedFile(chunks, mime, ms, name) {
  const type = /mp4/.test(mime) ? 'video/mp4' : 'video/webm';
  let blob = new Blob(chunks, { type }); if (type === 'video/webm') blob = await nxfFixWebm(blob, ms);
  const f = new File([blob], name + (type === 'video/mp4' ? '.mp4' : '.webm'), { type }); f.nxDur = ms / 1000; return f;
}
(function () { // videoInfo(): use the measured duration when the browser can't read it
  if (typeof videoInfo !== 'function') return; const orig = videoInfo;
  window.videoInfo = async function (file) { const r = await orig(file); if (file && file.nxDur && (!r.duration || !isFinite(r.duration))) r.duration = file.nxDur; return r; };
})();

/* ---------- every photo/video picker in the app -> camera first (gallery one tap away) -> photo editor ---------- */
const nxcOrigClick = HTMLInputElement.prototype.click;
function nxcKinds(input) {
  const a = (input.accept || '').toLowerCase();
  if (input.type !== 'file' || input.nxcPass) return null;
  const img = /image/.test(a), vid = /video/.test(a); if (!img && !vid) return null; return { img, vid };
}
HTMLInputElement.prototype.click = function () {
  const k = this.type === 'file' ? nxcKinds(this) : null;
  if (k && !document.querySelector('.nxc,.nxe')) { nxcFlow(this, k); return; }
  return nxcOrigClick.call(this);
};
document.addEventListener('click', e => {
  const t = e.target; if (!(t instanceof HTMLInputElement) || t.type !== 'file') return;
  const k = nxcKinds(t); if (!k || document.querySelector('.nxc,.nxe')) return;
  e.preventDefault(); e.stopPropagation(); nxcFlow(t, k);
}, true);
function nxcGallery(accept) {
  return new Promise(res => { const i = document.createElement('input'); i.type = 'file'; i.accept = accept || 'image/*'; i.nxcPass = true; let done = false; const fin = v => { if (!done) { done = true; res(v); } }; i.onchange = () => fin(i.files[0] || null); i.addEventListener('cancel', () => fin(null)); nxcOrigClick.call(i); });
}
function nxcDeliver(input, file) {
  try { const dt = new DataTransfer(); dt.items.add(file); input.files = dt.files; } catch (e) { toast('Could not attach the file on this phone'); return; }
  input.dispatchEvent(new Event('change', { bubbles: true }));
}
async function nxcPick(k, accept) {
  accept = accept || [k.img ? 'image/*' : '', k.vid ? 'video/mp4,video/webm,video/quicktime,video/*' : ''].filter(Boolean).join(',');
  for (;;) {
    const r = await nxcCamera({ photo: k.img, video: k.vid }); if (!r) return null;
    let f = r.file; if (r.gallery) { f = await nxcGallery(accept); if (!f) continue; }
    const out = await nxeEdit(f); if (out) return out;
  }
}
async function nxcFlow(input, k) { const f = await nxcPick(k, input.accept); if (f) nxcDeliver(input, f); }

/* ---------- camera screen ---------- */
// o: {photo, video, instant:'Name', views:0}  -> resolves {file, views} | {gallery:true} | null
function nxcCamera(o) {
  return new Promise(resolve => {
    const canPhoto = o.photo !== false, canVideo = !!o.video && !!nxfRecMime() && typeof HTMLCanvasElement.prototype.captureStream === 'function';
    const el = document.createElement('div'); el.className = 'nxc' + (o.snap ? ' snap' : '') + (o.plain ? ' plain' : '');
    let views = o.views || 0;
    const voTxt = () => views === 1 ? '① 1 time' : views === 2 ? '② 2 times' : '∞ Unlimited';
    el.innerHTML = `<div class="nxc-stage"><video class="nxc-v" playsinline muted autoplay></video><div class="nxc-tint"></div><div class="nxc-flash"></div>
        <div class="nxc-top"><button class="nxc-b" data-c="x" aria-label="Close">✕</button><span style="flex:1"></span>${o.instant && !o.noVo && !o.snap ? `<button class="nxc-vo" data-c="vo">${voTxt()}</button>` : ''}<button class="nxc-b" data-c="flash" aria-label="Flash">⚡</button></div>
        <div class="nxc-fname"></div><div class="nxc-rec">● REC 0:00</div>${o.instant ? `<div class="nxc-tag">${o.plain ? '📸 Instant' : o.snap ? '⚡ ' + NXC_SNAP_LABEL : '📷 → ' + esc(o.instant) + ' · 🔒 can’t be saved'}</div>` : ''}
        <div class="nxc-err"><span style="font-size:44px">📷</span><b>Camera is off</b><p class="nxc-em">Nexus needs your camera to take photos and videos.</p>
          <button class="nxc-pill" data-c="perm">Enable camera</button>${o.snap ? '' : '<button class="nxc-pill sec" data-c="gal2">🖼️ Choose from gallery</button>'}<button class="nxc-pill sec" data-c="x2">Close</button></div></div>
      <div class="nxc-bot">${o.plain ? '' : `<div class="nxc-filters">${NXF.map(f => `<button data-f="${f.id}" class="${f.id === 'normal' ? 'on' : ''}">${f.n}</button>`).join('')}</div>`}
        <div class="nxc-row">${o.snap ? '<span style="width:48px"></span>' : '<button class="nxc-gal" data-c="gal" aria-label="Gallery">🖼️</button>'}<button class="nxc-shut" data-c="shut" aria-label="${canVideo ? 'Tap for photo, hold for video' : 'Take photo'}"><i></i></button><button class="nxc-b" data-c="flip" aria-label="Switch camera" style="width:48px;height:48px">🔄</button></div>
        <div class="nxc-hint">${o.plain ? 'Tap the big button · photo only' : o.snap ? 'Tap to snap, then pick friends' : o.instant ? (canVideo ? 'Tap = photo · hold = video · sent straight to the chat' : 'Tap = sent straight to the chat') : canPhoto && canVideo ? 'Tap for photo · hold for video (max 60s)' : canVideo ? 'Hold to record (max 60s)' : 'Tap to take a photo'} ${o.plain ? '' : ' · swipe for filters'}</div></div>`;
    app.appendChild(el);
    const stage = el.querySelector('.nxc-stage'), vid = el.querySelector('video'), tint = el.querySelector('.nxc-tint'), fname = el.querySelector('.nxc-fname'), err = el.querySelector('.nxc-err');
    stage.style.height = Math.min(window.innerHeight - 170, Math.round(window.innerWidth * 16 / 9)) + 'px';
    let stream = null, facing = o.snap ? 'user' : 'environment', filt = 'normal', flash = false, torchOk = false, done = false, recState = null, ftimer, gen = 0;
    try { const lf = localStorage.getItem('nxc_facing'); if (lf && !o.snap) facing = lf; } catch (e) {}
    const stop = () => { if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; };
    const finish = v => { if (done) return; done = true; if (recState) { try { recState.rec.stop(); } catch (e) {} recState.stopRaf(); } stop(); el.remove(); resolve(v); };
    const close = () => finish(null); el.nxBack = close;
    const setFilter = (id, show) => {
      filt = id; nxfPreview(vid, tint, id); vid.classList.toggle('mir', facing === 'user');
      el.querySelectorAll('[data-f]').forEach(b => b.classList.toggle('on', b.dataset.f === id));
      const b = el.querySelector(`[data-f="${id}"]`); if (b && b.scrollIntoView) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      if (show) { fname.textContent = nxfById(id).n; fname.classList.add('show'); clearTimeout(ftimer); ftimer = setTimeout(() => fname.classList.remove('show'), 700); }
    };
    const showErr = e => {
      err.classList.add('show'); const m = el.querySelector('.nxc-em');
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) m.textContent = 'This browser can’t open the camera. Choose from your gallery instead.';
      else if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) m.textContent = 'Camera permission is blocked. Tap “Enable camera”' + (o.snap ? '.' : ', or choose from your gallery.');
      else if (e && e.name === 'NotFoundError') m.textContent = 'No camera found on this device.';
      else m.textContent = 'Could not start the camera' + (e && e.message ? ' (' + e.message + ')' : '') + '.';
    };
    const start = async () => {
      const my = ++gen; stop(); err.classList.remove('show');
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return showErr(null);
      const vc = { facingMode: { ideal: facing }, width: { ideal: 1920 }, height: { ideal: 1080 } }; let s;
      try { s = await navigator.mediaDevices.getUserMedia({ video: vc, audio: canVideo }); }
      catch (e) { if (canVideo) { try { s = await navigator.mediaDevices.getUserMedia({ video: vc, audio: false }); } catch (e2) { return showErr(e2); } } else return showErr(e); }
      if (done || my !== gen) { s.getTracks().forEach(t => t.stop()); return; }
      stream = s; vid.srcObject = stream; vid.play().catch(() => {});
      const tr = stream.getVideoTracks()[0]; let caps = {}; try { caps = tr.getCapabilities ? tr.getCapabilities() : {}; } catch (e) {}
      torchOk = !!caps.torch; if (flash && torchOk) tr.applyConstraints({ advanced: [{ torch: true }] }).catch(() => {});
      setFilter(filt);
    };
    const region = () => { const vw = vid.videoWidth, vh = vid.videoHeight, cw = stage.clientWidth, ch = stage.clientHeight; const s = Math.max(cw / vw, ch / vh); const w = cw / s, h = ch / s; return { sx: (vw - w) / 2, sy: (vh - h) / 2, sw: w, sh: h }; };
    const drawFrame = (g, W, H, rg) => { g.save(); g.filter = NXF_CTX ? (nxfCss(filt) || 'none') : 'none'; if (facing === 'user') { g.translate(W, 0); g.scale(-1, 1); } g.drawImage(vid, rg.sx, rg.sy, rg.sw, rg.sh, 0, 0, W, H); g.restore(); nxfFinish(g, W, H, filt); };
    const flashFx = async () => { if (!flash || (facing !== 'user' && torchOk)) return; const f = el.querySelector('.nxc-flash'); f.style.opacity = 1; await new Promise(r => setTimeout(r, 260)); setTimeout(() => f.style.opacity = 0, 120); };
    const photo = async () => {
      if (!vid.videoWidth || recState) return;
      await flashFx();
      const rg = region(); const sc = Math.min(1, 2160 / Math.max(rg.sw, rg.sh)); const W = Math.round(rg.sw * sc), H = Math.round(rg.sh * sc);
      const c = document.createElement('canvas'); c.width = W; c.height = H; drawFrame(c.getContext('2d'), W, H, rg);
      const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .92));
      const f = new File([blob], 'nexus-camera.jpg', { type: 'image/jpeg' }); f.nxCamera = true;
      finish({ file: f, views });
    };
    const recStart = () => {
      if (!vid.videoWidth || recState) return;
      const rg = region(); const sc = Math.min(1, 1280 / Math.max(rg.sw, rg.sh)); const W = Math.round(rg.sw * sc / 2) * 2, H = Math.round(rg.sh * sc / 2) * 2;
      const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
      const cs = c.captureStream(30); const at = stream.getAudioTracks()[0]; if (at) cs.addTrack(at);
      const mime = nxfRecMime(); let rec; try { rec = new MediaRecorder(cs, { mimeType: mime, videoBitsPerSecond: 2500000 }); } catch (e) { toast('Video recording is not supported here'); return; }
      const chunks = []; rec.ondataavailable = e => e.data && e.data.size && chunks.push(e.data);
      const t0 = performance.now(); let raf, iv;
      const tick = () => { drawFrame(g, W, H, rg); const s = (performance.now() - t0) / 1000; el.querySelector('.nxc-shut').style.setProperty('--p', Math.min(100, s / 60 * 100) + '%'); el.querySelector('.nxc-rec').textContent = '● REC 0:' + String(Math.floor(s)).padStart(2, '0'); if (s >= 60) recStop(); };
      const loop = () => { tick(); if (recState) raf = requestAnimationFrame(loop); };
      drawFrame(g, W, H, rg); rec.start(250); el.classList.add('recording');
      recState = { rec, chunks, t0, mime, stopRaf: () => { cancelAnimationFrame(raf); clearInterval(iv); } };
      raf = requestAnimationFrame(loop); iv = setInterval(() => { if (document.hidden) tick(); }, 66);
    };
    const recStop = () => {
      const r = recState; if (!r) return; recState = null; r.stopRaf(); el.classList.remove('recording'); el.querySelector('.nxc-shut').style.setProperty('--p', '0%');
      const ms = performance.now() - r.t0;
      r.rec.onstop = async () => { if (ms < 700) { toast('Hold a bit longer to record'); return; } const f = await nxfRecordedFile(r.chunks, r.mime, ms, 'nexus-camera'); f.nxCamera = true; finish({ file: f, views }); };
      try { r.rec.stop(); } catch (e) {}
    };
    const shut = el.querySelector('[data-c=shut]'); let holdT = null, held = false, downAt = 0;
    shut.addEventListener('pointerdown', e => { e.preventDefault(); held = false; downAt = Date.now(); if (canVideo) holdT = setTimeout(() => { held = true; holdT = null; recStart(); }, canPhoto ? 320 : 0); });
    shut.addEventListener('pointerup', e => { e.preventDefault(); if (holdT) { clearTimeout(holdT); holdT = null; } if (held) { held = false; recStop(); return; } if (Date.now() - downAt < 1500) { if (canPhoto) photo(); else toast('Hold the button to record'); } });
    shut.addEventListener('pointercancel', () => { if (holdT) { clearTimeout(holdT); holdT = null; } if (held) { held = false; recStop(); } });
    shut.addEventListener('contextmenu', e => e.preventDefault());
    el.querySelectorAll('[data-f]').forEach(b => b.onclick = () => setFilter(b.dataset.f, true));
    let sx0 = null; stage.addEventListener('pointerdown', e => { if (e.target.closest('button') || o.plain) return; sx0 = e.clientX; });
    stage.addEventListener('pointerup', e => { if (sx0 === null) return; const dx = e.clientX - sx0; sx0 = null; if (Math.abs(dx) < 40) return; const i = NXF.findIndex(f => f.id === filt); setFilter(NXF[(i + (dx < 0 ? 1 : NXF.length - 1)) % NXF.length].id, true); });
    el.querySelector('[data-c=x]').onclick = close; el.querySelector('[data-c=x2]').onclick = close;
    el.querySelectorAll('[data-c=gal],[data-c=gal2]').forEach(b => b.onclick = () => finish({ gallery: true }));
    const vo = el.querySelector('[data-c=vo]'); if (vo) vo.onclick = () => { views = views === 0 ? 1 : views === 1 ? 2 : 0; vo.textContent = voTxt(); vo.classList.toggle('lim', views > 0); };
    el.querySelector('[data-c=flip]').onclick = () => { if (recState) return; facing = facing === 'user' ? 'environment' : 'user'; try { if (!o.snap) localStorage.setItem('nxc_facing', facing); } catch (e) {} start(); };
    el.querySelector('[data-c=flash]').onclick = e => {
      flash = !flash; e.currentTarget.classList.toggle('on', flash);
      const tr = stream && stream.getVideoTracks()[0]; if (tr && torchOk) tr.applyConstraints({ advanced: [{ torch: flash }] }).catch(() => {});
      toast(flash ? (facing === 'user' || !torchOk ? 'Flash on (screen flash)' : 'Flash on') : 'Flash off', 1200);
    };
    el.querySelector('[data-c=perm]').onclick = async () => {
      if (typeof nxpAskMedia === 'function') { try { await nxpAskMedia('cam'); } catch (e) {} }
      await start();
      if (!stream && typeof nxpPermSheet === 'function') nxpPermSheet({ reason: 'Nexus needs your camera (and mic for videos) to take photos and videos inside the app.' });
    };
    start();
  });
}

/* ---------- photo editor (crop / rotate / flip / filters / adjust / text / stickers). Videos pass through. ---------- */
function nxeEdit(file) {
  if (!file) return Promise.resolve(null);
  if (/^video\//.test(file.type) || /\.(mp4|webm|mov)$/i.test(file.name || '')) return Promise.resolve(file);
  if (file.type === 'image/gif') return Promise.resolve(file);
  if (/^image\//.test(file.type) || /\.(jpe?g|png|webp)$/i.test(file.name || '')) return nxeImage(file);
  return Promise.resolve(file);
}
const NXE_EMO = ['😂', '😍', '🔥', '💀', '😎', '🥺', '😭', '🤩', '💜', '❤️', '✨', '💯', '👑', '🎉', '😈', '🤯', '🙏', '👀', '💫', '🌈', '⭐', '🎮', '⚽', '🏏', '🍕', '🎵', '📸', '🌙', '☀️', '🐐', '🫶', '😜'];
const NXE_COLS = ['#ffffff', '#000000', '#EC4899', '#8B5CF6', '#22D3EE', '#FACC15', '#22C55E', '#F97316'];
const nxeDarkTxt = c => c === '#ffffff' || c === '#FACC15' || c === '#22D3EE' || /^#(FDE047|34D399|38BDF8|94A3B8|F59E0B|F97316|22C55E)$/i.test(c);
function nxeLoadImg(file) { return new Promise((res, rej) => { const u = URL.createObjectURL(file); const i = new Image(); i.onload = () => res({ img: i, url: u }); i.onerror = () => rej(new Error('Could not open this photo')); i.src = u; }); }
function nxeImage(file) {
  return new Promise(async resolve => {
    let L; try { L = await nxeLoadImg(file); } catch (e) { toast(e.message); return resolve(file); }
    const img = L.img, iw = img.naturalWidth, ih = img.naturalHeight;
    const st = { rot: 0, fh: false, filt: 'normal', adj: { b: 100, c: 100, s: 100 }, aspect: 0, crop: { x: 0, y: 0, w: 1, h: 1 }, stk: [] };
    let dirty = false, tab = 'filter', active = null, box = { w: 0, h: 0 }, cropEl = null;
    const el = document.createElement('div'); el.className = 'nxe';
    el.innerHTML = `<div class="nxe-top"><button class="nxc-b" data-e="x" aria-label="Cancel">✕</button><b>Edit photo</b><button class="nxe-done" data-e="done">Next ✓</button></div>
      <div class="nxe-stage"><div class="nxe-wrap"><canvas></canvas><div class="nxe-stk"></div></div><div class="nxe-trash">🗑️</div></div><div class="nxe-panel"></div><div class="nxe-tabs"></div>`;
    app.appendChild(el);
    const stageEl = el.querySelector('.nxe-stage'), wrap = el.querySelector('.nxe-wrap'), panel = el.querySelector('.nxe-panel'), tabs = el.querySelector('.nxe-tabs'), trash = el.querySelector('.nxe-trash'), cv = wrap.querySelector('canvas'), stkL = wrap.querySelector('.nxe-stk');
    const RW = () => st.rot % 180 ? ih : iw, RH = () => st.rot % 180 ? iw : ih;
    let doneF = false;
    const finish = v => { if (doneF) return; doneF = true; URL.revokeObjectURL(L.url); window.removeEventListener('resize', redraw); el.remove(); resolve(v); };
    const cancel = () => finish(null); el.nxBack = cancel;
    const render = (g, W, H, rx, ry, rw, rh) => {
      g.save(); g.clearRect(0, 0, W, H); g.filter = NXF_CTX ? (nxfCss(st.filt, st.adj) || 'none') : 'none';
      const k = W / rw; g.scale(k, k); g.translate(-rx, -ry); g.translate(RW() / 2, RH() / 2); if (st.fh) g.scale(-1, 1); g.rotate(st.rot * Math.PI / 180); g.drawImage(img, -iw / 2, -ih / 2); g.restore();
      nxfFinish(g, W, H, st.filt, st.adj);
    };
    const layout = () => {
      const cm = tab === 'crop'; const aw = stageEl.clientWidth - 24, ah = stageEl.clientHeight - 16;
      const cw = cm ? RW() : st.crop.w * RW(), ch = cm ? RH() : st.crop.h * RH(); const s = Math.min(aw / cw, ah / ch);
      box = { w: Math.max(40, Math.round(cw * s)), h: Math.max(40, Math.round(ch * s)) }; wrap.style.width = box.w + 'px'; wrap.style.height = box.h + 'px';
      const dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(box.w * dpr); cv.height = Math.round(box.h * dpr); const g = cv.getContext('2d');
      if (cm) render(g, cv.width, cv.height, 0, 0, RW(), RH()); else render(g, cv.width, cv.height, st.crop.x * RW(), st.crop.y * RH(), st.crop.w * RW(), st.crop.h * RH());
      stkL.style.display = cm ? 'none' : ''; drawCropBox(); drawStickers();
    };
    let raf = 0; const redraw = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(layout); };
    const aspectN = () => st.aspect ? st.aspect * RH() / RW() : 0;
    const fitAspect = () => { const a = aspectN(); if (!a) { st.crop = { x: 0, y: 0, w: 1, h: 1 }; return; } let w = 1, h = 1 / a; if (h > 1) { h = 1; w = a; } st.crop = { x: (1 - w) / 2, y: (1 - h) / 2, w, h }; };
    const drawCropBox = () => {
      if (tab !== 'crop') { if (cropEl) { cropEl.remove(); cropEl = null; } return; }
      if (!cropEl) {
        cropEl = document.createElement('div'); cropEl.className = 'nxe-crop'; cropEl.innerHTML = '<i class="nxe-h" data-h="tl"></i><i class="nxe-h" data-h="tr"></i><i class="nxe-h" data-h="bl"></i><i class="nxe-h" data-h="br"></i>'; wrap.appendChild(cropEl);
        let d = null;
        cropEl.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); try { cropEl.setPointerCapture(e.pointerId); } catch (x) {} d = { h: e.target.dataset.h || 'move', x: e.clientX, y: e.clientY, c: { ...st.crop } }; });
        cropEl.addEventListener('pointermove', e => {
          if (!d) return; const dx = (e.clientX - d.x) / box.w, dy = (e.clientY - d.y) / box.h; const c = { ...d.c }; const a = aspectN(), min = .08;
          if (d.h === 'move') { c.x = Math.min(1 - c.w, Math.max(0, c.x + dx)); c.y = Math.min(1 - c.h, Math.max(0, c.y + dy)); }
          else {
            const L0 = d.c.x, T0 = d.c.y, R0 = d.c.x + d.c.w, B0 = d.c.y + d.c.h; let l = L0, t = T0, r = R0, b = B0;
            if (d.h.includes('l')) l = Math.min(R0 - min, Math.max(0, L0 + dx)); if (d.h.includes('r')) r = Math.max(L0 + min, Math.min(1, R0 + dx));
            if (d.h.includes('t')) t = Math.min(B0 - min, Math.max(0, T0 + dy)); if (d.h.includes('b')) b = Math.max(T0 + min, Math.min(1, B0 + dy));
            if (a) { let w = r - l, h = w / a; if (d.h.includes('t')) { t = b - h; if (t < 0) { t = 0; h = b; w = h * a; if (d.h.includes('l')) l = r - w; else r = l + w; } } else { b = t + h; if (b > 1) { b = 1; h = 1 - t; w = h * a; if (d.h.includes('l')) l = r - w; else r = l + w; } } }
            c.x = l; c.y = t; c.w = r - l; c.h = b - t;
          }
          st.crop = c; dirty = true; drawCropBox();
        });
        const end = () => { d = null; }; cropEl.addEventListener('pointerup', end); cropEl.addEventListener('pointercancel', end);
      }
      Object.assign(cropEl.style, { left: st.crop.x * box.w + 'px', top: st.crop.y * box.h + 'px', width: st.crop.w * box.w + 'px', height: st.crop.h * box.h + 'px' });
    };
    const fsz = s => Math.round(box.w * (s.emoji ? .16 : .085) * s.k) + 'px';
    const drawStickers = () => {
      stkL.innerHTML = '';
      st.stk.forEach((s, i) => {
        const d = document.createElement('div'); d.className = 'nxe-st ' + (s.emoji ? 'emo' : s.pill ? 'pill' : 'txt') + (active === i ? ' act' : '');
        d.textContent = s.text; d.style.left = s.x * 100 + '%'; d.style.top = s.y * 100 + '%'; d.style.fontSize = fsz(s);
        if (!s.emoji) { if (s.pill) { d.style.background = s.col; d.style.color = nxeDarkTxt(s.col) ? '#111' : '#fff'; } else d.style.color = s.col; }
        d.dataset.i = i; stkL.appendChild(d);
      });
    };
    const ptrs = new Map(); let drag = null, lastTap = 0;
    stkL.addEventListener('pointerdown', e => {
      const t = e.target.closest('.nxe-st'); if (!t && !ptrs.size) { if (active !== null) { active = null; drawStickers(); } return; }
      e.preventDefault(); try { stkL.setPointerCapture(e.pointerId); } catch (x) {} ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (t) {
        const i = +t.dataset.i; if (Date.now() - lastTap < 300 && active === i && !st.stk[i].emoji) { lastTap = 0; ptrs.clear(); return textInput(st.stk[i]); } lastTap = Date.now();
        active = i; const s = st.stk[i]; drag = { x: e.clientX, y: e.clientY, sx: s.x, sy: s.y, k: s.k, dist: 0 }; trash.classList.add('show'); stkL.querySelectorAll('.nxe-st').forEach(x => x.classList.toggle('act', x === t));
      }
      if (ptrs.size === 2 && drag) { const [a, b] = [...ptrs.values()]; drag.dist = Math.hypot(a.x - b.x, a.y - b.y); drag.k = st.stk[active].k; }
    });
    stkL.addEventListener('pointermove', e => {
      if (!ptrs.has(e.pointerId) || !drag || active === null) return; ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); const s = st.stk[active];
      if (ptrs.size >= 2 && drag.dist) { const [a, b] = [...ptrs.values()]; s.k = Math.max(.3, Math.min(5, drag.k * Math.hypot(a.x - b.x, a.y - b.y) / drag.dist)); }
      else { s.x = drag.sx + (e.clientX - drag.x) / box.w; s.y = drag.sy + (e.clientY - drag.y) / box.h; }
      const e2 = stkL.querySelector(`[data-i="${active}"]`); if (e2) { e2.style.left = s.x * 100 + '%'; e2.style.top = s.y * 100 + '%'; e2.style.fontSize = fsz(s); }
      const tr = trash.getBoundingClientRect(); trash.classList.toggle('hot', Math.hypot(e.clientX - (tr.left + tr.width / 2), e.clientY - (tr.top + tr.height / 2)) < 44);
    });
    const pend = e => { ptrs.delete(e.pointerId); if (ptrs.size) return; if (trash.classList.contains('hot') && active !== null) { st.stk.splice(active, 1); active = null; } trash.classList.remove('show', 'hot'); drag = null; drawStickers(); };
    stkL.addEventListener('pointerup', pend); stkL.addEventListener('pointercancel', pend);
    const addSticker = s => { st.stk.push({ x: .5, y: .45, k: 1, ...s }); active = st.stk.length - 1; dirty = true; drawStickers(); };
    const textInput = edit => {
      const ov = document.createElement('div'); ov.className = 'nxe-tin'; let col = edit ? edit.col : '#ffffff', pill = edit ? !!edit.pill : false;
      ov.innerHTML = `<input maxlength="80" placeholder="Type…" value="${edit ? esc(edit.text) : ''}"><div class="nxe-cols">${NXE_COLS.map(c => `<button data-col="${c}" style="background:${c}" class="${c === col ? 'on' : ''}" aria-label="colour"></button>`).join('')}</div>
        <div class="nxe-chips"><button data-pill="0" class="${pill ? '' : 'on'}">Aa Plain</button><button data-pill="1" class="${pill ? 'on' : ''}">▭ Box</button></div><button class="nxe-done" data-ok style="padding:12px 30px">Add</button>`;
      stageEl.appendChild(ov); const inp = ov.querySelector('input'); setTimeout(() => inp.focus(), 50);
      const paint = () => { inp.style.color = pill ? '#fff' : col; };
      ov.querySelectorAll('[data-col]').forEach(b => b.onclick = () => { col = b.dataset.col; ov.querySelectorAll('[data-col]').forEach(x => x.classList.toggle('on', x === b)); paint(); });
      ov.querySelectorAll('[data-pill]').forEach(b => b.onclick = () => { pill = b.dataset.pill === '1'; ov.querySelectorAll('[data-pill]').forEach(x => x.classList.toggle('on', x === b)); paint(); });
      const ok = () => { const t = inp.value.trim(); ov.remove(); if (!t) { if (edit) { st.stk.splice(st.stk.indexOf(edit), 1); drawStickers(); } return; } if (edit) { Object.assign(edit, { text: t, col, pill }); dirty = true; drawStickers(); } else addSticker({ text: t, col, pill }); };
      ov.querySelector('[data-ok]').onclick = ok; inp.onkeydown = e => { if (e.key === 'Enter') ok(); }; paint();
    };
    const TABS = [['filter', '🎨', 'Filters'], ['crop', '✂️', 'Crop'], ['adjust', '☀️', 'Adjust'], ['text', 'Aa', 'Text'], ['emoji', '😀', 'Stickers']];
    tabs.innerHTML = TABS.map(t => `<button data-t="${t[0]}"><span>${t[1]}</span>${t[2]}</button>`).join('');
    const setTab = t => {
      tab = t; tabs.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('on', b.dataset.t === t));
      if (t === 'crop') {
        panel.innerHTML = `<div class="nxe-chips">${[['0', 'Free'], ['1', '1:1'], ['0.8', '4:5'], ['0.5625', '9:16']].map(a => `<button data-a="${a[0]}" class="${String(st.aspect) === a[0] ? 'on' : ''}">${a[1]}</button>`).join('')}</div>
          <div class="nxe-chips"><button data-r="1">↻ Rotate</button><button data-fl="1">⇋ Flip</button><button data-rs="1">Reset</button></div>`;
        panel.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { st.aspect = +b.dataset.a; fitAspect(); dirty = true; panel.querySelectorAll('[data-a]').forEach(x => x.classList.toggle('on', x === b)); redraw(); });
        panel.querySelector('[data-r]').onclick = () => { st.rot = (st.rot + 90) % 360; fitAspect(); dirty = true; redraw(); };
        panel.querySelector('[data-fl]').onclick = () => { st.fh = !st.fh; dirty = true; redraw(); };
        panel.querySelector('[data-rs]').onclick = () => { st.rot = 0; st.fh = false; st.aspect = 0; fitAspect(); panel.querySelectorAll('[data-a]').forEach(x => x.classList.toggle('on', x.dataset.a === '0')); redraw(); };
      } else if (t === 'filter') {
        panel.innerHTML = `<div class="nxe-filters">${NXF.map(f => `<button data-f="${f.id}" class="${st.filt === f.id ? 'on' : ''}"><span class="ft"><img src="${L.url}" alt="" style="filter:${nxfCss(f.id) || 'none'}"><i class="nxe-tint" style="background:${f.t || 'transparent'}"></i></span>${f.n}</button>`).join('')}</div>`;
        panel.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { st.filt = b.dataset.f; dirty = true; panel.querySelectorAll('[data-f]').forEach(x => x.classList.toggle('on', x === b)); redraw(); });
      } else if (t === 'adjust') {
        const row = (k, n, min, max) => `<label class="nxe-sl"><span>${n}</span><input type="range" min="${min}" max="${max}" value="${st.adj[k]}" data-k="${k}"><em>${st.adj[k] - 100 > 0 ? '+' : ''}${st.adj[k] - 100}</em></label>`;
        panel.innerHTML = row('b', '☀️ Brightness', 50, 150) + row('c', '◐ Contrast', 50, 150) + row('s', '🎨 Saturation', 0, 200);
        panel.querySelectorAll('[data-k]').forEach(i => i.oninput = () => { st.adj[i.dataset.k] = +i.value; i.nextElementSibling.textContent = (i.value - 100 > 0 ? '+' : '') + (i.value - 100); dirty = true; redraw(); });
      } else if (t === 'text') {
        panel.innerHTML = `<div class="nxe-chips"><button data-add="1" style="padding:12px 22px">＋ Add text</button></div><p class="nxe-note">Drag to move · pinch to resize · drag onto 🗑️ to remove · double-tap to edit</p>`;
        panel.querySelector('[data-add]').onclick = () => textInput(null);
      } else if (t === 'emoji') {
        panel.innerHTML = `<div class="nxe-emo">${NXE_EMO.map(x => `<button data-em="${x}">${x}</button>`).join('')}</div>`;
        panel.querySelectorAll('[data-em]').forEach(b => b.onclick = () => addSticker({ text: b.dataset.em, emoji: true }));
        try { if (window.NX40SNAP) window.NX40SNAP.panel(panel, addSticker); } catch (e) {} // v40: sticker packs
      }
      redraw();
    };
    tabs.querySelectorAll('[data-t]').forEach(b => b.onclick = () => setTab(b.dataset.t));
    el.querySelector('[data-e=x]').onclick = cancel;
    el.querySelector('[data-e=done]').onclick = async () => {
      if (!dirty && !st.stk.length) return finish(file);
      const rw = st.crop.w * RW(), rh = st.crop.h * RH(); const sc = Math.min(1, 2048 / Math.max(rw, rh)); const W = Math.max(1, Math.round(rw * sc)), H = Math.max(1, Math.round(rh * sc));
      const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
      render(g, W, H, st.crop.x * RW(), st.crop.y * RH(), rw, rh);
      st.stk.forEach(s => {
        const fs = W * (s.emoji ? .16 : .085) * s.k; g.save(); g.font = `800 ${fs}px 'Plus Jakarta Sans', sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
        const x = s.x * W, y = s.y * H, lh = fs * 1.1;
        if (s.pill && !s.emoji) { const tw = g.measureText(s.text).width; const px = fs * .45, py = fs * .18, r = fs * .35; const rx = x - tw / 2 - px, ry = y - lh / 2 - py, w2 = tw + 2 * px, h2 = lh + 2 * py; g.fillStyle = s.col; g.beginPath(); g.moveTo(rx + r, ry); g.arcTo(rx + w2, ry, rx + w2, ry + h2, r); g.arcTo(rx + w2, ry + h2, rx, ry + h2, r); g.arcTo(rx, ry + h2, rx, ry, r); g.arcTo(rx, ry, rx + w2, ry, r); g.fill(); g.fillStyle = nxeDarkTxt(s.col) ? '#111' : '#fff'; }
        else if (!s.emoji) { g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = fs * .25; g.shadowOffsetY = fs * .06; g.fillStyle = s.col; }
        g.fillText(s.text, x, y); g.restore();
      });
      const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .92));
      finish(new File([blob], 'nexus-photo.jpg', { type: 'image/jpeg' }));
    };
    window.addEventListener('resize', redraw);
    setTab('filter');
  });
}

const NXC_SNAP_LABEL = 'Nex-Snap'; // one-line rename for the quick photo-to-friends feature
/* ---------- B1. chat composer camera (left corner): photo or video, choose 1 time / 2 times / Unlimited, sent straight into the chat ---------- */
async function nxcChatCamera() {
  // v2.8 rule (Paradox): CAMERA = protected. Anything sent from this camera can NEVER be downloaded by the receiver (1 time / 2 times / Unlimited).
  const c = S.chat; if (!c) return;
  const chatId = c.id; const srv = !!(c.chan || c.server || (c.conv && c.conv.server_id)); const nb = document.querySelector('#cttl b') || document.querySelector('#cttl'); const name = (nb && nb.firstChild && nb.firstChild.textContent) || 'chat';
  const r = await nxcCamera({ photo: true, video: true, instant: name.trim().slice(0, 30), views: 0, noVo: srv });
  if (!r) return;
  if (r.gallery) return nxg28GallerySend(); // gallery = normal, downloadable
  if (!r.file) return;
  if (!S.chat || S.chat.id !== chatId) return toast('Chat closed, not sent');
  const lim = srv ? 9 : (r.views || 9); // 9 = Unlimited but protected (server: VO_INF)
  const say = t => { const u = document.getElementById('upl'); if (u) { u.textContent = t; u.classList.remove('hidden'); } };
  try {
    if (/^video\//.test(r.file.type)) {
      say('Uploading video…');
      const type = /webm/.test(r.file.type) ? 'video/webm' : 'video/mp4';
      const upv = await xhrUpload('/upload_video', r.file, type, p => say(`Uploading video… ${Math.round(p * 100)}%`));
      await sendMsg({ kind: 'video', video: upv.url, thumb: '', dur: r.file.nxDur || 0, view_limit: lim });
    } else {
      say('Sending photo…'); const url = await uploadImage(r.file, 1440);
      await sendMsg({ image: url, view_limit: lim });
    }
  } catch (x) { toast(x.message); }
  document.getElementById('upl')?.classList.add('hidden');
}
/* v2.8 GALLERY button: normal media, receiver can view unlimited and download. No 1x/2x prompt. */
async function nxg28GallerySend() {
  const c = S.chat; if (!c) return; const chatId = c.id;
  let f = await nxcGallery('image/*,video/mp4,video/webm,video/quicktime,video/*'); if (!f) return;
  const say = t => { const u = document.getElementById('upl'); if (u) { u.textContent = t; u.classList.remove('hidden'); } };
  try {
    if (/^video\//.test(f.type)) {
      if (!S.chat || S.chat.id !== chatId) return toast('Chat closed, not sent');
      say('Uploading video…'); let thumb = '';
      try { const info = await videoInfo(f); if (info.blob) thumb = (await api('/upload', { raw: info.blob, type: 'image/jpeg' })).url; if (info.duration) f.nxDur = info.duration; } catch (e) {}
      const type = /webm/.test(f.type) ? 'video/webm' : 'video/mp4';
      const upv = await xhrUpload('/upload_video', f, type, p => say(`Uploading video… ${Math.round(p * 100)}%`));
      await sendMsg({ kind: 'video', video: upv.url, thumb, dur: f.nxDur || 0 });
    } else {
      if (f.type !== 'image/gif') { const out = await nxeEdit(f); if (!out) return; f = out; }
      if (!S.chat || S.chat.id !== chatId) return toast('Chat closed, not sent');
      say('Sending photo…'); const url = await uploadImage(f, 1440); await sendMsg({ image: url });
    }
  } catch (x) { toast(x.message); }
  document.getElementById('upl')?.classList.add('hidden');
}
function nxcHookComposer() {
  const comp = document.getElementById('comp'); if (!comp || comp.querySelector('#cinst')) return;
  const img = comp.querySelector('#cimg'); if (!img) return;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'cbtn'; b.id = 'cinst'; b.setAttribute('aria-label', 'Camera'); b.title = 'Camera';
  b.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.6"/></svg>';
  b.onclick = e => { e.preventDefault(); nxcChatCamera(); };
  comp.insertBefore(b, comp.firstChild);
}
/* ---------- B2. Nex-Snap (like Instagram Instants): stack button bottom-right of the chat list ---------- */
(function () { const st = document.createElement('style'); st.textContent = `
#nxsnapfab{position:fixed;right:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 98px);z-index:30;width:62px;height:62px;border:0;padding:0;background:none}
#nxsnapfab *{pointer-events:none}
#nxsnapfab .c{position:absolute;inset:6px 8px;border-radius:14px;border:2px solid #fff;box-shadow:0 8px 22px #0007;background:linear-gradient(135deg,#8B5CF6,#EC4899);display:flex;align-items:center;justify-content:center;color:#fff;font-size:22px;overflow:hidden}
#nxsnapfab .c img{width:100%;height:100%;object-fit:cover;filter:blur(3px) brightness(.8)}
#nxsnapfab .c1{transform:rotate(-12deg) translate(-6px,2px);background:linear-gradient(135deg,#FACC15,#F97316)}
#nxsnapfab .c2{transform:rotate(8deg) translate(5px,0);background:linear-gradient(135deg,#22D3EE,#8B5CF6)}
#nxsnapfab .c3 span{position:absolute;font-size:22px}
#nxsnapfab .bd{position:absolute;top:-4px;right:-4px;min-width:22px;height:22px;border-radius:11px;background:#ef4444;color:#fff;font:800 12px sans-serif;display:flex;align-items:center;justify-content:center;padding:0 5px;border:2px solid #0B0B10;z-index:2}
.nxsv{position:fixed;inset:0;z-index:130;background:#000;color:#fff;display:flex;flex-direction:column;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.nxsv .bars{display:flex;gap:4px;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 0}.nxsv .bars i{flex:1;height:3px;border-radius:3px;background:#ffffff40}.nxsv .bars i.on{background:#fff}
.nxsv .hd{display:flex;align-items:center;gap:10px;padding:10px 12px}.nxsv .hd b{font-size:15px}.nxsv .hd small{opacity:.7}
.nxsv .ph{flex:1;display:flex;align-items:center;justify-content:center;position:relative;min-height:0}
.nxsv .ph img{max-width:100%;max-height:100%;object-fit:contain;pointer-events:none;-webkit-user-drag:none;border-radius:14px}
.nxsv .cap{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);background:#000a;padding:8px 14px;border-radius:14px;font-weight:700;max-width:86%;text-align:center}
.nxsv .ft{padding:10px 12px calc(env(safe-area-inset-bottom,0px) + 12px);display:flex;flex-direction:column;gap:10px}
.nxsv .re{display:flex;justify-content:space-around}.nxsv .re button{border:0;background:none;font-size:28px}
.nxsv .rp{display:flex;gap:8px}.nxsv .rp input{flex:1;background:#ffffff14;border:1px solid #ffffff2a;border-radius:999px;padding:11px 14px;color:#fff;font:600 14px inherit;outline:none}
.nxsv .rp button{border:0;border-radius:999px;padding:0 16px;font-weight:800;color:#fff;background:linear-gradient(135deg,#8B5CF6,#EC4899)}
.nxsv .end{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:20px}
`; document.head.appendChild(st); })();
const NXS = { inbox: [], at: 0, busy: false };
async function nxsLoad(force) {
  if (NXS.busy || (!force && Date.now() - NXS.at < 30000)) return; NXS.busy = true;
  try { NXS.inbox = (await api('/snaps/inbox')).snaps || []; NXS.at = Date.now(); } catch (e) {} NXS.busy = false; nxcSnapFab(true);
}
async function nxsTake() {
  const r = await nxcCamera({ photo: true, video: false, instant: 'friends', snap: true }); if (!r || !r.file) return;
  const u = URL.createObjectURL(r.file);
  const v = sheet(`<h2>⚡ ${NXC_SNAP_LABEL}</h2><img src="${u}" alt="" style="width:100%;max-height:330px;object-fit:contain;border-radius:14px;background:#000">
    <input class="in" id="nxscap" maxlength="120" placeholder="Add a caption… (optional)" style="margin-top:10px">
    <p class="note">👥 Goes to all your friends · they can see it once · gone after 24 h if not seen · you keep it in your private archive.</p>
    <div class="err" id="nxserr"></div><button class="btn full" id="nxsgo">Share to friends ⚡</button><button class="btn full sec" id="nxsarc" style="margin-top:8px">🗂️ My ${NXC_SNAP_LABEL} archive</button>`, () => URL.revokeObjectURL(u));
  $('#nxsarc', v).onclick = () => { v.close(); nxsArchive(); };
  $('#nxsgo', v).onclick = async () => {
    const g = $('#nxsgo', v); g.disabled = true; g.textContent = 'Sending…';
    try { const url = await uploadImage(r.file, 1440); const d = await api('/snap', { body: { image: url, caption: $('#nxscap', v).value } }); v.close(); toast(`${NXC_SNAP_LABEL} sent to ${d.sent} friend${d.sent === 1 ? '' : 's'} ⚡`); }
    catch (x) { $('#nxserr', v).textContent = x.message; g.disabled = false; g.textContent = 'Try again'; }
  };
}
async function nxsView() {
  await nxsLoad(true); const list = NXS.inbox.slice(); if (!list.length) return nxsTake();
  const apk = !!(window.NexusAndroid && window.NexusAndroid.secure); if (apk) { try { window.NexusAndroid.secure(true); } catch (e) {} }
  const el = document.createElement('div'); el.className = 'nxsv'; app.appendChild(el);
  let i = 0, url = null;
  const close = () => { if (url) URL.revokeObjectURL(url); el.remove(); if (apk) { try { window.NexusAndroid.secure(false); } catch (e) {} } nxsLoad(true); };
  el.nxBack = close;
  const end = () => { el.innerHTML = `<div class="hd"><button class="nxc-b" data-x>✕</button></div><div class="end"><span style="font-size:48px">⚡</span><b style="font-size:20px">You're all caught up</b><p style="opacity:.75;margin:0">Nex-Snaps disappear after you see them.</p><button class="nxc-pill" data-t>📸 Send a ${NXC_SNAP_LABEL}</button></div>`; el.querySelector('[data-x]').onclick = close; el.querySelector('[data-t]').onclick = () => { close(); nxsTake(); }; };
  const show = async () => {
    if (i >= list.length) return end();
    const s = list[i]; if (url) { URL.revokeObjectURL(url); url = null; }
    el.innerHTML = `<div class="bars">${list.map((x, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div><div class="hd">${avatar({ ...s.user, status: 'offline' }, 34, false).replace(/data-pv=/g, 'data-nopv=')}<span style="flex:1"><b>${esc(s.user.display_name)}</b> <small>· ${typeof ago === 'function' ? ago(s.created_at) : ''}</small></span><button class="nxc-b" data-x>✕</button></div>
      <div class="ph"><i class="nxv-spin" style="position:absolute"></i></div>
      <div class="ft"><div class="re">${['😂', '😍', '🔥', '😮', '😢', '👏'].map(e => `<button data-r="${e}">${e}</button>`).join('')}</div><div class="rp"><input placeholder="Reply to ${esc(s.user.display_name)}…" maxlength="300"><button data-s>Send</button></div><small style="text-align:center;opacity:.6">${apk ? '🔒 Screenshots blocked · ' : ''}Can’t be saved · tap photo for next</small></div>`;
    el.querySelector('[data-x]').onclick = close;
    const reply = async t => { try { const d = await api('/dm', { body: { user_id: s.user.id } }); await api(`/conv/${d.id}/messages`, { body: { body: t + '  (reply to your ⚡ ' + NXC_SNAP_LABEL + ')', cid: 'sr' + Date.now() } }); toast('Sent to ' + s.user.display_name); } catch (x) { toast(x.message); } };
    el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { reply(b.dataset.r); i++; show(); });
    const inp = el.querySelector('.rp input'); el.querySelector('[data-s]').onclick = () => { const t = inp.value.trim(); if (!t) return; reply(t); i++; show(); };
    el.querySelector('.ph').onclick = () => { i++; show(); };
    try {
      const d = await api(`/snap/${s.id}/open`, { body: {} });
      const r = await fetch(d.url, { cache: 'no-store', credentials: 'same-origin', headers: S.token ? { authorization: 'Bearer ' + S.token } : {} }); if (!r.ok) throw new Error('This Nex-Snap is gone');
      url = URL.createObjectURL(await r.blob());
      const ph = el.querySelector('.ph'); if (!ph || list[i] !== s) return;
      ph.innerHTML = `<img alt="Nex-Snap" draggable="false" src="${url}">${s.caption ? `<div class="cap">${esc(s.caption)}</div>` : ''}`;
    } catch (x) { const ph = el.querySelector('.ph'); if (ph) ph.innerHTML = `<p style="opacity:.7">${esc(x.message)}</p>`; }
  };
  el.addEventListener('contextmenu', e => e.preventDefault());
  show();
}
async function nxsArchive() {
  let d; try { d = await api('/snaps/mine'); } catch (x) { return toast(x.message); }
  const v = sheet(`<h2>🗂️ My ${NXC_SNAP_LABEL}s</h2><p class="sub">Only you can see this archive (kept 1 year).</p>
    ${d.snaps.length ? `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-height:60vh;overflow:auto">${d.snaps.map(s => `<button data-a="${s.id}" style="position:relative;border:0;padding:0;border-radius:10px;overflow:hidden;aspect-ratio:3/4;background:#000"><img src="${esc(s.media)}" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover"><span style="position:absolute;left:4px;bottom:4px;background:#000a;color:#fff;font-size:11px;font-weight:800;padding:2px 6px;border-radius:8px">👁 ${s.viewers.length}/${s.sent}</span></button>`).join('')}</div>` : '<p class="sub">No Nex-Snaps yet.</p>'}`);
  v.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const s = d.snaps.find(x => x.id === +b.dataset.a);
    const w = sheet(`<img src="${esc(s.media)}" alt="" style="width:100%;max-height:50vh;object-fit:contain;border-radius:12px;background:#000">${s.caption ? `<p>${esc(s.caption)}</p>` : ''}<h3 style="margin:10px 0 4px">Seen by ${s.viewers.length} of ${s.sent}</h3><div class="mgroup">${s.viewers.map(x => `<div class="mopt">👁 ${esc(x.display_name)} <small style="color:var(--dim)">· ${typeof ago === 'function' ? ago(x.at) : ''}</small></div>`).join('') || '<p class="sub">Nobody yet</p>'}</div><button class="btn full sec" data-del style="margin-top:10px">🗑️ Delete</button>`);
    w.querySelector('[data-del]').onclick = async () => { if (!(await NXUI.confirm('Delete this Nex-Snap?'))) return; try { await api(`/snap/${s.id}/delete`, { body: {} }); w.close(); v.close(); nxsArchive(); } catch (x) { toast(x.message); } }; });
}
function nxcSnapFab(repaint) {
  const want = typeof S !== 'undefined' && S.me && S.tab === 'chat' && !S.chat && S.rail === 'home' && !document.querySelector('.screen,.nxc,.nxe,.viewer,.nxsv');
  let b = document.getElementById('nxsnapfab');
  if (!want) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('button'); b.id = 'nxsnapfab'; b.setAttribute('aria-label', NXC_SNAP_LABEL); b.onclick = () => (NXS.inbox.length ? nxsView() : nxsTake()); let lp; b.addEventListener('pointerdown', () => { lp = setTimeout(() => { lp = 'x'; nxsArchive(); }, 600); }); b.addEventListener('pointerup', () => { if (lp !== 'x') clearTimeout(lp); }); b.addEventListener('click', e => { if (lp === 'x') { e.stopImmediatePropagation(); lp = null; } }, true); (document.getElementById('app') || document.body).appendChild(b); repaint = true; nxsLoad(false); }
  if (repaint) { const n = NXS.inbox.length; b.title = n ? `${n} new ${NXC_SNAP_LABEL}` : `Send a ${NXC_SNAP_LABEL} (hold for archive)`;
    b.innerHTML = `<span class="c c1"></span><span class="c c2"></span><span class="c c3">${n ? avatar({ ...NXS.inbox[n - 1].user, status: 'offline' }, 36, false).replace(/data-pv=/g, 'data-nopv=') : '<span>📸</span>'}</span>${n ? `<span class="bd">${n}</span>` : ''}`; }
}
(function () { if (typeof onEvent !== 'function') return; const oe = onEvent; window.onEvent = function (ev, d) { if (ev === 'snap') { nxsLoad(true); return; } return oe.apply(this, arguments); }; })();
(function () { const prev = window.nexusBack; window.nexusBack = function () { const v = document.querySelector('.nxsv'); if (v && v.nxBack) { v.nxBack(); return true; } return prev ? prev.apply(this, arguments) : false; }; })();
let nxcObsT = 0;
new MutationObserver(() => { nxcHookComposer(); clearTimeout(nxcObsT); nxcObsT = setTimeout(nxcSnapFab, 60); }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });

// Android back button (APK calls window.nexusBack first): close the camera / editor before anything else
(function () {
  const prev = window.nexusBack;
  window.nexusBack = function () { const o = document.querySelector('.nxe-tin') ; if (o) { o.remove(); return true; } const t = [...document.querySelectorAll('.nxe,.nxc')].pop(); if (t && t.nxBack) { t.nxBack(); return true; } return prev ? prev.apply(this, arguments) : false; };
})();

(function () { if (typeof openNotif !== 'function') return; const o = openNotif; window.openNotif = function (n) { if (n && n.link === 'snaps') { if (typeof closeChat === 'function') closeChat(true); S.tab = 'chat'; S.rail = 'home'; renderTab(); setTimeout(nxsView, 300); return; } return o.apply(this, arguments); }; })();
