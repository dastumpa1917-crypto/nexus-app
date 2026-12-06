/* Nexus v40 (NX40AV): 👕 Avatar maker — build a cartoon avatar from simple SVG parts (background, skin, face, eyes, mouth, hair + colour, outfit + colour, accessory).
   Save it as your profile picture or keep it alongside on your profile. Kid-friendly parts only. Namespace NX40AV. */
(function () {
  if (window.NX40AV) return; const AV = window.NX40AV = { cache: {} };
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const tst = m => { try { toast(m); } catch (e) {} };
  const BG = [['#8B5CF6', '#EC4899'], ['#22D3EE', '#3B82F6'], ['#FDE047', '#F97316'], ['#4ADE80', '#14B8A6'], ['#F9A8D4', '#C084FC'], ['#1E293B', '#475569'], ['#FCA5A5', '#FB7185'], ['#A7F3D0', '#BAE6FD']];
  const SKIN = ['#FDE2C8', '#F5C9A0', '#E0A878', '#C68A5A', '#9B6640', '#6B4429'];
  const HAIRC = ['#1F1A17', '#5B3A24', '#A0612E', '#E2B04A', '#D9480F', '#8B5CF6', '#EC4899', '#9CA3AF'];
  const OUTC = ['#3B82F6', '#EF4444', '#22C55E', '#F59E0B', '#8B5CF6', '#111827', '#EC4899', '#F3F4F6'];
  AV.N = { bg: 8, skin: 6, face: 3, eyes: 6, mouth: 5, hair: 8, hairc: 8, outfit: 5, outc: 8, acc: 8 };
  const NAMES = { face: ['Round', 'Oval', 'Soft square'], eyes: ['Normal', 'Happy', 'Wink', 'Sparkle', 'Sleepy', 'Big'], mouth: ['Smile', 'Grin', 'Wow', 'Silly', 'Calm'], hair: ['None', 'Short', 'Spiky', 'Long', 'Bun', 'Curly', 'Ponytail', 'Side part'], outfit: ['T-shirt', 'Hoodie', 'Jersey', 'Jacket', 'Sweater'], acc: ['None', 'Glasses', 'Sunglasses', 'Headphones', 'Cap', 'Star clip', 'Flower', 'Crown'] };
  function shade(hex, k) { const n = parseInt(hex.slice(1), 16); const f = c => Math.max(0, Math.min(255, Math.round(c * k))); return '#' + [f(n >> 16 & 255), f(n >> 8 & 255), f(n & 255)].map(x => x.toString(16).padStart(2, '0')).join(''); }
  AV.svg = function (c, size) {
    const sk = SKIN[c.skin], hc = HAIRC[c.hairc], oc = OUTC[c.outc], bg = BG[c.bg]; const skd = shade(sk, .85), ocd = shade(oc, .8), hcd = shade(hc, .8);
    const face = [`<circle cx="100" cy="92" r="46" fill="${sk}"/>`, `<ellipse cx="100" cy="92" rx="41" ry="50" fill="${sk}"/>`, `<rect x="56" y="46" width="88" height="94" rx="34" fill="${sk}"/>`][c.face];
    const ears = `<circle cx="56" cy="96" r="9" fill="${skd}"/><circle cx="144" cy="96" r="9" fill="${skd}"/>`;
    const eyes = [`<circle cx="83" cy="90" r="5" fill="#1f2937"/><circle cx="117" cy="90" r="5" fill="#1f2937"/><circle cx="85" cy="88" r="1.6" fill="#fff"/><circle cx="119" cy="88" r="1.6" fill="#fff"/>`,
      `<path d="M76 92 Q83 84 90 92" stroke="#1f2937" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M110 92 Q117 84 124 92" stroke="#1f2937" stroke-width="4" fill="none" stroke-linecap="round"/>`,
      `<circle cx="83" cy="90" r="5" fill="#1f2937"/><path d="M110 91 Q117 86 124 91" stroke="#1f2937" stroke-width="4" fill="none" stroke-linecap="round"/>`,
      `<circle cx="83" cy="90" r="7" fill="#1f2937"/><circle cx="117" cy="90" r="7" fill="#1f2937"/><circle cx="86" cy="87" r="2.6" fill="#fff"/><circle cx="120" cy="87" r="2.6" fill="#fff"/><circle cx="81" cy="93" r="1.2" fill="#fff"/><circle cx="115" cy="93" r="1.2" fill="#fff"/>`,
      `<path d="M76 91 L90 91" stroke="#1f2937" stroke-width="4" stroke-linecap="round"/><path d="M110 91 L124 91" stroke="#1f2937" stroke-width="4" stroke-linecap="round"/>`,
      `<ellipse cx="83" cy="90" rx="8" ry="9" fill="#fff"/><ellipse cx="117" cy="90" rx="8" ry="9" fill="#fff"/><circle cx="84" cy="91" r="5" fill="#1f2937"/><circle cx="118" cy="91" r="5" fill="#1f2937"/>`][c.eyes];
    const blush = `<ellipse cx="74" cy="106" rx="7" ry="4" fill="#fb7185" opacity=".35"/><ellipse cx="126" cy="106" rx="7" ry="4" fill="#fb7185" opacity=".35"/>`;
    const mouth = [`<path d="M88 112 Q100 122 112 112" stroke="#7f1d1d" stroke-width="4" fill="none" stroke-linecap="round"/>`,
      `<path d="M86 110 Q100 128 114 110 Z" fill="#7f1d1d"/><path d="M90 111 L110 111 L108 115 L92 115 Z" fill="#fff"/>`,
      `<ellipse cx="100" cy="116" rx="7" ry="8" fill="#7f1d1d"/>`,
      `<path d="M88 111 Q100 121 112 111" stroke="#7f1d1d" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M98 116 Q103 126 108 116 Z" fill="#fb7185"/>`,
      `<path d="M91 114 L109 114" stroke="#7f1d1d" stroke-width="4" stroke-linecap="round"/>`][c.mouth];
    const hairBack = c.hair === 3 ? `<path d="M52 92 Q50 150 70 166 L130 166 Q150 150 148 92 Z" fill="${hcd}"/>` : c.hair === 6 ? `<path d="M140 70 Q172 96 150 140 Q146 112 132 92 Z" fill="${hcd}"/>` : '';
    const hair = ['', `<path d="M56 86 Q54 44 100 42 Q146 44 144 86 Q132 64 100 62 Q70 62 56 86 Z" fill="${hc}"/>`,
      `<path d="M56 84 L62 52 L74 64 L82 40 L94 58 L104 36 L114 58 L126 42 L132 64 L142 54 L144 84 Q128 64 100 62 Q72 64 56 84 Z" fill="${hc}"/>`,
      `<path d="M54 96 Q50 42 100 40 Q150 42 146 96 Q140 66 118 60 Q100 74 78 62 Q60 70 54 96 Z" fill="${hc}"/>`,
      `<circle cx="100" cy="34" r="16" fill="${hc}"/><path d="M56 86 Q54 46 100 44 Q146 46 144 86 Q132 64 100 62 Q70 62 56 86 Z" fill="${hc}"/>`,
      `<g fill="${hc}"><circle cx="64" cy="70" r="13"/><circle cx="80" cy="54" r="14"/><circle cx="100" cy="48" r="15"/><circle cx="120" cy="54" r="14"/><circle cx="136" cy="70" r="13"/><circle cx="58" cy="88" r="9"/><circle cx="142" cy="88" r="9"/></g>`,
      `<path d="M56 86 Q54 44 100 42 Q146 44 144 86 Q130 62 100 62 Q70 62 56 86 Z" fill="${hc}"/><circle cx="140" cy="68" r="7" fill="#f472b6"/>`,
      `<path d="M56 88 Q52 44 104 42 Q148 46 144 84 Q120 70 96 58 Q82 74 56 88 Z" fill="${hc}"/>`][c.hair];
    const neck = `<rect x="88" y="132" width="24" height="18" fill="${skd}"/>`;
    const outfit = [`<path d="M40 200 Q42 150 100 146 Q158 150 160 200 Z" fill="${oc}"/>`,
      `<path d="M38 200 Q40 148 100 144 Q160 148 162 200 Z" fill="${oc}"/><path d="M76 146 Q100 170 124 146" stroke="${ocd}" stroke-width="7" fill="none"/><rect x="96" y="166" width="3" height="22" fill="${ocd}"/><rect x="102" y="166" width="3" height="22" fill="${ocd}"/>`,
      `<path d="M40 200 Q42 150 100 146 Q158 150 160 200 Z" fill="${oc}"/><text x="100" y="190" font-size="30" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">10</text><path d="M84 148 L100 160 L116 148" stroke="#fff" stroke-width="4" fill="none"/>`,
      `<path d="M40 200 Q42 150 100 146 Q158 150 160 200 Z" fill="${oc}"/><path d="M86 148 L100 200 L114 148 Z" fill="#f3f4f6"/><path d="M86 148 L96 176 L84 200 M114 148 L104 176 L116 200" stroke="${ocd}" stroke-width="4" fill="none"/>`,
      `<path d="M40 200 Q42 150 100 146 Q158 150 160 200 Z" fill="${oc}"/><path d="M84 148 Q100 158 116 148" stroke="${ocd}" stroke-width="6" fill="none"/><g stroke="${ocd}" stroke-width="3" opacity=".6"><path d="M56 176 L144 176"/><path d="M50 190 L150 190"/></g>`][c.outfit];
    const acc = ['', `<g fill="none" stroke="#1f2937" stroke-width="3.5"><circle cx="83" cy="90" r="11"/><circle cx="117" cy="90" r="11"/><path d="M94 90 L106 90"/></g>`,
      `<g fill="#111827"><rect x="70" y="82" width="26" height="16" rx="6"/><rect x="104" y="82" width="26" height="16" rx="6"/><rect x="94" y="86" width="12" height="4"/></g><rect x="74" y="85" width="8" height="3" rx="1.5" fill="#fff" opacity=".5"/>`,
      `<path d="M50 96 Q50 40 100 40 Q150 40 150 96" stroke="#111827" stroke-width="7" fill="none"/><rect x="42" y="86" width="16" height="26" rx="7" fill="#ef4444"/><rect x="142" y="86" width="16" height="26" rx="7" fill="#ef4444"/>`,
      `<path d="M54 74 Q56 38 100 38 Q144 38 146 74 Z" fill="${oc}"/><path d="M100 70 L170 74 Q160 84 120 80 Z" fill="${ocd}"/><circle cx="100" cy="40" r="4" fill="${ocd}"/>`,
      `<path d="M136 62 l4 9 10 1 -8 6 3 10 -9 -6 -9 6 3 -10 -8 -6 10 -1z" fill="#facc15" stroke="#f59e0b" stroke-width="1.5"/>`,
      `<g transform="translate(62 62)"><circle r="6" fill="#f472b6"/><circle cx="-8" r="6" fill="#f9a8d4"/><circle cx="8" r="6" fill="#f9a8d4"/><circle cy="-8" r="6" fill="#f9a8d4"/><circle cy="8" r="6" fill="#f9a8d4"/><circle r="4" fill="#fde047"/></g>`,
      `<path d="M70 50 L76 26 L88 42 L100 20 L112 42 L124 26 L130 50 Z" fill="#facc15" stroke="#f59e0b" stroke-width="2"/><circle cx="100" cy="36" r="3.5" fill="#ef4444"/>`][c.acc];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${size || 200}" height="${size || 200}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/>${hairBack}${neck}${outfit}${ears}${face}${blush}${eyes}${mouth}${hair}${acc}</svg>`;
  };
  AV.rand = () => { const c = {}; for (const k in AV.N) c[k] = Math.floor(Math.random() * AV.N[k]); c.acc = Math.random() < .5 ? 0 : c.acc; return c; };
  const TABS = [['bg', '🎨', 'Background'], ['skin', '✋', 'Skin'], ['face', '🙂', 'Face'], ['eyes', '👀', 'Eyes'], ['mouth', '👄', 'Mouth'], ['hair', '💇', 'Hair'], ['hairc', '🖌️', 'Hair colour'], ['outfit', '👕', 'Outfit'], ['outc', '🎽', 'Outfit colour'], ['acc', '🕶️', 'Extras']];
  const css = document.createElement('style');
  css.textContent = `.nx40av{text-align:center}.nx40av .pv{width:200px;height:200px;margin:4px auto 10px;border-radius:50%;overflow:hidden;box-shadow:0 8px 30px #0006}.nx40av .pv svg{display:block}
.nx40av .tabs{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;scrollbar-width:none}.nx40av .tabs::-webkit-scrollbar{display:none}.nx40av .tabs button{flex:none;border:0;border-radius:999px;padding:7px 11px;background:rgba(255,255,255,.08);color:inherit;font:inherit;font-size:13px;font-weight:700;cursor:pointer}.nx40av .tabs button.on{background:linear-gradient(135deg,#8B5CF6,#EC4899);color:#fff}
.nx40av .opts{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-height:220px;overflow:auto;padding:2px}.nx40av .opts button{border:2px solid transparent;border-radius:16px;background:rgba(255,255,255,.05);padding:4px;cursor:pointer;color:inherit;font:inherit;font-size:11px}.nx40av .opts button.on{border-color:#8B5CF6}.nx40av .opts svg{width:100%;height:auto;border-radius:12px;display:block}
.nx40av .sw{width:100%;aspect-ratio:1;border-radius:12px;display:block}.nx40av .act{display:flex;gap:8px;margin-top:12px}.nx40av .act button{flex:1}
.nx40avc{display:inline-flex;align-items:center;gap:8px;margin:6px 6px 0 0;padding:6px 10px 6px 6px;border-radius:999px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);cursor:pointer;color:inherit;font:inherit;font-size:13px;font-weight:700}.nx40avc img{width:30px;height:30px;border-radius:50%}`;
  document.head.appendChild(css);
  function open(start) {
    const c = Object.assign(AV.rand(), start || (AV.cache[S.me.id] && AV.cache[S.me.id].cfg) || {}); let tab = 'hair';
    const v = sheet(`<div class="nx40av"><h2>👕 Avatar maker</h2><div class="pv"></div><div class="tabs">${TABS.map(t => `<button type="button" data-t="${t[0]}">${t[1]} ${t[2]}</button>`).join('')}</div><div class="opts"></div>
      <div class="act"><button class="btn sec" data-a="rand">🎲 Random</button><button class="btn sec" data-a="keep">💾 Just save</button></div><button class="btn" data-a="pfp" style="width:100%;margin-top:8px">✅ Use as profile picture</button></div>`);
    const pv = v.querySelector('.pv'), opts = v.querySelector('.opts');
    const draw = () => { pv.innerHTML = AV.svg(c, 200); v.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === tab));
      const n = AV.N[tab]; let html = '';
      for (let i = 0; i < n; i++) { let inner;
        if (tab === 'bg') inner = `<span class="sw" style="background:linear-gradient(135deg,${BG[i][0]},${BG[i][1]})"></span>`;
        else if (tab === 'skin') inner = `<span class="sw" style="background:${SKIN[i]}"></span>`;
        else if (tab === 'hairc') inner = `<span class="sw" style="background:${HAIRC[i]}"></span>`;
        else if (tab === 'outc') inner = `<span class="sw" style="background:${OUTC[i]}"></span>`;
        else inner = AV.svg({ ...c, [tab]: i }, 80) + (NAMES[tab] ? `<div>${NAMES[tab][i]}</div>` : '');
        html += `<button type="button" data-i="${i}" class="${c[tab] === i ? 'on' : ''}">${inner}</button>`; }
      opts.innerHTML = html; opts.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { c[tab] = +b.dataset.i; draw(); }); };
    v.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
    v.querySelector('[data-a=rand]').onclick = () => { Object.assign(c, AV.rand()); draw(); };
    const save = async (asPfp, btn) => { btn.disabled = true; const old = btn.textContent; btn.textContent = 'Saving…';
      try { const url = await AV.upload(c); const d = await api('/v40/avatar', { body: { cfg: c, url, as_pfp: asPfp } }); AV.cache[S.me.id] = { cfg: d.cfg, url: d.url, at: Date.now() };
        if (asPfp) { S.me.avatar = d.url; try { await sync(true); } catch (e) {} } v.close(); tst(asPfp ? '✅ New profile picture!' : '💾 Avatar saved on your profile'); try { renderTab(); } catch (e) {} }
      catch (e) { tst(e.message); btn.disabled = false; btn.textContent = old; } };
    v.querySelector('[data-a=keep]').onclick = e => save(false, e.currentTarget);
    v.querySelector('[data-a=pfp]').onclick = e => save(true, e.currentTarget);
    draw(); return v;
  }
  AV.open = open;
  AV.png = async function (c) { const svg = AV.svg(c, 512); const im = new Image(); await new Promise((r, j) => { im.onload = r; im.onerror = () => j(new Error("Couldn't draw the avatar")); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
    const cv = document.createElement('canvas'); cv.width = cv.height = 512; cv.getContext('2d').drawImage(im, 0, 0, 512, 512); return await new Promise(r => cv.toBlob(r, 'image/png')); };
  AV.upload = async function (c) { const b = await AV.png(c); const r = await fetch('/api/upload', { method: 'POST', headers: { authorization: 'Bearer ' + (S.token || localStorage.getItem('nx_token')), 'content-type': 'image/png' }, body: b }); const j = await r.json(); if (!j.url) throw new Error(j.error || 'Upload failed'); return j.url; };
  async function get(uid) { const c = AV.cache[uid]; if (c && Date.now() - c.at < 60000) return c; try { const d = await api('/v40/avatar/' + uid); AV.cache[uid] = { ...(d.avatar || {}), none: !d.avatar, at: Date.now() }; } catch (e) { AV.cache[uid] = { none: true, at: Date.now() }; } return AV.cache[uid]; }
  // profile: "👕 Avatar" chip (own: opens the maker; others: shows their avatar when it isn't already their profile picture)
  function paint() {
    if (typeof S === 'undefined' || !S.me) return;
    document.querySelectorAll('.prof-name').forEach(n => {
      const scr = n.closest('.upscroll, .viewer, .sheet, .screen, .scr, #profile, .page') || n.parentElement.parentElement;
      const av = (scr || document).querySelector('.prof-av [data-pv], .prof-banner [data-pv]') || (scr && scr.parentElement && scr.parentElement.querySelector('.prof-av [data-pv], .prof-banner [data-pv]')); if (!av) return;
      const uid = +av.dataset.pv; const mine = uid === S.me.id; const c = AV.cache[uid];
      if (!c || Date.now() - c.at > 60000) { if (!AV['l' + uid]) { AV['l' + uid] = 1; get(uid).then(() => { delete AV['l' + uid]; paint(); }); } if (!c) return; }
      let chip = n.parentElement.querySelector(':scope > .nx40avc');
      const isPfp = c.url && av.innerHTML.includes(c.url);
      const want = mine ? `${c.url ? `<img src="${h(c.url)}" alt="">` : '<span style="font-size:20px;padding-left:4px">👕</span>'}${c.url ? 'Edit my avatar' : 'Make my avatar'}` : (c.url && !isPfp ? `<img src="${h(c.url)}" alt="">Avatar` : '');
      if (!want) { if (chip) chip.remove(); return; }
      if (!chip) { chip = document.createElement('button'); chip.type = 'button'; chip.className = 'nx40avc'; const anchor = n.parentElement.querySelector(':scope > .nx40ps') || n.parentElement.querySelector('.prof-user') || n; anchor.after(chip); chip._h = ''; }
      if (chip._h !== want) { chip._h = want; chip.innerHTML = want; }
      chip.onclick = () => { if (mine) open(); else { const v = sheet(`<div style="text-align:center"><h2>👕 Avatar</h2><img src="${h(c.url)}" alt="" style="width:220px;height:220px;border-radius:50%"></div>`); } };
    });
  }
  AV.paint = paint;
  let mt = 0; new MutationObserver(() => { if (mt) return; mt = setTimeout(() => { mt = 0; try { paint(); } catch (e) {} }, 250); }).observe(document.body, { childList: true, subtree: true });
})();
