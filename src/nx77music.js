/* v78 (NX77): the 🎵 button on your own note opens the music library straight away (no note editor in between).
   Same picker as the note's Song row (NX76.pick): pick a track, tap Add into Note, the song line is set.
   Friends-only and the age rules are not touched here. */
(function () {
  'use strict';
  if (window.NX77) return;
  const css = `.nx77-mbtn{flex:none;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:linear-gradient(135deg,#8B5CF6,#EC4899);color:#fff;font-size:16px;line-height:1;padding:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent}`;
  const st = document.createElement('style'); st.id = 'nx77-css'; st.textContent = css; document.head.appendChild(st);

  function openPicker() {
    if (!window.NX76 || !NX76.pick) return toast('Music is not ready yet');
    NX76.pick(0, () => {});
  }
  function addButton() {
    const bub = document.querySelector('#panel .nx72-n.me .nx72-bub');
    if (!bub || bub.querySelector('.nx77-mbtn')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'nx77-mbtn'; b.setAttribute('aria-label', 'Add music to your note'); b.title = 'Add music'; b.textContent = '🎵';
    b.onclick = e => { e.stopPropagation(); e.preventDefault(); openPicker(); };
    bub.appendChild(b);
  }
  if (typeof renderPanel === 'function') {
    const _rp = renderPanel;
    renderPanel = function () { const r = _rp.apply(this, arguments); try { addButton(); } catch (e) { console.warn(e); } return r; };
  }
  window.NX77 = { open: openPicker };
})();
