/* Nexus v40 (NX40TH): 🎨 Profile themes + 🏅 badges (bought with Parabits in the Profile Shop). Themes colour your profile page; badges show next to your name on your profile and in chats. Namespace NX40TH. */
(function () {
  if (window.NX40TH) return; const T = window.NX40TH = {};
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const css = document.createElement('style');
  css.textContent = `.nx40bd{display:inline-flex;align-items:center;gap:3px;margin-left:6px;padding:1px 7px;border-radius:999px;font-size:11px;font-weight:800;color:#fff;vertical-align:middle;line-height:1.5;white-space:nowrap}
.prof-name .nx40bd{font-size:13px;padding:2px 9px}
.nx40bd.bd_legend{box-shadow:0 0 10px #f59e0b,0 0 2px #fff inset;animation:nx40bdg 2.4s ease-in-out infinite}@keyframes nx40bdg{50%{box-shadow:0 0 18px #fbbf24,0 0 2px #fff inset}}
.nx40th{background:linear-gradient(180deg,var(--th1),var(--th2) 70%) !important}
.nx40th .up-body,.nx40th .prof-body{background:transparent !important}
.nx40th .prof-name,.nx40th .badges span{color:#fff}.nx40th .btn:not(.sec){background:var(--tha) !important;color:#111 !important}
.nx40th .prof-user{color:var(--tha) !important}
.nx40th-prev{width:100%;height:84px;border-radius:14px;position:relative;overflow:hidden;display:flex;align-items:flex-end;padding:8px;box-sizing:border-box}
.nx40th-prev i{position:absolute;left:10px;top:10px;width:30px;height:30px;border-radius:50%;background:var(--tha)}.nx40th-prev b{color:#fff;font-size:12px}
.nx40th-prev small{display:block;color:var(--tha);font-weight:800}`;
  document.head.appendChild(css);
  T.cat = null; api('/pb/store').then(d => { T.cat = d.items || []; try { paint(); } catch (e) {} }).catch(() => {});
  const items = () => (window.PB && PB.me && PB.me.items && PB.me.items.some(i => i.slot === 'theme') ? PB.me.items : (T.cat || []));
  const item = id => items().find(i => i.id === id) || null;
  T.badge = id => { const it = item(id); if (!it) return ''; return `<span class="nx40bd ${h(id)}" style="background:${h(it.color)}">${it.emoji} ${h(it.label)}</span>`; };
  // shop previews
  if (typeof pbPreview === 'function') {
    const o = pbPreview;
    const nw = function (it) { try { if (it && it.slot === 'badge') { const x = item(it.id) || it; return `<div style="display:flex;align-items:center;justify-content:center;height:84px"><b style="font-size:14px">${h((S.me || {}).display_name || (S.me || {}).username || 'PARADOX')}</b><span class="nx40bd ${h(x.id)}" style="background:${h(x.color)}">${x.emoji} ${h(x.label)}</span></div>`; }
      if (it && it.slot === 'theme') { const x = item(it.id) || it; return `<div class="nx40th-prev" style="--tha:${h(x.accent)};background:linear-gradient(160deg,${h(x.colors[0])},${h(x.colors[1])})"><i></i><b>${h((S.me || {}).display_name || (S.me || {}).username || 'PARADOX')}<small>@${h((S.me || {}).username || 'paradox')}</small></b></div>`; } } catch (e) {}
      return o.apply(this, arguments); };
    try { pbPreview = nw; } catch (e) {} window.pbPreview = nw;
  }
  // paint profile pages + chat names
  function paint() {
    if (typeof S === 'undefined' || !S.me || typeof pbCosOf !== 'function') return;
    document.querySelectorAll('.prof-name').forEach(n => {
      const scr = n.closest('.upscroll, .viewer, .sheet, .screen, .scr, #profile, .page') || n.parentElement.parentElement; const av = (scr || document).querySelector('.prof-av [data-pv], .prof-banner [data-pv]') || (scr && scr.parentElement && scr.parentElement.querySelector('.prof-av [data-pv], .prof-banner [data-pv]')); if (!av) return; const uid = +av.dataset.pv; const c = pbCosOf(uid); if (!c) return;
      const bd = c.badge || ''; let b = n.querySelector('.nx40bd'); if (bd && (!b || !b.classList.contains(bd))) { if (b) b.remove(); n.insertAdjacentHTML('beforeend', T.badge(bd)); } else if (!bd && b) b.remove();
      const th = item(c.theme || ''); const host = n.closest('.upscroll') || n.closest('.viewer') || scr;
      if (host) { if (th) { host.classList.add('nx40th'); host.style.setProperty('--th1', th.colors[0]); host.style.setProperty('--th2', th.colors[1]); host.style.setProperty('--tha', th.accent); host.dataset.nx40th = th.id; } else if (host.dataset.nx40th) { host.classList.remove('nx40th'); delete host.dataset.nx40th; } }
    });
    document.querySelectorAll('.msg .meta > b[data-uid]').forEach(n => { const uid = +n.dataset.uid; if (!(uid > 0)) return; const c = pbCosOf(uid); if (!c) return; const nx = n.nextElementSibling && n.nextElementSibling.classList.contains('nx40bd') ? n.nextElementSibling : null;
      if (c.badge && (!nx || !nx.classList.contains(c.badge))) { if (nx) nx.remove(); n.insertAdjacentHTML('afterend', T.badge(c.badge)); } else if (!c.badge && nx) nx.remove(); });
  }
  T.paint = paint;
  let pt = 0; new MutationObserver(() => { if (pt) return; pt = setTimeout(() => { pt = 0; try { paint(); } catch (e) {} }, 120); }).observe(document.body, { childList: true, subtree: true });
  setInterval(() => { try { paint(); } catch (e) {} }, 3000);
})();
