// Nexus v39b — "/" = bots, "@" = people. Typing / in a server chat lists the server's bots; tapping a bot opens its
// ready-made suggestions (nothing runs); tapping a suggestion fills the input; the user presses send. Namespace NXSL.
(function () {
  const NXSL = window.NXSL = { cache: {} };
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  // the word that opens each bot's list when a bot is tapped
  const MAIN = { bigman: 'bigman', mimi: 'mimi', alex: 'alex', roxy: 'roxy', jimmi: 'jimmi', guard: 'guard', welcome: 'welcome', fun: 'fun', quizzy: 'quizzy', poll: 'poll', remind: 'remind', weather: 'weather', levels: 'levels', dj: 'play' };
  // every "/" word → its bot (same words the server understands)
  const KW = { bigman: 'bigman', mimi: 'mimi', alex: 'alex', roxy: 'roxy', jimmi: 'jimmi', warn: 'guard', mute: 'guard', unmute: 'guard', kick: 'guard', guard: 'guard', welcome: 'welcome', coinflip: 'fun', flip: 'fun', coin: 'fun', dice: 'fun', roll: 'fun', '8ball': 'fun', rps: 'fun', wyr: 'fun', fun: 'fun', quiz: 'quizzy', trivia: 'quizzy', quizzy: 'quizzy', poll: 'poll', remind: 'remind', weather: 'weather', rank: 'levels', top: 'levels', levels: 'levels', play: 'dj', dj: 'dj', song: 'dj' };
  NXSL.KW = KW;
  // suggestion rows: [label, text to fill, hint shown in quotes (= the user types it)]
  const R = (l, f, t) => ({ l, f, t: t || '' });
  const chatRows = k => [R('Hi, what are you doing? 👋', `/${k} hi, what are you doing?`), R('Pizza or burger? 🍕🍔', `/${k} pizza or burger?`), R('Marvel or DC? 🦸', `/${k} Marvel or DC?`), R('Who could be my friend? 🤝', `/${k} who could be my friend?`), R('What\'s for dinner? 🍛', `/${k} what's for dinner?`), ...(k === 'mimi' ? [R('Ask me a question', '/mimi question')] : [R('Tell a joke 😂', `/${k} joke`), R('Hype @…', `/${k} hype @`), R('Kind roast @…', `/${k} roast @`)]), R('Type your message', `/${k} `, 'message')]; // v39c: friendly small talk + friend finder
  NXSL.rows = function (k, inf) {
    switch (k) {
      case 'weather': return [R('Weather of US', '/weather US'), R('Weather of India', '/weather India'), R('Weather of Russia', '/weather Russia'), R('Weather of Italy', '/weather Italy'), R('Weather of', '/weather ', 'place name')];
      case 'bigman': return ['punch', 'hug', 'slap', 'pat', 'bonk', 'kick', 'highfive'].map(v => R(`${{ punch: '👊', hug: '🤗', slap: '🖐️', pat: '🫳', bonk: '🔨', kick: '🦵', highfive: '🙌' }[v]} ${v === 'highfive' ? 'High-five' : v[0].toUpperCase() + v.slice(1)} @…`, `/bigman ${v} @`));
      case 'dj': return [R('Play', '/play ', 'song name'), ...((inf && inf.dj_recent) || []).map(s => R(`🎵 ${s.title}${s.artist ? ' · ' + s.artist : ''}`, '/play ' + s.title))];
      case 'remind': return [R('In 10 min', '/remind 10m ', 'text'), R('In 30 min', '/remind 30m ', 'text'), R('In 1 hour', '/remind 1h ', 'text'), R('Tomorrow', '/remind 1d ', 'text'), R('In 10 min: drink water 💧', '/remind 10m drink water 💧')];
      case 'poll': return [R('Poll', '/poll ', 'question | option | option'), R('Pizza or burger? 🍕🍔', '/poll Pizza or burger? | 🍕 Pizza | 🍔 Burger'), R('Game tonight? 🎮', '/poll Game tonight? | ✅ Yes | ❌ No | 🤷 Maybe')];
      case 'fun': return [R('🪙 Flip a coin', '/flip'), R('🎲 Roll dice', '/roll'), R('🎱 8ball', '/8ball ', 'your question'), R('🪨 Rock paper scissors: rock', '/rps rock'), R('📄 Rock paper scissors: paper', '/rps paper'), R('✂️ Rock paper scissors: scissors', '/rps scissors'), R('🤔 Would you rather', '/wyr')];
      case 'quizzy': return [R('🧠 Start a quiz', '/quiz'), R('🏆 Leaderboard', '/quiz top')];
      case 'levels': return [R('⭐ My rank', '/rank'), R('Rank of @…', '/rank @'), R('🏆 Top 10', '/top')];
      case 'mimi': case 'roxy': case 'jimmi': return chatRows(k);
      case 'alex': return [R('Busy', '/alex busy ', 'your message'), R('Busy: at school, back at 4 🎒', '/alex busy At school, back at 4'), R('📋 Summary', '/alex summary'), R('Status', '/alex status'), R('Busy off', '/alex off'), R('Ignore @…', '/alex ignore @')];
      case 'guard': return inf && inf.mod ? [R('⚠️ Warn @…', '/warn @'), R('🔇 Mute @… (10 min)', '/mute @'), R('🔊 Unmute @…', '/unmute @'), R('🚪 Kick @…', '/kick @'), R('Bad-word filter on', '/guard on'), R('Bad-word filter off', '/guard off')] : [];
      case 'welcome': return [R('👀 Test the welcome message', '/welcome test'), ...(inf && inf.mod ? [R('Set the welcome message', '/welcome set ', 'Welcome {user} to {server}! 🎉')] : [])];
    }
    return [];
  };
  const css = document.createElement('style'); css.textContent = `
  .nxsl-box{position:fixed;z-index:9999;max-height:330px;overflow:auto;padding:6px;overscroll-behavior:contain;border:1px solid rgba(255,255,255,.16);box-shadow:0 18px 40px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.18)}
  .nxsl-h{display:flex;align-items:center;gap:8px;padding:6px 8px 8px;font-size:12px;font-weight:700;color:var(--muted,#bbb);letter-spacing:.3px}
  .nxsl-h .grow{flex:1}.nxsl-back{border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.08);color:var(--text,#fff);border-radius:999px;padding:3px 10px;font:inherit;font-size:12px;cursor:pointer}
  .nxsl-it{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:0;background:transparent;color:var(--text,#fff);padding:8px;border-radius:12px;font:inherit;cursor:pointer;transition:background .15s,transform .18s cubic-bezier(.34,1.56,.64,1)}
  .nxsl-it:hover,.nxsl-it.on{background:rgba(255,255,255,.09)}.nxsl-it:active{transform:scale(.97);background:rgba(139,92,246,.22)}
  .nxsl-av{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:18px;flex:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.3)}
  .nxsl-it .tt{flex:1;min-width:0}.nxsl-it .tt b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nxsl-it .tt small{display:block;color:var(--dim,#999);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .nxsl-it .ph{color:#c4b5fd;font-weight:600}.nxsl-it .go{color:var(--dim,#999);font-size:13px;flex:none}
  .nxsl-tag{display:inline-block;margin-left:6px;padding:1px 6px;border-radius:6px;background:#5865f2;color:#fff;font-size:10px;font-weight:800;vertical-align:2px}
  .nxsl-empty{padding:12px;color:var(--muted,#bbb);font-size:13px;text-align:center;line-height:1.5}
  .nxsl-sug{display:flex;align-items:center;gap:10px}.nxsl-sug .ic{width:26px;height:26px;border-radius:8px;display:grid;place-items:center;background:rgba(255,255,255,.07);flex:none;font-size:13px}`;
  document.head.appendChild(css);
  let box = null, seq = 0, quiet = null;
  const hide = () => { if (box) box.remove(); box = null; };
  NXSL.hide = hide;
  async function info(sid, force) {
    const c = NXSL.cache[sid]; if (!force && c && Date.now() - c.at < 30000) return c;
    const d = await api('/bt/server/' + sid + '/cmds');
    const by = {}; for (const x of d.cmds || []) if (!by[x.bot]) by[x.bot] = { key: x.bot, name: x.name, emoji: x.emoji, color: x.color, desc: x.desc };
    const r = { at: Date.now(), bots: (d.bots || []).map(k => by[k] || { key: k, name: k, emoji: '🤖', color: '#7B5CFF' }), mod: !!d.mod, dj_recent: d.dj_recent || [] };
    NXSL.cache[sid] = r; return r;
  }
  NXSL.info = info;
  const DESC = { bigman: 'Anime GIFs: punch, hug, slap…', mimi: 'Chat, small talk, friend finder', alex: 'Busy mode + summary', roxy: 'Chat, hype, jokes, friend finder', jimmi: 'Chat, jokes, hype, friend finder', guard: 'Warn, mute, kick (mods)', welcome: 'Welcome message', fun: 'Coin, dice, 8ball, rps…', quizzy: 'Trivia + leaderboard', poll: 'Quick polls', remind: 'Reminders', weather: 'Weather of any place', levels: 'Rank + top chatters', dj: 'Play a song' };
  const botAv = b => `<span class="nxsl-av" style="background:${h(b.color || '#7B5CFF')}">${h(b.emoji || '🤖')}</span>`;
  function place(ta) {
    if (!box) return; const r = ta.getBoundingClientRect(); const w = Math.min(380, innerWidth - 16);
    box.style.width = w + 'px'; box.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + 'px';
    const hh = Math.min(330, box.scrollHeight || 240); box.style.top = Math.max(8, r.top - hh - 8) + 'px';
  }
  function open() { if (!box) { box = document.createElement('div'); box.className = 'nxsl-box nxbt-box'; box.id = 'nxslbox'; document.body.appendChild(box); box.addEventListener('mousedown', e => e.preventDefault()); } return box; }
  function setVal(ta, v) {
    ta.value = v; ta.focus(); try { ta.setSelectionRange(v.length, v.length); } catch (e) {}
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }
  NXSL.setVal = setVal;
  function drawBots(ta, inf, q, sv) {
    const list = inf.bots.filter(b => { if (!q) return true; const n = b.name.toLowerCase().replace(/\s+/g, ''); return b.key.startsWith(q) || n.startsWith(q) || Object.keys(KW).some(w => KW[w] === b.key && w.startsWith(q)); });
    const el = open();
    if (!inf.bots.length) el.innerHTML = `<div class="nxsl-empty">🤖 No bots in this server yet.${sv.owner_id === S.me.id ? '<br>Add some in Server settings → 🤖 Bot Store.' : ''}</div>`;
    else if (!list.length) el.innerHTML = (window.NXHP && 'help'.startsWith(q)) ? '' : '<div class="nxsl-empty">No bot with that name</div>';
    else el.innerHTML = `<div class="nxsl-h"><span class="grow">🤖 BOTS IN THIS SERVER</span></div>` + list.map(b => `<button type="button" class="nxsl-it" data-bot="${h(b.key)}">${botAv(b)}<span class="tt"><b>${h(b.name)}<span class="nxsl-tag">BOT</span></b><small>${h(DESC[b.key] || b.desc || '')}</small></span><span class="go">›</span></button>`).join('');
    if (window.NXHP && (!q || 'help'.startsWith(q))) { const hb = document.createElement('div'); hb.innerHTML = `<button type="button" class="nxsl-it" data-help="1"><span class="nxsl-av" style="background:linear-gradient(135deg,#8B5CF6,#22D3EE)">✨</span><span class="tt"><b>Nexus Help</b><small>/help · ask how anything in Nexus works</small></span><span class="go">›</span></button>`; el.appendChild(hb.firstChild); el.querySelector('[data-help]').onclick = ev => { ev.preventDefault(); ta.value = ''; hide(); NXHP.open(); }; }
    el.querySelectorAll('[data-bot]').forEach(b => b.onclick = ev => { ev.preventDefault(); const k = b.dataset.bot; setVal(ta, '/' + MAIN[k] + ' '); });
    place(ta);
  }
  function drawRows(ta, inf, key, rest, v) {
    const b = inf.bots.find(x => x.key === key); const el = open();
    let rows = NXSL.rows(key, inf); const lv = v.toLowerCase(); const lr = rest.toLowerCase().trim();
    if (lr) rows = rows.filter(r => r.f.toLowerCase().startsWith(lv.trimEnd()) || (r.f.toLowerCase().startsWith(lv) || r.l.toLowerCase().includes(lr)));
    const head = `<div class="nxsl-h"><button type="button" class="nxsl-back" data-back="1">‹ Bots</button>${botAv(b)}<span class="grow" style="color:var(--text,#fff);font-size:14px">${h(b.name)}<span class="nxsl-tag">BOT</span></span></div>`;
    let body;
    if (key === 'guard' && !inf.mod) body = '<div class="nxsl-empty">🛡️ Only the owner and mods can use Guard.</div>';
    else if (!rows.length) body = `<div class="nxsl-empty">Press send ➤ to use <b>${h(v.trim())}</b></div>`;
    else body = rows.map((r, i) => `<button type="button" class="nxsl-it nxsl-sug" data-i="${i}"><span class="ic">${r.t ? '✏️' : r.f.endsWith('@') ? '👤' : '↗'}</span><span class="tt"><b>${h(r.l)}${r.t ? ` <span class="ph">“${h(r.t)}”</span>` : ''}</b><small>${h(r.f.trim())}${r.t ? ' …' : ''}</small></span></button>`).join('');
    el.innerHTML = head + body;
    el.querySelector('[data-back]').onclick = ev => { ev.preventDefault(); setVal(ta, '/'); };
    el.querySelectorAll('[data-i]').forEach(bt => bt.onclick = ev => { ev.preventDefault(); const r = rows[+bt.dataset.i]; if (!r.t && !r.f.endsWith('@')) quiet = r.f; setVal(ta, r.f); if (!r.t && !r.f.endsWith('@')) hide(); });
    place(ta);
  }
  async function onInput(e) {
    const ta = e.target; if (!ta || ta.id !== 'ctext') return;
    const sv = S.chat && S.chat.server; const v = ta.value;
    if (!sv || !v.startsWith('/') || v.includes('\n') || v.length > 120) { quiet = null; return hide(); }
    if (quiet !== null && v === quiet) return hide(); quiet = null;
    if (/(^|\s)@[A-Za-z0-9_.]{0,30}$/.test(v)) return hide(); // picking a member: the @ list takes over
    const my = ++seq; let inf; try { inf = await info(sv.id); } catch (x) { return; } if (my !== seq || ta.value !== v) return;
    const after = v.slice(1); const sp = after.search(/\s/);
    if (sp < 0) return drawBots(ta, inf, after.toLowerCase(), sv);
    const w0 = after.slice(0, sp).toLowerCase(); const key = KW[w0];
    if (!key || !inf.bots.some(b => b.key === key)) return hide();
    drawRows(ta, inf, key, after.slice(sp + 1), v);
  }
  document.addEventListener('input', onInput, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
  document.addEventListener('focusout', e => { if (e.target && e.target.id === 'ctext') setTimeout(() => { const a = document.activeElement; if (!a || a.id !== 'ctext') hide(); }, 180); });
  addEventListener('resize', () => { const ta = document.getElementById('ctext'); if (box && ta) place(ta); });
  // sending (or switching chats) closes the list
  document.addEventListener('click', e => { if (box && !box.contains(e.target) && !(e.target && e.target.id === 'ctext')) hide(); }, true);
})();
