/* Nexus v40 (NX40ST2): 🎙️ Stage rooms — in a voice room: speakers talk, the audience listens and raises a hand ✋; the host invites people up.
   Builds on the existing voice rooms (VC). Namespace NX40STG. */
(function () {
  if (window.NX40STG || typeof paintVoiceScreen !== 'function') return; const G = window.NX40STG = { st: null, cid: 0, at: 0, live: {} };
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const tst = m => { try { toast(m); } catch (e) {} };
  const css = document.createElement('style');
  css.textContent = `.vcr .nx40stg-top{display:inline-block;margin-left:6px;padding:2px 8px;border-radius:999px;background:#ef4444;color:#fff;font-size:11px;font-weight:800;vertical-align:middle}
.vcr .vtile.nx40aud{opacity:.72;transform:scale(.9)}.vcr .vtile{position:relative}.vcr .vtile .nx40b{position:absolute;top:6px;left:8px;font-size:18px}
.vcr .vtile.nx40spk{order:-1}.vcr .vcr-grid{display:flex;flex-wrap:wrap;justify-content:center}
.nx40stg-bar{margin:6px 14px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.07);font-size:13px;line-height:1.45}
.nx40stg-bar button{margin:4px 6px 0 0}
.nx40stg-live{margin-left:6px;padding:1px 7px;border-radius:999px;background:#ef4444;color:#fff;font-size:10px;font-weight:800}`;
  document.head.appendChild(css);
  async function load(force) {
    if (!VC.id) { G.st = null; return null; } if (!force && G.st && G.cid === VC.id && Date.now() - G.at < 6000) return G.st;
    try { const prev = G.st; const d = await api('/v40/stage/' + VC.id); G.st = d; G.cid = VC.id; G.at = Date.now(); G.live[VC.id] = d.on ? d.topic : '';
      if (d.on && !d.me_speaker && !VC.muted) { G.force = true; try { vcSetMute(true); } finally { G.force = false; } }
      if (prev && prev.on && d.on && !prev.me_speaker && d.me_speaker) tst('🎙️ You\'re a speaker now! Tap Unmute to talk');
      if (prev && prev.on && d.on && prev.me_speaker && !d.me_speaker) tst('You\'re in the audience now 🎧');
      if (prev && prev.on && !d.on) tst('The stage ended');
      return d; } catch (e) { return G.st; }
  }
  G.load = load;
  const call = async (a, body) => { try { await api('/v40/stage/' + VC.id + '/' + a, { body: body || {} }); await load(true); paintVoiceScreen(); } catch (e) { tst(e.message); } };
  G.call = call;
  // audience can't unmute
  const om = vcSetMute;
  const nm = function (m) { if (!m && !G.force && G.st && G.st.on && G.cid === VC.id && !G.st.me_speaker) { tst('✋ Raise your hand to speak'); return; } return om.apply(this, arguments); };
  try { vcSetMute = nm; } catch (e) {} window.vcSetMute = nm;
  const op = paintVoiceScreen;
  const np = function () {
    const r = op.apply(this, arguments);
    try {
      const el = document.querySelector('.vcr'); if (!el || !VC.id) return r; const d = G.st && G.cid === VC.id ? G.st : null;
      if (!d) { load(true).then(x => { if (x) paintVoiceScreen(); }); return r; }
      const ctl = el.querySelector('.vcr-ctl'); const me = S.me.id;
      if (!d.on) {
        if (ctl && !ctl.querySelector('[data-x=stg]')) { const b = document.createElement('button'); b.className = 'cbw'; b.dataset.x = 'stg'; b.innerHTML = '<span class="cb" style="font-size:22px">🎙️</span><small>Start stage</small>'; ctl.insertBefore(b, ctl.lastElementChild);
          b.onclick = async () => { const t = await NXUI.ask('🎙️ Start a stage — what\'s the topic?', { placeholder: 'e.g. Music talk 🎶 or Q&A' }); if (t === null || t === undefined) return; call('start', { topic: String(t).trim() || 'Stage' }); }; }
        return r;
      }
      const tt = el.querySelector('.vcr-t b'); if (tt) tt.innerHTML = '🎙️ ' + h(d.topic) + '<span class="nx40stg-top">LIVE</span>';
      const sm = el.querySelector('.vcr-t small'); if (sm) sm.textContent = 'Stage · ' + d.speakers.length + ' speaking · ' + (VC.sname || '');
      el.querySelectorAll('.vtile[data-vsp]').forEach(t => { const id = +t.dataset.vsp; const spk = d.speakers.includes(id); t.classList.toggle('nx40spk', spk); t.classList.toggle('nx40aud', !spk);
        let b = t.querySelector('.nx40b'); if (!b) { b = document.createElement('i'); b.className = 'nx40b'; t.appendChild(b); } b.textContent = id === d.host ? '👑' : spk ? '🎙️' : d.hands.includes(id) ? '✋' : '';
        if ((d.me_host) && id !== me) { t.style.cursor = 'pointer'; t.onclick = () => { const nmv = (VC.peers.get(id) || {}).user || d.users[id] || {}; if (spk) { NXUI.confirm('Move @' + (nmv.username || 'them') + ' to the audience?').then(y => { if (y) call('move', { user_id: id }); }); } else NXUI.confirm('Invite @' + (nmv.username || 'them') + ' to speak?').then(y => { if (y) call('invite', { user_id: id }); }); }; } });
      if (ctl) {
        const mb = ctl.querySelector('[data-x=mute]');
        if (!d.me_speaker && mb) { mb.dataset.x = 'hand'; mb.innerHTML = `<span class="cb ${d.me_hand ? 'on' : ''}" style="font-size:22px">✋</span><small>${d.me_hand ? 'Lower hand' : 'Raise hand'}</small>`; mb.onclick = () => call('hand', { up: !d.me_hand }); }
        if (!ctl.querySelector('[data-x=stgx]')) { const b = document.createElement('button'); b.className = 'cbw'; b.dataset.x = 'stgx';
          if (d.me_host) { b.innerHTML = '<span class="cb red" style="font-size:20px">⏹</span><small>End stage</small>'; b.onclick = () => NXUI.confirm('End the stage for everyone?').then(y => { if (y) call('end'); }); }
          else if (d.me_speaker) { b.innerHTML = '<span class="cb" style="font-size:20px">⬇️</span><small>Step down</small>'; b.onclick = () => call('step_down'); }
          else b.remove && (b.style.display = 'none');
          ctl.insertBefore(b, ctl.lastElementChild); }
      }
      if (d.me_host && d.hands.length) { let bar = el.querySelector('.nx40stg-bar'); if (!bar) { bar = document.createElement('div'); bar.className = 'nx40stg-bar'; ctl.before(bar); }
        bar.innerHTML = '✋ Hands up: ' + d.hands.map(id => `<button class="btn sm" data-inv="${id}">🎙️ @${h((d.users[id] || {}).username || 'user')}</button>`).join('');
        bar.querySelectorAll('[data-inv]').forEach(b => b.onclick = () => call('invite', { user_id: +b.dataset.inv })); }
    } catch (e) { console.warn('stage', e); }
    return r;
  };
  try { paintVoiceScreen = np; } catch (e) {} window.paintVoiceScreen = np;
  setInterval(async () => { if (!VC.id) return; const before = JSON.stringify(G.st || {}); await load(false); if (JSON.stringify(G.st || {}) !== before && document.querySelector('.vcr')) paintVoiceScreen(); }, 7000);
  if (typeof onEvent === 'function') { const o = onEvent; const nw = function (ev, d) { if (ev === 'st40') { try {
    if (d && d.started && String(S.rail) === String(d.server_id) && d.by !== S.me.username) tst('🎙️ @' + d.by + ' started a stage: ' + d.topic);
    if (d) G.live[d.conv_id] = d.ended ? '' : (d.topic || G.live[d.conv_id] || 'Stage');
    if (VC.id && d && d.conv_id === VC.id) load(true).then(() => { if (document.querySelector('.vcr')) paintVoiceScreen(); }); badges(); } catch (e) {} return; } return o.apply(this, arguments); }; try { onEvent = nw; } catch (e) {} window.onEvent = nw; }
  function badges() { document.querySelectorAll('[data-voice]').forEach(r => { const id = +r.dataset.voice; let b = r.querySelector('.nx40stg-live'); if (G.live[id]) { if (!b) { b = document.createElement('span'); b.className = 'nx40stg-live'; (r.querySelector('.nm, b, span') || r).after ? (r.querySelector('.nm') || r.querySelector('b') || r).appendChild(b) : r.appendChild(b); } b.textContent = '🎙️ LIVE'; } else if (b) b.remove(); }); }
  let bt = 0; new MutationObserver(() => { if (bt) return; bt = requestAnimationFrame(() => { bt = 0; try { badges(); } catch (e) {} }); }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
})();
