/* Nexus v66 — Creator market (namespace NX66, CSS nx66-*). Members upload their own animation (GIF, PNG, WebP, MP4, WebM, up to 8 s).
   The server checks it (size, length, shape, a kid-safety check, and any logo the check can see). The Owner approves in the review queue.
   Approved decorations join the shop and sell for Parabits; the creator gets a share. Nexus marks its own small N on what it shows.
   The server decides everything that matters (who may upload, what passes, who can see it). This file only shows and asks. */
(function () {
  if (window.NX66) return;
  const N = window.NX66 = {};
  const css = document.createElement('style');
  css.textContent = `.nx66-deco{position:absolute;left:-12%;top:-12%;width:124%;height:124%;pointer-events:none;z-index:2;display:block;-webkit-mask-image:radial-gradient(circle closest-side,transparent 80%,#000 84%,#000 99%,transparent 100%);mask-image:radial-gradient(circle closest-side,transparent 80%,#000 84%,#000 99%,transparent 100%)}
.nx66-deco img,.nx66-deco video{width:100%;height:100%;object-fit:contain;display:block}
.nx66-stamp{position:absolute;right:3px;bottom:3px;font:700 9px/1 system-ui,sans-serif;color:#fff;background:#000a;border-radius:4px;padding:2px 3px;opacity:.8}
.nx66h{margin:18px 0 6px}
.nx66-prev{display:block;width:100%;max-height:220px;border-radius:12px;background:var(--bg3);object-fit:contain;margin:8px 0}
.nx66-card{border-radius:12px;background:var(--bg2);padding:10px;margin:8px 0;font-size:14px}
.nx66-card .nx66-st{font-size:12px;color:var(--dim);margin-top:4px}
.nx66-own{display:flex;gap:8px;align-items:flex-start;margin:12px 0;font-size:14px}
.nx66-row{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.nx66-row .btn{flex:1 1 auto;font-size:13px;padding:8px 10px}
.nx66-fl{font-size:12px;color:#fbbf24;margin-top:4px}
.nx66-sb{font-size:18px}`;
  document.head.appendChild(css);
  const tst = m => { try { toast(m); } catch (e) {} };
  const esc2 = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtB = n => n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
  const WORD = { pending: '⏳ Waiting for the Owner', flagged: '🚩 Held for the Owner', approved: '✅ Approved', rejected: '❌ Not allowed', removed: '🗑️ Taken down', withdrawn: 'Withdrawn' };
  const readURL = f => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(f); });

  // ---- analysis in the browser: sample still frames, look for a logo that sits still while the picture moves ----
  function lumOf(d) { const n = d.width * d.height, out = new Float32Array(n); for (let i = 0, j = 0; i < n; i++, j += 4) out[i] = d.data[j] * 0.3 + d.data[j + 1] * 0.59 + d.data[j + 2] * 0.11; return out; }
  function regionStat(frames, W, x0, y0, x1, y1) {
    let sd = 0, edge = 0, n = 0;
    for (let y = y0; y < y1; y += 2) for (let x = x0; x < x1; x += 2) {
      const i = y * W + x; let m = 0; for (const F of frames) m += F[i]; m /= frames.length;
      let v = 0; for (const F of frames) v += (F[i] - m) * (F[i] - m);
      sd += Math.sqrt(v / frames.length); if (x + 2 < x1) edge += Math.abs(frames[0][i] - frames[0][i + 2]); n++;
    }
    return { sd: n ? sd / n : 0, edge: n ? edge / n : 0 };
  }
  function cornerCheck(frames, W, H) {
    const bw = Math.floor(W * 0.22), bh = Math.floor(H * 0.22);
    const c = regionStat(frames, W, Math.floor(W * 0.3), Math.floor(H * 0.3), Math.floor(W * 0.7), Math.floor(H * 0.7));
    const spots = { 'top-left': [0, 0], 'top-right': [W - bw, 0], 'bottom-left': [0, H - bh], 'bottom-right': [W - bw, H - bh] };
    const out = [];
    for (const k of Object.keys(spots)) { const [x0, y0] = spots[k]; const r = regionStat(frames, W, x0, y0, x0 + bw, y0 + bh); if (c.sd > 8 && r.sd < 1.5 && r.edge > 8) out.push(k); }
    return out;
  }
  function loadVideo(f) { return new Promise((res, rej) => { const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; const u = URL.createObjectURL(f); v.onloadedmetadata = () => res({ v, u }); v.onerror = () => rej(new Error("Couldn't open that video")); v.src = u; }); }
  const seek = (v, t) => new Promise(res => { const done = () => { v.removeEventListener('seeked', done); res(); }; v.addEventListener('seeked', done); v.currentTime = Math.max(0, Math.min(t, v.duration - 0.05)); });
  async function analyseVideo(f) {
    const { v, u } = await loadVideo(f);
    const W = 320, H = Math.max(2, Math.round(320 * v.videoHeight / Math.max(1, v.videoWidth)));
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const cx = cv.getContext('2d', { willReadFrequently: true });
    const frames = [], jpgs = []; const dur = v.duration || 0;
    for (const k of [0.1, 0.35, 0.6, 0.9]) { await seek(v, dur * k); cx.drawImage(v, 0, 0, W, H); frames.push(lumOf(cx.getImageData(0, 0, W, H))); jpgs.push(cv.toDataURL('image/jpeg', 0.72)); }
    const flags = []; let flagPrev = '';
    const corners = frames.length >= 3 ? cornerCheck(frames, W, H) : [];
    if (corners.length) {
      const bw = Math.floor(W * 0.22), bh = Math.floor(H * 0.22); const spot = corners[0];
      const x0 = spot.includes('right') ? W - bw : 0, y0 = spot.includes('bottom') ? H - bh : 0;
      flags.push(`possible logo or watermark in the ${spot} corner (it stays still while the picture moves)`);
      const pc = document.createElement('canvas'); pc.width = bw; pc.height = bh; pc.getContext('2d').drawImage(cv, x0, y0, bw, bh, 0, 0, bw, bh); flagPrev = pc.toDataURL('image/jpeg', 0.8);
    }
    URL.revokeObjectURL(u);
    return { w: v.videoWidth, h: v.videoHeight, dur, frames: jpgs, flags, flagPrev, note: frames.length ? '' : '' };
  }
  function analyseImage(f) {
    return new Promise((res, rej) => { const img = new Image(); const u = URL.createObjectURL(f); img.onload = () => { res({ w: img.naturalWidth, h: img.naturalHeight, dur: 0, frames: [], flags: [], flagPrev: '', u }); }; img.onerror = () => { URL.revokeObjectURL(u); rej(new Error("That file isn't a picture")); }; img.src = u; });
  }

  // ---- the creator sheet: make one, see your creations ----
  N.open = async function () {
    const v = sheet('<h2>🎞️ Creator</h2><div id="nx66b"><p class="note">Loading…</p></div>'); v.style.zIndex = '300'; // above the shop
    let pick = null; // {file, w, h, dur, frames, flags, flagPrev, url}
    const paint = async () => {
      let d; try { d = await api('/v66/mine'); } catch (e) { v.querySelector('#nx66b').innerHTML = `<p class="note">${esc2(e.message)}</p>`; return; }
      let rev = null; try { rev = await api('/mod/v66/review'); } catch (e) { rev = null; }
      const c = d.cfg;
      const list = d.items.filter(i => i.status !== 'withdrawn').map(i => {
        const media = /^video\//.test(i.mime) ? `<video class="nx66-prev" src="${esc2(i.url)}" autoplay loop muted playsinline></video>` : `<img class="nx66-prev" src="${esc2(i.url)}" alt="">`;
        const extra = i.status === 'approved' ? (i.kind === 'decoration' ? ` · sold ${i.sold} · you earned ${i.earned} Parabits` : ' · selling comes in a later update') : '';
        const why = i.reason ? `<div class="nx66-st">${esc2(i.reason)}</div>` : '';
        const fl = i.flags && i.flags.length && i.status !== 'approved' ? `<div class="nx66-fl">${i.flags.map(esc2).join('<br>')}</div>` : '';
        const wd = ['pending', 'flagged', 'rejected'].includes(i.status) ? `<div class="nx66-row"><button class="btn sec" data-wd="${i.id}">Withdraw</button></div>` : '';
        return `<div class="nx66-card"><b>${esc2(i.name)}</b> <span class="nx66-st">${esc2(i.kind)} · ${i.price} Parabits</span>${media}<div class="nx66-st">${WORD[i.status] || esc2(i.status)}${esc2(extra)}</div>${fl}${why}${wd}</div>`;
      }).join('') || '<p class="sub">Nothing yet. Make your first one below.</p>';
      v.querySelector('#nx66b').innerHTML = `
        <p class="sub">Make a short animation and send it here. Nexus checks it, the Owner looks, then it can sell in the shop. Parabits only. You get ${c.creator_pct}% of each sale.</p>
        <p class="note">Up to ${c.max_sec} seconds · pictures up to ${c.img_mb} MB (GIF, PNG, WebP) · videos up to ${c.vid_mb} MB (MP4, WebM) · ${c.pending_max} waiting at a time · ${c.daily_max} a day</p>
        ${rev ? `<button class="btn full" id="nx66rev">👑 Review queue (${rev.waiting.length} waiting)</button>` : ''}
        <h4 class="nx66h">New creation</h4>
        <input type="file" id="nx66f" accept="image/gif,image/png,image/webp,video/mp4,video/webm" hidden>
        <button class="btn sec full" id="nx66pick">Pick a file</button>
        <div id="nx66pv"></div>
        <label class="f" for="nx66n">Name</label><input class="in" id="nx66n" maxlength="32" placeholder="Like Sunset Halo">
        <label class="f" for="nx66k">Type</label><select class="in" id="nx66k"><option value="decoration">Avatar decoration (a frame around your picture)</option><option value="banner">Profile banner</option><option value="intro">Intro clip (video)</option></select>
        <label class="f" for="nx66p">Price in Parabits (${c.min} to ${c.max})</label><input class="in" id="nx66p" inputmode="numeric" value="${Math.min(c.max, Math.max(c.min, 150))}">
        <label class="nx66-own"><input type="checkbox" id="nx66o"><span>This is my own work or free to use</span></label>
        <button class="btn full" id="nx66go" disabled>Send to the Owner</button>
        <p class="err" id="nx66e"></p>
        <h4 class="nx66h">Your creations</h4>${list}`;
      const $ = s => v.querySelector(s);
      const gate = () => { $('#nx66go').disabled = !(pick && $('#nx66o').checked); };
      $('#nx66o').onchange = gate;
      $('#nx66pick').onclick = () => $('#nx66f').click();
      $('#nx66f').onchange = async () => {
        const f = $('#nx66f').files[0]; $('#nx66f').value = ''; if (!f) return; const err = $('#nx66e'); err.textContent = '';
        if (!/^(image\/(gif|png|webp)|video\/(mp4|webm))$/.test(f.type)) { err.textContent = 'Pick a GIF, PNG, WebP, MP4 or WebM file'; return; }
        const isVid = /^video\//.test(f.type);
        if (isVid ? f.size > c.vid_mb * 1048576 : f.size > c.img_mb * 1048576) { err.textContent = isVid ? `Videos up to ${c.vid_mb} MB` : `Pictures up to ${c.img_mb} MB`; return; }
        $('#nx66pv').innerHTML = '<p class="note">Checking the file…</p>';
        try {
          const a = isVid ? await analyseVideo(f) : await analyseImage(f);
          pick = { file: f, ...a };
          if (!isVid && a.u) URL.revokeObjectURL(a.u);
          const secs = isVid ? (a.dur ? a.dur.toFixed(1) + ' s' : '') : '';
          if (isVid && a.dur > c.max_sec + 0.05) { pick = null; $('#nx66pv').innerHTML = ''; err.textContent = `Too long (${a.dur.toFixed(1)} s). ${c.max_sec} seconds is the most`; return; }
          $('#nx66pv').innerHTML = `${isVid ? `<video class="nx66-prev" src="${URL.createObjectURL(f)}" autoplay loop muted playsinline></video>` : `<img class="nx66-prev" src="${URL.createObjectURL(f)}" alt="">`}
            <div class="nx66-st">${a.w}×${a.h}${secs ? ' · ' + secs : ''} · ${fmtB(f.size)}${isVid ? '' : ' · GIF length is checked by Nexus when you send'}</div>
            ${a.flags.length ? `<div class="nx66-fl">🚩 ${esc2(a.flags[0])}. Nexus won't cover or remove it. The Owner will look first.</div>` : ''}`;
          if (!$('#nx66n').value) $('#nx66n').value = f.name.replace(/\.[a-z0-9]+$/i, '').slice(0, 32);
        } catch (e) { pick = null; $('#nx66pv').innerHTML = ''; err.textContent = e.message; }
        gate();
      };
      $('#nx66go').onclick = async () => {
        const err = $('#nx66e'); err.textContent = '';
        const name = ($('#nx66n').value || '').trim(); const kind = $('#nx66k').value; const price = Number($('#nx66p').value);
        if (!pick) return err.textContent = 'Pick a file first';
        if (name.length < 3) return err.textContent = 'Name: at least 3 letters';
        if (!(price >= c.min && price <= c.max)) return err.textContent = `Price: ${c.min} to ${c.max} Parabits`;
        if (!$('#nx66o').checked) return err.textContent = 'Tick the box: this is your own work or free to use';
        const btn = $('#nx66go'); btn.textContent = 'Sending…'; btn.disabled = true;
        try {
          const data = await readURL(pick.file);
          const r = await api('/v66/submit', { body: { name, kind, price, own: true, data, frames: pick.frames, flags: pick.flags, flag_preview: pick.flagPrev } });
          tst(r.item.status === 'flagged' ? 'Held for the Owner' : 'Sent to the Owner ✅');
          pick = null; await paint();
          const e2 = v.querySelector('#nx66e'); if (e2) e2.textContent = r.msg;
        } catch (e) { err.textContent = e.message; btn.textContent = 'Send to the Owner'; btn.disabled = false; }
      };
      v.querySelectorAll('[data-wd]').forEach(b => b.onclick = async () => { if (!(await NXUI.confirm('Withdraw this? It will not be checked any further.'))) return; try { await api('/v66/withdraw', { body: { id: +b.dataset.wd } }); tst('Withdrawn'); } catch (e) { tst(e.message); } await paint(); });
      const rb = $('#nx66rev'); if (rb) rb.onclick = () => N.openReview();
    };
    paint();
  };

  // ---- the Owner's review queue: preview, who uploaded it, the flags, then approve / reject / take down ----
  N.openReview = async function () {
    const v = sheet('<h2>👑 Creator review</h2><div id="nx66r"><p class="note">Loading…</p></div>'); v.style.zIndex = '300';
    const paint = async () => {
      let d; try { d = await api('/mod/v66/review'); } catch (e) { v.querySelector('#nx66r').innerHTML = `<p class="note">${esc2(e.message)}</p>`; return; }
      const card = (i, live) => {
        const media = /^video\//.test(i.mime) ? `<video class="nx66-prev" src="${esc2(i.url)}" autoplay loop muted playsinline></video>` : `<img class="nx66-prev" src="${esc2(i.url)}" alt="">`;
        const fp = i.flag_url ? `<img class="nx66-prev" src="${esc2(i.flag_url)}" alt="suspected corner" style="max-height:90px">` : '';
        const info = `<div class="nx66-st">${esc2(i.kind)} · ${i.price} Parabits · by ${esc2(i.uploader)} · ${i.w}×${i.h}${i.dur ? ' · ' + i.dur.toFixed(1) + ' s' : ''} · ${fmtB(i.size)}${i.reports ? ' · reported ' + i.reports + '×' : ''}</div>
          <div class="nx66-st">${esc2(i.fit)}</div>${i.flags.length ? `<div class="nx66-fl">🚩 ${i.flags.map(esc2).join('<br>🚩 ')}</div>` : ''}${fp}`;
        const acts = live
          ? `<div class="nx66-row"><button class="btn red" data-rm="${i.id}">Take down</button></div>`
          : `<div class="nx66-row"><button class="btn" data-ok="${i.id}">Approve</button></div>
             <div class="nx66-row"><button class="btn sec" data-no="${i.id}" data-why="Has someone else's logo or watermark">Someone else's logo</button><button class="btn sec" data-no="${i.id}" data-why="Not allowed for our young users">Not for kids</button><button class="btn sec" data-no="${i.id}" data-why="Not good enough to sell">Not good enough</button></div>`;
        return `<div class="nx66-card"><b>${esc2(i.name)}</b>${media}${info}${acts}</div>`;
      };
      const cnt = d.counts || {};
      v.querySelector('#nx66r').innerHTML = `<p class="sub">Only you see these until you approve. Nexus adds its own N to items it shows. Nexus never covers or removes someone else's mark; you decide.</p>
        <p class="note">Waiting ${(d.waiting || []).length} · live ${cnt.approved || 0} · rejected ${cnt.rejected || 0} · taken down ${cnt.removed || 0}</p>
        <h4 class="nx66h">Waiting for a look</h4>${(d.waiting || []).map(i => card(i, false)).join('') || '<p class="sub">Nothing waiting.</p>'}
        <h4 class="nx66h">Live now</h4>${(d.live || []).map(i => card(i, true)).join('') || '<p class="sub">Nothing live yet.</p>'}`;
      v.querySelectorAll('[data-ok]').forEach(b => b.onclick = async () => { try { await api('/mod/v66/decide', { body: { id: +b.dataset.ok, action: 'approve' } }); tst('Approved ✅'); } catch (e) { tst(e.message); } await paint(); });
      v.querySelectorAll('[data-no]').forEach(b => b.onclick = async () => { try { await api('/mod/v66/decide', { body: { id: +b.dataset.no, action: 'reject', reason: b.dataset.why } }); tst('Rejected'); } catch (e) { tst(e.message); } await paint(); });
      v.querySelectorAll('[data-rm]').forEach(b => b.onclick = async () => { if (!(await NXUI.confirm('Take this down? It comes off everyone\u2019s avatar too.'))) return; try { await api('/mod/v66/decide', { body: { id: +b.dataset.rm, action: 'remove', reason: 'Taken down by the Owner' } }); tst('Taken down'); } catch (e) { tst(e.message); } await paint(); });
    };
    paint();
  };

  // ---- Owner Dashboard panel: how many are waiting, and the way in ----
  N.ownerPanel = async function (el) {
    if (!el) return;
    try { const d = await api('/mod/v66/review'); el.innerHTML = `<p class="note">${(d.waiting || []).length} waiting for a look · ${(d.counts || {}).approved || 0} live</p><button class="btn sec full" id="nx66ov">Open the review queue</button>`; el.querySelector('#nx66ov').onclick = () => N.openReview(); }
    catch (e) { el.textContent = ''; }
  };

  // ---- shop hooks: a Creator button in the shop header; approved decorations render on the avatar with the N mark ----
  function shopBtn() {
    const h = document.querySelector('.nxps-shop .nxhd'); if (!h || h.querySelector('.nx66-sb')) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'ib nx66-sb'; b.setAttribute('aria-label', 'Creator'); b.textContent = '🎞️';
    b.onclick = () => N.open(); h.appendChild(b);
  }
  const os = window.nxpsOpenStore;
  if (typeof os === 'function') window.nxpsOpenStore = function () { const r = os.apply(this, arguments); try { shopBtn(); } catch (e) {} return r; };
  const od = window.nxpsDeco;
  if (typeof od === 'function') window.nxpsDeco = function (id, size) {
    if (typeof id === 'string' && id.indexOf('cx_') === 0) { const it = (typeof nxpsItem === 'function' && nxpsItem(id)) || null; if (!it || !it.url) return '';
      const vid = /^video\//.test(it.mime || '');
      return `<span class="nx66-deco">${vid ? `<video src="${esc2(it.url)}" autoplay loop muted playsinline></video>` : `<img src="${esc2(it.url)}" alt="">`}<b class="nx66-stamp">N</b></span>`; }
    return od.apply(this, arguments);
  };
  const oi = window.nxpsItemSheet;
  if (typeof oi === 'function') window.nxpsItemSheet = function (id) {
    const r = oi.apply(this, arguments);
    if (typeof id === 'string' && id.indexOf('cx_') === 0) setTimeout(() => {
      const sh = document.querySelector('.nxps-sheet'); if (!sh || sh.querySelector('.nx66-rep')) return;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn sec full nx66-rep'; b.style.marginTop = '8px'; b.textContent = '🚩 Report this item';
      sh.appendChild(b);
      b.onclick = async () => { const it = nxpsItem(id) || {}; try { await api('/v66/report', { body: { id: Number(String(id).slice(3)) } }); } catch (e) {} if (it.by && typeof reportSheet === 'function') { reportSheet(it.by); const vs = document.querySelectorAll('.veil'); if (vs.length) vs[vs.length - 1].style.zIndex = '300'; } else tst('Thanks. The Owner will look at this one.'); };
    }, 0);
    return r;
  };
})();
