/* Nexus v40 (NX40SNAP): Nex-Snap — 8 new photo filters + sticker packs (word stickers, time/date, animals, food, sports, party) in the photo editor and camera. Namespace NX40SNAP. */
(function () {
  if (window.NX40SNAP) return; const N = window.NX40SNAP = {};
  try {
    if (typeof NXF !== 'undefined' && !NXF.some(f => f.id === 'anime')) NXF.push(
      { id: 'anime', n: 'Anime', f: 'saturate(1.8) contrast(1.22) brightness(1.08)', t: 'rgba(255,120,210,.22)' },
      { id: 'neon', n: 'Neon', f: 'saturate(2) hue-rotate(40deg) contrast(1.25)', t: 'rgba(0,255,210,.28)' },
      { id: 'comic', n: 'Comic', f: 'contrast(1.75) saturate(1.6) brightness(1.08)' },
      { id: 'golden', n: 'Golden hour', f: 'sepia(.35) saturate(1.5) brightness(1.08)', t: 'rgba(255,185,60,.38)' },
      { id: 'frost', n: 'Frost', f: 'saturate(.6) brightness(1.15) contrast(.9) hue-rotate(-20deg)', t: 'rgba(175,220,255,.42)' },
      { id: 'rose', n: 'Rose', f: 'saturate(1.2) brightness(1.06) contrast(.96)', t: 'rgba(255,110,160,.36)' },
      { id: 'matrix', n: 'Matrix', f: 'hue-rotate(80deg) saturate(1.4) contrast(1.2) brightness(.95)', t: 'rgba(0,255,90,.24)' },
      { id: 'mono', n: 'Mono blue', f: 'grayscale(1) contrast(1.1) brightness(1.05)', t: 'rgba(60,110,255,.45)' });
  } catch (e) {}
  const css = document.createElement('style');
  css.textContent = `.nx40sn-chips{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 8px;scrollbar-width:none}.nx40sn-chips::-webkit-scrollbar{display:none}
.nx40sn-chips button{flex:none;border:0;border-radius:999px;padding:7px 12px;background:#ffffff1f;color:#fff;font:inherit;font-weight:700;font-size:13px}
.nx40sn-chips button.on{background:linear-gradient(135deg,#8B5CF6,#EC4899)}
.nx40sn-words{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:4px}.nx40sn-words button{border:0;border-radius:999px;padding:8px 14px;font:inherit;font-weight:800;font-size:15px;cursor:pointer}`;
  document.head.appendChild(css);
  const WORDS = [['LOL 😂', '#FACC15'], ['OMG 😱', '#F472B6'], ['GG 🎮', '#22C55E'], ['BFF 💜', '#A78BFA'], ['Vibes ✨', '#38BDF8'], ['Slay 💅', '#EC4899'], ['No cap 🧢', '#F97316'], ['Mood 😌', '#94A3B8'], ['Exam mode 📚', '#60A5FA'], ['Game on ⚡', '#8B5CF6'], ['Good morning ☀️', '#FDE047'], ['Good night 🌙', '#1E3A8A'], ['Happy birthday 🎂', '#FB7185'], ['Weekend 🎉', '#34D399'], ['Miss you 🥺', '#C084FC'], ['On my way 🏃', '#F59E0B'], ['Nex-Snap ⚡', '#7C3AED']];
  const PACKS = {
    animals: ['🐱', '🐶', '🐼', '🦊', '🐰', '🐻', '🐨', '🐯', '🦁', '🐸', '🐵', '🐧', '🦄', '🐙', '🦋', '🐢', '🐬', '🦖', '🐝', '🐣'],
    food: ['🍕', '🍔', '🍟', '🌮', '🍩', '🍪', '🍦', '🧋', '🍫', '🍿', '🥤', '🍜', '🍣', '🥭', '🍓', '🍉', '🎂', '🧁', '🥞', '🍭'],
    sports: ['⚽', '🏏', '🏀', '🏈', '🎾', '🏸', '🏓', '🥊', '🏆', '🥇', '🎯', '🛹', '🚴', '🏊', '⛹️', '🤸', '🎮', '🕹️', '♟️', '🎳'],
    party: ['🎉', '🎊', '🎈', '🎁', '🥳', '🪩', '✨', '💫', '🌟', '🔥', '💯', '👑', '😎', '🤩', '🫶', '💖', '🌈', '⚡', '🎶', '🎤'],
  };
  const pad = n => String(n).padStart(2, '0');
  function timeSt() { const d = new Date(); let h = d.getHours(); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return [['🕒 ' + h + ':' + pad(d.getMinutes()) + ' ' + ap, '#111827'], ['📅 ' + d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }), '#0EA5E9'], [(d.getHours() < 12 ? '☀️ ' : d.getHours() < 18 ? '🌤️ ' : '🌙 ') + d.toLocaleDateString(undefined, { weekday: 'long' }), '#7C3AED']]; }
  N.WORDS = WORDS; N.PACKS = PACKS;
  N.panel = function (panel, add0) {
    const addSticker = o => add0({ x: .28 + Math.random() * .44, y: .22 + Math.random() * .56, ...o }); // spread new stickers so they don't stack
    const grid = panel.querySelector('.nxe-emo'); if (!grid || panel.querySelector('.nx40sn-chips')) return;
    const orig = grid.innerHTML;
    const chips = document.createElement('div'); chips.className = 'nx40sn-chips';
    const tabs = [['emoji', '😀 Emoji'], ['words', '💬 Words'], ['time', '🕒 Time'], ['animals', '🐾 Animals'], ['food', '🍕 Food'], ['sports', '⚽ Sports'], ['party', '🎉 Party']];
    chips.innerHTML = tabs.map((t, i) => `<button type="button" data-pk="${t[0]}" class="${i ? '' : 'on'}">${t[1]}</button>`).join('');
    panel.insertBefore(chips, grid);
    const box = document.createElement('div'); box.className = 'nx40sn-words'; box.style.display = 'none'; grid.after(box);
    const pill = (list) => { box.innerHTML = list.map((w, i) => `<button type="button" data-wi="${i}" style="background:${w[1]};color:${/#(FACC15|FDE047|34D399|38BDF8|94A3B8|F59E0B|F97316|22C55E)/i.test(w[1]) ? '#111' : '#fff'}">${w[0]}</button>`).join(''); box.querySelectorAll('[data-wi]').forEach(b => b.onclick = () => { const w = list[+b.dataset.wi]; addSticker({ text: w[0], pill: true, col: w[1] }); }); };
    chips.querySelectorAll('[data-pk]').forEach(b => b.onclick = () => {
      chips.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); const k = b.dataset.pk;
      if (k === 'words' || k === 'time') { grid.style.display = 'none'; box.style.display = ''; pill(k === 'words' ? WORDS : timeSt()); return; }
      box.style.display = 'none'; grid.style.display = '';
      grid.innerHTML = k === 'emoji' ? orig : PACKS[k].map(x => `<button data-em="${x}">${x}</button>`).join('');
      grid.querySelectorAll('[data-em]').forEach(e => e.onclick = () => addSticker({ text: e.dataset.em, emoji: true }));
    });
  };
})();
