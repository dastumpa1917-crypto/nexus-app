// Nexus v39b (updated v39b-2: @ = people only, chips fill "/" commands) — was plain-word bots: command chips (under bot replies and above the keyboard), bots + @everyone/@here in the server @ list. Namespace NXBC.
(function () {
  const NXBC = window.NXBC = {};
  const CH = {
    bigman: ['bigman hug @', 'bigman punch @', 'bigman slap @', 'bigman pat @', 'bigman bonk @', 'bigman kick @', 'bigman highfive @'],
    mimi: ['mimi kya kar rahi ho?', 'mimi question', 'mimi doing'], roxy: ['roxy hype @', 'roxy joke', 'roxy rate @', 'roxy roast @'], jimmi: ['jimmi hype @', 'jimmi joke', 'jimmi rate @', 'jimmi roast @'],
    alex: ['alex busy ', 'alex status', 'alex summary', 'alex off'], guard: ['guard warn @', 'guard mute @', 'guard unmute @', 'guard on', 'guard off'],
    welcome: ['welcome test', 'welcome set '], fun: ['fun flip a coin', 'fun roll dice', 'fun rock', 'fun would you rather', 'fun 8ball '],
    quizzy: ['quizzy start', 'quizzy top'], poll: ['poll pizza or burger', 'poll Question? | A | B'], remind: ['remind 10m ', 'remind 1h '],
    weather: ['weather Kolkata', 'weather Delhi', 'weather Mumbai'], levels: ['rank', 'levels top'], dj: ['dj play '],
  };
  NXBC.chips = CH;
  NXBC.slash = t => { t = String(t || ''); if (t.startsWith('/')) return t; if (/^rank\b/i.test(t)) return '/' + t; const m = t.match(/^poll\s+(.+?)\s+or\s+(.+)$/i); if (m) return `/poll ${m[1]} or ${m[2]}? | ${m[1]} | ${m[2]}`; return '/' + t; };
  const NAMES = { bigman: ['bigman', 'big man'] };
  const css = document.createElement('style'); css.textContent = `
  .nxbc-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px}.nxbc-chip{border:1px solid rgba(255,255,255,.16);background:rgba(139,92,246,.18);color:var(--text,#fff);border-radius:999px;padding:5px 11px;font:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:transform .18s cubic-bezier(.34,1.56,.64,1)}
  .nxbc-chip:active{transform:scale(.94)}
  #nxbcbar{display:flex;gap:6px;overflow-x:auto;padding:8px 10px;scrollbar-width:none;-webkit-backdrop-filter:blur(20px) saturate(180%);backdrop-filter:blur(20px) saturate(180%);background:rgba(30,26,48,.55);border-top:1px solid rgba(255,255,255,.12)}
  #nxbcbar::-webkit-scrollbar{display:none}#nxbcbar .nxbc-lab{flex:none;align-self:center;font-size:12px;color:var(--muted,#bbb);font-weight:700;margin-right:2px}#nxbcbar .nxbc-chip{flex:none;white-space:nowrap}
  .mopt .nxbt-tag{margin-left:6px}.mopt.nxbc-ev b{color:#facc15}`;
  document.head.appendChild(css);
  const metaOf = m => { try { return typeof m.meta === 'string' ? JSON.parse(m.meta || '{}') : (m.meta || {}); } catch (e) { return {}; } };
  // 1) chips under bot replies
  if (typeof msgHtml === 'function') {
    const o = window.msgHtml || msgHtml;
    const nw = function (m, prev, c) {
      let h = o.apply(this, arguments);
      try { if (m && m.user_id < 0) { const mt = metaOf(m); const ch = Array.isArray(mt.chips) ? mt.chips.slice(0, 8) : [];
        if (ch.length) { const html = `<div class="nxbc-chips">${ch.map(x => `<button type="button" class="nxbc-chip" data-fill="${esc(x)}">${esc(NXBC.slash(x))}</button>`).join('')}</div>`; const k = h.lastIndexOf('</div></div>'); if (k > 0) h = h.slice(0, k) + html + h.slice(k); } } } catch (e) {}
      return h;
    };
    window.msgHtml = nw; try { msgHtml = nw; } catch (e) {}
  }
  const fill = t => { const ta = document.getElementById('ctext'); if (!ta) return; ta.value = NXBC.slash(t); /* v39b: bots run only from "/" */ ta.focus(); try { ta.setSelectionRange(ta.value.length, ta.value.length); } catch (e) {} ta.dispatchEvent(new Event('input', { bubbles: true })); };
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-fill]'); if (!b) return; e.preventDefault(); e.stopPropagation(); fill(b.dataset.fill); }, true);
  // server bots list (shared cache with the "/" list)
  async function info(sid) { const c = NXBC['i' + sid]; if (c && Date.now() - c.at < 60000) return c; let d = {}; try { d = await api('/bt/server/' + sid + '/cmds'); } catch (e) {} const r = { at: Date.now(), bots: d.bots || [], every: !!d.every, cmds: d.cmds || [] }; NXBC['i' + sid] = r; return r; }
  NXBC.info = info;
  const botMeta = (key, cmds) => { const x = cmds.find(y => y.bot === key) || {}; return { key, name: x.name || key, emoji: x.emoji || '🤖', color: x.color || '#7B5CFF' }; };
  // 2) first word = a bot's name → chips above the keyboard
  function bar(key, sid, cmds) {
    const ta = document.getElementById('ctext'); if (!ta) return;
    let el = document.getElementById('nxbcbar');
    if (!key) { if (el) el.remove(); return; }
    const host = ta.closest('.composer') || ta.parentElement;
    if (!el) { el = document.createElement('div'); el.id = 'nxbcbar'; host.insertAdjacentElement('beforebegin', el); }
    if (el.dataset.k === key) return; el.dataset.k = key;
    const b = botMeta(key, cmds);
    el.innerHTML = `<span class="nxbc-lab">${esc(b.emoji)} ${esc(b.name)}</span>` + (CH[key] || []).map(x => `<button type="button" class="nxbc-chip" data-fill="${esc(x)}">${esc(x.trim())}</button>`).join('');
    el.querySelectorAll('[data-fill]').forEach(btn => btn.onmousedown = btn.ontouchstart = ev => ev.preventDefault());
  }
  NXBC.bar = bar;
  let seq = 0;
  document.addEventListener('input', async e => {
    const ta = e.target; if (!ta || ta.id !== 'ctext') return;
    return bar(null); // v39b: no plain-name bot chips any more ("/" opens the bot list)
    const sv = S.chat && S.chat.server; const v = ta.value;
    if (!sv || !v || v.length > 40 || v.includes('\n') || v.startsWith('/') || v.startsWith('@')) { const m2 = v && v.match(/^@([A-Za-z]+)\s/); if (!(sv && m2)) return bar(null); }
    const m = v.replace(/^@/, '').match(/^(big\s?man|[A-Za-z0-9]+)(\s|$)/i); if (!m) return bar(null);
    const w0 = m[1].toLowerCase().replace(/\s+/g, ''); const my = ++seq; const d = await info(sv.id); if (my !== seq) return;
    const key = w0 === 'rank' ? 'levels' : w0 === 'quiz' ? 'quizzy' : (d.bots.includes(w0) ? w0 : (d.cmds.find(x => x.name.toLowerCase().replace(/\s+/g, '') === w0) || {}).bot);
    if (key && d.bots.includes(key)) bar(key, sv.id, d.cmds); else bar(null);
  }, true);
  document.addEventListener('focusout', e => { if (e.target && e.target.id === 'ctext') setTimeout(() => { const ta = document.getElementById('ctext'); if (!ta || !ta.value) bar(null); }, 200); });
  // 3) server @ list: @everyone / @here (when allowed) + bots + people
  if (typeof bindMentionInput === 'function') {
    const mc = {};
    const nb = function (c) {
      const ta = document.getElementById('ctext'); if (!ta || ta._mb || !c.server) return; ta._mb = 1;
      const list = document.getElementById('mlist'); if (!list) return;
      ta.addEventListener('input', async () => {
        const pos = ta.selectionStart; const before = ta.value.slice(0, pos); const mm = before.match(/(^|\s)@([A-Za-z0-9_.]{0,30})$/);
        if (!mm) { list.classList.add('hidden'); return; }
        const sid = c.server.id; const q = mm[2].toLowerCase();
        if (!mc[sid]) { try { const d = await api(`/server/${sid}/members`); mc[sid] = d.members || d.users || []; } catch (e) { mc[sid] = []; } }
        const d = await info(sid);
        const items = [];
        if (d.every) for (const [n, s] of [['everyone', 'Notify everyone in this server'], ['here', 'Notify people online now']]) if (n.startsWith(q)) items.push(`<button type="button" class="mopt nxbc-ev" data-un="${n}"><span class="av" style="width:28px;height:28px;display:grid;place-items:center;background:#f59e0b;border-radius:50%">📣</span><b>@${n}</b><small>${s}</small></button>`);
        // v39b: "@" is only for people: bots are listed under "/" instead
        const ms = mc[sid].filter(u => u.id !== S.me.id && (u.username.toLowerCase().includes(q) || (u.display_name || '').toLowerCase().includes(q))).slice(0, 6);
        for (const u of ms) items.push(`<button type="button" class="mopt" data-un="${esc(u.username)}">${avatar(u, 28, false)}<b>${esc(u.display_name)}</b><small>@${esc(u.username)}</small></button>`);
        if (!items.length) { list.classList.add('hidden'); return; }
        list.innerHTML = items.slice(0, 12).join(''); list.classList.remove('hidden');
        list.querySelectorAll('[data-un]').forEach(b => b.onmousedown = b.ontouchstart = ev => {
          ev.preventDefault(); const p2 = ta.selectionStart; const bf = ta.value.slice(0, p2).replace(/@([A-Za-z0-9_.]{0,30})$/, '@' + b.dataset.un + ' ');
          ta.value = bf + ta.value.slice(p2); ta.selectionStart = ta.selectionEnd = bf.length; list.classList.add('hidden'); ta.focus(); ta.oninput && ta.oninput();
        });
      });
      ta.addEventListener('blur', () => setTimeout(() => list.classList.add('hidden'), 200));
    };
    try { bindMentionInput = nb; } catch (e) {} window.bindMentionInput = nb;
  }
  // 4) Bot Store: owner picks members who may @everyone (roles: role editor → "📣 Mention @everyone")
  if (window.NXBT && NXBT.openStore) {
    const o = NXBT.openStore;
    NXBT.openStore = async function (sid) {
      const r = await o.apply(this, arguments);
      try {
        const d = await api('/bt/server/' + sid); if (!d.owner) return r;
        const st = [...document.querySelectorAll('.sheet')].pop(); if (!st || st.querySelector('#nxbcev')) return r;
        const box = document.createElement('div'); box.id = 'nxbcev'; box.className = 'nxpa-sec'; box.style.margin = '12px 0';
        const draw = list => { box.innerHTML = `<h4 style="margin:0 0 6px">📣 Who can use @everyone / @here</h4><p class="note" style="margin:0 0 8px">You (owner) always can. Roles: Server settings → Roles → "📣 Mention @everyone". Max once per 5 min per channel.</p>
          ${list.map(u => `<div class="ssrow" style="display:flex;align-items:center;gap:8px;margin:4px 0"><span class="grow" style="flex:1">@${esc(u.username)}</span><button type="button" class="btn sec" data-evrm="${u.id}" style="padding:6px 10px">Remove</button></div>`).join('')}
          <div style="display:flex;gap:6px;margin-top:6px"><input class="in" id="nxbcevu" placeholder="username" style="flex:1"><button type="button" class="btn" id="nxbcevadd">Allow</button></div>`;
          box.querySelector('#nxbcevadd').onclick = async () => { const u = box.querySelector('#nxbcevu').value.trim(); if (!u) return; try { await api('/bt/server/' + sid + '/access', { body: { perm: 'every', kind: 'user', username: u, on: true } }); const d2 = await api('/bt/server/' + sid); draw(d2.every_users || []); toast('Allowed ✓'); } catch (x) { toast(x.message); } };
          box.querySelectorAll('[data-evrm]').forEach(b => b.onclick = async () => { try { await api('/bt/server/' + sid + '/access', { body: { perm: 'every', kind: 'user', ref: +b.dataset.evrm, on: false } }); const d2 = await api('/bt/server/' + sid); draw(d2.every_users || []); } catch (x) { toast(x.message); } }); };
        draw(d.every_users || []); st.appendChild(box);
      } catch (e) {}
      return r;
    };
  }
})();
