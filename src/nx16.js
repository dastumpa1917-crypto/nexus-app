// Nexus v3.3 PART 2 — @mentions picker + tappable @username (globals nxmn*). The server decides who can be mentioned.
(function () {
  const NXMN_TOKEN = /(^|[\s(])@([A-Za-z0-9_.]{0,30})$/;
  let nxmnBox = null, nxmnEl = null, nxmnSeq = 0;
  const nxmnHide = () => { if (nxmnBox) nxmnBox.remove(); nxmnBox = null; nxmnEl = null; };
  const nxmnCtx = el => {
    if (el.closest('#chat') && S.chat && S.chat.id) return S.chat.server ? null : 'conv=' + S.chat.id; // servers keep their own picker
    return 'ctx=post';
  };
  async function nxmnInput(e) {
    const el = e.target;
    if (!el || !(el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && (el.type === 'text' || el.type === 'search' || !el.type)))) return;
    if (el.closest('.nxob') || el.id === 'nxowq' || el.type === 'password' || el.closest('form#af')) return;
    const pos = el.selectionStart || 0; const m = el.value.slice(0, pos).match(NXMN_TOKEN);
    if (!m) return nxmnHide();
    const ctx = nxmnCtx(el); if (!ctx) return nxmnHide();
    const seq = ++nxmnSeq;
    let d; try { d = await api('/mn/candidates?' + ctx + '&q=' + encodeURIComponent(m[2])); } catch (x) { return; }
    if (seq !== nxmnSeq) return;
    if (!d.users || !d.users.length) { nxmnShow(el, `<div class="nxmn-empty">${m[2] ? 'No one to mention' : 'You can mention friends and creators you follow'}</div>`); return; }
    nxmnShow(el, d.users.map(u => `<button type="button" class="nxmn-it" data-un="${esc(u.username)}">${avatar(u, 28, false)}<span><b>${esc(u.display_name)}</b><small>@${esc(u.username)}${u.creator ? ' · ⭐ Creator' : ''}</small></span></button>`).join(''));
  }
  function nxmnShow(el, html) {
    if (!nxmnBox) { nxmnBox = document.createElement('div'); nxmnBox.className = 'nxmn-box'; document.body.appendChild(nxmnBox); }
    nxmnEl = el; nxmnBox.innerHTML = html;
    const r = el.getBoundingClientRect(); const h = Math.min(260, nxmnBox.scrollHeight || 200);
    nxmnBox.style.left = Math.max(8, Math.min(r.left, innerWidth - 288)) + 'px';
    nxmnBox.style.width = Math.min(280, innerWidth - 16) + 'px';
    nxmnBox.style.top = (r.top > h + 12 ? r.top - h - 6 : r.bottom + 6) + 'px';
    nxmnBox.querySelectorAll('[data-un]').forEach(b => {
      b.onpointerdown = ev => ev.preventDefault();
      b.onclick = () => {
        const t = nxmnEl; if (!t) return; const pos = t.selectionStart || 0; const before = t.value.slice(0, pos); const m = before.match(NXMN_TOKEN); if (!m) return nxmnHide();
        const start = pos - m[2].length - 1; const ins = '@' + b.dataset.un + ' ';
        t.value = t.value.slice(0, start) + ins + t.value.slice(pos); const np = start + ins.length;
        t.focus(); try { t.setSelectionRange(np, np); } catch (x) {}
        t.dispatchEvent(new Event('input', { bubbles: true })); nxmnHide();
      };
    });
  }
  document.addEventListener('input', e => { nxmnInput(e).catch(() => {}); }, true);
  document.addEventListener('click', e => { if (nxmnBox && !nxmnBox.contains(e.target) && e.target !== nxmnEl) nxmnHide(); }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') nxmnHide(); }, true);
  // tappable @username in messages, posts, captions, comments
  const NXMN_LINK = /(^|[^A-Za-z0-9_.@\u200b])@([A-Za-z0-9_.]{2,30})/g;
  const nxmnSkip = n => n.closest && n.closest('textarea,input,[contenteditable],script,style,a,button.nxmn,.nxmn-box,.nxob,code');
  function nxmnLinkify(root) {
    if (!root || root.nodeType !== 1 || nxmnSkip(root)) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: t => (t.nodeValue.indexOf('@') >= 0 && !nxmnSkip(t.parentElement)) ? 1 : 2 });
    const list = []; let t; while ((t = w.nextNode())) list.push(t);
    for (const tn of list) {
      const s = tn.nodeValue; NXMN_LINK.lastIndex = 0; if (!NXMN_LINK.test(s)) continue; NXMN_LINK.lastIndex = 0;
      const frag = document.createDocumentFragment(); let last = 0, m;
      while ((m = NXMN_LINK.exec(s))) {
        const at = m.index + m[1].length; if (['everyone', 'here'].includes(m[2].toLowerCase())) continue;
        frag.appendChild(document.createTextNode(s.slice(last, at)));
        const a = document.createElement('a'); a.className = 'nxmn'; a.dataset.un = m[2]; a.textContent = '@' + m[2]; a.href = 'javascript:void 0'; frag.appendChild(a);
        last = at + 1 + m[2].length;
      }
      if (!last) continue;
      frag.appendChild(document.createTextNode(s.slice(last))); tn.parentNode.replaceChild(frag, tn);
    }
  }
  const NXMN_SEL = '.sv-txt,.sv-cap,.note-b,.pnote,[class*="note"],.nxmb-txt,.nxmb-cap,.msg,.mcw-b,.mcwb,.post,.pcap,.cap,.caption,.cmt,.comment,.ppv,.ppvcap,.mcw-txt,[class*="caption"],[class*="comment"],[class*="mcw"]';
  let nxmnQ = new Set(), nxmnT = 0;
  const nxmnFlush = () => { nxmnT = 0; const q = [...nxmnQ]; nxmnQ.clear(); for (const n of q) { try { if (n.isConnected) { if (n.matches && n.matches(NXMN_SEL)) nxmnLinkify(n); else n.querySelectorAll && n.querySelectorAll(NXMN_SEL).forEach(nxmnLinkify); } } catch (e) {} } };
  new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) { if (n.nodeType === 1 && !(n.classList && n.classList.contains('nxmn-box'))) { const host = n.closest ? (n.closest(NXMN_SEL) || n) : n; nxmnQ.add(host); } } if (nxmnQ.size && !nxmnT) nxmnT = requestAnimationFrame(nxmnFlush); })
    .observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  document.addEventListener('click', async e => {
    const a = e.target.closest && e.target.closest('a.nxmn'); if (!a) return;
    e.preventDefault(); e.stopPropagation();
    try { const d = await api('/mn/resolve?u=' + encodeURIComponent(a.dataset.un)); profileSheet(d.id); } catch (x) { toast('Can’t open @' + a.dataset.un); }
  }, true);
  // notification "post:ID" opens the post
  if (typeof openNotif === 'function') {
    const o = openNotif;
    window.openNotif = openNotif = function (n) {
      const l = (n && n.link) || '';
      if (l.startsWith('post:')) { const id = +l.slice(5); api('/post/' + id).then(d => openPostSheet(d.post)).catch(x => toast(x.message || 'That post is gone')); return; }
      return o.apply(this, arguments);
    };
  }
  const css = document.createElement('style'); css.textContent = `
  .nxmn{color:#8ea1ff;font-weight:700;text-decoration:none;background:rgba(88,101,242,.16);border-radius:6px;padding:0 3px;cursor:pointer}
  .msg.mine .nxmn{color:#fff;background:rgba(255,255,255,.22)}
  .nxmn-box{position:fixed;z-index:99999;background:var(--bg2,#17171f);border:1px solid rgba(255,255,255,.12);border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.5);max-height:260px;overflow-y:auto;padding:4px}
  .nxmn-it{display:flex;gap:9px;align-items:center;width:100%;background:transparent;border:0;color:var(--text,#fff);padding:7px 8px;border-radius:10px;text-align:left;font:inherit;cursor:pointer}
  .nxmn-it:hover,.nxmn-it:active{background:rgba(255,255,255,.08)}.nxmn-it span{display:flex;flex-direction:column;min-width:0}.nxmn-it small{color:var(--dim,#999);font-size:12px}
  .nxmn-empty{padding:10px 12px;color:var(--dim,#999);font-size:13px}`;
  document.head.appendChild(css);
})();
