/* Nexus v70 — Quickl (namespace NX70, CSS nx70*). Replaces the old Instants camera and "Your instants" screen (those files stay, unreachable).
   Corner button (same spot as the v68 stack): "⚡ Quickl" opens the Quickl camera: burst capture, filters, Aa text.
   Burst: each tap gives a vibration + flash at once, takes the frame, and queues the frame for background processing (filter, text, JPEG).
   Friends' Quickl posts show in the Home row (v67 row, relabelled). Friends only. Every photo goes through the server kid-safety check (/snap, unchanged).
   Photos are never downloadable (the camera shows only the live preview; posts are blob images in the viewer, no drag, no context menu). */
(function () {
  if (window.NX70) return; const N = window.NX70 = {};
  const css = `
#nxsnapfab.nx70fab{width:auto;height:auto;padding:11px 18px;border-radius:999px;background:linear-gradient(135deg,#8B5CF6,#EC4899);border:1px solid rgba(255,255,255,.08);box-shadow:0 0 18px rgba(139,92,246,.45);color:#fff;font:800 15px/1 "Plus Jakarta Sans",Inter,system-ui,sans-serif;letter-spacing:-.2px;text-shadow:0 0 8px rgba(139,92,246,.4)}
#nxsnapfab.nx70fab *{pointer-events:none}
#nxsnapfab.nx70fab .bd{top:-6px;right:-6px}
.nx70-cam{position:fixed;inset:0;z-index:125;background:#0B0612;color:#FFF;display:flex;flex-direction:column;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;font-family:"Plus Jakarta Sans",Inter,system-ui,sans-serif;animation:nxcIn .18s ease;overflow:hidden}
.nx70-top{display:flex;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 6px;flex:none}
.nx70-title{font-weight:800;font-size:19px;letter-spacing:-.4px;text-shadow:0 0 8px rgba(139,92,246,.4)}
.nx70-rb{width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.08);padding:0;background:rgba(18,10,26,.75);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);color:#FFF;font-size:17px;display:flex;align-items:center;justify-content:center;flex:none}
.nx70-rb.on{background:linear-gradient(135deg,#FACC15,#F97316);color:#111}
.nx70-vf{position:relative;margin:auto auto;flex:none;border-radius:24px;overflow:hidden;background:#120A1A;border:1px solid rgba(255,255,255,.08);touch-action:none}
.nx70-vf video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.nx70-vf video.mir{transform:scaleX(-1)}
.nx70-vig{position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,transparent 35%,rgba(0,0,0,.92) 100%)}
.nx70-scan{position:absolute;inset:0;pointer-events:none;opacity:0;background:repeating-linear-gradient(to bottom,rgba(0,0,0,0) 0,rgba(0,0,0,0) 2px,rgba(0,0,0,.35) 3px)}
.nx70-fl{position:absolute;inset:0;background:#FFF;opacity:0;pointer-events:none}
.nx70-aa{position:absolute;right:12px;top:12px;z-index:3;border:1px solid rgba(255,255,255,.08);border-radius:999px;padding:7px 13px;background:rgba(18,10,26,.75);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);color:#FFF;font-weight:800;font-size:15px}
.nx70-aa.on{background:linear-gradient(135deg,#8B5CF6,#EC4899)}
.nx70-err{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px;text-align:center;background:#120A1A;font-size:15px}
.nx70-err.show{display:flex}.nx70-err b{font-size:18px}.nx70-err p{margin:0;color:#9CA3AF}
.nx70-err button{border:0;border-radius:999px;padding:10px 18px;font-weight:800;color:#FFF;background:linear-gradient(135deg,#8B5CF6,#EC4899)}
.nx70-txt{position:absolute;left:50%;top:50%;z-index:2;white-space:pre;touch-action:none;cursor:move;line-height:1.12;text-align:center;padding:4px 8px;transform-origin:center;max-width:94%;overflow-wrap:normal}
.nx70-txt.nx70-hid{display:none}
.nx70-f-cyber{font-family:"Courier New",ui-monospace,monospace;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#C4B5FD}
.nx70-f-block{font-family:Impact,"Arial Black",sans-serif;font-weight:900;text-transform:uppercase;color:#FFF}
.nx70-f-script{font-family:"Brush Script MT","Segoe Script",cursive;font-style:italic;font-weight:700;color:#F9A8D4}
.nx70-f-mono{font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:400;color:#FFF}
.nx70-e-solid{text-shadow:0 0 8px rgba(139,92,246,.65)}
.nx70-e-glow{background:rgba(11,6,18,.62);border-radius:14px;box-shadow:0 0 14px rgba(139,92,246,.45)}
.nx70-e-glass{color:rgba(255,255,255,.14);-webkit-text-stroke:2px #FFF}
.nx70-e-vert{writing-mode:vertical-rl}
.nx70-e-vert{text-shadow:0 2px 0 #000,0 -2px 0 #000,2px 0 0 #000,-2px 0 0 #000}
.nx70-an-fade{animation:nx70fade 1.2s ease both}
.nx70-an-type{animation:nx70type 1.2s steps(var(--n,8)) both}
.nx70-an-glitch{animation:nx70glitch .9s steps(6) both}
@keyframes nx70fade{from{opacity:0}to{opacity:1}}
@keyframes nx70type{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes nx70glitch{0%{transform:translate(-50%,-50%) translate(8px,0);opacity:0;filter:hue-rotate(90deg)}40%{transform:translate(-50%,-50%) translate(-6px,2px);opacity:.8}70%{transform:translate(-50%,-50%) translate(3px,-2px);opacity:1}100%{transform:translate(-50%,-50%);opacity:1;filter:none}}
.nx70-tools{flex:none;padding:8px 14px 0;display:flex;flex-direction:column;gap:8px}
.nx70-tools input{width:100%;box-sizing:border-box;border-radius:16px;border:1px solid rgba(255,255,255,.08);background:rgba(18,10,26,.75);color:#FFF;padding:11px 14px;font:700 16px "Plus Jakarta Sans",system-ui,sans-serif;outline:none}
.nx70-chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}
.nx70-chips::-webkit-scrollbar{display:none}
.nx70-chip{flex:none;border:1px solid rgba(255,255,255,.08);border-radius:999px;padding:7px 12px;font-weight:700;font-size:13px;color:#9CA3AF;background:rgba(18,10,26,.75)}
.nx70-chip.on{color:#FFF;background:linear-gradient(135deg,#8B5CF6,#EC4899);border-color:transparent}
.nx70-tools .nx70-tr{display:flex;gap:8px}
.nx70-tools .nx70-tr button{flex:1;border:1px solid rgba(255,255,255,.08);border-radius:999px;padding:10px;font-weight:800;color:#FFF;background:rgba(18,10,26,.75)}
.nx70-tools .nx70-tr button.pri{background:linear-gradient(135deg,#8B5CF6,#EC4899);border-color:transparent}
.nx70-fc{flex:none;display:flex;gap:12px;overflow-x:auto;padding:10px 16px 2px;scrollbar-width:none;-webkit-overflow-scrolling:touch;touch-action:pan-x;justify-content:flex-start}
.nx70-fc::-webkit-scrollbar{display:none}
.nx70-fi{flex:none;width:66px;border:0;background:none;color:#9CA3AF;padding:0;display:flex;flex-direction:column;align-items:center;gap:5px;font:800 9px/1.1 "Plus Jakarta Sans",system-ui,sans-serif;letter-spacing:.2px;text-shadow:0 0 8px rgba(139,92,246,.4);-webkit-touch-callout:none;user-select:none}
.nx70-fi i{display:block;width:52px;height:52px;border-radius:50%;border:2px solid rgba(255,255,255,.08);background-size:cover}
.nx70-fi.on{color:#FFF}
.nx70-fi.on i{border-color:#A78BFA;box-shadow:0 0 12px rgba(139,92,246,.6)}
.nx70-fi span{white-space:nowrap}
.nx70-bot{flex:none;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:8px 26px calc(env(safe-area-inset-bottom,0px) + 18px)}
.nx70-sh{width:82px;height:82px;border-radius:50%;border:4px solid #FFF;background:transparent;padding:0;justify-self:center;display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.nx70-sh i{width:66px;height:66px;border-radius:50%;background:#FFF;display:block}
.nx70-sh:active i{background:#A78BFA}
.nx70-bot .nx70-rb{justify-self:center}
.nx70-amt{position:absolute;left:0;right:0;bottom:0;z-index:4;background:rgba(18,10,26,.75);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-top:1px solid rgba(255,255,255,.08);border-radius:24px 24px 0 0;padding:18px 18px calc(env(safe-area-inset-bottom,0px) + 18px)}
.nx70-amt b{display:block;font-weight:800;font-size:17px;text-shadow:0 0 8px rgba(139,92,246,.4)}
.nx70-amt input{width:100%;margin:14px 0 6px;accent-color:#EC4899}
.nx70-amt .nx70-v{font-size:13px;color:#9CA3AF;display:flex;justify-content:space-between}
.nx70-amt button{margin-top:12px;width:100%;border:0;border-radius:999px;padding:12px;font-weight:800;color:#FFF;background:linear-gradient(135deg,#8B5CF6,#EC4899)}
#nx70-badge{position:fixed;left:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 30px);z-index:140;display:none;align-items:center;gap:8px;padding:7px 12px 7px 7px;border-radius:999px;background:rgba(18,10,26,.75);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.08);color:#FFF;font:800 13px "Plus Jakarta Sans",system-ui,sans-serif;text-shadow:0 0 8px rgba(139,92,246,.4);pointer-events:none}
#nx70-badge.on{display:flex}
#nx70-badge svg{width:26px;height:26px;transform:rotate(-90deg);flex:none}
#nx70-badge .bg{fill:none;stroke:rgba(255,255,255,.15);stroke-width:4}
#nx70-badge .fg{fill:none;stroke:#EC4899;stroke-width:4;stroke-linecap:round;transition:stroke-dashoffset .25s}
#nx70-badge span{white-space:nowrap;line-height:1.25;font-size:12px}
.nx70-cam [hidden]{display:none!important}
`;
  const st = document.createElement('style'); st.id = 'nx70-css'; st.textContent = css; document.head.appendChild(st);

  const FONTS = {
    cyber: { cls: 'nx70-f-cyber', label: 'CYBER' },
    block: { cls: 'nx70-f-block', label: 'BLOCK' },
    script: { cls: 'nx70-f-script', label: 'SCRIPT' },
    mono: { cls: 'nx70-f-mono', label: 'MONO' },
  };
  const FONT_CANVAS = {
    cyber: { font: '700 {px}px "Courier New", ui-monospace, monospace', color: '#C4B5FD', glow: '#8B5CF6', up: true, ls: 0.12 },
    block: { font: '900 {px}px Impact, "Arial Black", sans-serif', color: '#FFFFFF', glow: '#000000', up: true, ls: 0 },
    script: { font: 'italic 700 {px}px "Brush Script MT", "Segoe Script", cursive', color: '#F9A8D4', glow: '#EC4899', up: false, ls: 0 },
    mono: { font: '400 {px}px ui-monospace, Menlo, Consolas, monospace', color: '#FFFFFF', glow: '#000000', up: false, ls: 0 },
  };
  const FX = [{ id: 'solid', label: 'SOLID' }, { id: 'glow', label: 'GLOW BOX' }, { id: 'glass', label: 'GLASS' }, { id: 'vert', label: 'VERTICAL' }];
  const ANIMS = [{ id: 'none', label: 'NONE' }, { id: 'fade', label: 'FADE' }, { id: 'type', label: 'TYPE' }, { id: 'glitch', label: 'GLITCH' }];
  // filters: name, circle colours, CSS preview at strength t (0..1)
  const FILTERS = [
    { id: 'void', name: 'VOID', bg: 'linear-gradient(135deg,#0B0612,#9CA3AF 60%,#FFF)', css: t => `grayscale(${t}) contrast(${1 + 0.7 * t}) brightness(${1 - 0.1 * t})` },
    { id: 'neon', name: 'NEON PULSE', bg: 'linear-gradient(135deg,#22D3EE,#8B5CF6 50%,#EC4899)', css: t => `saturate(${1 + 0.5 * t}) hue-rotate(${-12 * t}deg) contrast(${1 + 0.1 * t})` },
    { id: 'glitch', name: 'GLITCH', bg: 'linear-gradient(135deg,#7C2D12,#F97316 50%,#FACC15)', css: t => `sepia(${0.25 * t}) saturate(${1 + 0.35 * t}) contrast(${1 + 0.05 * t})` },
    { id: 'echo', name: 'ECHO', bg: 'linear-gradient(135deg,#A78BFA,#FFFFFF 55%,#FDE68A)', css: t => `blur(${0.6 * t}px) brightness(${1 + 0.1 * t}) saturate(${1 - 0.1 * t})` },
    { id: 'raw', name: 'RAW', bg: 'linear-gradient(135deg,#374151,#9CA3AF)', css: () => 'none' },
  ];
  const FI = Object.fromEntries(FILTERS.map(f => [f.id, f]));

  const amounts = { void: 100, neon: 100, glitch: 100, echo: 100, raw: 100 };
  const cur = { filter: 'raw', text: null };       // active filter, and the text on the preview
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const clamp = v => v < 0 ? 0 : v > 255 ? 255 : v;
  const tick = () => new Promise(r => setTimeout(r, 0));
  const smooth = (a, b, x) => { const q = Math.min(1, Math.max(0, (x - a) / (b - a))); return q * q * (3 - 2 * q); };

  // ---------- pixel filters (background, in chunks so the screen keeps moving) ----------
  async function applyFilter(c, id, amt) {
    if (id === 'raw' || amt <= 0) return;
    const t = amt / 100, g = c.getContext('2d'), W = c.width, H = c.height;
    const img = g.getImageData(0, 0, W, H), d = img.data, src = new Uint8ClampedArray(d);
    let blur = null;
    if (id === 'echo') { // soft bloom: shrink, grow back (cheap blur that works everywhere)
      const sm = document.createElement('canvas'); sm.width = Math.max(1, W >> 3); sm.height = Math.max(1, H >> 3);
      sm.getContext('2d').drawImage(c, 0, 0, sm.width, sm.height);
      const bc = document.createElement('canvas'); bc.width = W; bc.height = H; const bg = bc.getContext('2d');
      bg.imageSmoothingQuality = 'high'; bg.drawImage(sm, 0, 0, W, H); blur = bg.getImageData(0, 0, W, H).data;
    }
    for (let y = 0; y < H; y++) {
      if (y % 48 === 47) await tick();
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        const r = src[i], gg = src[i + 1], b = src[i + 2];
        const L = 0.299 * r + 0.587 * gg + 0.114 * b;
        let nr = r, ng = gg, nb = b;
        if (id === 'void') {
          const v = clamp((L - 128) * 1.8 + 128);
          const th = (BAYER[((y & 3) << 2) | (x & 3)] + 0.5) / 16 * 255; // screentone: ordered dots in the mid-tones
          const dot = v < 45 ? 8 : v > 210 ? 246 : (v > th ? 236 : 18);
          const dx = x / W - 0.5, dy = y / H - 0.5, rr = Math.min(1, Math.sqrt(dx * dx + dy * dy) * 1.414);
          const vg = 1 - 0.75 * smooth(0.35, 1, rr);
          nr = ng = nb = dot * vg;
        } else if (id === 'neon') {
          const hi = Math.min(1, Math.max(0, (L - 140) / 100)), lo = Math.min(1, Math.max(0, (90 - L) / 90));
          nr = L + (r - L) * 1.4; ng = L + (gg - L) * 1.4; nb = L + (b - L) * 1.4;
          nr *= 1 + 0.12 * hi; nb *= 1 + 0.1 * hi; ng *= 1 - 0.1 * hi;   // magenta highlights
          nb *= 1 + 0.25 * lo; ng *= 1 + 0.05 * lo; nr *= 1 - 0.2 * lo;  // cyan shadows
          const rx = Math.max(0, x - 2), bx = Math.min(W - 1, x + 2);    // chromatic edge
          nr = nr * 0.6 + src[(y * W + rx) * 4] * 0.4; nb = nb * 0.6 + src[(y * W + bx) * 4 + 2] * 0.4;
        } else if (id === 'glitch') {
          const rx = Math.min(W - 1, x + 3), bx = Math.max(0, x - 2);
          nr = src[(y * W + rx) * 4]; nb = src[(y * W + bx) * 4 + 2];
          if (y % 3 === 2) { nr *= 0.78; ng = gg * 0.78; nb *= 0.78; }   // scanlines
          const n = (Math.random() - 0.5) * 26;                           // grain + warm tint
          nr += n + 10; ng += n + 4; nb += n - 6;
        } else if (id === 'echo') {
          const k = 0.45, bl = blur[i], bgv = blur[i + 1], bb = blur[i + 2];
          const sc = (a, q) => 255 - (255 - a) * (255 - q) / 255;
          nr = (r * (1 - k) + sc(r, bl) * k) * 1.06; ng = (gg * (1 - k) + sc(gg, bgv) * k) * 1.06; nb = (b * (1 - k) + sc(b, bb) * k) * 1.06;
        }
        d[i] = clamp(r + (nr - r) * t); d[i + 1] = clamp(gg + (ng - gg) * t); d[i + 2] = clamp(b + (nb - b) * t);
      }
    }
    g.putImageData(img, 0, 0);
  }

  // ---------- text: one drawing for the preview and the baked photo ----------
  function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function drawText(g, W, T) {
    const F = FONT_CANVAS[T.font] || FONT_CANVAS.cyber;
    const px = W * 0.09 * T.s, cx = T.x * W, cy = T.y * W;
    let lines = (T.text || '').split('\n');
    if (T.fx === 'vert') lines = [...(T.text || '').replace(/\s+/g, ' ')].map(ch => ch === ' ' ? '·' : ch.toUpperCase());
    if (F.up && T.fx !== 'vert') lines = lines.map(l => l.toUpperCase());
    g.save(); g.font = F.font.replace('{px}', px.toFixed(1)); g.textAlign = 'center'; g.textBaseline = 'middle';
    if ('letterSpacing' in g) g.letterSpacing = (F.ls * px).toFixed(1) + 'px';
    const lh = px * 1.12, H = lines.length * lh, Wd = Math.max(px, ...lines.map(l => g.measureText(l).width));
    if (T.fx === 'glow') { g.fillStyle = 'rgba(11,6,18,0.62)'; roundRect(g, cx - Wd / 2 - px * 0.35, cy - H / 2 - px * 0.2, Wd + px * 0.7, H + px * 0.4, px * 0.35); g.fill(); }
    lines.forEach((l, i) => {
      const y = cy - H / 2 + lh * (i + 0.5);
      if (T.fx === 'glass') { g.lineWidth = Math.max(2, px * 0.07); g.strokeStyle = '#FFFFFF'; g.strokeText(l, cx, y); g.fillStyle = 'rgba(255,255,255,0.14)'; g.fillText(l, cx, y); }
      else if (T.fx === 'vert') { g.lineWidth = px * 0.12; g.strokeStyle = '#000'; g.strokeText(l, cx, y); g.fillStyle = '#FFF'; g.fillText(l, cx, y); }
      else { g.shadowColor = F.glow; g.shadowBlur = px * 0.35; g.fillStyle = F.color; g.fillText(l, cx, y); g.shadowBlur = 0; }
    });
    g.restore();
  }

  // ---------- burst queue: capture is instant; processing and sending run behind the screen ----------
  const procQ = [], sendQ = []; let procRunning = false, inflight = 0;
  let total = 0, procN = 0, sentN = 0, failN = 0, lastErr = '', finalMsg = '', finalTimer = 0, firstFailToast = false;
  const haptic = () => { try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} };
  function badge() {
    let b = document.getElementById('nx70-badge');
    if (!b) { b = document.createElement('div'); b.id = 'nx70-badge'; b.innerHTML = '<svg viewBox="0 0 36 36"><circle class="bg" cx="18" cy="18" r="15"/><circle class="fg" cx="18" cy="18" r="15" stroke-dasharray="94.25" stroke-dashoffset="94.25"/></svg><span></span>'; (document.getElementById('app') || document.body).appendChild(b); }
    return b;
  }
  function paintBadge() {
    const b = badge(), fin = sentN + failN;
    if (!total) { b.classList.remove('on'); return; }
    b.classList.add('on');
    b.querySelector('.fg').style.strokeDashoffset = (94.25 * (1 - fin / total)).toFixed(2);
    const two = finalMsg ? [finalMsg, ''] : procN < total ? ['Processing', `${procN}/${total}…`] : ['Uploading', `${fin}/${total}…`];
    b.querySelector('span').innerHTML = two[0] + (two[1] ? '<br>' + two[1] : '');
  }
  function checkIdle() {
    if (procRunning || procQ.length || sendQ.length || inflight || !total) return;
    if (procN < total || sentN + failN < total) return;
    // everything in this burst is done: show the result briefly, then clear the counters
    finalMsg = failN ? `${sentN} sent · ${failN} not allowed` : `✓ ${sentN} sent`;
    paintBadge();
    try { if (window.NX67) { NX67.mine.at = 0; NX67.loadMine(true).then(() => NX67.paint()).catch(() => {}); } } catch (e) {}
    clearTimeout(finalTimer);
    finalTimer = setTimeout(() => { total = procN = sentN = failN = 0; finalMsg = ''; firstFailToast = false; paintBadge(); }, 1600);
  }
  function enqueue(job) { total++; finalMsg = ''; clearTimeout(finalTimer); procQ.push(job); paintBadge(); pumpProc(); }
  async function pumpProc() {
    if (procRunning) return; procRunning = true;
    while (procQ.length) {
      const j = procQ.shift();
      try {
        await applyFilter(j.canvas, j.filter, j.amount);
        if (j.text) drawText(j.canvas.getContext('2d'), j.canvas.width, j.text);
        const blob = await new Promise(r => j.canvas.toBlob(r, 'image/jpeg', 0.8));
        if (!blob) throw new Error('This photo could not be made');
        sendQ.push(blob);
      } catch (e) { failN++; lastErr = e.message || 'Could not make this photo'; }
      j.canvas.width = j.canvas.height = 1;   // free the frame
      procN++; paintBadge(); pumpSend();
    }
    procRunning = false; checkIdle();
  }
  function pumpSend() {
    while (inflight < 2 && sendQ.length) {
      const blob = sendQ.shift(); inflight++;
      (async () => {
        const f = new File([blob], 'quickl.jpg', { type: 'image/jpeg' });
        const up = await api('/upload', { raw: f, type: 'image/jpeg' });
        await api('/snap', { body: { image: up.url, caption: '', instant: 1 } });
        sentN++;
      })().catch(e => { failN++; lastErr = (e && e.message) || 'That photo did not go through'; if (!firstFailToast) { firstFailToast = true; toast(lastErr); } })
        .finally(() => { inflight--; paintBadge(); pumpSend(); checkIdle(); });
    }
  }

  // ---------- camera ----------
  N.open = function () {
    if (typeof S === 'undefined' || !S.me) return;
    if (document.querySelector('.nx70-cam')) return;
    let facing = 'user', stream = null, done = false, gen = 0, lastTap = {}, lpTimer = 0, lpFired = false;
    const el = document.createElement('div'); el.className = 'nx70-cam nxsv';
    el.innerHTML = `<div class="nx70-top"><button class="nx70-rb" data-x aria-label="Close">✕</button><span class="nx70-title">Quickl</span><button class="nx70-rb" data-flash aria-label="Flash">⚡</button></div>
      <div class="nx70-vf" data-vf><video playsinline muted autoplay></video><div class="nx70-vig" data-vig></div><div class="nx70-scan" data-scan></div><div class="nx70-fl" data-fl></div>
        <div class="nx70-txt nx70-hid" data-txt><span data-tt></span></div>
        <button class="nx70-aa" data-aa type="button">Aa</button>
        <div class="nx70-err" data-err><b>Camera is off</b><p data-em>Nexus needs your camera to take a Quickl.</p><button type="button" data-perm>Enable camera</button></div></div>
      <div class="nx70-tools" data-tools hidden>
        <input data-in maxlength="60" placeholder="Type something…" autocomplete="off">
        <div class="nx70-chips" data-fonts></div><div class="nx70-chips" data-fxs></div><div class="nx70-chips" data-ans></div>
        <div class="nx70-tr"><button type="button" data-rm>Remove</button><button type="button" class="pri" data-done>Done</button></div>
      </div>
      <div class="nx70-fc" data-fc></div>
      <div class="nx70-bot"><span></span><button class="nx70-sh" data-shut aria-label="Take photo"><i></i></button><button class="nx70-rb" data-flip aria-label="Switch camera">⟲</button></div>
      <div class="nx70-amt" data-amt hidden></div>`;
    (document.getElementById('app') || document.body).appendChild(el);
    el.nxBack = () => finish();
    const $ = s => el.querySelector(s);
    const vf = $('[data-vf]'), vid = el.querySelector('video'), err = $('[data-err]'), fl = $('[data-fl]');
    const txt = $('[data-txt]'), tt = $('[data-tt]'), aa = $('[data-aa]'), tools = $('[data-tools]'), inp = $('[data-in]');
    const size = () => { const s = Math.round(Math.max(200, Math.min(window.innerWidth * 0.9, window.innerHeight - 330))); vf.style.width = vf.style.height = s + 'px'; el.style.setProperty('--vf', s); return s; };
    size(); const onRes = () => { size(); placeText(); }; window.addEventListener('resize', onRes);
    const stop = () => { if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; };
    function finish() { if (done) return; done = true; stop(); window.removeEventListener('resize', onRes); el.remove(); paintRow(); }
    // (the burst keeps processing in the background after the camera closes)

    const showErr = e => {
      err.classList.add('show'); const m = el.querySelector('[data-em]');
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) m.textContent = 'This browser can’t open the camera.';
      else if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) m.textContent = 'Camera permission is blocked. Allow it, then try again.';
      else if (e && e.name === 'NotFoundError') m.textContent = 'No camera found on this device.';
      else m.textContent = 'Could not start the camera.';
    };
    async function start() {
      const my = ++gen; stop(); err.classList.remove('show');
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return showErr(null);
      let s;
      try { s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: facing }, width: { ideal: 1280 }, height: { ideal: 1280 } }, audio: false }); }
      catch (e) { return showErr(e); }
      if (done || my !== gen) { s.getTracks().forEach(t => t.stop()); return; }
      stream = s; vid.srcObject = stream; vid.classList.toggle('mir', facing === 'user'); vid.play().catch(() => {});
    }

    // flash, shutter feel (instant, not waiting for the photo to be made)
    function flashNow() {
      try { fl.animate([{ opacity: 0.85 }, { opacity: 0 }], { duration: 170, easing: 'ease-out' }); } catch (e) { fl.style.opacity = 0.85; setTimeout(() => fl.style.opacity = 0, 120); }
      try { $('[data-shut]').animate([{ transform: 'scale(.9)' }, { transform: 'scale(1)' }], { duration: 120 }); } catch (e) {}
    }
    function shoot() {
      if (done || !vid.videoWidth || err.classList.contains('show')) return;
      haptic(); flashNow();
      const vw = vid.videoWidth, vh = vid.videoHeight, side = Math.min(vw, vh), sx = (vw - side) / 2, sy = (vh - side) / 2;
      const out = Math.min(side, 1280); const c = document.createElement('canvas'); c.width = c.height = out;
      const g = c.getContext('2d');
      if (facing === 'user') { g.translate(out, 0); g.scale(-1, 1); }
      g.drawImage(vid, sx, sy, side, side, 0, 0, out, out); g.setTransform(1, 0, 0, 1, 0, 0);
      const amt = amounts[cur.filter];
      enqueue({ canvas: c, filter: cur.filter, amount: amt, text: cur.text ? { ...cur.text } : null });
    }

    // live preview of the filter (CSS approximation; the saved photo gets the real pixel pass)
    function paintPreview() {
      const f = FI[cur.filter], t = amounts[cur.filter] / 100;
      vid.style.filter = f.css(t);
      $('[data-vig]').style.opacity = cur.filter === 'void' ? (0.9 * t).toFixed(2) : 0;
      $('[data-scan]').style.opacity = cur.filter === 'glitch' ? (0.8 * t).toFixed(2) : 0;
      el.querySelectorAll('[data-f]').forEach(b => b.classList.toggle('on', b.dataset.f === cur.filter));
    }
    // filter carousel
    const fc = $('[data-fc]');
    fc.innerHTML = FILTERS.map(f => `<button class="nx70-fi" data-f="${f.id}" type="button"><i style="background:${f.bg}"></i><span>${f.name}</span></button>`).join('');
    const openAmt = id => {
      const box = $('[data-amt]'); const f = FI[id];
      box.hidden = false;
      box.innerHTML = `<b>${f.name} intensity</b><input type="range" min="0" max="100" step="1" value="${amounts[id]}" data-r><div class="nx70-v"><span>0%</span><span data-rv>${amounts[id]}%</span><span>100%</span></div><button type="button" data-ok>Done</button>`;
      const r = box.querySelector('[data-r]');
      r.oninput = () => { amounts[id] = +r.value; box.querySelector('[data-rv]').textContent = r.value + '%'; if (cur.filter === id) paintPreview(); };
      box.querySelector('[data-ok]').onclick = () => { box.hidden = true; paintPreview(); };
    };
    fc.querySelectorAll('[data-f]').forEach(b => {
      const id = b.dataset.f;
      b.addEventListener('pointerdown', () => { lpFired = false; clearTimeout(lpTimer); if (id === cur.filter) lpTimer = setTimeout(() => { lpFired = true; openAmt(id); }, 450); });
      b.addEventListener('pointerup', () => clearTimeout(lpTimer));
      b.addEventListener('pointercancel', () => clearTimeout(lpTimer));
      b.addEventListener('click', () => {
        if (lpFired) { lpFired = false; return; }
        const now = Date.now(); const dbl = id === cur.filter && now - (lastTap[id] || 0) < 350; lastTap[id] = now;
        if (dbl) return openAmt(id);
        cur.filter = id; paintPreview();
      });
    });
    paintPreview();

    // Aa text: type, pick font, effect and entry animation, drag and pinch on the preview
    const chips = (host, list, key, on) => { host.innerHTML = list.map(x => `<button class="nx70-chip ${cur.text && cur.text[key] === x.id ? 'on' : ''}" data-k="${x.id}" type="button">${x.label}</button>`).join(''); host.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { if (!cur.text) return; cur.text[key] = b.dataset.k; chips(host, list, key, on); placeText(); }); };
    const fontHost = $('[data-fonts]'), fxHost = $('[data-fxs]'), anHost = $('[data-ans]');
    const fontList = Object.keys(FONTS).map(k => ({ id: k, label: FONTS[k].label }));
    function openTools() {
      if (!cur.text) cur.text = { text: '', x: 0.5, y: 0.5, s: 1, font: 'cyber', fx: 'solid', anim: 'none' };
      tools.hidden = false; $('[data-fc]').hidden = true; aa.classList.add('on');
      inp.value = cur.text.text; inp.focus(); chips(fontHost, fontList, 'font'); chips(fxHost, FX, 'fx'); chips(anHost, ANIMS, 'anim'); placeText();
    }
    function closeTools(keep) {
      tools.hidden = true; $('[data-fc]').hidden = false; aa.classList.remove('on');
      if (!keep || !cur.text || !cur.text.text.trim()) cur.text = null;
      placeText(); if (cur.text) playAnim();
    }
    aa.onclick = () => (tools.hidden ? openTools() : closeTools(true));
    inp.oninput = () => { if (cur.text) { cur.text.text = inp.value; placeText(); } };
    $('[data-done]').onclick = () => closeTools(true);
    $('[data-rm]').onclick = () => { cur.text = null; inp.value = ''; closeTools(false); };
    function playAnim() {
      if (!cur.text || cur.text.anim === 'none') return;
      const cls = { fade: 'nx70-an-fade', type: 'nx70-an-type', glitch: 'nx70-an-glitch' }[cur.text.anim];
      txt.classList.remove('nx70-an-fade', 'nx70-an-type', 'nx70-an-glitch'); void txt.offsetWidth; txt.style.setProperty('--n', Math.max(1, (cur.text.text || '').length)); txt.classList.add(cls);
    }
    // the preview of the text on the frame (same font and effect names as the baked photo)
    function placeText() {
      if (!cur.text || !cur.text.text.trim()) { txt.classList.add('nx70-hid'); return; }
      const T = cur.text, s = size(), F = FONTS[T.font];
      txt.className = `nx70-txt ${F.cls} nx70-e-${T.fx === 'vert' ? 'vert' : T.fx}`;
      if (T.fx === 'glow') txt.classList.add('nx70-e-glow'); else if (T.fx === 'glass') txt.classList.add('nx70-e-glass');
      if (T.fx === 'vert') txt.classList.add('nx70-e-vert');
      txt.style.left = (T.x * 100) + '%'; txt.style.top = (T.y * 100) + '%';
      txt.style.fontSize = (s * 0.09) + 'px';
      txt.style.transform = `translate(-50%,-50%) scale(${T.s})`;
      tt.textContent = T.fx === 'vert' ? [...T.text.replace(/\s+/g, ' ')].map(ch => ch === ' ' ? '·' : ch).join('\n') : T.text;
    }
    // drag (one finger) and pinch (two)
    const ptrs = new Map(); let pinch0 = 0, s0 = 1;
    txt.addEventListener('pointerdown', e => { if (!cur.text) return; ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); txt.setPointerCapture(e.pointerId); if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y) || 1; s0 = cur.text.s; } e.preventDefault(); });
    txt.addEventListener('pointermove', e => {
      if (!cur.text || !ptrs.has(e.pointerId)) return;
      const prev = ptrs.get(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const rect = vf.getBoundingClientRect();
      if (ptrs.size === 1) { cur.text.x = Math.min(0.98, Math.max(0.02, cur.text.x + (e.clientX - prev.x) / rect.width)); cur.text.y = Math.min(0.98, Math.max(0.02, cur.text.y + (e.clientY - prev.y) / rect.height)); }
      else if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y) || 1; cur.text.s = Math.min(3, Math.max(0.5, s0 * d / pinch0)); }
      placeText();
    });
    const endPtr = e => { ptrs.delete(e.pointerId); };
    txt.addEventListener('pointerup', endPtr); txt.addEventListener('pointercancel', endPtr);

    // controls
    $('[data-x]').onclick = () => finish();
    $('[data-flip]').onclick = () => { facing = facing === 'user' ? 'environment' : 'user'; start(); };
    $('[data-flash]').onclick = e => { e.currentTarget.classList.toggle('on'); };
    $('[data-perm]').onclick = async () => { if (typeof nxpAskMedia === 'function') { try { await nxpAskMedia('cam'); } catch (x) {} } start(); };
    const shut = $('[data-shut]');
    shut.addEventListener('pointerdown', e => { e.preventDefault(); shoot(); });
    el.addEventListener('contextmenu', e => e.preventDefault());
    start();
  };
  function paintRow() { try { if (window.NX67) NX67.paint(); } catch (e) {} }

  // ---------- the corner button: "⚡ Quickl" in the same spot ----------
  function skinButton() {
    const b = document.getElementById('nxsnapfab'); if (!b) return;
    b.classList.add('nx70fab');
    b.onclick = () => N.open();
    const n = window.NXS && NXS.inbox ? NXS.inbox.length : 0;
    b.setAttribute('aria-label', 'Quickl camera'); b.title = n ? `${n} new Quickl post${n === 1 ? '' : 's'}` : 'Quickl camera';
    // the v67/v68 code rewrites this button's contents on its own repaints, so check what is on it now
    if (!b.querySelector('.nx70-lbl') || b.getAttribute('data-q70n') !== String(n)) { b.innerHTML = '<span class="nx70-lbl">⚡ Quickl</span>' + (n ? `<span class="bd">${n}</span>` : ''); b.setAttribute('data-q70n', String(n)); }
  }
  const oFab = window.nxcSnapFab;
  if (typeof oFab === 'function') window.nxcSnapFab = function (repaint) { const r = oFab.apply(this, arguments); try { skinButton(); } catch (e) { console.warn(e); } return r; };
  window.nxsTake = N.open;
  if (window.NX68) { NX68.take = N.open; try { NX68.fab && NX68.fab(); } catch (e) {} }
  skinButton();

  // ---------- Home row: the friends' posts are the Quickl feed ----------
  if (window.NX67) {
    const oH = NX67.html;
    NX67.html = function () {
      return String(oH.apply(this, arguments))
        .replace(/<span>Everyone's Snap-shots<\/span><button[^>]*nx69-link[^>]*>[\s\S]*?<\/button>/, '<span>Quickl · friends</span>')
        .replace(/Everyone's Snap-shots/g, 'Quickl · friends');
    };
    NX67.paint && NX67.paint();
  }

  // ---------- settings: the switch is for Quickl now (same key as v68, so the choice carries over) ----------
  const oSet = window.settingsSheet;
  if (typeof oSet === 'function') window.settingsSheet = function () {
    const r = oSet.apply(this, arguments);
    try {
      const inp = document.querySelector('#s68hide'); const lab = inp && inp.closest('label');
      if (lab) {
        lab.innerHTML = lab.innerHTML.replace('Hide Instants', 'Hide Quickl').replace("Hides the camera button and friends' instants on this phone", "Hides the Quickl button and friends' posts on this phone");
        const again = lab.querySelector('#s68hide'); if (again && window.NX68) again.onchange = e => NX68.setHidden(e.target.checked);
      }
    } catch (e) { console.warn(e); }
    return r;
  };
  N.freeBlobs = () => {};
})();
