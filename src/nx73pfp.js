/* Nexus v73 — PFP shop: a friends-only line on creator items (namespace NX73, CSS nx73-*). The server decides who sees, buys and equips an item (age group and friends); this file only says so. */
(function () {
  if (window.NX73) return;
  const N = window.NX73 = {};
  const css = document.createElement('style');
  css.textContent = '.nx73-note{font-size:12px;color:var(--dim);margin:8px 0 0}';
  document.head.appendChild(css);
  const oi = window.nxpsItemSheet;
  if (typeof oi === 'function') window.nxpsItemSheet = function (id) {
    const r = oi.apply(this, arguments);
    if (typeof id === 'string' && id.indexOf('cx_') === 0) setTimeout(() => {
      const sh = document.querySelector('.nxps-sheet'); if (!sh || sh.querySelector('.nx73-note')) return;
      const p = document.createElement('p'); p.className = 'nx73-note'; p.textContent = 'Friends only: you see and buy this from friends in your own age group.';
      sh.appendChild(p);
    }, 0);
    return r;
  };
})();
