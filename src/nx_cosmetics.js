/* ==========================================================================
   Nexus Motion Graphics Store & Profile Cosmetic Engine (nx_cosmetics.js)
   30 Pure GPU-Accelerated Motion Graphics (10 Frames, 10 Name Plates, 10 FX)
   - Obsidian Prism Palette (#07070d, #0B0612, #8B5CF6, #E11D48, #F59E0B)
   - Transparent <canvas> engine (DPR <= 2, zero blur() filters, 60fps locked)
   - 2.5s Dramatic Opening Burst -> Smooth Ambient Loop
   - Honors prefers-reduced-motion & IntersectionObserver offscreen pause
   ========================================================================== */
(function () {
  'use strict';
  if (window.NXCosmetics) return;

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const REDUCED_MQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const prefersReduced = () => !!(REDUCED_MQ && REDUCED_MQ.matches);

  /* ==========================================================================
     1. CATALOG: 30 MOTION GRAPHICS (10 Frames, 10 Plates, 10 Profile Effects)
     ========================================================================== */
  const FRAMES = [
    { id: 'obsidian-ember', slot: 'avatar_frame', name: 'Obsidian Ember', rarity: 'rare', rarityLabel: 'Rare', price: 0, desc: 'Orbiting blood-red sparks with a glowing crimson rim pulse.' },
    { id: 'void-lightning', slot: 'avatar_frame', name: 'Void Lightning', rarity: 'epic', rarityLabel: 'Epic', price: 250, desc: 'Crackling electric violet plasma arcs rotating around the avatar.' },
    { id: 'paradox-crown', slot: 'avatar_frame', name: 'Paradox Crown', rarity: 'paradox', rarityLabel: 'PARADOX Exclusive', price: 600, desc: 'Twin counter-rotating violet and gold arcane geometric rings.' },
    { id: 'cyber-sonar', slot: 'avatar_frame', name: 'Cyber Sonar', rarity: 'rare', rarityLabel: 'Rare', price: 0, desc: 'Dual expanding neon violet-crimson radar pulse rings.' },
    { id: 'phantom-eclipse', slot: 'avatar_frame', name: 'Phantom Eclipse', rarity: 'epic', rarityLabel: 'Epic', price: 350, desc: 'Dark solar-eclipse halo with rotating violet corona flares.' },
    { id: 'crimson-katana', slot: 'avatar_frame', name: 'Crimson Katana', rarity: 'mythic', rarityLabel: 'Mythic', price: 500, desc: 'Sharp twin crescent slash trails spinning around the border.' },
    { id: 'starlight-orbit', slot: 'avatar_frame', name: 'Starlight Orbit', rarity: 'rare', rarityLabel: 'Rare', price: 200, desc: 'Three glowing micro-comets orbiting on tilted elliptical paths.' },
    { id: 'glitch-matrix', slot: 'avatar_frame', name: 'Glitch Matrix', rarity: 'epic', rarityLabel: 'Epic', price: 300, desc: 'Crisp RGB violet and crimson digital slice jitter & scan ring.' },
    { id: 'sakura-drift', slot: 'avatar_frame', name: 'Sakura Drift', rarity: 'rare', rarityLabel: 'Rare', price: 220, desc: 'Floating crimson-violet petals circling the avatar frame.' },
    { id: 'abyssal-fire', slot: 'avatar_frame', name: 'Abyssal Fire', rarity: 'mythic', rarityLabel: 'Mythic', price: 550, desc: 'Rising stylized dark-violet and blood-red flame licks.' }
  ];

  const PLATES = [
    { id: 'nebula-flow', slot: 'name_plate', name: 'Nebula Flow', rarity: 'rare', rarityLabel: 'Rare', price: 0, desc: 'Flowing violet-to-crimson aurora gradient with drifting stars.' },
    { id: 'cyber-grid', slot: 'name_plate', name: 'Cyber Grid', rarity: 'epic', rarityLabel: 'Epic', price: 280, desc: 'Perspective neon violet grid lines scrolling smoothly under the name.' },
    { id: 'blood-moon', slot: 'name_plate', name: 'Blood Moon', rarity: 'epic', rarityLabel: 'Epic', price: 320, desc: 'Deep obsidian plate with a pulsing crimson moon glow and mist.' },
    { id: 'electric-surge', slot: 'name_plate', name: 'Electric Surge', rarity: 'mythic', rarityLabel: 'Mythic', price: 480, desc: 'Animated lightning vein filaments branching across the plate.' },
    { id: 'royal-paradox', slot: 'name_plate', name: 'Royal Paradox', rarity: 'paradox', rarityLabel: 'PARADOX Exclusive', price: 650, desc: 'Obsidian plate with shimmering gold & violet metallic border sweep.' },
    { id: 'matrix-rain', slot: 'name_plate', name: 'Matrix Rain', rarity: 'rare', rarityLabel: 'Rare', price: 200, desc: 'Subtle falling violet and crimson binary glyphs behind the name.' },
    { id: 'prism-shatter', slot: 'name_plate', name: 'Prism Shatter', rarity: 'epic', rarityLabel: 'Epic', price: 340, desc: 'Floating translucent geometric glass shards with specular glint.' },
    { id: 'ember-forge', slot: 'name_plate', name: 'Ember Forge', rarity: 'rare', rarityLabel: 'Rare', price: 0, desc: 'Glowing coal-bed embers rising softly behind your handle.' },
    { id: 'phantom-wave', slot: 'name_plate', name: 'Phantom Wave', rarity: 'epic', rarityLabel: 'Epic', price: 290, desc: 'Harmonic sine-wave ribbons oscillating across the nameplate.' },
    { id: 'midnight-rain', slot: 'name_plate', name: 'Midnight Rain', rarity: 'mythic', rarityLabel: 'Mythic', price: 420, desc: 'Diagonal neon violet rain streaks with soft ripple reflections.' }
  ];

  const EFFECTS = [
    { id: 'crimson-ash-storm', slot: 'profile_effect', name: 'Crimson Ash Storm', rarity: 'rare', rarityLabel: 'Rare', price: 0, desc: 'Swirling blood-red embers and ash rising across the profile.' },
    { id: 'void-starfall', slot: 'profile_effect', name: 'Void Starfall', rarity: 'epic', rarityLabel: 'Epic', price: 320, desc: 'Diagonal shooting violet meteors and twinkling deep-space starfield.' },
    { id: 'paradox-singularity', slot: 'profile_effect', name: 'Paradox Singularity', rarity: 'paradox', rarityLabel: 'PARADOX Exclusive', price: 750, desc: 'Expanding violet-crimson shockwave ring followed by orbiting motes.' },
    { id: 'cyber-matrix-cascade', slot: 'profile_effect', name: 'Cyber Matrix Cascade', rarity: 'epic', rarityLabel: 'Epic', price: 360, desc: 'Falling digital violet and crimson code streams across the banner.' },
    { id: 'obsidian-aurora', slot: 'profile_effect', name: 'Obsidian Aurora', rarity: 'mythic', rarityLabel: 'Mythic', price: 520, desc: 'Flowing silk-wave ribbons in #8B5CF6 violet and #E11D48 red.' },
    { id: 'lightning-tempest', slot: 'profile_effect', name: 'Lightning Tempest', rarity: 'mythic', rarityLabel: 'Mythic', price: 580, desc: 'Periodic branching violet lightning bolts flashing across the banner.' },
    { id: 'crimson-petals', slot: 'profile_effect', name: 'Crimson Petals', rarity: 'rare', rarityLabel: 'Rare', price: 0, desc: 'Wind-swept dark-crimson petals drifting diagonally across the card.' },
    { id: 'prism-holo-beam', slot: 'profile_effect', name: 'Prism Holo Beam', rarity: 'epic', rarityLabel: 'Epic', price: 380, desc: 'Sweeping diagonal holographic light beams and floating prism dust.' },
    { id: 'abyssal-portal', slot: 'profile_effect', name: 'Abyssal Portal', rarity: 'paradox', rarityLabel: 'PARADOX Exclusive', price: 700, desc: 'Concentric rotating arcane rings behind the profile header.' },
    { id: 'neon-pulse-grid', slot: 'profile_effect', name: 'Neon Pulse Grid', rarity: 'epic', rarityLabel: 'Epic', price: 350, desc: 'Rhythmic equalizer & grid pulse radiating outward from your PFP.' }
  ];

  const ALL_ITEMS = [...FRAMES, ...PLATES, ...EFFECTS];
  const ITEM_BY_ID = new Map(ALL_ITEMS.map(it => [it.id, it]));
  const DEFAULT_OWNED = ALL_ITEMS.filter(it => it.price === 0).map(it => it.id);

  /* ==========================================================================
     2. STORAGE, UNLOCK WALLET & SUPABASE SYNC
     ========================================================================== */
  function myKeyBase() {
    const me = (typeof S !== 'undefined' && S.me) ? S.me : null;
    return (me && (me._uuid || me.id)) ? String(me._uuid || me.id) : 'guest';
  }
  function lsGet(k, def) {
    try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch { return def; }
  }
  function lsSet(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
  }

  function getWallet() {
    const k = 'nxc_wallet_' + myKeyBase();
    const w = lsGet(k, null);
    if (w && typeof w.bal === 'number' && Array.isArray(w.owned)) {
      const mergedOwned = [...new Set([...DEFAULT_OWNED, ...w.owned])];
      return { bal: w.bal, owned: mergedOwned, lastBonus: w.lastBonus || 0 };
    }
    const init = { bal: 3000, owned: [...DEFAULT_OWNED], lastBonus: 0 };
    lsSet(k, init);
    return init;
  }
  function saveWallet(w) {
    lsSet('nxc_wallet_' + myKeyBase(), w);
  }

  function getMyLocalEquip() {
    const raw = lsGet('nxc_equip_' + myKeyBase(), null) || {};
    return {
      avatar_frame: String(raw.avatar_frame || ''),
      name_plate: String(raw.name_plate || ''),
      profile_effect: String(raw.profile_effect || '')
    };
  }
  function saveMyLocalEquip(eq) {
    lsSet('nxc_equip_' + myKeyBase(), eq);
  }

  function resolveUserObj(uid) {
    const id = Number(uid);
    if (!id) return null;
    if (typeof S !== 'undefined' && S.me && Number(S.me.id) === id) return S.me;
    if (window.NXSB && typeof window.NXSB.profileById === 'function') {
      const p = window.NXSB.profileById(id);
      if (p) return p;
    }
    if (typeof S !== 'undefined') {
      if (Array.isArray(S.convs)) {
        for (const c of S.convs) {
          const m = (c.members || []).find(x => Number(x.id) === id);
          if (m) return m;
        }
      }
      if (S.friends && Array.isArray(S.friends.friends)) {
        const f = S.friends.friends.find(x => Number(x.id) === id);
        if (f) return f;
      }
      if (S.chat && S.chat.users && S.chat.users[id]) return S.chat.users[id];
    }
    if (typeof mcwS !== 'undefined' && Array.isArray(mcwS.list)) {
      const p = mcwS.list.find(x => x.user && Number(x.user.id) === id);
      if (p) return p.user;
    }
    return null;
  }

  function getEquippedForUser(uOrId) {
    const u = (typeof uOrId === 'object' && uOrId) ? uOrId : resolveUserObj(uOrId);
    const isMe = u && typeof S !== 'undefined' && S.me && Number(u.id) === Number(S.me.id);
    if (isMe || (typeof uOrId !== 'object' && typeof S !== 'undefined' && S.me && Number(uOrId) === Number(S.me.id))) {
      const local = getMyLocalEquip();
      const meCos = (S.me && S.me.cosmetics) || S.me || {};
      return {
        avatar_frame: local.avatar_frame || meCos.avatar_frame || '',
        name_plate: local.name_plate || meCos.name_plate || '',
        profile_effect: local.profile_effect || meCos.profile_effect || ''
      };
    }
    if (!u) return { avatar_frame: '', name_plate: '', profile_effect: '' };
    const cos = u.cosmetics && typeof u.cosmetics === 'object' ? u.cosmetics : {};
    return {
      avatar_frame: String(u.avatar_frame || cos.avatar_frame || ''),
      name_plate: String(u.name_plate || cos.name_plate || ''),
      profile_effect: String(u.profile_effect || cos.profile_effect || '')
    };
  }

  async function persistEquip(slot, itemId) {
    const eq = getMyLocalEquip();
    eq[slot] = itemId || '';
    saveMyLocalEquip(eq);
    if (typeof S !== 'undefined' && S.me) {
      S.me[slot] = eq[slot];
      S.me.cosmetics = { ...(S.me.cosmetics || {}), ...eq };
    }
    scheduleDecorate(true);
    if (window.NXSB && typeof window.NXSB.updateCosmetics === 'function') {
      try { await window.NXSB.updateCosmetics(eq); } catch {}
    }
    try { navigator.vibrate && navigator.vibrate(12); } catch {}
    return eq;
  }

  function unlockItem(id) {
    const it = ITEM_BY_ID.get(id);
    if (!it) return false;
    const w = getWallet();
    if (!w.owned.includes(id)) {
      if (w.bal < it.price) {
        if (typeof toast === 'function') toast(`Need ${it.price - w.bal} more Parabits — tap + Claim Bonus above!`);
        return false;
      }
      w.bal -= it.price;
      w.owned.push(id);
      saveWallet(w);
    }
    return true;
  }

  /* ==========================================================================
     3. ANIMATED SVG GENERATORS: 10 AVATAR FRAMES & 10 NAME PLATES
     ========================================================================== */
  function renderFrameMarkup(frameId) {
    const fid = frameId.replace(/[^a-z0-9-]/g, '');
    let svgInner = '';
    switch (fid) {
      case 'obsidian-ember':
        svgInner = `
          <defs>
            <linearGradient id="nxcg-oe" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#E11D48"/>
              <stop offset="50%" stop-color="#F59E0B"/>
              <stop offset="100%" stop-color="#8B5CF6"/>
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="46" fill="none" stroke="url(#nxcg-oe)" stroke-width="3.2" class="nxc-pulse"/>
          <g class="nxc-spin-cw" style="--nxc-dur:5.5s">
            <circle cx="60" cy="11" r="3.2" fill="#E11D48"/>
            <circle cx="105" cy="60" r="2.6" fill="#F59E0B"/>
            <circle cx="60" cy="109" r="3" fill="#E11D48"/>
            <circle cx="14" cy="48" r="2.2" fill="#FDA4AF"/>
            <path d="M26 23 A45 45 0 0 1 62 15" fill="none" stroke="#E11D48" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M94 97 A45 45 0 0 1 58 105" fill="none" stroke="#F59E0B" stroke-width="2" stroke-linecap="round"/>
          </g>`;
        break;
      case 'void-lightning':
        svgInner = `
          <circle cx="60" cy="60" r="45.5" fill="none" stroke="#8B5CF6" stroke-width="2.6" stroke-opacity="0.7"/>
          <g class="nxc-spin-cw nxc-flicker" style="--nxc-dur:3.4s">
            <path d="M58 11 L64 21 L56 26 L63 34" fill="none" stroke="#C4B5FD" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M107 58 L97 63 L94 55 L86 60" fill="none" stroke="#8B5CF6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M62 108 L55 99 L63 95 L57 86" fill="none" stroke="#E11D48" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M13 62 L22 57 L26 65 L34 59" fill="none" stroke="#DDD6FE" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          </g>`;
        break;
      case 'paradox-crown':
        svgInner = `
          <g class="nxc-spin-cw" style="--nxc-dur:10s">
            <polygon points="60,8 96,24 112,60 96,96 60,112 24,96 8,60 24,24" fill="none" stroke="#F59E0B" stroke-width="1.8" stroke-opacity="0.85"/>
            <circle cx="60" cy="8" r="2.8" fill="#FDE68A"/>
            <circle cx="112" cy="60" r="2.8" fill="#FDE68A"/>
            <circle cx="60" cy="112" r="2.8" fill="#FDE68A"/>
            <circle cx="8" cy="60" r="2.8" fill="#FDE68A"/>
          </g>
          <g class="nxc-spin-ccw" style="--nxc-dur:7s">
            <circle cx="60" cy="60" r="45" fill="none" stroke="#8B5CF6" stroke-width="2.6" stroke-dasharray="14 6"/>
            <polygon points="60,11 66,19 54,19" fill="#F59E0B"/>
          </g>`;
        break;
      case 'cyber-sonar':
        svgInner = `
          <circle cx="60" cy="60" r="45" fill="none" stroke="#8B5CF6" stroke-width="2.5"/>
          <circle cx="60" cy="60" r="46" fill="none" stroke="#8B5CF6" class="nxc-sonar-1"/>
          <circle cx="60" cy="60" r="46" fill="none" stroke="#E11D48" class="nxc-sonar-2"/>`;
        break;
      case 'phantom-eclipse':
        svgInner = `
          <defs>
            <linearGradient id="nxcg-pe" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#8B5CF6"/>
              <stop offset="65%" stop-color="#0B0612"/>
              <stop offset="100%" stop-color="#E11D48"/>
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="47" fill="none" stroke="#07070d" stroke-width="5.5"/>
          <g class="nxc-spin-cw" style="--nxc-dur:6s">
            <circle cx="60" cy="60" r="46" fill="none" stroke="url(#nxcg-pe)" stroke-width="3.2"/>
            <path d="M18 42 A46 46 0 0 1 76 16" fill="none" stroke="#C4B5FD" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M98 84 A46 46 0 0 1 45 103" fill="none" stroke="#E11D48" stroke-width="2" stroke-linecap="round"/>
          </g>`;
        break;
      case 'crimson-katana':
        svgInner = `
          <circle cx="60" cy="60" r="45" fill="none" stroke="#1b0a18" stroke-width="3"/>
          <g class="nxc-spin-cw" style="--nxc-dur:2.6s">
            <path d="M22 28 C44 8, 82 10, 99 34 C82 20, 48 18, 22 28 Z" fill="#E11D48"/>
            <path d="M98 92 C76 112, 38 110, 21 86 C38 100, 72 102, 98 92 Z" fill="#F43F5E"/>
            <path d="M32 22 C49 12, 74 12, 90 25" fill="none" stroke="#FECDD3" stroke-width="1.3" stroke-linecap="round"/>
            <path d="M88 98 C71 108, 46 108, 30 95" fill="none" stroke="#C4B5FD" stroke-width="1.3" stroke-linecap="round"/>
          </g>`;
        break;
      case 'starlight-orbit':
        svgInner = `
          <circle cx="60" cy="60" r="45" fill="none" stroke="rgba(139,92,246,0.45)" stroke-width="1.6"/>
          <g class="nxc-spin-cw" style="--nxc-dur:4.8s">
            <ellipse cx="60" cy="60" rx="52" ry="30" fill="none" stroke="#8B5CF6" stroke-opacity="0.55" stroke-width="1.4" transform="rotate(-24 60 60)"/>
            <circle cx="106" cy="39" r="3.4" fill="#F59E0B"/>
          </g>
          <g class="nxc-spin-ccw" style="--nxc-dur:6.2s">
            <ellipse cx="60" cy="60" rx="52" ry="28" fill="none" stroke="#E11D48" stroke-opacity="0.55" stroke-width="1.4" transform="rotate(32 60 60)"/>
            <circle cx="15" cy="34" r="3" fill="#C4B5FD"/>
            <circle cx="103" cy="84" r="2.8" fill="#FB7185"/>
          </g>`;
        break;
      case 'glitch-matrix':
        svgInner = `
          <circle cx="60" cy="60" r="45" fill="none" stroke="#8B5CF6" stroke-width="2.2" stroke-dasharray="9 3 4 3"/>
          <g class="nxc-glitch-ring">
            <rect x="8" y="28" width="16" height="3" rx="1.5" fill="#E11D48"/>
            <rect x="94" y="42" width="18" height="3" rx="1.5" fill="#8B5CF6"/>
            <rect x="12" y="80" width="14" height="2.6" rx="1.3" fill="#A78BFA"/>
            <rect x="90" y="88" width="16" height="2.8" rx="1.4" fill="#F43F5E"/>
            <circle cx="60" cy="60" r="48" fill="none" stroke="#E11D48" stroke-width="1.4" stroke-dasharray="16 24"/>
          </g>`;
        break;
      case 'sakura-drift':
        svgInner = `
          <circle cx="60" cy="60" r="45" fill="none" stroke="rgba(225,29,72,0.55)" stroke-width="2"/>
          <g class="nxc-spin-cw" style="--nxc-dur:9s">
            <path d="M58 10 C64 6, 67 14, 60 18 C53 14, 54 6, 58 10 Z" fill="#FB7185"/>
            <path d="M104 42 C110 40, 110 49, 102 50 C98 46, 100 41, 104 42 Z" fill="#C4B5FD"/>
            <path d="M84 102 C90 102, 88 110, 81 109 C78 104, 80 100, 84 102 Z" fill="#E11D48"/>
            <path d="M26 96 C32 96, 30 104, 23 103 C20 98, 22 94, 26 96 Z" fill="#A78BFA"/>
            <path d="M16 40 C22 38, 22 47, 14 48 C10 44, 12 39, 16 40 Z" fill="#FDA4AF"/>
          </g>`;
        break;
      case 'abyssal-fire':
      default:
        svgInner = `
          <defs>
            <linearGradient id="nxcg-af" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stop-color="#E11D48"/>
              <stop offset="55%" stop-color="#8B5CF6"/>
              <stop offset="100%" stop-color="#F59E0B"/>
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="45.5" fill="none" stroke="url(#nxcg-af)" stroke-width="3.2"/>
          <g class="nxc-bob" style="--nxc-dur:1.3s">
            <path d="M40 16 C43 7, 50 11, 48 18 Z" fill="#E11D48"/>
            <path d="M59 13 C62 3, 69 7, 67 16 Z" fill="#8B5CF6"/>
            <path d="M77 17 C82 9, 88 14, 83 22 Z" fill="#F59E0B"/>
            <path d="M19 42 C11 36, 16 28, 23 35 Z" fill="#8B5CF6"/>
            <path d="M101 44 C109 36, 105 27, 97 36 Z" fill="#E11D48"/>
            <path d="M22 88 C13 85, 14 76, 23 79 Z" fill="#E11D48"/>
            <path d="M98 88 C107 85, 106 76, 97 79 Z" fill="#8B5CF6"/>
          </g>`;
        break;
    }
    return `<svg viewBox="0 0 120 120" aria-hidden="true">${svgInner}</svg>`;
  }

  function renderPlateBg(plateId) {
    const pid = plateId.replace(/[^a-z0-9-]/g, '');
    let svg = '';
    switch (pid) {
      case 'nebula-flow':
        svg = `<svg viewBox="0 0 240 44" preserveAspectRatio="none" aria-hidden="true">
          <g class="nxc-scroll-x" style="--nxc-dur:7s">
            <circle cx="28" cy="14" r="1.4" fill="#fff"/><circle cx="74" cy="30" r="1.1" fill="#FDE68A"/>
            <circle cx="132" cy="11" r="1.6" fill="#DDD6FE"/><circle cx="188" cy="26" r="1.2" fill="#FDA4AF"/>
            <circle cx="268" cy="14" r="1.4" fill="#fff"/><circle cx="314" cy="30" r="1.1" fill="#FDE68A"/>
            <circle cx="372" cy="11" r="1.6" fill="#DDD6FE"/><circle cx="428" cy="26" r="1.2" fill="#FDA4AF"/>
          </g>
        </svg>`;
        break;
      case 'cyber-grid':
        svg = `<svg viewBox="0 0 240 44" preserveAspectRatio="none" aria-hidden="true">
          <g class="nxc-scroll-x" style="--nxc-dur:3.8s" stroke="#8B5CF6" stroke-opacity="0.45" stroke-width="1">
            <line x1="0" y1="14" x2="480" y2="14"/><line x1="0" y1="28" x2="480" y2="28"/>
            <path d="M0 44 L24 0 M40 44 L64 0 M80 44 L104 0 M120 44 L144 0 M160 44 L184 0 M200 44 L224 0 M240 44 L264 0 M280 44 L304 0 M320 44 L344 0 M360 44 L384 0 M400 44 L424 0 M440 44 L464 0"/>
          </g>
        </svg>`;
        break;
      case 'blood-moon':
        svg = `<svg viewBox="0 0 240 44" preserveAspectRatio="none" aria-hidden="true">
          <circle cx="204" cy="22" r="15" fill="#E11D48" fill-opacity="0.55" class="nxc-pulse"/>
          <circle cx="204" cy="22" r="10" fill="#FB7185" fill-opacity="0.45"/>
          <g class="nxc-scroll-x" style="--nxc-dur:8s">
            <rect x="0" y="28" width="140" height="10" rx="5" fill="#8B5CF6" fill-opacity="0.22"/>
            <rect x="180" y="31" width="120" height="8" rx="4" fill="#E11D48" fill-opacity="0.24"/>
          </g>
        </svg>`;
        break;
      case 'electric-surge':
        svg = `<svg viewBox="0 0 240 44" preserveAspectRatio="none" aria-hidden="true">
          <g class="nxc-flicker" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M8 22 L38 14 L52 28 L94 12 L120 26 L168 14 L204 26 L234 17" stroke="#A78BFA" stroke-width="1.8"/>
            <path d="M22 34 L66 20 L84 31 L142 9 L176 28 L220 12" stroke="#E11D48" stroke-width="1.3" stroke-opacity="0.8"/>
          </g>
        </svg>`;
        break;
      case 'royal-paradox':
        svg = `<svg viewBox="0 0 240 44" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="nxc-rp-sh" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="transparent"/>
              <stop offset="50%" stop-color="#F59E0B" stop-opacity="0.48"/>
              <stop offset="100%" stop-color="transparent"/>
            </linearGradient>
          </defs>
          <rect x="-80" y="0" width="90" height="44" fill="url(#nxc-rp-sh)" class="nxc-glint-sweep"/>
          <polygon points="18,22 22,17 26,22 22,27" fill="#F59E0B" fill-opacity="0.7"/>
          <polygon points="214,22 218,17 222,22 218,27" fill="#A78BFA" fill-opacity="0.8"/>
        </svg>`;
        break;
      case 'matrix-rain':
        svg = `<svg viewBox="0 0 240 44" preserveAspectRatio="none" aria-hidden="true">
          <g class="nxc-scroll-y" style="--nxc-dur:2.4s" font-family="monospace" font-size="9" font-weight="700">
            <text x="14" y="14" fill="#8B5CF6">101</text><text x="48" y="34" fill="#E11D48">011</text>
            <text x="86" y="20" fill="#A78BFA">110</text><text x="128" y="36" fill="#E11D48">001</text>
            <text x="168" y="16" fill="#8B5CF6">101</text><text x="206" y="32" fill="#A78BFA">010</text>
          </g>
        </svg>`;
        break;
      case 'prism-shatter':
        svg = `<svg viewBox="0 0 240 44" preserveAspectRatio="none" aria-hidden="true">
          <g class="nxc-bob" style="--nxc-dur:2.8s">
            <polygon points="12,38 34,8 52,32" fill="#8B5CF6" fill-opacity="0.28" stroke="#C4B5FD" stroke-opacity="0.45" stroke-width="0.8"/>
            <polygon points="94,40 120,6 146,36" fill="#E11D48" fill-opacity="0.22" stroke="#FDA4AF" stroke-opacity="0.4" stroke-width="0.8"/>
            <polygon points="178,36 202,8 228,38" fill="#8B5CF6" fill-opacity="0.3" stroke="#F59E0B" stroke-opacity="0.4" stroke-width="0.8"/>
          </g>
        </svg>`;
        break;
      case 'ember-forge':
        svg = `<svg viewBox="0 0 240 44" preserveAspectRatio="none" aria-hidden="true">
          <g class="nxc-bob" style="--nxc-dur:1.5s">
            <circle cx="24" cy="32" r="2.2" fill="#E11D48"/><circle cx="64" cy="24" r="1.8" fill="#F59E0B"/>
            <circle cx="106" cy="35" r="2.4" fill="#FB7185"/><circle cx="148" cy="22" r="1.6" fill="#FDE68A"/>
            <circle cx="188" cy="31" r="2.2" fill="#E11D48"/><circle cx="220" cy="20" r="1.7" fill="#F59E0B"/>
          </g>
        </svg>`;
        break;
      case 'phantom-wave':
        svg = `<svg viewBox="0 0 240 44" preserveAspectRatio="none" aria-hidden="true">
          <g class="nxc-scroll-x" style="--nxc-dur:4s" fill="none">
            <path d="M0 24 Q30 8 60 24 T120 24 T180 24 T240 24 T300 24 T360 24 T420 24 T480 24" stroke="#8B5CF6" stroke-width="2" stroke-opacity="0.7"/>
            <path d="M0 28 Q30 40 60 28 T120 28 T180 28 T240 28 T300 28 T360 28 T420 28 T480 28" stroke="#E11D48" stroke-width="1.5" stroke-opacity="0.6"/>
          </g>
        </svg>`;
        break;
      case 'midnight-rain':
      default:
        svg = `<svg viewBox="0 0 240 44" preserveAspectRatio="none" aria-hidden="true">
          <g class="nxc-scroll-y" style="--nxc-dur:1.4s" stroke-linecap="round">
            <line x1="28" y1="2" x2="18" y2="20" stroke="#A78BFA" stroke-width="1.6"/>
            <line x1="72" y1="14" x2="62" y2="34" stroke="#8B5CF6" stroke-width="1.4"/>
            <line x1="120" y1="4" x2="110" y2="24" stroke="#E11D48" stroke-width="1.4"/>
            <line x1="168" y1="12" x2="158" y2="32" stroke="#C4B5FD" stroke-width="1.6"/>
            <line x1="214" y1="6" x2="204" y2="26" stroke="#8B5CF6" stroke-width="1.5"/>
          </g>
        </svg>`;
        break;
    }
    return `<span class="nxc-plate-bg" aria-hidden="true">${svg}</span>`;
  }

  /* ==========================================================================
     4. CENTRAL 60FPS HTML5 <CANVAS> ENGINE (DPR <= 2, ZERO BLUR(), 2.5s BURST)
     ========================================================================== */
  const activeCanvases = new Set();
  const visibleCanvases = new Set();
  let mainRaf = 0;
  let canvasIO = null;

  function ensureCanvasIO() {
    if (canvasIO || !('IntersectionObserver' in window)) return;
    canvasIO = new IntersectionObserver(entries => {
      for (const e of entries) {
        const inst = e.target._nxcInst;
        if (!inst) continue;
        if (e.isIntersecting) {
          visibleCanvases.add(inst);
          ensureLoop();
        } else {
          visibleCanvases.delete(inst);
        }
      }
    }, { rootMargin: '60px' });
  }

  function createParticles(effectId, isCompact) {
    const countScale = isCompact ? 0.55 : 1;
    const n = k => Math.max(6, Math.round(k * countScale));
    const arr = [];
    if (effectId === 'crimson-ash-storm' || effectId === 'crimson-petals') {
      for (let i = 0; i < n(28); i++) {
        arr.push({
          x: Math.random(), y: Math.random(),
          vx: (Math.random() - 0.35) * 0.14,
          vy: effectId === 'crimson-petals' ? (0.09 + Math.random() * 0.14) : -(0.10 + Math.random() * 0.18),
          sz: 2 + Math.random() * 4.5,
          rot: Math.random() * 6.28,
          vr: (Math.random() - 0.5) * 2.4,
          c: i % 4 === 0 ? '#F59E0B' : (i % 3 === 0 ? '#FB7185' : '#E11D48'),
          a: 0.45 + Math.random() * 0.5
        });
      }
    } else if (effectId === 'void-starfall') {
      for (let i = 0; i < n(22); i++) {
        arr.push({ x: Math.random(), y: Math.random(), r: 0.9 + Math.random() * 1.4, ph: Math.random() * 6.28 });
      }
      for (let i = 0; i < n(6); i++) {
        arr.push({ meteor: true, x: 0.3 + Math.random() * 0.9, y: -0.1 - Math.random() * 0.4, sp: 0.45 + Math.random() * 0.35, len: 34 + Math.random() * 38, c: i % 2 ? '#8B5CF6' : '#E11D48' });
      }
    } else if (effectId === 'cyber-matrix-cascade') {
      const cols = n(18);
      for (let i = 0; i < cols; i++) {
        arr.push({ x: (i + 0.5) / cols, y: Math.random(), sp: 0.25 + Math.random() * 0.35, len: 4 + (i % 4), red: i % 4 === 0 });
      }
    } else if (effectId === 'paradox-singularity' || effectId === 'abyssal-portal') {
      for (let i = 0; i < n(24); i++) {
        arr.push({ ang: Math.random() * 6.28, rad: 0.12 + Math.random() * 0.36, sp: (0.4 + Math.random() * 0.9) * (i % 2 ? 1 : -1), sz: 1.5 + Math.random() * 2.5, c: i % 3 === 0 ? '#F59E0B' : (i % 2 ? '#8B5CF6' : '#E11D48') });
      }
    } else if (effectId === 'prism-holo-beam') {
      for (let i = 0; i < n(22); i++) {
        arr.push({ x: Math.random(), y: Math.random(), sp: 0.04 + Math.random() * 0.08, sz: 1.2 + Math.random() * 2.6, c: i % 3 === 0 ? '#F59E0B' : (i % 2 ? '#8B5CF6' : '#E11D48') });
      }
    } else if (effectId === 'lightning-tempest') {
      for (let i = 0; i < 4; i++) arr.push({ bolt: true, nextAt: 0.2 + i * 0.65, pts: [], seed: i });
    } else if (effectId === 'neon-pulse-grid') {
      for (let i = 0; i < 6; i++) arr.push({ pulsePhase: i / 6 });
    }
    return arr;
  }

  function makeBolt(W, H) {
    const x0 = W * (0.15 + Math.random() * 0.7);
    const pts = [[x0, 0]];
    let cx = x0, cy = 0;
    const steps = 6;
    for (let i = 1; i <= steps; i++) {
      cx += (Math.random() - 0.5) * 44;
      cy = (H * 0.55) * (i / steps);
      pts.push([cx, cy]);
    }
    return pts;
  }

  function drawEffectFrame(inst, now) {
    const { ctx, w: W, h: H, effectId, pts, burstUntil } = inst;
    if (!W || !H) return;
    const t = now / 1000;
    const dt = Math.min(0.05, Math.max(0.008, (now - (inst.lastNow || now)) / 1000));
    inst.lastNow = now;
    const burst = burstUntil > now ? (burstUntil - now) / 2500 : 0; // 1.0 -> 0.0 over 2.5s
    const speedBoost = 1 + burst * 2.1;

    ctx.clearRect(0, 0, W, H);

    // Subtle 2.5s opening prism shockwave accent shared on entrance burst
    if (burst > 0.05) {
      const p = 1 - burst;
      ctx.save();
      ctx.globalAlpha = burst * 0.55;
      ctx.strokeStyle = effectId === 'crimson-ash-storm' || effectId === 'crimson-petals' ? '#E11D48' : '#8B5CF6';
      ctx.lineWidth = 2.5 * burst + 0.8;
      ctx.beginPath();
      ctx.arc(W * 0.5, Math.min(H * 0.36, 90), 16 + p * Math.max(W, H) * 0.55, 0, 6.2832);
      ctx.stroke();
      ctx.restore();
    }

    switch (effectId) {
      case 'crimson-ash-storm': {
        for (const p of pts) {
          p.x = (p.x + (p.vx + Math.sin(t * 1.8 + p.y * 5) * 0.08) * dt * speedBoost + 1) % 1;
          p.y = (p.y + p.vy * dt * speedBoost + 1) % 1;
          ctx.globalAlpha = p.a * (0.7 + burst * 0.3);
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.arc(p.x * W, p.y * H, p.sz * (1 + burst * 0.35), 0, 6.2832);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        break;
      }
      case 'crimson-petals': {
        for (const p of pts) {
          p.x = (p.x + (0.09 + Math.sin(t * 1.4 + p.rot) * 0.04) * dt * speedBoost + 1) % 1;
          p.y = (p.y + p.vy * dt * speedBoost + 1) % 1;
          p.rot += p.vr * dt;
          ctx.save();
          ctx.translate(p.x * W, p.y * H);
          ctx.rotate(p.rot);
          ctx.globalAlpha = p.a;
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.sz * 1.15, p.sz * 0.55, 0, 0, 6.2832);
          ctx.fill();
          ctx.restore();
        }
        ctx.globalAlpha = 1;
        break;
      }
      case 'void-starfall': {
        for (const p of pts) {
          if (p.meteor) {
            p.x -= p.sp * dt * speedBoost;
            p.y += p.sp * 0.72 * dt * speedBoost;
            if (p.x < -0.2 || p.y > 1.2) { p.x = 0.25 + Math.random() * 0.95; p.y = -0.1; }
            const mx = p.x * W, my = p.y * H;
            const grd = ctx.createLinearGradient(mx, my, mx + p.len, my - p.len * 0.72);
            grd.addColorStop(0, '#FFFFFF');
            grd.addColorStop(0.35, p.c);
            grd.addColorStop(1, 'rgba(139,92,246,0)');
            ctx.strokeStyle = grd;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(mx + p.len, my - p.len * 0.72);
            ctx.stroke();
          } else {
            ctx.globalAlpha = 0.35 + 0.5 * Math.abs(Math.sin(t * 2 + p.ph));
            ctx.fillStyle = '#E9D5FF';
            ctx.beginPath();
            ctx.arc(p.x * W, p.y * H, p.r, 0, 6.2832);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
        break;
      }
      case 'paradox-singularity': {
        const cx = W * 0.5, cy = Math.min(H * 0.35, 92);
        const coreR = 14 + Math.sin(t * 3) * 2 + burst * 14;
        const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, coreR * 3);
        g.addColorStop(0, 'rgba(139,92,246,0.55)');
        g.addColorStop(0.5, 'rgba(225,29,72,0.22)');
        g.addColorStop(1, 'rgba(7,7,13,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, coreR * 3, 0, 6.2832);
        ctx.fill();

        const ringP = (t * 0.55) % 1;
        ctx.strokeStyle = '#8B5CF6';
        ctx.globalAlpha = (1 - ringP) * 0.75;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 12 + ringP * Math.min(W * 0.45, 160), 0, 6.2832);
        ctx.stroke();

        for (const p of pts) {
          p.ang += p.sp * dt * speedBoost;
          const rx = cx + Math.cos(p.ang) * (p.rad * W * 0.9);
          const ry = cy + Math.sin(p.ang) * (p.rad * H * 0.65);
          ctx.globalAlpha = 0.85;
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.arc(rx, ry, p.sz, 0, 6.2832);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        break;
      }
      case 'cyber-matrix-cascade': {
        ctx.font = 'bold 11px monospace';
        const chars = '01NXPRDX';
        for (const p of pts) {
          p.y = (p.y + p.sp * dt * speedBoost) % 1.25;
          const x = p.x * W;
          for (let k = 0; k < p.len; k++) {
            const yy = (p.y * H) - k * 12;
            if (yy < -10 || yy > H + 10) continue;
            ctx.globalAlpha = (1 - k / p.len) * 0.72;
            ctx.fillStyle = k === 0 ? '#F8FAFC' : (p.red ? '#E11D48' : '#8B5CF6');
            const ch = chars[(Math.floor(t * 8 + k + p.x * 20)) % chars.length];
            ctx.fillText(ch, x, yy);
          }
        }
        ctx.globalAlpha = 1;
        break;
      }
      case 'obsidian-aurora': {
        const waves = [
          { y0: H * 0.24, amp: 18, c: 'rgba(139,92,246,0.28)', sp: 1.3 },
          { y0: H * 0.34, amp: 14, c: 'rgba(225,29,72,0.24)', sp: -1.1 },
          { y0: H * 0.44, amp: 12, c: 'rgba(245,158,11,0.14)', sp: 0.9 }
        ];
        for (const wv of waves) {
          ctx.fillStyle = wv.c;
          ctx.beginPath();
          ctx.moveTo(0, wv.y0);
          for (let x = 0; x <= W; x += 24) {
            const y = wv.y0 + Math.sin(x * 0.018 + t * wv.sp * speedBoost) * (wv.amp + burst * 12);
            ctx.lineTo(x, y);
          }
          ctx.lineTo(W, wv.y0 + 36);
          for (let x = W; x >= 0; x -= 24) {
            const y = wv.y0 + 28 + Math.cos(x * 0.015 - t * wv.sp) * wv.amp * 0.8;
            ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.fill();
        }
        break;
      }
      case 'lightning-tempest': {
        for (const b of pts) {
          if (t >= b.nextAt) {
            b.pts = makeBolt(W, H);
            b.flashUntil = t + 0.22;
            b.nextAt = t + (burst > 0 ? 0.55 : 1.4 + Math.random() * 2.2);
          }
          if (b.flashUntil > t && b.pts.length) {
            const al = (b.flashUntil - t) / 0.22;
            ctx.strokeStyle = b.seed % 2 ? '#C4B5FD' : '#E11D48';
            ctx.globalAlpha = al * 0.9;
            ctx.lineWidth = 2;
            ctx.beginPath();
            b.pts.forEach(([x, y], idx) => idx ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
            ctx.stroke();
            ctx.strokeStyle = '#FFFFFF';
            ctx.globalAlpha = al * 0.7;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
        break;
      }
      case 'prism-holo-beam': {
        const beamX = ((t * 0.28 * speedBoost) % 1.6 - 0.3) * W;
        const g1 = ctx.createLinearGradient(beamX, 0, beamX + 80, H * 0.65);
        g1.addColorStop(0, 'rgba(139,92,246,0)');
        g1.addColorStop(0.45, 'rgba(139,92,246,0.22)');
        g1.addColorStop(0.55, 'rgba(225,29,72,0.18)');
        g1.addColorStop(1, 'rgba(245,158,11,0)');
        ctx.fillStyle = g1;
        ctx.beginPath();
        ctx.moveTo(beamX, 0);
        ctx.lineTo(beamX + 95, 0);
        ctx.lineTo(beamX - 25, H);
        ctx.lineTo(beamX - 110, H);
        ctx.closePath();
        ctx.fill();

        for (const p of pts) {
          p.y = (p.y - p.sp * dt * speedBoost + 1) % 1;
          ctx.globalAlpha = 0.45 + 0.45 * Math.sin(t * 2.5 + p.x * 12);
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.arc(p.x * W, p.y * H, p.sz, 0, 6.2832);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        break;
      }
      case 'abyssal-portal': {
        const cx = W * 0.5, cy = Math.min(H * 0.36, 92);
        for (let r = 0; r < 3; r++) {
          const rad = 24 + r * 20 + burst * 10;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(t * (r % 2 ? -0.9 : 1.1) * speedBoost);
          ctx.strokeStyle = r === 0 ? '#F59E0B' : (r === 1 ? '#8B5CF6' : '#E11D48');
          ctx.globalAlpha = 0.62;
          ctx.lineWidth = 1.8;
          ctx.setLineDash([12, 7]);
          ctx.beginPath();
          ctx.arc(0, 0, rad, 0, 6.2832);
          ctx.stroke();
          ctx.restore();
        }
        ctx.setLineDash([]);
        for (const p of pts) {
          p.ang += p.sp * dt;
          ctx.globalAlpha = 0.78;
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(p.ang) * (p.rad * W * 0.8), cy + Math.sin(p.ang) * (p.rad * H * 0.6), p.sz, 0, 6.2832);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        break;
      }
      case 'neon-pulse-grid':
      default: {
        const cx = 62, cy = Math.min(H * 0.52, 92);
        const step = 28;
        ctx.strokeStyle = 'rgba(139,92,246,0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = 0; x < W; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
        for (let y = 0; y < H; y += step) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
        ctx.stroke();
        for (const p of pts) {
          p.pulsePhase = (p.pulsePhase + dt * 0.35 * speedBoost) % 1;
          const rr = 14 + p.pulsePhase * Math.max(W, H) * 0.72;
          ctx.strokeStyle = p.pulsePhase > 0.5 ? '#E11D48' : '#8B5CF6';
          ctx.globalAlpha = (1 - p.pulsePhase) * 0.65;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, rr, 0, 6.2832);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        break;
      }
    }
  }

  function tickLoop(now) {
    mainRaf = 0;
    if (document.visibilityState === 'hidden' || prefersReduced()) {
      for (const inst of activeCanvases) {
        if (!inst.cv.isConnected) activeCanvases.delete(inst);
      }
      return;
    }
    let hasVisible = false;
    for (const inst of activeCanvases) {
      if (!inst.cv.isConnected) {
        activeCanvases.delete(inst);
        visibleCanvases.delete(inst);
        continue;
      }
      if (!canvasIO || visibleCanvases.has(inst)) {
        hasVisible = true;
        drawEffectFrame(inst, now);
      }
    }
    if (hasVisible || activeCanvases.size) {
      mainRaf = requestAnimationFrame(tickLoop);
    }
  }

  function ensureLoop() {
    if (!mainRaf && activeCanvases.size && !prefersReduced() && document.visibilityState !== 'hidden') {
      mainRaf = requestAnimationFrame(tickLoop);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') ensureLoop();
  });

  function mountEffectStage(container, effectId, opts) {
    if (!container || !effectId) return null;
    opts = opts || {};
    container.classList.add('nxc-fx-stage');
    let host = container.querySelector(':scope > .nxc-fx-host');
    if (host && host.dataset.fx === effectId) {
      if (opts.triggerBurst && host._nxcInst) {
        host._nxcInst.burstUntil = performance.now() + 2500;
        ensureLoop();
      }
      return host;
    }
    if (host) host.remove();

    host = document.createElement('div');
    host.className = 'nxc-fx-host';
    host.dataset.fx = effectId;
    const cv = document.createElement('canvas');
    cv.className = 'nxc-fx-canvas';
    cv.setAttribute('aria-hidden', 'true');
    host.appendChild(cv);
    container.prepend(host);

    const ctx = cv.getContext('2d');
    if (!ctx) return host;

    const inst = {
      cv, host, ctx, effectId,
      w: 0, h: 0,
      lastNow: performance.now(),
      burstUntil: performance.now() + 2500,
      pts: createParticles(effectId, !!opts.compact)
    };
    host._nxcInst = inst;
    cv._nxcInst = inst;

    const resize = () => {
      const r = host.getBoundingClientRect();
      const w = Math.max(80, Math.round(r.width || container.clientWidth || 320));
      const h = Math.max(80, Math.round(r.height || container.clientHeight || 200));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      inst.w = w;
      inst.h = h;
      if (prefersReduced()) drawEffectFrame(inst, performance.now());
    };
    resize();
    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(resize);
      ro.observe(host);
    }

    ensureCanvasIO();
    activeCanvases.add(inst);
    if (canvasIO) canvasIO.observe(cv);
    else visibleCanvases.add(inst);
    ensureLoop();
    return host;
  }

  function clearEffectStage(container) {
    if (!container) return;
    const host = container.querySelector(':scope > .nxc-fx-host');
    if (host) {
      if (host._nxcInst) {
        activeCanvases.delete(host._nxcInst);
        visibleCanvases.delete(host._nxcInst);
      }
      host.remove();
    }
    container.classList.remove('nxc-fx-stage');
  }

  /* ==========================================================================
     5. CROSS-APP DOM DECORATOR (PROFILE, CHATS, QUICKL/NOTES, MEDIA)
     ========================================================================== */
  let pauseIO = null;
  function watchOffscreen(el) {
    if (!('IntersectionObserver' in window) || el.dataset.nxcWatch) return;
    if (!pauseIO) {
      pauseIO = new IntersectionObserver(entries => {
        for (const e of entries) e.target.classList.toggle('nxc-paused', !e.isIntersecting);
      }, { rootMargin: '60px' });
    }
    el.dataset.nxcWatch = '1';
    pauseIO.observe(el);
  }

  function applyFrameToAv(avEl, frameId) {
    if (!avEl) return;
    const cur = avEl.querySelector(':scope > .nxc-frame-layer');
    if (!frameId || !ITEM_BY_ID.has(frameId)) {
      if (cur) cur.remove();
      avEl.classList.remove('nxc-av-framed');
      return;
    }
    avEl.classList.add('nxc-av-framed');
    if (cur && cur.dataset.frame === frameId) return;
    if (cur) cur.remove();
    const layer = document.createElement('i');
    layer.className = 'nxc-frame-layer';
    layer.dataset.frame = frameId;
    layer.innerHTML = renderFrameMarkup(frameId);
    avEl.appendChild(layer);
    watchOffscreen(layer);
  }

  function applyPlateToEl(el, plateId) {
    if (!el) return;
    const curBg = el.querySelector(':scope > .nxc-plate-bg');
    if (!plateId || !ITEM_BY_ID.has(plateId)) {
      if (curBg) curBg.remove();
      el.classList.remove('nxc-plate');
      delete el.dataset.plate;
      const txtSpan = el.querySelector(':scope > .nxc-plate-txt');
      if (txtSpan) {
        while (txtSpan.firstChild) txtSpan.parentNode.insertBefore(txtSpan.firstChild, txtSpan);
        txtSpan.remove();
      }
      return;
    }
    if (el.dataset.plate === plateId && curBg) return;
    el.classList.add('nxc-plate');
    el.dataset.plate = plateId;
    if (curBg) curBg.remove();
    if (!el.querySelector(':scope > .nxc-plate-txt')) {
      const wrap = document.createElement('span');
      wrap.className = 'nxc-plate-txt';
      const move = [];
      for (const node of el.childNodes) {
        if (node.nodeType === 3) move.push(node);
      }
      if (move.length) {
        el.insertBefore(wrap, move[0]);
        for (const n of move) wrap.appendChild(n);
      }
    }
    el.insertAdjacentHTML('afterbegin', renderPlateBg(plateId));
    watchOffscreen(el);
  }

  function decorateAll(forceBurst) {
    // 1. Avatars across Profile, Chats, Notes, Media
    document.querySelectorAll('.av[data-pv]:not([data-nxcprev]), .av[data-nopv]:not([data-nxcprev])').forEach(av => {
      const uid = +(av.dataset.pv || av.dataset.nopv || 0);
      if (!uid) return;
      const eq = getEquippedForUser(uid);
      applyFrameToAv(av, eq.avatar_frame);
    });

    // 2. Chat Message Authors & Media Chat Authors & Quickl/Note Names
    document.querySelectorAll('.msg .meta > b[data-uid], .mcw-nm .nx-mcw-author[data-uid], .nx72-n > small[data-uid], .nx67-n[data-uid], .note-it[data-note] > small').forEach(el => {
      const parentNote = el.closest && el.closest('[data-note]');
      const uid = +(el.dataset.uid || (parentNote && parentNote.dataset.note) || 0);
      if (!uid) return;
      const eq = getEquippedForUser(uid);
      applyPlateToEl(el, eq.name_plate);
    });

    // 3. Profile Names (Own Profile Tab + User Profile Drawer)
    document.querySelectorAll('.prof-name').forEach(pn => {
      if (pn.closest('.nxc-store-scr') || pn.closest('.nxc-full-prev')) return;
      const scope = pn.closest('.upage') || pn.closest('.tab') || pn.parentElement?.parentElement;
      const av = scope && scope.querySelector('.prof-av .av[data-pv]');
      const uid = av ? +av.dataset.pv : (typeof S !== 'undefined' && S.me ? S.me.id : 0);
      if (!uid) return;
      const eq = getEquippedForUser(uid);
      applyPlateToEl(pn, eq.name_plate);
    });

    // 4. Full-Card & Banner Profile Opening Animations (Profile Tab & User Drawer)
    const profTab = document.querySelector('#main > .tab .pscroll')?.closest('.tab');
    if (profTab && typeof S !== 'undefined' && S.me) {
      const eq = getEquippedForUser(S.me.id);
      if (eq.profile_effect) mountEffectStage(profTab, eq.profile_effect, { triggerBurst: !!forceBurst });
      else clearEffectStage(profTab);
    }

    document.querySelectorAll('.upveil .upage').forEach(up => {
      const av = up.querySelector('.prof-av .av[data-pv]');
      const uid = av ? +av.dataset.pv : 0;
      if (!uid) return;
      const eq = getEquippedForUser(uid);
      if (eq.profile_effect) mountEffectStage(up, eq.profile_effect, { triggerBurst: !!forceBurst });
      else clearEffectStage(up);
    });
  }

  let decRaf = 0;
  function scheduleDecorate(forceBurst) {
    if (forceBurst) {
      if (decRaf) cancelAnimationFrame(decRaf);
      decRaf = requestAnimationFrame(() => { decRaf = 0; try { decorateAll(true); } catch {} });
      return;
    }
    if (decRaf) return;
    decRaf = requestAnimationFrame(() => { decRaf = 0; try { decorateAll(false); } catch {} });
  }

  /* ==========================================================================
     6. FULLSCREEN INTERACTIVE PREVIEW MODAL (2.5s BURST REPLAY)
     ========================================================================== */
  function openPreview(itemId) {
    const it = ITEM_BY_ID.get(itemId);
    if (!it) return;
    document.querySelectorAll('.nxc-full-prev').forEach(el => el.remove());

    const me = (typeof S !== 'undefined' && S.me) ? S.me : { id: 0, display_name: 'PARADOX', username: 'paradox', avatar: 'p:1', banner: '#8B5CF6' };
    const eq = getMyLocalEquip();
    const previewCos = { ...eq, [it.slot]: it.id };
    const w = getWallet();
    const owned = w.owned.includes(it.id);
    const isEq = eq[it.slot] === it.id;

    const wrap = document.createElement('div');
    wrap.className = 'nxc-full-prev';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.innerHTML = `
      <div class="nxc-preview-card" id="nxcPrevCard">
        <div class="nxc-preview-banner" style="background:linear-gradient(135deg,${esc(me.banner || '#8B5CF6')},#190a32 62%,#07070d)"></div>
        <div class="nxc-preview-av" id="nxcPrevAv"></div>
        <div class="nxc-preview-body">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px">
            <span class="nxc-rarity ${esc(it.rarity)}">${esc(it.rarityLabel)}</span>
            <small style="color:#9CA3AF;font-weight:700">${esc(it.slot.replace('_', ' ').toUpperCase())}</small>
          </div>
          <div style="margin-bottom:4px"><span id="nxcPrevName" style="font-size:19px;font-weight:800">${esc(me.display_name || me.username || 'PARADOX')}</span></div>
          <div style="font-size:12.5px;color:#9CA3AF;margin-bottom:10px">@${esc(me.username || 'paradox')}</div>
          <div style="padding:10px 12px;border-radius:14px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.08)">
            <b style="font-size:13.5px;display:block;margin-bottom:2px">${esc(it.name)}</b>
            <small style="color:#CBD5E1">${esc(it.desc)}</small>
          </div>
        </div>
      </div>
      <div class="nxc-preview-actions">
        <button type="button" class="btn sec" id="nxcPrevReplay" style="flex:1">✨ Replay Burst</button>
        <button type="button" class="btn" id="nxcPrevAct" style="flex:1.4">${!owned ? (it.price === 0 ? 'Unlock Free' : `Unlock · ${it.price} P`) : (isEq ? '✓ Equipped · Unequip' : 'Equip Now')}</button>
        <button type="button" class="nxc-icon-btn" id="nxcPrevClose" aria-label="Close">✕</button>
      </div>`;

    document.body.appendChild(wrap);

    const avBox = wrap.querySelector('#nxcPrevAv');
    if (typeof avatar === 'function') {
      avBox.innerHTML = avatar(me, 84, false).replace(/data-pv=/g, 'data-nxcprev=');
      applyFrameToAv(avBox.querySelector('.av'), previewCos.avatar_frame);
    }
    const nmEl = wrap.querySelector('#nxcPrevName');
    applyPlateToEl(nmEl, previewCos.name_plate);

    const card = wrap.querySelector('#nxcPrevCard');
    if (previewCos.profile_effect) {
      mountEffectStage(card, previewCos.profile_effect, { triggerBurst: true });
    }

    wrap.querySelector('#nxcPrevReplay').onclick = () => {
      if (previewCos.profile_effect) mountEffectStage(card, previewCos.profile_effect, { triggerBurst: true });
      else applyFrameToAv(avBox.querySelector('.av'), previewCos.avatar_frame);
    };
    wrap.querySelector('#nxcPrevClose').onclick = () => wrap.remove();
    wrap.onclick = e => { if (e.target === wrap) wrap.remove(); };
    wrap.querySelector('#nxcPrevAct').onclick = async () => {
      if (!owned) {
        if (!unlockItem(it.id)) return;
        await persistEquip(it.slot, it.id);
        if (typeof toast === 'function') toast(`✨ Unlocked & equipped ${it.name}!`);
      } else {
        await persistEquip(it.slot, isEq ? '' : it.id);
        if (typeof toast === 'function') toast(isEq ? `Unequipped ${it.name}` : `✓ Equipped ${it.name}`);
      }
      wrap.remove();
      renderStoreBody();
    };
  }

  /* ==========================================================================
     7. NEXUS MOTION GRAPHICS STORE UI
     ========================================================================== */
  let storeEl = null;
  let activeCat = 'avatar_frame';

  function mapLegacyCat(cat) {
    if (!cat) return 'avatar_frame';
    if (cat === 'deco' || cat === 'ring' || cat === 'frame' || cat === 'pfx' || cat === 'avatar_frame') return 'avatar_frame';
    if (cat === 'nameplate' || cat === 'bubble' || cat === 'name_plate') return 'name_plate';
    if (cat === 'effect' || cat === 'profile' || cat === 'pframe' || cat === 'profile_effect') return 'profile_effect';
    return 'avatar_frame';
  }

  function storeCardHtml(it, me, wallet, eq) {
    const owned = wallet.owned.includes(it.id);
    const isEq = eq[it.slot] === it.id;
    let stage = '';
    if (it.slot === 'avatar_frame') {
      const avHtml = typeof avatar === 'function' ? avatar(me, 62, false).replace(/data-pv=/g, 'data-nxcprev=') : `<span class="av" style="width:62px;height:62px"></span>`;
      stage = `<div class="nxc-card-stage" data-stage="${esc(it.id)}">${avHtml}</div>`;
    } else if (it.slot === 'name_plate') {
      const label = esc(me.display_name || me.username || 'PARADOX');
      stage = `<div class="nxc-card-stage"><span class="nxc-store-np" data-plate-id="${esc(it.id)}">${label}</span></div>`;
    } else {
      stage = `<div class="nxc-card-stage nxc-fx-preview-stage" data-fx-id="${esc(it.id)}" style="background:linear-gradient(145deg,${esc(me.banner || '#8B5CF6')}66,#0B0612 65%,#07070d)">
        <span style="position:relative;z-index:4;pointer-events:none">${typeof avatar === 'function' ? avatar(me, 44, false).replace(/data-pv=/g, 'data-nxcprev=') : ''}</span>
      </div>`;
    }

    const priceHtml = owned
      ? (isEq ? `<span class="nxc-price-tag owned">✓ Equipped</span>` : `<span class="nxc-price-tag owned">Owned</span>`)
      : (it.price === 0 ? `<span class="nxc-price-tag free">FREE</span>` : `<span class="nxc-price-tag">🪙 ${it.price}</span>`);

    const actBtn = isEq
      ? `<button type="button" class="nxc-btn-act eq" data-act="toggle" data-id="${esc(it.id)}">✓ Equipped</button>`
      : owned
        ? `<button type="button" class="nxc-btn-act ready" data-act="equip" data-id="${esc(it.id)}">Equip</button>`
        : `<button type="button" class="nxc-btn-act claim" data-act="claim" data-id="${esc(it.id)}">${it.price === 0 ? 'Claim Free' : 'Unlock'}</button>`;

    return `<div class="nxc-card ${isEq ? 'equipped' : ''}">
      <div class="nxc-card-toprow"><span class="nxc-rarity ${esc(it.rarity)}">${esc(it.rarityLabel)}</span>${priceHtml}</div>
      ${stage}
      <div class="nxc-card-name">${esc(it.name)}</div>
      <div class="nxc-card-desc">${esc(it.desc)}</div>
      <div class="nxc-card-acts"><button type="button" class="nxc-btn-prev" data-prev="${esc(it.id)}" aria-label="Preview ${esc(it.name)}">👁️</button>${actBtn}</div>
    </div>`;
  }

  function renderStoreBody() {
    if (!storeEl || !storeEl.isConnected) return;
    const body = storeEl.querySelector('.nxc-store-body');
    const balEl = storeEl.querySelector('#nxcBalVal');
    const me = (typeof S !== 'undefined' && S.me) ? S.me : { id: 0, display_name: 'PARADOX', username: 'paradox', avatar: 'p:1', banner: '#8B5CF6' };
    const wallet = getWallet();
    const eq = getMyLocalEquip();
    if (balEl) balEl.textContent = String(wallet.bal);

    const list = activeCat === 'avatar_frame' ? FRAMES : activeCat === 'name_plate' ? PLATES : EFFECTS;
    const eqFrame = ITEM_BY_ID.get(eq.avatar_frame);
    const eqPlate = ITEM_BY_ID.get(eq.name_plate);
    const eqFx = ITEM_BY_ID.get(eq.profile_effect);
    const scrollTop = body.scrollTop;

    body.innerHTML = `
      <div class="nxc-loadout" id="nxcLoadout">
        <div id="nxcLoadoutAv" style="position:relative;z-index:4;flex:none">
          ${typeof avatar === 'function' ? avatar(me, 62, false).replace(/data-pv=/g, 'data-nxcprev=') : ''}
        </div>
        <div class="nxc-loadout-info">
          <div style="font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#A78BFA;margin-bottom:4px">Live Profile Loadout</div>
          <div><span id="nxcLoadoutName" style="font-size:16px;font-weight:800">${esc(me.display_name || me.username || 'PARADOX')}</span></div>
          <div class="nxc-loadout-meta">
            <span class="nxc-loadout-chip">💫 ${eqFrame ? esc(eqFrame.name) : 'No Frame'}</span>
            <span class="nxc-loadout-chip">🪪 ${eqPlate ? esc(eqPlate.name) : 'No Plate'}</span>
            <span class="nxc-loadout-chip">✨ ${eqFx ? esc(eqFx.name) : 'No Effect'}</span>
          </div>
        </div>
      </div>

      <div class="nxc-cats" role="tablist">
        <button type="button" class="nxc-cat-btn ${activeCat === 'avatar_frame' ? 'on' : ''}" data-cat="avatar_frame">💫 Avatar Frames <span class="nxc-cat-cnt">10</span></button>
        <button type="button" class="nxc-cat-btn ${activeCat === 'name_plate' ? 'on' : ''}" data-cat="name_plate">🪪 Name Plates <span class="nxc-cat-cnt">10</span></button>
        <button type="button" class="nxc-cat-btn ${activeCat === 'profile_effect' ? 'on' : ''}" data-cat="profile_effect">✨ Profile Effects &amp; Banners <span class="nxc-cat-cnt">10</span></button>
      </div>

      <div class="nxc-grid">${list.map(it => storeCardHtml(it, me, wallet, eq)).join('')}</div>
    `;

    // Mount live animations onto Loadout Hero
    const loadAv = body.querySelector('#nxcLoadoutAv .av');
    if (loadAv) applyFrameToAv(loadAv, eq.avatar_frame);
    applyPlateToEl(body.querySelector('#nxcLoadoutName'), eq.name_plate);
    const loadBox = body.querySelector('#nxcLoadout');
    if (eq.profile_effect) mountEffectStage(loadBox, eq.profile_effect, { compact: true });

    // Mount live animations onto every Store Card!
    body.querySelectorAll('.nxc-card-stage[data-stage]').forEach(st => {
      const av = st.querySelector('.av');
      if (av) applyFrameToAv(av, st.dataset.stage);
    });
    body.querySelectorAll('.nxc-store-np[data-plate-id]').forEach(np => {
      applyPlateToEl(np, np.dataset.plateId);
    });
    body.querySelectorAll('.nxc-fx-preview-stage[data-fx-id]').forEach(st => {
      mountEffectStage(st, st.dataset.fxId, { compact: true });
    });

    body.scrollTop = scrollTop;

    body.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => {
      activeCat = b.dataset.cat;
      renderStoreBody();
    });
    body.querySelectorAll('[data-prev]').forEach(b => b.onclick = () => openPreview(b.dataset.prev));
    body.querySelectorAll('[data-act]').forEach(b => b.onclick = async () => {
      const id = b.dataset.id;
      const act = b.dataset.act;
      const it = ITEM_BY_ID.get(id);
      if (!it) return;
      if (act === 'claim') {
        if (!unlockItem(id)) return;
        await persistEquip(it.slot, id);
        if (typeof toast === 'function') toast(`✨ Unlocked & equipped ${it.name}!`);
      } else if (act === 'equip') {
        await persistEquip(it.slot, id);
        if (typeof toast === 'function') toast(`✓ Equipped ${it.name}`);
      } else {
        await persistEquip(it.slot, '');
        if (typeof toast === 'function') toast(`Taken off ${it.name}`);
      }
      renderStoreBody();
    });
  }

  function openStore(cat) {
    activeCat = mapLegacyCat(cat);
    if (storeEl && storeEl.isConnected) storeEl.remove();

    storeEl = document.createElement('div');
    storeEl.className = 'nxc-store-scr';
    storeEl.setAttribute('role', 'dialog');
    storeEl.setAttribute('aria-modal', 'true');
    storeEl.setAttribute('aria-label', 'Nexus Motion Studio Store');
    storeEl.innerHTML = `
      <div class="nxc-store-head">
        <button type="button" class="nxc-icon-btn" id="nxcClose" aria-label="Back">←</button>
        <div class="nxc-store-title">
          <h2>✨ Motion Studio</h2>
          <small>30 Obsidian Prism frames, plates &amp; FX</small>
        </div>
        <button type="button" class="nxc-bal-pill" id="nxcBonus" title="Tap for Studio Parabits">🪙 <span id="nxcBalVal">3000</span> +</button>
      </div>
      <div class="nxc-store-body"></div>
    `;

    storeEl.nxBack = () => { if (storeEl) { storeEl.remove(); storeEl = null; } };
    storeEl.querySelector('#nxcClose').onclick = storeEl.nxBack;
    storeEl.querySelector('#nxcBonus').onclick = () => {
      const w = getWallet();
      if (Date.now() - (w.lastBonus || 0) < 30000 && w.bal >= 1000) {
        if (typeof toast === 'function') toast(`🪙 You have ${w.bal} Parabits ready to spend!`);
        return;
      }
      w.bal += 1000;
      w.lastBonus = Date.now();
      saveWallet(w);
      renderStoreBody();
      if (typeof toast === 'function') toast('🎁 +1,000 Studio Parabits claimed!');
    };

    const appRoot = document.getElementById('app') || document.body;
    appRoot.appendChild(storeEl);
    renderStoreBody();
  }

  /* ==========================================================================
     8. LIFECYCLE HOOKS & OBSERVER
     ========================================================================== */
  const appRoot = document.getElementById('app') || document.body;
  new MutationObserver(() => scheduleDecorate(false)).observe(appRoot, { childList: true, subtree: true });

  // Override legacy Store entrypoints so any Shop link opens the working Motion Studio
  window.pbOpenStore = cat => openStore(cat);
  window.nxpsOpenStore = cat => openStore(cat);

  if (typeof window.nexusBack === 'function') {
    const prevBack = window.nexusBack;
    window.nexusBack = function () {
      const prevModal = document.querySelector('.nxc-full-prev');
      if (prevModal) { prevModal.remove(); return true; }
      if (storeEl && storeEl.isConnected) { storeEl.remove(); storeEl = null; return true; }
      return prevBack.apply(this, arguments);
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => scheduleDecorate(true));
  else scheduleDecorate(true);

  window.NXCosmetics = {
    FRAMES,
    PLATES,
    EFFECTS,
    ALL_ITEMS,
    getEquipped: getEquippedForUser,
    getEquippedForUser,
    getMyLocalEquip,
    getWallet,
    unlockItem,
    equip: persistEquip,
    openStore,
    openPreview,
    decorateAll,
    scheduleDecorate,
    mountEffectStage,
    clearEffectStage,
    renderFrameMarkup,
    renderPlateBg
  };
})();
