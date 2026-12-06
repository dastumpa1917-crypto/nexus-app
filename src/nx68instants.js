/* Nexus v68 — Instants (namespace NX68, CSS nx68-*). Built on the v67 Snap-shots data (same snaps table, same one-view rule).
   Corner button (the inbox stack) opens the Instants camera: photo only, no gallery, no filters, no editing except one line of text.
   After the shot: pick friends (default all friends), Send. The server runs the kid-safety check before anyone can see it.
   Received instants: the friends' row on Home (and the inbox) opens the full-screen viewer; Report is on every instant.
   Settings > Hide Instants: hides the corner button and the friends' instants row on this phone.
   Friends only. Photos are never downloadable (blob image, no drag, no context menu). Age rules are untouched (server). */
(function () {
  if (window.NX68) return; const N = window.NX68 = {};
  const css = `
.nx68-rep{border:0;border-radius:999px;padding:7px 12px;font-weight:800;font-size:13px;color:#fff;background:#ffffff1f;white-space:nowrap}
.nx68-pv{position:relative;border-radius:26px;overflow:hidden;background:#000;max-height:360px}
.nx68-pv img{width:100%;max-height:360px;object-fit:cover;display:block;pointer-events:none;-webkit-user-drag:none}
.nx68-rc{display:flex;gap:8px;overflow-x:auto;padding:10px 0 2px;scrollbar-width:none}
.nx68-rc::-webkit-scrollbar{display:none}
.nx68-chip{flex:none;border:1px solid #ffffff2a;border-radius:999px;padding:8px 14px;font-weight:700;font-size:13px;color:inherit;background:transparent}
.nx68-chip.on{background:linear-gradient(135deg,#8B5CF6,#EC4899);border-color:transparent;color:#fff}
#nxsnapfab.nx68off{display:none!important}
`;
  const st = document.createElement('style'); st.id = 'nx68-css'; st.textContent = css; document.head.appendChild(st);

  // Hide Instants: a per-phone switch (kept on this device)
  N.hideKey = () => 'nx68_hide_' + (typeof S !== 'undefined' && S.me ? S.me.id : 'x');
  N.hidden = () => { try { return localStorage.getItem(N.hideKey()) === '1'; } catch (e) { return false; } };
  N.setHidden = function (v) {
    try { localStorage.setItem(N.hideKey(), v ? '1' : '0'); } catch (e) {}
    N.fab();
    if (window.NX67) { if (v) NX67.paint(); else { try { renderPanel(); } catch (e) {} } }
  };

  // the friends you can send to (the server filters again: friends only, same age group)
  N.friends = async function () {
    const f = await getFriends();
    return (f && f.friends || []).map(u => ({ id: u.id, name: u.display_name || u.username || 'Friend' }));
  };

  // Instants camera: photo only. Then one line of text, who gets it, Send.
  N.take = async function () {
    if (typeof S === 'undefined' || !S.me) return;
    const r = await nxcCamera({ photo: true, video: false, instant: 'friends', snap: true, plain: true });
    if (!r || !r.file) return;
    const u = URL.createObjectURL(r.file);
    let friends = [];
    try { friends = await N.friends(); } catch (e) { friends = []; }
    const picked = new Set(); let all = true;
    const v = sheet(`<h2>📸 New instant</h2>
      <div class="nx68-pv"><img src="${u}" alt="" draggable="false"><button class="nx67-tt" id="nx68tt" type="button">Tap to add text</button><div class="nx67-cv" id="nx68cv"></div></div>
      <input class="in" id="nx68cap" maxlength="120" placeholder="One line of text (optional)" style="margin-top:10px">
      <div class="nx68-rc" id="nx68rc"><button class="nx68-chip on" data-all type="button">All friends</button>${friends.map(f => `<button class="nx68-chip" data-f="${f.id}" type="button">${esc(f.name)}</button>`).join('')}</div>
      <p class="note">Friends only · they can see it once · it can't be saved · gone after 24 h if nobody opens it.</p>
      <div class="err" id="nx68err"></div><button class="btn full" id="nx68go">${friends.length ? 'Send to friends' : 'Send'}</button>`, () => URL.revokeObjectURL(u));
    const cap = v.querySelector('#nx68cap'), tt = v.querySelector('#nx68tt'), cv = v.querySelector('#nx68cv'), err = v.querySelector('#nx68err'), go = v.querySelector('#nx68go');
    tt.onclick = () => cap.focus();
    cap.oninput = () => { cv.textContent = cap.value; tt.style.display = cap.value ? 'none' : ''; };
    const paintChips = () => v.querySelectorAll('[data-f]').forEach(b => b.classList.toggle('on', picked.has(+b.dataset.f)));
    v.querySelector('[data-all]').onclick = () => { all = true; picked.clear(); v.querySelector('[data-all]').classList.add('on'); paintChips(); err.textContent = ''; };
    v.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
      const id = +b.dataset.f; if (picked.has(id)) picked.delete(id); else picked.add(id);
      all = picked.size === 0; v.querySelector('[data-all]').classList.toggle('on', all); paintChips(); err.textContent = '';
    });
    go.onclick = async () => {
      if (!all && !picked.size) { err.textContent = 'Pick at least one friend'; return; }
      go.disabled = true; go.textContent = 'Sending…'; err.textContent = '';
      try {
        const url = await uploadImage(r.file, 1440);
        const body = { image: url, caption: cap.value.trim(), instant: 1 };
        if (!all) body.to = [...picked];
        const d = await api('/snap', { body });
        v.close(); toast(`Instant sent to ${d.sent} friend${d.sent === 1 ? '' : 's'} 📸`);
        if (window.NX67) { NX67.mine.at = 0; NX67.loadMine(true).then(() => NX67.paint()).catch(() => {}); }
      } catch (x) { err.textContent = x.message; go.disabled = false; go.textContent = 'Try again'; }
    };
  };
  window.nxsTake = N.take;

  // the corner button: the Instants camera (hidden when Hide Instants is on)
  N.fab = function () {
    const b = document.getElementById('nxsnapfab'); if (!b) return;
    b.onclick = () => N.take();
    b.classList.toggle('nx68off', N.hidden());
    const n = window.NXS && NXS.inbox ? NXS.inbox.length : 0;
    b.title = n ? `${n} new instant${n === 1 ? '' : 's'}` : 'Send an instant';
    b.setAttribute('aria-label', 'Instants camera');
  };
  // the Report sheet must sit above the full-screen viewer (z-index 131), so it is lifted to 140 when it opens
  N.report = function (s) { reportContent({ snap_id: s.id, user_id: s.user.id }); const vs = document.querySelectorAll('.veil'); const v = vs[vs.length - 1]; if (v) v.style.zIndex = '140'; };

  // Settings: one switch after "Show me in Discovery"
  const oSet = window.settingsSheet;
  if (typeof oSet === 'function') window.settingsSheet = function () {
    const r = oSet.apply(this, arguments);
    try {
      const vs = document.querySelectorAll('.veil'); const v = vs[vs.length - 1]; if (!v) return r;
      const g = v.querySelector('.mgroup'); const after = v.querySelector('#sdisc') ? v.querySelector('#sdisc').closest('label') : null;
      if (g && !v.querySelector('#s68hide')) {
        const lab = document.createElement('label'); lab.className = 'mitem';
        lab.innerHTML = `<span style="font-size:18px">📸</span><span class="grow">Hide Instants<br><small style="color:var(--dim)">Hides the camera button and friends' instants on this phone</small></span><span class="switch"><input type="checkbox" id="s68hide" ${N.hidden() ? 'checked' : ''}><i></i></span>`;
        if (after && after.parentNode) after.insertAdjacentElement('afterend', lab); else g.insertAdjacentElement('afterbegin', lab);
        lab.querySelector('input').onchange = e => N.setHidden(e.target.checked);
      }
    } catch (e) { console.warn(e); }
    return r;
  };

  const oFab = window.nxcSnapFab;
  if (typeof oFab === 'function') window.nxcSnapFab = function (repaint) { const r = oFab.apply(this, arguments); try { N.fab(); } catch (e) {} return r; };
})();
