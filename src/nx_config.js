// Nexus Central Configuration & Rules (nx_config.js)
// Edit this file in Google Antigravity to customize Nexus branding, theme accents,
// upload limits, feature toggles, and role badges.
(function () {
  'use strict';

  var NEXUS_CONFIG = {
    appName: 'Nexus',
    creatorName: 'PARADOX',
    tagline: 'Chat with your friends, groups and servers.',

    // Theme accent overrides (leave values as-is to use Obsidian Prism defaults)
    theme: {
      accent: '#7C5CFF',
      accentSecondary: '#EC4899',
      bg: '#07080D',
      surface: '#111422',
      text: '#F4F6FB'
    },

    // Cross-age connections are open: any authenticated user can friend or DM regardless of age group.
    ageWall: Object.freeze({
      enabled: false,
      strictSeparation: false,
      locked: false,
      groups: Object.freeze(['u18', '18+']),
      crossGroupAllowed: true
    }),

    // Upload & content limits
    uploadLimits: {
      maxImageMb: 10,
      maxVideoMb: 50,
      maxAudioMb: 15,
      maxNoteChars: 120
    },

    // Feature toggles — set any item to false to hide it from the UI
    features: {
      chats: true,
      quickl: true,
      notes: true,
      media: true,
      openMedia: true,
      servers: true,
      discover: true,
      shop: true
    },

    // Role & collaborator badge styling
    roles: {
      owner: { label: 'Owner', icon: '\uD83D\uDC51', color: '#F0B232' },
      elder: { label: 'Elder', icon: '\uD83D\uDEE1\uFE0F', color: '#8B5CF6' },
      moderator: { label: 'Moderator', icon: '\u26A1', color: '#22C55E' }
    },

    // Collaborator & domain metadata
    collaboration: {
      repo: 'dastumpa1917-crypto/nexus-app',
      domain: 'dastumpa1917-crypto.github.io/nexus-app',
      editors: []
    }
  };


  // Load saved Owner Dashboard overrides from localStorage (ageWall stays strictly locked)
  try {
    var savedCfg = JSON.parse(localStorage.getItem('nexus_owner_cfg_v1') || 'null');
    if (savedCfg && typeof savedCfg === 'object') {
      if (typeof savedCfg.appName === 'string' && savedCfg.appName.trim()) NEXUS_CONFIG.appName = savedCfg.appName.trim();
      if (savedCfg.theme && typeof savedCfg.theme === 'object') Object.assign(NEXUS_CONFIG.theme, savedCfg.theme);
      if (savedCfg.uploadLimits && typeof savedCfg.uploadLimits === 'object') Object.assign(NEXUS_CONFIG.uploadLimits, savedCfg.uploadLimits);
      if (savedCfg.features && typeof savedCfg.features === 'object') Object.assign(NEXUS_CONFIG.features, savedCfg.features);
      if (savedCfg.roles && typeof savedCfg.roles === 'object') Object.assign(NEXUS_CONFIG.roles, savedCfg.roles);
    }
  } catch (e) {}

  window.NEXUS_CONFIG = NEXUS_CONFIG;
  window.NEXUS_RULES = NEXUS_CONFIG;

  function applyNexusConfig() {
    try {
      var cfg = window.NEXUS_CONFIG || NEXUS_CONFIG;
      if (cfg.appName && document.title !== cfg.appName) {
        document.title = cfg.appName;
      }

      var root = document.documentElement;
      if (cfg.theme && root) {
        if (cfg.theme.accent) root.style.setProperty('--nx-cfg-accent', cfg.theme.accent);
        if (cfg.theme.accentSecondary) root.style.setProperty('--nx-cfg-accent2', cfg.theme.accentSecondary);
        if (cfg.theme.bg) root.style.setProperty('--nx-cfg-bg', cfg.theme.bg);
        if (cfg.theme.surface) root.style.setProperty('--nx-cfg-surface', cfg.theme.surface);
        if (cfg.theme.text) root.style.setProperty('--nx-cfg-text', cfg.theme.text);
      }

      // Inject toggle rules once so disabled features stay hidden cleanly across re-renders
      if (!document.getElementById('nx-cfg-style')) {
        var st = document.createElement('style');
        st.id = 'nx-cfg-style';
        st.textContent = [
          '.nx-off-chats button[data-tab="chat"]{display:none!important}',
          '.nx-off-discover button[data-tab="discover"]{display:none!important}',
          '.nx-off-media button[data-tab="media"]{display:none!important}',
          '.nx-off-openMedia button[data-tab="openmedia"]{display:none!important}',
          '.nx-off-quickl .nx70-ql,.nx-off-quickl [data-nx="quickl"]{display:none!important}',
          '.nx-off-notes .nx72-notes-bar,.nx-off-notes .pnote{display:none!important}',
          '.nx-off-servers [data-x="servers"],.nx-off-servers .srv-rail{display:none!important}'
        ].join('');
        document.head.appendChild(st);
      }

      if (cfg.features && root) {
        Object.keys(cfg.features).forEach(function (k) {
          root.classList.toggle('nx-off-' + k, cfg.features[k] === false);
        });
      }
    } catch (e) {
      // Never block app startup
    }
  }

  window.applyNexusConfig = applyNexusConfig;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyNexusConfig);
  } else {
    applyNexusConfig();
  }
})();
