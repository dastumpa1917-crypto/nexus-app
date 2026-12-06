// Nexus v38 — story mention back (globals NXMB*). "X mentioned you in their story" → see it → ➕ Add to your story (reposted with credit).
(function () {
  const NXMB = window.NXMB = {};
  NXMB.open = async function (sid) {
    let d; try { d = await api('/mb/sm/' + sid); } catch (x) { return toast(x.message || 'This story is not available'); }
    const s = d.story; const u = s.user;
    const stage = s.kind === 'photo' ? `<img src="${esc(s.media)}" alt="story">`
      : s.kind === 'video' ? `<video src="${esc(s.media)}" autoplay muted loop playsinline></video>`
      : s.kind === 'post' && typeof ppStoryCardHtml === 'function' ? ppStoryCardHtml(s)
      : `<div class="nxmb-txt" style="background:${typeof sbg === 'function' ? sbg(s.bg) : '#7B5CFF'}">${esc(s.text)}</div>`;
    const v = sheet(`<div class="nxmb"><div class="nxmb-h">${avatar({ ...u, status: 'offline' }, 34, false)}<span><b>${esc(u.display_name)}</b> mentioned you in their story</span></div>
      <div class="nxmb-stage">${stage}${s.kind !== 'text' && s.text ? `<div class="nxmb-cap">${esc(s.text)}</div>` : ''}</div>
      <button class="btn full" id="nxmbadd" ${d.added ? 'disabled' : ''}>${d.added ? '✅ Already in your story' : '➕ Add to your story'}</button>
      <p class="nxmb-note">It shows on your story for 24 h with “↻ @${esc(u.username)}”.</p></div>`);
    const b = v.querySelector('#nxmbadd');
    if (b && !d.added) b.onclick = async () => {
      b.disabled = true; b.textContent = 'Adding…';
      try { const r = await api('/mb/sm/' + sid + '/add', { body: {} }); toast('Added to your story ⭐ (credit @' + r.credit.username + ')'); b.textContent = '✅ Added to your story'; if (typeof loadStories === 'function') loadStories(true); setTimeout(() => { try { v.close(); } catch (e) {} }, 700); }
      catch (x) { toast(x.message); b.disabled = false; b.textContent = '➕ Add to your story'; }
    };
  };
  if (typeof openNotif === 'function') { const o = openNotif; window.openNotif = openNotif = function (n) { const l = (n && n.link) || ''; if (l.startsWith('smention:')) return NXMB.open(+l.slice(9)); return o.apply(this, arguments); }; }
  const css = document.createElement('style'); css.textContent = `
  .nxmb-h{display:flex;align-items:center;gap:10px;margin-bottom:10px;font-size:15px}.nxmb-h span{line-height:1.3}
  .nxmb-stage{position:relative;width:100%;max-width:300px;aspect-ratio:9/16;margin:0 auto 12px;border-radius:16px;overflow:hidden;background:#000}
  .nxmb-stage img,.nxmb-stage video{width:100%;height:100%;object-fit:cover;display:block}
  .nxmb-stage .ppsc{height:100%}
  .nxmb-txt{width:100%;height:100%;display:flex;align-items:center;justify-content:center;text-align:center;padding:18px;color:#fff;font-size:22px;font-weight:800;word-break:break-word}
  .nxmb-cap{position:absolute;left:10px;right:10px;bottom:12px;background:rgba(0,0,0,.55);color:#fff;border-radius:10px;padding:6px 10px;font-size:14px;text-align:center}
  .nxmb-note{color:var(--dim,#999);font-size:12px;text-align:center;margin:8px 0 0}
  .sv-credit{position:absolute;top:74px;left:12px;z-index:7;background:rgba(0,0,0,.55);color:#fff;border-radius:999px;padding:4px 10px;font-size:13px;font-weight:700;pointer-events:none}
  .sv-txt .nxmn,.sv-cap .nxmn{position:relative;z-index:8}`;
  document.head.appendChild(css);
})();
