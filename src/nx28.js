// Nexus v38 — Highlights like Instagram (NXHL). Circles under the bio; they play in the story viewer. Friends only (stories are friends-only).
(function () {
  const NXHL = window.NXHL = { cache: {} };
  const css = document.createElement('style');
  css.textContent = `.nxhl-row{display:flex;gap:14px;overflow-x:auto;padding:10px 2px 6px;margin:6px 0 2px;scrollbar-width:none}.nxhl-row::-webkit-scrollbar{display:none}
.nxhl-c{flex:none;width:68px;display:flex;flex-direction:column;align-items:center;gap:5px;background:none;border:0;color:var(--text,#fff);padding:0}
.nxhl-ring{width:64px;height:64px;border-radius:50%;padding:3px;background:conic-gradient(#8B5CF6,#EC4899,#F59E0B,#8B5CF6)}
.nxhl-in{width:100%;height:100%;border-radius:50%;overflow:hidden;border:2px solid var(--bg2,#111);background:#2a2440;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;color:#fff;text-align:center}
.nxhl-in img,.nxhl-in video{width:100%;height:100%;object-fit:cover}.nxhl-c small{font-size:11.5px;max-width:68px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nxhl-new .nxhl-ring{background:#ffffff25}.nxhl-new .nxhl-in{font-size:26px;font-weight:400}
.nxhl-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-height:46vh;overflow:auto;margin:8px 0}
.nxhl-g{position:relative;aspect-ratio:9/16;border-radius:10px;overflow:hidden;border:0;padding:0;background:#2a2440;color:#fff;font-size:11px;font-weight:700}
.nxhl-g img,.nxhl-g video{width:100%;height:100%;object-fit:cover}.nxhl-g .ck{position:absolute;right:5px;top:5px;width:22px;height:22px;border-radius:50%;border:2px solid #fff;background:#0006;display:flex;align-items:center;justify-content:center;font-size:12px}
.nxhl-g.on .ck{background:#8B5CF6}.nxhl-g.cov{outline:3px solid #F59E0B;outline-offset:-3px}.nxhl-g .dt{position:absolute;left:5px;bottom:4px;text-shadow:0 1px 3px #000}.nxhl-g .tx{padding:8px;display:flex;align-items:center;justify-content:center;height:100%}
.sv.nxhl .sv-foot,.sv.nxhl [data-x=menu]{display:none!important}`;
  document.head.appendChild(css);
  const bgOf = x => (typeof sbg === 'function' ? sbg(x.bg) : (x.bg || '#7B5CFF'));
  const thumbHtml = x => {
    if (!x) return '';
    if (x.kind === 'photo') return `<img src="${esc(x.media)}" alt="" loading="lazy">`;
    if (x.kind === 'video') return `<video src="${esc(x.media)}#t=0.1" muted playsinline preload="metadata"></video>`;
    if (x.kind === 'post') { const p = x.post || {}; const t = x.thumb || (p.kind === 'photo' ? p.media : p.thumb); return t ? `<img src="${esc(t)}" alt="" loading="lazy">` : '🎬'; }
    return `<span class="tx" style="background:${bgOf(x)};width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:4px">${esc(String(x.text || '').slice(0, 18))}</span>`;
  };
  NXHL.play = function (owner, h, start) {
    if (!h || !h.items || !h.items.length) return toast('This highlight is empty');
    if (typeof storyViewer !== 'function') return;
    storyViewer([{ user: owner, stories: h.items.map(x => ({ ...x, seen: 1, views: undefined })), hl: 1, unseen: false }], 0, start || null);
    const sv = document.querySelector('.sv'); if (sv) sv.classList.add('nxhl');
  };
  NXHL.rowHtml = function (list, mine) {
    if (!mine && !list.length) return '';
    return `<div class="nxhl-row" data-nxhlrow>${mine ? `<button class="nxhl-c nxhl-new" data-hlnew aria-label="New highlight"><span class="nxhl-ring"><span class="nxhl-in">＋</span></span><small>New</small></button>` : ''}${list.map((h, i) => `<button class="nxhl-c" data-hl="${i}" aria-label="Highlight ${esc(h.name)}"><span class="nxhl-ring"><span class="nxhl-in">${thumbHtml(h.cover)}</span></span><small>${esc(h.name)}</small></button>`).join('')}</div>`;
  };
  NXHL.mount = async function (box, owner, mine, before) {
    if (!box || !owner) return;
    let d; try { d = await api('/hl/user/' + owner.id); } catch (e) { return; }
    const list = d.highlights || []; NXHL.cache[owner.id] = list;
    box.querySelectorAll('[data-nxhlrow]').forEach(x => x.remove());
    const html = NXHL.rowHtml(list, mine); if (!html) return;
    const tmp = document.createElement('div'); tmp.innerHTML = html; const row = tmp.firstElementChild;
    if (before && before.parentNode) before.parentNode.insertBefore(row, before); else box.appendChild(row);
    const nb = row.querySelector('[data-hlnew]'); if (nb) nb.onclick = () => NXHL.editor(null, () => NXHL.mount(box, owner, mine, before));
    row.querySelectorAll('[data-hl]').forEach(b => b.onclick = () => {
      const h = list[+b.dataset.hl];
      if (!mine) return NXHL.play(owner, h);
      const v = sheet(`<h2>${esc(h.name)}</h2><div class="mgroup"><button class="mitem" data-a="play"><span style="font-size:18px">▶️</span><span class="grow">Play</span></button><button class="mitem" data-a="edit"><span style="font-size:18px">✏️</span><span class="grow">Edit / rename / cover</span></button><button class="mitem danger" data-a="del"><span style="font-size:18px">🗑</span><span class="grow">Delete highlight</span></button></div>`);
      v.querySelector('[data-a=play]').onclick = () => { v.close(); NXHL.play(owner, h); };
      v.querySelector('[data-a=edit]').onclick = () => { v.close(); NXHL.editor(h, () => NXHL.mount(box, owner, mine, before)); };
      v.querySelector('[data-a=del]').onclick = async () => { if (!(await NXUI.confirm(`Delete the highlight "${h.name}"? The stories stay in your archive.`))) return; v.close(); try { await api(`/hl/${h.id}/delete`, { body: {} }); toast('Highlight deleted'); NXHL.mount(box, owner, mine, before); } catch (x) { toast(x.message); } };
    });
  };
  NXHL.editor = async function (h, after) {
    let d; try { d = await api('/hl/archive'); } catch (x) { return toast(x.message); }
    const all = d.stories || [];
    const sel = h ? h.items.map(x => x.id).filter(id => all.some(s => s.id === id)) : [];
    if (h) for (const it of h.items) if (!all.some(s => s.id === it.id)) { all.push(it); sel.push(it.id); }
    let cover = h && h.cover ? h.cover.id : null;
    const v = sheet(`<h2>${h ? '✏️ Edit highlight' : '＋ New highlight'}</h2>
      <input class="in" id="nxhlname" maxlength="20" placeholder="Name (e.g. Summer ☀️)" value="${esc(h ? h.name : '')}">
      <p class="sub" style="margin:8px 0 0">Pick stories (also old, expired ones). Tap a picked story again to make it the <b>cover</b> ⭐.</p>
      ${all.length ? `<div class="nxhl-grid">${all.map(s => `<button class="nxhl-g" data-s="${s.id}">${thumbHtml(s)}<span class="ck"></span><span class="dt">${new Date(s.created_at).toLocaleDateString([], { day: 'numeric', month: 'short' })}${s.active ? ' · live' : ''}</span></button>`).join('')}</div>` : '<p class="sub">You have no stories yet. Post a story first, then add it here.</p>'}
      <div class="err" id="nxhlerr"></div><button class="btn full" id="nxhlsave">${h ? 'Save' : 'Create highlight'}</button>`);
    const paint = () => v.querySelectorAll('[data-s]').forEach(b => { const id = +b.dataset.s, i = sel.indexOf(id); b.classList.toggle('on', i >= 0); b.classList.toggle('cov', id === (cover || sel[0])); b.querySelector('.ck').textContent = i >= 0 ? (id === (cover || sel[0]) ? '⭐' : String(i + 1)) : ''; });
    v.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { const id = +b.dataset.s, i = sel.indexOf(id); if (i < 0) sel.push(id); else if ((cover || sel[0]) !== id) cover = id; else { sel.splice(i, 1); if (cover === id) cover = null; } paint(); });
    paint();
    v.querySelector('#nxhlsave').onclick = async () => {
      const name = v.querySelector('#nxhlname').value.trim(); const err = v.querySelector('#nxhlerr'); err.textContent = '';
      if (!name) return err.textContent = 'Give it a name'; if (!sel.length) return err.textContent = 'Pick at least one story';
      try { await api(h ? `/hl/${h.id}/edit` : '/hl/new', { body: { name, items: sel, cover: cover || sel[0] } }); v.close(); toast(h ? 'Highlight saved ✓' : 'Highlight created ⭐'); if (after) after(); } catch (x) { err.textContent = x.message; }
    };
  };
  // own profile tab: under "About me"
  let busy = false;
  const scan = () => {
    if (busy) return;
    const pb = document.querySelector('.prof-body:not([data-nxhl])'); if (!pb || pb.closest('.upage') || !S.me) return;
    pb.setAttribute('data-nxhl', '1'); busy = true;
    const about = [...pb.querySelectorAll('.pcard')].find(c => /About me/.test((c.querySelector('h4') || {}).textContent || ''));
    const before = about ? about.nextElementSibling : pb.querySelector('#mycontent');
    NXHL.mount(pb, { id: S.me.id, username: S.me.username, display_name: S.me.display_name, avatar: S.me.avatar }, true, before).finally(() => { busy = false; });
  };
  new MutationObserver(() => { clearTimeout(NXHL._t); NXHL._t = setTimeout(scan, 60); }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  // someone else's profile: under the bio
  if (typeof profileSheet === 'function') {
    const orig = profileSheet;
    window.profileSheet = profileSheet = async function (uid, server) {
      const r = await orig.apply(this, arguments);
      try {
        if (uid && S.me && uid !== S.me.id) {
          const pages = document.querySelectorAll('.upage'); const pg = pages[pages.length - 1]; const body = pg && pg.querySelector('.up-body');
          if (body) {
            const about = [...body.querySelectorAll('.pcard')].find(c => /About me/.test((c.querySelector('h4') || {}).textContent || ''));
            const before = about ? about.nextElementSibling : body.querySelector('.ptabs2');
            const nm = pg.querySelector('.prof-name'), un = pg.querySelector('.prof-user'); const avi = pg.querySelector('.prof-av img');
            let u = { id: uid, display_name: nm ? nm.textContent : '', username: un ? un.textContent.replace(/^@/, '') : '' };
            try { const d = await api('/user/' + uid); if (d && d.user) u = { ...u, ...d.user }; } catch (e) {}
            NXHL.mount(body, u, false, before);
          }
        }
      } catch (e) {}
      return r;
    };
  }
})();
