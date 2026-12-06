/* Nexus v50 - animation helper (namespaced nx50). Marks only chat messages that are NEW since the chat was drawn,
   so re-renders, scrolling and older-page loads never replay the pop-in. Touches no app state or data. */
(function () {
  'use strict';
  var reduce = false;
  try { reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
  var highest = new WeakMap(); // #msgs element -> highest numeric message id already on screen
  var queued = false;
  function maxId(els) {
    var m = 0;
    for (var i = 0; i < els.length; i++) { var n = Number(els[i].getAttribute('data-mid')); if (isFinite(n) && n > m) m = n; }
    return m;
  }
  function sweep() {
    queued = false;
    var box = document.getElementById('msgs');
    if (!box) return;
    var els = box.querySelectorAll('.msg[data-mid]');
    var st = highest.get(box);
    if (st === undefined) {
      if (els.length) { highest.set(box, maxId(els)); return; }   // first draw: history, no pop
      if (box.querySelector('.empty')) highest.set(box, 0);        // empty chat: the first arrival is new
      return;
    }
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.classList.contains('pending')) continue;
      var id = Number(el.getAttribute('data-mid'));
      if (!isFinite(id) || id <= st) continue;
      st = id;
      if (!reduce) el.classList.add('nx50-new');
    }
    highest.set(box, st);
  }
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(sweep); } }
  function start() {
    var root = document.getElementById('app') || document.body;
    new MutationObserver(schedule).observe(root, { childList: true, subtree: true });
    schedule();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
