// Nexus v3.3 PART 3 — Creator accounts + Follow (globals nxcr*). Following shows PUBLIC posts only; DMs/calls stay friends-only (server-enforced).
(function () {
  const nxcrN = n => Number(n || 0) >= 1000 ? (Math.round(n / 100) / 10) + 'K' : String(n || 0);
  let nxcrMe = null;
  window.nxcrMine = async function (force) { if (!nxcrMe || force) { try { nxcrMe = await api('/cr/user/' + S.me.id); } catch (e) { nxcrMe = null; } } return nxcrMe; };
  window.nxcrList = async function (uid, which, canRemove) {
    const v = sheet(`<h2>${which === 'followers' ? 'Followers' : 'Following'}</h2><div id="nxcrl"><p class="note">Loading…</p></div>`);
    let d; try { d = await api(`/cr/${which}/${uid}`); } catch (x) { v.querySelector('#nxcrl').innerHTML = `<p class="err">${esc(x.message)}</p>`; return; }
    const box = v.querySelector('#nxcrl');
    box.innerHTML = d.users.length ? d.users.map(u => `<div class="nxcr-row" data-u="${u.id}">${avatar(u, 40, false)}<span class="grow"><b>${esc(u.display_name)}</b> ${rb(u)}${u.creator ? ' <span class="nxcr-badge sm">⭐ Creator</span>' : ''}<br><small>@${esc(u.username)}</small></span>${canRemove && which === 'followers' ? `<button class="btn sm sec" data-rm="${u.id}">Remove</button>` : ''}</div>`).join('') : `<p class="note">${which === 'followers' ? 'No followers yet' : 'Not following any creators yet'}</p>`;
    box.querySelectorAll('.nxcr-row').forEach(r => r.onclick = e => { if (e.target.closest('[data-rm]')) return; v.close(); profileSheet(+r.dataset.u); });
    box.querySelectorAll('[data-rm]').forEach(b => b.onclick = async () => { if (!(await NXUI.confirm('Remove this follower? They can follow you again unless you block them.'))) return; try { await api('/cr/remove_follower', { body: { user_id: +b.dataset.rm } }); b.closest('.nxcr-row').remove(); toast('Follower removed'); } catch (x) { toast(x.message); } });
  };
  const nxcrGrid = (posts) => posts.length ? `<div class="nxcr-grid">${posts.map(p => {
    const img = p.kind === 'text' ? '' : (p.thumb || (p.kind === 'photo' ? p.media : '') || (p.images && p.images[0]) || '');
    return `<button class="nxcr-cell" data-p="${p.id}">${img ? `<img loading="lazy" src="${esc(img)}" alt="">` : `<span class="nxcr-txt">${esc((p.caption || p.title || '').slice(0, 80))}</span>`}${p.kind === 'video' || p.kind === 'short' || p.kind === 'reel' ? '<i class="nxcr-play">▶</i>' : ''}${p.visibility === 'public' ? '' : '<i class="nxcr-lock" title="Friends only">👥</i>'}</button>`;
  }).join('')}</div>` : '<p class="note" style="text-align:center">Nothing here yet</p>';
  async function nxcrTabs(host, uid) {
    host.innerHTML = `<div class="nxcr-tabbar"><button class="on" data-t="media">🖼️ Media</button><button data-t="open">▶️ Open Media</button></div><div class="nxcr-tabbody"><p class="note">Loading…</p></div>`;
    let cache = {};
    const load = async t => {
      host.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('on', b.dataset.t === t));
      const body = host.querySelector('.nxcr-tabbody');
      try { if (!cache[t]) cache[t] = await api(`/cr/media/${uid}?tab=${t}`); } catch (x) { body.innerHTML = `<p class="note">${esc(x.message)}</p>`; return; }
      const d = cache[t]; body.innerHTML = nxcrGrid(d.posts) + (d.friend ? '' : '<p class="note" style="text-align:center;font-size:12px">Showing public posts. Friends also see friends-only posts.</p>');
      body.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const p = d.posts.find(x => x.id === +b.dataset.p); if (p) openPostSheet(p); });
    };
    host.querySelectorAll('[data-t]').forEach(b => b.onclick = () => load(b.dataset.t));
    load('media');
  }
  const nxcrCounts = (d, uid) => `<div class="nxcr-counts"><button data-cl="followers"><b>${nxcrN(d.followers)}</b> Followers</button><button data-cl="following"><b>${nxcrN(d.following)}</b> Following</button></div>`;
  const nxcrWireCounts = (root, uid, mine) => root.querySelectorAll('[data-cl]').forEach(b => b.onclick = () => nxcrList(uid, b.dataset.cl, mine));
  // other people's profile
  if (typeof profileSheet === 'function') {
    const o = profileSheet;
    window.profileSheet = profileSheet = async function (uid, server) {
      const r = await o.apply(this, arguments);
      if (uid === S.me.id) return r;
      try {
        const v = [...document.querySelectorAll('.upveil .upage')].pop(); if (!v) return r;
        const d = await api('/cr/user/' + uid);
        const body = v.querySelector('.up-body'); if (!body || body.querySelector('.nxcr-counts')) return r;
        const nameEl = body.querySelector('.prof-user') || body.querySelector('.prof-name');
        if (d.creator && nameEl) nameEl.insertAdjacentHTML('afterend', `<div class="nxcr-head"><span class="nxcr-badge">⭐ Creator</span><span class="nxcr-handle">${esc(d.handle)}</span></div>`);
        if (d.creator || d.following) (body.querySelector('.nxcr-head') || nameEl).insertAdjacentHTML('afterend', nxcrCounts(d, uid));
        nxcrWireCounts(body, uid, false);
        const acts = body.querySelector('.up-actions');
        if (acts && d.can_follow) {
          acts.insertAdjacentHTML('beforeend', `<button class="btn ${d.i_follow ? 'sec' : 'nxcr-follow'}" id="nxcrfb">${d.i_follow ? 'Following ✓' : '➕ Follow'}</button>`);
          const fb = acts.querySelector('#nxcrfb'); let on = !!d.i_follow;
          fb.onclick = async () => { try { await api('/cr/follow', { body: { user_id: uid, on: !on } }); on = !on; fb.textContent = on ? 'Following ✓' : '➕ Follow'; fb.className = 'btn ' + (on ? 'sec' : 'nxcr-follow'); const c = body.querySelector('[data-cl="followers"] b'); if (c) c.textContent = nxcrN((parseInt(c.textContent) || 0) + (on ? 1 : -1)); toast(on ? 'Following ⭐ You will see their public posts' : 'Unfollowed'); } catch (x) { toast(x.message); } };
        }
        if (d.creator) { const tabs = document.createElement('div'); tabs.className = 'nxcr-tabs'; const anchor = body.querySelector('.ptabs2'); if (anchor) anchor.before(tabs); else body.appendChild(tabs); nxcrTabs(tabs, uid); }
      } catch (e) {}
      return r;
    };
  }
  // own profile: badge + counts
  async function nxcrOwn() {
    if (S.tab !== 'profile' || !S.me) return;
    const name = [...document.querySelectorAll('.prof-name')].find(e => !e.closest('.upage') && !e.closest('.veil')); if (!name || name.dataset.nxcr) return;
    name.dataset.nxcr = 1;
    const d = await nxcrMine(true); if (!d || !name.isConnected) return;
    const after = name.parentElement.querySelector('.prof-user') || name;
    after.insertAdjacentHTML('afterend', (d.creator ? `<div class="nxcr-head"><span class="nxcr-badge">⭐ Creator</span><span class="nxcr-handle">${esc(d.handle)}</span></div>` : '') + nxcrCounts(d, S.me.id));
    nxcrWireCounts(name.parentElement, S.me.id, true);
  }
  // Settings toggle
  async function nxcrSettings() {
    const help = document.querySelector('.mitem[data-x="help"]'); if (!help || document.getElementById('nxcrset')) return;
    help.closest('.mgroup').insertAdjacentHTML('beforebegin', `<div class="mgroup" id="nxcrset"><button class="mitem" id="nxcrtg"><span style="font-size:18px">⭐</span><span class="grow">Creator account<br><small style="color:var(--dim)" id="nxcrsub">Anyone your age can follow you and see your public posts</small></span><span class="nxcr-sw" id="nxcrsw"><i></i></span></button></div>`);
    const d = await nxcrMine(true); const sw = document.getElementById('nxcrsw'); if (sw && d) sw.classList.toggle('on', !!d.creator);
    document.getElementById('nxcrtg').onclick = async () => {
      const cur = !!(nxcrMe && nxcrMe.creator);
      if (!cur && !(await NXUI.confirm('Switch to a Creator account?\n\n• People your age can FOLLOW you without being friends\n• Followers see only posts you mark 🌍 Public\n• Followers can NOT message or call you (friends only)\n\nYou can switch back anytime.'))) return;
      try { await api('/cr/me', { body: { on: !cur } }); await nxcrMine(true); document.getElementById('nxcrsw')?.classList.toggle('on', !cur); toast(!cur ? 'You are a Creator now ⭐' : 'Back to a normal account'); } catch (x) { toast(x.message); }
    };
  }
  // Discovery: Creators row
  if (typeof renderDiscoverTab === 'function') {
    const od = renderDiscoverTab;
    window.renderDiscoverTab = renderDiscoverTab = async function (m) {
      const r = await od.apply(this, arguments);
      try {
        const d = await api('/cr/suggest'); if (!d.creators.length) return r;
        const host = document.getElementById('disc'); if (!host || S.tab !== 'discover') return r;
        if (host.querySelector('.nxcr-row-sug')) return r;
        host.insertAdjacentHTML('afterbegin', `<div class="nxcr-row-sug"><div class="nxcr-h">⭐ Creators <small>people your age you can follow</small></div><div class="nxcr-scroll">${d.creators.map(c => `<div class="nxcr-card" data-u="${c.id}">${avatar(c, 56, false)}<b>${esc(c.display_name)}</b><small>@${esc(c.username)} · ${nxcrN(c.followers)}</small><button class="btn sm nxcr-follow" data-f="${c.id}">Follow</button></div>`).join('')}</div></div>`);
        host.querySelectorAll('.nxcr-card').forEach(c => c.onclick = e => { if (e.target.closest('[data-f]')) return; profileSheet(+c.dataset.u); });
        host.querySelectorAll('.nxcr-card [data-f]').forEach(b => b.onclick = async () => { try { await api('/cr/follow', { body: { user_id: +b.dataset.f, on: true } }); b.textContent = 'Following ✓'; b.className = 'btn sm sec'; b.disabled = true; } catch (x) { toast(x.message); } });
      } catch (e) {}
      return r;
    };
  }
  new MutationObserver(() => { try { nxcrSettings(); nxcrOwn(); } catch (e) {} }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  const css = document.createElement('style'); css.textContent = `
  .nxcr-head{display:flex;gap:8px;align-items:center;margin:4px 0 2px;flex-wrap:wrap}
  .nxcr-badge{background:linear-gradient(135deg,#f0b232,#eb459e);color:#fff;font-weight:800;font-size:12px;border-radius:999px;padding:3px 9px}
  .nxcr-badge.sm{font-size:10px;padding:1px 6px}.nxcr-handle{color:#8ea1ff;font-weight:700}
  .nxcr-counts{display:flex;gap:18px;margin:8px 0}.nxcr-counts button{background:none;border:0;color:var(--dim,#aaa);font:inherit;padding:0;cursor:pointer}.nxcr-counts b{color:var(--text,#fff);font-size:16px;margin-right:3px}
  .nxcr-follow{background:linear-gradient(135deg,#5865F2,#eb459e)!important;color:#fff!important;border:0}
  .nxcr-tabs{margin:12px 0}.nxcr-tabbar{display:flex;border-bottom:1px solid rgba(255,255,255,.08)}
  .nxcr-tabbar button{flex:1;background:none;border:0;color:var(--dim,#aaa);font:inherit;font-weight:700;padding:10px;border-bottom:2px solid transparent;cursor:pointer}.nxcr-tabbar button.on{color:var(--text,#fff);border-color:#5865F2}
  .nxcr-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin-top:6px}
  .nxcr-cell{position:relative;aspect-ratio:1;border:0;padding:0;background:var(--bg2,#1a1a22);overflow:hidden;cursor:pointer;border-radius:4px}
  .nxcr-cell img{width:100%;height:100%;object-fit:cover}.nxcr-txt{display:flex;align-items:center;justify-content:center;height:100%;padding:6px;font-size:12px;color:#fff;background:linear-gradient(135deg,#5865F2,#eb459e);text-align:center}
  .nxcr-play,.nxcr-lock{position:absolute;top:4px;right:5px;font-style:normal;font-size:12px;text-shadow:0 1px 3px #000}.nxcr-lock{left:5px;right:auto}
  .nxcr-row{display:flex;gap:10px;align-items:center;padding:8px 2px;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer}.nxcr-row small{color:var(--dim)}
  .nxcr-sw{width:42px;height:24px;border-radius:12px;background:#444;position:relative;flex:none;transition:.2s}.nxcr-sw i{position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:.2s}
  .nxcr-sw.on{background:#23a55a}.nxcr-sw.on i{left:21px}
  .nxcr-row-sug{margin:8px 12px 4px;width:calc(100% - 24px);flex:0 0 auto;box-sizing:border-box}.nxcr-h{font-weight:800;margin:4px 2px 8px}.nxcr-h small{color:var(--dim);font-weight:500;margin-left:6px;font-size:12px}
  .nxcr-scroll{display:flex;gap:10px;overflow-x:auto;padding-bottom:6px;scrollbar-width:none}
  .nxcr-card{flex:none;width:118px;background:var(--bg2,#17171f);border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:12px 8px;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;cursor:pointer}
  .nxcr-card b{font-size:13px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nxcr-card small{color:var(--dim);font-size:11px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`;
  document.head.appendChild(css);
})();
