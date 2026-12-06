/* Nexus v69 — Instants, second pass (namespace NX69, CSS nx69-*). Built from the Instagram Instants screen recording (paradox_instants_reference.mp4).
   Camera: dark screen, "Instants" at the top, a squircle preview, flash left / big white shutter centre / flip right.
   Sent instants: your own list "Your instants" (3 columns of squircle photos, sections Past 24 hours / This week / by month,
   a red heart with the count of hearts from friends, and a short age label). You see only your own photos there.
   Friends' instants: the viewer keeps Report and the one-view rule; a heart button is added (friends only).
   Friends only, photos never downloadable, the kid-safety check runs on the server before anyone can see a photo (unchanged from v68).
   Age rules are untouched (server and client). */
(function () {
  if (window.NX69) return; const N = window.NX69 = {};
  const css = `
.nx69-sq{position:relative;border-radius:36%;overflow:hidden;background:#15131c;}
.nx69-cam{position:fixed;inset:0;z-index:125;background:#000;color:#fff;display:flex;flex-direction:column;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:manipulation;animation:nxcIn .18s ease}
.nx69-top{display:flex;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 6px;flex:none}
.nx69-title{font-weight:800;font-size:19px;letter-spacing:.2px}
.nx69-rb{width:40px;height:40px;border-radius:50%;border:0;padding:0;background:#ffffff1f;color:#fff;font-size:18px;display:flex;align-items:center;justify-content:center;flex:none}
.nx69-mid{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}
.nx69-cam .nx69-sq video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.nx69-cam .nx69-sq video.mir{transform:scaleX(-1)}
.nx69-fl{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .12s}
.nx69-err{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px;text-align:center;background:#15131c;font-size:15px}
.nx69-err.show{display:flex}.nx69-err b{font-size:18px}.nx69-err p{margin:0;opacity:.7;font-size:14px}
.nx69-err button{border:0;border-radius:999px;padding:10px 18px;font-weight:800;color:#fff;background:linear-gradient(135deg,#8B5CF6,#EC4899)}
.nx69-bot{flex:none;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:14px 26px calc(env(safe-area-inset-bottom,0px) + 22px)}
.nx69-bot .nx69-rb{justify-self:center;width:52px;height:52px;font-size:22px}
.nx69-bot .nx69-rb.on{background:linear-gradient(135deg,#FACC15,#F97316);color:#111}
.nx69-sh{width:82px;height:82px;border-radius:50%;border:4px solid #fff;background:transparent;padding:0;justify-self:center;display:flex;align-items:center;justify-content:center;transition:transform .1s}
.nx69-sh i{width:66px;height:66px;border-radius:50%;background:#fff;display:block}
.nx69-sh:active{transform:scale(.92)}
.nx69-hh{display:flex;align-items:center;justify-content:space-between;gap:8px}
.nx69-link{border:0;background:none;color:#a78bfa;font-weight:800;font-size:13px;padding:4px 2px;white-space:nowrap}
.nx69-my{position:fixed;inset:0;z-index:126;background:#000;color:#fff;display:flex;flex-direction:column;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;animation:nxcIn .18s ease}
.nx69-mh{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 8px;flex:none}
.nx69-mh .nx69-title{flex:1;text-align:center;font-size:17px}
.nx69-mb{flex:1;min-height:0;overflow-y:auto;padding:4px 14px 110px;-webkit-overflow-scrolling:touch}
.nx69-sec{padding:14px 2px 8px}
.nx69-sec b{display:block;font-size:17px;font-weight:800}
.nx69-sec small{display:block;opacity:.6;font-size:13px;margin-top:2px}
.nx69-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.nx69-tile{position:relative;aspect-ratio:1/1;border:0;padding:0;border-radius:36%;overflow:hidden;background:#1c1a24;color:#fff;-webkit-touch-callout:none}
.nx69-tile .nx69-img{position:absolute;inset:0;display:block}
.nx69-tile img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;-webkit-user-drag:none}
.nx69-tile .nx69-hrt{position:absolute;top:14%;right:12%;font-size:12px;font-weight:800;color:#ff3b5c;text-shadow:0 1px 4px #000a;display:flex;align-items:center;gap:3px}
.nx69-tile .nx69-age{position:absolute;left:12%;bottom:12%;font-size:12px;font-weight:700;text-shadow:0 1px 4px #000c}
.nx69-pill{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 24px);border:0;border-radius:999px;padding:13px 22px;font-weight:800;font-size:15px;color:#fff;background:#2a2735;box-shadow:0 8px 24px #000a;z-index:2;white-space:nowrap}
.nx69-empty{text-align:center;opacity:.7;margin-top:40px;font-size:15px;padding:0 20px}
.nx69-vw{position:fixed;inset:0;z-index:132;background:#000;color:#fff;display:flex;flex-direction:column;align-items:center;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;animation:nxcIn .18s ease}
.nx69-vw .nx69-sq{width:min(84vw,56vh);height:min(84vw,56vh);margin-top:14px;flex:none;border-radius:36%}
.nx69-vw .nx69-sq img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;-webkit-user-drag:none}
.nx69-vw .nx69-cap{margin-top:14px;font-weight:800;font-size:17px;text-align:center;padding:0 22px}
.nx69-vw .nx69-info{margin-top:12px;text-align:center;font-size:14px;opacity:.85;padding:0 20px;max-height:22vh;overflow:auto}
.nx69-vw .nx69-acts{margin-top:auto;display:flex;gap:10px;padding:12px 16px calc(env(safe-area-inset-bottom,0px) + 16px);width:100%;box-sizing:border-box}
.nx69-vw .nx69-acts button{flex:1;border:0;border-radius:999px;padding:13px 16px;font-weight:800;font-size:15px;color:#fff;background:#2a2735}
.nx69-vw .nx69-acts button.red{background:#ef4444}
.nx69-pv{position:relative;width:min(70vw,300px);aspect-ratio:1/1;margin:0 auto;border-radius:36%;overflow:hidden;background:#000}
.nx69-pv img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;-webkit-user-drag:none}
.nx69-sheetpv{display:block}
.nx67-v .ph img.nx69-pic{border-radius:36%;aspect-ratio:1/1;width:min(84vw,56vh);height:auto;max-width:none;max-height:none;object-fit:cover}
.nx67-v .re .nx69-heart{color:#ff3b5c;font-size:30px;line-height:1}
.nx67-v .re .nx69-heart.on{text-shadow:0 0 14px #ff3b5ccc;transform:scale(1.12)}
.nx69-chips{display:flex;flex-wrap:wrap;gap:6px}
`;
  const st = document.createElement('style'); st.id = 'nx69-css'; st.textContent = css; document.head.appendChild(st);

  const DAY = 864e5;
  const blobs = new Map(); // id -> object URL of your own picture (revoked when the screen closes)
  const q = []; let qBusy = 0;
  const ageShort = t => { const s = Math.max(0, (Date.now() - t) / 1000); if (s < 60) return Math.floor(s) + 's'; if (s < 3600) return Math.floor(s / 60) + 'm'; if (s < 86400) return Math.floor(s / 3600) + 'h'; return Math.floor(s / 86400) + 'd'; };
  const monthOf = t => new Date(t).toLocaleString('en-US', { month: 'long', year: 'numeric' });

  // your own picture: fetched with your login, shown as a blob (no link, no download)
  function loadOwn(id, cb) {
    if (blobs.has(id)) return cb(blobs.get(id));
    q.push({ id, cb }); pump();
  }
  function pump() {
    while (qBusy < 3 && q.length) {
      const job = q.shift(); qBusy++;
      (async () => {
        try {
          const r = await fetch(`/api/snap/mine/${job.id}/file`, { cache: 'no-store', credentials: 'same-origin', headers: S.token ? { authorization: 'Bearer ' + S.token } : {} });
          if (!r.ok) throw new Error('gone');
          const u = URL.createObjectURL(await r.blob()); blobs.set(job.id, u); job.cb(u);
        } catch (e) { job.cb(null); }
        qBusy--; pump();
      })();
    }
  }
  function freeBlobs() { blobs.forEach(u => URL.revokeObjectURL(u)); blobs.clear(); }

  // ---------- camera ----------
  N.camera = function () {
    return new Promise(resolve => {
      let facing = 'user', flash = false, torchOk = false, stream = null, done = false, busy = false, gen = 0;
      const el = document.createElement('div'); el.className = 'nx69-cam';
      el.innerHTML = `<div class="nx69-top"><button class="nx69-rb" data-x aria-label="Close">✕</button><span class="nx69-title">Instants</span><button class="nx69-rb" data-mine aria-label="Your instants">▦</button></div>
        <div class="nx69-mid"><div class="nx69-sq" data-sq><video playsinline muted autoplay></video><div class="nx69-fl" data-fl></div>
          <div class="nx69-err" data-err><b>Camera is off</b><p data-em>Nexus needs your camera to take an instant.</p><button type="button" data-perm>Enable camera</button></div></div></div>
        <div class="nx69-bot"><button class="nx69-rb" data-flash aria-label="Flash">⚡</button><button class="nx69-sh" data-shut aria-label="Take photo"><i></i></button><button class="nx69-rb" data-flip aria-label="Switch camera">⟲</button></div>`;
      app.appendChild(el);
      const sq = el.querySelector('[data-sq]'), vid = el.querySelector('video'), fl = el.querySelector('[data-fl]'), err = el.querySelector('[data-err]');
      const size = () => { const s = Math.max(200, Math.min(window.innerWidth * 0.86, window.innerHeight - 230)); sq.style.width = sq.style.height = Math.round(s) + 'px'; };
      size(); const onRes = () => size(); window.addEventListener('resize', onRes);
      const stop = () => { if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; };
      const finish = v => { if (done) return; done = true; stop(); window.removeEventListener('resize', onRes); el.remove(); resolve(v); };
      el.nxBack = () => finish(null);
      const showErr = e => {
        err.classList.add('show'); const m = el.querySelector('[data-em]');
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) m.textContent = 'This browser can’t open the camera.';
        else if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) m.textContent = 'Camera permission is blocked. Allow it, then try again.';
        else if (e && e.name === 'NotFoundError') m.textContent = 'No camera found on this device.';
        else m.textContent = 'Could not start the camera.';
      };
      const start = async () => {
        const my = ++gen; stop(); err.classList.remove('show');
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return showErr(null);
        let s;
        try { s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: facing }, width: { ideal: 1280 }, height: { ideal: 1280 } }, audio: false }); }
        catch (e) { return showErr(e); }
        if (done || my !== gen) { s.getTracks().forEach(t => t.stop()); return; }
        stream = s; vid.srcObject = stream; vid.classList.toggle('mir', facing === 'user'); vid.play().catch(() => {});
        const tr = stream.getVideoTracks()[0]; let caps = {}; try { caps = tr.getCapabilities ? tr.getCapabilities() : {}; } catch (e) {}
        torchOk = !!caps.torch;
      };
      const flashFx = async () => {
        if (!flash || (facing !== 'user' && torchOk)) return;
        fl.style.opacity = 1; await new Promise(r => setTimeout(r, 240)); fl.style.opacity = 0;
      };
      const capture = async () => {
        if (busy || done || !vid.videoWidth || err.classList.contains('show')) return;
        busy = true; try { await flashFx(); } catch (e) {}
        const vw = vid.videoWidth, vh = vid.videoHeight, side = Math.min(vw, vh), sx = (vw - side) / 2, sy = (vh - side) / 2;
        const out = Math.min(side, 1080); const c = document.createElement('canvas'); c.width = c.height = out;
        const g = c.getContext('2d');
        if (facing === 'user') { g.translate(out, 0); g.scale(-1, 1); }
        g.drawImage(vid, sx, sy, side, side, 0, 0, out, out);
        const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.92));
        if (!blob) { busy = false; return; }
        const f = new File([blob], 'nexus-instant.jpg', { type: 'image/jpeg' }); f.nxCamera = true;
        finish({ file: f });
      };
      el.querySelector('[data-x]').onclick = () => finish(null);
      el.querySelector('[data-mine]').onclick = () => finish({ mine: true });
      el.querySelector('[data-shut]').onclick = capture;
      el.querySelector('[data-flip]').onclick = () => { if (busy) return; facing = facing === 'user' ? 'environment' : 'user'; start(); };
      el.querySelector('[data-flash]').onclick = e => {
        flash = !flash; e.currentTarget.classList.toggle('on', flash);
        const tr = stream && stream.getVideoTracks()[0]; if (tr && torchOk && facing !== 'user') tr.applyConstraints({ advanced: [{ torch: flash }] }).catch(() => {});
      };
      el.querySelector('[data-perm]').onclick = async () => {
        if (typeof nxpAskMedia === 'function') { try { await nxpAskMedia('cam'); } catch (e) {} }
        start();
      };
      el.addEventListener('contextmenu', e => e.preventDefault());
      start();
    });
  };

  // ---------- send sheet (after the shot): one line of text, friends, Send ----------
  N.take = async function () {
    if (typeof S === 'undefined' || !S.me) return;
    const r = await N.camera(); if (!r) return;
    if (r.mine) return N.mine();
    if (!r.file) return;
    const u = URL.createObjectURL(r.file);
    let friends = [];
    try { friends = await NX68.friends(); } catch (e) { friends = []; }
    const picked = new Set(); let all = true;
    const v = sheet(`<h2>📸 New instant</h2>
      <div class="nx69-pv"><img src="${u}" alt="" draggable="false"><button class="nx67-tt" id="nx69tt" type="button">Tap to add text</button><div class="nx67-cv" id="nx69cv"></div></div>
      <input class="in" id="nx69cap" maxlength="120" placeholder="One line of text (optional)" style="margin-top:10px">
      <div class="nx68-rc" id="nx69rc"><button class="nx68-chip on" data-all type="button">All friends</button>${friends.map(f => `<button class="nx68-chip" data-f="${f.id}" type="button">${esc(f.name)}</button>`).join('')}</div>
      <p class="note">Friends only · they can see it once · it can’t be saved · gone after 24 h if nobody opens it.</p>
      <div class="err" id="nx69err"></div><button class="btn full" id="nx69go">${friends.length ? 'Send to friends' : 'Send'}</button>`, () => URL.revokeObjectURL(u));
    const cap = v.querySelector('#nx69cap'), tt = v.querySelector('#nx69tt'), cv = v.querySelector('#nx69cv'), err = v.querySelector('#nx69err'), go = v.querySelector('#nx69go');
    tt.onclick = () => cap.focus();
    cap.oninput = () => { cv.textContent = cap.value; tt.style.display = cap.value ? 'none' : ''; };
    const paintChips = () => v.querySelectorAll('[data-f]').forEach(b => b.classList.toggle('on', picked.has(+b.dataset.f)));
    v.querySelector('[data-all]').onclick = () => { all = true; picked.clear(); v.querySelector('[data-all]').classList.add('on'); paintChips(); err.textContent = ''; };
    v.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
      const id = +b.dataset.f; if (picked.has(id)) picked.delete(id); else picked.add(id);
      all = picked.size === 0; v.querySelector('[data-all]').classList.toggle('on', all); paintChips(); err.textContent = '';
    });
    go.onclick = async () => {
      if (!all && !picked.size) { err.textContent = 'Pick at least one friend'; return; }
      go.disabled = true; go.textContent = 'Sending…'; err.textContent = '';
      try {
        const url = await uploadImage(r.file, 1440);
        const body = { image: url, caption: cap.value.trim(), instant: 1 };
        if (!all) body.to = [...picked];
        const d = await api('/snap', { body });
        v.close(); toast(`Instant sent to ${d.sent} friend${d.sent === 1 ? '' : 's'} 📸`);
        if (window.NX67) { NX67.mine.at = 0; NX67.loadMine(true).then(() => NX67.paint()).catch(() => {}); }
        N.dirty = true;
      } catch (x) { err.textContent = x.message; go.disabled = false; go.textContent = 'Try again'; }
    };
  };
  if (window.NX68) { NX68.take = N.take; NX68.fab && NX68.fab(); }
  window.nxsTake = N.take;

  // ---------- Your instants: your own sent instants (only you see this list) ----------
  let myEl = null;
  N.mine = async function () {
    if (myEl) return;
    const el = document.createElement('div'); el.className = 'nx69-my'; myEl = el; app.appendChild(el);
    const close = () => { freeBlobs(); myEl = null; el.remove(); };
    el.innerHTML = `<div class="nx69-mh"><button class="nx69-rb" data-back aria-label="Back">‹</button><span class="nx69-title">Your instants</span><button class="nx69-rb" data-cam aria-label="New instant">▦</button></div>
      <div class="nx69-mb" data-body><p class="nx69-empty">Loading…</p></div>
      <button class="nx69-pill" data-new>📸 New instant</button>`;
    el.querySelector('[data-back]').onclick = close;
    el.querySelector('[data-new]').onclick = () => { close(); N.take(); };
    el.querySelector('[data-cam]').onclick = () => { close(); N.take(); };
    el.nxBack = close;
    el.addEventListener('contextmenu', e => e.preventDefault());
    let list = [];
    try { const d = await api('/snaps/mine'); list = d.snaps || []; } catch (e) { list = null; }
    if (!myEl || myEl !== el) return;
    const body = el.querySelector('[data-body]');
    if (list === null) { body.innerHTML = '<p class="nx69-empty">Could not load your instants right now.</p>'; return; }
    if (!list.length) { body.innerHTML = '<p class="nx69-empty">No instants yet. Your instants show here for a year, so you can look back at them. Only you can see this list.</p>'; return; }
    const now = Date.now();
    const secs = [{ key: 'day', title: 'Past 24 hours', sub: 'Available for people to view', items: [] }, { key: 'week', title: 'This week', sub: '', items: [] }];
    const months = new Map();
    list.forEach(s => {
      if (now - s.created_at < DAY) secs[0].items.push(s);
      else if (now - s.created_at < 7 * DAY) secs[1].items.push(s);
      else { const k = monthOf(s.created_at); if (!months.has(k)) months.set(k, { key: k, title: k, sub: '', items: [] }); months.get(k).items.push(s); }
    });
    const all = [...secs, ...months.values()].filter(x => x.items.length);
    body.innerHTML = all.map(sec => `<div class="nx69-sec"><b>${esc(sec.title)}</b>${sec.sub ? `<small>${esc(sec.sub)}</small>` : ''}</div>
      <div class="nx69-grid">${sec.items.map(s => `<button class="nx69-tile" data-id="${s.id}" aria-label="Your instant, ${ageShort(s.created_at)} ago"><span class="nx69-img" data-img="${s.id}"></span><span class="nx69-hrt">♥ ${s.hearts || 0}</span><span class="nx69-age">${ageShort(s.created_at)}</span></button>`).join('')}</div>`).join('');
    const byId = new Map(list.map(s => [String(s.id), s]));
    body.querySelectorAll('[data-img]').forEach(span => {
      const id = +span.dataset.img;
      loadOwn(id, u => { if (!u || !span.isConnected) return; const im = document.createElement('img'); im.alt = ''; im.draggable = false; im.src = u; span.appendChild(im); });
    });
    body.querySelectorAll('[data-id]').forEach(b => b.onclick = () => N.mineView(byId.get(b.dataset.id), close));
  };

  // one of your own instants, full screen: who saw it, hearts, delete
  N.mineView = function (s, closeAll) {
    if (!s) return;
    const v = document.createElement('div'); v.className = 'nx69-vw'; app.appendChild(v);
    const close = () => { v.remove(); };
    v.nxBack = close;
    v.addEventListener('contextmenu', e => e.preventDefault());
    const viewers = (s.viewers || []).map(x => `<div>👁 ${esc(x.display_name)}${x.at ? ' · ' + (typeof ago === 'function' ? ago(x.at) : '') : ''}</div>`).join('') || '<div>Nobody has seen it yet</div>';
    v.innerHTML = `<div class="nx69-mh" style="width:100%;box-sizing:border-box"><button class="nx69-rb" data-x aria-label="Close">✕</button><span class="nx69-title" style="flex:1;text-align:center;font-size:16px">${typeof ago === 'function' ? esc(ago(s.created_at)) : ''}</span><span style="width:40px"></span></div>
      <div class="nx69-sq" data-ph><i class="nxv-spin" style="position:absolute;left:50%;top:50%"></i></div>
      ${s.caption ? `<div class="nx69-cap">${esc(s.caption)}</div>` : ''}
      <div class="nx69-info">${s.hearts ? `♥ ${s.hearts} ${s.hearts === 1 ? 'heart' : 'hearts'}<br>` : ''}${viewers}</div>
      <div class="nx69-acts"><button data-close type="button">Close</button><button class="red" data-del type="button">Delete</button></div>`;
    v.querySelector('[data-x]').onclick = close; v.querySelector('[data-close]').onclick = close;
    v.querySelector('[data-del]').onclick = async () => {
      if (!(await NXUI.confirm('Delete this instant?'))) return;
      try { await api(`/snap/${s.id}/delete`, { body: {} }); toast('Deleted'); v.remove(); blobs.delete(s.id); if (closeAll) closeAll(); if (window.NX67) { NX67.mine.at = 0; NX67.loadMine(true).then(() => NX67.paint()).catch(() => {}); } }
      catch (x) { toast(x.message); }
    };
    loadOwn(s.id, u => {
      const ph = v.querySelector('[data-ph]'); if (!ph || !v.isConnected) return;
      if (!u) { ph.innerHTML = '<p style="opacity:.7;padding:20px;text-align:center">This instant is gone</p>'; return; }
      ph.innerHTML = `<img alt="Your instant" draggable="false" src="${u}">`;
    });
  };

  // "Your instants" link on the Home row header (the row is v67; this only adds the link)
  if (window.NX67) {
    const oH = NX67.html;
    NX67.html = function () { return String(oH.apply(this, arguments)).replace('<div class="nx67-h">Everyone\'s Snap-shots</div>', '<div class="nx67-h nx69-hh"><span>Everyone\'s Snap-shots</span><button type="button" class="nx69-link" data-nx69-mine>Your instants ›</button></div>'); };
    const oB = NX67.bind;
    NX67.bind = function (root) {
      oB.apply(this, arguments);
      const el = root && root.querySelector && root.querySelector('[data-nx67]'); const b = el && el.querySelector('[data-nx69-mine]');
      if (b) b.onclick = () => N.mine();
    };
    NX67.paint && NX67.paint();
  }
  N.freeBlobs = freeBlobs;
})();
