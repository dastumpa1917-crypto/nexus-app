// Nexus v39b — ✨ Nexus Help: AI answers about how to use Nexus (server-side, kid-safe, 30 questions a day) with a keyword FAQ fallback,
// bug / complaint / Elders reports kept. Opens from Settings → Nexus Help, the "?" button in the top bars, the Nexus Help row, and /help in servers. Namespace NXHP.
(function () {
  const NXHP = window.NXHP = { msgs: null, left: null };
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const css = document.createElement('style'); css.textContent = `
  #nxhp{display:flex;flex-direction:column;background:radial-gradient(120% 70% at 85% 0%,rgba(139,92,246,.28),transparent 60%),radial-gradient(90% 60% at 0% 100%,rgba(34,211,238,.16),transparent 60%),var(--bg,#0f0d18)}
  #nxhp .nxhp-msgs{flex:1;overflow-y:auto;padding:14px 12px 8px;display:flex;flex-direction:column;gap:10px}
  .nxhp-b{max-width:86%;padding:10px 13px;border-radius:18px;font-size:14.5px;line-height:1.45;white-space:pre-wrap;word-wrap:break-word;animation:nxhpIn .32s cubic-bezier(.34,1.56,.64,1) both}
  .nxhp-b.bot{align-self:flex-start;border-bottom-left-radius:6px;background:linear-gradient(135deg,rgba(255,255,255,.13),rgba(255,255,255,.05));border:1px solid rgba(255,255,255,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 8px 22px rgba(0,0,0,.25);-webkit-backdrop-filter:blur(18px) saturate(170%);backdrop-filter:blur(18px) saturate(170%);color:var(--text,#fff)}
  .nxhp-b.me{align-self:flex-end;border-bottom-right-radius:6px;background:linear-gradient(135deg,#8B5CF6,#EC4899);color:#fff;box-shadow:0 8px 20px rgba(139,92,246,.35)}
  .nxhp-b small{display:block;margin-top:6px;color:var(--dim,#a5a3b5);font-size:11.5px;white-space:normal}.nxhp-b small a{color:#c4b5fd}
  .nxhp-b .btn{margin-top:8px}
  .nxhp-dots{display:inline-flex;gap:4px}.nxhp-dots i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.7);animation:nxhpDot 1s infinite}.nxhp-dots i:nth-child(2){animation-delay:.15s}.nxhp-dots i:nth-child(3){animation-delay:.3s}
  .nxhp-chips{display:flex;gap:7px;overflow-x:auto;padding:4px 12px 8px;scrollbar-width:none}.nxhp-chips::-webkit-scrollbar{display:none}
  .nxhp-chip{flex:none;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:var(--text,#fff);border-radius:999px;padding:7px 12px;font:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:transform .2s cubic-bezier(.34,1.56,.64,1),background .15s}
  .nxhp-chip:active{transform:scale(.93);background:rgba(139,92,246,.3)}.nxhp-chip.rep{background:rgba(244,63,94,.14);border-color:rgba(244,63,94,.35)}
  .nxhp-left{font-size:11.5px;color:var(--dim,#a5a3b5);text-align:center;padding:0 0 4px}
  .nxhp-q{width:34px;height:34px;border-radius:50%;display:inline-grid;place-items:center;flex:none;border:1px solid rgba(255,255,255,.2);background:linear-gradient(135deg,rgba(255,255,255,.16),rgba(255,255,255,.05));-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:var(--text,#fff);font:700 16px/1 inherit;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,.25);transition:transform .2s cubic-bezier(.34,1.56,.64,1)}
  .nxhp-q:active{transform:scale(.9)}
  @keyframes nxhpIn{from{opacity:0;transform:translateY(8px) scale(.96)}to{opacity:1;transform:none}}@keyframes nxhpDot{0%,100%{opacity:.3;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}
  @media (prefers-reduced-motion:reduce){.nxhp-b,.nxhp-dots i{animation:none}}`;
  document.head.appendChild(css);
  const HELLO = 'Hi! I\'m ✨ Nexus Help. Ask me how anything in Nexus works: Alex, bots, Parabits, paid servers, stories, music, Discovery, privacy… I answer with the taps to get there.';
  const QUICK = ['Where is Alex?', 'How do I add a bot?', 'How do I send Parabits?', 'How do I earn Parabits?', 'How do paid servers work?', 'How do I add a song?', 'How does Discovery work?', 'Is my account private?'];
  function open() {
    const scr = openScreen('nxhp'); scr.classList.add('nxhp-scr');
    if (!NXHP.msgs) NXHP.msgs = [{ bot: 1, t: HELLO }];
    const msgs = NXHP.msgs; let busy = false;
    scr.innerHTML = `<div class="shead"><button class="back" data-x="back" aria-label="Back">${typeof IC !== 'undefined' ? IC.back : '←'}</button><span class="grpav" style="width:36px;height:36px;font-size:18px;background:linear-gradient(135deg,#8B5CF6,#22D3EE)">✨</span><span class="ttl"><b>Nexus Help</b><small>Ask how anything works</small></span><button class="iconbtn" data-x="mine" aria-label="My reports">📋</button></div>
      <div class="nxhp-msgs" data-m></div>
      <div class="nxhp-chips" data-c>${QUICK.map(q => `<button type="button" class="nxhp-chip" data-q="${h(q)}">${h(q)}</button>`).join('')}<button type="button" class="nxhp-chip rep" data-r="abuse">🚨 Report someone</button><button type="button" class="nxhp-chip rep" data-r="bug">🐞 Report a bug</button><button type="button" class="nxhp-chip rep" data-r="complaint">😠 Complaint</button><button type="button" class="nxhp-chip" data-r="idea">💡 Idea</button></div>
      <div class="nxhp-left" data-l></div>
      <form class="composer" data-f><div class="box"><textarea id="nxhptext" rows="1" maxlength="300" placeholder="Ask about Nexus…" aria-label="Ask Nexus Help"></textarea></div><button class="cbtn send" aria-label="Send">${typeof IC !== 'undefined' ? IC.send : '➤'}</button></form>`;
    const box = scr.querySelector('[data-m]'), ta = scr.querySelector('#nxhptext');
    const draw = () => {
      box.innerHTML = msgs.map((m, i) => `<div class="nxhp-b ${m.bot ? 'bot' : 'me'}">${m.wait ? '<span class="nxhp-dots"><i></i><i></i><i></i></span>' : h(m.t)}${m.bot && m.unknown ? `<button class="btn sm" data-send="${i}">✉️ Send to the team</button>` : ''}${m.bot && m.q && !m.unknown ? `<small>Not helpful? <a href="#" data-send="${i}">Send this to the team</a></small>` : ''}</div>`).join('');
      box.scrollTop = box.scrollHeight;
      box.querySelectorAll('[data-send]').forEach(b => b.onclick = e => { e.preventDefault(); const m = msgs[+b.dataset.send]; report('other', m.q || ''); });
      scr.querySelector('[data-l]').textContent = NXHP.left != null ? `${NXHP.left} question${NXHP.left === 1 ? '' : 's'} left today` : '';
    };
    const ask = async q => {
      q = String(q || '').trim(); if (!q || busy) return; busy = true; ta.value = '';
      const hist = msgs.filter(m => !m.wait).slice(-4).map(m => ({ bot: m.bot ? 1 : 0, t: m.t }));
      msgs.push({ t: q }); const w = { bot: 1, wait: 1, t: '' }; msgs.push(w); draw();
      try { const d = await api('/hp/ask', { body: { q, hist } }); Object.assign(w, { wait: 0, t: d.answer, q, unknown: !!d.unknown, src: d.source }); if (d.left != null) NXHP.left = d.left; }
      catch (e) { Object.assign(w, { wait: 0, t: e.message || 'Something went wrong, try again.', q }); if (/30 questions/.test(e.message || '')) NXHP.left = 0; }
      busy = false; draw();
    };
    NXHP.ask = ask;
    scr.querySelector('[data-x=back]').onclick = () => { closeScreen(scr); if (typeof renderTab === 'function') renderTab(); };
    scr.querySelector('[data-x=mine]').onclick = () => { if (typeof myReports === 'function') myReports(); };
    scr.querySelectorAll('[data-q]').forEach(b => b.onclick = () => ask(b.dataset.q));
    scr.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const k = b.dataset.r; if (k === 'abuse') { msgs.push({ t: '🚨 Report someone' }, { bot: 1, t: 'I\'m sorry 😔 You are safe here. Tell me who it is and add a screenshot. It goes straight to the Elders. You can also block them.' }); draw(); } report(k); });
    scr.querySelector('[data-f]').onsubmit = e => { e.preventDefault(); ask(ta.value); };
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(ta.value); } });
    draw();
    if (NXHP.left == null) api('/hp/me').then(d => { NXHP.left = d.left; draw(); }).catch(() => {});
    function report(kind, text = '') {
      let img = ''; const toElders = kind === 'abuse' || kind === 'complaint';
      const v = sheet(`<h2>${{ bug: '🐞 Report a bug', complaint: '😠 Complaint', idea: '💡 Idea', other: '✉️ Message to the team', abuse: '🚨 Report someone' }[kind]}</h2>
        <p class="sub">${kind === 'bug' ? 'What happened? What did you tap before it?' : kind === 'abuse' ? 'Blackmail, threats, violence, bullying? Add a screenshot of the chat. Only the Elders see this.' : 'Tell us what is on your mind.'}</p>
        ${toElders ? '<label class="f" for="nxhprt">Their username (if you know it)</label><input class="in" id="nxhprt" maxlength="30" placeholder="@username" autocapitalize="off">' : ''}
        <textarea class="in" id="nxhprx" rows="5" maxlength="2000" placeholder="Write here…">${h(text)}</textarea>
        <button class="btn full sec" data-img>📷 Add a screenshot${toElders ? '' : ' (optional)'}</button><div class="sub" data-imgok></div>
        <div class="err" data-err></div><button class="btn full" data-go>${toElders ? 'Send to the Elders 🛡️' : 'Send report'}</button>`);
      v.querySelector('[data-img]').onclick = async () => { const f = await readImageFile(); if (!f) return; const ok = v.querySelector('[data-imgok]'); ok.textContent = 'Uploading…'; try { img = await uploadImage(f, 1440); ok.textContent = 'Screenshot added ✓'; } catch (x) { ok.textContent = x.message; } };
      v.querySelector('[data-go]').onclick = async () => {
        try { const t = v.querySelector('#nxhprt'); const d = await api('/feedback', { body: { kind, body: v.querySelector('#nxhprx').value, image: img, target: t ? t.value : '' } }); v.close();
          msgs.push({ bot: 1, t: d.to_elders ? 'Sent to the Elders 🛡️ They will check it and take action. Thank you for keeping Nexus safe. If you feel unsafe, block them and tell a trusted adult.' : 'Thank you! Your report is saved ✅ The Nexus team will look at it. See it under 📋 My reports.' }); draw(); }
        catch (x) { v.querySelector('[data-err]').textContent = x.message; }
      };
    }
  }
  NXHP.open = open;
  try { openHelp = open; } catch (e) {} window.openHelp = open;
  // settings row label
  if (typeof settingsSheet === 'function') {
    const o = settingsSheet;
    const nw = function () { const v = o.apply(this, arguments); try { const st = v && v.querySelector ? v : [...document.querySelectorAll('.veil')].pop(); const b = st && st.querySelector('[data-x=help]'); if (b) { b.innerHTML = '<span style="font-size:18px">✨</span><span class="grow">Nexus Help<br><small style="color:var(--dim)">Ask how anything works · report a bug</small></span><span class="chev">›</span>'; b.onclick = e => { e.stopPropagation(); const ve = b.closest('.veil'); if (ve && ve.close) ve.close(); open(); }; } } catch (e) {} return v; };
    try { settingsSheet = nw; } catch (e) {} window.settingsSheet = nw;
  }
  // "?" button in the top bars of the main tabs
  const addQ = () => { const m = document.getElementById('main'); if (!m) return; m.querySelectorAll('.phead, .omhead, .mhead').forEach(hd => { if (hd.querySelector('.nxhp-q') || hd.closest('.screen')) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'nxhp-q'; b.setAttribute('aria-label', 'Nexus Help'); b.title = 'Nexus Help'; b.textContent = '?'; b.onclick = e => { e.stopPropagation(); open(); }; hd.appendChild(b); }); };
  let qt = 0; const sched = () => { if (qt) return; qt = requestAnimationFrame(() => { qt = 0; try { addQ(); } catch (e) {} }); };
  const startObs = () => { const m = document.getElementById('main'); if (!m) return setTimeout(startObs, 800); if (m._nxhp) return; m._nxhp = 1; new MutationObserver(sched).observe(m, { childList: true, subtree: true }); sched(); };
  startObs(); document.addEventListener('visibilitychange', () => setTimeout(startObs, 300));
  setInterval(() => { const m = document.getElementById('main'); if (m && !m._nxhp) startObs(); }, 3000);
  // /help in a server chat (the server answers {help:1})
  if (typeof api === 'function') {
    const o = api;
    api = window.api = async function (path, opt) { const d = await o.call(this, path, opt); try { if (d && d.help && /^\/conv\/\d+\/messages$/.test(path)) { const el = document.getElementById('nxbteph'); if (el) el.remove(); setTimeout(open, 50); } } catch (e) {} return d; };
  }
  // "/" list: a ✨ Nexus Help row on top
  if (window.NXSL) NXSL.helpRow = true;
})();
