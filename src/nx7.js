
'use strict';
/* ================= Nexus 2.7: view-once photos (globals nxvo*) ================= */
(function () {
  const s = document.createElement('style');
  s.textContent = `
.nxvo{display:flex;align-items:center;gap:10px;border:1px solid #ffffff22;background:linear-gradient(135deg,#8B5CF633,#EC489933);color:#fff;border-radius:16px;padding:10px 14px;font-weight:700;font-size:14px;min-width:190px;text-align:left;margin-top:2px}
.nxvo .vi{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#ff3d6e,#EC4899);font-size:15px;font-weight:900;flex:none}
.nxvo small{display:block;font-weight:600;opacity:.7;font-size:12px}
.nxvo.done{background:#ffffff0d;opacity:.75}.nxvo.done .vi{background:#ffffff26}
.nxvo-v{position:fixed;inset:0;z-index:130;background:#000;display:flex;align-items:center;justify-content:center;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.nxvo-v .nxvo-m{width:100%;height:100%;display:flex;align-items:center;justify-content:center}.nxvo-v img{max-width:100%;max-height:100%;object-fit:contain;pointer-events:none;-webkit-user-drag:none}
.nxcv{position:relative;display:block;border:0;padding:0;background:#000;border-radius:16px;overflow:hidden;width:220px;max-width:70vw;aspect-ratio:9/14;margin-top:2px}.nxcv video{width:100%;height:100%;object-fit:cover;pointer-events:none}.nxcv .pl{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:50px;height:50px;border-radius:50%;background:#0008;color:#fff;display:flex;align-items:center;justify-content:center;font-size:20px;backdrop-filter:blur(6px)}.nxcv .du{position:absolute;right:8px;bottom:8px;background:#000a;color:#fff;font-size:11px;font-weight:800;padding:2px 7px;border-radius:999px}
.nxsnap-tag{display:inline-block;margin:2px 0 4px;font-size:11px;font-weight:900;color:#fff;padding:3px 9px;border-radius:999px;background:linear-gradient(135deg,#FACC15,#EC4899 55%,#8B5CF6)}.img.nxsnap{border:2px solid #EC4899}
.nxvo-v .top{position:absolute;top:0;left:0;right:0;display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px;background:linear-gradient(#000b,#0000);color:#fff;font-weight:800}
.nxvo-v .top span{flex:1}
.nxvo-v .note{position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);left:16px;right:16px;text-align:center;color:#fffa;font-size:12px}
.nxvo-seg{display:flex;gap:8px;margin:10px 0}.nxvo-seg button{flex:1;border:1px solid #ffffff22;background:#ffffff10;color:inherit;border-radius:14px;padding:11px 6px;font-weight:800;font-size:13px}
.nxvo-seg button.on{background:linear-gradient(135deg,#8B5CF6,#EC4899);color:#fff;border-color:transparent}
`;
  document.head.appendChild(s);
})();
const nxvoFmt = s => Math.floor(s / 60) + ':' + String(Math.round(s % 60)).padStart(2, '0');
function nxvoState(m) {
  if (m.vo) { if (!m.vo.media) { try { m.vo.media = JSON.parse(m.meta || '{}').media || 'photo'; } catch (e) { m.vo.media = 'photo'; } } return m.vo; }
  let lim = 1, media = 'photo'; try { const j = JSON.parse(m.meta || '{}'); lim = j.vo || 1; media = j.media || 'photo'; } catch (e) {}
  return { lim, left: lim, opened: 0, gone: false, media };
}
function nxvoHtml(m) {
  const v = nxvoState(m);
  if (v.lim >= 9) { // v2.8 camera 'Unlimited': view any time, never downloadable
    const vid9 = v.media === 'video'; if (v.gone) return `<div class="nxvo done"><span class="vi">∞</span><span>${vid9 ? '🎥 Video' : '📷 Photo'} removed<small>Protected camera media</small></span></div>`;
    return `<button type="button" class="nxvo nxvo9" data-vo="${m.id}"><span class="vi">∞</span><span>${vid9 ? '🎥' : '📷'} Tap to view<small>🔒 Camera ${vid9 ? 'video' : 'photo'} · can’t be saved${m.pending ? ' · sending…' : ''}</small></span></button>`;
  } const mine = m.user_id === S.me.id; const L = v.lim === 1 ? '1' : '2'; const vid = v.media === 'video'; const ic = vid ? '🎥' : '📷'; const nm = vid ? 'Video' : 'Photo';
  if (mine) return `<div class="nxvo ${v.opened ? 'done' : ''}"><span class="vi">${L}</span><span>${ic} ${nm}<small>${v.lim === 1 ? 'View once' : 'View 2 times'} · ${m.pending ? 'sending…' : v.opened ? (v.opened >= 2 ? 'Replayed' : 'Opened') : 'Delivered'}</small></span></div>`;
  if (v.left <= 0 || v.gone) return `<div class="nxvo done"><span class="vi">${L}</span><span>${ic} ${v.expired ? 'Expired' : 'Opened'}<small>${v.lim === 1 ? 'View-once ' + nm.toLowerCase() : '2-time ' + nm.toLowerCase()}</small></span></div>`;
  return `<button type="button" class="nxvo" data-vo="${m.id}"><span class="vi">${L}</span><span>${ic} Tap to view<small>${v.lim === 1 ? 'View once' : v.left === 2 ? 'Can view 2 times' : '1 view left'}</small></span></button>`;
}
(function () {
  if (typeof msgHtml !== 'function') return; const orig = msgHtml;
  window.msgHtml = function (m, prev, c) {
    if (!m) return orig.apply(this, arguments);
    let mt = {}; try { mt = m.meta ? JSON.parse(m.meta) : {}; } catch (e) {}
    if (m.kind === 'video' || (m.pending && m.payload && m.payload.kind === 'video' && !m.payload.view_limit)) {
      const src = mt.video || (m.payload && m.payload.video) || ''; const th = mt.thumb || (m.payload && m.payload.thumb) || ''; const dur = mt.dur || (m.payload && m.payload.dur) || 0;
      const h = orig({ ...m, kind: 'text', body: 'NXVOX9', image: '', meta: null }, prev, c);
      return h.replace(/<div class="txt[^"]*">NXVOX9<\/div>/, `<button type="button" class="nxcv" data-cv="${esc(src)}" aria-label="Play video"><video src="${esc(src)}#t=0.1" ${th ? `poster="${esc(th)}"` : ''} muted playsinline preload="metadata"></video><span class="pl">▶</span>${dur ? `<span class="du">${nxvoFmt(dur)}</span>` : ''}</button>`);
    }
    if (m.kind === 'viewonce' || (m.pending && m.payload && m.payload.view_limit)) {
      const mm = m.kind === 'viewonce' ? m : { ...m, user_id: S.me.id, meta: JSON.stringify({ vo: m.payload.view_limit, media: m.payload.kind === 'video' ? 'video' : 'photo' }) };
      const h = orig({ ...m, kind: 'text', body: 'NXVOX9', image: '', meta: null }, prev, c);
      return h.replace(/<div class="txt[^"]*">NXVOX9<\/div>/, nxvoHtml(mm));
    }
    if (mt.snap && m.image) return orig.apply(this, arguments).replace('<img class="img"', '<span class="nxsnap-tag">⚡ ' + (typeof NXC_SNAP_LABEL !== 'undefined' ? NXC_SNAP_LABEL : 'Nex-Snap') + '</span><img class="img nxsnap"');
    return orig.apply(this, arguments);
  };
  if (typeof onEvent === 'function') {
    const oe = onEvent;
    window.onEvent = function (ev, d) {
      if (ev === 'vo') { const c = S.chat; if (c && c.id === d.conv_id) { const m = c.msgs.find(x => x.id === d.id); if (m) { const v = nxvoState(m); m.vo = { ...v, opened: (v.opened || 0) + 1 }; drawMessages(false); } } return; }
      return oe.apply(this, arguments);
    };
  }
})();
async function nxvoOpen(id) {
  const c = S.chat; const m = c && c.msgs.find(x => x.id === id);
  let d; try { d = await api(`/vo/${id}/open`, { body: {} }); } catch (x) { toast(x.message); if (m) { m.vo = { ...nxvoState(m), left: 0 }; drawMessages(false); } return; }
  let url, blobType = '';
  try { const r = await fetch(d.url, { cache: 'no-store', credentials: 'same-origin', headers: S.token ? { authorization: 'Bearer ' + S.token } : {} }); if (!r.ok) throw new Error('This photo is gone'); const bl = await r.blob(); blobType = bl.type; url = URL.createObjectURL(bl); }
  catch (x) { toast(x.message || 'Could not open'); return; }
  const inf9 = d.lim >= 9;
  if (m && !inf9) { m.vo = { ...nxvoState(m), left: d.left }; drawMessages(false); }
  const apk = !!(window.NexusAndroid && window.NexusAndroid.secure);
  if (apk) { try { window.NexusAndroid.secure(true); } catch (e) {} }
  const isVid = /^video\//.test(blobType);
  const el = document.createElement('div'); el.className = 'nxvo-v';
  el.innerHTML = `<div class="top"><button class="nxc-b" data-x aria-label="Close">✕</button><span>${inf9 ? '🔒 Protected · can’t be saved' : '👁 ' + (d.lim === 1 ? 'View once' : d.left > 0 ? '1 more view left' : 'Last view')}</span></div><div class="nxvo-m"></div><div class="note">${apk ? '🔒 Screenshots are blocked' : inf9 ? '⚠️ Screenshots can’t be blocked in a browser (they are blocked in the Nexus app).' : '⚠️ Screenshots can’t be blocked in a browser. If you leave this screen, the sender is told.'}<br>${inf9 ? (isVid ? 'Tap to pause · can’t be saved or forwarded' : 'Can’t be saved or forwarded · tap ✕ to close') : isVid ? 'Plays once · tap to pause' : 'Can’t be saved or forwarded · tap ✕ to close'}</div>`;
  el.querySelector('.nxvo-m').innerHTML = isVid ? '<video autoplay playsinline disablepictureinpicture disableremoteplayback style="max-width:100%;max-height:100vh"></video>' : '<img alt="view-once photo" draggable="false">';
  el.querySelector(isVid ? 'video' : 'img').src = url;
  if (isVid) { const vv = el.querySelector('video'); vv.addEventListener('ended', () => { if (!inf9) close(); }); el.addEventListener('click', e => { if (e.target.closest('[data-x]')) return; vv.paused ? vv.play().catch(() => {}) : vv.pause(); }); vv.play().catch(() => { vv.muted = true; vv.play().catch(() => {}); }); }
  let flagged = false;
  const onVis = () => { if (document.hidden && !flagged) { flagged = true; api(`/vo/${id}/flag`, { body: {} }).catch(() => {}); } };
  const close = () => { document.removeEventListener('visibilitychange', onVis); el.remove(); URL.revokeObjectURL(url); if (apk) { try { window.NexusAndroid.secure(false); } catch (e) {} } };
  el.nxBack = close;
  el.addEventListener('contextmenu', e => e.preventDefault());
  el.querySelector('[data-x]').onclick = close;
  if (!apk && !inf9) document.addEventListener('visibilitychange', onVis);
  el.addEventListener('dragstart', e => e.preventDefault());
  app.appendChild(el);
}
document.addEventListener('click', e => { const b = e.target.closest('[data-vo]'); if (!b) return; e.preventDefault(); e.stopPropagation(); nxvoOpen(+b.dataset.vo); }, true);
(function () { const prev = window.nexusBack; window.nexusBack = function () { const v = document.querySelector('.nxvo-v'); if (v && v.nxBack) { v.nxBack(); return true; } return prev ? prev.apply(this, arguments) : false; }; })();
// chat photo button: camera/gallery -> editor -> choose 1 time / 2 times / Unlimited -> send
async function nxvoUploadSend(chatId, f, lim) {
  if (!S.chat || S.chat.id !== chatId) return toast('Chat closed, photo not sent');
  const up = document.getElementById('upl'); if (up) { up.textContent = 'Uploading photo…'; up.classList.remove('hidden'); }
  try { const url = await uploadImage(f, 1440); await sendMsg(lim ? { image: url, view_limit: lim } : { image: url }); } catch (x) { toast(x.message); }
  document.getElementById('upl')?.classList.add('hidden');
}
async function nxvoChatPhoto() { // v2.8: gallery = normal media (downloadable), no 1x/2x prompt
  if (typeof nxg28GallerySend === 'function') return nxg28GallerySend();
}
new MutationObserver(() => { const b = document.getElementById('cimg'); if (b && !b.nxvo) { b.nxvo = true; b.onclick = e => { e.preventDefault(); nxvoChatPhoto(); }; } }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });

document.addEventListener('click', e => { const b = e.target.closest('[data-cv]'); if (!b) return; e.preventDefault(); e.stopPropagation(); if (typeof nxvPlayerOpen === 'function') nxvPlayerOpen(b.dataset.cv); }, true);
