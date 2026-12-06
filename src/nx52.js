/* Nexus v40 (NX40AI): 🤖 AI features — 🌐 Translate (message menu), ✨ Catch me up (chat menu), 💬 Smart replies (above the message box in DMs/groups),
   📸 AI captions (post composers), 🧠 "/quiz <topic>" (server side), 🛡️ AI Guard (server side). Everything falls back quietly when AI is busy. Namespace NX40AI. */
(function () {
  if (window.NX40AI) return; const A = window.NX40AI = { rep: {}, repFor: 0 };
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const tst = m => { try { toast(m); } catch (e) {} };
  const css = document.createElement('style');
  css.textContent = `.nx40tr{margin-top:6px;padding:8px 10px;border-radius:12px;background:rgba(139,92,246,.14);border:1px solid rgba(139,92,246,.3);font-size:14px;white-space:pre-wrap}.nx40tr small{display:block;opacity:.7;font-size:11px;margin-bottom:2px}
.nx40sr{display:flex;gap:6px;overflow-x:auto;padding:6px 10px 2px;scrollbar-width:none}.nx40sr::-webkit-scrollbar{display:none}
.nx40sr button{flex:none;border:1px solid rgba(139,92,246,.45);background:rgba(139,92,246,.14);color:inherit;border-radius:999px;padding:6px 12px;font:inherit;font-size:13px;cursor:pointer;white-space:nowrap}
.nx40sr .x{border:0;background:none;opacity:.6;padding:6px}
.nx40cap{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.nx40cap button{border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:inherit;border-radius:12px;padding:7px 10px;font:inherit;font-size:13px;cursor:pointer;text-align:left}
.nx40cap .go{background:linear-gradient(135deg,#8B5CF6,#EC4899);border:0;font-weight:800;color:#fff}
.nx40sum{white-space:pre-wrap;line-height:1.55;font-size:15px}.nx40lang{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.nx40lang button{border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:inherit;border-radius:999px;padding:6px 11px;font:inherit;font-size:13px;cursor:pointer}.nx40lang button.on{background:rgba(139,92,246,.5)}`;
  document.head.appendChild(css);
  const LANGS = [['en', 'English'], ['hi', 'हिन्दी'], ['pa', 'ਪੰਜਾਬੀ'], ['es', 'Español'], ['ko', '한국어'], ['fr', 'Français'], ['ja', '日本語'], ['ta', 'தமிழ்'], ['bn', 'বাংলা'], ['ur', 'اردو']];
  // ---------- 🌐 translate ----------
  async function translate(mid, to) {
    to = to || localStorage.getItem('nx40_tr') || 'en'; const m = (S.chat.msgs || []).find(x => x.id === mid); if (!m) return;
    if (to === 'en' && !localStorage.getItem('nx40_tr') && /^[\x00-\x7F\s\p{Emoji}]*$/u.test(m.body || '')) to = 'hi';
    const el = document.querySelector(`.msg[data-mid="${mid}"] .body`); if (!el) return;
    let box = el.querySelector('.nx40tr'); if (!box) { box = document.createElement('div'); box.className = 'nx40tr'; el.appendChild(box); }
    box.innerHTML = '<small>🌐 Translating…</small>';
    try { const d = await api('/v40/ai/translate', { body: { mid, to } }); if (!d.ok) { box.remove(); return tst(d.error); }
      box.innerHTML = `<small>🌐 ${h((LANGS.find(l => l[0] === d.to) || [0, d.to])[1])} · tap to change</small>${h(d.text)}`;
      box.onclick = () => { const v = sheet(`<h2>🌐 Translate to…</h2><div class="nx40lang">${LANGS.map(l => `<button data-l="${l[0]}" class="${l[0] === d.to ? 'on' : ''}">${l[1]}</button>`).join('')}</div>`);
        v.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { v.close(); localStorage.setItem('nx40_tr', b.dataset.l); translate(mid, b.dataset.l); }); };
    } catch (e) { box.remove(); tst(e.message); }
  }
  A.translate = translate;
  if (typeof msgMenu === 'function') { const o = msgMenu; const nw = function (mid) { const r = o.apply(this, arguments); try { const m = S.chat && (S.chat.msgs || []).find(x => x.id === mid); const v = [...document.querySelectorAll('.veil')].pop(); const g = v && v.querySelector('.mgroup');
      if (m && m.body && m.kind === 'text' && g && !g.querySelector('[data-x=nx40tr]')) { const b = document.createElement('button'); b.className = 'mitem'; b.dataset.x = 'nx40tr'; b.innerHTML = '<span style="font-size:18px">🌐</span><span class="grow">Translate</span>'; b.onclick = () => { try { v.close ? v.close() : v.remove(); } catch (e) {} translate(mid); }; g.prepend(b); } } catch (e) {} return r; };
    try { msgMenu = nw; } catch (e) {} window.msgMenu = nw; }
  // ---------- ✨ catch me up ----------
  async function catchUp() { const cid = S.chat && S.chat.id; if (!cid) return; const v = sheet('<h2>✨ Catch me up</h2><div class="nx40sum">Reading the chat…</div>');
    try { const d = await api('/v40/ai/summary', { body: { conv_id: cid } }); const el = v.querySelector('.nx40sum'); if (!el) return; el.textContent = d.ok ? d.text : (d.error || "AI isn't available right now"); } catch (e) { const el = v.querySelector('.nx40sum'); if (el) el.textContent = e.message; } }
  A.catchUp = catchUp;
  if (typeof chatMenu === 'function') { const o = chatMenu; const nw = function () { const r = o.apply(this, arguments); try { const v = [...document.querySelectorAll('.veil')].pop(); const g = v && v.querySelector('.mgroup');
      if (g && !g.querySelector('[data-x=nx40sum]')) { const b = document.createElement('button'); b.className = 'mitem'; b.dataset.x = 'nx40sum'; b.innerHTML = '<span style="font-size:18px">✨</span><span class="grow">Catch me up (AI summary)</span>'; b.onclick = () => { try { v.close ? v.close() : v.remove(); } catch (e) {} catchUp(); }; g.prepend(b); } } catch (e) {} return r; };
    try { chatMenu = nw; } catch (e) {} window.chatMenu = nw; }
  // ---------- 💬 smart replies ----------
  let srT = 0;
  function smart() {
    if (typeof S === 'undefined' || !S.chat || !S.me) return; const comp = document.getElementById('comp'); if (!comp) return;
    const conv = S.chat.conv; if (!conv || S.chat.server || !['dm', 'group'].includes(conv.type)) return;
    if (localStorage.getItem('nx40_sr') === '0') return;
    const msgs = (S.chat.msgs || []).filter(m => !m.pending); const last = msgs[msgs.length - 1];
    let row = document.querySelector('.nx40sr');
    if (!last || last.user_id === S.me.id || last.kind !== 'text' || Date.now() - last.created_at > 3 * 3600e3) { if (row) row.remove(); return; }
    if (row && +row.dataset.for === last.id) return;
    if (A.repFor === last.id) return; A.repFor = last.id;
    clearTimeout(srT); srT = setTimeout(async () => { const cid = S.chat.id; let reps = A.rep[last.id];
      if (!reps) { try { const d = await api('/v40/ai/replies', { body: { conv_id: cid } }); reps = A.rep[last.id] = d.replies || []; } catch (e) { reps = []; } }
      if (!S.chat || S.chat.id !== cid || !reps.length) return; const c2 = document.getElementById('comp'); if (!c2) return;
      let r = document.querySelector('.nx40sr'); if (!r) { r = document.createElement('div'); r.className = 'nx40sr'; c2.before(r); }
      r.dataset.for = last.id; r.innerHTML = '<span style="align-self:center;font-size:13px">✨</span>' + reps.map((x, i) => `<button data-i="${i}">${h(x)}</button>`).join('') + '<button class="x" data-x aria-label="Hide">✕</button>';
      r.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const ta = document.getElementById('ctext'); if (!ta) return; ta.value = reps[+b.dataset.i]; ta.dispatchEvent(new Event('input', { bubbles: true })); ta.focus(); r.remove(); });
      r.querySelector('[data-x]').onclick = () => r.remove();
    }, 1200);
  }
  A.smart = smart;
  // ---------- 📸 AI captions ----------
  function capButtons() {
    document.querySelectorAll('#ppcap, #pcap, textarea[placeholder*="aption"]').forEach(ta => {
      if (ta.dataset.nx40cap) return; const root = ta.closest('.sheet, .veil, .viewer') || ta.parentElement; const img = root && root.querySelector('img[src^="blob:"], img[alt="preview"]'); if (!img) return;
      ta.dataset.nx40cap = '1'; const box = document.createElement('div'); box.className = 'nx40cap'; box.innerHTML = '<button type="button" class="go">✨ AI caption</button>'; ta.after(box);
      box.querySelector('.go').onclick = async (e) => { const b = e.currentTarget; b.disabled = true; b.textContent = '✨ Thinking…';
        try { const data = await small(img.src); const d = await api('/v40/ai/caption', { body: { data, hint: ta.value.slice(0, 60) } });
          if (!d.ok || !d.captions) { b.textContent = '✨ AI caption'; b.disabled = false; return tst(d.error || "AI isn't available right now"); }
          box.innerHTML = d.captions.map((c, i) => `<button type="button" data-c="${i}">${h(c)}</button>`).join('') + '<button type="button" class="go" data-again>↻</button>';
          box.querySelectorAll('[data-c]').forEach(x => x.onclick = () => { ta.value = d.captions[+x.dataset.c]; ta.dispatchEvent(new Event('input', { bubbles: true })); });
          box.querySelector('[data-again]').onclick = () => { delete ta.dataset.nx40cap; box.remove(); capButtons(); };
        } catch (x) { tst(x.message); b.textContent = '✨ AI caption'; b.disabled = false; } };
    });
  }
  async function small(src) { const im = new Image(); im.crossOrigin = 'anonymous'; await new Promise((r, j) => { im.onload = r; im.onerror = j; im.src = src; }); const k = Math.min(1, 768 / Math.max(im.naturalWidth, im.naturalHeight)); const c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .8); }
  A.small = small;
  let mt = 0; new MutationObserver(() => { if (mt) return; mt = setTimeout(() => { mt = 0; try { smart(); capButtons(); } catch (e) {} }, 300); }).observe(document.body, { childList: true, subtree: true });
})();
