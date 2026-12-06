/* Nexus v65 — Nexus Plus extras (namespace NX65, CSS nx65-*). Parabits-only Plus (v55) gets:
   ☁️ Cloud Vault (private photos, videos and audio: only the owner can open them; staff included cannot),
   🎨 Plus emoji pack (shared :name: images any member can use in any chat; Plus members add them),
   🎞️ animated avatar and moving banner (GIF, Plus only, 3 MB cap), 🎥 HD calls for a Plus caller (1080p/60 ideal, falls back),
   👑 Plus Crown name shimmer. The server (worker.js block v65) decides who is Plus and what is allowed; this file only shows and asks. */
(function () {
  if (window.NX65) return;
  const N = window.NX65 = { pack: null };
  const css = document.createElement('style');
  css.textContent = `@keyframes nx65shift{0%{background-position:0% 50%}100%{background-position:200% 50%}}
.nx65-name{background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;animation:nx65shift 3s linear infinite}
.nx65-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
.nx65-grid>div{position:relative;aspect-ratio:1;border-radius:12px;overflow:hidden;background:var(--bg3);display:flex;align-items:center;justify-content:center;font-size:12px;text-align:center;padding:6px;word-break:break-all}
.nx65-grid img,.nx65-grid video{width:100%;height:100%;object-fit:cover}
.nx65-grid button{position:absolute;right:4px;top:4px;border:0;border-radius:999px;background:#000b;color:#fff;padding:2px 7px;font-size:11px;cursor:pointer}
.nx65-bar{height:8px;border-radius:99px;background:var(--bg3);overflow:hidden;margin:6px 0}.nx65-bar>i{display:block;height:100%;background:var(--accent,#8b5cf6)}
.nx65-pk{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0}
.nx65-pk>div{border-radius:12px;background:var(--bg2);padding:6px;text-align:center;font-size:11px;word-break:break-all}
.nx65-pk img{width:48px;height:48px;object-fit:contain}
.nx65-pk button{margin-top:4px;font-size:11px;border:0;background:none;color:var(--dim);cursor:pointer}
.nx65-emo{width:1.35em;height:1.35em;vertical-align:-.3em;object-fit:contain;display:inline-block}
.nx65-pick{width:100%;grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;padding:4px 0;border-bottom:1px solid var(--line)}
.nx65-pick button{width:40px;height:40px;border:0;border-radius:10px;background:var(--bg2);padding:4px;cursor:pointer}
.nx65-pick img{width:100%;height:100%;object-fit:contain}`;
  document.head.appendChild(css);
  const tst = m => { try { toast(m); } catch (e) {} };
  const esc2 = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtB = n => n >= 1073741824 ? (n / 1073741824).toFixed(2) + ' GB' : n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
  const plusOn = () => !!(window.NX55P && NX55P.st && NX55P.st.plus && NX55P.st.plus.active);
  const authH = () => (typeof S !== 'undefined' && S.token) ? { authorization: 'Bearer ' + S.token } : {};
  N.plusOn = plusOn;

  // ---- HD calls (a Plus caller sends 1080p / 60 ideal; free stays at the 640x480 it had) ----
  N.hdOn = plusOn;
  N.videoC = facing => plusOn() ? { facingMode: facing, width: { ideal: 1920 }, height: { ideal: 1080 }, frameRate: { ideal: 60, max: 60 } } : { facingMode: facing, width: { ideal: 640 }, height: { ideal: 480 } };
  N.hdTune = pc => {
    if (!plusOn() || !pc || !pc.getSenders) return;
    for (const s of pc.getSenders()) {
      if (!s.track) continue;
      try { const p = s.getParameters(); if (!p.encodings || !p.encodings.length) p.encodings = [{}]; p.encodings[0].maxBitrate = s.track.kind === 'video' ? 4000000 : 128000; s.setParameters(p).catch(() => {}); } catch (e) {}
    }
  };

  // ---- Plus Crown name shimmer (called by nx55plus with the name colour, or '') ----
  N.name = (el, color) => {
    if (!el) return;
    if (color && /^#[0-9a-f]{6}$/i.test(color)) { el.classList.add('nx65-name'); el.style.backgroundImage = `linear-gradient(90deg, ${color}, #ffffff, ${color}, ${color})`; }
    else { el.classList.remove('nx65-name'); el.style.backgroundImage = ''; }
  };

  // ---- Plus emoji pack: load, show in messages, offer in the composer picker ----
  N.loadPack = async function (force) {
    if (!force && N.pack && Date.now() - N.pack.at < 60e3) return N.pack;
    try { const d = await api('/v65/emoji'); N.pack = { list: d.emojis || [], map: Object.fromEntries((d.emojis || []).map(e => [e.name, e])), plus: !!d.plus, max: d.max, mine_max: d.mine_max, at: Date.now(), v: String(Date.now()) }; }
    catch (e) { N.pack = N.pack || { list: [], map: {}, plus: false, at: Date.now(), v: '0' }; }
    schedule(); return N.pack;
  };
  function renderMsgs() {
    if (!N.pack || !N.pack.list.length) return;
    document.querySelectorAll('#msgs .msg .txt').forEach(t => {
      if (t.dataset.nx65e === N.pack.v) return; t.dataset.nx65e = N.pack.v;
      const walk = document.createTreeWalker(t, NodeFilter.SHOW_TEXT); const nodes = [];
      while (walk.nextNode()) if (/:[a-z0-9_]{2,32}:/.test(walk.currentNode.nodeValue)) nodes.push(walk.currentNode);
      nodes.forEach(n => {
        const parts = n.nodeValue.split(/(:[a-z0-9_]{2,32}:)/);
        if (!parts.some(p => /^:[a-z0-9_]+:$/.test(p) && N.pack.map[p.slice(1, -1)])) return;
        const frag = document.createDocumentFragment();
        parts.forEach(p => { const e = /^:[a-z0-9_]+:$/.test(p) && N.pack.map[p.slice(1, -1)];
          if (e) { const im = document.createElement('img'); im.className = 'nx65-emo'; im.src = e.url; im.alt = p; im.title = p; im.loading = 'lazy'; frag.appendChild(im); }
          else if (p) frag.appendChild(document.createTextNode(p)); });
        n.parentNode.replaceChild(frag, n);
      });
    });
  }
  function composerPicker() {
    const grid = document.getElementById('emo'); if (!grid || !N.pack) return;
    const have = grid.querySelector('.nx65-pick');
    if (!plusOn() || !N.pack.list.length) { if (have) have.remove(); return; }
    if (have && have.dataset.v === N.pack.v) return;
    if (have) have.remove();
    const row = document.createElement('div'); row.className = 'nx65-pick'; row.dataset.v = N.pack.v;
    row.innerHTML = N.pack.list.map(e => `<button type="button" data-e=":${esc2(e.name)}:" title=":${esc2(e.name)}:"><img src="${esc2(e.url)}" alt=":${esc2(e.name)}:"></button>`).join('');
    grid.insertBefore(row, grid.firstChild);
  }
  let t0 = 0;
  function schedule() { clearTimeout(t0); t0 = setTimeout(() => { try { renderMsgs(); composerPicker(); } catch (e) {} }, 120); }
  function start() {
    new MutationObserver(schedule).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
    setTimeout(() => N.loadPack(true), 2500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  // ---- uploads ----
  async function rawUpload(url, file) {
    const r = await fetch('/api' + url, { method: 'POST', headers: { 'content-type': file.type, ...(url.includes('vault') ? { 'x-file-name': encodeURIComponent(file.name || 'file') } : {}), ...authH() }, body: file });
    let j = {}; try { j = await r.json(); } catch (e) {}
    if (!r.ok) throw new Error(j.error || 'Upload did not go through');
    return j;
  }
  // a still image shrinks to 128 px for the pack; a GIF keeps its motion (must already be 256 KB or less)
  N.prepPack = file => new Promise((res, rej) => {
    if (file.type === 'image/gif' && file.size <= 256 * 1024) { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); return; }
    const img = new Image(); const u = URL.createObjectURL(file);
    img.onload = () => { const s = 128 / Math.max(img.width, img.height, 1); const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(img.width * Math.min(1, s))); c.height = Math.max(1, Math.round(img.height * Math.min(1, s)));
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
      let d = c.toDataURL('image/webp', 0.9); if (!d.startsWith('data:image/webp')) d = c.toDataURL('image/png'); if (d.length * 0.75 > 256 * 1024) return rej(new Error('That picture is too big for an emoji')); res(d); };
    img.onerror = () => { URL.revokeObjectURL(u); rej(new Error('That file is not a picture')); };
    img.src = u;
  });

  // ---- Cloud Vault ----
  N.openVault = async function () {
    const v = sheet('<h2>☁️ Cloud Vault</h2><div id="nx65vb"><p class="note">Loading…</p></div>');
    const paint = async () => {
      let d; try { d = await api('/v65/vault'); } catch (e) { v.querySelector('#nx65vb').innerHTML = `<p class="note">${esc2(e.message)}</p>`; return; }
      const pct = d.quota ? Math.min(100, Math.round(d.used / d.quota * 100)) : 0;
      const items = d.items || [];
      v.querySelector('#nx65vb').innerHTML = `<p class="sub">Only you can open these. Nobody else, staff included, can see them.</p>
        <div class="nx65-bar"><i style="width:${pct}%"></i></div>
        <p class="note">${fmtB(d.used)} of ${fmtB(d.quota)} · ${d.count} of ${d.max_files} files · up to ${fmtB(d.file_max)} each</p>
        ${d.plus ? '<button class="btn full" id="nx65vup">Add a photo, video or audio</button><input type="file" id="nx65vf" accept="image/*,video/*,audio/*" hidden>' : '<p class="note">Cloud Vault is for Nexus Plus. Your files stay here until you delete them.</p>'}
        <div class="nx65-grid">${items.map(it => `<div>${/^image\//.test(it.mime) ? `<img src="${esc2(it.url)}" alt="" loading="lazy">` : /^video\//.test(it.mime) ? `<video src="${esc2(it.url)}" controls playsinline preload="metadata"></video>` : `<span>🎵 ${esc2(it.name)}<br><small>${fmtB(it.size)}</small></span>`}<button data-d="${it.id}">Delete</button></div>`).join('') || '<p class="sub" style="grid-column:1/-1">Nothing here yet.</p>'}</div>`;
      const up = v.querySelector('#nx65vup'), inp = v.querySelector('#nx65vf');
      if (up && inp) {
        up.onclick = () => inp.click();
        inp.onchange = async () => { const f = inp.files && inp.files[0]; inp.value = ''; if (!f) return;
          if (f.size > 50 * 1024 * 1024) return tst('That file is over 50 MB');
          up.textContent = 'Uploading…'; up.disabled = true;
          try { await rawUpload('/v65/vault/upload', f); tst('✅ Saved to your vault'); } catch (e) { tst(e.message); }
          await paint(); };
      }
      v.querySelectorAll('[data-d]').forEach(b => b.onclick = async () => { if (!(await NXUI.confirm('Delete this from your vault?'))) return; try { await api('/v65/vault/del', { body: { id: +b.dataset.d } }); tst('Deleted'); } catch (e) { tst(e.message); } await paint(); });
    };
    paint();
  };

  // ---- Plus emoji pack sheet ----
  N.openPack = async function () {
    const v = sheet('<h2>🎨 Plus emoji pack</h2><div id="nx65pb"><p class="note">Loading…</p></div>');
    const paint = async () => {
      const p = await N.loadPack(true); const me = (typeof S !== 'undefined' && S.me) ? S.me.id : 0;
      const mine = p.list.filter(e => e.mine).length;
      v.querySelector('#nx65pb').innerHTML = `<p class="sub">Anyone can see these in chat. Plus members can use them in any chat: type the name between colons or tap one in the emoji picker.</p>
        <div class="nx65-pk">${p.list.map(e => `<div><img src="${esc2(e.url)}" alt=":${esc2(e.name)}:"><br>:${esc2(e.name)}:${e.mine ? `<br><button data-x="${e.id}">Remove</button>` : ''}</div>`).join('') || '<p class="sub" style="grid-column:1/-1">The pack is empty.</p>'}</div>
        ${plusOn() ? `<label class="f" for="nx65pn">Name (letters, numbers, _)</label><input class="in" id="nx65pn" maxlength="32" autocapitalize="none" placeholder="like hype">
        <label class="f" for="nx65pf">Picture (PNG, GIF or WebP, up to 256 KB)</label><input class="in" id="nx65pf" type="file" accept="image/png,image/gif,image/webp">
        <button class="btn full" id="nx65pgo" style="margin-top:10px">Add to the pack</button><p class="note">${mine} of ${p.mine_max} of yours in the pack</p>` : '<p class="note">Adding to the pack is for Nexus Plus.</p>'}
        <p class="err" id="nx65perr"></p>`;
      const go = v.querySelector('#nx65pgo');
      if (go) go.onclick = async () => {
        const name = (v.querySelector('#nx65pn').value || '').trim().toLowerCase().replace(/^:|:$/g, ''); const f = v.querySelector('#nx65pf').files[0];
        const err = v.querySelector('#nx65perr'); err.textContent = '';
        if (!/^[a-z0-9_]{2,32}$/.test(name)) return err.textContent = 'Name: 2–32 letters, numbers or _';
        if (!f) return err.textContent = 'Pick a picture first';
        if (f.size > 4 * 1024 * 1024) return err.textContent = 'That picture is too big';
        go.textContent = 'Checking…'; go.disabled = true;
        try { const data = await N.prepPack(f); await api('/v65/emoji/add', { body: { name, data } }); tst('✅ :' + name + ': added'); N.pack = null; await N.loadPack(true); await paint(); }
        catch (e) { err.textContent = e.message; go.textContent = 'Add to the pack'; go.disabled = false; }
      };
      v.querySelectorAll('[data-x]').forEach(b => b.onclick = async () => { if (!(await NXUI.confirm('Remove this from the pack?'))) return; try { await api('/v65/emoji/del', { body: { id: +b.dataset.x } }); N.pack = null; await N.loadPack(true); tst('Removed'); } catch (e) { tst(e.message); } await paint(); });
      void me;
    };
    paint();
  };

  // ---- the Plus sheet's extra buttons (shown to Plus members) ----
  N.wirePlus = function (v) {
    const on = (id, fn) => { const b = v.querySelector('#' + id); if (b) b.onclick = fn; };
    on('nx65vault', () => N.openVault());
    on('nx65pack', () => N.openPack());
    const pick = (accept, cb) => { const i = document.createElement('input'); i.type = 'file'; i.accept = accept; i.onchange = () => { const f = i.files && i.files[0]; if (f) cb(f); }; i.click(); };
    on('nx65gif', () => pick('image/gif', async f => {
      if (f.type !== 'image/gif') return tst('Pick a GIF');
      if (f.size > 3 * 1024 * 1024) return tst('Animated avatar max 3 MB');
      try { const up = await rawUpload('/upload', f); const d = await api('/me', { body: { avatar: up.url } }); if (typeof S !== 'undefined') S.me = d.me; tst('✅ Animated avatar is on'); if (typeof renderTab === 'function') { try { renderTab(); } catch (e) {} } }
      catch (e) { tst(e.message); } }));
    on('nx65bgif', () => pick('image/gif', async f => {
      if (f.type !== 'image/gif') return tst('Pick a GIF');
      if (f.size > 3 * 1024 * 1024) return tst('Moving banner max 3 MB');
      try { const up = await rawUpload('/upload', f); await api('/ps/me', { body: { banner_img: up.url } }); tst('✅ Moving banner is on'); }
      catch (e) { tst(e.message); } }));
  };

  // ---- owner dashboard: counts only ----
  N.ownerStats = async function (el) {
    if (!el) return;
    try { const d = await api('/mod/v65/vault/stats'); el.textContent = `Cloud Vault, all members: ${d.users} people, ${d.files} files, ${fmtB(d.bytes)}. Counts only; files are never shown here.`; }
    catch (e) { el.textContent = ''; }
  };
})();
