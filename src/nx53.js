/* Nexus v40 (NX40EMO): 🎨 Server emojis (:name: images per server, owner/mods manage, max 50) + 😀 message reactions (any chat; server emojis only in their server).
   Server tab in the emoji picker, :name: renders as the image, reactions from the message menu, chips under messages. Namespace NX40EMO. */
(function () {
  if (window.NX40EMO) return; const X = window.NX40EMO = { srv: {}, rx: {}, rxAt: {} };
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const tst = m => { try { toast(m); } catch (e) {} };
  const css = document.createElement('style');
  css.textContent = `img.nx40emo{width:22px;height:22px;object-fit:contain;vertical-align:-5px;margin:0 1px}.txt.big img.nx40emo,.nx40emo.big{width:44px;height:44px}
.nx40ep-tabs{display:flex;gap:6px;padding:6px 6px 0}.nx40ep-tabs button{border:0;border-radius:999px;padding:5px 12px;background:rgba(255,255,255,.08);color:inherit;font:inherit;font-size:13px;font-weight:700;cursor:pointer}.nx40ep-tabs button.on{background:linear-gradient(135deg,#8B5CF6,#EC4899);color:#fff}
.nx40ep-grid{display:flex;flex-wrap:wrap;gap:4px;padding:6px}.nx40ep-grid button{width:44px;height:44px;border:0;border-radius:10px;background:rgba(255,255,255,.05);cursor:pointer;display:grid;place-items:center}.nx40ep-grid img{width:32px;height:32px;object-fit:contain}
.nx40rx{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.nx40rx button{display:inline-flex;align-items:center;gap:4px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:inherit;border-radius:999px;padding:2px 8px;font:inherit;font-size:13px;cursor:pointer}
.nx40rx button.me{border-color:#8b5cf6;background:rgba(139,92,246,.25)}.nx40rx img{width:18px;height:18px;object-fit:contain}
.nx40rxbar{display:flex;gap:6px;overflow-x:auto;padding:4px 2px 10px;scrollbar-width:none}.nx40rxbar button{flex:none;width:42px;height:42px;border-radius:50%;border:0;background:rgba(255,255,255,.08);font-size:22px;cursor:pointer;display:grid;place-items:center}.nx40rxbar img{width:28px;height:28px;object-fit:contain}
.nx40em-row{display:flex;align-items:center;gap:10px;padding:6px 0}.nx40em-row img{width:36px;height:36px;object-fit:contain}.nx40em-row b{flex:1}`;
  document.head.appendChild(css);
  const sidNow = () => { if (typeof S === 'undefined' || !S.chat) return 0; const c = S.chat; if (c.server && c.server.id) return c.server.id; if (c.conv && c.conv.server_id) return c.conv.server_id;
    const sv = (S.servers || []).find(x => (x.channels || []).some(ch => ch.id === c.id)); return sv ? sv.id : 0; };
  async function load(sid, force) { const c = X.srv[sid]; if (c && !force && Date.now() - c.at < 60000) return c; try { const d = await api('/v40/emoji/' + sid); X.srv[sid] = { ...d, at: Date.now(), map: Object.fromEntries(d.emojis.map(e => [e.name, e])) }; } catch (e) { X.srv[sid] = { emojis: [], map: {}, at: Date.now() }; } return X.srv[sid]; }
  X.load = load;
  const emoImg = (e, big) => `<img class="nx40emo${big ? ' big' : ''}" src="${h(e.url)}" alt=":${h(e.name)}:" title=":${h(e.name)}:" loading="lazy">`;
  const rxLabel = (k, sid) => { const m = /^:([a-z0-9_]+):$/.exec(k); if (m) { const e = sid && X.srv[sid] && X.srv[sid].map[m[1]]; return e ? `<img src="${h(e.url)}" alt="${h(k)}">` : h(k); } return h(k); };
  // ---------- :name: → image in server messages ----------
  function render() {
    const sid = sidNow(); if (!sid) return; const c = X.srv[sid]; if (!c) { load(sid).then(render); return; } if (!c.emojis.length) return;
    document.querySelectorAll('#msgs .msg .txt').forEach(t => {
      if (t.dataset.nx40e === String(c.at)) return; t.dataset.nx40e = String(c.at);
      const walk = document.createTreeWalker(t, NodeFilter.SHOW_TEXT); const nodes = []; while (walk.nextNode()) if (/:[a-z0-9_]{2,32}:/.test(walk.currentNode.nodeValue)) nodes.push(walk.currentNode);
      nodes.forEach(n => { const parts = n.nodeValue.split(/(:[a-z0-9_]{2,32}:)/); if (!parts.some(p => /^:[a-z0-9_]+:$/.test(p) && c.map[p.slice(1, -1)])) return;
        const frag = document.createDocumentFragment(); const only = parts.filter(p => p.trim()).every(p => /^:[a-z0-9_]+:$/.test(p) && c.map[p.slice(1, -1)]);
        parts.forEach(p => { const e = /^:[a-z0-9_]+:$/.test(p) && c.map[p.slice(1, -1)]; if (e) { const s = document.createElement('span'); s.innerHTML = emoImg(e, only); frag.appendChild(s.firstChild); } else if (p) frag.appendChild(document.createTextNode(p)); });
        n.parentNode.replaceChild(frag, n); });
    });
  }
  X.render = render;
  // ---------- emoji picker: Server tab ----------
  function picker() {
    const emo = document.getElementById('emo'); const sid = sidNow(); if (!emo) return;
    let tabs = emo.previousElementSibling && emo.previousElementSibling.classList.contains('nx40ep-tabs') ? emo.previousElementSibling : null;
    if (!sid) { if (tabs) tabs.remove(); return; }
    if (emo.classList.contains('hidden')) { if (tabs) tabs.style.display = 'none'; const g0 = emo.parentElement.querySelector('.nx40ep-grid'); if (g0) g0.style.display = 'none'; return; }
    if (!tabs) { tabs = document.createElement('div'); tabs.className = 'nx40ep-tabs'; tabs.innerHTML = '<button type="button" data-t="std" class="on">😀 Emoji</button><button type="button" data-t="srv">🏠 Server</button>'; emo.before(tabs);
      const grid = document.createElement('div'); grid.className = 'nx40ep-grid'; grid.style.display = 'none'; emo.after(grid);
      tabs.querySelectorAll('button').forEach(b => b.onclick = async () => { tabs.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); const srv = b.dataset.t === 'srv'; emo.style.display = srv ? 'none' : ''; grid.style.display = srv ? '' : 'none'; if (srv) { await load(sid); paintGrid(grid, sid); } }); }
    tabs.style.display = '';
  }
  function paintGrid(grid, sid) { const c = X.srv[sid] || { emojis: [] };
    grid.innerHTML = c.emojis.map(e => `<button type="button" data-n="${h(e.name)}" title=":${h(e.name)}:">${emoImg(e)}</button>`).join('') + (c.can_manage ? '<button type="button" data-m title="Manage server emojis" style="font-size:18px">⚙️</button>' : '') + (!c.emojis.length ? `<p class="sub" style="padding:6px">No server emojis yet${c.can_manage ? ' — tap ⚙️ to add some' : ''}.</p>` : '');
    grid.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { const ta = document.getElementById('ctext'); if (!ta) return; const v = ta.value; ta.value = v + (v && !/\s$/.test(v) ? ' ' : '') + ':' + b.dataset.n + ': '; ta.dispatchEvent(new Event('input', { bubbles: true })); ta.focus(); });
    const m = grid.querySelector('[data-m]'); if (m) m.onclick = () => manage(sid); }
  // ---------- manage (owner / mods) ----------
  async function manage(sid) {
    const c = await load(sid, true);
    const v = sheet(`<div class="nx40em"><h2>🎨 Server emojis</h2><p class="sub">${c.emojis.length}/${c.max || 50} · PNG, GIF or WebP up to 256 KB · shows only in this server</p>
      ${c.can_manage ? `<div style="display:flex;gap:8px;margin:10px 0"><input class="in" id="nx40emn" placeholder="name (like hype)" maxlength="32" style="flex:1"><button class="btn" id="nx40emu">📤 Upload</button></div><input type="file" id="nx40emf" accept="image/png,image/gif,image/webp" hidden>` : ''}
      <div class="nx40em-list">${c.emojis.map(e => `<div class="nx40em-row">${emoImg(e)}<b>:${h(e.name)}:</b>${c.can_manage ? `<button class="btn sm sec" data-del="${e.id}">Delete</button>` : ''}</div>`).join('') || '<p class="sub">No emojis yet.</p>'}</div></div>`);
    const up = v.querySelector('#nx40emu'); if (up) up.onclick = () => { const n = v.querySelector('#nx40emn').value.trim().replace(/^:|:$/g, ''); if (!/^[A-Za-z0-9_]{2,32}$/.test(n)) return tst('Name: 2–32 letters, numbers or _'); v.querySelector('#nx40emf').click(); };
    const fi = v.querySelector('#nx40emf'); if (fi) fi.onchange = async () => { const f = fi.files[0]; if (!f) return; const n = v.querySelector('#nx40emn').value.trim(); up.disabled = true; up.textContent = 'Checking…';
      try { const data = await X.prep(f); const d = await api('/v40/emoji/' + sid + '/add', { body: { name: n, data } }); X.srv[sid] = { ...d, at: Date.now(), map: Object.fromEntries(d.emojis.map(e => [e.name, e])) }; tst('✅ :' + n.toLowerCase() + ': added'); v.close(); manage(sid); } catch (e) { tst(e.message); up.disabled = false; up.textContent = '📤 Upload'; } };
    v.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!(await NXUI.confirm('Delete this emoji?'))) return; try { const d = await api('/v40/emoji/' + sid + '/del', { body: { id: +b.dataset.del } }); X.srv[sid] = { ...d, at: Date.now(), map: Object.fromEntries(d.emojis.map(e => [e.name, e])) }; v.close(); manage(sid); } catch (e) { tst(e.message); } });
  }
  X.manage = manage;
  X.prep = async function (f) { // resize PNG/WebP to 128 px; GIFs keep their animation (must already be ≤256 KB)
    if (!/^image\/(png|gif|webp)$/.test(f.type)) throw new Error('PNG, GIF or WebP only');
    const rd = b => new Promise((r, j) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.onerror = j; fr.readAsDataURL(b); });
    if (f.type === 'image/gif') { if (f.size > 256 * 1024) throw new Error('GIF too big (max 256 KB)'); return rd(f); }
    const u = URL.createObjectURL(f); const im = new Image(); await new Promise((r, j) => { im.onload = r; im.onerror = () => j(new Error("Couldn't read that image")); im.src = u; });
    const k = Math.min(1, 128 / Math.max(im.naturalWidth, im.naturalHeight)); const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    const out = c.toDataURL(f.type === 'image/webp' ? 'image/webp' : 'image/png'); if (out.length * .75 > 256 * 1024) throw new Error('Max 256 KB'); return out;
  };
  // ---------- reactions ----------
  const QUICK = ['😂', '❤️', '👍', '🔥', '😮', '😢', '🎉', '💯'];
  async function react(mid, e) { try { const d = await api('/v40/rx', { body: { mid, e } }); X.rx[mid] = d.rx; paintRx(mid); } catch (x) { tst(x.message); } }
  X.react = react;
  function paintRx(mid) { const el = document.querySelector(`#msgs .msg[data-mid="${mid}"] .body`); if (!el) return; const o = X.rx[mid] || {}; const keys = Object.keys(o); let box = el.querySelector(':scope > .nx40rx');
    if (!keys.length) { if (box) box.remove(); return; } if (!box) { box = document.createElement('div'); box.className = 'nx40rx'; el.appendChild(box); }
    const sid = sidNow(); const hv = keys.map(k => `<button type="button" data-rk="${h(k)}" class="${o[k].me ? 'me' : ''}">${rxLabel(k, sid)}<span>${o[k].n}</span></button>`).join(''); if (box._h !== hv) { box._h = hv; box.innerHTML = hv; }
    box.querySelectorAll('[data-rk]').forEach(b => b.onclick = ev => { ev.stopPropagation(); react(mid, b.dataset.rk); }); }
  let rxQ = new Set(), rxT = 0;
  function rxScan() { if (typeof S === 'undefined' || !S.chat) return; document.querySelectorAll('#msgs .msg[data-mid]').forEach(m => { const id = +m.dataset.mid; if (!(id > 0)) return; if (X.rxAt[id]) { if (X.rx[id] && !m.querySelector('.nx40rx')) paintRx(id); return; } X.rxAt[id] = Date.now(); rxQ.add(id); });
    if (rxQ.size) { clearTimeout(rxT); rxT = setTimeout(async () => { const ids = [...rxQ].slice(0, 80); ids.forEach(i => rxQ.delete(i)); try { const d = await api('/v40/rx?ids=' + ids.join(',')); for (const k in d.rx) { X.rx[k] = d.rx[k]; paintRx(+k); } } catch (e) {} }, 400); } }
  if (typeof msgMenu === 'function') { const o = msgMenu; const nw = function (mid) { const r = o.apply(this, arguments); try { const v = [...document.querySelectorAll('.veil')].pop(); const sh = v && (v.querySelector('.sheet') || v); const g = sh && sh.querySelector('.mgroup');
      if (g && !sh.querySelector('.nx40rxbar')) { const sid = sidNow(); const extra = sid && X.srv[sid] ? X.srv[sid].emojis.slice(0, 12) : [];
        const bar = document.createElement('div'); bar.className = 'nx40rxbar'; bar.innerHTML = QUICK.map(e => `<button type="button" data-q="${e}">${e}</button>`).join('') + extra.map(e => `<button type="button" data-q=":${h(e.name)}:">${emoImg(e)}</button>`).join('');
        g.before(bar); bar.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { try { v.close ? v.close() : v.remove(); } catch (e) {} react(mid, b.dataset.q); }); } } catch (e) {} return r; };
    try { msgMenu = nw; } catch (e) {} window.msgMenu = nw; }
  if (typeof onEvent === 'function') { const o = onEvent; const nw = function (ev, d) { if (ev === 'rx40') { try { if (S.chat && d.conv_id === S.chat.id) api('/v40/rx?ids=' + d.mid).then(x => { X.rx[d.mid] = x.rx[d.mid] || {}; paintRx(d.mid); }).catch(() => {}); } catch (e) {} return; } if (ev === 'emo40') { try { load(d.server_id, true).then(() => { render(); }); } catch (e) {} return; } return o.apply(this, arguments); }; try { onEvent = nw; } catch (e) {} window.onEvent = nw; }
  let mt = 0; new MutationObserver(() => { if (mt) return; mt = setTimeout(() => { mt = 0; try { render(); picker(); rxScan(); } catch (e) {} }, 150); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
})();
