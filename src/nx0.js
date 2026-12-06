// Nexus v39 — NXUI: custom glass dialogs that replace the browser's prompt/alert/confirm, plus the "liquid glass" style layer.
(function () {
  const NXUI = window.NXUI = {};
  let chain = Promise.resolve();
  const escH = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const DANGER = /\b(delete|remove|block|leave|kick|ban|unfriend|log ?out|sign out|reset|clear|refund|cancel subscription)\b/i;
  function open(kind, text, opts) {
    opts = opts || {};
    return new Promise(res => {
      const prev = document.activeElement; const danger = opts.danger != null ? !!opts.danger : (kind === 'confirm' && DANGER.test(String(text)));
      const v = document.createElement('div'); v.className = 'nxui-veil';
      v.innerHTML = `<div class="nxui-dlg" role="${kind === 'alert' ? 'alertdialog' : 'dialog'}" aria-modal="true" aria-label="${escH(String(text).slice(0, 80))}">
        ${opts.title ? `<h3 class="nxui-t">${escH(opts.title)}</h3>` : ''}<p class="nxui-msg">${escH(text)}</p>
        ${kind === 'ask' ? `<input class="nxui-in" type="${opts.type || 'text'}" autocomplete="off" placeholder="${escH(opts.placeholder || '')}" value="${escH(opts.default == null ? '' : opts.default)}" ${opts.maxlength ? `maxlength="${+opts.maxlength}"` : ''}>` : ''}
        <div class="nxui-btns">${kind === 'alert' ? '' : `<button type="button" class="nxui-b nxui-no">${escH(opts.cancel || 'Cancel')}</button>`}<button type="button" class="nxui-b nxui-ok ${danger ? 'danger' : ''}">${escH(opts.ok || (danger ? 'Yes' : 'OK'))}</button></div></div>`;
      const dlg = v.firstElementChild, inp = v.querySelector('.nxui-in');
      let done = false;
      const fin = val => { if (done) return; done = true; document.removeEventListener('keydown', key, true); v.classList.add('out'); setTimeout(() => { v.remove(); try { prev && prev.focus && prev.focus({ preventScroll: true }); } catch (e) {} res(val); }, 170); };
      const ok = () => fin(kind === 'ask' ? inp.value : kind === 'confirm' ? true : undefined);
      const no = () => fin(kind === 'ask' ? null : kind === 'confirm' ? false : undefined);
      const key = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); no(); } else if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); e.stopPropagation(); ok(); }
        else if (e.key === 'Tab') { const f = [...dlg.querySelectorAll('input,button')]; const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } } };
      v.querySelector('.nxui-ok').onclick = ok; const nb = v.querySelector('.nxui-no'); if (nb) nb.onclick = no;
      v.addEventListener('mousedown', e => { if (e.target === v) no(); });
      document.addEventListener('keydown', key, true);
      document.body.appendChild(v);
      setTimeout(() => { try { if (inp) { inp.focus(); inp.select(); } else v.querySelector(kind === 'confirm' && danger ? '.nxui-no' : '.nxui-ok').focus(); } catch (e) {} }, 30);
    });
  }
  const queued = (kind, text, opts) => { const p = chain.then(() => open(kind, text, opts)); chain = p.catch(() => {}); return p; };
  const norm = (o, key) => (o == null ? {} : typeof o === 'object' ? o : { [key]: String(o) });
  NXUI.alert = (text, opts) => queued('alert', text, norm(opts, 'title'));
  NXUI.confirm = (text, opts) => queued('confirm', text, norm(opts, 'title'));
  NXUI.ask = (text, opts) => queued('ask', text, norm(opts, 'default'));
  NXUI.toast = (msg, ms) => { if (typeof toast === 'function') return toast(msg, ms); };
  try { window.alert = t => { NXUI.alert(t); }; } catch (e) {}
  const css = document.createElement('style'); css.id = 'nxui-css'; css.textContent = `
  :root{--lg-bg:rgba(15,18,30,.72);--lg-bg2:rgba(11,13,22,.82);--lg-brd:rgba(255,255,255,.11);--lg-hi:rgba(255,255,255,.22);--lg-blur:blur(24px) saturate(180%);--lg-spring:cubic-bezier(.34,1.56,.64,1);
    --lg-sheen:linear-gradient(125deg,rgba(255,255,255,.14) 0%,rgba(255,255,255,.03) 28%,rgba(255,255,255,0) 50%,rgba(255,255,255,.05) 72%,rgba(255,255,255,.10) 100%)}
  .nxui-veil{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(4,5,10,.58);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);animation:nxlgFade .22s ease-out both}
  .nxui-veil.out{animation:nxlgFadeOut .17s ease-in both}.nxui-veil.out .nxui-dlg{animation:nxlgPopOut .17s ease-in both}
  .nxui-dlg{position:relative;width:min(360px,100%);background-color:rgba(17,20,34,.88)!important;padding:20px 18px 14px;border-radius:26px;color:var(--text,#fff);text-align:center;animation:nxlgPop .28s var(--lg-spring) both}
  .nxui-t{margin:0 0 6px;font-size:18px}.nxui-msg{margin:2px 4px 14px;font-size:15px;line-height:1.4;white-space:pre-wrap;word-break:break-word}
  .nxui-in{width:100%;box-sizing:border-box;margin:0 0 14px;padding:12px 14px;border-radius:14px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.28);color:var(--text,#fff);font:inherit;font-size:16px;outline:none;box-shadow:inset 0 1px 2px rgba(0,0,0,.35)}
  .nxui-in:focus{border-color:rgba(167,139,250,.8);box-shadow:0 0 0 3px rgba(139,92,246,.28),inset 0 1px 2px rgba(0,0,0,.35)}
  .nxui-btns{display:flex;gap:10px}.nxui-b{flex:1;padding:12px 10px;border-radius:16px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.08);color:var(--text,#fff);font:inherit;font-weight:700;font-size:15px;cursor:pointer;transition:transform .18s var(--lg-spring),background .2s}
  .nxui-ok{background:var(--grad,linear-gradient(135deg,#8B5CF6,#EC4899));border-color:rgba(255,255,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 6px 18px rgba(139,92,246,.35)}
  .nxui-ok.danger{background:linear-gradient(135deg,#f43f5e,#e11d48);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 6px 18px rgba(244,63,94,.35)}
  .nxui-b:active{transform:scale(.94)}.nxui-b:focus-visible{outline:2px solid rgba(255,255,255,.7);outline-offset:2px}
  /* liquid glass surfaces: overlays and bars only (never long scrolling lists) */
  .nxui-dlg,.veil>.sheet,.toast,.nxmn-box,.nxbt-box,nav.bottom,#nxmubar,.shead{background-color:var(--lg-bg)!important;background-image:var(--lg-sheen)!important;background-size:220% 220%!important;-webkit-backdrop-filter:var(--lg-blur)!important;backdrop-filter:var(--lg-blur)!important;
    border:1px solid var(--lg-brd)!important;box-shadow:inset 0 1px 0 var(--lg-hi),inset 0 -1px 0 rgba(255,255,255,.05),0 18px 48px rgba(0,0,0,.42)!important}
  .shead{border-width:0 0 1px 0!important;box-shadow:inset 0 -1px 0 rgba(255,255,255,.06),0 8px 24px rgba(0,0,0,.25)!important}
  .veil>.sheet{border-bottom:0!important;animation:nxlgUp .34s var(--lg-spring) both}
  .nxui-dlg,.toast{animation-name:nxlgPop,nxlgSheen;animation-duration:.28s,9s;animation-timing-function:var(--lg-spring),ease-in-out;animation-iteration-count:1,infinite;animation-direction:normal,alternate;animation-fill-mode:both,none}
  .toast{border-radius:18px!important}
  .nxmn-box,.nxbt-box{border-radius:18px!important;animation:nxlgPop .22s var(--lg-spring) both}
  .veil{-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
  .btn:not(.sec):not(.red):not(.ghost){box-shadow:inset 0 1px 0 rgba(255,255,255,.32),inset 0 -2px 6px rgba(0,0,0,.12),0 6px 18px rgba(139,92,246,.28);background-image:var(--lg-sheen),var(--grad,linear-gradient(135deg,#8B5CF6,#EC4899))}
  .btn,.iconbtn,.mitem,.nxui-b{transition:transform .2s var(--lg-spring),filter .2s}.btn:active,.iconbtn:active,.mitem:active{transform:scale(.95)}
  @keyframes nxlgFade{from{opacity:0}to{opacity:1}}@keyframes nxlgFadeOut{from{opacity:1}to{opacity:0}}
  @keyframes nxlgPop{0%{opacity:0;transform:scale(.86)}60%{opacity:1}100%{opacity:1;transform:scale(1)}}@keyframes nxlgPopOut{to{opacity:0;transform:scale(.92)}}
  @keyframes nxlgUp{0%{transform:translateY(40px) scale(.98);opacity:.4}100%{transform:none;opacity:1}}
  @keyframes nxlgSheen{0%{background-position:0% 0%}100%{background-position:100% 100%}}
  @supports not ((-webkit-backdrop-filter:blur(1px)) or (backdrop-filter:blur(1px))){.nxui-dlg,.veil>.sheet,.toast,.nxmn-box,.nxbt-box,nav.bottom,#nxmubar,.shead{background-color:rgba(13,15,24,.97)!important}}
  @media (prefers-reduced-motion:reduce){.nxui-veil,.nxui-dlg,.veil>.sheet,.toast,.nxmn-box,.nxbt-box,.btn,.nxui-b{animation:none!important;transition:none!important}}`;
  (document.head || document.documentElement).appendChild(css);
})();
