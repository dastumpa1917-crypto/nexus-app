// Nexus v3.3 PART 4 — Connections on profile (globals nxcn*). Typed handles/links only; the server validates https + known domains.
(function () {
  const NXCN = [
    ['instagram', 'Instagram', '📸', '#E1306C', '@username or instagram.com link'],
    ['discord', 'Discord', '🎮', '#5865F2', 'Discord username'],
    ['youtube', 'YouTube', '▶️', '#FF0000', '@channel or youtube.com link'],
    ['spotify', 'Spotify', '🎵', '#1DB954', 'open.spotify.com link or user id'],
    ['x', 'X', '𝕏', '#111', '@username or x.com link'],
    ['twitch', 'Twitch', '🟣', '#9146FF', 'username or twitch.tv link'],
    ['github', 'GitHub', '🐙', '#333', 'username or github.com link'],
    ['reddit', 'Reddit', '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><circle cx="10" cy="11.5" r="6" fill="#fff"/><circle cx="7.6" cy="11" r="1" fill="#FF4500"/><circle cx="12.4" cy="11" r="1" fill="#FF4500"/><path d="M7.5 13.6q2.5 1.6 5 0" stroke="#FF4500" stroke-width=".9" fill="none" stroke-linecap="round"/><circle cx="14.6" cy="4.2" r="1.3" fill="#fff"/><path d="M10 5.5l1-3.2 3.5.9" stroke="#fff" stroke-width=".9" fill="none"/></svg>', '#FF4500', 'u/username or reddit.com/user link'],
  ];
  const nxcnMeta = k => NXCN.find(x => x[0] === k) || [k, k, '🔗', '#555', ''];
  window.nxcnChips = function (links) {
    if (!links || !links.length) return '';
    return `<div class="pcard nxcn-card"><h4>Connections</h4><div class="nxcn-chips">${links.map(l => { const m = nxcnMeta(l.kind);
      const inner = `<span class="nxcn-ic" style="background:${m[3]}">${m[2]}</span><span class="nxcn-t"><b>${esc(m[1])}</b><small>${esc(l.handle)}</small></span>`;
      return l.url && /^https:\/\//.test(l.url) ? `<a class="nxcn-chip" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer nofollow">${inner}<span class="nxcn-go">↗</span></a>` : `<span class="nxcn-chip" data-copy="${esc(l.handle)}">${inner}</span>`; }).join('')}</div></div>`;
  };
  const nxcnWire = root => root.querySelectorAll('[data-copy]').forEach(c => c.onclick = () => { try { navigator.clipboard.writeText(c.dataset.copy); toast('Copied ' + c.dataset.copy); } catch (e) {} });
  window.nxcnEdit = async function (after) {
    let d; try { d = await api('/cn/me'); } catch (x) { return toast(x.message); }
    const cur = {}; d.links.forEach(l => cur[l.kind] = l);
    const v = sheet(`<h2>🔗 Connections</h2><p class="sub">Add your other accounts. Just type your username or paste a link (https only). No login needed.</p>
      ${NXCN.map(([k, n, ic, col, ph]) => `<div class="nxcn-ed" data-k="${k}"><span class="nxcn-ic" style="background:${col}">${ic}</span><div class="grow"><b>${n}</b><input class="in" data-v="${k}" placeholder="${esc(ph)}" value="${esc(cur[k] ? (cur[k].url || cur[k].handle) : '')}" autocapitalize="off" autocomplete="off" maxlength="200"></div>
        <button type="button" class="nxcn-vis ${cur[k] && cur[k].vis === 'everyone' ? 'ev' : ''}" data-vis="${k}" title="Who can see">${cur[k] && cur[k].vis === 'everyone' ? '🌍 Everyone' : '👥 Friends'}</button></div>`).join('')}
      <p class="note">👥 Friends = only your friends see it. 🌍 Everyone = people your age can see it too. Leave a box empty to remove it.</p>
      <div class="err" id="nxcnerr"></div><button class="btn full" id="nxcnsave">Save connections</button>`);
    v.querySelectorAll('[data-vis]').forEach(b => b.onclick = () => { const ev = !b.classList.contains('ev'); b.classList.toggle('ev', ev); b.textContent = ev ? '🌍 Everyone' : '👥 Friends'; });
    v.querySelector('#nxcnsave').onclick = async () => {
      const links = NXCN.map(([k]) => ({ kind: k, value: v.querySelector(`[data-v="${k}"]`).value.trim(), vis: v.querySelector(`[data-vis="${k}"]`).classList.contains('ev') ? 'everyone' : 'friends' })).filter(l => l.value);
      v.querySelectorAll('.nxcn-ed').forEach(r => r.classList.remove('bad'));
      try { const r = await api('/cn/me', { body: { links } }); v.close(); toast('Connections saved 🔗'); after && after(r.links); }
      catch (x) { v.querySelector('#nxcnerr').textContent = x.message; }
    };
  };
  // Edit Profile → Connections row
  function nxcnEditInject() {
    const b = document.getElementById('nxedb'); if (!b || b.querySelector('#nxcnrow')) return;
    const tab = b.querySelector('.nxps-tabs [data-tb="main"]'); if (!tab || !tab.classList.contains('on')) return;
    const bio = b.querySelector('#nxbio'); const f = bio ? bio.closest('.nxps-f') : null; if (!f) return;
    f.insertAdjacentHTML('afterend', `<div class="nxps-f" id="nxcnrow"><div class="lb">Connections</div><button type="button" class="nxps-row nxcn-open" style="width:100%"><span style="font-size:20px">🔗</span><span class="grow" style="text-align:left">Instagram, Discord, YouTube, Spotify, X, Twitch, GitHub<small id="nxcncount" style="display:block;color:var(--dim)">Tap to add</small></span><span class="chev">›</span></button></div>`);
    const set = l => { const c = document.getElementById('nxcncount'); if (c) c.textContent = l && l.length ? l.length + ' added · ' + l.map(x => nxcnMeta(x.kind)[1]).join(', ') : 'Tap to add'; };
    api('/cn/me').then(d => set(d.links)).catch(() => {});
    b.querySelector('.nxcn-open').onclick = () => nxcnEdit(set);
  }
  // own profile + other profiles: show chips
  async function nxcnOwn() {
    if (S.tab !== 'profile' || !S.me) return;
    const name = [...document.querySelectorAll('.prof-name')].find(e => !e.closest('.upage') && !e.closest('.veil')); if (!name || name.dataset.nxcn) return;
    name.dataset.nxcn = 1;
    let d; try { d = await api('/cn/user/' + S.me.id); } catch (e) { return; }
    if (!name.isConnected) return;
    const box = name.parentElement; const card = box.querySelector('.pcard');
    const html = d.links.length ? nxcnChips(d.links) : `<div class="pcard nxcn-card"><h4>Connections</h4><button class="btn sm sec" id="nxcnadd">🔗 Add Instagram, Discord, YouTube…</button></div>`;
    if (card) card.insertAdjacentHTML('beforebegin', html); else box.insertAdjacentHTML('beforeend', html);
    nxcnWire(box); const add = box.querySelector('#nxcnadd'); if (add) add.onclick = () => nxcnEdit(() => { S.tab = 'profile'; renderTab(); });
  }
  if (typeof profileSheet === 'function') {
    const o = profileSheet;
    window.profileSheet = profileSheet = async function (uid) {
      const r = await o.apply(this, arguments);
      if (uid === S.me.id) return r;
      try {
        const v = [...document.querySelectorAll('.upveil .upage')].pop(); if (!v) return r;
        const d = await api('/cn/user/' + uid); if (!d.links.length) return r;
        const body = v.querySelector('.up-body'); if (!body || body.querySelector('.nxcn-card')) return r;
        const anchor = body.querySelector('.nxcr-tabs') || body.querySelector('.ptabs2');
        if (anchor) anchor.insertAdjacentHTML('beforebegin', nxcnChips(d.links)); else body.insertAdjacentHTML('beforeend', nxcnChips(d.links));
        nxcnWire(body);
      } catch (e) {}
      return r;
    };
  }
  new MutationObserver(() => { try { nxcnEditInject(); nxcnOwn(); } catch (e) {} }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  const css = document.createElement('style'); css.textContent = `
  .nxcn-chips{display:flex;flex-direction:column;gap:6px;margin-top:6px}
  .nxcn-chip{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.05);color:inherit;text-decoration:none;cursor:pointer}
  .nxcn-ic{width:30px;height:30px;border-radius:9px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:15px;flex:none;font-weight:800}
  .nxcn-t{display:flex;flex-direction:column;flex:1;min-width:0}.nxcn-t small{color:var(--dim);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nxcn-go{color:var(--dim)}
  .nxcn-ed{display:flex;gap:10px;align-items:center;margin:8px 0}.nxcn-ed .grow{flex:1;min-width:0}.nxcn-ed b{font-size:13px}.nxcn-ed .in{margin-top:3px;padding:8px 10px;font-size:14px}
  .nxcn-vis{flex:none;border:1px solid rgba(255,255,255,.15);background:transparent;color:var(--text,#fff);border-radius:999px;padding:5px 8px;font:inherit;font-size:11px;cursor:pointer;white-space:nowrap}
  .nxcn-vis.ev{background:#23a55a;border-color:#23a55a}`;
  document.head.appendChild(css);
})();
