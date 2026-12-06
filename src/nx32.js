// Nexus v39 — SERVER BOTS client (globals NXBT*). Bot messages, "/" command dropdown, Bot Store, Owner Dashboard (bot subscriptions + AI key).
(function () {
  const NXBT = window.NXBT = { cmds: {}, polls: {}, store: null };
  const bu = (c, id) => (c && c.users && c.users[id]) || null;
  const botAv = (u, size) => `<span class="av nxbt-av" style="width:${size}px;height:${size}px;background:${u && u.bot_color ? u.bot_color : '#7B5CFF'};font-size:${Math.round(size * .52)}px">${esc((u && u.bot_emoji) || '🤖')}</span>`;
  // ---- bot messages: emoji avatar, BOT tag, "used /cmd", poll + DJ cards ----
  if (typeof msgHtml === 'function') {
    const o = window.msgHtml || msgHtml;
    const nw = function (m, prev, c) {
      let h = o.apply(this, arguments);
      if (!m || !(m.user_id < 0) || m.kind === 'system') return h;
      try {
        const u = bu(c, m.user_id) || { id: m.user_id, bot: 1 }; const mt = metaOf(m); const b = mt.bot || {};
        h = h.replace(/<div class="gut">[\s\S]*?<\/div>(\s*)<div class="body">/, (all, sp) => all.includes('data-uid') ? `<div class="gut"><span data-uid="${m.user_id}" style="cursor:pointer">${botAv(u, 40)}</span></div>${sp}<div class="body">` : all);
        h = h.replace(/(<b data-uid="-\d+"[^>]*>[^<]*<\/b>)/, '$1<span class="nxbt-tag">BOT</span>');
        h = h.replace('<div class="msg ', '<div class="msg nxbt-msg ');
        const used = b.cmd ? `<div class="nxbt-used">↪ <b>${esc(b.by_name || 'Someone')}</b> used <code>${esc(b.cmd)}</code></div>` : '';
        let extra = '';
        if (mt.poll && mt.poll.id) extra = `<div class="nxbt-poll" data-poll="${+mt.poll.id}">${pollInner(mt.poll.id, mt.poll)}</div>`;
        if (mt.dj && mt.dj.ext) extra = `<button type="button" class="nxbt-dj" data-dj="${esc(JSON.stringify(mt.dj))}"><img src="${esc(mt.dj.thumb || '')}" alt="" loading="lazy"><span><b>${esc(mt.dj.title)}</b><small>${esc(mt.dj.artist || '')}</small></span><i>▶</i></button>`;
        if (mt.anime && m.image) extra += `<small class="nxbt-src">${esc(mt.anime)} · via nekos.best</small>`;
        if (used || extra) {
          const i = h.indexOf('<div class="txt');
          if (i >= 0) { const j = h.indexOf('</div>', i) + 6; h = h.slice(0, i) + used + h.slice(i, j) + (mt.poll ? '' : '') + h.slice(j); }
          if (extra) { const k = h.lastIndexOf('</div></div>'); if (k > 0) h = h.slice(0, k) + extra + h.slice(k); }
        }
        if (mt.poll) setTimeout(fillPolls, 0);
      } catch (e) {}
      return h;
    };
    window.msgHtml = nw; try { msgHtml = nw; } catch (e) {}
  }
  function pollInner(id, p) {
    const d = NXBT.polls[id]; const opts = (d && d.opts) || p.opts || []; const tot = d ? d.counts.reduce((a, b) => a + b, 0) : 0;
    return opts.map((o, i) => { const n = d ? d.counts[i] : 0; const pc = tot ? Math.round(n / tot * 100) : 0;
      return `<button type="button" class="nxbt-opt ${d && d.mine === i ? 'on' : ''}" data-pv-poll="${id}" data-opt="${i}"><i style="width:${pc}%"></i><span>${esc(o)}</span><b>${d ? n : ''}</b></button>`; }).join('') + `<small class="nxbt-pt">${d ? tot + ' vote' + (tot === 1 ? '' : 's') + ' · tap to vote' : 'Loading votes…'}</small>`;
  }
  async function loadPoll(id, opt) {
    try { const d = await api('/bt/poll/' + id + (opt != null ? '/vote' : ''), opt != null ? { body: { opt } } : {}); NXBT.polls[id] = d; document.querySelectorAll(`.nxbt-poll[data-poll="${id}"]`).forEach(el => { el.innerHTML = pollInner(id, d); el.dataset.ok = '1'; }); } catch (x) { if (opt != null) toast(x.message); }
  }
  function fillPolls() { document.querySelectorAll('.nxbt-poll[data-poll]:not([data-ok])').forEach(el => { el.dataset.ok = '1'; if (NXBT.polls[el.dataset.poll]) el.innerHTML = pollInner(el.dataset.poll, {}); else loadPoll(+el.dataset.poll); }); }
  // clicks: bot avatar/name → bot card; poll votes; DJ play
  document.addEventListener('click', e => {
    const v = e.target.closest && e.target.closest('[data-pv-poll]');
    if (v) { e.preventDefault(); e.stopPropagation(); loadPoll(+v.dataset.pvPoll, +v.dataset.opt); return; }
    const dj = e.target.closest && e.target.closest('.nxbt-dj');
    if (dj) { e.preventDefault(); e.stopPropagation(); try { const s = JSON.parse(dj.dataset.dj); if (window.NXNM && NXNM.play) NXNM.play(s); else toast('Music player not ready'); } catch (x) {} return; }
    const b = e.target.closest && e.target.closest('[data-uid^="-"],[data-pv^="-"]');
    if (b) { e.preventDefault(); e.stopPropagation(); const id = +(b.dataset.uid || b.dataset.pv); const u = bu(S.chat, id); botCard(u || { id, display_name: 'Bot' }); }
  }, true);
  function botCard(u) {
    const cm = (NXBT.cmds[S.chat && S.chat.server && S.chat.server.id] || { list: [] }).list.filter(x => x.bot === u.bot_key);
    sheet(`<div class="nxbt-card">${botAv(u, 72)}<h3>${esc(u.display_name)} <span class="nxbt-tag">BOT</span></h3><p>${esc(u.bio || '')}</p>${cm.length ? `<div class="nxbt-h">Commands</div>${cm.map(x => `<div class="nxbt-ci"><code>${esc(x.cmd)}</code><small>${esc(x.desc)}</small></div>`).join('')}` : ''}<p class="nxbt-s">Bots are not real people. They only work in servers.</p></div>`);
  }
  // ---- api wrapper: timezone for /alex, ephemeral bot replies ("only you can see this") ----
  if (typeof api === 'function') {
    const o = api;
    api = window.api = async function (path, opt) {
      const isMsg = /^\/conv\/\d+\/messages$/.test(path) && opt && opt.body && typeof opt.body === 'object';
      if (isMsg) opt = { ...opt, body: { ...opt.body, tzo: new Date().getTimezoneOffset() } };
      const d = await o.call(this, path, opt);
      if (isMsg && d && S.chat) {
        if (Array.isArray(d.users)) for (const u of d.users) if (u && u.id) S.chat.users[u.id] = { ...(S.chat.users[u.id] || {}), ...u };
        if (d.later && !d.message) { const cid = opt.body.cid; if (cid) { S.chat.msgs = S.chat.msgs.filter(x => x.id !== cid); setTimeout(() => { try { drawMessages(false); } catch (e) {} }, 0); } }
        if (d.ephemeral) { const cid = opt.body.cid; if (cid) { S.chat.msgs = S.chat.msgs.filter(x => x.id !== cid); setTimeout(() => { try { drawMessages(false); } catch (e) {} }, 0); } showEph(d.ephemeral, (d.users || [])[0]); }
      }
      return d;
    };
  }
  window.NXBT_showEph = (ep, u) => showEph(ep, u); // v39c
  function showEph(ep, u) {
    const chat = document.getElementById('chat') || document.body; let el = document.getElementById('nxbteph');
    if (!el) { el = document.createElement('div'); el.id = 'nxbteph'; el.className = 'nxbt-eph'; (document.querySelector('#chat .composer') || document.querySelector('#ctext')?.closest('div') || chat).insertAdjacentElement('beforebegin', el); }
    const ff = Array.isArray(ep.ff) ? ep.ff : null; // v39c friend finder: tappable people
    const txt = ff && ff.length ? String(ep.text || '').split('\n')[0] : ep.text;
    const ffh = ff && ff.length ? `<div class="nx39c-ff">${ff.map(x => `<button type="button" class="nx39c-ffrow" data-ffu="${+x.id}">${avatar(x, 30)}<span class="t"><b>@${esc(x.username)}</b><small>${esc(x.reason)}</small></span><span class="nx39c-go">View ›</span></button>`).join('')}<small class="nx39c-ffnote">Tap to open their profile. You send the friend request yourself 🤝</small></div>` : '';
    el.innerHTML = `${botAv(u || {}, 28)}<div class="grow"><b>${esc((u && u.display_name) || 'Bot')} <span class="nxbt-tag">BOT</span></b><span style="white-space:pre-line">${esc(txt)}</span>${ffh}<small>👁️ Only you can see this</small></div><button type="button" aria-label="Close" class="nx39c-x">✕</button>`;
    el.querySelector('.nx39c-x').onclick = () => el.remove();
    el.querySelectorAll('[data-ffu]').forEach(b => b.onclick = () => { try { profileSheet(+b.dataset.ffu); } catch (e) {} });
  }
  // ---- "/" dropdown in server chats ----
  let box = null, seq = 0;
  const hide = () => { if (box) box.remove(); box = null; };
  async function cmdsFor(sid, force) {
    const c = NXBT.cmds[sid]; if (!force && c && Date.now() - c.at < 60000) return c.list;
    const d = await api('/bt/server/' + sid + '/cmds'); NXBT.cmds[sid] = { at: Date.now(), list: d.cmds || [] }; return NXBT.cmds[sid].list;
  }
  document.addEventListener('input', async e => {
    const ta = e.target; if (!ta || ta.id !== 'ctext') return;
    if (window.NXSL) return hide(); // v39b: the new "/" bot list (nx37.js) replaces this one
    const sv = S.chat && S.chat.server; const v = ta.value;
    if (!sv || !v.startsWith('/') || v.includes('\n') || v.length > 40) return hide();
    const q = v.slice(1).toLowerCase(); const my = ++seq;
    let list; try { list = await cmdsFor(sv.id); } catch (x) { return; } if (my !== seq) return;
    const it = list.filter(x => !q || x.cmd.slice(1).toLowerCase().startsWith(q) || x.name.toLowerCase().startsWith(q) || (q.length > 1 && x.cmd.toLowerCase().includes(q))).slice(0, 40);
    if (!box) { box = document.createElement('div'); box.className = 'nxbt-box'; document.body.appendChild(box); }
    if (!list.length) box.innerHTML = `<div class="nxbt-empty">🤖 No bots in this server yet.${sv.owner_id === S.me.id ? '<br>Add some in Server settings → 🤖 Bot Store.' : ''}</div>`;
    else if (!it.length) box.innerHTML = '<div class="nxbt-empty">No matching command</div>';
    else { let last = ''; box.innerHTML = it.map(x => { const hd = x.bot !== last ? `<div class="nxbt-bh">${esc(x.emoji)} ${esc(x.name)}</div>` : ''; last = x.bot; return hd + `<button type="button" class="nxbt-it" data-cmd="${esc(x.cmd)}"><span class="nxbt-ic" style="background:${esc(x.color)}">${esc(x.emoji)}</span><span><b>${esc(x.cmd)}</b><small>${esc(x.desc)}</small></span></button>`; }).join(''); }
    const r = ta.getBoundingClientRect(); const h = Math.min(300, box.scrollHeight || 240);
    box.style.left = Math.max(8, r.left) + 'px'; box.style.width = Math.min(360, innerWidth - 16) + 'px'; box.style.top = Math.max(8, r.top - h - 8) + 'px';
    box.querySelectorAll('[data-cmd]').forEach(b => b.onmousedown = b.ontouchstart = ev => { ev.preventDefault(); const t = b.dataset.cmd.split(/\s[<\[]/)[0].split(' @')[0].replace(/\|.*$/, '').trim(); ta.value = t + ' ' + (b.dataset.cmd.includes('@user') ? '@' : ''); ta.focus(); try { ta.oninput && ta.oninput(); } catch (x) {} hide(); });
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
  document.addEventListener('focusout', e => { if (e.target && e.target.id === 'ctext') setTimeout(hide, 150); });
  // ---- Bot Store (Server settings) ----
  const fmtD = t => new Date(t).toLocaleDateString([], { day: 'numeric', month: 'short' });
  NXBT.openStore = async function (sid) {
    let d; try { d = await api('/bt/server/' + sid); } catch (x) { return toast(x.message); }
    const v = sheet(`<div class="nxbt-store"><h3 style="margin:0">🤖 Bot Store</h3><p class="nxbt-s" style="text-align:left">${d.owner ? `You have <b>${d.bal}</b> Parabits. Bots are paid every 30 days from your balance. Removing a bot gives no refund.` : d.can_manage ? 'You can add bots. The server owner pays the Parabits.' : 'Only the owner (or people the owner allows) can add bots.'}</p>
      ${d.bots.map(b => `<div class="nxbt-row">${botAv({ bot_emoji: b.emoji, bot_color: b.color }, 44)}<div class="grow"><b>${esc(b.name)}</b> <span class="nxbt-price">${b.price ? b.price + ' Parabits / month' : 'Free'}</span><small>${esc(b.desc)}</small><small class="nxbt-cmdl">${b.cmds.slice(0, 3).map(esc).join(' · ')}</small>${b.installed ? `<small class="nxbt-st">${b.paused ? '⏸️ Paused: not enough Parabits at renewal' : '✅ Active · renews ' + fmtD(b.paid_until)}</small>` : ''}</div>
        ${d.can_manage ? (b.installed ? (b.paused ? `<button class="btn sm" data-res="${b.key}">Resume</button>` : `<button class="btn sm sec" data-rm="${b.key}">Remove</button>`) : `<button class="btn sm" data-add="${b.key}">${b.price ? 'Add · ' + b.price : 'Add'}</button>`) : ''}</div>`).join('')}
      ${d.owner ? `<div class="nxbt-h">🔑 Manage bots access</div><p class="nxbt-s" style="text-align:left">These roles and members can add and remove bots (you still pay). Mods with “Kick / ban” can use Guard and Welcome commands.</p>
        ${d.roles.length ? d.roles.map(r => `<label class="ptog"><span class="grow"><b style="color:${esc(r.color)}">${esc(r.name)}</b></span><input type="checkbox" data-role="${r.id}" ${d.access.some(a => a.kind === 'role' && a.ref === r.id) ? 'checked' : ''}><i class="sw"></i></label>`).join('') : '<p class="nxbt-s" style="text-align:left">No roles yet.</p>'}
        ${d.access_users.map(u => `<div class="nxbt-au">@${esc(u.username)}<button class="btn sm sec" data-unu="${u.id}">Remove</button></div>`).join('')}
        <div style="display:flex;gap:8px;margin-top:6px"><input class="in" id="nxbtau" placeholder="@username" style="flex:1"><button class="btn sm" id="nxbtaug">Allow</button></div>` : ''}</div>`);
    const again = () => { try { v.close(); } catch (e) {} NXBT.cmds = {}; NXBT.openStore(sid); };
    v.querySelectorAll('[data-add],[data-res]').forEach(btn => btn.onclick = async () => {
      const key = btn.dataset.add || btn.dataset.res; const b = d.bots.find(x => x.key === key);
      if (b.price && !(await NXUI.confirm(`${btn.dataset.res ? 'Resume' : 'Add'} ${b.name} for ${b.price} Parabits?\n\nPaid now from the owner's balance, then again every 30 days. If there aren't enough Parabits at renewal, the bot pauses. No refunds.`))) return;
      btn.disabled = true; try { const r = await api('/bt/server/' + sid + '/' + (btn.dataset.res ? 'resume' : 'add'), { body: { bot: key } }); toast(`${b.emoji} ${b.name} added${r.paid ? ' · −' + r.paid + ' Parabits' : ''}`); again(); } catch (x) { toast(x.message); btn.disabled = false; }
    });
    v.querySelectorAll('[data-rm]').forEach(btn => btn.onclick = async () => { const b = d.bots.find(x => x.key === btn.dataset.rm); if (!(await NXUI.confirm(`Remove ${b.name}? There is no refund for the rest of the month.`))) return; try { await api('/bt/server/' + sid + '/remove', { body: { bot: b.key } }); toast(`${b.name} removed`); again(); } catch (x) { toast(x.message); } });
    v.querySelectorAll('[data-role]').forEach(cb => cb.onchange = async () => { try { await api('/bt/server/' + sid + '/access', { body: { kind: 'role', ref: +cb.dataset.role, on: cb.checked } }); toast(cb.checked ? 'Role can manage bots ✓' : 'Access removed'); } catch (x) { toast(x.message); cb.checked = !cb.checked; } });
    v.querySelectorAll('[data-unu]').forEach(b => b.onclick = async () => { try { await api('/bt/server/' + sid + '/access', { body: { kind: 'user', ref: +b.dataset.unu, on: false } }); again(); } catch (x) { toast(x.message); } });
    const g = v.querySelector('#nxbtaug'); if (g) g.onclick = async () => { try { await api('/bt/server/' + sid + '/access', { body: { kind: 'user', username: v.querySelector('#nxbtau').value.trim() } }); toast('They can manage bots now ✓'); again(); } catch (x) { toast(x.message); } };
  };
  // ---- Owner Dashboard: bot subscriptions + AI key ----
  NXBT.admin = async function () {
    let d; try { d = await api('/bt/admin'); } catch (x) { return toast(x.message); }
    sheet(`<h3 style="margin:0 0 6px">🤖 Bot subscriptions</h3><p class="nxbt-s" style="text-align:left">${d.subs.length} bots in servers · ${d.total_paid} Parabits paid in ${d.payments} payments</p>
      ${d.subs.length ? d.subs.map(s => `<div class="nxbt-row"><span style="font-size:24px">${esc(s.emoji)}</span><div class="grow"><b>${esc(s.name)}</b> in <b>${esc(s.server_name)}</b><small>👑 @${esc(s.owner_username)} · ${s.price ? s.price + ' Parabits/month' : 'Free'} · ${s.paused ? '⏸️ paused' : 'renews ' + fmtD(s.paid_until)} · added ${fmtD(s.started_at)}</small></div></div>`).join('') : '<p class="nxbt-s">No bots added yet.</p>'}`);
  };
  NXBT.ai = async function () {
    let d; try { d = await api('/bt/ai'); } catch (x) { return toast(x.message); }
    const v = sheet(`<h3 style="margin:0 0 6px">🤖 AI key (Gemini)</h3><p class="nxbt-s" style="text-align:left">With a key, Mimi, Roxy, Jimmi and Alex write smart replies (kid-safe rules, max ${d.cap} AI replies per server per day). Without it they use ready-made replies. The key stays on the server and is never shown again.</p>
      <p><b>${d.saved ? `Saved ✓ (…${esc(d.last4)})` : 'No key saved'}</b></p>
      <input class="in" id="nxbtak" type="password" autocomplete="off" placeholder="${d.saved ? 'Paste a new key to replace' : 'Paste your Gemini API key'}" style="width:100%">
      <div style="display:flex;gap:8px;margin-top:8px"><button class="btn full" id="nxbtaks">${d.saved ? 'Replace' : 'Save'}</button>${d.saved ? '<button class="btn full sec" id="nxbtakr">Remove</button>' : ''}</div>`);
    v.querySelector('#nxbtaks').onclick = async () => { const k = v.querySelector('#nxbtak').value.trim(); if (!k) return toast('Paste the key first'); try { const r = await api('/bt/ai', { body: { key: k } }); toast(`Saved ✓ (…${r.last4})`); try { v.close(); } catch (e) {} } catch (x) { toast(x.message); } };
    const rm = v.querySelector('#nxbtakr'); if (rm) rm.onclick = async () => { if (!(await NXUI.confirm('Remove the AI key? Bots go back to ready-made replies.'))) return; try { await api('/bt/ai', { body: { remove: true } }); toast('Key removed'); try { v.close(); } catch (e) {} } catch (x) { toast(x.message); } };
  };
  new MutationObserver(() => {
    const scr = document.querySelector('.sset');
    if (scr && !scr.querySelector('#nxbtcard') && window.NXPV && NXPV.cur) {
      const anchor = scr.querySelector('#nxpvcard') || (scr.querySelector('[data-x=newcode]') && scr.querySelector('[data-x=newcode]').closest('.sscard'));
      if (anchor) { anchor.insertAdjacentHTML('afterend', `<div class="sscard" id="nxbtcard"><div class="sshead">🤖 Bots</div><p class="nxbt-s" style="text-align:left;margin:0 0 8px">Add bots like Big man, Mimi, Alex, Guard and more. Members type / in the chat to use them.</p><button class="btn full" id="nxbtopen">Open Bot Store</button></div>`); const sid = NXPV.cur; scr.querySelector('#nxbtopen').onclick = () => NXBT.openStore(sid); }
    }
    const sb = document.getElementById('nxpvadm') || document.getElementById('nxowsongs');
    if (sb && !document.getElementById('nxbtadm')) {
      sb.insertAdjacentHTML('afterend', '<button class="btn full sec" id="nxbtadm" style="margin:4px 0">🤖 Bot subscriptions (all servers)</button><button class="btn full sec" id="nxbtai" style="margin:4px 0">🔑 AI key for bots (Gemini)</button>');
      document.getElementById('nxbtadm').onclick = () => NXBT.admin(); document.getElementById('nxbtai').onclick = () => NXBT.ai();
    }
  }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  const css = document.createElement('style'); css.textContent = `
  .nxbt-av{display:inline-flex!important;align-items:center;justify-content:center;border-radius:50%;flex:none;box-shadow:inset 0 0 0 2px rgba(255,255,255,.18)}
  .nxbt-tag{display:inline-block!important;margin-left:6px;padding:1px 5px;border-radius:4px;background:#5865F2!important;color:#fff!important;font-size:10px!important;font-weight:800;letter-spacing:.4px;vertical-align:middle;line-height:14px}
  .nxbt-used{font-size:12px;color:var(--dim,#aaa);margin:0 0 2px}.nxbt-used code{background:rgba(255,255,255,.08);padding:0 4px;border-radius:4px;color:var(--text,#fff)}
  .nxbt-msg .img{max-width:min(280px,70vw);border-radius:12px}.nxbt-src{display:block;color:var(--dim,#888);font-size:10.5px;margin-top:2px}
  .nxbt-poll{margin-top:6px;max-width:320px;display:flex;flex-direction:column;gap:5px}
  .nxbt-opt{position:relative;display:flex;align-items:center;gap:8px;width:100%;padding:9px 12px;border:1px solid rgba(255,255,255,.14);border-radius:10px;background:rgba(255,255,255,.04);color:var(--text,#fff);font:inherit;text-align:left;overflow:hidden;cursor:pointer}
  .nxbt-opt i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#7B5CFF55,#EC489944);transition:width .3s}.nxbt-opt span,.nxbt-opt b{position:relative}.nxbt-opt span{flex:1}.nxbt-opt.on{border-color:#a78bfa}
  .nxbt-pt{color:var(--dim,#999);font-size:11.5px}
  .nxbt-dj{display:flex;align-items:center;gap:10px;margin-top:6px;max-width:320px;width:100%;padding:8px;border:0;border-radius:14px;background:linear-gradient(135deg,#d946ef33,#7B5CFF33);color:var(--text,#fff);text-align:left;font:inherit;cursor:pointer}
  .nxbt-dj img{width:52px;height:52px;border-radius:10px;object-fit:cover;background:#222}.nxbt-dj span{flex:1;min-width:0}.nxbt-dj b,.nxbt-dj small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nxbt-dj small{color:var(--dim,#bbb)}.nxbt-dj i{font-style:normal;width:36px;height:36px;border-radius:50%;background:#fff;color:#111;display:flex;align-items:center;justify-content:center;font-size:15px}
  .nxbt-box{position:fixed;z-index:9999;max-height:300px;overflow:auto;background:var(--bg2,#17151f);border:1px solid rgba(255,255,255,.12);border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.5);padding:4px}
  .nxbt-bh{font-size:11px;font-weight:800;color:var(--dim,#aaa);text-transform:uppercase;padding:6px 8px 2px}
  .nxbt-it{display:flex;align-items:center;gap:10px;width:100%;padding:7px 8px;border:0;background:none;color:var(--text,#fff);text-align:left;font:inherit;border-radius:10px;cursor:pointer}.nxbt-it:hover{background:rgba(255,255,255,.06)}
  .nxbt-it b{display:block;font-size:13.5px}.nxbt-it small{color:var(--dim,#aaa);font-size:11.5px}.nxbt-ic{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none;font-size:16px}
  .nxbt-empty{padding:12px;color:var(--dim,#aaa);font-size:13px;text-align:center}
  .nxbt-eph{display:flex;gap:8px;align-items:flex-start;margin:6px 10px;padding:10px;border-radius:14px;background:rgba(88,101,242,.15);border:1px solid rgba(88,101,242,.4);font-size:13px}
  .nxbt-eph .grow{flex:1;min-width:0}.nxbt-eph b{display:block}.nxbt-eph span{display:block;white-space:pre-wrap}.nxbt-eph small{color:var(--dim,#aaa);font-size:11px}.nxbt-eph button{background:none;border:0;color:var(--dim,#aaa);font-size:16px;cursor:pointer}
  .nxbt-row{display:flex;gap:10px;align-items:center;padding:10px 2px;border-bottom:1px solid rgba(255,255,255,.07)}.nxbt-row .grow{flex:1;min-width:0}.nxbt-row small{display:block;color:var(--dim,#aaa);font-size:12px}
  .nxbt-price{font-size:11.5px;font-weight:800;color:#facc15}.nxbt-cmdl{font-family:ui-monospace,monospace;font-size:11px!important}.nxbt-st{color:#86efac!important}
  .nxbt-h{font-weight:800;margin:14px 0 4px}.nxbt-s{color:var(--dim,#999);font-size:12px;text-align:center;margin:6px 0}
  .nxbt-au{display:flex;justify-content:space-between;align-items:center;padding:6px 2px}
  .nxbt-card{text-align:center}.nxbt-card h3{margin:8px 0 4px}.nxbt-ci{text-align:left;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.06)}.nxbt-ci code{display:block;font-size:12.5px}.nxbt-ci small{color:var(--dim,#aaa)}`;
  document.head.appendChild(css);
})();
