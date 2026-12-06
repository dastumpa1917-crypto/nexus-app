/* Nexus v40 (NX40BM): Big man does "everything" — cartoon actions on people AND bots (bots react in character); no kiss / romance.
   "/" → Big man rows; "@" after a Big man action also lists this server's bots. Namespace NX40BM. */
(function () {
  if (window.NX40BM) return; const B = window.NX40BM = {};
  const ACT = [['punch', '👊 Punch'], ['slap', '🖐️ Slap'], ['kick', '🦵 Kick (cartoon)'], ['pillow', '🛏️ Throw pillow'], ['poke', '👉 Poke'], ['scare', '👻 Scare'], ['bonk', '🔨 Bonk'],
    ['hug', '🤗 Hug'], ['highfive', '🙌 High-five'], ['fistbump', '🤜 Fist-bump'], ['pat', '🫶 Pat'], ['dance', '💃 Dance'], ['laugh', '😂 Laugh'], ['cry', '😭 Cry'], ['facepalm', '🤦 Facepalm'], ['vomit', '🤮 Vomit (cartoon)'], ['flyingkiss', '😘 Flying kiss (friends only)']];
  B.ACT = ACT;
  const hook = () => {
    if (!window.NXSL || !NXSL.rows || NXSL.rows._nx40) return false;
    const o = NXSL.rows;
    NXSL.rows = function (k, inf) {
      if (k !== 'bigman') return o.apply(this, arguments);
      const R = (l, f, t) => ({ l, f, t: t || '' });
      const bots = ((inf && inf.bots) || []).filter(b => ['mimi', 'roxy', 'jimmi'].includes(b.key));
      const rows = ACT.map(([v, l]) => R(l + ' @…', `/bigman ${v} @`));
      bots.forEach(b => rows.splice(1, 0, R(`🛏️ Pillow at ${b.emoji || '🤖'} ${b.name}`, `/bigman pillow ${b.key}`)));
      return rows;
    };
    NXSL.rows._nx40 = 1; return true;
  };
  if (!hook()) { const t = setInterval(() => { if (hook()) clearInterval(t); }, 500); setTimeout(() => clearInterval(t), 15000); }
  // server "@" list (#mlist): after "/bigman <action> @" also list this server's bots
  document.addEventListener('input', e => {
    const ta = e.target; if (!ta || ta.id !== 'ctext') return;
    const run = async () => {
      const v = ta.value.slice(0, ta.selectionStart || ta.value.length); const m = v.match(/^\/bigman\s+[a-z\- ]+?\s+@([A-Za-z0-9_]*)$/i); if (m && /^\/bigman\s+(flying\s*kiss|air\s*kiss|blow)/i.test(v)) return;
      const list = document.getElementById('mlist'); if (!m || !list || typeof S === 'undefined' || !S.chat || !S.chat.server || !window.NXSL) return;
      let inf; try { inf = await NXSL.info(S.chat.server.id); } catch (x) { return; }
      const now = ta.value.slice(0, ta.selectionStart || ta.value.length); if (now !== v) return;
      const q = m[1].toLowerCase(); list.querySelectorAll('.nx40bm-bot').forEach(b => b.remove());
      const bots = inf.bots.filter(b => !q || b.key.startsWith(q) || String(b.name).toLowerCase().replace(/\s+/g, '').startsWith(q));
      if (!bots.length) return;
      if (list.classList.contains('hidden')) list.innerHTML = '';
      list.insertAdjacentHTML('afterbegin', bots.map(b => `<button type="button" class="mopt nx40bm-bot" data-bot="${b.key}"><span class="av" style="width:28px;height:28px;display:grid;place-items:center;background:${b.color || '#7B5CFF'};border-radius:50%">${b.emoji || '🤖'}</span><b>${(typeof esc === 'function' ? esc : x => x)(b.name)}</b><small>BOT</small></button>`).join(''));
      list.classList.remove('hidden');
      list.querySelectorAll('.nx40bm-bot').forEach(b => b.onmousedown = b.ontouchstart = ev => {
        ev.preventDefault(); const p2 = ta.selectionStart; const bf = ta.value.slice(0, p2).replace(/@([A-Za-z0-9_.]{0,30})$/, '@' + b.dataset.bot + ' ');
        ta.value = bf + ta.value.slice(p2); ta.selectionStart = ta.selectionEnd = bf.length; list.classList.add('hidden'); ta.focus();
      });
    };
    [250, 800, 1600].forEach(t => setTimeout(() => { const l = document.getElementById('mlist'); if (!l || !l.querySelector('.nx40bm-bot') || l.classList.contains('hidden')) run(); }, t));
  }, true);
  // Settings → 😘 flying kiss from friends (on/off)
  if (typeof settingsSheet === 'function') {
    const so = settingsSheet;
    const nw = function () { const r = so.apply(this, arguments); try { const v = [...document.querySelectorAll('.veil')].pop(); const sh = v && v.querySelector('.sheet'); if (sh && !sh.querySelector('#nx40fk')) {
      const g = document.createElement('div'); g.className = 'mgroup'; g.innerHTML = '<label class="mitem" style="display:flex;align-items:center;gap:10px;cursor:pointer"><span style="font-size:18px">😘</span><span class="grow" style="flex:1">Flying kiss from friends<br><small style="color:var(--dim)">Friends can send you a friendly 😘 with Big man</small></span><input type="checkbox" id="nx40fk" style="width:22px;height:22px"></label>';
      sh.appendChild(g); const cb = g.querySelector('#nx40fk'); api('/v40/prefs').then(d => { cb.checked = !!d.flyingkiss; }).catch(() => {});
      cb.onchange = async () => { try { const d = await api('/v40/prefs', { body: { flyingkiss: cb.checked } }); cb.checked = !!d.flyingkiss; toast(d.flyingkiss ? '😘 Flying kiss from friends: ON' : 'Flying kiss: OFF'); } catch (e) { toast(e.message); cb.checked = !cb.checked; } }; } } catch (e) {} return r; };
    try { settingsSheet = nw; } catch (e) {} window.settingsSheet = nw;
  }
})();

