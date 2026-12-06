/* v76 Song picker (NX76): the Song option on your note. Tap it and you see a few random songs to try; "More songs" opens a
   scrollable list to pick from; then a slider chooses which 36 seconds of the track your note uses. For ALL users (not only the Owner).
   The library is only free-to-use or original tracks (the server holds the list; no typed song text, no lyrics). No audio plays:
   the song line is a label, "Title · Artist · 0:12". Friends-only is enforced by the server, not here. */
(function () {
  'use strict';
  if (window.NX76) return;
  const css = `
.nx76-pickbtn{display:flex;align-items:center;justify-content:flex-start;gap:6px;text-align:left;overflow:hidden;white-space:nowrap}
.nx76-pickbtn span{overflow:hidden;text-overflow:ellipsis}
.nx76-hint{font-size:12px;color:#98A2BA;margin:4px 2px 10px;line-height:1.45}
.nx76-sub{font-size:12.5px;color:#E2E8F5;margin:8px 2px 6px;font-weight:700;letter-spacing:.2px}
.nx76-list{display:flex;flex-direction:column;gap:8px;margin-bottom:10px}
.nx76-scroll{max-height:45vh;overflow-y:auto;-webkit-overflow-scrolling:touch;padding-right:4px}
.nx76-row{display:flex;flex-direction:column;align-items:flex-start;gap:3px;width:100%;box-sizing:border-box;min-height:46px;padding:11px 14px;border-radius:14px;border:1px solid rgba(255,255,255,.10);background:rgba(18,21,34,.85);color:#F4F6FB;text-align:left;cursor:pointer;font:inherit;transition:background .16s ease,border-color .16s ease,transform .12s ease}
.nx76-row.on{border-color:#8B6CFF;background:linear-gradient(135deg,rgba(124,92,255,.24),rgba(236,72,153,.14));box-shadow:0 4px 16px rgba(124,92,255,.18)}
.nx76-row b{font-size:15px}.nx76-row small{font-size:12px;color:#b9b2d6}
.nx76-empty{font-size:13px;color:#a59fc0;padding:12px 4px}
.nx76-add{margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,.12)}
.nx76-h3{margin:0 0 2px;font-size:17px}.nx76-sub2{display:block;color:#b9b2d6;margin-bottom:8px}
.nx76-tick{display:flex;align-items:center;gap:8px;font-size:13px;color:#d9d3ec;margin-top:8px}
.nx76-window{font-size:20px;font-weight:600;text-align:center;margin:12px 0 2px;color:#fff}
.nx76-slider{width:100%;margin:10px 0 2px;accent-color:#a78bfa}
.nx76-ends{display:flex;justify-content:space-between;font-size:12px;color:#a59fc0;margin-bottom:10px}
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const mmss = n => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0');
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const rowHtml = (t, picked) => `<button class="nx76-row${t.id === picked ? ' on' : ''}" data-t="${t.id}"><b>${esc(t.title)}</b><small>${esc(t.artist || 'Library')} · ${mmss(t.length)}</small></button>`;

  async function pick(current, cb) {
    let d;
    try { d = await api('/v75/tracks'); } catch (x) { return toast(x.message); }
    const tracks = d.tracks || [];
    const clip = d.clip || 36;
    const v = sheet(`<h2>🎵 Add music</h2><div class="nx76-body"></div>`);
    const box = v.querySelector('.nx76-body');
    const send = async (tid, start) => {
      try {
        const r = await api('/v75/note/song', { body: { track_id: tid || null, clip_start: start || 0 } });
        v.close(); cb(r.song || '', tid || 0);
        if (window.NX72 && NX72.load) await NX72.load(true);
        renderPanel(); toast(tid ? 'Song set ♪' : 'Song removed');
      } catch (x) { toast(x.message); }
    };

    // step 2: the slider picks which 36 seconds of the track the note uses
    const clipStep = t => {
      const max = Math.max(0, t.length - clip);
      box.innerHTML = `<h3 class="nx76-h3">${esc(t.title)}</h3><small class="nx76-sub2">${esc(t.artist || 'Library')}</small>
        <div class="nx76-window" id="nx76win">${mmss(0)} – ${mmss(clip)}</div>
        <input class="nx76-slider" id="nx76s" type="range" min="0" max="${max}" step="1" value="0" aria-label="Where your 36 seconds start">
        <div class="nx76-ends"><span>${mmss(0)}</span><span>${mmss(max)}</span></div>
        <div class="nx76-hint">Slide to choose your 36 seconds. No audio plays here; the note shows the track and where your clip starts.</div>
        <button class="btn full" id="nx76use">Add into Note</button>
        <button class="btn full sec" id="nx76back" style="margin-top:8px">Back to the list</button>`;
      const s = box.querySelector('#nx76s'), win = box.querySelector('#nx76win');
      if (max === 0) s.disabled = true;
      s.oninput = () => { const a = Math.floor(Number(s.value) || 0); win.textContent = `${mmss(a)} – ${mmss(a + clip)}`; };
      box.querySelector('#nx76back').onclick = () => mainStep();
      box.querySelector('#nx76use').onclick = () => {
        const n = Math.floor(Number(s.value) || 0);
        if (n < 0 || n > max) return toast('Pick a start between 0 and ' + mmss(max));
        send(t.id, n);
      };
    };

    // step 1 (v78): the library opens straight away: the full list, scrollable; Shuffle reorders it; no "Try these" gate
    const mainStep = (order) => {
      const pool = tracks;
      const pickedId = d.picked;
      const list = order || pool;
      const listHtml = pool.length ? `<div class="nx76-sub">Pick a song to add to your note</div>
          <div class="nx76-list nx76-scroll" id="nx76all">${list.map(t => rowHtml(t, pickedId)).join('')}</div>
          <button class="btn full sec" id="nx76shuf">Shuffle</button>` : '<div class="nx76-empty">No songs in the library yet.</div>';
      box.innerHTML = `<div class="nx76-hint">Free to use or original tracks only. No real chart songs, no lyrics.</div>
        ${listHtml}
        <button class="btn full sec" id="nx76none" style="margin-top:8px">No song</button>
        ${d.can_add ? `<div class="nx76-add"><label class="f">Add a library track (Owner)</label>
          <input class="in" id="nx76t" maxlength="40" placeholder="Title">
          <input class="in" id="nx76a" maxlength="40" placeholder="Artist or source" style="margin-top:6px">
          <input class="in" id="nx76d" inputmode="numeric" maxlength="4" placeholder="Length in seconds (at least 36)" style="margin-top:6px">
          <label class="nx76-tick"><input type="checkbox" id="nx76l"> Own work or free to use</label>
          <button class="btn full" id="nx76add" style="margin-top:8px">Add to library</button></div>` : ''}`;
      const byId = id => tracks.find(t => t.id === id);
      box.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const t = byId(+b.dataset.t); if (t) clipStep(t); });
      const shuf = box.querySelector('#nx76shuf');
      if (shuf) shuf.onclick = () => mainStep(shuffle(pool));
      box.querySelector('#nx76none').onclick = () => send(0, 0);
      const add = box.querySelector('#nx76add');
      if (add) add.onclick = async () => {
        try {
          await api('/v75/track/add', { body: { title: box.querySelector('#nx76t').value.trim(), artist: box.querySelector('#nx76a').value.trim(), duration_s: Number(box.querySelector('#nx76d').value), licence_ok: box.querySelector('#nx76l').checked } });
          v.close(); toast('Added to the library'); pick(current, cb);
        } catch (x) { toast(x.message); }
      };
    };
    mainStep();
  }
  window.NX76 = { pick };
})();
