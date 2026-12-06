/* Nexus v40 (NX40LV): 🏅 Server levels — level badge next to names (that server only), level-up toast, 🏅 Levels card + top 10 in the server panel, owner on/off. Namespace NX40LV. */
(function () {
  if (window.NX40LV) return; const LV = window.NX40LV = { srv: {} };
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const tst = m => { try { toast(m); } catch (e) {} };
  const css = document.createElement('style');
  css.textContent = `.nx40lv{display:inline-block;margin-left:5px;padding:0 6px;border-radius:999px;font-size:10px;font-weight:900;line-height:16px;vertical-align:middle;color:#111;background:linear-gradient(135deg,#fde047,#f59e0b)}
.nx40lv.t2{background:linear-gradient(135deg,#67e8f9,#3b82f6);color:#fff}.nx40lv.t3{background:linear-gradient(135deg,#c084fc,#ec4899);color:#fff}.nx40lv.t4{background:linear-gradient(135deg,#f87171,#b91c1c);color:#fff;box-shadow:0 0 8px #f87171}
.nx40lv-card{display:flex;align-items:center;gap:10px;margin:8px 10px;padding:10px;border-radius:16px;background:linear-gradient(135deg,rgba(250,204,21,.18),rgba(59,130,246,.12));border:1px solid rgba(255,255,255,.16);cursor:pointer;color:inherit;width:calc(100% - 20px);text-align:left;font:inherit}
.nx40lv-card .e{font-size:24px;width:44px;height:44px;border-radius:10px;background:rgba(0,0,0,.25);display:grid;place-items:center;flex:none}.nx40lv-card .tt{flex:1;min-width:0}.nx40lv-card b,.nx40lv-card small{display:block}.nx40lv-card small{opacity:.8;font-size:12px}
.nx40lv-bar{height:6px;border-radius:9px;background:rgba(255,255,255,.12);overflow:hidden;margin-top:4px}.nx40lv-bar i{display:block;height:100%;background:linear-gradient(90deg,#fde047,#f59e0b)}
.nx40lv-row{display:flex;align-items:center;gap:10px;padding:7px 2px}.nx40lv-row .n{width:26px;text-align:center;font-weight:900}.nx40lv-row b{flex:1}`;
  document.head.appendChild(css);
  const sidNow = () => { if (typeof S === 'undefined' || !S.chat) return 0; const c = S.chat; if (c.server && c.server.id) return c.server.id; if (c.conv && c.conv.server_id) return c.conv.server_id; const sv = (S.servers || []).find(x => (x.channels || []).some(ch => ch.id === c.id)); return sv ? sv.id : 0; };
  const tier = l => l >= 40 ? 't4' : l >= 25 ? 't3' : l >= 10 ? 't2' : '';
  async function load(sid, ids) { const c = LV.srv[sid] = LV.srv[sid] || { lv: {}, at: 0, asked: new Set() }; const need = (ids || []).filter(i => !c.asked.has(i)); need.forEach(i => c.asked.add(i));
    try { const d = await api('/v40/lvl/' + sid + '?ids=' + need.join(',')); Object.assign(c.lv, d.lv); c.on = d.on; c.owner = d.owner; c.me = d.me; c.at = Date.now(); } catch (e) {} return c; }
  LV.load = load;
  function badges() {
    const sid = sidNow(); if (!sid) return; const c = LV.srv[sid]; const names = [...document.querySelectorAll('#msgs .msg .meta > b[data-uid]')]; if (!names.length) return;
    const ids = [...new Set(names.map(n => +n.dataset.uid).filter(x => x > 0))];
    if (!c || ids.some(i => !c.asked.has(i))) { if (!LV.busy) { LV.busy = 1; load(sid, ids).then(() => { LV.busy = 0; badges(); }); } if (!c) return; }
    names.forEach(n => { const uid = +n.dataset.uid; const l = c.on ? c.lv[uid] : 0; let b = n.parentElement.querySelector(':scope > .nx40lv');
      if (!l) { if (b) b.remove(); return; } const txt = 'Lv ' + l; if (!b) { b = document.createElement('span'); b.className = 'nx40lv'; (n.parentElement.querySelector(':scope > .nx40bd') || n).after(b); } if (b.textContent !== txt) { b.textContent = txt; b.className = 'nx40lv ' + tier(l); } });
  }
  // server panel card
  function card() {
    if (typeof S === 'undefined' || !S.me || S.tab !== 'chat' || S.rail === 'home') return; const sid = Number(S.rail); if (!sid) return;
    const sc = document.querySelector('#panel > .scroll'); if (!sc) return; const c = LV.srv[sid];
    if (!c || Date.now() - c.at > 30000) { if (!LV['c' + sid]) { LV['c' + sid] = 1; load(sid, []).then(() => { delete LV['c' + sid]; card(); }); } if (!c) return; }
    let el = sc.querySelector('.nx40lv-card'); if (!c.on && !c.owner) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('button'); el.type = 'button'; el.className = 'nx40lv-card'; const a = sc.querySelector('.nx40ev-card') || sc.querySelector('.nx40lt-card') || sc.querySelector('.invite-card'); if (a) a.after(el); else sc.prepend(el); el.onclick = () => sheetTop(sid); el._h = ''; }
    const m = c.me || { lvl: 1, into: 0, need: 100 }; const hv = c.on ? `<span class="e">🏅</span><span class="tt"><b>Level ${m.lvl}${m.max ? ' (MAX)' : ''} · ${m.xp || 0} XP</b><small>Tap for the top 10</small><div class="nx40lv-bar"><i style="width:${m.max ? 100 : Math.round(m.into / m.need * 100)}%"></i></div></span>` : '<span class="e">🏅</span><span class="tt"><b>Server levels are off</b><small>Tap to turn them on</small></span>';
    if (el._h !== hv) { el._h = hv; el.innerHTML = hv; }
  }
  async function sheetTop(sid) {
    let d; try { d = await api('/v40/lvl/' + sid + '/top'); } catch (e) { return tst(e.message); }
    const v = sheet(`<h2>🏅 Server levels</h2>${d.on ? (d.top.length ? d.top.map((r, i) => `<div class="nx40lv-row"><span class="n">${['🥇', '🥈', '🥉'][i] || i + 1}</span>${avatar(r, 34, false)}<b>${h(r.display_name)}</b><span class="nx40lv ${tier(r.lvl)}">Lv ${r.lvl}</span><small style="opacity:.7;margin-left:6px">${r.xp} XP</small></div>`).join('') : '<p class="sub">No XP yet. Start chatting!</p>') + '<p class="sub" style="margin-top:10px">Chat to earn XP (once a minute). Type /rank to see yours.</p>' : '<p class="sub">Levels are turned off in this server.</p>'}
      ${d.owner ? `<button class="btn ${d.on ? 'sec' : ''}" data-tg style="width:100%;margin-top:12px">${d.on ? 'Turn levels off' : 'Turn levels on'}</button>` : ''}`);
    const tg = v.querySelector('[data-tg]'); if (tg) tg.onclick = async () => { try { await api('/v40/lvl/' + sid + '/toggle', { body: { on: !d.on } }); delete LV.srv[sid]; v.close(); tst(d.on ? 'Levels turned off' : '🏅 Levels turned on'); card(); } catch (e) { tst(e.message); } };
  }
  LV.top = sheetTop;
  if (typeof onEvent === 'function') { const o = onEvent; const nw = function (ev, d) { if (ev === 'lvl40') { try { if (d.toggled) delete LV.srv[d.server_id]; else { const sv = (S.servers || []).find(x => x.id === d.server_id); tst('🏅 Level up! You\'re level ' + d.lvl + (sv ? ' in ' + sv.name : '') + ' 🎉'); const c = LV.srv[d.server_id]; if (c) { c.lv[S.me.id] = d.lvl; c.at = 0; } } } catch (e) {} return; } return o.apply(this, arguments); }; try { onEvent = nw; } catch (e) {} window.onEvent = nw; }
  let mt = 0; new MutationObserver(() => { if (mt) return; mt = setTimeout(() => { mt = 0; try { badges(); card(); } catch (e) {} }, 200); }).observe(document.body, { childList: true, subtree: true });
})();
