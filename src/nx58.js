/* Nexus v42 (NX42RL): 🎲 Roulette — random voice/video match with someone from YOUR friends or YOUR servers.
   Never strangers. Same age group only (the server checks). Opt-in: only people on this screen who pressed Start.
   Server pool: cameras start OFF on both sides; each person taps "Show camera". Report / Block always visible in a match.
   WebRTC like the 1:1 calls (STUN only), signaling through the Nexus event stream (event "rl42"). Namespace NX42RL. */
(function () {
  if (window.NX42RL) return;
  const R = window.NX42RL = { pool: localStorage.getItem('nx42rl_pool') || 'friends', mode: localStorage.getItem('nx42rl_mode') || 'voice', st: 'idle', open: false, match: null, pc: null, mic: null, cam: null, camOn: false, theirCam: false, muted: false, q: [], seen: {}, info: null };
  if (!['friends', 'servers'].includes(R.pool)) R.pool = 'friends'; if (!['voice', 'video'].includes(R.mode)) R.mode = 'voice';
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const tst = (m, ms) => { try { toast(m, ms); } catch (e) {} };
  const SAFE = 'Never share your address, school, number or photos. If someone is weird, tap Report and tell a trusted adult.';
  const POOLN = { friends: '👥 All friends', servers: '🏠 All server members' }, MODEN = { voice: '🎙️ Voice', video: '📹 Video' };
  const ICE_CFG = (typeof ICE !== 'undefined' && ICE) || { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] };
  R.DICE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.4" fill="currentColor" stroke="none"/></svg>';
  const css = document.createElement('style');
  css.textContent = `
.nx42-wrap{padding:14px 14px 120px}
.nx42-hero{padding:18px 16px;border-radius:20px;background:linear-gradient(135deg,rgba(139,92,246,.35),rgba(236,72,153,.22));border:1px solid rgba(255,255,255,.1);text-align:center}
.nx42-hero .big{font-size:46px;line-height:1}.nx42-hero h2{margin:8px 0 4px;font-size:22px}.nx42-hero p{margin:0;color:var(--dim);font-size:13px;line-height:1.4}
.nx42-lab{margin:18px 4px 8px;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--dim)}
.nx42-seg{display:flex;gap:8px}.nx42-seg button{flex:1;padding:13px 6px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:#fff;font-weight:700;font-size:14px;line-height:1.25}
.nx42-seg button small{display:block;font-weight:600;font-size:11px;color:var(--dim);margin-top:3px}
.nx42-seg button.on{background:linear-gradient(135deg,rgba(139,92,246,.6),rgba(236,72,153,.45));border-color:rgba(255,255,255,.3);box-shadow:0 0 18px rgba(168,85,247,.35)}
.nx42-tip{margin:10px 4px 0;font-size:12.5px;color:var(--dim);line-height:1.4}
.nx42-start{display:block;width:100%;margin:20px 0 0;padding:17px;border-radius:20px;font-size:19px;font-weight:900;color:#fff;background:linear-gradient(135deg,#8b5cf6,#ec4899);box-shadow:0 10px 30px rgba(236,72,153,.35)}
.nx42-safe{margin:16px 2px 0;padding:11px 13px;border-radius:14px;background:rgba(250,204,21,.1);border:1px solid rgba(250,204,21,.3);font-size:12.5px;line-height:1.45;color:#fde68a}
.nx42-scr{position:absolute;inset:0;z-index:80;background:#0b0b14;display:flex;flex-direction:column;color:#fff;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.nx42-top{display:flex;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top)) 12px 8px}
.nx42-top .t{flex:1;font-weight:800;font-size:15px}.nx42-top .t small{display:block;font-weight:600;font-size:11.5px;color:var(--dim)}
.nx42-rep{padding:8px 12px;border-radius:999px;font-weight:800;font-size:13px;color:#fff;background:#dc2626}
.nx42-blk{padding:8px 12px;border-radius:999px;font-weight:800;font-size:13px;color:#fff;background:rgba(255,255,255,.12)}
.nx42-stage{position:relative;flex:1;margin:4px 12px;border-radius:22px;overflow:hidden;background:radial-gradient(circle at 50% 35%,#2a1f4d,#0f0f1c);display:flex;align-items:center;justify-content:center}
.nx42-stage video{pointer-events:none}
.nx42-rv{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000}
.nx42-rv.off{opacity:0}
.nx42-lv{position:absolute;right:10px;bottom:10px;width:30%;max-width:130px;aspect-ratio:3/4;object-fit:cover;border-radius:14px;border:2px solid rgba(255,255,255,.35);background:#000;transform:scaleX(-1)}
.nx42-lv.off{display:none}
.nx42-who{position:relative;text-align:center;padding:10px}.nx42-who h2{margin:10px 0 2px;font-size:22px}.nx42-who p{margin:0;color:var(--dim);font-size:13px}
.nx42-camoff{margin-top:8px;font-size:12.5px;color:#c4b5fd}
.nx42-ice{position:absolute;left:10px;right:10px;top:10px;padding:10px 12px;border-radius:14px;background:rgba(0,0,0,.55);font-size:13.5px;line-height:1.35;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.nx42-spin{width:64px;height:64px;border-radius:50%;border:5px solid rgba(255,255,255,.15);border-top-color:#ec4899;animation:nx42s 1s linear infinite;margin:0 auto}
@keyframes nx42s{to{transform:rotate(360deg)}}
.nx42-dice{font-size:54px;animation:nx42d 1.2s ease-in-out infinite;display:inline-block}@keyframes nx42d{50%{transform:rotate(180deg) scale(1.15)}}
.nx42-bar{display:flex;justify-content:center;gap:12px;padding:12px 10px 6px;flex-wrap:wrap}
.nx42-bar .b{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;font-weight:700;color:#ddd;min-width:62px}
.nx42-bar .b i{display:flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:50%;background:rgba(255,255,255,.12);font-style:normal;font-size:24px}
.nx42-bar .b.on i{background:#fff;color:#111}.nx42-bar .b.red i{background:#ef4444}.nx42-bar .b.go i{background:linear-gradient(135deg,#8b5cf6,#ec4899)}
.nx42-foot{padding:4px 16px calc(12px + env(safe-area-inset-bottom));text-align:center;font-size:11.5px;color:#fde68a;line-height:1.4}
.nx42-done{text-align:center;padding:20px}.nx42-done .big{font-size:50px}.nx42-done p{color:var(--dim);font-size:14px;line-height:1.45}
.nx42-done button{margin:8px 6px 0}
.nx42-scr ~ .veil{z-index:95}
.nx44-rlrow .grpav{background:linear-gradient(135deg,#8b5cf6,#ec4899)!important}
.nx42-tag{position:absolute;left:10px;bottom:10px;padding:5px 10px;border-radius:999px;background:rgba(0,0,0,.55);font-size:12.5px;font-weight:700}
.nx43-dob{display:block;width:100%;box-sizing:border-box;padding:14px;border-radius:16px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);color:#fff;font-size:17px;font-weight:700;color-scheme:dark}
.nx43-err{color:#fca5a5;font-size:13px;margin:8px 4px 0;min-height:1em}.nx43-why{font-size:14.5px;color:#fff;text-align:center}
.nx42-why button{display:block;width:100%;text-align:left;margin:6px 0;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.07);color:#fff;font-weight:700}`;
  document.head.appendChild(css);

  /* ---------- the tab: pick pool + mode, then Start ---------- */
  R.render = async function (m) {
    m.innerHTML = `<div class="tab"><div class="phead"><button class="back" id="nx44back" aria-label="Back">${(typeof IC !== 'undefined' && IC.back) || '‹'}</button><span class="grow brandtxt" style="font-size:19px;white-space:nowrap">Roulette</span></div><div class="scroll" id="nx42tab"><div class="nx42-wrap">${typeof SKEL !== 'undefined' ? SKEL : ''}</div></div></div>`;
    { const bk = document.getElementById('nx44back'); if (bk) bk.onclick = () => { S.tab = 'chat'; renderTab(); }; } // v44: Roulette lives inside Chat; back = Chat
    let d = R.info; try { d = R.info = await api('/v42/rl/info'); } catch (e) { if (!d) d = { error: e.message }; }
    const el = document.getElementById('nx42tab'); if (!el || S.tab !== 'roulette') return;
    if (d.error) { el.innerHTML = `<div class="nx42-wrap"><div class="nx42-hero"><div class="big">🎲</div><p>${h(d.error)}</p></div></div>`; return; }
    if (d.locked || d.need_age) return R.lock(m, el, d); // v43: 16+ only
    const paint = () => {
      const sv = R.pool === 'servers';
      el.innerHTML = `<div class="nx42-wrap">
        <div class="nx42-hero"><div class="big">🎲</div><h2>Roulette</h2><p>Get matched at random with someone who is in Roulette right now, from your friends or your servers. Tap ⏭ Next to meet someone else.<br>${d.gate && d.gate.staff ? '🛡️ Staff access: you only meet ' + h(d.gate.who || '') + '.' : 'Only people ' + (d.gate && d.gate.bracket === '18p' ? '18+' : '16–17') + ' like you.'} Never strangers.</p></div>
        <div class="nx42-lab">Who</div>
        <div class="nx42-seg" id="nx42pool">
          <button data-pool="friends" class="${R.pool === 'friends' ? 'on' : ''}">👥 All friends<small>${d.friends} friend${d.friends === 1 ? '' : 's'}</small></button>
          <button data-pool="servers" class="${sv ? 'on' : ''}">🏠 All server members<small>people in your ${d.servers} server${d.servers === 1 ? '' : 's'}</small></button></div>
        <div class="nx42-lab">How</div>
        <div class="nx42-seg" id="nx42mode">
          <button data-mode="voice" class="${R.mode === 'voice' ? 'on' : ''}">🎙️ Voice</button>
          <button data-mode="video" class="${R.mode === 'video' ? 'on' : ''}">📹 Video</button></div>
        <p class="nx42-tip">${sv ? (R.mode === 'video' ? '📷 With server members, cameras start OFF for both of you. You talk first; each person taps “Show camera” only if they want.' : '🎙️ Voice only. Your camera is never used.') : (R.mode === 'video' ? '📹 Video with your friends: your camera turns on when you match. You can turn it off any time.' : '🎙️ Voice only. Your camera is never used.')}<br>🚩 Report and ⛔ Block are always on screen during a match.</p>
        <p class="nx42-tip" id="nx49h">${(sv ? d.servers === 0 : d.friends === 0) ? (sv ? '😕 You are not in any server yet, so nobody can be matched here. Join a server, or pick All friends.' : '😕 You have no friends on Nexus yet, so nobody can be matched here. Add friends, or pick All server members.') : '👋 Roulette needs 2 people at the same time. Ask a friend (or a server member) to open Roulette too, then both tap Start.'}</p>
        <button class="nx42-start" id="nx42go">🎲 Start</button>
        <div class="nx42-safe">🛡️ ${h(SAFE)}</div></div>`;
      el.querySelectorAll('[data-pool]').forEach(b => b.onclick = () => { R.pool = b.dataset.pool; localStorage.setItem('nx42rl_pool', R.pool); paint(); });
      el.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { R.mode = b.dataset.mode; localStorage.setItem('nx42rl_mode', R.mode); paint(); });
      document.getElementById('nx42go').onclick = () => R.start();
    };
    paint();
  };


  /* ---------- v43: the 16+ lock (the server decides; this only shows it) ---------- */
  R.lock = function (m, el, d) {
    const g = d.gate || { lock: d.need_age ? 'no_profile' : 'need_dob', msg: '' };
    const top = g.staff ? `<div class="nx42-hero nx43-lock"><div class="big">🔒</div><h2>Roulette is locked</h2><p>Staff meet only their own age group: under 18 with under 18, 18+ with 18+.</p></div>` // v44
      : `<div class="nx42-hero nx43-lock"><div class="big">🔒</div><h2>Roulette is for 16+</h2><p>16–17 only meet 16–17. 18+ only meet 18+. Never mixed.</p></div>`;
    if (g.lock === 'no_profile') {
      el.innerHTML = `<div class="nx42-wrap">${top}<p class="nx42-tip">${h(g.msg || 'Answer the short profile questions first.')}</p><button class="nx42-start" id="nx42ob">Answer now</button></div>`;
      const b = document.getElementById('nx42ob'); if (b) b.onclick = () => { if (typeof nxobLoad === 'function') nxobLoad().then(cur => nxobForm({ cur, done: () => R.render(m) })).catch(e => tst(e.message)); };
      return;
    }
    if (g.lock === 'need_dob') {
      const max = new Date(Date.now() + 330 * 60e3).toISOString().slice(0, 10);
      el.innerHTML = `<div class="nx42-wrap">${top}
        <div class="nx42-lab">Your birthday</div>
        <input type="date" id="nx43dob" class="nx43-dob" max="${max}" min="1920-01-01" aria-label="Your birthday">
        <p class="nx42-tip">⚠️ You can add it only once and can’t change it later. It stays private: nobody sees it. If you make a mistake, ask an Elder (Nexus Help).</p>
        <button class="nx42-start" id="nx43save">Save birthday</button><p class="nx43-err" id="nx43err"></p>
        <div class="nx42-safe">🛡️ ${h(SAFE)}</div></div>`;
      const go = document.getElementById('nx43save'), inp = document.getElementById('nx43dob'), err = document.getElementById('nx43err');
      go.onclick = async () => {
        const v = inp.value; err.textContent = ''; if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) { err.textContent = 'Pick your birthday first.'; return; }
        let sure = true; try { if (window.NXUI && NXUI.confirm) sure = await NXUI.confirm('Save ' + v.split('-').reverse().join('/') + ' as your birthday? You can’t change it later.'); } catch (e) {}
        if (!sure) return; go.disabled = true;
        try { const r = await api('/v43/rl/dob', { body: { dob: v } }); R.info = null; tst(r.gate && r.gate.ok ? 'Saved ✅ Roulette is open' : 'Saved ✅'); R.render(m); }
        catch (e) { err.textContent = e.message; go.disabled = false; }
      };
      return;
    }
    el.innerHTML = `<div class="nx42-wrap">${top}<p class="nx42-tip nx43-why">${h(g.msg || '')}</p><div class="nx42-safe">🛡️ ${h(SAFE)}</div></div>`;
  };

  /* ---------- session screen (full screen while searching / matched) ---------- */
  function scr() {
    let el = document.getElementById('nx42scr');
    if (!el) { el = document.createElement('div'); el.id = 'nx42scr'; el.className = 'nx42-scr'; el.addEventListener('contextmenu', e => e.preventDefault()); ((typeof app !== 'undefined' && app) || document.body).appendChild(el); }
    return el;
  }
  function secure(on) { try { window.NexusAndroid && window.NexusAndroid.secure && window.NexusAndroid.secure(!!on); } catch (e) {} }
  function apkIn(on) { try { if (typeof apkInCall === 'function') apkInCall(on); } catch (e) {} try { if (on && typeof apkSpeaker === 'function') apkSpeaker(true); } catch (e) {} }
  const vidAttrs = 'autoplay playsinline disablepictureinpicture disableremoteplayback controlslist="nodownload nofullscreen noremoteplayback"';
  function paint() {
    if (!R.open) return; const el = scr(); const m = R.match; const sv = R.pool === 'servers';
    const top = `<div class="nx42-top"><div class="t">🎲 Roulette<small>${POOLN[R.pool]} · ${MODEN[R.mode]}</small></div>${m ? '<button class="nx42-blk" id="nx42blk">⛔ Block</button><button class="nx42-rep" id="nx42rep">🚩 Report</button>' : ''}</div>`;
    let stage = '', bar = '';
    if (R.st === 'done') {
      stage = `<div class="nx42-done"><div class="big">${R.doneIcon || '✅'}</div><h2>${h(R.doneTitle || 'Done')}</h2><p>${h(R.doneText || '')}</p><button class="btn" id="nx42again">🎲 Start again</button><button class="btn sec" id="nx42close">Close</button></div>`;
    } else if (!m) {
      stage = `<div class="nx42-who"><div class="nx42-dice">🎲</div><h2>Finding someone…</h2><p>${R.pool === 'friends' ? 'Looking for a friend' : 'Looking for someone from your servers'} who is in Roulette right now</p>${R.waitNote ? `<p class="nx42-camoff">${h(R.waitNote)}</p>` : ''}</div${R.hint ? `<p class="nx42-camoff" id="nx49nobody">😕 No one is in Roulette right now.<br>Roulette only matches your ${R.pool === 'friends' ? 'friends' : 'server members'} (same age group) who also have Roulette open. Ask someone to open Roulette and tap Start. You will connect as soon as they do. You can wait here.</p>` : ''}</div>`;
      bar = `<div class="b red" id="nx42end"><i>⏹</i>End</div>`;
    } else {
      const o = m.other || {}; const vid = R.mode === 'video';
      const showRemote = vid && R.theirCam && R.connected;
      stage = `<video id="nx42rv" class="nx42-rv ${showRemote ? '' : 'off'}" ${vidAttrs}></video><audio id="nx42ra" autoplay></audio>
        ${m.ice ? `<div class="nx42-ice">💬 <b>Icebreaker:</b> ${h(m.ice)}</div>` : ''}
        ${showRemote ? '' : `<div class="nx42-who">${typeof avatar === 'function' ? avatar({ ...o, status: 'offline' }, 104, false) : ''}<h2>${h(o.display_name || o.username || 'Someone')}</h2><p>@${h(o.username || '')} · ${m.friends ? 'your friend' : 'from your servers'}</p><p id="nx42st">${R.connected ? (R.t0 ? fmt((Date.now() - R.t0) / 1000) : 'Connected') : 'Connecting…'}</p>${vid ? `<p class="nx42-camoff">${R.theirCam ? '📷 Their camera is on' : '📷 Their camera is off'}</p>` : ''}</div>`}
        ${showRemote ? `<div class="nx42-tag">${h(o.display_name || o.username || '')} · ${m.friends ? 'friend' : 'server member'}</div>` : ''}
        <video id="nx42lv" class="nx42-lv ${vid && R.camOn ? '' : 'off'}" ${vidAttrs} muted></video>`;
      bar = `<div class="b ${R.muted ? 'on' : ''}" id="nx42mute"><i>${R.muted ? '🔇' : '🎙️'}</i>${R.muted ? 'Unmute' : 'Mute'}</div>` +
        (vid ? `<div class="b ${R.camOn ? 'on' : ''}" id="nx42cam"><i>📷</i>${R.camOn ? 'Hide camera' : 'Show camera'}</div>` : '') +
        `<div class="b go" id="nx42next"><i>⏭</i>Next</div><div class="b red" id="nx42end"><i>⏹</i>End</div>`;
    }
    el.innerHTML = top + `<div class="nx42-stage">${stage}</div>` + (bar ? `<div class="nx42-bar">${bar}</div>` : '') + `<div class="nx42-foot">🛡️ ${h(SAFE)}</div>`;
    const on = (id, f) => { const b = document.getElementById(id); if (b) b.onclick = f; };
    on('nx42end', () => R.end()); on('nx42next', () => R.next()); on('nx42mute', () => { R.muted = !R.muted; if (R.mic) R.mic.getAudioTracks().forEach(t => t.enabled = !R.muted); paint(); });
    on('nx42cam', () => R.setCam(!R.camOn)); on('nx42rep', () => R.report()); on('nx42blk', () => R.block());
    on('nx42again', () => R.start()); on('nx42close', () => R.close());
    attach();
  }
  function fmt(s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function attach() {
    const rv = document.getElementById('nx42rv'), ra = document.getElementById('nx42ra'), lv = document.getElementById('nx42lv');
    if (R.remote) { if (R.mode === 'video' && rv) { rv.srcObject = R.remote; if (ra) ra.srcObject = null; } else if (ra) ra.srcObject = R.remote; }
    if (lv && R.cam) { const s = new MediaStream([R.cam]); lv.srcObject = s; }
  }
  setInterval(() => { const e = document.getElementById('nx42st'); if (e && R.connected && R.t0) e.textContent = fmt((Date.now() - R.t0) / 1000); }, 1000);

  /* ---------- media ---------- */
  async function needMic() {
    if (R.mic && R.mic.getAudioTracks().some(t => t.readyState === 'live')) return R.mic;
    R.mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true }, video: false });
    R.mic.getAudioTracks().forEach(t => t.enabled = !R.muted); return R.mic;
  }
  function stopCam() { if (R.cam) { try { R.cam.stop(); } catch (e) {} } R.cam = null; R.camOn = false; }
  function vSender() { const pc = R.pc; if (!pc) return null; const tr = pc.getTransceivers().find(t => (t.receiver && t.receiver.track && t.receiver.track.kind === 'video') || (t.sender && t.sender.track && t.sender.track.kind === 'video')); return tr || null; }
  R.setCam = async function (want) {
    const m = R.match; if (!m || R.mode !== 'video') return;
    if (want) {
      try { const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } } }); stopCam(); R.cam = s.getVideoTracks()[0]; }
      catch (e) { if (typeof mediaErr === 'function') mediaErr(e, 'cam'); else tst('Camera not allowed'); return; }
      if (R.match !== m) { stopCam(); return; }
      R.camOn = true; const tr = vSender(); if (tr) { try { tr.direction = 'sendrecv'; } catch (e) {} await tr.sender.replaceTrack(R.cam).catch(() => {}); }
    } else { const tr = vSender(); if (tr) await tr.sender.replaceTrack(null).catch(() => {}); stopCam(); }
    api('/v42/rl/m/' + m.id + '/cam', { body: { on: !!want } }).catch(() => {});
    paint();
  };
  function sig(data) { const m = R.match; if (m) api('/v42/rl/m/' + m.id + '/sig', { body: { sig: data } }).catch(() => {}); }
  function teardown() {
    clearTimeout(R.connT); if (R.pc) { try { R.pc.close(); } catch (e) {} } R.pc = null; R.remote = null; R.connected = false; R.t0 = 0; R.theirCam = false; R.match = null; R.q = []; stopCam();
  }
  async function onMatch(m) {
    if (!R.open || !m) return; if (R.match && R.match.id === m.id) return; if (R.seen[m.id]) return; R.seen[m.id] = 1;
    teardown(); R.match = m; R.st = 'matched'; R.waitNote = ''; R.theirCam = !!m.their_cam; R.camOn = false;
    try { navigator.vibrate && navigator.vibrate(60); } catch (e) {}
    paint();
    try { await needMic(); } catch (e) { if (typeof mediaErr === 'function') mediaErr(e, 'mic'); return R.end(); }
    if (R.match !== m) return;
    const pc = new RTCPeerConnection(ICE_CFG); R.pc = pc;
    R.mic.getAudioTracks().forEach(t => pc.addTrack(t, R.mic));
    if (R.mode === 'video' && m.initiator) pc.addTransceiver('video', { direction: 'sendrecv' });
    pc.onicecandidate = e => { if (e.candidate) sig({ type: 'ice', c: e.candidate.toJSON() }); };
    pc.ontrack = e => { if (R.pc !== pc) return; if (!R.remote) R.remote = new MediaStream(); if (!R.remote.getTracks().includes(e.track)) R.remote.addTrack(e.track); attach(); };
    pc.onconnectionstatechange = () => { if (R.pc !== pc) return; const s = pc.connectionState;
      if (s === 'connected' && !R.connected) { R.connected = true; R.t0 = Date.now(); clearTimeout(R.connT); paint(); }
      if (s === 'failed') { tst('Could not connect (network). Finding someone else…', 3000); R.next(); } };
    R.connT = setTimeout(() => { if (R.pc === pc && !R.connected) { tst('Could not connect (network). Finding someone else…', 3000); R.next(); } }, 25000);
    // friends match in video mode: camera on at the start; server members: OFF until "Show camera"
    if (R.mode === 'video' && !m.strict) R.setCam(true);
    if (m.initiator) { try { const o = await pc.createOffer(); await pc.setLocalDescription(o); sig({ type: 'offer', sdp: pc.localDescription.sdp }); } catch (e) {} }
    const q = R.q.filter(x => x.id === m.id); R.q = []; for (const x of q) await onSig(x.sig);
  }
  async function onSig(s) {
    const pc = R.pc; if (!pc) return;
    try {
      if (s.type === 'offer') {
        await pc.setRemoteDescription({ type: 'offer', sdp: s.sdp });
        if (R.mode === 'video') { const tr = vSender(); if (tr) { try { tr.direction = 'sendrecv'; } catch (e) {} if (R.cam) await tr.sender.replaceTrack(R.cam).catch(() => {}); } }
        const a = await pc.createAnswer(); await pc.setLocalDescription(a); sig({ type: 'answer', sdp: pc.localDescription.sdp }); flush(pc);
      } else if (s.type === 'answer') { await pc.setRemoteDescription({ type: 'answer', sdp: s.sdp }); flush(pc); }
      else if (s.type === 'ice') { if (pc.remoteDescription) await pc.addIceCandidate(s.c); else (pc._q = pc._q || []).push(s); }
    } catch (e) { console.warn('rl42 sig', e); }
  }
  function flush(pc) { const q = pc._q || []; pc._q = []; q.forEach(onSig); }

  /* ---------- flow ---------- */
  function apply(d) {
    if (!R.open) return;
    if (d && d.state === 'matched' && d.match) return onMatch(d.match);
    if (d && d.state === 'off') { if (R.st !== 'done') R.close(); if (d.locked) R.relock(); return; }
    if (d && d.state === 'waiting' && R.match) { teardown(); R.st = 'waiting'; R.hint = 0; R.t0 = Date.now(); R.waitNote = 'They left. Finding someone new…'; paint(); }
  }
  R.relock = function () { R.info = null; try { const mm = document.getElementById('main') || document.querySelector('#nx42tab') && document.querySelector('#nx42tab').closest('.tab').parentNode; if (S.tab === 'roulette' && mm) R.render(mm); } catch (e) {} };
  async function poll() { if (!R.open || R.st === 'done' || R.busy) return; try { apply(await api('/v42/rl/poll', { body: {} })); } catch (e) {} if (R.open && R.st === 'waiting' && !R.match && !R.hint && Date.now() - (R.t0 || Date.now()) > 8000) { R.hint = 1; paint(); } /* v49.1: after 8 s alone, say so */ }
  R.start = async function () {
    if (R.info && (R.info.locked || R.info.need_age)) return tst('🔒 Roulette is for 16+');
    if (typeof CALL !== 'undefined' && CALL.id) return tst('Hang up your call first 📞');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.RTCPeerConnection) return tst('Voice/video is not supported on this device');
    try { await needMic(); } catch (e) { if (typeof mediaErr === 'function') mediaErr(e, 'mic'); else tst('Microphone not allowed'); return; }
    R.open = true; R.st = 'waiting'; R.match = null; R.waitNote = ''; R.hint = 0; R.t0 = Date.now(); secure(true); apkIn(true); paint();
    R.busy = true; try { const d = await api('/v42/rl/start', { body: { pool: R.pool, mode: R.mode } }); R.busy = false; apply(d); }
    catch (e) { R.busy = false; tst(e.message); R.close(); R.relock(); return; }
    clearInterval(R.pt); R.pt = setInterval(poll, 3000);
  };
  R.next = async function () {
    const m = R.match; if (!m) return; teardown(); R.st = 'waiting'; R.waitNote = ''; R.hint = 0; R.t0 = Date.now(); paint();
    R.busy = true; try { const d = await api('/v42/rl/m/' + m.id + '/next', { body: {} }); R.busy = false; apply(d); } catch (e) { R.busy = false; tst(e.message); }
  };
  R.end = async function () { const was = R.open; R.close(); if (was) api('/v42/rl/leave', { body: {} }).catch(() => {}); };
  R.close = function () {
    clearInterval(R.pt); teardown(); R.open = false; R.st = 'idle'; secure(false); apkIn(false);
    if (R.mic) { R.mic.getTracks().forEach(t => t.stop()); R.mic = null; }
    const el = document.getElementById('nx42scr'); if (el) el.remove();
  };
  function done(icon, title, text) { clearInterval(R.pt); teardown(); R.st = 'done'; R.doneIcon = icon; R.doneTitle = title; R.doneText = text; if (R.mic) { R.mic.getTracks().forEach(t => t.stop()); R.mic = null; } paint(); }
  R.report = async function () {
    const m = R.match; if (!m) return; const who = '@' + ((m.other && m.other.username) || 'them');
    // instantly: cut their audio/video and end the match on the server (report logged, never matched again)
    teardown(); let rid = null;
    done('🛡️', 'Reported', 'You will never be matched with ' + who + ' again. The Elders will check it. If you feel unsafe, tell a trusted adult.');
    try { const r = await api('/v42/rl/m/' + m.id + '/report', { body: { reason: 'Tapped Report in Roulette' } }); rid = r.report_id; } catch (e) { tst(e.message); }
    if (typeof sheet !== 'function') return;
    const v = sheet(`<h2>🚩 What happened?</h2><p class="sub">Optional. It helps the Elders. ${h(who)} is already gone and can't match you again.</p><div class="nx42-why">
      ${['😠 Rude or bullying', '🔐 Asked for my address, school, number or photos', '😬 Creepy or inappropriate', '📷 Showed something bad on camera', '🤷 Something else'].map(t => `<button data-w="${h(t)}">${h(t)}</button>`).join('')}</div><button class="btn full sec" data-close style="margin-top:8px">Skip</button>`);
    v.querySelectorAll('[data-w]').forEach(b => b.onclick = async () => { v.close && v.close(); if (rid) { try { await api('/v42/rl/m/' + m.id + '/why', { body: { report_id: rid, reason: b.dataset.w } }); tst('Thanks 🛡️ Sent to the Elders'); } catch (e) {} } });
  };
  R.block = async function () {
    const m = R.match; if (!m) return; const who = '@' + ((m.other && m.other.username) || 'them');
    const yes = typeof NXUI !== 'undefined' && NXUI.confirm ? await NXUI.confirm('Block ' + who + '? They can\'t match, message or call you any more.') : confirm('Block ' + who + '?');
    if (!yes || R.match !== m) return;
    teardown(); done('⛔', 'Blocked', who + ' can\'t match, message or call you any more. If you feel unsafe, tell a trusted adult.');
    try { await api('/v42/rl/m/' + m.id + '/block', { body: {} }); } catch (e) { tst(e.message); }
  };

  /* ---------- events from the Nexus stream ---------- */
  if (typeof onEvent === 'function') {
    const o = onEvent;
    const nw = function (ev, d) {
      if (ev === 'rl42') { try {
        if (!R.open || !d) return;
        if (d.action === 'match') return onMatch(d.match);
        if (d.action === 'sig') { if (R.match && R.match.id === d.id && R.pc) onSig(d.sig); else R.q.push({ id: d.id, sig: d.sig }); return; }
        if (d.action === 'cam') { if (R.match && R.match.id === d.id) { R.theirCam = !!d.on; paint(); } return; }
        if (d.action === 'end') { if (R.match && R.match.id === d.id) { teardown(); R.st = 'waiting'; R.hint = 0; R.t0 = Date.now(); R.waitNote = d.why === 'skip' ? 'They tapped Next ⏭ Finding someone new…' : 'They left. Finding someone new…'; paint(); setTimeout(poll, 300); } return; }
      } catch (e) { console.warn('rl42', e); } return; }
      // a normal call ringing while you are in Roulette: you are busy (same as being in another call)
      if (ev === 'call' && d && d.action === 'ring' && R.open && R.st !== 'done' && !(typeof CALL !== 'undefined' && CALL.id)) { try { api('/call/' + d.call.id + '/decline', { body: {} }).catch(() => {}); } catch (e) {} return; }
      return o.apply(this, arguments);
    };
    try { onEvent = nw; } catch (e) {} window.onEvent = nw;
  }
  window.addEventListener('pagehide', () => { if (R.open) { try { navigator.sendBeacon && fetch('/api/v42/rl/leave', { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json', authorization: 'Bearer ' + (S.token || localStorage.getItem('nx_token') || '') }, body: '{}' }); } catch (e) {} } });
})();

/* v43 (NX43RL): Elders Panel → user → Roulette birthday (age only, never the date) + Clear, so a wrong birthday can be entered again */
(function () {
  if (window.NX43RL || typeof modUserSheet !== 'function') return; window.NX43RL = { v: 43 };
  const o = modUserSheet;
  modUserSheet = async function (uid) {
    const r = await o.apply(this, arguments);
    try {
      const d = await api('/mod/v43/dob', { body: { user_id: uid } }); const sh = [...document.querySelectorAll('.veil .sheet')].pop(); if (!sh || sh.querySelector('.nx43-card')) return r;
      const box = document.createElement('div'); box.className = 'pcard nx43-card'; box.style.margin = '10px 0';
      box.innerHTML = `<h4>🎲 Roulette birthday <small style="color:var(--dim)">(Elders only)</small></h4><div class="nxob-note">${d.set ? 'Saved. Age now: ' + Number(d.age) + (d.age >= 16 ? '' : ' (Roulette locked)') : 'Not added yet (Roulette locked).'}</div>${d.set ? '<button class="btn sm sec" data-nx43clr="1" style="margin-top:8px">Clear birthday (they enter it again)</button>' : ''}`;
      (sh.querySelector('.nxob-card') || sh.firstElementChild).after(box);
      const b = box.querySelector('[data-nx43clr]'); if (b) b.onclick = async () => { if (!(await NXUI.confirm('Clear this person’s Roulette birthday? They will have to enter it again.'))) return; try { await api('/mod/v43/dob', { body: { user_id: uid, clear: true } }); toast('Birthday cleared'); box.remove(); } catch (e) { toast(e.message); } };
    } catch (e) {}
    return r;
  };
})();

/* v44 (NX44RL): 🎲 Roulette moved out of the bottom bar into the Chat screen (Chat → Direct Messages list → "🎲 Roulette" row, above Nexus Help),
   opened like Friends (back arrow returns to Chat). Plus Elders Panel → staff member → Roulette group line (the Owner can reset an Elder's fixed group). */
(function () {
  if (window.NX44RL) return; window.NX44RL = { v: 44 };
  const ROW = `<button class="row helprow nx44-rlrow" data-nx44rl="1"><span class="grpav" style="width:44px;height:44px;font-size:22px">🎲</span><span class="t"><span class="n">Roulette</span><span class="s">Random voice or video match</span></span></button>`;
  NX44RL.open = function () { S.tab = 'roulette'; renderTab(); };
  function inject() {
    try {
      if (S.tab !== 'chat' || S.rail !== 'home') return; const p = document.getElementById('panel'); if (!p || p.querySelector('.nx44-rlrow')) return;
      const help = p.querySelector('.helprow[data-act=help]'); if (!help) return;
      help.insertAdjacentHTML('beforebegin', ROW); const b = p.querySelector('.nx44-rlrow'); if (b) b.onclick = NX44RL.open;
    } catch (e) {}
  }
  NX44RL.inject = inject;
  if (typeof renderPanel === 'function') { const _rp = renderPanel; renderPanel = function () { const r = _rp.apply(this, arguments); inject(); return r; }; }
  setInterval(inject, 1500);
  if (typeof modUserSheet === 'function') {
    const o = modUserSheet;
    modUserSheet = async function (uid) {
      const r = await o.apply(this, arguments);
      try {
        const d = await api('/mod/v44/rlgrp', { body: { user_id: uid } }); if (!d.staff) return r;
        const sh = [...document.querySelectorAll('.veil .sheet')].pop(); if (!sh || sh.querySelector('.nx44-card')) return r;
        const box = document.createElement('div'); box.className = 'pcard nx44-card'; box.style.margin = '10px 0';
        const gn = d.grp === 'adult' ? '18+' : d.grp === 'minor' ? 'under 18' : 'not fixed yet';
        box.innerHTML = `<h4>🎲 Roulette (staff)</h4><div class="nxob-note">Staff can use Roulette without the 16+ lock or a birthday. They still meet only their own age group. Fixed group: <b>${gn}</b>.</div>${d.can_reset ? '<button class="btn sm sec" data-nx44rst="1" style="margin-top:8px">Reset Roulette group (Owner only)</button>' : ''}`;
        const anchor = sh.querySelector('.nx43-card') || sh.querySelector('.nxob-card') || sh.firstElementChild; anchor.after(box);
        const old = sh.querySelector('.nx43-card .nxob-note'); if (old) old.textContent = old.textContent.replace(/ ?\(Roulette locked\)/, ''); // staff aren't locked by the birthday
        const b = box.querySelector('[data-nx44rst]'); if (b) b.onclick = async () => { if (!(await NXUI.confirm('Reset this Roulette group? It will be fixed again from the profile age the next time Roulette is opened.'))) return; try { await api('/mod/v44/rlgrp', { body: { user_id: uid, reset: true } }); toast('Roulette group reset'); box.remove(); } catch (e) { toast(e.message); } };
      } catch (e) {}
      return r;
    };
  }
})();
