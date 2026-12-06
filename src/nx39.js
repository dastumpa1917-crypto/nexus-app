// Nexus v39b — ▶️ "From YouTube" in Music search (official YouTube Data API v3 via the server, owner's key; 24 h shared cache; 20/user/day),
// 🔗 Paste a YouTube link (oEmbed, no quota), Owner Dashboard → ▶️ YouTube key. Plays in the existing YouTube IFrame player / mini bar. Namespace NXYS.
(function () {
  const NXYS = window.NXYS = { res: {}, items: {} };
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const css = document.createElement('style'); css.textContent = `
  .nxys-sec{margin:6px 0 4px}.nxys-h{display:flex;align-items:center;gap:8px;padding:10px 16px 6px;font-size:12px;font-weight:800;letter-spacing:.4px;color:var(--dim,#aaa);text-transform:uppercase}
  .nxys-h .yt{display:inline-grid;place-items:center;width:22px;height:16px;border-radius:5px;background:#ff0033;color:#fff;font-size:9px}
  .nxys-row{display:flex;align-items:center;gap:10px;padding:7px 14px;cursor:pointer;border-radius:14px;margin:0 6px;transition:background .15s}.nxys-row:active{background:rgba(255,255,255,.08)}
  .nxys-row img{width:72px;height:41px;border-radius:9px;object-fit:cover;flex:none;background:#2a2440}
  .nxys-row .tt{flex:1;min-width:0}.nxys-row .tt b,.nxys-row .tt small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nxys-row .tt b{font-size:14px}.nxys-row .tt small{color:var(--dim,#999);font-size:12px}
  .nxys-row button{background:none;border:0;color:var(--muted,#bbb);font-size:18px;padding:6px;cursor:pointer}
  .nxys-note{padding:6px 16px 10px;color:var(--dim,#999);font-size:12.5px}
  .nxys-link{display:flex;align-items:center;gap:8px;margin:2px 12px 8px;padding:9px 12px;border-radius:14px;border:1px dashed rgba(255,255,255,.22);background:rgba(255,255,255,.05);color:var(--text,#fff);font:inherit;font-size:13px;cursor:pointer;width:calc(100% - 24px);text-align:left}
  .nxys-link:active{transform:scale(.98)}`;
  document.head.appendChild(css);
  const norm = q => String(q || '').toLowerCase().replace(/\s+/g, ' ').trim();
  const isLink = q => /(youtu\.be\/|youtube\.com\/)/i.test(q);
  let tm = 0, cur = '', linked = null;
  function play(x) {
    const m = { src: 'yt', ext: x.v, song_id: 0, title: x.t, artist: x.a, thumb: x.th };
    if (window.NXNM && NXNM.play) return NXNM.play(m);
    if (window.NXYT) return NXYT.open({ src: 'yt', id: 0, pid: 'n:' + x.v, title: x.t, author: x.a, ids: [x.v], song: { id: 0, platform: 'yt', ext: x.v, title: x.t, artist: x.a, thumb: x.th } }, 0, x.v);
    toast('Music player not ready');
  }
  NXYS.play = play;
  function menu(x) {
    const staff = S.me && (S.me.role === 'owner' || S.me.role === 'elder');
    const v = sheet(`<div class="sharepre"><img src="${h(x.th)}" alt="" style="width:64px;height:36px;border-radius:8px;object-fit:cover"><span><b>${h(x.t)}</b><small>${h(x.a)} · YouTube</small></span></div><div class="mgroup">
      <button class="mitem" data-m="play"><span style="font-size:18px">▶️</span><span class="grow">Play</span></button>
      <button class="mitem" data-m="upl"><span style="font-size:18px">📁</span><span class="grow">Add to my playlist</span></button>
      ${staff ? '<button class="mitem" data-m="hide" style="color:#f23f43"><span style="font-size:18px">🙈</span><span class="grow">Hide from Nexus search <small style="color:var(--dim)">(Elders)</small></span></button>' : ''}</div>`);
    v.querySelectorAll('[data-m]').forEach(b => b.onclick = async () => { v.close(); const a = b.dataset.m;
      if (a === 'play') return play(x);
      if (a === 'upl') { if (window.NXUPL && NXUPL.add) return NXUPL.add('y:' + x.v, x.t); return toast('Playlists not ready'); }
      if (a === 'hide') { if (!(await NXUI.confirm('Hide “' + x.t + '” from Nexus search for everyone?', { danger: true }))) return; try { await api('/yt/hide', { body: { v: x.v } }); toast('Hidden 🙈'); for (const k in NXYS.res) if (NXYS.res[k].items) NXYS.res[k].items = NXYS.res[k].items.filter(y => y.v !== x.v); render(); } catch (e) { toast(e.message); } } });
  }
  function slotHtml(q) {
    const r = NXYS.res[norm(q)]; let body = '';
    const link = `<button type="button" class="nxys-link" data-ylink="1">🔗 <span>Paste a YouTube link</span></button>`;
    const list = [];
    if (linked) list.push(linked);
    if (r && r.items) for (const x of r.items) if (!list.some(y => y.v === x.v)) list.push(x);
    list.forEach(x => NXYS.items[x.v] = x);
    if (list.length) body = list.map(x => `<div class="nxys-row" data-yv="${h(x.v)}"><img src="${h(x.th)}" alt="" loading="lazy"><span class="tt"><b>${h(x.t)}</b><small>${window.NXSG ? NXSG.badge('yt') : ''} ${h(x.a)}</small></span><button type="button" data-ymo="${h(x.v)}" aria-label="More">⋯</button></div>`).join('');
    let note = '';
    if (r && r.loading) note = 'Searching YouTube…';
    else if (r && r.resting) note = 'YouTube search is resting, try later';
    else if (r && r.blocked) note = '';
    else if (r && r.items && !r.items.length && !linked) note = 'No YouTube results.';
    return `<div class="nxys-sec" id="nxysslot"><div class="nxys-h"><span class="yt">▶</span>From YouTube</div>${body}${note ? `<div class="nxys-note">${h(note)}</div>` : ''}${link}</div>`;
  }
  function render() {
    const scr = document.getElementById('nxmu'); const qi = scr && scr.querySelector('#nxmuq'); const bd = scr && scr.querySelector('#nxmubody'); if (!qi || !bd) return;
    const q = qi.value.trim(); let el = bd.querySelector('#nxysslot');
    const html = slotHtml(q);
    if (el) { if (el.dataset.k === html.length + ':' + q) return; el.outerHTML = html; } else { const cr = bd.querySelector('.nxmu-credit'); if (cr) cr.insertAdjacentHTML('beforebegin', html); else bd.insertAdjacentHTML('beforeend', html); }
    el = bd.querySelector('#nxysslot'); el.dataset.k = html.length + ':' + q;
    el.querySelectorAll('[data-yv]').forEach(r => r.onclick = e => { if (e.target.closest('[data-ymo]')) return; const x = NXYS.items[r.dataset.yv]; if (x) play(x); });
    el.querySelectorAll('[data-ymo]').forEach(b => b.onclick = e => { e.stopPropagation(); const x = NXYS.items[b.dataset.ymo]; if (x) menu(x); });
    el.querySelector('[data-ylink]').onclick = async () => { const u = await NXUI.ask('Paste a YouTube song link', { placeholder: 'https://youtu.be/…' }); if (u) resolveLink(u); };
  }
  NXYS.render = render;
  async function resolveLink(u) { try { const d = await api('/yt/link', { body: { url: u } }); linked = d.item; render(); play(d.item); } catch (e) { toast(e.message); } }
  async function search(q) {
    const k = norm(q); if (k.length < 2) return render();
    if (isLink(q)) return resolveLink(q);
    if (NXYS.res[k] && !NXYS.res[k].loading && (NXYS.res[k].items || NXYS.res[k].resting) && Date.now() - NXYS.res[k].at < 10 * 60e3) return render();
    NXYS.res[k] = { loading: 1, at: Date.now() }; render();
    try { const d = await api('/yt/search?q=' + encodeURIComponent(q.trim())); NXYS.res[k] = { items: d.items || [], resting: !!d.resting, blocked: !!d.blocked, at: Date.now() }; }
    catch (e) { NXYS.res[k] = { items: [], resting: true, at: Date.now() }; }
    render();
  }
  NXYS.search = search;
  // debounce 600 ms or Enter (never per keystroke)
  document.addEventListener('input', e => { if (!e.target || e.target.id !== 'nxmuq') return; clearTimeout(tm); cur = e.target.value; linked = null; tm = setTimeout(() => search(cur), 600); }, true);
  document.addEventListener('keydown', e => { if (!e.target || e.target.id !== 'nxmuq' || e.key !== 'Enter') return; clearTimeout(tm); search(e.target.value); }, true);
  // nx22 redraws the search body when its own results land: put the YouTube section back
  let rt = 0; new MutationObserver(() => { if (rt) return; rt = requestAnimationFrame(() => { rt = 0; try { const scr = document.getElementById('nxmu'); if (scr && scr.querySelector('#nxmuq') && !scr.querySelector('#nxysslot')) render(); } catch (e) {} }); }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  // Owner Dashboard → ▶️ YouTube key (owner-only on the server too)
  NXYS.keyBox = async function () {
    let d; try { d = await api('/yt/key'); } catch (x) { return toast(x.message); }
    const v = sheet(`<h3 style="margin:0 0 6px">▶️ YouTube key (Data API v3)</h3><p class="nxbt-s" style="text-align:left">With your own key, Music search also shows “From YouTube” results (official API, Music category, safe search strict). Songs play in the normal YouTube player. One search costs 100 of your 10,000 daily units: Nexus allows ${d.cap} real searches a day for everyone, ${d.user_cap} per person, and shares each search for 24 h. The key stays on the server and is never shown again.</p>
      <p><b>${d.saved ? `Saved ✓ (…${h(d.last4)})` : 'No key saved'}</b><br><small style="color:var(--dim)">Today: ${d.today}/${d.cap} searches${d.resting ? ' · resting (quota used)' : ''}</small></p>
      <input class="in" id="nxysk" type="password" autocomplete="off" placeholder="${d.saved ? 'Paste a new key to replace' : 'Paste your YouTube Data API v3 key'}" style="width:100%">
      <div style="display:flex;gap:8px;margin-top:8px"><button class="btn full" id="nxysks">${d.saved ? 'Replace' : 'Save'}</button>${d.saved ? '<button class="btn full sec" id="nxyskr">Remove</button>' : ''}</div>`);
    v.querySelector('#nxysks').onclick = async () => { const k = v.querySelector('#nxysk').value.trim(); if (!k) return toast('Paste the key first'); try { const r = await api('/yt/key', { body: { key: k } }); toast(`Saved ✓ (…${r.last4})`); try { v.close(); } catch (e) {} } catch (x) { toast(x.message); } };
    const rm = v.querySelector('#nxyskr'); if (rm) rm.onclick = async () => { if (!(await NXUI.confirm('Remove the YouTube key? Music search will show Nexus results only.', { danger: true }))) return; try { await api('/yt/key', { body: { remove: true } }); toast('Removed'); try { v.close(); } catch (e) {} } catch (x) { toast(x.message); } };
  };
  new MutationObserver(() => { const ai = document.getElementById('nxbtai'); if (ai && !document.getElementById('nxyskey')) { ai.insertAdjacentHTML('afterend', '<button class="btn full sec" id="nxyskey" style="margin:4px 0">▶️ YouTube key (Music search)</button>'); document.getElementById('nxyskey').onclick = () => NXYS.keyBox(); } }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
})();
