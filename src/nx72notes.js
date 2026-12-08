/* v72 Story + Note (NX72): the note bubble at the top of the chat list is also your story ring.
   Your note and your friends' notes (same age group, friends only) share one row.
   PFP ring: pink #FFA6C9 when that person has an active story, otherwise the purple-to-pink gradient.
   Tap the PFP: the existing story viewer (or, with no story, your story composer / a friend's note).
   Tap the bubble: your note editor (text 60, colour, font, song line text 40) or a friend's note sheet (Message, Report).
   The song line is a text label only: no audio, no lyrics. */
(function () {
  'use strict';
  const COLORS = ['#FFFFFF', '#A78BFA', '#EC4899'];
  const FONTS = ['mono', 'sans', 'comic'];
  const FNAME = { mono: 'Mono', sans: 'Sans', comic: 'Comic' };
  const FFACE = { mono: "ui-monospace,SFMono-Regular,Menlo,monospace", sans: "'Plus Jakarta Sans',Inter,system-ui,sans-serif", comic: "'Comic Sans MS','Comic Neue',cursive" };
  const css = `
/* v72 chat-list cleanup (Paradox, 11:21 PM): the top-right refresh arrow and the 'Add your snap pic' box are hidden on the chat list only */
#panel .phead .nx40rf{display:none!important}
#panel .nx67 .nx67-add{display:none!important}
.nx72-row{display:flex;gap:10px;overflow-x:auto;padding:4px 2px 12px;margin:0 0 4px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.nx72-row::-webkit-scrollbar{display:none}
.nx72-n{flex:none;width:208px;display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;cursor:pointer;color:inherit;font:inherit;-webkit-tap-highlight-color:transparent}
.nx72-bub{width:100%;box-sizing:border-box;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:20px;border:1px solid rgba(139,92,246,.22);background:linear-gradient(155deg,rgba(19,14,34,.94),rgba(7,7,13,.98));box-shadow:0 10px 26px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.06);min-height:66px;transition:transform 180ms cubic-bezier(.22,1,.36,1),border-color 180ms}
.nx72-bub:active{transform:scale(.97)}
.nx72-n.me .nx72-bub{border-color:rgba(225,29,72,.35)}
.nx72-pfp{flex:none;display:inline-flex;padding:3px;border-radius:50%;cursor:pointer}
.nx72-pfp img,.nx72-pfp .av,.nx72-pfp > *{border-radius:50%}
.nx72-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
.nx72-st{font-size:14px;line-height:1.25;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;word-break:break-word;text-shadow:0 0 8px rgba(139,92,246,.4)}
.nx72-wv{display:inline-flex;gap:2px;align-items:flex-end;height:10px}
.nx72-wv b{width:2px;height:4px;border-radius:2px;background:#A78BFA;animation:nx72w 1s ease-in-out infinite}
.nx72-wv b:nth-child(2){animation-delay:.15s}.nx72-wv b:nth-child(3){animation-delay:.3s}.nx72-wv b:nth-child(4){animation-delay:.45s}.nx72-wv b:nth-child(5){animation-delay:.6s}
@keyframes nx72w{0%,100%{height:3px}50%{height:10px}}
.nx72-song{align-self:flex-start;max-width:100%;box-sizing:border-box;padding:2px 9px;border-radius:999px;background:linear-gradient(135deg,rgba(139,92,246,.22),rgba(225,29,72,.18));border:1px solid rgba(139,92,246,.45);color:#FFF;font-size:11px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 0 8px rgba(139,92,246,.4)}
.nx72-n>small{font-size:11px;color:#9CA3AF;padding-left:6px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nx72-chips{display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 12px}
.nx72-chip{width:36px;height:36px;border-radius:50%;border:2px solid transparent;padding:0;cursor:pointer}
.nx72-chip.on{border-color:#FFF;box-shadow:0 0 0 2px #0B0612 inset}
.nx72-fchip{border:1px solid rgba(255,255,255,.08);background:#0B0612;color:#FFF;border-radius:999px;padding:7px 14px;font:700 13px system-ui,sans-serif;cursor:pointer}
.nx72-fchip.on{background:linear-gradient(135deg,#8B5CF6,#E11D48);border-color:transparent}
.nx72-hint{font-size:12px;color:#9CA3AF;margin:-6px 0 12px}
.nx72-big{font-size:20px;line-height:1.3;padding:14px 0 6px;word-break:break-word}
.nx72-rx{display:flex;gap:8px;justify-content:center;margin:12px 0 4px}
.nx72-rx button{width:42px;height:42px;border-radius:14px;border:1px solid rgba(139,92,246,.28);background:rgba(11,6,18,.92);font-size:20px;cursor:pointer;transition:transform 160ms cubic-bezier(.22,1,.36,1),background 140ms}
.nx72-rx button:nth-child(odd){transform:rotate(-5deg)}
.nx72-rx button:nth-child(even){transform:rotate(5deg)}
.nx72-rx button:active{transform:scale(1.18) rotate(0deg);background:rgba(225,29,72,.24)}
`;
  const st = document.createElement('style'); st.id = 'nx72-css'; st.textContent = css; document.head.appendChild(st);

  const NX72 = (window.NX72 = { data: null, at: 0, sig: '', loading: null });
  const hasStory = uid => { const d = (typeof ST !== 'undefined' && ST.data) || {}; return uid === S.me.id ? !!d.mine : (d.users || []).some(g => g.user.id === uid); };
  const storyIds = () => { const d = (typeof ST !== 'undefined' && ST.data) || {}; return new Set([...(d.mine ? [S.me.id] : []), ...((d.users || []).map(g => g.user.id))]); };
  const sigOf = () => JSON.stringify([NX72.data, [...storyIds()]]);

  async function load(force) {
    if (!S.me) return null;
    if (NX72.loading) return NX72.loading;
    if (!force && NX72.data && Date.now() - NX72.at < 30000) return NX72.data;
    NX72.loading = api('/v72/notes').then(d => { NX72.data = d; NX72.at = Date.now(); return d; }).catch(() => NX72.data).finally(() => { NX72.loading = null; });
    return NX72.loading;
  }
  // fetch both sources; repaint the chat list only when something it shows has changed
  function kick(force) {
    if (!S.me) return;
    Promise.all([load(force), typeof loadStories === 'function' ? loadStories(force) : null]).then(() => {
      const sig = sigOf();
      if (sig !== NX72.sig) { NX72.sig = sig; if (S.tab === 'chat' && !S.chat && S.rail === 'home' && document.querySelector('#panel .nx72-row')) renderPanel(); }
    }).catch(() => {});
  }

  function card(it, story) {
    const u = it.user, txt = it.note;
    const ring = story ? '#E11D48' : 'linear-gradient(135deg,#8B5CF6,#E11D48)';
    const label = it.mine ? 'Your story' : esc(u.display_name) + "'s story";
    return `<div class="nx72-n${it.mine ? ' me' : ''}" role="button" tabindex="0" data-nx72="${u.id}" aria-label="${it.mine ? 'Your note' : esc(u.display_name) + "'s note"}">
      <div class="nx72-bub">
        <span class="nx72-pfp" data-nx72-pfp="${u.id}" style="background:${ring}" role="button" aria-label="${label}">${avatar(u, 40, false, '#0B0612')}</span>
        <span class="nx72-tx">
          <span class="nx72-st" style="color:${esc(it.color)};font-family:${FFACE[it.font] || FFACE.mono}">${txt ? esc(txt) : (it.mine ? '+ Note' : '…')}</span>
          <i class="nx72-wv" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b></i>
          ${it.song ? `<span class="nx72-song">♪ ${esc(it.song)}</span>` : ''}
        </span>
      </div>
      <small data-uid="${u.id}">${it.mine ? 'Your note' : esc(u.display_name)}</small>
    </div>`;
  }
  // the top row of the chat list: you first, then friends with a note or a story (at most 12)
  window.notesRow = function () {
    kick(false);
    const s = storyIds();
    const mine = { user: S.me, note: '', color: '#FFFFFF', font: 'mono', song: 'Words', mine: true };
    if (!NX72.data) return `<div class="nx72-row" aria-label="Notes">${card(mine, s.has(S.me.id))}</div>`;
    const list = NX72.data.notes.slice().sort((a, b) => (b.mine - a.mine) || (((b.note || s.has(b.user.id)) ? 1 : 0) - ((a.note || s.has(a.user.id)) ? 1 : 0)));
    return `<div class="nx72-row" aria-label="Notes">${list.slice(0, 12).map(it => card(it, s.has(it.user.id))).join('')}</div>`;
  };

  function openStoryFor(uid) {
    if (hasStory(uid)) return openStoryUser(uid);
    if (uid === S.me.id) return storyComposer();
    return noteSheet(uid);
  }
  function noteSheet(uid) {
    const it = (NX72.data && NX72.data.notes.find(n => n.user.id === uid)) || null;
    if (!it) return toast('That note is not here any more');
    const v = sheet(`<h2>${esc(it.user.display_name)}</h2>
      <div class="nx72-big" style="color:${esc(it.color)};font-family:${FFACE[it.font] || FFACE.mono}">${it.note ? esc(it.note) : 'No note yet'}</div>
      ${it.song ? `<span class="nx72-song">♪ ${esc(it.song)}</span>` : ''}
      <div class="nx72-rx" aria-label="React to note">${['❤️', '🔥', '😂', '👍', '😮'].map(em => `<button type="button" data-nrx="${em}">${em}</button>`).join('')}</div>
      <div style="height:10px"></div>
      <button class="btn full" id="nx72msg">Message</button>
      <button class="btn full sec" id="nx72rep" style="margin-top:8px">Report</button>`);
    v.querySelectorAll('[data-nrx]').forEach(b => b.onclick = async () => {
      const em = b.dataset.nrx;
      const c = S.convs.find(x => x.type === 'dm' && other(x).id === uid);
      v.close();
      if (c) { try { await api(`/conv/${c.id}/messages`, { body: { body: `${em} reacted to note${it.note ? ': "' + it.note.slice(0, 30) + '"' : ''}` } }); toast(`Reacted ${em}`); } catch { toast(`Reacted ${em}`); } }
      else toast(`Reacted ${em}`);
    });
    v.querySelector('#nx72msg').onclick = () => { const c = S.convs.find(c => c.type === 'dm' && other(c).id === uid); v.close(); if (c) openChat(c.id); else toast('Say hi from your chats first'); };
    v.querySelector('#nx72rep').onclick = async () => { try { const d = await api('/v72/note/report', { body: { user_id: uid } }); toast(d.msg || 'Thanks'); } catch (x) { toast(x.message); } };
  }
  function editor() {
    const mine = (NX72.data && NX72.data.notes.find(n => n.mine)) || {};
    let col = mine.color || '#FFFFFF', fnt = mine.font || 'mono';
    const song0 = mine.song || ''; // v75: the song line is a picked library track
    const v = sheet(`<h2>Your note</h2>
      <label class="f" for="nx72t">Note (60 characters)</label>
      <input class="in" id="nx72t" maxlength="60" placeholder="What's on your mind? 💭" value="${esc(mine.note || S.me.note || '')}">
      <label class="f">Colour</label>
      <div class="nx72-chips">${COLORS.map(c => `<button class="nx72-chip" data-c="${c}" style="background:${c}" aria-label="colour ${c}"></button>`).join('')}</div>
      <label class="f">Font</label>
      <div class="nx72-chips">${FONTS.map(f => `<button class="nx72-fchip" data-f="${f}">${FNAME[f]}</button>`).join('')}</div>
      <label class="f">Song</label>
      <button class="btn full sec nx76-pickbtn" id="nx76pick" type="button">♪ <span id="nx76lbl">${esc(song0) || 'Pick a song'}</span></button>
      <div class="nx72-hint">Library tracks only, a 36-second clip. No lyrics.</div>
      <button class="btn full" id="nx72save">Save note</button>
      <button class="btn full" id="nx72story" style="margin-top:8px">Your story</button>`);
    const paint = () => { v.querySelectorAll('[data-c]').forEach(b => b.classList.toggle('on', b.dataset.c === col)); v.querySelectorAll('[data-f]').forEach(b => b.classList.toggle('on', b.dataset.f === fnt)); };
    v.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { col = b.dataset.c; paint(); });
    v.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { fnt = b.dataset.f; paint(); });
    paint();
    v.querySelector('#nx76pick').onclick = () => window.NX76 && NX76.pick(mine.track || 0, (label, tid) => { mine.track = tid; mine.song = label; const l = v.querySelector('#nx76lbl'); if (l) l.textContent = label || 'Pick a song'; });
    v.querySelector('#nx72story').onclick = () => { v.close(); openStoryFor(S.me.id); };
    v.querySelector('#nx72save').onclick = async () => {
      const text = v.querySelector('#nx72t').value.trim();
      try {
        await api('/v72/note', { body: { note: text, color: col, font: fnt } });
        S.me.note = text; v.close(); toast('Note saved'); await load(true); renderPanel();
      } catch (x) { toast(x.message); }
    };
  }
  function bind() {
    const p = document.querySelector('#panel'); if (!p) return;
    p.querySelectorAll('.nx72-n').forEach(el => {
      const uid = +el.dataset.nx72;
      el.onclick = () => (uid === S.me.id ? editor() : noteSheet(uid));
    });
    p.querySelectorAll('[data-nx72-pfp]').forEach(el => { el.onclick = e => { e.stopPropagation(); openStoryFor(+el.dataset.nx72Pfp); }; });
    // the chat list's own story bar is this row now (its rings live in the note bubbles); the friends' Snap-shots row stays
    p.querySelectorAll('.sbar').forEach(e => e.remove());
  }

  const rp = renderPanel;
  renderPanel = function () { const r = rp.apply(this, arguments); try { bind(); } catch (e) { console.warn(e); } return r; };
  setInterval(() => { if (S.me && document.visibilityState === 'visible' && document.querySelector('#panel .nx72-row')) kick(true); }, 60000);
  NX72.load = load;
})();
