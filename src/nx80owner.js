// Nexus Owner Dashboard — All-in-One Studio, Rules & Ads Panel (nx80owner.js)
// Only shown inside NX60 Owner Dashboard (Owner-only).
// Cross-age friends and DMs (u18 / 18+) are open.
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function say(msg) {
    if (typeof window.toast === 'function') window.toast(msg);
  }

  function render(container) {
    var cfg = window.NEXUS_CONFIG || { appName: 'Nexus', theme: {}, uploadLimits: {}, features: {}, roles: {} };
    var ads = window.NEXUS_ADS_CONFIG || { enabled: false, previewPlaceholdersOnLocalhost: false, adsenseClient: '', slots: {} };
    var f = cfg.features || {};
    var u = cfg.uploadLimits || {};
    var th = cfg.theme || {};
    var sl = ads.slots || {};

    var featList = [
      ['chats', 'Chats'],
      ['quickl', 'Quickl'],
      ['notes', 'Notes'],
      ['media', 'Media Feed'],
      ['openMedia', 'Open Media'],
      ['servers', 'Servers'],
      ['discover', 'Discover'],
      ['shop', 'Shop']
    ];

    var slotMeta = [
      ['mediaFeed', 'Media Feed Slot'],
      ['openMediaFeed', 'Open Media Slot'],
      ['discoverTab', 'Discover Tab Slot']
    ];

    container.innerHTML = ''
      + '<div class="nx60-card">'
      + '<h4>🎛️ All-in-One Nexus Control</h4>'
      + '<p class="sub">Control app name, theme accents, feature switches, upload limits, and ad/sponsor slots in one place. Changes apply live right away.</p>'
      + '</div>'

      + '<div class="nx60-card">'
      + '<h4>✨ Branding &amp; Theme</h4>'
      + '<label class="sub" style="display:block;margin:6px 0 4px">App Name</label>'
      + '<input class="in" id="nx80_appName" value="' + esc(cfg.appName || 'Nexus') + '">'
      + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">'
      + '<div><label class="sub" style="display:block;margin-bottom:4px">Primary Accent</label><input class="in" id="nx80_acc1" value="' + esc(th.accent || '#7C5CFF') + '"></div>'
      + '<div><label class="sub" style="display:block;margin-bottom:4px">Secondary Accent</label><input class="in" id="nx80_acc2" value="' + esc(th.accentSecondary || '#EC4899') + '"></div>'
      + '</div>'
      + '</div>'

      + '<div class="nx60-card">'
      + '<h4>🧩 Feature Toggles</h4>'
      + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px">'
      + featList.map(function (it) {
          var k = it[0], lbl = it[1];
          var checked = f[k] !== false ? ' checked' : '';
          return '<label style="display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.05);font-size:13px">'
            + '<input type="checkbox" data-nx80-feat="' + k + '"' + checked + '><span>' + esc(lbl) + '</span></label>';
        }).join('')
      + '</div>'
      + '</div>'

      + '<div class="nx60-card">'
      + '<h4>🛡️ Safety &amp; Upload Limits</h4>'
      + '<div style="padding:8px 10px;border-radius:10px;background:rgba(139,92,246,.12);border:1px solid rgba(139,92,246,.3);font-size:12.5px;margin-bottom:10px">'
      + '🔓 <b>u18 / 18+ Age Wall:</b> Disabled (Cross-Age Friends & DMs Open)'
      + '</div>'
      + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'
      + '<div><label class="sub" style="display:block;margin-bottom:4px">Max Image (MB)</label><input class="in" type="number" min="1" max="50" id="nx80_imgMb" value="' + esc(u.maxImageMb || 10) + '"></div>'
      + '<div><label class="sub" style="display:block;margin-bottom:4px">Max Video (MB)</label><input class="in" type="number" min="1" max="200" id="nx80_vidMb" value="' + esc(u.maxVideoMb || 50) + '"></div>'
      + '<div><label class="sub" style="display:block;margin-bottom:4px">Max Audio (MB)</label><input class="in" type="number" min="1" max="50" id="nx80_audMb" value="' + esc(u.maxAudioMb || 15) + '"></div>'
      + '<div><label class="sub" style="display:block;margin-bottom:4px">Max Note Chars</label><input class="in" type="number" min="20" max="500" id="nx80_noteCh" value="' + esc(u.maxNoteChars || 120) + '"></div>'
      + '</div>'
      + '</div>'

      + '<div class="nx60-card">'
      + '<h4>💰 Ad &amp; Sponsor Manager</h4>'
      + '<p class="sub" style="margin-bottom:8px">Toggle ads on/off and choose Custom Sponsor, Google AdSense (18+/parent account required), or Adsterra per slot.</p>'
      + '<label style="display:flex;align-items:center;gap:8px;margin-bottom:8px;font-size:13.5px"><input type="checkbox" id="nx80_adsOn"' + (ads.enabled ? ' checked' : '') + '><span><b>Enable Ad &amp; Sponsor Slots</b></span></label>'
      + '<label style="display:flex;align-items:center;gap:8px;margin-bottom:10px;font-size:12.5px"><input type="checkbox" id="nx80_adsPrev"' + (ads.previewPlaceholdersOnLocalhost ? ' checked' : '') + '><span>Show preview placeholders on localhost</span></label>'
      + '<label class="sub" style="display:block;margin-bottom:4px">Google AdSense Client ID (optional, ca-pub-…)</label>'
      + '<input class="in" id="nx80_adClient" placeholder="ca-pub-XXXXXXXXXXXXXXXX" value="' + esc(ads.adsenseClient || '') + '">'
      + slotMeta.map(function (sm) {
          var k = sm[0], title = sm[1];
          var sc = sl[k] || { enabled: true, provider: 'custom', sponsor: {} };
          var sp = sc.sponsor || {};
          var pv = sc.provider || 'custom';
          return '<div style="margin-top:12px;padding-top:10px;border-top:1px solid rgba(255,255,255,.08)">'
            + '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">'
            + '<b style="font-size:13.5px">' + esc(title) + '</b>'
            + '<label style="font-size:12px"><input type="checkbox" data-nx80-slot-on="' + k + '"' + (sc.enabled !== false ? ' checked' : '') + '> Active</label>'
            + '</div>'
            + '<select class="in" data-nx80-slot-pv="' + k + '" style="margin-bottom:6px">'
            + '<option value="custom"' + (pv === 'custom' ? ' selected' : '') + '>Custom Sponsor Banner</option>'
            + '<option value="adsense"' + (pv === 'adsense' ? ' selected' : '') + '>Google AdSense</option>'
            + '<option value="adsterra"' + (pv === 'adsterra' ? ' selected' : '') + '>Adsterra Script</option>'
            + '</select>'
            + '<input class="in" data-nx80-slot-title="' + k + '" placeholder="Sponsor Title" value="' + esc(sp.title || '') + '" style="margin-bottom:5px">'
            + '<input class="in" data-nx80-slot-url="' + k + '" placeholder="Sponsor Link (https://...)" value="' + esc(sp.url || '') + '" style="margin-bottom:5px">'
            + '<input class="in" data-nx80-slot-id="' + k + '" placeholder="AdSense Slot ID or Adsterra Script URL" value="' + esc(pv === 'adsterra' ? (sc.scriptSrc || '') : (sc.adsenseSlot || '')) + '">'
            + '</div>';
        }).join('')
      + '</div>'

      + '<div class="nx60-card" style="display:flex;flex-wrap:wrap;gap:8px">'
      + '<button class="btn" id="nx80_save" style="flex:1;min-width:140px">💾 Save &amp; Apply</button>'
      + '<button class="btn ghost" id="nx80_copy">📋 Copy Config JSON</button>'
      + '<button class="btn ghost" id="nx80_reset">↺ Reset Defaults</button>'
      + '</div>';

    function collectState() {
      var nextCfg = {
        appName: (container.querySelector('#nx80_appName').value || 'Nexus').trim(),
        theme: {
          accent: (container.querySelector('#nx80_acc1').value || '#7C5CFF').trim(),
          accentSecondary: (container.querySelector('#nx80_acc2').value || '#EC4899').trim()
        },
        uploadLimits: {
          maxImageMb: Math.max(1, Number(container.querySelector('#nx80_imgMb').value) || 10),
          maxVideoMb: Math.max(1, Number(container.querySelector('#nx80_vidMb').value) || 50),
          maxAudioMb: Math.max(1, Number(container.querySelector('#nx80_audMb').value) || 15),
          maxNoteChars: Math.max(20, Number(container.querySelector('#nx80_noteCh').value) || 120)
        },
        features: {}
      };
      container.querySelectorAll('[data-nx80-feat]').forEach(function (cb) {
        nextCfg.features[cb.getAttribute('data-nx80-feat')] = !!cb.checked;
      });

      var nextAds = {
        enabled: !!container.querySelector('#nx80_adsOn').checked,
        previewPlaceholdersOnLocalhost: !!container.querySelector('#nx80_adsPrev').checked,
        adsenseClient: (container.querySelector('#nx80_adClient').value || '').trim(),
        slots: {}
      };
      slotMeta.forEach(function (sm) {
        var k = sm[0];
        var pv = container.querySelector('[data-nx80-slot-pv="' + k + '"]').value;
        var extra = (container.querySelector('[data-nx80-slot-id="' + k + '"]').value || '').trim();
        nextAds.slots[k] = {
          enabled: !!container.querySelector('[data-nx80-slot-on="' + k + '"]').checked,
          provider: pv,
          adsenseSlot: pv === 'adsense' ? extra : '',
          scriptSrc: pv === 'adsterra' ? extra : '',
          sponsor: {
            title: (container.querySelector('[data-nx80-slot-title="' + k + '"]').value || '').trim(),
            url: (container.querySelector('[data-nx80-slot-url="' + k + '"]').value || '').trim()
          }
        };
      });
      return { cfg: nextCfg, ads: nextAds };
    }

    container.querySelector('#nx80_save').onclick = function () {
      try {
        var st = collectState();
        localStorage.setItem('nexus_owner_cfg_v1', JSON.stringify(st.cfg));
        localStorage.setItem('nexus_owner_ads_v1', JSON.stringify(st.ads));
        if (window.NEXUS_CONFIG) {
          window.NEXUS_CONFIG.appName = st.cfg.appName;
          Object.assign(window.NEXUS_CONFIG.theme, st.cfg.theme);
          Object.assign(window.NEXUS_CONFIG.uploadLimits, st.cfg.uploadLimits);
          Object.assign(window.NEXUS_CONFIG.features, st.cfg.features);
        }
        if (window.NEXUS_ADS_CONFIG) {
          window.NEXUS_ADS_CONFIG.enabled = st.ads.enabled;
          window.NEXUS_ADS_CONFIG.previewPlaceholdersOnLocalhost = st.ads.previewPlaceholdersOnLocalhost;
          window.NEXUS_ADS_CONFIG.adsenseClient = st.ads.adsenseClient;
          Object.keys(st.ads.slots).forEach(function (k) {
            if (window.NEXUS_ADS_CONFIG.slots && window.NEXUS_ADS_CONFIG.slots[k]) {
              var s = st.ads.slots[k];
              var d = window.NEXUS_ADS_CONFIG.slots[k];
              d.enabled = s.enabled;
              d.provider = s.provider;
              d.adsenseSlot = s.adsenseSlot;
              d.scriptSrc = s.scriptSrc;
              Object.assign(d.sponsor, s.sponsor);
            }
          });
        }
        if (typeof window.applyNexusConfig === 'function') window.applyNexusConfig();
        if (window.NX80ADS && typeof window.NX80ADS.refresh === 'function') window.NX80ADS.refresh();
        say('Saved & applied!');
      } catch (e) {
        say('Save error: ' + e.message);
      }
    };

    container.querySelector('#nx80_copy').onclick = function () {
      var payload = JSON.stringify(collectState(), null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(payload).then(function () { say('Config JSON copied!'); }).catch(function () { say('Could not copy'); });
      } else {
        say('Copy not supported here');
      }
    };

    container.querySelector('#nx80_reset').onclick = function () {
      localStorage.removeItem('nexus_owner_cfg_v1');
      localStorage.removeItem('nexus_owner_ads_v1');
      say('Defaults restored — reload to refresh.');
      render(container);
    };
  }

  window.NX80OWN = { render: render };
})();
