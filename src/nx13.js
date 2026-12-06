/* Nexus v3.0 — onboarding questions (gender / age / relationship / interests) + swipe-card Discovery. Globals: nxob* only. */
const NXOB = { checked: false, me: null, open: false,
  G: { male: '♂️ Male', female: '♀️ Female', other: '⚧️ Other' },
  A: { u15: 'Under 15', '15': '15', '16_17': '16–17', '18p': '18+' },
  AO: ['u15', '15', '16_17', '18p'],
  R: { single: '💚 Single', relationship: '💞 In a relationship', private: '🤐 Prefer not to say' },
  I: { anime: '🍥 Anime', cricket: '🏏 Cricket', football: '⚽ Football', hockey: '🏑 Hockey', swimming: '🏊 Swimming', sports: '🏅 Sports (other)', movies: '🎬 Movies', webseries: '📺 Web series', vlogging: '🎥 Vlogging', food: '🍕 Food', ai: '🤖 AI', gaming: '🎮 Gaming', music: '🎧 Music', art: '🎨 Art', studytech: '📚 Study/Tech' } };
(function () {
  const st = document.createElement('style');
  st.textContent = `
.nxob{position:fixed;inset:0;z-index:9000;background:radial-gradient(120% 80% at 50% 0%,#2a1650 0%,#0B0B10 60%);overflow-y:auto;padding:max(18px,env(safe-area-inset-top)) 18px calc(110px + env(safe-area-inset-bottom));color:var(--text)}
.nxob h1{font-family:'Space Grotesk',sans-serif;font-size:28px;margin:10px 0 4px;background:linear-gradient(90deg,#c4b5fd,#f9a8d4);-webkit-background-clip:text;background-clip:text;color:transparent}
.nxob .sub{color:var(--muted);margin:0 0 14px;font-size:14px}
.nxob h3{font-size:15px;margin:18px 0 8px;display:flex;gap:6px;align-items:center}
.nxob h3 small{color:var(--dim);font-weight:500;font-size:12px}
.nxob .req{color:#f472b6;font-size:12px;font-weight:700}
.nxob-chips{display:flex;flex-wrap:wrap;gap:8px}
.nxob-chips button{padding:10px 14px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:var(--text);font-weight:600;font-size:14px;transition:transform .12s}
.nxob-chips button:active{transform:scale(.95)}
.nxob-chips button.on{background:linear-gradient(135deg,var(--accent),var(--accent2));border-color:transparent;box-shadow:0 6px 18px rgba(139,92,246,.35)}
.nxob-foot{position:fixed;left:0;right:0;bottom:0;padding:12px 18px calc(14px + env(safe-area-inset-bottom));background:linear-gradient(transparent,#0B0B10 35%)}
.nxob-foot .btn{width:100%;padding:15px;border-radius:16px;font-size:16px;background:linear-gradient(135deg,var(--accent),var(--accent2))}
.nxob-foot .btn[disabled]{opacity:.45}
.nxob-err{color:#fb7185;font-size:13px;min-height:18px;margin-top:8px}
.nxob-x{position:absolute;right:14px;top:max(14px,env(safe-area-inset-top));width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.08);font-size:18px;color:var(--text)}
.nxob-lock{font-size:12px;color:var(--dim);margin-top:6px}
.nxob-card h4{display:flex;justify-content:space-between;align-items:center}
.nxob-card h4 button{font-size:12px;color:#c4b5fd;font-weight:700}
.nxob-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.nxob-tags span{padding:5px 10px;border-radius:999px;background:rgba(255,255,255,.07);font-size:12.5px;font-weight:600}
.nxob-tags span.sh{background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff}
.nxob-tags span.pv{background:rgba(34,211,238,.12);color:#67e8f9}
.nxob-note{font-size:11.5px;color:var(--dim);margin-top:8px}
.nxob-deckwrap{padding:4px 16px 24px}
.nxob-deck{position:relative;height:min(62vh,520px);margin:6px auto 0;max-width:420px}
.nxob-c{position:absolute;inset:0;border-radius:26px;overflow:hidden;background:#15131f;box-shadow:0 18px 50px rgba(0,0,0,.5);touch-action:pan-y;user-select:none;-webkit-user-select:none;will-change:transform;cursor:grab}
.nxob-c.back{transform:scale(.94) translateY(14px);opacity:.7;pointer-events:none}
.nxob-c .cov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.nxob-c .cov img{width:100%;height:100%;object-fit:cover}
.nxob-c .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 30%,rgba(8,6,16,.94) 78%)}
.nxob-c .info{position:absolute;left:0;right:0;bottom:0;padding:16px 16px 14px}
.nxob-c .nm{font-size:24px;font-weight:800;font-family:'Space Grotesk',sans-serif;display:flex;align-items:center;gap:6px}
.nxob-c .meta{font-size:13px;color:#d4d4e0;margin:2px 0 6px}
.nxob-c .bio{font-size:13.5px;color:#cfcfe0;margin:8px 0 0;max-height:3.9em;overflow:hidden}
.nxob-c .shared{font-size:12px;font-weight:700;color:#fbbf24;margin-top:8px}
.nxob-c .stamp{position:absolute;top:26px;padding:6px 14px;border:3px solid;border-radius:12px;font-weight:900;font-size:22px;letter-spacing:1px;opacity:0;transform:rotate(-14deg)}
.nxob-c .stamp.l{right:20px;color:#fb7185;border-color:#fb7185;transform:rotate(14deg)}
.nxob-c .stamp.r{left:20px;color:#4ade80;border-color:#4ade80}
.nxob-c .more{position:absolute;top:12px;right:12px;width:36px;height:36px;border-radius:50%;background:rgba(0,0,0,.4);color:#fff;font-size:18px;z-index:2}
.nxob-c .new{font-size:10px;padding:2px 7px;border-radius:999px;background:#22c55e;color:#04210f;font-weight:800}
.nxob-btns{display:flex;justify-content:center;align-items:center;gap:22px;margin:16px 0 4px}
.nxob-btns button{width:62px;height:62px;border-radius:50%;font-size:26px;background:#181624;box-shadow:0 8px 24px rgba(0,0,0,.45);color:#fff;border:1px solid rgba(255,255,255,.08)}
.nxob-btns .add{width:auto;padding:0 22px;border-radius:999px;font-size:16px;font-weight:800;background:linear-gradient(135deg,var(--accent),var(--accent2))}
.nxob-btns .skip{color:#fb7185}
.nxob-empty{text-align:center;padding:40px 18px;color:var(--muted)}
.nxob-empty .big{font-size:46px}
.nxob-vis{margin:8px 16px 4px;display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:18px;background:linear-gradient(135deg,rgba(139,92,246,.18),rgba(236,72,153,.12));border:1px solid rgba(255,255,255,.08)}
`;
  document.head.appendChild(st);
})();
function nxobAgeTxt(a) { return NXOB.A[a] || ''; }
function nxobTags(ints, shared) { const s = new Set(shared || []); return (ints || []).map(k => `<span class="${s.has(k) ? 'sh' : ''}">${esc(NXOB.I[k] || k)}</span>`).join(''); }
async function nxobLoad() { const d = await api('/ob/me'); NXOB.me = d.ob; return d.ob; }
function nxobForm(opts = {}) {
  if (NXOB.open) return; NXOB.open = true;
  const cur = opts.cur && opts.cur.answered ? opts.cur : {};
  const sel = { gender: cur.gender || '', age: cur.age || '', rel: cur.rel || '', interests: new Set(cur.interests || []) };
  const v = document.createElement('div'); v.className = 'nxob'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', 'Welcome questions');
  const chips = (key, map) => `<div class="nxob-chips" data-k="${key}">${(key === 'age' ? NXOB.AO.map(k => [k, map[k]]) : Object.entries(map)).map(([k, l]) => `<button type="button" data-v="${k}">${esc(l)}</button>`).join('')}</div>`;
  v.innerHTML = `${opts.edit ? '<button class="nxob-x" data-x aria-label="Close">✕</button>' : ''}
    <h1>${opts.edit ? 'About me ✨' : 'Welcome to Nexus ✨'}</h1>
    <p class="sub">${opts.edit ? 'Change your answers any time.' : 'Quick questions so we can find your people. Takes 20 seconds.'}</p>
    <h3>You are <span class="req">required</span></h3>${chips('gender', NXOB.G)}
    <h3>Your age <span class="req">required</span></h3>${chips('age', NXOB.A)}
    ${cur.age ? '<div class="nxob-lock">🔒 Changing between under 18 and 18+ needs an Elder (Nexus Help).</div>' : ''}
    <h3>Relationship status <small>optional</small></h3>${chips('rel', NXOB.R)}
    <h3>Your interests <span class="req">pick at least 1</span></h3>${chips('interests', NXOB.I)}
    <p class="nxob-note">🛡️ Gender, age and relationship status show only to your friends. Interests show on your profile. Under-18 and 18+ accounts never see each other in Discovery.</p>
    <div class="nxob-err" id="nxoberr"></div>
    <div class="nxob-foot"><button class="btn" id="nxobgo" disabled>${opts.edit ? 'Save' : "Let's go 🚀"}</button></div>`;
  (app || document.body).appendChild(v);
  const paint = () => {
    v.querySelectorAll('.nxob-chips').forEach(g => { const k = g.dataset.k; g.querySelectorAll('button').forEach(b => b.classList.toggle('on', k === 'interests' ? sel.interests.has(b.dataset.v) : sel[k] === b.dataset.v)); });
    const ok = sel.gender && sel.age && sel.interests.size >= 1; const go = v.querySelector('#nxobgo'); go.disabled = !ok;
  };
  v.querySelectorAll('.nxob-chips').forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const k = g.dataset.k, val = b.dataset.v;
    if (k === 'interests') { sel.interests.has(val) ? sel.interests.delete(val) : sel.interests.add(val); }
    else if (k === 'rel') sel.rel = sel.rel === val ? '' : val; else sel[k] = val;
    paint();
  }));
  const close = () => { v.remove(); NXOB.open = false; };
  const x = v.querySelector('[data-x]'); if (x) x.onclick = close;
  v.querySelector('#nxobgo').onclick = async () => {
    const err = v.querySelector('#nxoberr'); err.textContent = '';
    if (!sel.gender || !sel.age) { err.textContent = 'Please answer gender and age'; return; }
    if (!sel.interests.size) { err.textContent = 'Pick at least 1 interest'; return; }
    const go = v.querySelector('#nxobgo'); go.disabled = true;
    try { const r = await api('/ob/me', { body: { gender: sel.gender, age: sel.age, rel: sel.rel, interests: [...sel.interests] } }); NXOB.me = r.ob; close(); toast(opts.edit ? 'Saved ✅' : "You're all set 🎉"); opts.done && opts.done(r.ob); if (typeof S !== 'undefined' && (S.tab === 'discover' || S.tab === 'profile')) renderTab(); }
    catch (e2) { err.textContent = e2.message; go.disabled = false; }
  };
  paint();
  return v;
}
async function nxobGate() {
  if (NXOB.checked || NXOB.open || typeof S === 'undefined' || !S.me) return;
  NXOB.checked = true;
  try { const ob = await nxobLoad(); if (!ob.answered) nxobForm({}); } catch (e) { NXOB.checked = false; }
}
/* run the gate whenever the logged-in shell is drawn (login, signup, app open) */
(function () {
  if (typeof renderShell !== 'function') return; const o = renderShell;
  renderShell = function () { const r = o.apply(this, arguments); setTimeout(nxobGate, 300); return r; };
  if (typeof logoutLocal === 'function') { const lo = logoutLocal; logoutLocal = function () { NXOB.checked = false; NXOB.me = null; document.querySelectorAll('.nxob').forEach(x => x.remove()); NXOB.open = false; return lo.apply(this, arguments); }; }
})();
function nxobEdit() { nxobLoad().then(cur => nxobForm({ edit: true, cur })).catch(e => toast(e.message)); }
/* Settings → About me & interests */
(function () {
  if (typeof settingsSheet !== 'function') return; const o = settingsSheet;
  settingsSheet = function () {
    const r = o.apply(this, arguments);
    try { const ed = [...document.querySelectorAll('.sheet [data-x=edit]')].pop(); if (ed && !ed.parentNode.querySelector('[data-nxob]')) { const b = document.createElement('button'); b.className = 'mitem'; b.dataset.nxob = 1; b.innerHTML = '<span style="font-size:18px">🎯</span><span class="grow">About me & interests<br><small style="color:var(--dim)">Gender, age, relationship, interests</small></span><span class="chev">›</span>'; b.onclick = () => { const s = b.closest('.veil'); if (s && s.close) s.close(); nxobEdit(); }; ed.after(b); } } catch (e) {}
    return r;
  };
})();
function nxobCardHtml(ob, mineView) {
  if (!ob || !ob.answered) return mineView ? `<div class="pcard nxob-card"><h4>About me <button data-nxobedit>Answer</button></h4><div class="nxob-note">You haven't answered the welcome questions yet.</div></div>` : '';
  const priv = [];
  if (ob.gender) priv.push(esc(NXOB.G[ob.gender] || ''));
  if (ob.age) priv.push('🎂 ' + esc(nxobAgeTxt(ob.age)));
  if (ob.rel) priv.push(esc(NXOB.R[ob.rel] || ''));
  const shared = mineView ? [] : ((NXOB.me && NXOB.me.interests) || []).filter(x => (ob.interests || []).includes(x));
  return `<div class="pcard nxob-card"><h4>${mineView ? 'About me' : (priv.length ? 'About' : 'Interests')}${mineView ? ' <button data-nxobedit>Edit</button>' : ''}</h4>
    ${priv.length ? `<div class="nxob-tags">${priv.map(x => `<span class="pv">${x}</span>`).join('')}</div>` : ''}
    ${ob.interests && ob.interests.length ? `<div class="nxob-tags">${nxobTags(ob.interests, shared)}</div>` : '<div class="nxob-note">No interests yet</div>'}
    ${mineView ? '<div class="nxob-note">🔒 Gender, age & relationship: only your friends see them.</div>' : (shared.length ? `<div class="nxob-note">✨ ${shared.length} shared interest${shared.length > 1 ? 's' : ''}</div>` : '')}</div>`;
}
/* own Profile tab: About me card */
(function () {
  if (typeof renderProfileTab !== 'function') return; const o = renderProfileTab;
  renderProfileTab = function (m) {
    const r = o.apply(this, arguments);
    const put = ob => { try { if (S.tab !== 'profile' || !m.isConnected) return; m.querySelector('.nxob-card')?.remove(); const anchor = m.querySelector('.pcard'); const h = nxobCardHtml(ob, true); if (!anchor || !h) return; anchor.insertAdjacentHTML('beforebegin', h); m.querySelectorAll('[data-nxobedit]').forEach(b => b.onclick = nxobEdit); } catch (e) {} };
    if (NXOB.me) put(NXOB.me); else nxobLoad().then(put).catch(() => {});
    return r;
  };
})();
/* someone else's profile: interests (+ gender/age only when the server allows) */
(function () {
  if (typeof profileSheet !== 'function') return; const o = profileSheet;
  profileSheet = async function (uid) {
    const r = await o.apply(this, arguments);
    if (typeof S !== 'undefined' && S.me && uid !== S.me.id) {
      try { const d = await api('/ob/user/' + uid); const pg = [...document.querySelectorAll('.upveil')].pop(); if (pg && !pg.querySelector('.nxob-card')) { const a = pg.querySelector('.ptabs2'); const h = nxobCardHtml(d.ob, false); if (a && h) a.insertAdjacentHTML('beforebegin', h); } } catch (e) {}
    }
    return r;
  };
})();
/* Elders Panel → user: their answers + set age */
(function () {
  if (typeof modUserSheet !== 'function') return; const o = modUserSheet;
  modUserSheet = async function (uid) {
    const r = await o.apply(this, arguments);
    try {
      const d = await api('/ob/user/' + uid); const sh = [...document.querySelectorAll('.veil .sheet')].pop(); if (!sh || sh.querySelector('.nxob-card')) return r;
      const ob = d.ob || {};
      const box = document.createElement('div'); box.className = 'pcard nxob-card'; box.style.margin = '10px 0';
      box.innerHTML = ob.answered ? `<h4>Welcome answers <small style="color:var(--dim)">(Elders only)</small></h4><div class="nxob-tags"><span class="pv">${esc(NXOB.G[ob.gender] || '')}</span><span class="pv">🎂 ${esc(nxobAgeTxt(ob.age))}</span>${ob.rel ? `<span class="pv">${esc(NXOB.R[ob.rel])}</span>` : ''}</div><div class="nxob-tags">${nxobTags(ob.interests)}</div>
        <div class="nxob-tags" style="margin-top:10px">Set age: ${NXOB.AO.map(k => [k, NXOB.A[k]]).map(([k, l]) => `<button class="btn sm sec" data-nxobage="${k}">${l}</button>`).join(' ')}</div>` : '<h4>Welcome answers</h4><div class="nxob-note">Not answered yet.</div>';
      const h2 = sh.querySelector('h2'); const host = h2 ? h2.closest('div[style]') || h2 : null; (host && host.parentNode === sh ? host : sh.firstElementChild).after(box);
      box.querySelectorAll('[data-nxobage]').forEach(b => b.onclick = async () => { if (!(await NXUI.confirm('Set age to ' + b.textContent + '?'))) return; try { await api('/mod/ob/age', { body: { user_id: uid, age: b.dataset.nxobage } }); toast('Age updated'); } catch (e) { toast(e.message); } });
    } catch (e) {}
    return r;
  };
})();
/* ---------- DISCOVERY: swipe deck ---------- */
async function renderDiscoverTab(m) {
  m.innerHTML = `<div class="tab"><div class="phead"><span class="grow brandtxt">Discovery</span><button class="onlc" id="onlc" aria-label="People online">🟢 …</button>
      <button class="iconbtn" id="dscan" aria-label="Scan QR">${IC.scan}</button><button class="iconbtn" id="dqr" aria-label="My QR">${IC.qr}</button><button class="iconbtn" id="drf" aria-label="Refresh">${IC.refresh}</button></div>
    <div class="scroll" id="disc">${SKEL}</div></div>`;
  $('#dscan').onclick = scanSheet; $('#onlc').onclick = () => renderDiscoverTab(m); $('#dqr').onclick = myQRSheet; $('#drf').onclick = () => renderDiscoverTab(m);
  api('/online').then(o => { const e = $('#onlc'); if (e) e.textContent = '🟢 ' + o.online + ' online'; }).catch(() => {});
  let d; try { d = await api('/ob/deck'); } catch (x) {
    const el0 = $('#disc'); if (!el0) return;
    el0.innerHTML = `<div class="nxob-empty"><div class="big">✨</div>${esc(x.message)}<br><br><button class="btn" id="nxobans">Answer now</button></div>`;
    const b = $('#nxobans'); if (b) b.onclick = () => nxobLoad().then(cur => nxobForm({ cur, done: () => renderDiscoverTab(m) })).catch(e => toast(e.message)); return;
  }
  const el = $('#disc'); if (!el || S.tab !== 'discover') return;
  const on = S.discoverFlag === 1; let people = d.people.slice(); const myInts = new Set(d.me.interests || []);
  el.innerHTML = `${on ? '' : `<div class="nxob-vis"><span style="font-size:24px">🧭</span><span style="flex:1"><b>Show me in Discovery</b><br><small style="color:var(--dim)">You're hidden. Turn on so people your age can find you.</small></span><label class="switch"><input type="checkbox" id="dself" aria-label="Show me in Discovery"><i></i></label></div>`}
    <div class="nxob-deckwrap"><div class="nxob-deck" id="nxobdeck"></div>
    <div class="nxob-btns" id="nxobbtns"><button class="skip" data-nxs aria-label="Skip">✕</button><button class="add" data-nxa aria-label="Add friend">➕ Add friend</button></div>
    <p class="note" style="margin:10px 4px 0;text-align:center">👈 skip · add 👉 · tap card for profile<br>🛡️ Only people who chose to be visible, in your age group (${d.me.group === 'adult' ? '18+' : 'under 18'}). They must accept before you can chat.</p></div>`;
  const ds = $('#dself'); if (ds) ds.onchange = async e => { try { await api('/me', { body: { discoverable: e.target.checked } }); S.discoverFlag = e.target.checked ? 1 : 0; toast('You are visible in Discovery 🧭'); renderDiscoverTab(m); } catch (x) { toast(x.message); } };
  const deck = $('#nxobdeck'), btns = $('#nxobbtns');
  const cardHtml = (u, back) => {
    const cover = u.avatar && u.avatar.startsWith('/api/file/') ? `<img src="${esc(u.avatar)}" alt="" draggable="false">` : `<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, ${esc(u.banner || '#5865F2')}, #16152b 72%)"></div><span style="position:relative;margin-top:-90px">${avatar({ ...u, status: 'offline' }, 150, false)}</span>`;
    const meta = [NXOB.G[u.gender], u.age ? '🎂 ' + nxobAgeTxt(u.age) : ''].filter(Boolean).map(esc).join(' · ');
    return `<div class="nxob-c ${back ? 'back' : ''}" data-id="${u.id}"><div class="cov">${cover}</div><div class="shade"></div>
      <span class="stamp r">ADD</span><span class="stamp l">SKIP</span>${back ? '' : `<button class="more" data-nxm aria-label="More">⋯</button>`}
      <div class="info"><div class="nm">${esc(u.display_name)}${rb(u)}${u.is_new ? ' <span class="new">NEW</span>' : ''}</div>
      <div class="meta">${meta}${u.wants_you ? ' · <b style="color:#4ade80">wants to be friends</b>' : ''}</div>
      <div class="nxob-tags">${nxobTags(u.interests, u.shared)}</div>
      ${u.shared.length ? `<div class="shared">✨ ${u.shared.length} shared interest${u.shared.length > 1 ? 's' : ''}</div>` : ''}
      ${u.bio ? `<p class="bio">${esc(u.bio)}</p>` : ''}</div></div>`;
  };
  const draw = () => {
    if (!people.length) {
      deck.innerHTML = `<div class="nxob-empty"><div class="big">🧭</div><b>No more people right now</b><br>When more people your age turn on "Show me in Discovery", they show up here.<br><br><button class="btn sec" id="nxobrst">See skipped people again</button></div>`;
      btns.style.display = 'none';
      const rb2 = $('#nxobrst'); if (rb2) rb2.onclick = async () => { try { await api('/ob/skip/reset', { body: {} }); renderDiscoverTab(m); } catch (e) { toast(e.message); } };
      return;
    }
    btns.style.display = '';
    deck.innerHTML = (people[1] ? cardHtml(people[1], true) : '') + cardHtml(people[0], false);
    const add = btns.querySelector('[data-nxa]'); add.textContent = people[0].wants_you ? '✓ Accept' : '➕ Add friend';
    bind(deck.querySelector('.nxob-c:not(.back)'));
  };
  let busy = false;
  const fly = (c, dir) => new Promise(res => { c.style.transition = 'transform .32s ease, opacity .32s'; c.style.transform = `translateX(${dir * 520}px) rotate(${dir * 24}deg)`; c.style.opacity = '0'; setTimeout(res, 300); });
  const decide = async (dir) => {
    if (busy || !people.length) return; busy = true;
    const u = people[0]; const c = deck.querySelector('.nxob-c:not(.back)');
    if (c) { c.querySelector(dir > 0 ? '.stamp.r' : '.stamp.l').style.opacity = 1; await fly(c, dir); }
    people.shift(); draw(); busy = false;
    try {
      if (dir > 0) { const r = await api('/friends/request', { body: { user_id: u.id } }); toast(r.msg); sync && sync(true); }
      else await api('/ob/skip', { body: { user_id: u.id } });
    } catch (x) { toast(x.message); }
  };
  btns.querySelector('[data-nxs]').onclick = () => decide(-1);
  btns.querySelector('[data-nxa]').onclick = () => decide(1);
  function bind(c) {
    if (!c) return;
    let sx = 0, sy = 0, dx = 0, dragging = false, moved = false, pid = null;
    const sl = c.querySelector('.stamp.l'), sr = c.querySelector('.stamp.r');
    c.addEventListener('pointerdown', e => { if (e.target.closest('[data-nxm]')) return; dragging = true; moved = false; sx = e.clientX; sy = e.clientY; dx = 0; pid = e.pointerId; c.style.transition = 'none'; try { c.setPointerCapture(pid); } catch (x) {} });
    c.addEventListener('pointermove', e => { if (!dragging) return; dx = e.clientX - sx; const dy = e.clientY - sy; if (Math.abs(dx) > 6) moved = true; c.style.transform = `translate(${dx}px, ${dy * .15}px) rotate(${dx / 18}deg)`; sr.style.opacity = Math.max(0, Math.min(1, dx / 90)); sl.style.opacity = Math.max(0, Math.min(1, -dx / 90)); });
    const end = () => { if (!dragging) return; dragging = false;
      if (dx > 100) return decide(1); if (dx < -100) return decide(-1);
      c.style.transition = 'transform .25s'; c.style.transform = ''; sr.style.opacity = 0; sl.style.opacity = 0;
      if (!moved) profileSheet(+c.dataset.id); };
    c.addEventListener('pointerup', end); c.addEventListener('pointercancel', () => { dragging = false; c.style.transform = ''; });
    const mb = c.querySelector('[data-nxm]'); if (mb) mb.onclick = e => { e.stopPropagation();
      const u = people[0];
      const v = sheet(`<h2>${esc(u.display_name)}</h2><div class="mgroup"><button class="mitem" data-x="prof">${IC.user}<span class="grow">Open profile</span></button><button class="mitem danger" data-x="rep">${IC.flag}<span class="grow">Report</span></button><button class="mitem danger" data-x="blk">${IC.block}<span class="grow">Block</span></button></div>`);
      v.querySelector('[data-x=prof]').onclick = () => { v.close(); profileSheet(u.id); };
      v.querySelector('[data-x=rep]').onclick = () => { v.close(); reportContent({ user_id: u.id }); };
      v.querySelector('[data-x=blk]').onclick = async () => { v.close(); if (!(await NXUI.confirm('Block ' + u.display_name + '?'))) return; try { await api('/block', { body: { user_id: u.id } }); toast('Blocked'); people.shift(); draw(); } catch (x) { toast(x.message); } };
    };
  }
  draw();
}
