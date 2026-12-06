
'use strict';
/* ================= Nexus 2.7: Communities — Reddit-style (globals cm*) ================= */
(function () {
  const s = document.createElement('style');
  s.textContent = `
#communities{display:flex;flex-direction:column}
.cm-head{display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 8px}
.cm-head .ttl{flex:1;font:800 20px 'Space Grotesk',sans-serif;background:linear-gradient(135deg,#fff,#c9b6ff);-webkit-background-clip:text;color:transparent}
.cm-tabs{display:flex;gap:6px;padding:0 12px 8px}.cm-tabs button,.cm-sort button{border:1px solid #ffffff22;background:#ffffff0d;color:inherit;border-radius:999px;padding:7px 14px;font-weight:800;font-size:13px}
.cm-tabs button.on,.cm-sort button.on{background:linear-gradient(135deg,#8B5CF6,#EC4899);border-color:transparent;color:#fff}
.cm-sort{display:flex;gap:6px;padding:4px 12px 8px}
.cm-scroll{flex:1;overflow:auto;padding:0 10px calc(env(safe-area-inset-bottom,0px) + 90px)}
.cm-card{background:#ffffff08;border:1px solid #ffffff14;border-radius:18px;padding:12px;margin-bottom:10px;display:flex;gap:10px}
.cm-vote{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:34px}
.cm-vote button{border:0;background:none;color:#fff9;font-size:18px;width:34px;height:28px;border-radius:8px;line-height:1}
.cm-vote button.up.on{color:#ff6b3d;background:#ff6b3d22}.cm-vote button.dn.on{color:#7c9cff;background:#7c9cff22}
.cm-vote b{font-size:13px}
.cm-main{flex:1;min-width:0}
.cm-meta{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--dim,#aaa);flex-wrap:wrap}
.cm-chip{display:inline-flex;align-items:center;gap:4px;font-weight:800;color:#fff;border:0;background:none;padding:0;font-size:12px}
.cm-chip i{font-style:normal;width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:12px}
.cm-title{font-weight:800;font-size:16px;margin:6px 0 4px;line-height:1.3;word-break:break-word}
.cm-body{font-size:14px;line-height:1.45;opacity:.9;white-space:pre-wrap;word-break:break-word}
.cm-body.clip{max-height:4.4em;overflow:hidden}
.cm-img{width:100%;max-height:420px;object-fit:cover;border-radius:14px;margin-top:8px;background:#000}
.cm-acts{display:flex;gap:6px;margin-top:8px}.cm-acts button{border:0;background:#ffffff10;color:inherit;border-radius:999px;padding:6px 12px;font-weight:700;font-size:12px}
.cm-row{display:flex;align-items:center;gap:10px;padding:12px;border-radius:16px;background:#ffffff08;border:1px solid #ffffff12;margin-bottom:8px}
.cm-ic{width:44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:22px;flex:none}
.cm-join{border:0;border-radius:999px;padding:8px 14px;font-weight:800;color:#fff;background:linear-gradient(135deg,#8B5CF6,#EC4899)}
.cm-join.on{background:#ffffff1a}
.cm-banner{height:90px;border-radius:0 0 22px 22px;margin:-4px -10px 0}
.cm-chead{display:flex;align-items:flex-end;gap:12px;margin:-26px 4px 10px}
.cm-chead .cm-ic{width:64px;height:64px;font-size:32px;border:3px solid #0B0B10;border-radius:20px}
.cm-fab{position:fixed;right:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 24px);z-index:6}
.cm-cm{margin:8px 0 0;padding-left:10px;border-left:2px solid #ffffff1a}
.cm-cm .cm-cb{font-size:14px;line-height:1.4;margin:3px 0;white-space:pre-wrap;word-break:break-word}
.cm-cm .cm-ca{display:flex;gap:10px;align-items:center;font-size:12px;color:var(--dim,#aaa)}
.cm-cm .cm-ca button{border:0;background:none;color:inherit;font-weight:700;font-size:12px;padding:2px 0}
.cm-cm .cm-ca button.on{color:#ff6b3d}
.cm-comp{position:sticky;bottom:0;display:flex;gap:8px;padding:10px 0 calc(env(safe-area-inset-bottom,0px) + 10px);background:linear-gradient(#0000,#0B0B10 30%)}
.cm-comp textarea{flex:1;resize:none;background:#ffffff10;border:1px solid #ffffff22;border-radius:16px;color:#fff;padding:10px 12px;font:500 14px inherit;max-height:120px}
.cm-comp button{border:0;border-radius:14px;padding:0 16px;font-weight:800;color:#fff;background:linear-gradient(135deg,#8B5CF6,#EC4899)}
.cm-replying{font-size:12px;color:#c9b6ff;padding:0 0 4px}
.cm-safe{font-size:12px;color:var(--dim,#aaa);text-align:center;padding:4px 10px 10px}
.cm-entry{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:14px;border-radius:18px;border:0;width:100%;text-align:left;color:#fff;background:linear-gradient(135deg,#8B5CF6cc,#EC4899cc);box-shadow:0 10px 30px #8b5cf640}
.cm-entry b{font-size:16px;display:block}.cm-entry small{opacity:.85}
`;
  document.head.appendChild(s);
})();
const CM = { tab: 'feed', sort: 'hot' };
const cmAv = (u, n) => avatar({ ...u, status: 'offline' }, n || 22, false).replace(/data-pv=/g, 'data-nopv=');
const cmAgo = t => typeof ago === 'function' ? ago(t) : new Date(t).toLocaleDateString();
const cmNum = n => typeof fmtNum === 'function' ? fmtNum(n) : String(n);
function cmPostCard(p, opts) {
  opts = opts || {};
  const c = p.comm; const staff = p.user.role === 'owner' || p.user.role === 'elder';
  return `<div class="cm-card" data-cmp="${p.id}"><div class="cm-vote"><button class="up ${p.my === 1 ? 'on' : ''}" data-up="${p.id}" aria-label="Upvote">▲</button><b>${cmNum(p.score)}</b><button class="dn ${p.my === -1 ? 'on' : ''}" data-dn="${p.id}" aria-label="Downvote">▼</button></div>
    <div class="cm-main"><div class="cm-meta">${c && !opts.noComm ? `<button class="cm-chip" data-cmc="${c.id}"><i style="background:${esc(c.color)}">${esc(c.icon)}</i>c/${esc(c.slug)}</button> · ` : ''}${cmAv(p.user)}<span>u/${esc(p.user.username || p.user.display_name)}${staff ? ' 🛡️' : ''}</span> · <span>${cmAgo(p.created_at)}</span></div>
      <div class="cm-title">${esc(p.title)}</div>${p.body ? `<div class="cm-body ${opts.full ? '' : 'clip'}">${typeof linkify === 'function' ? linkify(p.body) : esc(p.body)}</div>` : ''}
      ${p.image ? `<img class="cm-img" src="${esc(p.image)}" alt="" loading="lazy" data-cmimg="${esc(p.image)}">` : ''}
      <div class="cm-acts"><button data-open="${p.id}">💬 ${cmNum(p.ncomments)}</button><button data-share="${p.id}">↗ Share</button><span style="flex:1"></span><button data-more="${p.id}" aria-label="More">⋯</button></div></div></div>`;
}
function cmBindPosts(root, posts, refresh) {
  const find = id => posts.find(x => x.id === +id);
  const vote = async (id, v) => { const p = find(id); const nv = p.my === v ? 0 : v; try { const d = await api(`/cm/post/${id}/vote`, { body: { v: nv } }); p.my = d.my; p.score = d.score; const card = root.querySelector(`[data-cmp="${id}"] .cm-vote`); if (card) { card.querySelector('b').textContent = cmNum(p.score); card.querySelector('.up').classList.toggle('on', p.my === 1); card.querySelector('.dn').classList.toggle('on', p.my === -1); } } catch (x) { toast(x.message); } };
  root.querySelectorAll('[data-up]').forEach(b => b.onclick = e => { e.stopPropagation(); vote(b.dataset.up, 1); });
  root.querySelectorAll('[data-dn]').forEach(b => b.onclick = e => { e.stopPropagation(); vote(b.dataset.dn, -1); });
  root.querySelectorAll('[data-open]').forEach(b => b.onclick = () => cmPost(+b.dataset.open));
  root.querySelectorAll('.cm-title').forEach(t => t.onclick = () => cmPost(+t.closest('[data-cmp]').dataset.cmp));
  root.querySelectorAll('[data-cmc]').forEach(b => b.onclick = e => { e.stopPropagation(); cmComm(+b.dataset.cmc); });
  root.querySelectorAll('[data-cmimg]').forEach(i => i.onclick = e => { e.stopPropagation(); typeof nxvPhotos === 'function' ? nxvPhotos([i.dataset.cmimg], 0) : viewImage(i.dataset.cmimg); });
  root.querySelectorAll('[data-share]').forEach(b => b.onclick = async () => { const p = find(b.dataset.share); const t = `${p.title} — c/${p.comm ? p.comm.slug : ''} on Nexus`; try { if (navigator.share) await navigator.share({ text: t }); else { await navigator.clipboard.writeText(t); toast('Copied'); } } catch (e) {} });
  root.querySelectorAll('[data-more]').forEach(b => b.onclick = () => cmPostMenu(find(b.dataset.more), refresh));
}
function cmReport(path) {
  const reasons = ['Spam', 'Bullying or harassment', 'Blackmail or threats', 'Inappropriate content', 'Violence or scary', 'Something else'];
  const v = sheet(`<h2>Report to the Elders</h2><div class="mgroup">${reasons.map(r => `<button class="mitem" data-r="${esc(r)}"><span class="grow">${esc(r)}</span><span class="chev">›</span></button>`).join('')}</div>`);
  v.querySelectorAll('[data-r]').forEach(b => b.onclick = async () => { v.close(); try { await api(path, { body: { reason: b.dataset.r } }); toast('Thanks. Report sent to the Elders 🛡️'); } catch (x) { toast(x.message); } });
}
function cmPostMenu(p, refresh, mod) {
  const mine = p.user.id === S.me.id; const staff = S.me.role === 'owner' || S.me.role === 'elder';
  const v = sheet(`<h2>Post</h2><div class="mgroup">${!mine ? '<button class="mitem" data-a="report">🚩 Report to Elders</button>' : ''}${mine || mod || staff ? '<button class="mitem" data-a="del">🗑️ ' + (mine ? 'Delete my post' : 'Remove post (mod)') + '</button>' : ''}${(mod || staff) && !mine && p.comm_id ? '<button class="mitem" data-a="ban">⛔ Ban u/' + esc(p.user.username || '') + ' from this community</button>' : ''}</div>`);
  const on = (a, f) => { const b = v.querySelector(`[data-a=${a}]`); if (b) b.onclick = () => { v.close(); f(); }; };
  on('report', () => cmReport(`/cm/post/${p.id}/report`));
  on('del', async () => { if (!(await NXUI.confirm('Remove this post?'))) return; try { await api(`/cm/post/${p.id}/delete`, { body: {} }); toast('Removed'); refresh && refresh(); } catch (x) { toast(x.message); } });
  on('ban', async () => { if (!(await NXUI.confirm('Ban this person from the community?'))) return; try { await api(`/cm/${p.comm_id}/ban`, { body: { user_id: p.user.id } }); toast('Banned from community'); } catch (x) { toast(x.message); } });
}
function cmSortHtml() { return `<div class="cm-sort">${[['hot', '🔥 Hot'], ['new', '🆕 New'], ['top', '🏆 Top']].map(s => `<button data-sort="${s[0]}" class="${CM.sort === s[0] ? 'on' : ''}">${s[1]}</button>`).join('')}</div>`; }
async function cmOpen() {
  const scr = openScreen('communities');
  const draw = async () => {
    scr.innerHTML = `<div class="cm-head"><button class="back" data-b aria-label="Back">${IC.back}</button><span class="ttl">Communities</span><button class="iconbtn" data-new aria-label="Create community">${IC.plus}</button></div>
      <div class="cm-tabs"><button data-t="feed" class="${CM.tab === 'feed' ? 'on' : ''}">🏠 My feed</button><button data-t="explore" class="${CM.tab === 'explore' ? 'on' : ''}">🧭 Explore</button></div>
      ${CM.tab === 'feed' ? cmSortHtml() : `<div style="padding:0 12px 8px"><input class="in" data-q placeholder="Search communities" style="margin:0"></div>`}<div class="cm-scroll">${typeof SKEL !== 'undefined' ? SKEL : '…'}</div>`;
    scr.querySelector('[data-b]').onclick = () => { closeScreen(scr); renderTab(); };
    scr.querySelector('[data-new]').onclick = cmCreateComm;
    scr.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { CM.tab = b.dataset.t; draw(); });
    scr.querySelectorAll('[data-sort]').forEach(b => b.onclick = () => { CM.sort = b.dataset.sort; draw(); });
    const box = scr.querySelector('.cm-scroll');
    if (CM.tab === 'feed') {
      let d; try { d = await api('/cm/feed?sort=' + CM.sort); } catch (x) { box.innerHTML = `<div class="empty">${esc(x.message)}</div>`; return; }
      box.innerHTML = (d.posts.length ? d.posts.map(p => cmPostCard(p)).join('') : `<div class="empty" style="padding:30px 10px;text-align:center">No posts yet. Join some communities in 🧭 Explore!</div>`) + '<div class="cm-safe">🛡️ Be kind. Elders remove bad posts. No DMs to strangers from here.</div>';
      cmBindPosts(box, d.posts, draw);
    } else {
      const list = async q => {
        let d; try { d = await api('/cm/list' + (q ? '?q=' + encodeURIComponent(q) : '')); } catch (x) { box.innerHTML = `<div class="empty">${esc(x.message)}</div>`; return; }
        box.innerHTML = d.comms.map(c => `<div class="cm-row" data-cmc="${c.id}"><span class="cm-ic" style="background:${esc(c.color)}">${esc(c.icon)}</span><span style="flex:1;min-width:0"><b>c/${esc(c.slug)}</b><br><small style="color:var(--dim)">${cmNum(c.members)} members · ${esc(c.description || '')}</small></span><button class="cm-join ${c.joined ? 'on' : ''}" data-j="${c.id}">${c.joined ? 'Joined' : 'Join'}</button></div>`).join('') || '<div class="empty">No communities found. Create one with ＋</div>';
        box.querySelectorAll('[data-cmc]').forEach(r => r.onclick = e => { if (e.target.closest('[data-j]')) return; cmComm(+r.dataset.cmc); });
        box.querySelectorAll('[data-j]').forEach(b => b.onclick = async e => { e.stopPropagation(); const on = b.classList.contains('on'); try { await api(`/cm/${b.dataset.j}/${on ? 'leave' : 'join'}`, { body: {} }); b.classList.toggle('on', !on); b.textContent = on ? 'Join' : 'Joined'; } catch (x) { toast(x.message); } });
      };
      let t; scr.querySelector('[data-q]').oninput = e => { clearTimeout(t); t = setTimeout(() => list(e.target.value.trim()), 300); };
      list('');
    }
  };
  draw();
}
async function cmComm(id) {
  const scr = openScreen('communities'); let sort = CM.sort;
  const draw = async () => {
    let d; try { d = await api(`/cm/${id}?sort=${sort}`); } catch (x) { toast(x.message); return cmOpen(); }
    const c = d.comm;
    scr.innerHTML = `<div class="cm-head"><button class="back" data-b aria-label="Back">${IC.back}</button><span class="ttl">c/${esc(c.slug)}</span></div>
      <div class="cm-scroll"><div class="cm-banner" style="background:linear-gradient(135deg,${esc(c.color)},#16152b)"></div>
      <div class="cm-chead"><span class="cm-ic" style="background:${esc(c.color)}">${esc(c.icon)}</span><span style="flex:1;min-width:0;padding-bottom:4px"><b style="font-size:19px">${esc(c.name)}</b><br><small style="color:var(--dim)">${cmNum(c.members)} members${c.mod ? ' · 🛡️ you can moderate' : ''}</small></span>${c.banned ? '<span class="cm-join on">Banned</span>' : `<button class="cm-join ${c.joined ? 'on' : ''}" data-j>${c.joined ? 'Joined' : 'Join'}</button>`}</div>
      ${c.description ? `<p class="sub" style="margin:0 4px 8px">${esc(c.description)}</p>` : ''}
      <div style="display:flex;gap:6px;align-items:center">${[['hot', '🔥 Hot'], ['new', '🆕 New'], ['top', '🏆 Top']].map(s => `<button class="cm-join ${sort === s[0] ? '' : 'on'}" style="padding:6px 12px;font-size:12px" data-sort="${s[0]}">${s[1]}</button>`).join('')}</div><div style="height:10px"></div>
      <div data-list>${d.posts.length ? d.posts.map(p => cmPostCard({ ...p, comm_id: c.id }, { noComm: true })).join('') : '<div class="empty" style="text-align:center;padding:24px">No posts yet. Be the first!</div>'}</div></div>
      ${c.joined && !c.banned ? `<button class="fab cm-fab" data-np aria-label="New post">${IC.plus}</button>` : ''}`;
    scr.querySelector('[data-b]').onclick = () => cmOpen();
    scr.querySelectorAll('[data-sort]').forEach(b => b.onclick = () => { sort = b.dataset.sort; draw(); });
    const j = scr.querySelector('[data-j]'); if (j) j.onclick = async () => { try { await api(`/cm/${id}/${c.joined ? 'leave' : 'join'}`, { body: {} }); draw(); } catch (x) { toast(x.message); } };
    const np = scr.querySelector('[data-np]'); if (np) np.onclick = () => cmNewPost(c, draw);
    const posts = d.posts.map(p => ({ ...p, comm_id: c.id })); cmBindPosts(scr.querySelector('[data-list]'), posts, draw);
    scr.querySelectorAll('[data-more]').forEach(b => b.onclick = () => cmPostMenu(posts.find(x => x.id === +b.dataset.more), draw, c.mod));
  };
  draw();
}
function cmNewPost(c, done) {
  let img = '';
  const v = sheet(`<h2>New post in c/${esc(c.slug)}</h2><input class="in" id="cmt" maxlength="150" placeholder="Title"><textarea class="in" id="cmb" maxlength="4000" placeholder="Text (optional)" style="min-height:110px;margin-top:8px"></textarea>
    <button class="btn full sec" id="cmi" style="margin-top:8px">📷 Add photo</button><div id="cmip"></div><p class="note">Be kind. No personal info (phone, address, school). Elders can remove posts.</p><div class="err" id="cme"></div><button class="btn full" id="cmgo">Post</button>`);
  $('#cmi', v).onclick = async () => { const f = await readImageFile(); if (!f) return; $('#cmi', v).textContent = 'Uploading…'; try { img = await uploadImage(f, 1440); $('#cmip', v).innerHTML = `<img src="${img}" alt="" style="width:100%;max-height:200px;object-fit:cover;border-radius:12px;margin-top:8px">`; $('#cmi', v).textContent = '📷 Change photo'; } catch (x) { $('#cme', v).textContent = x.message; $('#cmi', v).textContent = '📷 Add photo'; } };
  $('#cmgo', v).onclick = async () => { const b = $('#cmgo', v); b.disabled = true; try { await api(`/cm/${c.id}/post`, { body: { title: $('#cmt', v).value, body: $('#cmb', v).value, image: img } }); v.close(); toast('Posted ✅'); done && done(); } catch (x) { $('#cme', v).textContent = x.message; b.disabled = false; } };
}
function cmCreateComm() {
  const icons = ['💬', '🎮', '😂', '🎵', '📚', '🏏', '⚽', '🎨', '📸', '🍕', '🐶', '🚀', '💻', '🎬', '🌙', '🔥']; const cols = ['#8B5CF6', '#EC4899', '#22C55E', '#F97316', '#22D3EE', '#FACC15', '#ef4444', '#3b82f6'];
  let icon = icons[0], color = cols[0];
  const v = sheet(`<h2>Create a community</h2><input class="in" id="ccn" maxlength="30" placeholder="Name (e.g. Anime)"><textarea class="in" id="ccd" maxlength="200" placeholder="What is it about?" style="margin-top:8px"></textarea>
    <label class="f">Icon</label><div style="display:flex;flex-wrap:wrap;gap:6px">${icons.map(i => `<button class="cm-join ${i === icon ? '' : 'on'}" style="padding:6px 10px;font-size:18px" data-i="${i}">${i}</button>`).join('')}</div>
    <label class="f">Colour</label><div style="display:flex;gap:8px">${cols.map(c => `<button data-c="${c}" style="width:30px;height:30px;border-radius:50%;border:2px solid ${c === color ? '#fff' : 'transparent'};background:${c}"></button>`).join('')}</div>
    <div class="err" id="cce"></div><button class="btn full" id="ccgo" style="margin-top:12px">Create</button>`);
  v.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { icon = b.dataset.i; v.querySelectorAll('[data-i]').forEach(x => x.classList.toggle('on', x !== b)); });
  v.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { color = b.dataset.c; v.querySelectorAll('[data-c]').forEach(x => x.style.borderColor = x === b ? '#fff' : 'transparent'); });
  $('#ccgo', v).onclick = async () => { try { const d = await api('/cm/create', { body: { name: $('#ccn', v).value, description: $('#ccd', v).value, icon, color } }); v.close(); toast('Community created 🎉'); cmComm(d.id); } catch (x) { $('#cce', v).textContent = x.message; } };
}
async function cmPost(id) {
  const scr = openScreen('communities'); let replyTo = 0;
  const draw = async () => {
    let d; try { d = await api(`/cm/post/${id}`); } catch (x) { toast(x.message); return cmOpen(); }
    const p = d.post; const kids = {}; d.comments.forEach(k => (kids[k.parent_id] = kids[k.parent_id] || []).push(k));
    const staffU = u => u.role === 'owner' || u.role === 'elder';
    const tree = (pid, depth) => (kids[pid] || []).map(k => `<div class="cm-cm" style="${depth > 5 ? 'padding-left:4px' : ''}" data-k="${k.id}"><div class="cm-meta">${cmAv(k.user, 18)}<b style="color:#fff">u/${esc(k.user.username || k.user.display_name)}${staffU(k.user) ? ' 🛡️' : ''}</b> · ${cmAgo(k.created_at)}</div>
      <div class="cm-cb">${k.removed ? '<i style="opacity:.6">[removed]</i>' : esc(k.body)}</div>
      <div class="cm-ca"><button class="${k.my === 1 ? 'on' : ''}" data-ku="${k.id}">▲</button><b>${k.score}</b><button class="${k.my === -1 ? 'on' : ''}" data-kd="${k.id}">▼</button>${k.removed ? '' : `<button data-kr="${k.id}">↩ Reply</button>`}${k.user.id === S.me.id || d.mod ? `<button data-kx="${k.id}">🗑️</button>` : `<button data-kp="${k.id}">🚩</button>`}</div>${tree(k.id, depth + 1)}</div>`).join('');
    scr.innerHTML = `<div class="cm-head"><button class="back" data-b aria-label="Back">${IC.back}</button><span class="ttl">c/${esc(p.comm.slug)}</span></div>
      <div class="cm-scroll" style="padding-bottom:0"><div data-list>${cmPostCard({ ...p, comm_id: p.comm.id }, { full: true })}</div>
      <div style="font-weight:800;margin:6px 4px">💬 ${d.comments.length} comments</div><div style="padding:0 4px">${tree(0, 0) || '<p class="sub">No comments yet. Say something nice!</p>'}</div>
      <div class="cm-comp-wrap"><div class="cm-replying" hidden></div><div class="cm-comp"><textarea rows="1" maxlength="1500" placeholder="Add a comment…"></textarea><button data-send>Post</button></div></div></div>`;
    scr.querySelector('[data-b]').onclick = () => cmComm(p.comm.id);
    const posts = [{ ...p, comm_id: p.comm.id }]; cmBindPosts(scr.querySelector('[data-list]'), posts, () => cmComm(p.comm.id));
    scr.querySelectorAll('[data-more]').forEach(b => b.onclick = () => cmPostMenu(posts[0], () => cmComm(p.comm.id), d.mod));
    const kv = async (kid, v) => { const k = d.comments.find(x => x.id === kid); const nv = k.my === v ? 0 : v; try { const r = await api(`/cm/comment/${kid}/vote`, { body: { v: nv } }); k.my = r.my; k.score = r.score; draw(); } catch (x) { toast(x.message); } };
    scr.querySelectorAll('[data-ku]').forEach(b => b.onclick = () => kv(+b.dataset.ku, 1));
    scr.querySelectorAll('[data-kd]').forEach(b => b.onclick = () => kv(+b.dataset.kd, -1));
    const rp = scr.querySelector('.cm-replying'), ta = scr.querySelector('.cm-comp textarea');
    scr.querySelectorAll('[data-kr]').forEach(b => b.onclick = () => { replyTo = +b.dataset.kr; const k = d.comments.find(x => x.id === replyTo); rp.hidden = false; rp.innerHTML = `↩ Replying to u/${esc(k.user.username || '')} <button style="border:0;background:none;color:#fff" data-cx>✕</button>`; rp.querySelector('[data-cx]').onclick = () => { replyTo = 0; rp.hidden = true; }; ta.focus(); });
    scr.querySelectorAll('[data-kx]').forEach(b => b.onclick = async () => { if (!(await NXUI.confirm('Remove this comment?'))) return; try { await api(`/cm/comment/${b.dataset.kx}/delete`, { body: {} }); draw(); } catch (x) { toast(x.message); } });
    scr.querySelectorAll('[data-kp]').forEach(b => b.onclick = () => cmReport(`/cm/comment/${b.dataset.kp}/report`));
    scr.querySelector('[data-send]').onclick = async () => { const t = ta.value.trim(); if (!t) return; try { await api(`/cm/post/${id}/comment`, { body: { body: t, parent_id: replyTo } }); replyTo = 0; draw(); } catch (x) { toast(x.message); } };
  };
  draw();
}
// entry points: a big card at the top of Discovery + header button
(function () {
  const hook = () => {
    if (typeof S === 'undefined' || S.tab !== 'discover') return;
    const disc = document.getElementById('disc'); if (disc && !disc.querySelector('.cm-entry') && disc.children.length) { const b = document.createElement('button'); b.className = 'cm-entry'; b.innerHTML = '<span style="font-size:30px">👥</span><span style="flex:1"><b>Communities</b><small>Talk about games, memes, music, study… vote & comment</small></span><span style="font-size:22px">›</span>'; b.onclick = cmOpen; disc.insertBefore(b, disc.firstChild); }
    const ph = document.querySelector('.phead'); if (ph && S.tab === 'discover' && !ph.querySelector('[data-cmopen]')) { const b = document.createElement('button'); b.className = 'iconbtn'; b.dataset.cmopen = 1; b.setAttribute('aria-label', 'Communities'); b.textContent = '👥'; b.onclick = cmOpen; ph.insertBefore(b, ph.children[1] || null); }
  };
  let t; new MutationObserver(() => { clearTimeout(t); t = setTimeout(hook, 50); }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
})();
