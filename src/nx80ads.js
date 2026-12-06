// Nexus Modular Ad & Sponsor Manager (nx80ads.js)
// Configure NEXUS_ADS_CONFIG below to enable AdSense, Adsterra, or custom sponsor cards.
// Note: Official ad networks (like Google AdSense) require an 18+ / parent account.
(function () {
  'use strict';

  var NEXUS_ADS_CONFIG = {
    // Master switch: set to true once you paste your ad/sponsor credentials below.
    enabled: false,

    // Set to true while testing locally (127.0.0.1 / localhost) to preview slot placements.
    previewPlaceholdersOnLocalhost: false,

    // Optional global Google AdSense publisher ID (e.g. 'ca-pub-XXXXXXXXXXXXXXXX')
    adsenseClient: '',

    slots: {
      mediaFeed: {
        enabled: true,
        label: 'Sponsored',
        dismissible: true,
        provider: 'custom', // 'custom' | 'adsense' | 'adsterra'
        insertAfterIndex: 2,
        // For AdSense:
        adsenseSlot: '',
        // For Adsterra (paste your invoke.js URL and container ID if used):
        scriptSrc: '',
        containerId: '',
        // For custom sponsor banner:
        sponsor: {
          title: 'Sponsor Slot (Media Feed)',
          description: 'Configure NEXUS_ADS_CONFIG.slots.mediaFeed in src/nx80ads.js.',
          cta: 'Learn more',
          url: '',
          image: ''
        }
      },
      openMediaFeed: {
        enabled: true,
        label: 'Sponsored',
        dismissible: true,
        provider: 'custom',
        adsenseSlot: '',
        scriptSrc: '',
        containerId: '',
        sponsor: {
          title: 'Sponsor Slot (Open Media)',
          description: 'Configure NEXUS_ADS_CONFIG.slots.openMediaFeed in src/nx80ads.js.',
          cta: 'Learn more',
          url: '',
          image: ''
        }
      },
      discoverTab: {
        enabled: true,
        label: 'Sponsored',
        dismissible: true,
        provider: 'custom',
        adsenseSlot: '',
        scriptSrc: '',
        containerId: '',
        sponsor: {
          title: 'Sponsor Slot (Discover)',
          description: 'Configure NEXUS_ADS_CONFIG.slots.discoverTab in src/nx80ads.js.',
          cta: 'Learn more',
          url: '',
          image: ''
        }
      }
    }
  };


  // Load saved Owner Dashboard ad overrides from localStorage
  try {
    var savedAds = JSON.parse(localStorage.getItem('nexus_owner_ads_v1') || 'null');
    if (savedAds && typeof savedAds === 'object') {
      if (typeof savedAds.enabled === 'boolean') NEXUS_ADS_CONFIG.enabled = savedAds.enabled;
      if (typeof savedAds.previewPlaceholdersOnLocalhost === 'boolean') NEXUS_ADS_CONFIG.previewPlaceholdersOnLocalhost = savedAds.previewPlaceholdersOnLocalhost;
      if (typeof savedAds.adsenseClient === 'string') NEXUS_ADS_CONFIG.adsenseClient = savedAds.adsenseClient;
      if (savedAds.slots && typeof savedAds.slots === 'object') {
        ['mediaFeed', 'openMediaFeed', 'discoverTab'].forEach(function (k) {
          if (savedAds.slots[k] && NEXUS_ADS_CONFIG.slots[k]) {
            var srcS = savedAds.slots[k];
            var dstS = NEXUS_ADS_CONFIG.slots[k];
            if (typeof srcS.enabled === 'boolean') dstS.enabled = srcS.enabled;
            if (typeof srcS.provider === 'string') dstS.provider = srcS.provider;
            if (typeof srcS.adsenseSlot === 'string') dstS.adsenseSlot = srcS.adsenseSlot;
            if (typeof srcS.scriptSrc === 'string') dstS.scriptSrc = srcS.scriptSrc;
            if (typeof srcS.containerId === 'string') dstS.containerId = srcS.containerId;
            if (srcS.sponsor && typeof srcS.sponsor === 'object') Object.assign(dstS.sponsor, srcS.sponsor);
          }
        });
      }
    }
  } catch (e) {}

  window.NEXUS_ADS_CONFIG = NEXUS_ADS_CONFIG;

  var dismissed = Object.create(null);
  var adsenseScriptLoaded = false;

  function isLocalPreview() {
    try {
      var h = window.location && window.location.hostname;
      return !!(NEXUS_ADS_CONFIG.previewPlaceholdersOnLocalhost && (h === '127.0.0.1' || h === 'localhost'));
    } catch (e) {
      return false;
    }
  }

  function safeHref(url) {
    if (!url || typeof url !== 'string') return '';
    var trimmed = url.trim();
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return '';
  }

  function ensureAdsenseScript(client) {
    if (adsenseScriptLoaded || !client) return;
    adsenseScriptLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(client);
    document.head.appendChild(s);
  }

  function buildSlotNode(slotKey, slotCfg) {
    var wrap = document.createElement('aside');
    wrap.className = 'nx80-ad-slot';
    wrap.setAttribute('data-nx80-slot', slotKey);
    wrap.setAttribute('aria-label', slotCfg.label || 'Sponsored');

    var head = document.createElement('div');
    head.className = 'nx80-ad-head';

    var badge = document.createElement('span');
    badge.className = 'nx80-ad-badge';
    badge.textContent = slotCfg.label || 'Sponsored';
    head.appendChild(badge);

    if (slotCfg.dismissible !== false) {
      var closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'nx80-ad-close';
      closeBtn.setAttribute('aria-label', 'Hide sponsor slot');
      closeBtn.textContent = '\u00D7';
      closeBtn.addEventListener('click', function () {
        dismissed[slotKey] = true;
        wrap.remove();
      });
      head.appendChild(closeBtn);
    }
    wrap.appendChild(head);

    var body = document.createElement('div');
    body.className = 'nx80-ad-body';

    var provider = (slotCfg.provider || 'custom').toLowerCase();

    if (provider === 'adsense' && NEXUS_ADS_CONFIG.adsenseClient && slotCfg.adsenseSlot) {
      ensureAdsenseScript(NEXUS_ADS_CONFIG.adsenseClient);
      var ins = document.createElement('ins');
      ins.className = 'adsbygoogle';
      ins.style.display = 'block';
      ins.style.width = '100%';
      ins.setAttribute('data-ad-client', NEXUS_ADS_CONFIG.adsenseClient);
      ins.setAttribute('data-ad-slot', slotCfg.adsenseSlot);
      ins.setAttribute('data-ad-format', 'auto');
      ins.setAttribute('data-full-width-responsive', 'true');
      body.appendChild(ins);
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
    } else if (provider === 'adsterra' && slotCfg.scriptSrc && safeHref(slotCfg.scriptSrc)) {
      if (slotCfg.containerId) {
        var target = document.createElement('div');
        target.id = slotCfg.containerId;
        body.appendChild(target);
      }
      var sc = document.createElement('script');
      sc.async = true;
      sc.src = safeHref(slotCfg.scriptSrc);
      body.appendChild(sc);
    } else if (provider === 'custom' && slotCfg.sponsor && safeHref(slotCfg.sponsor.url)) {
      var sp = slotCfg.sponsor;
      var link = document.createElement('a');
      link.className = 'nx80-sponsor-card';
      link.href = safeHref(sp.url);
      link.target = '_blank';
      link.rel = 'noopener noreferrer sponsored';

      if (sp.image && safeHref(sp.image)) {
        var img = document.createElement('img');
        img.className = 'nx80-sponsor-img';
        img.src = safeHref(sp.image);
        img.alt = sp.title || 'Sponsor';
        link.appendChild(img);
      }

      var copy = document.createElement('div');
      copy.className = 'nx80-sponsor-copy';
      var ttl = document.createElement('p');
      ttl.className = 'nx80-sponsor-title';
      ttl.textContent = sp.title || 'Sponsor';
      var desc = document.createElement('p');
      desc.className = 'nx80-sponsor-desc';
      desc.textContent = sp.description || '';
      copy.appendChild(ttl);
      copy.appendChild(desc);
      link.appendChild(copy);

      var cta = document.createElement('span');
      cta.className = 'nx80-sponsor-cta';
      cta.textContent = sp.cta || 'Open';
      link.appendChild(cta);

      body.appendChild(link);
    } else if (isLocalPreview()) {
      var ph = document.createElement('div');
      ph.className = 'nx80-ad-placeholder';
      ph.textContent = 'Ad Slot Ready: ' + slotKey + ' (configure in src/nx80ads.js)';
      body.appendChild(ph);
    } else {
      return null;
    }

    wrap.appendChild(body);
    return wrap;
  }

  function mountSlot(container, slotKey, slotCfg, mode) {
    if (!container || !slotCfg || !slotCfg.enabled || dismissed[slotKey]) return;
    if (container.querySelector('[data-nx80-slot="' + slotKey + '"]')) return;
    var node = buildSlotNode(slotKey, slotCfg);
    if (!node) return;

    if (mode === 'afterIndex') {
      var idx = typeof slotCfg.insertAfterIndex === 'number' ? slotCfg.insertAfterIndex : 2;
      var ref = container.children[idx] || null;
      container.insertBefore(node, ref);
    } else {
      container.insertBefore(node, container.firstChild);
    }
  }

  function syncAdSlots() {
    if (!NEXUS_ADS_CONFIG.enabled && !isLocalPreview()) return;
    var slots = NEXUS_ADS_CONFIG.slots || {};

    var mediaFeed = document.getElementById('feed');
    if (mediaFeed) mountSlot(mediaFeed, 'mediaFeed', slots.mediaFeed, 'afterIndex');

    var openMedia = document.getElementById('vgrid');
    if (openMedia) mountSlot(openMedia, 'openMediaFeed', slots.openMediaFeed, 'top');

    var discover = document.getElementById('disc');
    if (discover) mountSlot(discover, 'discoverTab', slots.discoverTab, 'top');
  }

  var pendingTimer = null;
  function scheduleSync() {
    if (pendingTimer) return;
    pendingTimer = setTimeout(function () {
      pendingTimer = null;
      syncAdSlots();
    }, 120);
  }

  function startObserver() {
    var app = document.getElementById('app');
    if (!app || typeof MutationObserver === 'undefined') return;
    var mo = new MutationObserver(scheduleSync);
    mo.observe(app, { childList: true, subtree: true });
    scheduleSync();
  }

  window.NX80ADS = {
    config: NEXUS_ADS_CONFIG,
    refresh: syncAdSlots
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startObserver);
  } else {
    startObserver();
  }
})();
