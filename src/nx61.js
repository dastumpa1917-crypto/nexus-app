// Nexus v49 — 🚩 in-chat Report + 🛡️ Nexus Help staff inbox (namespace NX61 / CSS nx61-*).
// A report sends ONLY what the reporter attaches (one long-pressed message, or the reported person's last up to 10 messages in this chat).
// Staff never get access to the chat itself. Contact Staff goes to the shared staff queue, never to a private 1:1 DM with an adult.
// 🔒 Untouched: under-18 / 18+ separation (friends, DMs, calls, discovery, mentions, gifts, Roulette).
(function () {
  if (window.NX61) return; const NX61 = window.NX61 = { v: 49, unread: 0, has: false, at: 0 };
  const $e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const staff = () => S.me && (S.me.role === 'owner' || S.me.role === 'elder');
  const when = t => t ? new Date(t).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : '';
  const REASONS = [['emergency', '🚨', 'Emergency / I feel unsafe'], ['uncomf', '😟', 'Made me uncomfortable'], ['photos', '📸', 'Asked for photos/personal info'], ['bully', '😡', 'Bullying'], ['age', '🎂', 'Lying about age'], ['spam', '📢', 'Spam'], ['other', '✏️', 'Other']];
  const css = document.createElement('style'); css.id = 'nx61css';
  css.textContent = `
  .nx61-flag{display:inline-flex;align-items:center;gap:4px;border:0;border-radius:16px;padding:6px 10px;margin:0 2px;background:rgba(237,66,69,.16);color:#ff7b7e;font-weight:700;font-size:13px;flex:0 0 auto}
  .nx61-flag:active{transform:scale(.95)}
  .nx61-rs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}
  .nx61-rs button{display:flex;align-items:center;gap:8px;text-align:left;border:2px solid transparent;border-radius:14px;padding:11px 10px;background:var(--bg2,#2b2d31);color:var(--text,#fff);font-size:13.5px;font-weight:600;line-height:1.2}
  .nx61-rs button span{font-size:20px}
  .nx61-rs button.on{border-color:#ed4245;background:rgba(237,66,69,.14)}
  .nx61-rs button.sos{grid-column:1/-1;background:linear-gradient(135deg,#b91c1c,#ef4444);color:#fff;font-size:15px;font-weight:800;justify-content:center}
  .nx61-rs button.sos.on{border-color:#fff;box-shadow:0 0 0 3px rgba(239,68,68,.45)}
  .nx61-card.sos{border:2px solid #ef4444;background:linear-gradient(135deg,rgba(185,28,28,.35),rgba(43,45,49,1))}
  .nx61-sosbar{margin:0 0 8px;padding:10px 12px;border-radius:12px;background:#b91c1c;color:#fff;font-weight:800;font-size:14px}
  .nx61-ta{width:100%;min-height:64px;resize:vertical;box-sizing:border-box;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:var(--bg,#1e1f22);color:var(--text,#fff);padding:10px;font:inherit;font-size:14px}
  .nx61-ck{display:flex;align-items:flex-start;gap:10px;padding:10px;border-radius:12px;background:var(--bg2,#2b2d31);margin:8px 0;font-size:14px}
  .nx61-ck input{width:20px;height:20px;margin:1px 0 0;accent-color:#ed4245;flex:0 0 auto}
  .nx61-ck small{display:block;color:var(--dim,#aaa);font-size:12px;margin-top:2px}
  .nx61-ev{max-height:120px;overflow-y:auto;margin-top:6px;border-left:3px solid #ed4245;padding-left:8px}
  .nx61-ev div{font-size:12.5px;color:var(--text,#ddd);padding:2px 0;word-break:break-word}
  .nx61-ev small{color:var(--dim,#999);margin-right:4px}
  .nx61-safe{font-size:12.5px;color:var(--dim,#aaa);background:rgba(88,101,242,.12);border-radius:10px;padding:8px 10px;margin:8px 0}
  .nx61-send{width:100%;margin-top:6px;background:#ed4245!important}
  .nx61-pick{display:flex;align-items:center;gap:10px;width:100%;border:0;background:var(--bg2,#2b2d31);color:var(--text,#fff);border-radius:12px;padding:9px 10px;margin:5px 0;font-size:15px;text-align:left}
  .nx61-h{display:flex;flex-direction:column;height:100%}
  .nx61-hb{flex:1;overflow-y:auto;padding:12px 12px 10px;display:flex;flex-direction:column;gap:8px}
  .nx61-b{max-width:84%;padding:9px 12px;border-radius:16px;font-size:14.5px;line-height:1.35;white-space:pre-wrap;word-break:break-word}
  .nx61-b small{display:block;font-size:10.5px;opacity:.7;margin-top:3px}
  .nx61-b.me{align-self:flex-end;background:#5865F2;color:#fff;border-bottom-right-radius:5px}
  .nx61-b.bot{align-self:flex-start;background:var(--bg2,#2b2d31);border-bottom-left-radius:5px}
  .nx61-b.staff{align-self:flex-start;background:linear-gradient(135deg,#0e7a4f,#23a55a);color:#fff;border-bottom-left-radius:5px}
  .nx61-b .who{display:block;font-size:11.5px;font-weight:800;margin-bottom:2px;opacity:.9}
  .nx61-hc{display:flex;gap:8px;padding:10px 12px 14px;border-top:1px solid rgba(255,255,255,.07)}
  .nx61-hc textarea{flex:1;min-height:42px;max-height:110px;resize:none;border-radius:20px;border:1px solid rgba(255,255,255,.12);background:var(--bg2,#2b2d31);color:var(--text,#fff);padding:10px 14px;font:inherit;font-size:14.5px}
  .nx61-hc button{border:0;border-radius:20px;padding:0 16px;background:#23a55a;color:#fff;font-weight:700}
  .nx61-top{display:flex;gap:8px;padding:8px 12px 0;flex-wrap:wrap}
  .nx61-top button{flex:1 1 40%;border:0;border-radius:12px;padding:10px;font-weight:700;font-size:13px;background:var(--bg2,#2b2d31);color:var(--text,#fff)}
  .nx61-top button.r{background:rgba(237,66,69,.18);color:#ff8a8c}
  .nx61-row .grpav{background:linear-gradient(135deg,#0e7a4f,#23a55a)!important}
  .nx61-badge{background:#ed4245;color:#fff;border-radius:10px;padding:1px 7px;font-size:12px;font-weight:800;margin-left:6px}
  .nx61-q{padding:10px 12px 90px;overflow-y:auto;flex:1}
  .nx61-card{background:var(--bg2,#2b2d31);border-radius:14px;padding:12px;margin:10px 0}
  .nx61-card.done{opacity:.7}
  .nx61-card h4{margin:0 0 6px;font-size:15px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
  .nx61-tag{display:inline-block;border-radius:6px;padding:1px 7px;font-size:11px;font-weight:800;background:#4e5058;color:#fff}
  .nx61-tag.r{background:#da373c}.nx61-tag.g{background:#23a55a}.nx61-tag.y{background:#f0b232;color:#111}.nx61-tag.b{background:#5865F2}
  .nx61-meta{font-size:12.5px;color:var(--dim,#aaa);margin:3px 0}
  .nx61-txt{background:var(--bg,#1e1f22);border-radius:10px;padding:8px 10px;margin:6px 0;font-size:13.5px;white-space:pre-wrap;word-break:break-word}
  .nx61-evq{background:var(--bg,#1e1f22);border-radius:10px;padding:6px 10px;margin:6px 0}
  .nx61-evq .m{padding:4px 0;border-top:1px solid rgba(255,255,255,.05);font-size:13.5px;word-break:break-word}
  .nx61-evq .m:first-of-type{border-top:0}
  .nx61-evq .m small{color:var(--dim,#999);font-size:11px;display:block}
  .nx61-evq img{max-width:140px;max-height:140px;border-radius:8px;display:block;margin-top:4px}
  .nx61-acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
  .nx61-acts button{flex:1 1 30%;min-width:88px;border:0;border-radius:10px;padding:9px 6px;font-weight:700;font-size:12.5px;background:#4e5058;color:#fff}
  .nx61-acts .w{background:#f0b232;color:#111}.nx61-acts .m{background:#8b5cf6}.nx61-acts .b{background:#da373c}.nx61-acts .r{background:#23a55a}
  .nx61-seg{display:flex;gap:6px;padding:8px 12px}
  .nx61-seg button{flex:1;border:0;border-radius:16px;padding:8px;background:var(--bg2,#2b2d31);color:var(--text,#fff);font-weight:700;font-size:13px}
  .nx61-seg button.on{background:#ed4245;color:#fff}
  .nx61-staffbar{display:flex;align-items:center;gap:10px;margin:8px 12px;padding:12px;border-radius:14px;background:linear-gradient(135deg,rgba(237,66,69,.22),rgba(88,101,242,.22));border:0;color:var(--text,#fff);font-weight:700;font-size:14px;width:calc(100% - 24px);text-align:left}
  `;
  document.head.appendChild(css);

  // ---------- helpers ----------
  const convOf = () => S.chat ? (S.convs.find(c => c.id === S.chat.id) || S.chat.conv) : null;
  const userName = uid => { const c = S.chat; const u = (c && c.users && c.users[uid]) || (convOf() && (convOf().members || []).find(m => m.id === uid)); return u ? (u.display_name || u.username || 'this person') : 'this person'; };
  const msgText = m => m.kind === 'voice' ? '🎤 voice message (audio is not shared)' : m.kind === 'viewonce' ? '👁️ view-once photo (not shared)' : m.kind === 'share' ? (m.body || '🔗 shared item') : (m.body || (m.image ? '📷 photo' : m.kind));
  async function refreshUnread(force) {
    if (!S.me) return; if (!force && Date.now() - NX61.at < 25e3) return; NX61.at = Date.now();
    try { const d = await api('/v49/help/unread'); NX61.unread = d.unread; NX61.has = d.has_thread; decorate(); } catch (e) {}
  }

  // ---------- 🚩 the report sheet ----------
  // opts: { uid, mid, convId }
  NX61.report = function (opts) {
    opts = opts || {}; const uid = Number(opts.uid); if (!uid || (S.me && uid === S.me.id)) return toast('Pick someone else to report');
    const c = S.chat; const convId = opts.convId || (c ? c.id : 0);
    const inChat = !!(c && convId === c.id);
    const one = inChat && opts.mid ? c.msgs.find(m => m.id === opts.mid) : null;
    const theirs = inChat ? c.msgs.filter(m => m.user_id === uid && !m.pending && !['deleted', 'system', 'call'].includes(m.kind)).slice(-10) : [];
    const ev = one ? [one] : theirs;
    const name = userName(uid);
    let pick = '';
    const v = sheet(`<h2>🚩 Report ${$e(name)}</h2><p class="sub" style="margin:0 0 4px">What happened? Pick one.</p>
      <div class="nx61-rs">${REASONS.map(([k, ic, l]) => `<button type="button" data-r="${k}" class="${k === 'emergency' ? 'sos' : ''}"><span>${ic}</span>${$e(l)}</button>`).join('')}</div>
      <textarea class="nx61-ta" id="nx61t" maxlength="1000" placeholder="Tell staff more (optional)"></textarea>
      ${ev.length ? `<label class="nx61-ck"><input type="checkbox" id="nx61a" checked><span><b>📎 Attach ${one ? 'this message' : `their last ${ev.length} message${ev.length === 1 ? '' : 's'}`}</b><small>Only these go to staff. Staff can't read your other chats.</small><div class="nx61-ev">${ev.map(m => `<div><small>${$e(timeShort(m.created_at))}</small>${$e(msgText(m)).slice(0, 160)}</div>`).join('')}</div></span></label>` : `<div class="nx61-safe">📎 No messages are attached. Staff only get your reason and words.</div>`}
      <label class="nx61-ck"><input type="checkbox" id="nx61b"${opts.block ? ' checked' : ''}><span><b>🚫 Also block this person</b><small>They can't message, call or add you.</small></span></label>
      <div class="err" id="nx61e"></div>
      <button class="btn full nx61-send" id="nx61go">Send report 🛡️</button>
      <div class="nx61-safe">💙 If you feel unsafe, tell a trusted adult (a parent, teacher or family member).</div>`);
    v.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { pick = b.dataset.r; v.querySelectorAll('[data-r]').forEach(x => x.classList.toggle('on', x === b)); v.querySelector('#nx61e').textContent = ''; });
    v.querySelector('#nx61go').onclick = async () => {
      if (!pick) { v.querySelector('#nx61e').textContent = 'Pick a reason first 👆'; return; }
      const go = v.querySelector('#nx61go'); go.disabled = true; go.textContent = 'Sending…';
      const attach = v.querySelector('#nx61a') ? v.querySelector('#nx61a').checked : false; const block = v.querySelector('#nx61b').checked;
      try {
        const d = await api('/v49/report', { body: { user_id: uid, conv_id: inChat ? convId : 0, message_id: one && attach ? one.id : 0, attach, reason: pick, text: v.querySelector('#nx61t').value, block } });
        v.close(); NX61.at = 0; refreshUnread(true);
        if (block) { try { sync(true); } catch (e) {} }
        const w = d.emergency ? sheet(`<div style="text-align:center;padding:6px 0"><div style="font-size:52px">🚨</div><h2 style="margin:6px 0">Staff have been alerted</h2>
          <p class="sub">Every staff member got an alert right now.${d.blocked ? ' You blocked them. 🚫' : ''}</p>
          <div class="nx61-sosbar" style="text-align:left">If you are in danger right now, tell a parent or trusted adult, or call <a href="tel:112" style="color:#fff">112</a> (India emergency) / <a href="tel:1098" style="color:#fff">1098</a> (Childline India).</div>
          <button class="btn full" id="nx61open">Open 🛡️ Nexus Help</button><button class="btn sec full" data-close style="margin-top:6px">OK</button></div>`) : sheet(`<div style="text-align:center;padding:6px 0"><div style="font-size:52px">🛡️</div><h2 style="margin:6px 0">Report sent</h2>
          <p class="sub">Staff got your report${d.attached ? ` with ${d.attached} message${d.attached === 1 ? '' : 's'}` : ''}.${d.blocked ? ' You blocked them. 🚫' : ''}</p>
          <div class="nx61-safe" style="text-align:left">🤖 <b>Nexus Help:</b> Thanks, staff got your report. If you feel unsafe, tell a trusted adult.</div>
          <button class="btn full" id="nx61open">Open 🛡️ Nexus Help</button><button class="btn sec full" data-close style="margin-top:6px">OK</button></div>`);
        w.querySelector('#nx61open').onclick = () => { w.close(); NX61.inbox(); };
      } catch (x) { go.disabled = false; go.textContent = 'Send report 🛡️'; v.querySelector('#nx61e').textContent = x.message; }
    };
    return v;
  };
  // the header 🚩 button: DM = the other person; group / server channel = pick who
  NX61.reportFromHeader = function () {
    const c = S.chat; if (!c) return;
    const conv = convOf();
    if (conv && conv.type === 'dm' && !c.chan) return NX61.report({ uid: other(conv).id });
    const ids = []; for (let i = c.msgs.length - 1; i >= 0; i--) { const m = c.msgs[i]; if (m.user_id > 0 && m.user_id !== S.me.id && !ids.includes(m.user_id) && !['system'].includes(m.kind)) ids.push(m.user_id); }
    if (conv && !c.chan) for (const m of conv.members || []) if (m.id > 0 && m.id !== S.me.id && !ids.includes(m.id)) ids.push(m.id);
    if (!ids.length) return toast('Nobody else has written here yet');
    const v = sheet(`<h2>🚩 Report someone</h2><p class="sub">Who do you want to report?</p>${ids.slice(0, 20).map(id => { const u = c.users[id] || (conv && (conv.members || []).find(m => m.id === id)) || { id, display_name: 'User' }; return `<button class="nx61-pick" data-u="${id}">${avatar(u, 34, false)}<span><b>${$e(u.display_name || u.username)}</b>${u.username ? `<br><small style="color:var(--dim)">@${$e(u.username)}</small>` : ''}</span></button>`; }).join('')}
      <div class="nx61-safe">Tip: you can also long-press one message → 🚩 Report.</div>`);
    v.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { v.close(); NX61.report({ uid: +b.dataset.u }); });
  };
  // every old "Report" button in the app now opens the new sheet
  window.reportSheet = function (uid, mid) { return NX61.report({ uid, mid, convId: S.chat && mid ? S.chat.id : (S.chat && convOf() && convOf().type === 'dm' && other(convOf()).id === uid ? S.chat.id : 0) }); };
  try { const om = window.msgMenu; if (typeof om === 'function') window.msgMenu = function (mid) { const r = om.apply(this, arguments); setTimeout(() => { const b = document.querySelector('.veil [data-x=rep] .grow'); if (b) b.textContent = '🚩 Report this message'; }, 0); return r; }; } catch (e) {}

  // ---------- 🛡️ Nexus Help thread (reports + Contact Staff + staff replies) ----------
  NX61.inbox = async function (focus) {
    const scr = openScreen('nx61help'); scr.style.display = 'flex'; scr.style.flexDirection = 'column';
    scr.innerHTML = `<div class="shead"><button class="back" id="nx61back" aria-label="Back">${IC.back}</button><span class="grpav" style="width:36px;height:36px;font-size:18px;background:linear-gradient(135deg,#0e7a4f,#23a55a)">🛡️</span><span class="ttl"><b>Nexus Help</b><small>Staff team · safe & private</small></span></div>
      <div class="nx61-safe" style="margin:8px 12px 0">🛡️ Messages here go to the <b>whole staff team</b> (Owner + Elders), not to one person. Staff replies show up here. If you feel unsafe, tell a trusted adult.</div>
      <div class="nx61-hb" id="nx61hb">${SKEL}</div>
      <form class="nx61-hc" id="nx61hc"><textarea id="nx61ht" maxlength="1500" placeholder="✉️ Write to staff…"></textarea><button type="submit">Send</button></form>`;
    scr.querySelector('#nx61back').onclick = () => { closeScreen(scr); renderTab(); };
    const draw = async () => {
      let d; try { d = await api('/v49/help'); } catch (x) { scr.querySelector('#nx61hb').innerHTML = `<div class="empty">${$e(x.message)}</div>`; return; }
      const hb = scr.querySelector('#nx61hb'); if (!hb) return;
      const intro = `<div class="nx61-b bot"><span class="who">🤖 Nexus Help</span>Hi ${$e(S.me.display_name)}! I'm the Nexus Help bot 🛡️\nSomeone bothering you? Open that chat and tap 🚩 Report.\nWant to ask staff something? Write it below.</div>`;
      hb.innerHTML = intro + d.items.map(m => `<div class="nx61-b ${m.who}">${m.who === 'bot' ? '<span class="who">🤖 Nexus Help</span>' : m.who === 'staff' ? '<span class="who">🛡️ Nexus Staff</span>' : ''}${$e(m.body)}<small>${$e(when(m.created_at))}</small></div>`).join('');
      hb.scrollTop = hb.scrollHeight;
      api('/v49/help/seen', { body: {} }).then(() => { NX61.unread = 0; decorate(); }).catch(() => {});
    };
    scr.querySelector('#nx61hc').onsubmit = async e => {
      e.preventDefault(); const ta = scr.querySelector('#nx61ht'); const t = ta.value.trim(); if (!t) return;
      ta.disabled = true; try { await api('/v49/contact', { body: { text: t } }); ta.value = ''; NX61.has = true; await draw(); } catch (x) { toast(x.message); } ta.disabled = false;
    };
    await draw(); if (focus) setTimeout(() => scr.querySelector('#nx61ht')?.focus(), 100);
    NX61._redraw = draw;
  };
  NX61.contact = () => NX61.inbox(true);

  // ---------- staff: 🛡️ Safety reports queue ----------
  NX61.queue = async function (filt) {
    filt = filt || 'open';
    const scr = openScreen('nx61q'); scr.style.display = 'flex'; scr.style.flexDirection = 'column';
    scr.innerHTML = `<div class="shead"><button class="back" id="nx61qb" aria-label="Back">${IC.back}</button><span class="ttl"><b>🚩 Safety reports</b><small>Only the attached messages · every action is logged</small></span><button class="iconbtn" id="nx61qr" aria-label="Refresh">⟳</button></div>
      <div class="nx61-seg">${[['open', 'Open'], ['done', 'Done'], ['all', 'All']].map(([k, l]) => `<button data-f="${k}" class="${filt === k ? 'on' : ''}">${l}</button>`).join('')}</div><div class="nx61-q" id="nx61qq">${SKEL}</div>`;
    scr.querySelector('#nx61qb').onclick = () => { closeScreen(scr); renderTab(); };
    scr.querySelector('#nx61qr').onclick = () => NX61.queue(filt);
    scr.querySelectorAll('[data-f]').forEach(b => b.onclick = () => NX61.queue(b.dataset.f));
    let d; try { d = await api('/v49/staff/queue?f=' + filt); } catch (x) { scr.querySelector('#nx61qq').innerHTML = `<div class="empty">${$e(x.message)}</div>`; return; }
    const q = scr.querySelector('#nx61qq'); if (!q) return;
    const usr = (u, lab) => u ? `<b>${$e(u.display_name)}</b> <small>@${$e(u.username)}${u.age ? ' · ' + $e(u.age) : ''}</small>${u.banned ? ' <span class="nx61-tag r">BANNED</span>' : ''}${u.muted_until ? ' <span class="nx61-tag b">MUTED</span>' : ''}` : '';
    const card = c => {
      const done = c.status === 'done';
      return `<div class="nx61-card ${done ? 'done' : ''} ${c.emergency && !done ? 'sos' : ''}" data-c="${c.id}">
        <h4>${c.kind === 'report' ? `<span class="nx61-tag r">${c.emergency ? '🚨 EMERGENCY' : '🚩 REPORT'}</span> ${$e(c.reason_text)}` : '<span class="nx61-tag g">✉️ CONTACT STAFF</span>'} ${done ? `<span class="nx61-tag">${$e(c.action || 'done')}</span>` : '<span class="nx61-tag y">OPEN</span>'}</h4>
        <div class="nx61-meta">From ${usr(c.reporter)}</div>
        ${c.target ? `<div class="nx61-meta">About ${usr(c.target)} · reported ${c.target.reports}× total</div>` : ''}
        <div class="nx61-meta">🕒 ${$e(when(c.created_at))}${c.conv_label ? ' · 💬 ' + $e(c.conv_label) : ''}${c.blocked ? ' · 🚫 reporter blocked them' : ''}</div>
        ${c.body ? `<div class="nx61-txt">${$e(c.body)}</div>` : ''}
        ${c.kind === 'report' ? (c.evidence.length ? `<div class="nx61-evq"><div class="nx61-meta" style="margin:2px 0 4px">📎 Attached by the reporter (${c.evidence.length}) — messages from the reported person only</div>${c.evidence.map(e => `<div class="m"><small>${$e(when(e.sent_at))}</small>${$e(e.body)}${e.image ? `<img src="${$e(e.image)}" alt="photo" loading="lazy">` : ''}</div>`).join('')}</div>` : '<div class="nx61-meta">📎 No messages attached</div>') : ''}
        ${c.replies.length ? c.replies.map(r => `<div class="nx61-meta">↩️ Staff replied: “${$e(r.body)}”</div>`).join('') : ''}
        <div class="nx61-acts">${c.kind === 'report' && c.target && !done ? `<button class="w" data-a="warn">⚠️ Warn</button><button class="m" data-a="mute">🔇 Mute</button><button class="b" data-a="ban">🔨 Ban</button>` : ''}
          <button class="r" data-a="reply">💬 Reply to ${c.kind === 'report' ? 'reporter' : 'user'}</button>${done ? '<button data-a="reopen">↩ Reopen</button>' : `<button data-a="dismiss">${c.kind === 'report' ? '✖ Dismiss' : '✓ Done'}</button>`}</div></div>`;
    };
    q.innerHTML = (d.sos_open ? `<div class="nx61-sosbar">🚨 ${d.sos_open} EMERGENCY report${d.sos_open === 1 ? '' : 's'} open — handle first (pinned on top)</div>` : '') + `<div class="nx61-safe">🔒 You only see what the reporter chose to attach. Private chats are never opened here.</div>` + (d.cases.length ? d.cases.map(card).join('') : `<div class="empty"><div class="big">🛡️</div>${filt === 'open' ? 'No open reports. Nexus is calm 😌' : 'Nothing here.'}</div>`);
    q.querySelectorAll('[data-a]').forEach(b => b.onclick = () => act(+b.closest('[data-c]').dataset.c, b.dataset.a, d.cases.find(x => x.id === +b.closest('[data-c]').dataset.c), filt));
  };
  async function act(id, a, c, filt) {
    const send = async body => { try { await api('/v49/staff/act', { body: Object.assign({ id, action: a }, body) }); toast({ warn: 'Warned ⚠️', mute: 'Muted 🔇', ban: 'Banned 🔨', reply: 'Reply sent via 🛡️ Nexus Help', dismiss: 'Done ✓', reopen: 'Reopened' }[a] || 'Done'); NX61.queue(filt); } catch (x) { toast(x.message); } };
    if (a === 'dismiss' || a === 'reopen') return send({});
    const who = a === 'reply' ? (c.reporter.display_name) : (c.target ? c.target.display_name : '');
    const title = { warn: '⚠️ Warn ' + who, mute: '🔇 Mute ' + who, ban: '🔨 Ban ' + who, reply: '💬 Reply to ' + who }[a];
    const ph = { warn: 'Warning message (they will see it)', mute: 'Reason (optional)', ban: 'Reason (they will see it)', reply: 'Your reply (comes from 🛡️ Nexus Help)' }[a];
    const v = sheet(`<h2>${$e(title)}</h2>${a === 'mute' ? `<div class="nx61-seg" style="padding:0 0 8px">${[[60, '1 hour'], [1440, '24 hours'], [10080, '7 days']].map(([m, l], i) => `<button data-m="${m}" class="${i === 1 ? 'on' : ''}">${l}</button>`).join('')}</div><p class="sub">They can't send messages anywhere until it ends.</p>` : ''}${a === 'reply' ? '<p class="sub">The user sees this from 🛡️ Nexus Staff (not your name).</p>' : ''}
      <textarea class="nx61-ta" id="nx61at" maxlength="1000" placeholder="${$e(ph)}"></textarea><button class="btn full" id="nx61ago" style="margin-top:8px">${a === 'reply' ? 'Send reply' : 'Confirm'}</button><button class="btn sec full" data-close style="margin-top:6px">Cancel</button>`);
    let mins = 1440; v.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mins = +b.dataset.m; v.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); });
    v.querySelector('#nx61ago').onclick = () => { const t = v.querySelector('#nx61at').value.trim(); if (a === 'reply' && t.length < 2) return toast('Write the reply'); v.close(); send({ text: t, minutes: mins }); };
  }

  // ---------- put the buttons in place ----------
  function decorate() {
    if (!S || !S.me) return;
    // 1) 🚩 Report in every chat header (DM, group, server channel)
    const ch = document.querySelector('#chat .shead');
    if (ch && !ch.querySelector('.nx61-flag')) { const b = document.createElement('button'); b.className = 'nx61-flag'; b.type = 'button'; b.setAttribute('aria-label', 'Report'); b.innerHTML = '🚩 Report'; b.onclick = e => { e.stopPropagation(); NX61.reportFromHeader(); }; const menu = ch.querySelector('#cmenu'); if (menu) ch.insertBefore(b, menu); else ch.appendChild(b); }
    // 2) chat list: 🛡️ Nexus Help staff thread (after the Help bot row)
    const hr = document.querySelector('#panel .helprow');
    if (hr) { let r = hr.parentElement.querySelector('.nx61-row'); if (NX61.has || NX61.unread) { if (!r) { r = document.createElement('button'); r.className = 'row nx61-row'; r.onclick = () => NX61.inbox(); hr.after(r); } const html = `<span class="grpav" style="width:44px;height:44px;font-size:22px">🛡️</span><span class="t"><span class="n">Nexus Help · Staff${NX61.unread ? `<span class="nx61-badge">${NX61.unread}</span>` : ''}</span><span class="s">${NX61.unread ? 'Staff replied to you' : 'Your reports & staff replies'}</span></span>`; if (r.dataset.h !== html) { r.innerHTML = html; r.dataset.h = html; } } else if (r) r.remove(); }
    // 3) Settings: 🛡️ Contact Staff (under Nexus Help) + staff: 🚩 Safety reports (under Elders Panel)
    const hs = document.querySelector('.mitem[data-x="help"]');
    if (hs && !hs.parentElement.querySelector('.nx61-cs')) { const b = document.createElement('button'); b.className = 'mitem nx61-cs'; b.innerHTML = '<span style="font-size:18px">🛡️</span><span class="grow">Contact Staff<br><small style="color:var(--dim)">Write to the staff team · reports & replies</small></span><span class="chev">›</span>'; b.onclick = () => { const v = b.closest('.veil'); if (v && v.close) v.close(); else if (v) v.remove(); NX61.inbox(true); }; hs.after(b); }
    const ep = document.querySelector('.mitem[data-x="admin"]');
    if (ep && staff() && !ep.parentElement.querySelector('.nx61-sq')) { const b = document.createElement('button'); b.className = 'mitem nx61-sq'; b.innerHTML = '<span style="font-size:18px">🚩</span><span class="grow">Safety reports<br><small style="color:var(--dim)">In-chat reports + Contact Staff</small></span><span class="chev">›</span>'; b.onclick = () => { const v = b.closest('.veil'); if (v && v.close) v.close(); else if (v) v.remove(); NX61.queue(); }; ep.after(b); }
    // 4) Nexus Help bot screen: Contact Staff + my reports
    ['help', 'nxhp'].forEach(id => { const s = document.getElementById(id); if (s && !s.querySelector('.nx61-top')) { const h = s.querySelector('.shead'); if (!h) return; const d = document.createElement('div'); d.className = 'nx61-top'; d.innerHTML = `<button class="r" data-k="cs">🛡️ Contact Staff</button><button data-k="in">📥 My reports & replies${NX61.unread ? ` <span class="nx61-badge">${NX61.unread}</span>` : ''}</button>`; d.querySelector('[data-k=cs]').onclick = () => NX61.inbox(true); d.querySelector('[data-k=in]').onclick = () => NX61.inbox(); (s.querySelector('.nx60-help') || h).after(d); } });
    // 5) Elders Panel + Owner Dashboard: link to the safety queue
    const ad = document.getElementById('admin');
    if (ad && staff() && !ad.querySelector('.nx61-staffbar')) { const h = ad.querySelector('.shead'); if (h) { const b = document.createElement('button'); b.className = 'nx61-staffbar'; b.innerHTML = '🚩 <span style="flex:1">Safety reports (in-chat + Contact Staff)</span>›'; b.onclick = () => NX61.queue(); h.after(b); } }
    const rp = document.getElementById('nx60rp'); if (rp && !rp.dataset.nx61) { rp.dataset.nx61 = 1; rp.textContent = '🚩 Safety reports'; rp.onclick = () => NX61.queue(); }
    const ow = document.getElementById('nx60');
    if (ow && !ow.querySelector('.nx61-staffbar')) { const h = ow.querySelector('.shead'); if (h) { const b = document.createElement('button'); b.className = 'nx61-staffbar'; b.innerHTML = '🚩 <span style="flex:1">Safety reports queue</span>›'; b.onclick = () => NX61.queue(); h.after(b); } }
  }
  NX61.decorate = decorate;
  let dt = 0; new MutationObserver(() => { if (dt) return; dt = setTimeout(() => { dt = 0; decorate(); if (document.querySelector('#panel .helprow')) refreshUnread(); }, 120); }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  setInterval(() => refreshUnread(true), 60e3);
  setTimeout(() => refreshUnread(true), 1500);
})();
