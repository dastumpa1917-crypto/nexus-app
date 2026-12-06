// nx20.js — Part 7: screen share in 1:1 calls (desktop browsers only). Namespace: nxss*
(function () {
  const nxssUA = navigator.userAgent || '';
  const nxssOK = !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) && !/Android|iPhone|iPad|iPod|Mobile/i.test(nxssUA) && !window.NexusAndroid;
  window.nxssSupported = nxssOK;
  const SS = window.NXSS = { track: null, sender: null, oldTrack: null, added: false, remoteOn: false };
  const icon = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4M9 10l3-3 3 3M12 7v6"/></svg>';
  function videoSender(pc) { return pc.getSenders().find(s => s.track && s.track.kind === 'video') || null; }
  function emptyVideoSender(pc) { const t = pc.getTransceivers().find(x => x.sender && !x.sender.track && x.receiver && x.receiver.track && x.receiver.track.kind === 'video' && x.currentDirection !== 'stopped'); return t ? t.sender : null; }
  async function nxssStart() {
    if (!nxssOK) return toast('Screen share works on a computer browser (Chrome/Edge). Phones don\u2019t allow it yet.', 3500);
    if (!CALL.pc || CALL.state !== 'active') return toast('Wait until the call connects');
    if (SS.track) return nxssStop();
    let st;
    try { st = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: { ideal: 15, max: 30 } }, audio: false }); }
    catch (e) { if (e && e.name !== 'NotAllowedError') toast('Could not share screen'); return; }
    const tr = st.getVideoTracks()[0]; if (!tr) return;
    const pc = CALL.pc; if (!pc) { tr.stop(); return; }
    try { tr.contentHint = 'detail'; } catch {}
    SS.track = tr; SS.oldTrack = null; SS.added = false;
    const vs = videoSender(pc);
    if (vs) { SS.oldTrack = vs.track; SS.sender = vs; await vs.replaceTrack(tr); }
    else {
      const es = emptyVideoSender(pc);
      if (es) { SS.sender = es; await es.replaceTrack(tr); }
      else { SS.sender = pc.addTrack(tr, CALL.stream); SS.added = true; }
      CALL.video = true;
      { try { const o = await pc.createOffer(); await pc.setLocalDescription(o); sig({ type: 'offer', sdp: pc.localDescription.sdp }); } catch (e) { console.warn('nxss offer', e); } }
    }
    tr.onended = () => { if (SS.track === tr) nxssStop(); };
    sig({ type: 'nxss', on: true });
    toast('\ud83d\udcfa You are sharing your screen', 2000);
    callUI(CALL.state);
  }
  async function nxssStop() {
    const tr = SS.track; if (!tr) return;
    SS.track = null;
    try { if (SS.sender) await SS.sender.replaceTrack(SS.oldTrack || null); } catch {}
    try { tr.stop(); } catch {}
    const hadCam = !!SS.oldTrack; SS.sender = null; SS.oldTrack = null; SS.added = false;
    if (CALL.id) {
      const camLocal = CALL.stream && CALL.stream.getVideoTracks().length > 0;
      sig({ type: 'nxss', on: false, cam: !!(hadCam || camLocal) });
      if (!hadCam && !camLocal && !SS.remoteOn && !nxssRemoteCam()) CALL.video = false;
      callUI(CALL.state);
    }
  }
  function nxssRemoteCam() { try { return !!(CALL.remoteCam); } catch { return false; } }
  window.nxssStart = nxssStart; window.nxssStop = nxssStop;
  // wrap callUI: add the Share screen button during an active call (desktop only)
  const nxssOrigUI = window.callUI;
  window.callUI = callUI = function (state) {
    nxssOrigUI(state);
    const el = document.getElementById('callscr'); if (!el) return;
    el.classList.toggle('nxss-remote', !!SS.remoteOn);
    if (state !== 'active' || !nxssOK) return;
    if (SS.track) { const l = el.querySelector('#lvid'); if (l) { l.classList.remove('hidden'); l.srcObject = new MediaStream([SS.track]); l.style.objectFit = 'contain'; } for (const id of ['cvidon','ccam','cflip']) { const b = el.querySelector('#'+id); if (b) b.closest('.cbw').style.display='none'; } }
    const bar = el.querySelector('.cbar'); const end = el.querySelector('#cend');
    if (!bar || !end || el.querySelector('#nxssbtn')) return;
    const w = document.createElement('div'); w.className = 'cbw';
    w.innerHTML = `<button class="cb ${SS.track ? 'on' : ''}" id="nxssbtn" aria-label="Share screen">${icon}</button><small>${SS.track ? 'Stop share' : 'Share screen'}</small>`;
    bar.insertBefore(w, end.closest('.cbw'));
    w.querySelector('button').onclick = nxssStart;
  };
  // wrap onSignal: the other side's share on/off
  const nxssOrigSig = window.onSignal;
  window.onSignal = onSignal = async function (s) {
    if (s && s.type === 'nxss') {
      SS.remoteOn = !!s.on;
      if (s.on) { CALL.video = true; toast('\ud83d\udcfa ' + ((CALL.peer && (CALL.peer.display_name || CALL.peer.username)) || 'Your friend') + ' is sharing their screen', 2500); }
      else { const camLocal = CALL.stream && CALL.stream.getVideoTracks().length > 0; const remoteCam = s.cam === undefined ? (CALL.remote && CALL.remote.getVideoTracks().some(t => t.readyState === 'live' && !t.muted)) : !!s.cam; if (!camLocal && !SS.track && !remoteCam) CALL.video = false; }
      if (CALL.state === 'active') callUI('active');
      return;
    }
    return nxssOrigSig(s);
  };
  // wrap endCallLocal: always stop the screen track
  const nxssOrigEnd = window.endCallLocal;
  if (typeof nxssOrigEnd === 'function') window.endCallLocal = endCallLocal = function () { try { SS.track && SS.track.stop(); } catch {} SS.track = null; SS.sender = null; SS.oldTrack = null; SS.remoteOn = false; return nxssOrigEnd.apply(this, arguments); };
  const st = document.createElement('style');
  st.textContent = '#callscr.nxss-remote .rvid{object-fit:contain;background:#000}';
  document.head.appendChild(st);
})();
