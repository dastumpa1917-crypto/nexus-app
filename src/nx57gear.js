/* Nexus v57: Settings entry on the Profile page. The bottom glass bar is Quests, Shop, Boost; Settings sits as a small gear in the banner corner.
   Wraps renderProfileTab after every other wrapper (this file loads last). Namespace nx57. Rollback: publish rollback_v56_site. */
(function () {
  if (typeof renderProfileTab !== 'function') return; const o = renderProfileTab;
  renderProfileTab = function (m) {
    const r = o.apply(this, arguments);
    try {
      const bn = m.querySelector('.prof-banner');
      if (bn && !bn.querySelector('.nx57gear')) {
        const g = document.createElement('button'); g.type = 'button'; g.className = 'nx57gear'; g.title = 'Settings'; g.setAttribute('aria-label', 'Settings');
        g.innerHTML = (typeof IC !== 'undefined' && IC.gear) ? IC.gear : '\u2699';
        g.onclick = e => { e.stopPropagation(); settingsSheet(); };
        bn.appendChild(g);
      }
    } catch (e) {}
    return r;
  };
})();
