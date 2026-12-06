// Nexus v39 — personal 🤖 Alex assistant (Shop → Alex). Namespace NXPA.
(function () {
  const NXPA = window.NXPA = {};
  const e = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const m2t = m => m == null ? '' : String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  const t2m = t => { const x = /^(\d{1,2}):(\d{2})$/.exec(t || ''); return x ? (+x[1]) * 60 + (+x[2]) : null; };
  const ago = t => { const s = Math.max(1, Math.floor((Date.now() - t) / 1000)); return s < 60 ? s + 's' : s < 3600 ? Math.floor(s / 60) + 'm' : s < 86400 ? Math.floor(s / 3600) + 'h' : Math.floor(s / 86400) + 'd'; };
  const css = document.createElement('style'); css.textContent = `
  .nxpa-card{display:flex;gap:12px;align-items:center;width:calc(100% - 24px);margin:10px 12px 4px;padding:14px;border-radius:20px;border:1px solid rgba(255,255,255,.14);background:linear-gradient(135deg,rgba(88,101,242,.35),rgba(236,72,153,.22));color:var(--text,#fff);text-align:left;font:inherit;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,.25)}
  .nxpa-card .ic{font-size:30px}.nxpa-card b{display:block;font-size:16px}.nxpa-card small{color:var(--muted,#bbb)}
  .nxpa-sec{margin:12px 0;padding:12px;border-radius:16px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08)}
  .nxpa-sec h4{margin:0 0 8px;display:flex;align-items:center;gap:8px}.nxpa-sec h4 .grow{flex:1}
  .nxpa-row{display:flex;gap:8px;align-items:center;margin:8px 0;flex-wrap:wrap}.nxpa-row label{font-size:13px;color:var(--muted,#bbb)}
  .nxpa-sec select,.nxpa-sec input[type=time],.nxpa-sec textarea,.nxpa-ig{background:rgba(0,0,0,.3);color:var(--text,#fff);border:1px solid rgba(255,255,255,.15);border-radius:12px;padding:9px 10px;font:inherit;font-size:14px}
  .nxpa-sec textarea,.nxpa-ig{width:100%;box-sizing:border-box}.nxpa-sec textarea{min-height:56px;resize:vertical}
  .nxpa-log{display:flex;flex-direction:column;gap:8px}.nxpa-li{padding:10px;border-radius:14px;background:rgba(255,255,255,.05);font-size:13px}.nxpa-li small{color:var(--dim,#888)}
  .nxpa-tag{display:inline-block;padding:1px 7px;border-radius:8px;background:#5865F2;color:#fff;font-size:11px;font-weight:700}`;
  document.head.appendChild(css);
  async function load() { return await api('/pa/me'); }
  function secHtml(k, c, ai) {
    const x = c[k]; const always = !x.hours;
    return `<div class="nxpa-sec" data-k="${k}"><h4><span class="grow">${k === 'dm' ? '💬 Auto-reply to DMs from friends' : '📝 Auto-reply to comments on my posts'}</span><label class="sw"><input type="checkbox" data-f="on" ${x.on ? 'checked' : ''}> On</label></h4>
      <div class="nxpa-row"><label>Reply with</label><select data-f="mode"><option value="msg" ${x.mode !== 'ai' ? 'selected' : ''}>My custom message</option><option value="ai" ${x.mode === 'ai' ? 'selected' : ''}>✨ AI reply${ai ? '' : ' (AI not set up yet — uses my message)'}</option></select></div>
      <textarea data-f="msg" maxlength="200" placeholder="${k === 'dm' ? 'e.g. At cricket practice 🏏 I\'ll reply after 7' : 'e.g. Thanks for the comment! I\'ll reply soon'}">${e(x.msg || '')}</textarea>
      <div class="nxpa-row"><label>When</label><select data-f="when"><option value="always" ${always ? 'selected' : ''}>Always</option><option value="hours" ${always ? '' : 'selected'}>Only during busy hours</option></select>
        <span data-hrs style="${always ? 'display:none' : ''}"><input type="time" data-f="from" value="${m2t(x.hours ? x.hours.from : 1320) }"> to <input type="time" data-f="to" value="${m2t(x.hours ? x.hours.to : 480)}"></span></div></div>`;
  }
  NXPA.open = async function () {
    let d; try { d = await load(); } catch (err) { toast(err.message); return; }
    const v = sheet(`<h2>🤖 Alex <small style="font-size:13px;color:var(--dim)">your personal assistant</small></h2><div data-body></div>`);
    const body = v.querySelector('[data-body]');
    const draw = () => {
      const s = d.sub;
      if (!s || s.paused) {
        body.innerHTML = `<p class="sub">Alex answers for you when you're busy: friends' DMs and comments on your posts. Every Alex message is clearly labelled <span class="nxpa-tag">🤖 Alex · auto-reply for @you</span>, so nobody thinks it's really you.</p>
          <ul style="margin:6px 0 10px 18px;color:var(--muted);font-size:14px;line-height:1.5"><li>Your own message, or a kid-safe ✨ AI reply</li><li>Always, or only during your busy hours</li><li>Ignore list · max 1 reply per person every 10 min</li><li>See everything Alex replied to while you were away</li></ul>
          <p class="note">Alex never sends Parabits, never accepts friend requests, never deletes anything, never DMs non-friends, and never replies to blocked people or across the under-18 / 18+ split.</p>
          ${s && s.paused ? '<p class="err">Alex is paused: there weren\'t enough Parabits for this month.</p>' : ''}
          <button class="btn full" data-x="buy">${s && s.paused ? 'Resume' : 'Get Alex'} · ${d.price} Parabits / month</button><p class="note" style="text-align:center">You have ${d.bal} Parabits. Charged now and every 30 days. No refunds.</p>`;
        body.querySelector('[data-x=buy]').onclick = async b => { try { d = await api(s && s.paused ? '/pa/resume' : '/pa/buy', { body: {} }); toast('🤖 Alex is ready!'); draw(); if (typeof pbRefresh === 'function') pbRefresh(); } catch (err) { toast(err.message); } };
        return;
      }
      body.innerHTML = `<p class="note">Active · renews ${new Date(s.paid_until).toLocaleDateString()} for ${d.price} Parabits (you have ${d.bal}).</p>
        ${secHtml('dm', d.cfg, d.ai)}${secHtml('cm', d.cfg, d.ai)}
        <div class="nxpa-sec"><h4>🙈 Ignore list</h4><input class="nxpa-ig" data-ig placeholder="usernames, comma separated" value="${e((d.cfg.ignore || []).map(u => u.username).join(', '))}"><p class="note">Alex never replies to these people.</p></div>
        <button class="btn full" data-x="save">Save</button>
        <div class="nxpa-sec"><h4><span class="grow">🗒️ What Alex replied while you were away</span></h4><div class="nxpa-log" data-log><small>Loading…</small></div></div>
        <div class="mgroup"><button class="mitem" data-x="cancel"><span style="font-size:18px">🗑️</span><span class="grow" style="color:var(--red)">Remove Alex<br><small style="color:var(--dim)">No refund for this month</small></span></button></div>`;
      body.querySelectorAll('[data-f=when]').forEach(sel => sel.onchange = () => { sel.closest('.nxpa-sec').querySelector('[data-hrs]').style.display = sel.value === 'hours' ? '' : 'none'; });
      body.querySelector('[data-x=save]').onclick = async () => {
        const out = { tzo: new Date().getTimezoneOffset(), ignore: body.querySelector('[data-ig]').value.split(/[\s,]+/).filter(Boolean) };
        body.querySelectorAll('.nxpa-sec[data-k]').forEach(sec => { const g = f => sec.querySelector(`[data-f=${f}]`); const hrs = g('when').value === 'hours' ? { from: t2m(g('from').value), to: t2m(g('to').value) } : 'always';
          out[sec.dataset.k] = { on: g('on').checked, mode: g('mode').value, msg: g('msg').value, hours: hrs }; });
        try { d = await api('/pa/cfg', { body: out }); toast('Saved ✓'); draw(); } catch (err) { toast(err.message); }
      };
      body.querySelector('[data-x=cancel]').onclick = async () => { if (!(await NXUI.confirm('Remove Alex? There is no refund for this month.', { danger: true }))) return; try { d = await api('/pa/cancel', { body: {} }); toast('Alex removed'); draw(); } catch (err) { toast(err.message); } };
      api('/pa/log').then(r => { const el = body.querySelector('[data-log]'); if (!el) return; el.innerHTML = r.log.length ? r.log.map(l => `<div class="nxpa-li"><b>${l.kind === 'dm' ? '💬' : '📝'} @${e(l.user.username || '?')}</b> <small>· ${ago(l.at)} ago${l.ai ? ' · ✨ AI' : ''}</small><br><small>${l.kind === 'dm' ? 'DM' : 'Comment'}:</small> ${e(l.their || '…')}<br><small>Alex:</small> ${e(l.reply)}</div>`).join('') : '<small>Nothing yet.</small>'; }).catch(() => {});
    };
    draw();
  };
  // Shop: Alex card at the top of the store + item in the Shop ☰ menu
  let nxpaQ = 0; const mo = new MutationObserver(() => { if (nxpaQ) return; nxpaQ = requestAnimationFrame(() => { nxpaQ = 0; nxpaScan(); }); });
  function nxpaScan() {
    const bd = document.querySelector('.nxps-shop .nxbd');
    if (bd && bd.firstElementChild && !bd.querySelector('.nxpa-card')) { const b = document.createElement('button'); b.className = 'nxpa-card'; b.type = 'button'; b.innerHTML = '<span class="ic">🤖</span><span style="flex:1"><b>Alex · personal assistant</b><small>Auto-replies to friends\' DMs and comments when you\'re busy · 1500 Parabits / month</small></span><span>›</span>'; b.onclick = () => NXPA.open(); bd.prepend(b); }
    document.querySelectorAll('.sheet [data-m=earn]').forEach(earn => { const g = earn.parentElement; if (g.querySelector('[data-m=alex]')) return; const b = document.createElement('button'); b.className = 'mitem'; b.dataset.m = 'alex'; b.innerHTML = '<span style="font-size:18px">🤖</span><span class="grow">Alex assistant<br><small style="color:var(--dim)">Your personal auto-reply assistant</small></span>'; b.onclick = ev => { ev.stopPropagation(); const v = earn.closest('.veil'); if (v && v.close) v.close(); else if (v) v.remove(); NXPA.open(); }; g.insertBefore(b, earn); });
  }
  mo.observe(document.body, { childList: true, subtree: true });
})();