/* v40 wrap-up fix (NX40BMG): nekos.best now refuses its GIFs to other websites (403), so Big man GIFs showed as a broken "photo" box.
   Show a big bouncing cartoon emoji for the action instead (no outside images). Works for old and new messages. */
(function () {
  if (window.NX40BMG) return; window.NX40BMG = 1;
  const RE = /^https:\/\/nekos\.best\/api\/v2\/([a-z]{2,20})\//;
  const EMO = { punch: '👊💥', slap: '🖐️💫', kick: '🦵💨', cry: '😭', laugh: '😂', facepalm: '🤦', dance: '💃🕺', hug: '🤗', highfive: '🙌', poke: '👉😮', pat: '🫶', bonk: '🔨💫' };
  const st = document.createElement('style');
  st.textContent = '.nx40bmg{display:inline-block;font-size:64px;line-height:1.1;margin:4px 0;animation:nx40bmgB 1.1s ease-in-out infinite;transform-origin:50% 90%}@keyframes nx40bmgB{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-8px) rotate(-8deg)}50%{transform:translateY(0) rotate(0)}75%{transform:translateY(-5px) rotate(8deg)}}@media (prefers-reduced-motion:reduce){.nx40bmg{animation:none}}';
  document.head.appendChild(st);
  const fix = img => { const m = (img.getAttribute('src') || '').match(RE); if (!m || !img.parentNode) return;
    const sp = document.createElement('div'); sp.className = 'nx40bmg'; sp.setAttribute('role', 'img'); sp.setAttribute('aria-label', m[1]); sp.textContent = EMO[m[1]] || '👊';
    const src = img.parentNode.querySelector('small.nxbt-src'); if (src) src.remove(); img.replaceWith(sp); };
  const scan = root => { if (!root || root.nodeType !== 1) return; if (root.tagName === 'IMG') fix(root); else root.querySelectorAll('img[src^="https://nekos.best/"]').forEach(fix); };
  const start = () => { scan(document.body); new MutationObserver(ms => { for (const m of ms) { if (m.type === 'attributes') { if (m.target.tagName === 'IMG') fix(m.target); } else m.addedNodes.forEach(scan); } }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] }); };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
