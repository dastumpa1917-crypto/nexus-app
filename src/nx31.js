// Nexus v38 — paid servers (globals NXPV*). Entry price 0–1000 Parabits; the server moves the Parabits atomically.
(function () {
  const NXPV = window.NXPV = { cur: 0 };
  function confirmPay(pk) {
    return new Promise(res => {
      const poor = pk.bal < pk.price; let done = false; const fin = x => { if (done) return; done = true; clearInterval(iv); res(x); };
      const v = sheet(`<div class="nxpv-c"><div class="nxpv-ic">💰</div><h3>${esc(pk.name)}</h3>
        <p>This is a paid server.<br>Joining costs <b>${pk.price} Parabits</b>, paid to the server owner.</p>
        <p class="nxpv-s">You have ${pk.bal} Parabits · Leaving gives no refund · If you're removed within 24 h you get it all back</p>
        <button class="btn full" id="nxpvgo" ${poor ? 'disabled' : ''}>${poor ? `Not enough Parabits (you have ${pk.bal})` : `Join for ${pk.price} Parabits`}</button>
        <button class="btn full sec" id="nxpvno" style="margin-top:8px">Cancel</button></div>`);
      v.querySelector('#nxpvgo').onclick = () => { fin(true); try { v.close(); } catch (e) {} };
      v.querySelector('#nxpvno').onclick = () => { fin(false); try { v.close(); } catch (e) {} };
      const iv = setInterval(() => { if (!v.isConnected) fin(false); }, 300);
    });
  }
  NXPV.confirmPay = confirmPay;
  if (typeof api === 'function') {
    const o = api;
    api = window.api = async function (path, opt) {
      if ((path === '/server/join' || path === '/server/join_public') && opt && opt.body && opt.body.pay == null) {
        let pk = null;
        try { pk = await o('/pv/peek?' + (path === '/server/join' ? 'code=' + encodeURIComponent(opt.body.code || '') : 'server_id=' + encodeURIComponent(opt.body.server_id || ''))); } catch (e) {}
        if (pk && pk.price > 0 && !pk.member) {
          if (!(await confirmPay(pk))) throw new Error('Not joined');
          opt = { ...opt, body: { ...opt.body, pay: pk.price } };
          const r = await o(path, opt); toast(`💰 Joined ${pk.name} for ${pk.price} Parabits`); return r;
        }
      }
      return o.call(this, path, opt);
    };
  }
  // server settings: 💰 Entry price card (owner only)
  if (typeof serverSettings === 'function') { const os = serverSettings; serverSettings = window.serverSettings = function (sid) { NXPV.cur = sid; return os.apply(this, arguments); }; }
  async function card(scr) {
    const inv = scr.querySelector('[data-x=newcode]'); if (!inv || scr.querySelector('#nxpvcard')) return;
    const sid = NXPV.cur; if (!sid) return;
    const host = inv.closest('.sscard'); host.insertAdjacentHTML('afterend', `<div class="sscard" id="nxpvcard"><div class="sshead">💰 Entry price</div>
      <div style="display:flex;gap:8px;align-items:center"><input class="in" id="nxpvprice" type="number" min="0" max="1000" step="1" inputmode="numeric" placeholder="0" style="flex:1"><span>Parabits</span><button class="btn sm" id="nxpvsave">Save</button></div>
      <p class="nxpv-s" style="text-align:left">0 = free. Max 1000. People who already joined never pay. Leaving = no refund. If you kick or ban someone within 24 h of paying, they get it back automatically.</p><p class="nxpv-s" id="nxpvstat" style="text-align:left"></p></div>`);
    const inp = scr.querySelector('#nxpvprice');
    try { const d = await api('/pv/server/' + sid); inp.value = d.price || 0; if (d.owner) scr.querySelector('#nxpvstat').textContent = `${d.paid_joins || 0} paid joins · ${d.earned || 0} Parabits earned`; } catch (e) {}
    scr.querySelector('#nxpvsave').onclick = async () => {
      const v = Number(inp.value || 0); if (!Number.isInteger(v) || v < 0 || v > 1000) return toast('Price must be 0–1000 Parabits');
      try { const r = await api('/pv/server/' + sid + '/price', { body: { price: v } }); toast(r.price ? `💰 Joining now costs ${r.price} Parabits` : 'Your server is free to join'); } catch (x) { toast(x.message); }
    };
  }
  // Owner Dashboard: 💰 Paid servers (see all, refund anyone)
  NXPV.admin = async function (sid) {
    let d; try { d = await api('/pv/admin' + (sid ? '?server_id=' + sid : '')); } catch (x) { return toast(x.message); }
    const when = t => new Date(t).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    const v = sheet(`<h3 style="margin:0 0 8px">💰 Paid servers</h3>
      ${d.servers.length ? d.servers.map(s => `<button class="nxpv-row" data-sv="${s.id}"><b>${esc(s.name)}</b><small>👑 @${esc(s.owner_username || '?')} · ${s.price} Parabits to join · ${s.members} members · ${s.paid_joins} paid · ${s.earned} earned</small></button>`).join('') : '<p class="nxpv-s">No paid servers yet.</p>'}
      <div class="nxpv-h">${sid ? 'Payments in this server' : 'Latest payments'}</div>
      ${d.payments.length ? d.payments.map(x => `<div class="nxpv-pay"><span class="grow"><b>@${esc(x.user.username)}</b> → ${esc(x.server_name)}<small>${x.amount} Parabits · ${when(x.created_at)}${x.refunded_at ? ` · ↩️ refunded (${x.refund_why === 'kick' ? 'kick' : 'owner'})` : ''}</small></span>${x.refunded_at ? '' : `<button class="btn sm sec" data-rf="${x.id}">↩️ Refund</button>`}</div>`).join('') : '<p class="nxpv-s">No payments yet.</p>'}`);
    v.querySelectorAll('[data-sv]').forEach(b => b.onclick = () => { try { v.close(); } catch (e) {} NXPV.admin(+b.dataset.sv); });
    v.querySelectorAll('[data-rf]').forEach(b => b.onclick = async () => {
      if (!(await NXUI.confirm('Refund this payment? The Parabits go back to the member.'))) return;
      b.disabled = true; try { const r = await api('/pv/admin/refund', { body: { id: +b.dataset.rf } }); toast(`↩️ Refunded ${r.amount} Parabits`); b.replaceWith(Object.assign(document.createElement('small'), { textContent: '↩️ refunded' })); } catch (x) { toast(x.message); b.disabled = false; }
    });
  };
  new MutationObserver(() => {
    const scr = document.querySelector('.sset'); if (scr && !scr.querySelector('#nxpvcard')) card(scr).catch(() => {});
    const sb = document.getElementById('nxowsongs');
    if (sb && !document.getElementById('nxpvadm')) { sb.insertAdjacentHTML('afterend', '<button class="btn full sec" id="nxpvadm" style="margin:4px 0 4px">💰 Paid servers (see all · refund anyone)</button>'); document.getElementById('nxpvadm').onclick = () => NXPV.admin(); }
  }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  const css = document.createElement('style'); css.textContent = `
  .nxpv-c{text-align:center}.nxpv-ic{font-size:44px}.nxpv-c h3{margin:6px 0}.nxpv-c p{margin:6px 0}
  .nxpv-s{color:var(--dim,#999);font-size:12px;text-align:center;margin:6px 0}
  .nxpv-row{display:flex;flex-direction:column;align-items:flex-start;width:100%;background:rgba(255,255,255,.05);border:0;border-radius:12px;color:var(--text,#fff);padding:10px 12px;margin:0 0 6px;text-align:left;font:inherit;cursor:pointer}
  .nxpv-row small,.nxpv-pay small{color:var(--dim,#999);font-size:12px;display:block}
  .nxpv-h{font-weight:800;margin:12px 0 6px}
  .nxpv-pay{display:flex;align-items:center;gap:8px;padding:8px 2px;border-bottom:1px solid rgba(255,255,255,.07)}.nxpv-pay .grow{flex:1;min-width:0}`;
  document.head.appendChild(css);
})();
