
'use strict';
const SKEL = '<div class="skel" aria-label="Loading"><i></i><i></i><i></i><i></i></div>';
/* ================= Nexus client ================= */
const $ = (s, el = document) => el.querySelector(s);
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const profLabel = u => (u && (u.display_name || u.username)) || 'PARADOX';
const IC = {
  phone: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
  video: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 6h11a2 2 0 0 1 2 2v1.5l4-2.5v10l-4-2.5V16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 15a3.5 3.5 0 0 0 3.5-3.5v-6a3.5 3.5 0 1 0-7 0v6A3.5 3.5 0 0 0 12 15zm6-3.5a1 1 0 1 0-2 0 4 4 0 0 1-8 0 1 1 0 1 0-2 0 6 6 0 0 0 5 5.9V20H8.5a1 1 0 1 0 0 2h7a1 1 0 1 0 0-2H13v-2.6a6 6 0 0 0 5-5.9z"/></svg>',
  micOff: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.3 2.3a1 1 0 0 0-1.4 1.4l18.4 18.4a1 1 0 0 0 1.4-1.4l-4.3-4.3A6 6 0 0 0 18 11.5a1 1 0 1 0-2 0c0 .8-.2 1.5-.6 2.1l-1.1-1.1c.1-.3.2-.7.2-1v-6a3.5 3.5 0 0 0-6.9-.9zM8.5 10.3v1.2a3.5 3.5 0 0 0 4.6 3.3zM6 11.5a1 1 0 1 0-2 0 6 6 0 0 0 5 5.9V20H8.5a1 1 0 1 0 0 2h7a1 1 0 1 0 0-2H13v-2.6c.6-.1 1.2-.3 1.7-.5l-1.6-1.6A4 4 0 0 1 6 11.5z"/></svg>',
  camOff: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.3 2.3a1 1 0 0 0-1.4 1.4L4.6 6.4A2 2 0 0 0 2 8v8a2 2 0 0 0 2 2h11c.4 0 .8-.1 1.1-.3l4.6 4.6a1 1 0 0 0 1.4-1.4zM21 7l-4 2.5V8a2 2 0 0 0-2-2H9.8L21 17.2z"/></svg>',
  flip: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 4 7.2 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.2L15 4zm3 4a5 5 0 0 1 4.9 4H19l-3 3-3-3h1.8A3 3 0 0 0 9.5 10.6L8.1 9.2A5 5 0 0 1 12 8zm-4.9 6H5l3-3 3 3H9.2a3 3 0 0 0 5.3 1.4l1.4 1.4A5 5 0 0 1 7.1 14z"/></svg>',
  hang: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1a1 1 0 0 1-.56.9 11.5 11.5 0 0 0-2.66 1.85 1 1 0 0 1-1.41-.02L.29 13.08a1 1 0 0 1 0-1.41C3.34 8.77 7.46 7 12 7s8.66 1.77 11.71 4.67a1 1 0 0 1 0 1.41l-2.48 2.48a1 1 0 0 1-1.41.02 11.3 11.3 0 0 0-2.67-1.85 1 1 0 0 1-.56-.9v-3.1A15 15 0 0 0 12 9z"/></svg>',
  playS: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.1v13.8a1 1 0 0 0 1.5.86l11-6.9a1 1 0 0 0 0-1.72l-11-6.9A1 1 0 0 0 8 5.1z"/></svg>',
  pauseS: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h3.5v14H7zm6.5 0H17v14h-3.5z"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.7 3.3a1 1 0 0 0-1-.25l-18 6a1 1 0 0 0-.1 1.86l7.6 3.3 3.3 7.6a1 1 0 0 0 .9.6h.06a1 1 0 0 0 .89-.69l6-18a1 1 0 0 0-.25-1zM11.4 11.2l4.6-4.6-4.1 6.2z"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg>',
  friends: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm7.5 0a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM1 20c0-3.3 3.6-6 8-6s8 2.7 8 6v1H1v-1zm17.2 1H23v-1c0-2.6-2.4-4.7-5.6-5.4 1.4 1.3 2.3 3 2.3 4.9V21z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6zm7 2.5v7l6-3.5-6-3.5z"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm-9 9c0-4 4-7 9-7s9 3 9 7v1H3v-1z"/></svg>',
  media: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 13 4-5 3 4 2-2 5 5H5v-2zM16 9.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  dots: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="19" cy="12" r="2.2"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 12v2h14v-1l-4-4-3 3-2-2-5 2zm11-6.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6z"/></svg>',
  smile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M8 14.5s1.5 2 4 2 4-2 4-2" stroke-linecap="round"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  addUser: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm-8 8c0-3.3 3.6-6 8-6s8 2.7 8 6v1H2v-1zM19 7h2v3h3v2h-3v3h-2v-3h-3v-2h3V7z"/></svg>',
  group: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM5.5 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zm13 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM6 19c0-3 2.7-5.5 6-5.5s6 2.5 6 5.5v1H6v-1z"/></svg>',
  qr: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm8-2h3v3h-3v-3zm3 3h3v3h-3v-3zm3-3h2v3h-2v-3zm-6 6h3v2h-3v-2zm6 0h2v2h-2v-2z"/></svg>',
  scan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/></svg>',
  speaker: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M4 9h4l5-4v14l-5-4H4V9zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.6 7.6 0 0 0-1.7-1L15 3h-4l-.4 2.7a7.6 7.6 0 0 0-1.7 1l-2.5-1-2 3.5L4.6 11a7.5 7.5 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1c.5.4 1.1.7 1.7 1L9 21h4l.4-2.7c.6-.3 1.2-.6 1.7-1l2.5 1 2-3.5-2.2-1.8zM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h1zm2 0h6V7a3 3 0 0 0-6 0v3z"/></svg>',
  palette: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a9 9 0 0 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.8-.4-1.1-.3-.3-.4-.6-.4-1 0-.9.8-1.7 1.7-1.7h2a5.4 5.4 0 0 0 5.4-5.4C22 6.4 17.5 3 12 3zM6.5 12a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9-9-9zm4.5-3a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>',
  block: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg>',
  flag: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 3h2v18H5V3zm3 1h10l-2 4 2 4H8V4z"/></svg>',
  out: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5v-2H5V5h5V3zm6.6 4.6L15.2 9l2 2H9v2h8.2l-2 2 1.4 1.4L21 12l-4.4-4.4z"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 17.2V20h2.8l8.3-8.3-2.8-2.8L4 17.2zM20.7 7a1 1 0 0 0 0-1.4l-2.3-2.3a1 1 0 0 0-1.4 0l-1.8 1.8 2.8 2.8L20.7 7z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 3h6l1 2h4v2H4V5h4l1-2zM6 8h12l-1 13H7L6 8z"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3z"/></svg>',
  compass: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.5 5.5-2.6 6.4-6.4 2.6 2.6-6.4 6.4-2.6zM12 10.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z" stroke-linejoin="round"/></svg>',
  heartF: '<svg viewBox="0 0 24 24" fill="#f23f43"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>',
  comment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4A8 8 0 1 1 20 12z"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 16V7.8l-3.3 3.3-1.4-1.4L12 4l5.7 5.7-1.4 1.4L13 7.8V16h-2zm-7 2h16v2H4v-2z"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 4h18v7H3V4zm0 9h18v7H3v-7z"/></svg>',
  playTri: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7L8 5z"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 6h3l2-2h6l2 2h3a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zm8 11a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 2h2v2h6V2h2v2h3a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3V2zm-2 8v9h14v-9H5z"/></svg>',
  quest: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 3h14v4a7 7 0 0 1-5 6.7V17h3v4H7v-4h3v-3.3A7 7 0 0 1 5 7V3z"/></svg>',
  shop: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 7h16l-1 13H5L4 7zm4 0a4 4 0 0 1 8 0h-2a2 2 0 0 0-4 0H8z"/></svg>',
  rocket: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 3c3.5 0 6 0 7 1 1 1 1 3.5 1 7l-6 6-4-4-4-4 6-6zM8 13l3 3-3 3H5v-3l3-3zm6.5-6.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 3h11a2 2 0 0 1 2 2v11h-2V5H8V3zM5 7h10a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"/></svg>',
};
const sz = (svg, n, style = '') => svg.replace('<svg', `<svg width="${n}" height="${n}" style="${style}"`);
const PRESETS = { 1: ['#7B5CFF', '#4F46E5'], 2: ['#f47b67', '#e0407b'], 3: ['#23a55a', '#0e7a6b'], 4: ['#f0b232', '#e67e22'], 5: ['#00a8fc', '#3949ab'], 6: ['#eb459e', '#8e44ad'], 7: ['#5865F2', '#00a8fc'], 8: ['#2c3e50', '#7f8c8d'] };
const FACE = { 1: '🦊', 2: '🐱', 3: '🐸', 4: '🦁', 5: '🐬', 6: '🦄', 7: '🤖', 8: '🐺' };
const COLORS = ['#5865F2', '#7B5CFF', '#eb459e', '#f23f43', '#f47b67', '#f0b232', '#23a55a', '#00a8fc', '#1abc9c', '#2c3e50'];
const STATUS = { online: ['Online', 'online'], idle: ['Idle', 'idle'], dnd: ['Do Not Disturb', 'dnd'], invisible: ['Invisible', 'invisible'], offline: ['Offline', 'offline'] };
const EMOJIS = '😀 😂 🤣 😊 😍 🥰 😘 😎 🤩 🥳 😇 🙂 😉 😜 🤪 🤔 🤫 😴 😮 😱 😭 😢 😡 🤯 🥺 😤 🙄 😏 😈 💀 👻 👽 🤖 🎃 💩 👍 👎 👏 🙌 🙏 💪 🤝 ✌️ 🤞 👀 🫡 ❤️ 🧡 💛 💚 💙 💜 🖤 💔 💯 🔥 ✨ ⭐ 🌙 ☀️ ⚡ 🌈 🎉 🎮 🎧 🎵 📸 🎬 🏆 ⚔️ 🛡️ 🍕 🍔 🍟 🍩 ☕ 🧋 🚀 💎 🗿 ✅ ❌ ❓'.split(' ');

let S = { token: localStorage.getItem('nx_token') || '', me: null, convs: [], servers: [], pending: 0, tab: 'chat', rail: localStorage.getItem('nx_rail') || 'home', chat: null, filter: '', lastKey: '', friends: null };
const prefs = JSON.parse(localStorage.getItem('nx_prefs') || '{}');
const savePrefs = () => localStorage.setItem('nx_prefs', JSON.stringify(prefs));
const cpref = id => (prefs['c' + id] ||= {});
const unlocked = new Set();

async function api(path, opts = {}) {
  if (window.NXSB && typeof window.NXSB.request === 'function') {
    return await window.NXSB.request(path, opts);
  }
  throw new Error('Supabase client is not initialized');
}
function toast(msg, ms = 2200) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; app.appendChild(t); setTimeout(() => t.remove(), ms); }
function copy(text) { (navigator.clipboard?.writeText(text) || Promise.reject()).then(() => toast('Copied!'), async () => { (await NXUI.ask('Copy this:', text)); }); }

const TICK = '<svg viewBox="0 0 24 24" width="15" height="15" aria-label="Verified"><path fill="#1d9bf0" d="M22.5 12.5c0-1.58-.88-2.95-2.18-3.65.15-.44.23-.91.23-1.4 0-2.21-1.71-4-3.82-4-.47 0-.92.08-1.34.25C14.79 2.31 13.49 1.5 12 1.5s-2.79.81-3.39 2.2a3.6 3.6 0 0 0-1.34-.25c-2.11 0-3.82 1.79-3.82 4 0 .49.08.96.23 1.4C2.38 9.55 1.5 10.92 1.5 12.5c0 1.5.8 2.8 1.97 3.52-.02.16-.03.32-.03.48 0 2.21 1.71 4 3.82 4 .47 0 .92-.08 1.34-.25.6 1.39 1.9 2.25 3.4 2.25s2.8-.86 3.4-2.25c.42.17.87.25 1.34.25 2.11 0 3.82-1.79 3.82-4 0-.16-.01-.32-.03-.48 1.17-.72 1.97-2.02 1.97-3.52z"/><path fill="#fff" d="M10.6 16.2 7 12.6l1.4-1.4 2.2 2.2 5-5 1.4 1.4z"/></svg>';
// small inline role badges next to a name: 👑 Owner, 🛡️ Elder, blue tick = verified
function rb(u) { if (!u) return ''; let s = ''; if (u.role === 'owner') s += '<span class="rbadge owner" title="Owner of Nexus">👑</span>'; else if (u.role === 'elder') s += '<span class="rbadge elder" title="Elder">🛡️</span>'; if (u.verified) s += `<span class="rbadge tick" title="Verified">${TICK}</span>`; return s; }
function roleChips(u) { const c = []; if (u.role === 'owner') c.push(['👑', 'Owner', '#f0b232']); if (u.role === 'elder') c.push(['🛡️', 'Elder', '#5865F2']); if (u.verified) c.push(['✔', 'Verified', '#1d9bf0']); return c; }
const isStaffMe = () => S.me && (S.me.role === 'owner' || S.me.role === 'elder');
const isSusp = () => !!(S.me && S.me.susp_until && S.me.susp_until > Date.now());
const untilTxt = t => new Date(t).toLocaleString([], { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
function suspLockHtml(what) { return `<div class="tab"><div class="susp-lock"><div class="big">⛔</div><h2>${esc(what)} is locked</h2><p>Your account is suspended until<br><b>${esc(untilTxt(S.me.susp_until))}</b></p>${S.me.susp_reason ? `<p class="sub">Reason: ${esc(S.me.susp_reason)}</p>` : ''}<p class="sub">You can still chat with friends in DMs. It unlocks by itself when the time ends.</p></div></div>`; }
function drawTopbars() {
  let tb = document.getElementById('topbars'); const main = document.getElementById('main'); if (!main) return;
  if (!tb) { tb = document.createElement('div'); tb.id = 'topbars'; main.before(tb); }
  let h = '';
  if (isSusp()) h += `<div class="tbar susp">⛔ Suspended until ${esc(untilTxt(S.me.susp_until))}${S.me.susp_reason ? ' — ' + esc(S.me.susp_reason) : ''}</div>`;
  const an = S.ann; if (an && an.text && localStorage.getItem('nx_ann_x') !== String(an.id)) h += `<div class="tbar ann"><span>📢 <b>Nexus</b> · ${linkify(an.text)}</span><button aria-label="Hide announcement" data-annx>✕</button></div>`;
  tb.innerHTML = h;
  const x = tb.querySelector('[data-annx]'); if (x) x.onclick = () => { localStorage.setItem('nx_ann_x', String(an.id)); drawTopbars(); };
  if (S.suspWas !== isSusp()) { const was = S.suspWas; S.suspWas = isSusp(); if (was !== undefined && ['media', 'openmedia', 'discover'].includes(S.tab) && !document.querySelector('.veil')) renderTab(); }
}
function showNotices(list) {
  for (const n of list || []) {
    if (S.noticeShown?.has(n.id)) continue; (S.noticeShown ||= new Set()).add(n.id);
    const v = sheet(`<div style="text-align:center"><h2>${esc(n.title)}</h2><p class="sub" style="white-space:pre-wrap">${esc(n.body)}</p><p class="note">From the Nexus Team · ${esc(timeLong(n.created_at))}</p><button class="btn full" data-ok>OK, I understand</button></div>`);
    const done = () => api('/notice/seen', { body: { id: n.id } }).catch(() => {});
    v.querySelector('[data-ok]').onclick = () => { v.close(); done(); };
  }
}
function avatar(u, size = 40, dot = true, bg = 'var(--bg2)') {
  const st = u?.status || 'offline';
  const d = dot ? `<i class="dot ${STATUS[st]?.[1] || 'offline'}" style="border-color:${bg}"></i>` : '';
  const a = u?.avatar || '';
  const pv = u?.id ? ` data-pv="${u.id}"` : '';
  if (a && !a.startsWith('p:')) return `<span class="av"${pv} style="width:${size}px;height:${size}px"><img src="${esc(a)}" alt="" loading="lazy">${d}</span>`;
  const n = (a.match(/^p:(\d)$/) || [, '1'])[1]; const [c1, c2] = PRESETS[n];
  return `<span class="av"${pv} style="width:${size}px;height:${size}px;background:linear-gradient(135deg,${c1},${c2});font-size:${Math.round(size * .5)}px">${FACE[n]}${d}</span>`;
}
function convAvatar(c, size = 44) {
  if (c.type === 'dm') return avatar(other(c), size);
  return `<span class="grpav" style="width:${size}px;height:${size}px;font-size:${size * .45}px">👥</span>`;
}
function other(c) { return c.members.find(m => m.id !== S.me.id) || c.members[0] || {}; }
function nickOf(c, u) { return (c?.settings?.nicks || {})[u?.id] || ''; }
function convTitle(c) {
  if (c.type === 'dm') { const o = other(c); return nickOf(c, o) || o.display_name || o.username || 'Chat'; }
  return c.name || c.members.filter(m => m.id !== S.me.id).map(m => nickOf(c, m) || m.display_name).join(', ') || 'Group';
}
function serverIcon(s) { if (s.icon) return `<img src="${esc(s.icon)}" alt="">`; return esc(s.name.split(/\s+/).map(w => [...w][0] || '').join('').slice(0, 3)); }
const sameDay = (a, b) => a.toDateString() === b.toDateString();
function timeShort(t) {
  const d = new Date(t), n = new Date(); if (sameDay(d, n)) return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const y = new Date(n); y.setDate(n.getDate() - 1); if (sameDay(d, y)) return 'Yesterday';
  return d.toLocaleDateString([], { day: 'numeric', month: 'short' });
}
function timeLong(t) {
  const d = new Date(t), n = new Date(); const tm = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  if (sameDay(d, n)) return 'Today at ' + tm; const y = new Date(n); y.setDate(n.getDate() - 1);
  if (sameDay(d, y)) return 'Yesterday at ' + tm; return d.toLocaleDateString() + ' ' + tm;
}
const dayLabel = t => new Date(t).toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const linkify = s => esc(s).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');

/* ---------- boot / auth ---------- */
async function boot(tries = 0, sessionOverride = null) {
  if (boot._busy) return;
  boot._busy = true;
  try {
    const qp = new URLSearchParams(location.search);
    const hp = new URLSearchParams(location.hash.replace(/^#/, ''));
    const oauthErr = qp.get('error_description') || hp.get('error_description') || qp.get('error') || hp.get('error');
    if (oauthErr) {
      S.banMsg = oauthErr.replace(/\+/g, ' ');
      try { history.replaceState(null, '', location.pathname); } catch {}
    }
    if (window.NXSB?.client) {
      if (!boot._authSub) {
        boot._authSub = true;
        NXSB.client.auth.onAuthStateChange((ev, sess) => {
          if ((ev === 'SIGNED_IN' || ev === 'INITIAL_SESSION' || ev === 'TOKEN_REFRESHED') && sess && !S.me && !S._manualAuth) {
            if (location.search.includes('code=') || location.hash.includes('access_token=')) {
              try { history.replaceState(null, '', location.pathname); } catch {}
            }
            setTimeout(() => boot(0, sess), 0);
          } else if (ev === 'SIGNED_OUT' && S.me) {
            logoutLocal();
          }
        });
      }
      const session = sessionOverride || (await NXSB.client.auth.getSession()).data?.session;
      if (session) {
        if (qp.has('code') || location.hash.includes('access_token=')) {
          try { history.replaceState(null, '', location.pathname); } catch {}
        }
        S.token = session.access_token;
        localStorage.setItem('nx_token', S.token);
        const me = await NXSB.ensureMe(session);
        if (me) {
          S.me = me;
          S.discoverFlag = me.discoverable;
          apkToken(S.token);
          renderShell();
          startLoop();
          maybeDiscoverPrompt();
          setTimeout(maybeAskMediaPerms, 5000);
          $('#splash')?.remove();
          return;
        }
      } else {
        S.token = '';
        localStorage.removeItem('nx_token');
      }
    }
  } catch (e) {
    if (tries < 2 && /fetch|network/i.test(String(e?.message || e))) {
      app.innerHTML = `<div class="splash"><img src="logo.svg" alt="Nexus logo"><h1>NEXUS</h1><p>Connecting… ${tries > 0 ? 'check your internet' : ''}</p></div>`;
      boot._busy = false;
      setTimeout(() => boot(tries + 1), 1400);
      return;
    }
    if (e?.message) S.banMsg = e.message;
  } finally {
    boot._busy = false;
  }
  renderAuth();
  $('#splash')?.remove();
}
function logoutLocal() {
  apkToken('');
  S.token = '';
  S.me = null;
  S.convs = [];
  S.servers = [];
  S.lastKey = '';
  localStorage.removeItem('nx_token');
  try { window.NXSB?.stopRealtime?.(); window.NXSB?.client?.auth?.signOut?.(); } catch {}
  stopLoop();
  endCallLocal && endCallLocal(true);
  renderAuth();
}
function wireUsernameSuggest(dn, un, stat, box, chips) {
  let timer = 0, seq = 0, typedUn = false;
  const setStat = (cls, txt) => { stat.className = 'unstat ' + cls; stat.textContent = txt; };
  const run = async () => {
    const my = ++seq; const u = un.value.trim(); const name = dn.value.trim();
    if (!u && !name) { setStat('', ''); box.classList.add('hidden'); return; }
    if (u) setStat('wait', 'Checking…');
    try {
      const d = await api('/username/suggest?name=' + encodeURIComponent(name) + '&u=' + encodeURIComponent(u));
      if (my !== seq) return;
      if (d.check) {
        if (d.check.available) setStat('ok', '✓ @' + d.check.username + ' is available');
        else setStat('bad', d.check.reason === 'taken' ? '✗ @' + d.check.username + ' is taken' : '✗ ' + d.check.reason);
      } else setStat('', '');
      const showSug = d.suggestions.length && !(d.check && d.check.available && typedUn);
      chips.innerHTML = d.suggestions.map(s => `<button type="button" data-u="${esc(s)}">@${esc(s)}</button>`).join('');
      box.classList.toggle('hidden', !showSug);
      chips.querySelectorAll('button').forEach(b => b.onclick = () => {
        un.value = b.dataset.u; typedUn = true; chips.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
        setStat('ok', '✓ @' + b.dataset.u + ' is available'); clearTimeout(timer); timer = setTimeout(run, 50);
      });
    } catch (e) { if (my === seq) setStat('', ''); }
  };
  const later = (ms = 350) => { clearTimeout(timer); timer = setTimeout(run, ms); };
  dn.addEventListener('input', () => { if (!typedUn) un.value = ''; later(); });
  un.addEventListener('input', () => {
    const v = un.value.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_.]/g, '');
    if (v !== un.value) un.value = v;
    typedUn = !!v; later();
  });
}
let _nxInstallPrompt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); _nxInstallPrompt = e; });
const NX_APK_URL = 'https://github.com/dastumpa1917-crypto/nexus-app/releases/download/latest-apk/app-debug.apk';
const NX_RELEASES_URL = 'https://github.com/dastumpa1917-crypto/nexus-app/releases';
function isBrowserVisit() {
  if (window.NexusAndroid || window.Capacitor || /NexusApp/i.test(navigator.userAgent)) return false;
  try {
    if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return false;
    if (navigator.standalone === true) return false;
  } catch {}
  return true;
}
function apkCardHtml(id = 'nxApkCard') {
  return `<button type="button" class="nx-apk-card" id="${id}">
    <span class="nx-apk-ic">📱</span>
    <span class="nx-apk-txt"><b>Get Nexus for Android (.apk)</b><small>v1.0.0 · Use without browser like a mobile app</small></span>
    <span class="nx-apk-go">Get App</span>
  </button>`;
}
function openApkDownloadSheet() {
  const v = sheet(`<div style="display:flex;align-items:center;gap:12px"><img src="logo.svg" width="44" height="44" alt="Nexus"><div><h2 style="margin:0">Nexus Mobile App</h2><small style="color:var(--muted)">by PARADOX · Run without browser</small></div></div>
    <div class="nx-apk-badges"><span>v1.0.0 APK</span><span>Android 8.0+</span><span class="red">Direct Download</span></div>
    <a class="nx-apk-dl nx-apk-btn" href="${NX_APK_URL}" download="Nexus.apk" rel="noopener noreferrer" id="nxSheetDl">⬇️ Download Nexus.apk</a>
    <div class="nx-apk-steps">
      <div class="nx-apk-step"><i>1</i><div><b>Download APK</b><small>Tap "Download Nexus.apk" above to save the installer.</small></div></div>
      <div class="nx-apk-step"><i>2</i><div><b>Allow Unknown Sources</b><small>If prompted, tap Settings → Allow from this source.</small></div></div>
      <div class="nx-apk-step"><i>3</i><div><b>Open Without Browser</b><small>Tap Install and launch Nexus straight from your home screen.</small></div></div>
    </div>
    <button type="button" class="btn full sec" id="nxInstallPwa">⚡ Install Web App (Instant PWA)</button>
    <a class="nx-apk-fallback" href="${NX_RELEASES_URL}" target="_blank" rel="noopener noreferrer">View Releases on GitHub →</a>`);
  const dlBtn = $('#nxSheetDl', v);
  if (dlBtn) dlBtn.addEventListener('click', () => { toast('Downloading Nexus.apk… open it to install 📱'); });
  const pwa = $('#nxInstallPwa', v);
  if (pwa) pwa.onclick = async () => {
    if (_nxInstallPrompt) {
      try { await _nxInstallPrompt.prompt(); await _nxInstallPrompt.userChoice; _nxInstallPrompt = null; v.close(); return; } catch {}
    }
    toast('Open browser menu (⋮) → "Install app" or "Add to Home screen"');
  };
}
function showApkBrowserPopup(force) {
  if (!isBrowserVisit()) return;
  if (!force && sessionStorage.getItem('nx_apk_pop_x') === '1') return;
  if (document.getElementById('nxApkPopup')) return;
  const pop = document.createElement('div');
  pop.id = 'nxApkPopup';
  pop.className = 'nx-apk-pop' + (document.querySelector('.auth') ? ' on-auth' : '');
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-label', 'Download Nexus APK');
  pop.innerHTML = `<span class="pop-ic"><img src="logo.svg" alt="Nexus"></span>
    <span class="pop-txt"><b>Download Nexus APK</b><small>Use without browser like a mobile app</small></span>
    <a class="pop-dl" id="nxPopDl" href="${NX_APK_URL}" download="Nexus.apk" rel="noopener noreferrer">⬇️ Download</a>
    <button type="button" class="pop-x" id="nxPopX" aria-label="Close popup">✕</button>`;
  document.body.appendChild(pop);
  requestAnimationFrame(() => pop.classList.add('show'));
  pop.querySelector('#nxPopX').onclick = () => {
    sessionStorage.setItem('nx_apk_pop_x', '1');
    pop.classList.remove('show');
    setTimeout(() => pop.remove(), 260);
  };
  pop.querySelector('#nxPopDl').addEventListener('click', () => {
    toast('Downloading Nexus.apk… open it to install 📱');
    sessionStorage.setItem('nx_apk_pop_x', '1');
    setTimeout(() => {
      pop.classList.remove('show');
      setTimeout(() => pop.remove(), 260);
    }, 300);
  });
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => setTimeout(() => showApkBrowserPopup(false), 400));
} else {
  setTimeout(() => showApkBrowserPopup(false), 400);
}
setInterval(() => {
  const p = document.getElementById('nxApkPopup');
  if (!p) return;
  p.classList.toggle('on-auth', !!document.querySelector('.auth'));
  const hide = !!document.querySelector('#chat:not(.hidden), .veil, .nx42-scr');
  p.style.display = hide ? 'none' : '';
}, 600);

function renderAuth(mode = 'login') {
  const eye = id => `<button type="button" class="eye" data-eye="${id}" aria-label="Show password">👁️</button>`;
  let ageGroup = '18+';
  app.innerHTML = `<div class="auth">
    <div class="brand"><img src="logo.svg" alt="Nexus logo"><h1>NEXUS</h1><p>${mode === 'login' ? 'Welcome back!' : 'Create your account'}</p></div>
    <div class="seg"><button data-m="login" class="${mode === 'login' ? 'on' : ''}">Log In</button><button data-m="signup" class="${mode === 'signup' ? 'on' : ''}">Sign Up</button></div>
    <form id="authf" autocomplete="on" novalidate>
      ${mode === 'signup' ? '<label class="f" for="em">Email</label><input class="in" id="em" type="email" autocomplete="email" placeholder="you@example.com" required><label class="f" for="dn">Display name</label><input class="in" id="dn" maxlength="32" placeholder="What friends see">' : ''}
      <label class="f" for="un">${mode === 'login' ? 'Email or Username' : 'Username (your ID)'}</label><input class="in" id="un" autocapitalize="none" autocomplete="username" maxlength="64" placeholder="${mode === 'login' ? 'email or username' : 'username'}" required>
      ${mode === 'signup' ? '<div class="unstat" id="unstat" aria-live="polite"></div><div class="unsug hidden" id="unsug"><span>Suggestions</span><div class="unchips" id="unchips"></div></div><label class="f">Age Group (Safety Wall)</label><div class="seg" id="ageseg"><button type="button" data-ag="u18">Under 18</button><button type="button" data-ag="18+" class="on">18+</button></div>' : ''}
      <label class="f" for="pw">Password</label><div class="pwrap"><input class="in" id="pw" type="password" autocomplete="${mode === 'login' ? 'current-password' : 'new-password'}" placeholder="••••••" required>${eye('pw')}</div>
      ${mode === 'signup' ? `<div class="pwmeter" id="pwm"><i></i><span></span></div><label class="f" for="pw2">Repeat password</label><div class="pwrap"><input class="in" id="pw2" type="password" autocomplete="new-password" placeholder="••••••" required>${eye('pw2')}</div>` : ''}
      <div class="err" id="aerr" role="alert"></div>
      <button class="btn full" type="submit">${mode === 'login' ? 'Log In' : 'Create Account'}</button>
      ${mode === 'login' ? `<button type="button" class="rc-forgot${(S.rcFails || 0) >= 2 ? ' rc-big' : ''}" id="rcforgot">${(S.rcFails || 0) >= 2 ? '🔑 Forgot password? Reset it here' : 'Forgot password?'}</button>` : ''}
    </form>
    ${apkCardHtml('authApk')}
    <p class="note">${mode === 'signup' ? 'Under-18 and 18+ spaces stay separated. Friends add you with your friend code. 🔒' : 'New here? Tap Sign Up to create an account.'}</p></div>`;
  const apkBtn = $('#authApk'); if (apkBtn) apkBtn.onclick = openApkDownloadSheet;
  app.querySelectorAll('.seg button[data-m]').forEach(b => b.onclick = () => renderAuth(b.dataset.m));
  app.querySelectorAll('#ageseg button').forEach(b => b.onclick = () => { ageGroup = b.dataset.ag; app.querySelectorAll('#ageseg button').forEach(x => x.classList.toggle('on', x === b)); });
  app.querySelectorAll('[data-eye]').forEach(b => b.onclick = () => { const i = $('#' + b.dataset.eye); const show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.textContent = show ? '🙈' : '👁️'; b.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); });
  if (mode === 'signup') wireUsernameSuggest($('#dn'), $('#un'), $('#unstat'), $('#unsug'), $('#unchips'));
  const err = $('#aerr');
  app.querySelectorAll('#authf input').forEach(i => i.addEventListener('input', () => { err.textContent = ''; i.classList.remove('bad'); }));
  if (mode === 'signup') $('#pw').addEventListener('input', () => {
    const v = $('#pw').value; let s = 0; if (v.length >= 6) s++; if (v.length >= 10) s++; if (/[0-9]/.test(v) && /[a-zA-Z]/.test(v)) s++; if (/[^a-zA-Z0-9]/.test(v)) s++;
    const m = $('#pwm'); m.dataset.s = v ? Math.max(1, s) : 0; m.querySelector('span').textContent = !v ? '' : v.length < 6 ? 'Too short (min 6)' : ['', 'Weak', 'OK', 'Good', 'Strong'][Math.max(1, s)];
  });
  const bad = (id, msg) => { err.textContent = msg; const i = $('#' + id); if (i) { i.classList.add('bad'); i.focus(); } return false; };
  $('#authf').onsubmit = async e => {
    e.preventDefault();
    const un = $('#un').value.trim().toLowerCase().replace(/^@/, ''), pw = $('#pw').value; err.textContent = '';
    if (mode === 'signup') {
      const em = ($('#em')?.value || '').trim();
      if (!em || !em.includes('@')) return bad('em', 'Enter a valid email address');
      if (!/^[a-z0-9_.]{3,24}$/.test(un)) return bad('un', 'Username: 3-24 letters, numbers, _ or .');
    } else if (!un) return bad('un', 'Type your email or username');
    if (!pw) return bad('pw', 'Type your password');
    if (mode === 'signup' && pw.length < 6) return bad('pw', 'Password must be at least 6 characters');
    if (mode === 'signup' && pw !== $('#pw2').value) return bad('pw2', 'Passwords do not match');
    const btn = $('#authf button[type="submit"]'); btn.disabled = true; btn.textContent = mode === 'login' ? 'Logging in…' : 'Creating…';
    S._manualAuth = true;
    try {
      const body = mode === 'login'
        ? { email: un.includes('@') ? un : '', username: un, password: pw }
        : { email: $('#em').value.trim(), username: un, password: pw, display_name: $('#dn')?.value, age_group: ageGroup };
      const d = await api(mode === 'login' ? '/login' : '/signup', { body });
      afterLogin(d, mode === 'signup');
    } catch (x) { err.textContent = x.message; btn.disabled = false; btn.textContent = mode === 'login' ? 'Log In' : 'Create Account'; if (mode === 'login' && !/internet/i.test(x.message)) { S.rcFails = (S.rcFails || 0) + 1; if (S.rcFails >= 2 && window.rcOnLoginFail) rcOnLoginFail(un); } }
    finally { S._manualAuth = false; }
  };
  const rcf = $('#rcforgot'); if (rcf) rcf.onclick = () => { if (window.rcForgotSheet) rcForgotSheet($('#un').value.trim()); else toast('Use your account email to reset password'); };
  if (S.banMsg) { const e = $('#aerr'); if (e) e.innerHTML = '⛔ ' + esc(S.banMsg); S.banMsg = ''; }
}
function afterLogin(d, isNew) {
  S.token = d.token; localStorage.setItem('nx_token', d.token); S.me = d.me; S.tab = 'chat'; S.rail = 'home'; apkToken(d.token);
  renderShell(); startLoop(); setTimeout(maybeAskMediaPerms, 6000);
  if (isNew) setTimeout(welcomeSheet, 400); else setTimeout(async () => { try { S.discoverFlag = (await api('/me')).discover; maybeDiscoverPrompt(); } catch {} }, 600);
}
function welcomeSheet() {
  sheet(`<h2>Welcome to Nexus, ${esc(S.me.display_name)}! 🎉</h2>
    <p class="sub">Your friend code is</p><div class="code" style="margin:6px 0 12px">${esc(S.me.friend_code)}</div>
    <p class="sub">Share it (or your QR) with friends so they can add you. Then start a DM, make a group, or create your own server.</p>
    <button class="btn full" data-close>Let's go 🚀</button>`, () => { S.discoverFlag = null; setTimeout(maybeDiscoverPrompt, 300); });
}
function maybeDiscoverPrompt() {
  if (S.discoverFlag !== null && S.discoverFlag !== undefined) return;
  if (sessionStorage.getItem('nx_dp')) return; sessionStorage.setItem('nx_dp', '1');
  const v = sheet(`<div style="text-align:center;font-size:44px">🧭</div><h2 style="text-align:center">Let people find you?</h2>
    <p class="sub" style="text-align:center">Turn on <b>Show me in Discovery</b> and other Nexus users can see your name, avatar and bio and send you a friend request. You choose who to accept. Your friend code stays private.</p>
    <button class="btn full" id="dpy">Yes, show me in Discovery</button><button class="btn full sec" id="dpn">Not now</button>
    <p class="note">You can change this anytime in Settings → Privacy & Safety.</p>`);
  const set = async on => { v.close(); try { await api('/me', { body: { discoverable: on } }); S.discoverFlag = on ? 1 : 0; toast(on ? 'You are now visible in Discover 🧭' : 'OK, you stay hidden'); if (S.tab === 'discover') renderTab(); } catch (x) { toast(x.message); } };
  $('#dpy', v).onclick = () => set(true); $('#dpn', v).onclick = () => set(false);
}

/* ---------- shell ---------- */
function renderShell() {
  app.innerHTML = `<div class="main" id="main"></div>
  <nav class="bottom" aria-label="Main"><span class="npill" aria-hidden="true"></span>
    <button data-tab="chat"><i class="ni">${IC.chat}</i><span>Chat</span></button>
    <button data-tab="discover"><i class="ni">${IC.compass}</i><span>Discovery</span></button>
    <button data-tab="openmedia"><i class="ni">${IC.play}</i><span>Open Media</span></button>
    <button data-tab="profile"><i class="ni">${IC.user}</i><span>Profile</span></button>
    <button data-tab="media"><i class="ni">${IC.media}</i><span>Media</span></button>
  </nav>`;
  app.querySelectorAll('nav.bottom button').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; renderTab(); });
  renderTab(); drawTopbars();
}
function navBadges() {
  const dmUnread = S.convs.reduce((a, c) => a + (c.unread || 0), 0);
  const set = (tab, n) => { const b = app.querySelector(`nav.bottom [data-tab="${tab}"]`); if (!b) return; b.querySelector('.badge')?.remove(); if (n) b.insertAdjacentHTML('beforeend', `<span class="badge">${n > 99 ? '99+' : n}</span>`); };
  set('chat', dmUnread + S.pending);
}
const NAVT = ['chat', 'discover', 'openmedia', 'profile', 'media']; // v44: Roulette left the bottom bar (it opens from the Chat screen now, like Friends)
function renderTab() {
  app.querySelectorAll('nav.bottom button').forEach(b => b.classList.toggle('on', b.dataset.tab === S.tab));
  const nv = app.querySelector('nav.bottom'); if (nv) { const ix = NAVT.indexOf(S.tab); nv.style.setProperty('--i', Math.max(0, ix)); nv.classList.toggle('nopill', ix < 0); }
  const m = $('#main'); if (!m) return;
  if (renderTab._t !== S.tab) { const a = NAVT.indexOf(renderTab._t), b2 = NAVT.indexOf(S.tab); m.classList.remove('tabin', 'tabl'); void m.offsetWidth; m.classList.add('tabin'); if (a > b2) m.classList.add('tabl'); renderTab._t = S.tab; }
  if (S.tab === 'chat') renderChatTab(m);
  else if (S.tab === 'friends') renderFriendsTab(m);
  else if (S.tab === 'profile') renderProfileTab(m);
  else if (S.tab === 'media') renderMediaTab(m);
  else if (S.tab === 'discover') renderDiscoverTab(m);
  else if (S.tab === 'roulette' && window.NX42RL) NX42RL.render(m); // v42 🎲 Roulette (nx58.js)
  else renderOpenMediaTab(m);
  navBadges();
}
const soonPage = (ic, t, p, tag) => `<div class="tab"><div class="soon-page"><div class="icon">${ic}</div><h2>${t}</h2><p>${p}</p><span class="tagp">🚧 Coming soon · ${tag}</span></div></div>`;

/* ---------- chat tab ---------- */
function renderChatTab(m) {
  if (S.rail !== 'home' && !S.servers.find(s => String(s.id) === String(S.rail))) S.rail = 'home';
  const dmUnread = S.convs.reduce((a, c) => a + (c.unread || 0), 0);
  m.innerHTML = `<div class="rail" id="rail" aria-label="Servers">
      <button class="ricon home ${S.rail === 'home' ? 'on' : ''}" data-rail="home" title="Direct Messages"><i class="pill"></i><img src="logo.svg" alt="Home">${dmUnread ? `<span class="badge">${dmUnread}</span>` : ''}</button>
      <div class="rsep"></div>
      ${S.servers.map(s => `<button class="ricon ${String(S.rail) === String(s.id) ? 'on' : ''} ${s.channels.some(c => c.unread) ? 'unread' : ''}" data-rail="${s.id}" title="${esc(s.name)}" style="background:${s.icon ? 'var(--bg)' : esc(s.color)}"><i class="pill"></i>${serverIcon(s)}</button>`).join('')}
      <button class="ricon add" data-act="addServer" title="Add a server" aria-label="Add a server">+</button>
    </div><div class="panel" id="panel"></div>`;
  m.querySelectorAll('[data-rail]').forEach(b => b.onclick = () => { S.rail = b.dataset.rail; localStorage.setItem('nx_rail', S.rail); renderChatTab(m); });
  m.querySelector('[data-act=addServer]').onclick = addServerSheet;
  renderPanel();
}
function renderPanel() {
  const p = $('#panel'); if (!p) return;
  const sc = p.querySelector('.scroll')?.scrollTop || 0;
  if (S.rail === 'home') {
    const f = S.filter.toLowerCase();
    const list = S.convs.filter(c => !f || convTitle(c).toLowerCase().includes(f));
    const keepFocus = document.activeElement?.id === 'q';
    p.innerHTML = `<div class="phead"><span class="grow" style="text-transform:uppercase;letter-spacing:.5px">${esc(profLabel(S.me))} <span style="color:var(--dim)">⌄</span></span><button class="iconbtn" data-act="newGroup" aria-label="New group">${IC.edit}</button></div>
      <label class="search">${IC.search}<input id="q" placeholder="Search chats" value="${esc(S.filter)}" aria-label="Search chats"></label>
      <div class="quick"><button data-act="gofriends" style="position:relative">${IC.friends}Friends${S.pending ? `<span class="badge" style="position:absolute;top:4px;right:6px;border-color:var(--bg3)">${S.pending}</span>` : ''}</button><button data-act="addByName">${IC.addUser}Add Friend</button><button data-act="newGroup">${IC.group}New Group</button><button data-act="scan">${IC.scan}Scan QR</button></div>
      <div class="scroll">
      ${S.pending ? `<button class="banner-req" data-act="gofriends">${sz(IC.addUser, 22)}<span style="flex:1">${S.pending} friend request${S.pending > 1 ? 's' : ''}</span><span class="badge">${S.pending}</span></button>` : ''}
      ${notesRow()}
      <button class="row helprow" data-act="help"><span class="grpav" style="width:44px;height:44px;font-size:22px;background:linear-gradient(135deg,#5865F2,#9b59b6)">🤖</span><span class="t"><span class="n">Nexus Help</span><span class="s">Questions, bugs, complaints</span></span></button>
      ${list.some(c => c.type === 'group') ? `<div class="sect">Group chats (${list.filter(c => c.type === 'group').length})</div>` + list.filter(c => c.type === 'group').map(convRow).join('') : ''}
      <div class="sect">Messages ${list.filter(c => c.type === 'dm').length ? '<span class="cnt">' + list.filter(c => c.type === 'dm').length + '</span>' : ''}</div>
      ${list.filter(c => c.type === 'dm').length ? list.filter(c => c.type === 'dm').map(convRow).join('') : `<div class="empty"><div class="big">💬</div>${S.convs.length ? 'No chats match.' : 'No messages yet.<br>Add a friend with their code, then say hi!'}</div>`}
      </div>`;
    const q = $('#q'); q.oninput = () => { S.filter = q.value; renderPanel(); };
    if (keepFocus) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
    p.querySelectorAll('[data-conv]').forEach(b => b.onclick = () => openChat(+b.dataset.conv));
    p.querySelectorAll('[data-note]').forEach(b => b.onclick = () => +b.dataset.note === S.me.id ? statusSheet() : openChat(S.convs.find(c => c.type === 'dm' && other(c).id === +b.dataset.note).id));
    bindActs(p);
  } else {
    const s = S.servers.find(x => String(x.id) === String(S.rail));
    renderServerPanel(p, s);
  }
  p.insertAdjacentHTML('beforeend', `<div class="userbar"><button class="ub-me" data-ub="status">${avatar(S.me, 36, true, 'var(--bg3)')}<span class="t"><b>${esc(profLabel(S.me))}</b><small>${S.me.note ? '💭 ' + esc(S.me.note) : (STATUS[S.me.status] || STATUS.online)[0]}</small></span></button><button class="iconbtn" data-ub="settings" aria-label="Settings">${IC.gear}</button></div>`);
  p.querySelector('[data-ub=status]').onclick = statusSheet; p.querySelector('[data-ub=settings]').onclick = settingsSheet;
  const ns = p.querySelector('.scroll'); if (ns) ns.scrollTop = sc;
}
function notesRow() {
  const dms = S.convs.filter(c => c.type === 'dm').map(other);
  const items = [{ ...S.me, mine: true }, ...dms.filter(u => u.note), ...dms.filter(u => !u.note)].slice(0, 12);
  return `<div class="notes">${items.map(u => `<button class="note-it" data-note="${u.id}"><span class="note-b ${u.note ? '' : 'empty'}">${u.note ? esc(u.note) : (u.mine ? '+ Note' : '…')}</span>${avatar(u, 54, !u.mine, 'var(--bg2)')}<small>${u.mine ? 'Your note' : esc(u.display_name)}</small></button>`).join('')}</div>`;
}
function convRow(c) {
  const p = prefs['c' + c.id] || {};
  let sub = '';
  if (c.type === 'dm' && other(c).note) sub = '💭 ' + other(c).note;
  if (c.last) {
    const who = c.last.user_id === S.me.id && c.last.kind !== 'system' ? 'You: ' : (c.type === 'group' && c.last.kind === 'text' ? c.last.name + ': ' : '');
    const lk = c.last.kind; const lm = (() => { try { return JSON.parse(c.last.meta || '{}'); } catch { return {}; } })();
    sub = lk === 'deleted' ? 'Message deleted' : lk === 'voice' ? who + '🎤 Voice message' : lk === 'share' ? who + '📤 Shared a ' + ({ photo: 'post', video: 'video', short: 'short' }[lm.post?.kind] || 'post') : lk === 'call' ? callLabel(lm, c.last.user_id === S.me.id) : who + (c.last.image && !c.last.body ? '📷 Photo' : c.last.body);
  }
  if (p.pin) sub = '🔒 Locked chat';
  return `<button class="row ${c.unread ? 'unread' : ''}" data-conv="${c.id}">${convAvatar(c)}
    <span class="t"><span class="n">${esc(convTitle(c))}</span><span class="s">${esc(sub || (c.type === 'group' ? c.members.length + ' members' : 'Say hi 👋'))}</span></span>
    <span class="side">${c.last ? `<span class="time">${timeShort(c.last.created_at)}</span>` : ''}${c.unread ? `<span class="badge">${c.unread}</span>` : ''}</span></button>`;
}
function bindActs(root, ctx) {
  root.querySelectorAll('[data-act]').forEach(b => {
    const f = ({ addFriend: () => addFriendSheet(), newGroup: newGroupSheet, myQR: myQRSheet, scan: scanSheet, gofriends: () => { S.tab = 'friends'; renderTab(); }, addServer: addServerSheet,
      serverMenu: () => serverMenu(ctx), invite: () => inviteSheet(ctx), newChannel: () => newChannelSheet(ctx), members: () => membersSheet(ctx), help: openHelp })[b.dataset.act];
    if (f) b.onclick = f;
  });
}

/* ---------- sheets ---------- */
function sheet(html, onclose) {
  const v = document.createElement('div'); v.className = 'veil';
  v.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    v.classList.add('closing');
    setTimeout(() => { v.remove(); onclose && onclose(); }, 180);
  };
  v.addEventListener('click', e => { if (e.target === v || e.target.closest('[data-close]')) close(); });
  app.appendChild(v); v.close = close; return v;
}
function addFriendSheet(prefill = '') {
  const v = sheet(`<h2>Add Friend</h2><p class="sub">Type your friend's 8-letter code (or scan their QR). Nobody can browse users on Nexus. 🔒</p>
    <form id="af"><input class="in" id="afq" placeholder="Friend code e.g. K7M2QX9P" autocapitalize="characters" value="${esc(prefill)}"><div class="err" id="aferr"></div>
    <button class="btn full">Send Friend Request</button></form>
    <div class="mgroup"><button class="mitem" data-x="scan">${IC.scan}<span class="grow">Scan a QR code</span></button><button class="mitem" data-x="qr">${IC.qr}<span class="grow">Show my QR</span></button></div>`);
  if (!prefill) $('#afq', v).focus();
  v.querySelector('[data-x=scan]').onclick = () => { v.close(); scanSheet(); };
  v.querySelector('[data-x=qr]').onclick = () => { v.close(); myQRSheet(); };
  $('#af', v).onsubmit = async e => {
    e.preventDefault();
    try { const d = await api('/friends/add', { body: { query: $('#afq', v).value } }); v.close(); toast(d.msg); refreshFriendsIfOpen(); }
    catch (x) { $('#aferr', v).textContent = x.message; }
  };
}
function qrSvg(text) { const q = qrcode(0, 'M'); q.addData(text); q.make(); return q.createSvgTag({ cellSize: 6, margin: 0, scalable: true }); }
function myQRSheet() {
  sheet(`<h2 style="text-align:center">My QR</h2>
    <div style="display:flex;flex-direction:column;align-items:center">${avatar(S.me, 64, false)}<b style="margin-top:8px;font-size:18px">${esc(S.me.display_name)}</b><span style="color:var(--dim)">@${esc(S.me.username)}</span></div>
    <div class="qrbox">${qrSvg('NEXUS:F:' + S.me.friend_code)}</div>
    <p class="sub" style="text-align:center">Friends scan this in Nexus to add you</p>
    <div style="text-align:center"><span class="code">${esc(S.me.friend_code)}</span></div>
    <button class="btn full sec" id="cpy">${sz(IC.copy, 18)} Copy friend code</button>`).querySelector('#cpy').onclick = () => copy(S.me.friend_code);
}
let scanStream = null;
async function loadJsQR() { if (window.jsQR) return; await new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'lib/jsQR.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
function handleScanned(text) {
  text = String(text).trim(); let m = text.match(/^NEXUS:F:([A-Z0-9]+)$/i);
  if (m) return addFriendSheet(m[1].toUpperCase());
  m = text.match(/^NEXUS:S:([A-Z0-9]+)$/i); if (m) return joinServerSheet(m[1].toUpperCase());
  toast('That is not a Nexus code');
}
function scanSheet() {
  const v = sheet(`<h2>Scan QR</h2><p class="sub">Point the camera at a friend's Nexus QR or a server invite QR.</p>
    <div class="scanbox"><video id="vid" playsinline muted></video><div class="frame"></div></div><div class="err" id="scerr"></div>
    <label class="btn full sec" style="cursor:pointer">${sz(IC.image, 18)} Gallery photo<input type="file" accept="image/*" id="scfile" hidden></label>
    <button class="btn full" id="scmy">${sz(IC.qr, 18)} My QR Code</button>`, stopScan);
  $('#scmy', v).onclick = () => { v.close(); myQRSheet(); };
  const vid = $('#vid', v); let done = false;
  const tick = () => {
    if (done || !scanStream || !v.isConnected) return;
    if (vid.readyState >= 2 && window.jsQR && vid.videoWidth) {
      const c = document.createElement('canvas'); const w = c.width = Math.min(640, vid.videoWidth), h = c.height = Math.round(w * vid.videoHeight / vid.videoWidth);
      const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(vid, 0, 0, w, h);
      const r = jsQR(x.getImageData(0, 0, w, h).data, w, h);
      if (r && r.data) { done = true; v.close(); handleScanned(r.data); return; }
    }
    setTimeout(tick, 120);
  };
  (async () => {
    try { await loadJsQR(); scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }); if (!v.isConnected) return stopScan(); vid.srcObject = scanStream; await vid.play(); tick(); }
    catch (e) { const er = $('#scerr', v); if (er) er.textContent = (e && e.name === 'NotAllowedError') ? 'Camera is blocked. Allow Camera for Nexus in Settings, or scan from a photo instead.' : 'Camera not available. You can scan from a photo instead.'; }
  })();
  $('#scfile', v).onchange = async e => {
    const f = e.target.files[0]; if (!f) return; await loadJsQR();
    const img = await loadImg(f); const c = document.createElement('canvas'); const s = Math.min(1, 1000 / Math.max(img.width, img.height));
    c.width = img.width * s; c.height = img.height * s; const x = c.getContext('2d'); x.drawImage(img, 0, 0, c.width, c.height);
    const r = jsQR(x.getImageData(0, 0, c.width, c.height).data, c.width, c.height);
    if (r && r.data) { v.close(); handleScanned(r.data); } else $('#scerr', v).textContent = 'No QR code found in that photo.';
  };
}
function stopScan() { if (scanStream) { scanStream.getTracks().forEach(t => t.stop()); scanStream = null; } }
async function getFriends() { S.friends = await api('/friends'); return S.friends; }
async function newGroupSheet() {
  let f; try { f = await getFriends(); } catch (x) { return toast(x.message); }
  if (!f.friends.length) { toast('Add some friends first!'); return addFriendSheet(); }
  const v = sheet(`<h2>New Group</h2><p class="sub">Pick friends to chat with together.</p>
    <input class="in" id="gname" maxlength="40" placeholder="Group name (optional)">
    <div style="margin:10px 0">${f.friends.map(u => `<label class="pickrow">${avatar(u, 36)}<span style="flex:1;font-weight:600">${esc(u.display_name)}<br><small style="color:var(--dim)">@${esc(u.username)}</small></span><input type="checkbox" value="${u.id}"></label>`).join('')}</div>
    <div class="err" id="gerr"></div><button class="btn full" id="gmk">Create Group</button>`);
  $('#gmk', v).onclick = async () => {
    const ids = [...v.querySelectorAll('input[type=checkbox]:checked')].map(i => +i.value);
    try { const d = await api('/group', { body: { name: $('#gname', v).value, user_ids: ids } }); v.close(); await sync(true); openChat(d.id); }
    catch (x) { $('#gerr', v).textContent = x.message; }
  };
}
function readImageFile() { return new Promise(res => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.onchange = () => res(i.files[0] || null); i.click(); }); }
function loadImg(file) { return new Promise((res, rej) => { const img = new Image(); img.onload = () => res(img); img.onerror = () => rej(new Error('Could not read that image')); img.src = URL.createObjectURL(file); }); }
async function uploadImage(file, max = 1280, square = false) {
  if (!file) return null;
  if (typeof window.nxCompressWebP === 'function') {
    return await window.nxCompressWebP(file, max, square, 155000);
  }
  const img = await loadImg(file);
  let w = img.width, h = img.height, sx = 0, sy = 0, sw = w, sh = h;
  if (square) { const m = Math.min(w, h); sx = (w - m) / 2; sy = (h - m) / 2; sw = sh = m; w = h = m; }
  const s = Math.min(1, max / Math.max(w, h)); const c = document.createElement('canvas'); c.width = Math.round(w * s); c.height = Math.round(h * s);
  c.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
  const webp = c.toDataURL('image/webp', 0.72);
  return webp.startsWith('data:image/webp') ? webp : c.toDataURL('image/jpeg', 0.72);
}
function colorRow(sel) { return `<div class="colors">${COLORS.map(c => `<button type="button" style="background:${c}" data-c="${c}" class="${c === sel ? 'on' : ''}" aria-label="color ${c}"></button>`).join('')}</div>`; }
function bindColors(v, cb) { v.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { v.querySelectorAll('[data-c]').forEach(x => x.classList.toggle('on', x === b)); cb(b.dataset.c); }); }
function addServerSheet() {
  const v = sheet(`<h2>Add a Server</h2><p class="sub">Your server is where you and your friends hang out.</p>
    <div class="mgroup"><button class="mitem" data-x="create"><span style="font-size:22px">✨</span><span class="grow">Create My Own</span><span class="chev">›</span></button>
    <button class="mitem" data-x="join"><span style="font-size:22px">🔗</span><span class="grow">Join a Server with invite code</span><span class="chev">›</span></button></div>`);
  v.querySelector('[data-x=create]').onclick = () => { v.close(); serverForm(); };
  v.querySelector('[data-x=join]').onclick = () => { v.close(); joinServerSheet(); };
}
function serverForm(s) {
  let color = s ? s.color : COLORS[1], icon = s ? s.icon : '';
  const iconHtml = () => icon ? `<img src="${esc(icon)}" alt="" style="width:84px;height:84px;border-radius:50%">` : '📷 Icon';
  const v = sheet(`<h2>${s ? 'Server settings' : 'Create Your Server'}</h2>
    <div style="display:flex;justify-content:center;margin:10px 0"><button id="sic" class="ricon" style="width:84px;height:84px;background:${esc(color)};font-size:13px;border-radius:50%">${iconHtml()}</button></div>
    ${icon ? '<div style="text-align:center"><button class="btn sm sec" id="rmicon">Remove icon</button></div>' : ''}
    <label class="f" for="sname">Server name</label><input class="in" id="sname" maxlength="40" value="${s ? esc(s.name) : ''}" placeholder="${esc(S.me.display_name)}'s server">
    <label class="f">Color</label>${colorRow(color)}
    <div class="err" id="serr"></div><button class="btn full" id="smk">${s ? 'Save' : 'Create Server'}</button>`);
  const sic = $('#sic', v);
  bindColors(v, c => { color = c; sic.style.background = c; });
  sic.onclick = async () => { const f = await readImageFile(); if (!f) return; sic.textContent = '…'; try { icon = await uploadImage(f, 256, true); } catch (x) { toast(x.message); } sic.innerHTML = iconHtml(); };
  const rm = $('#rmicon', v); if (rm) rm.onclick = () => { icon = ''; sic.innerHTML = iconHtml(); rm.remove(); };
  $('#smk', v).onclick = async () => {
    const name = $('#sname', v).value.trim() || S.me.display_name + "'s server";
    try {
      if (s) { await api(`/server/${s.id}/update`, { body: { name, color, icon } }); v.close(); await sync(true); renderTab(); return; }
      const d = await api('/server', { body: { name, color, icon } }); v.close(); S.rail = String(d.id); localStorage.setItem('nx_rail', S.rail); await sync(true); S.tab = 'chat'; renderTab(); toast('Server created! 🎉');
    } catch (x) { $('#serr', v).textContent = x.message; }
  };
}
function joinServerSheet(prefill = '') {
  const v = sheet(`<h2>Join a Server</h2><p class="sub">Enter an invite code your friend gave you.</p>
    <form id="jf"><input class="in" id="jcode" placeholder="e.g. HQ7XK2P" autocapitalize="characters" value="${esc(prefill)}"><div class="err" id="jerr"></div><button class="btn full">Join Server</button></form>
    <div class="mgroup"><button class="mitem" data-x="scan">${IC.scan}<span class="grow">Scan invite QR</span></button></div>`);
  v.querySelector('[data-x=scan]').onclick = () => { v.close(); scanSheet(); };
  $('#jf', v).onsubmit = async e => {
    e.preventDefault();
    try { const d = await api('/server/join', { body: { code: $('#jcode', v).value } }); v.close(); S.rail = String(d.id); localStorage.setItem('nx_rail', S.rail); await sync(true); S.tab = 'chat'; renderTab(); toast('Joined ' + d.name + ' 🎉'); }
    catch (x) { $('#jerr', v).textContent = x.message; }
  };
}
function inviteSheet(s) {
  const v = sheet(`<h2>Invite friends to ${esc(s.name)}</h2><p class="sub">Share this code. Anyone with it can join.</p>
    <div style="text-align:center;margin:10px 0"><span class="code">${esc(s.invite_code)}</span></div>
    <div class="qrbox" style="width:200px;height:200px">${qrSvg('NEXUS:S:' + s.invite_code)}</div>
    <button class="btn full" id="icp">${sz(IC.copy, 18)} Copy invite code</button>
    ${s.owner_id === S.me.id ? '<button class="btn full sec" id="inew">Make a new code (old one stops working)</button>' : ''}`);
  $('#icp', v).onclick = () => copy(s.invite_code);
  const n = $('#inew', v); if (n) n.onclick = async () => { await api(`/server/${s.id}/newinvite`, { body: {} }); v.close(); await sync(true); inviteSheet(S.servers.find(x => x.id === s.id)); };
}
function serverMenu(s) {
  const owner = s.owner_id === S.me.id;
  const v = sheet(`<h2>${esc(s.name)}</h2>
    <div class="mgroup"><button class="mitem" data-x="invite">${IC.addUser}<span class="grow">Invite friends</span></button>
      <button class="mitem" data-x="members">${IC.friends}<span class="grow">Members</span></button>
      ${owner ? `<button class="mitem" data-x="chan">${IC.plus}<span class="grow">Create channel</span></button><button class="mitem" data-x="channels">${IC.edit}<span class="grow">Rename / delete channels</span></button><button class="mitem" data-x="edit">${IC.gear}<span class="grow">Server settings</span></button>` : ''}</div>
    <div class="mgroup">${owner ? `<button class="mitem danger" data-x="del">${IC.trash}<span class="grow">Delete server</span></button>` : `<button class="mitem danger" data-x="leave">${IC.out}<span class="grow">Leave server</span></button>`}</div>`);
  const on = (x, f) => { const b = v.querySelector(`[data-x=${x}]`); if (b) b.onclick = () => { v.close(); f(); }; };
  on('invite', () => inviteSheet(s)); on('members', () => membersSheet(s)); on('chan', () => newChannelSheet(s)); on('edit', () => serverForm(s)); on('channels', () => channelsSheet(s));
  on('del', async () => { if (!(await NXUI.confirm(`Delete "${s.name}" for everyone? This can't be undone.`))) return; await api(`/server/${s.id}/delete`, { body: {} }); S.rail = 'home'; await sync(true); renderTab(); toast('Server deleted'); });
  on('leave', async () => { if (!(await NXUI.confirm(`Leave "${s.name}"?`))) return; await api(`/server/${s.id}/leave`, { body: {} }); S.rail = 'home'; await sync(true); renderTab(); });
}
function channelsSheet(s) {
  const v = sheet(`<h2>Channels</h2>${s.channels.map(c => `<div class="pickrow"><span style="width:24px;text-align:center;color:var(--dim)">${c.type === 'voice' ? '🔊' : '#'}</span><span style="flex:1;font-weight:600">${esc(c.name)}</span><button class="btn sm sec" data-rn="${c.id}">Rename</button><button class="btn sm red" data-dl="${c.id}" aria-label="Delete">✕</button></div>`).join('')}`);
  v.querySelectorAll('[data-rn]').forEach(b => b.onclick = async () => { const c = s.channels.find(x => x.id === +b.dataset.rn); const n = (await NXUI.ask('New name for ' + c.name, c.name)); if (!n) return; try { await api(`/server/${s.id}/rename_channel`, { body: { channel_id: c.id, name: n } }); v.close(); await sync(true); renderTab(); toast('Renamed ✓'); } catch (x) { toast(x.message); } });
  v.querySelectorAll('[data-dl]').forEach(b => b.onclick = async () => { const c = s.channels.find(x => x.id === +b.dataset.dl); if (!(await NXUI.confirm('Delete #' + c.name + ' and all its messages?'))) return; try { await api(`/server/${s.id}/delete_channel`, { body: { channel_id: c.id } }); v.close(); await sync(true); renderTab(); } catch (x) { toast(x.message); } });
}
function newChannelSheet(s) {
  let type = 'text';
  const v = sheet(`<h2>Create Channel</h2><div class="seg"><button data-t="text" class="on"># Text</button><button data-t="voice">🔊 Voice</button></div>
    <label class="f" for="cname">Channel name</label><input class="in" id="cname" maxlength="30" placeholder="new-channel">
    <div class="err" id="cerr"></div><button class="btn full" id="cmk">Create Channel</button>`);
  v.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { type = b.dataset.t; v.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('on', x === b)); });
  $('#cmk', v).onclick = async () => { try { const d = await api(`/server/${s.id}/channel`, { body: { name: $('#cname', v).value, type } }); v.close(); await sync(true); renderTab(); if (type === 'text') openChat(d.id, S.servers.find(x => x.id === s.id)); } catch (x) { $('#cerr', v).textContent = x.message; } };
}
async function membersSheet(s) {
  let d; try { d = await api(`/server/${s.id}/members`); } catch (x) { return toast(x.message); }
  const v = sheet(`<h2>Members — ${d.members.length}</h2>
    ${d.members.map(u => `<button class="row" data-u="${u.id}" style="margin:0;width:100%">${avatar(u, 38)}<span class="t"><span class="n">${esc(u.display_name)}${u.id === d.owner_id ? ' 👑' : ''}</span><span class="s">${u.note ? '💭 ' + esc(u.note) : '@' + esc(u.username)}</span></span></button>`).join('')}`);
  v.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { v.close(); profileSheet(+b.dataset.u, s); });
}

/* ---------- friends tab ---------- */
async function renderFriendsTab(m) {
  m.innerHTML = `<div class="tab" style="background:var(--bg2)"><div class="phead"><button class="back" data-x="fback" aria-label="Back">${IC.back}</button><span class="grow">Friends</span><button class="iconbtn" data-act="addFriend" aria-label="Add friend">${IC.addUser}</button></div><div class="scroll" id="fl">${S.friends ? '' : SKEL}</div></div>`;
  bindActs(m); m.querySelector('[data-x=fback]').onclick = () => { S.tab = 'chat'; renderTab(); }; if (S.friends) drawFriends();
  try { await getFriends(); } catch (e) { const fl = $('#fl'); if (fl) fl.innerHTML = `<div class="empty">${esc(e.message)}</div>`; return; }
  drawFriends();
}
function drawFriends() {
  const fl = $('#fl'); if (!fl || !S.friends) return; const f = S.friends;
  const urow = (u, extra = '') => `<div class="row">${avatar(u, 40)}<span class="t" data-u="${u.id}" style="cursor:pointer"><span class="n">${esc(u.display_name)}</span><span class="s">${u.note ? '💭 ' + esc(u.note) : '@' + esc(u.username)}</span></span>${extra}</div>`;
  fl.innerHTML = `<div class="invite-card" style="flex-direction:column;align-items:stretch">
      <div style="display:flex;align-items:center;gap:10px"><span style="flex:1"><small style="color:var(--dim);font-weight:700">YOUR FRIEND CODE</small><br><span class="code">${esc(S.me.friend_code)}</span></span><button class="iconbtn" data-x="copycode" aria-label="Copy code">${IC.copy}</button></div>
      <div style="display:flex;gap:8px;margin-top:10px"><button class="btn sm" style="flex:1" data-act="addFriend">${sz(IC.addUser, 18)} Add</button><button class="btn sm sec" style="flex:1" data-act="myQR">${sz(IC.qr, 18)} My QR</button><button class="btn sm sec" style="flex:1" data-act="scan">${sz(IC.scan, 18)} Scan</button></div></div>
    ${f.incoming.length ? `<div class="sect">Friend requests — ${f.incoming.length}</div>` + f.incoming.map(u => urow(u, `<button class="btn sm green" data-acc="${u.id}">Accept</button><button class="btn sm sec" data-dec="${u.id}" aria-label="Decline">✕</button>`)).join('') : ''}
    <div class="sect">All friends — ${f.friends.length}</div>
    ${f.friends.length ? f.friends.map(u => urow(u, `<button class="iconbtn" data-msg="${u.id}" aria-label="Message">${IC.chat}</button>`)).join('') : '<div class="empty"><div class="big">🫂</div>No friends yet. Share your code or add a friend by theirs!</div>'}
    ${f.outgoing.length ? `<div class="sect">Sent requests</div>` + f.outgoing.map(u => urow(u, `<button class="btn sm sec" data-dec="${u.id}">Cancel</button>`)).join('') : ''}
    ${f.blocked.length ? `<div class="sect">Blocked</div>` + f.blocked.map(u => `<div class="row">${avatar(u, 40, false)}<span class="t"><span class="n">${esc(u.display_name)}</span><span class="s">@${esc(u.username)}</span></span><button class="btn sm sec" data-unb="${u.id}">Unblock</button></div>`).join('') : ''}
    <p class="note" style="padding:0 20px 20px">🛡️ Nexus has no public user list. Only people who know your code can send you a request.</p>`;
  bindActs(fl);
  fl.querySelector('[data-x=copycode]').onclick = () => copy(S.me.friend_code);
  const act = (sel, fn) => fl.querySelectorAll(sel).forEach(b => b.onclick = async () => { try { await fn(b); } catch (x) { toast(x.message); } await getFriends(); drawFriends(); sync(true); });
  act('[data-acc]', async b => { await api('/friends/respond', { body: { user_id: +b.dataset.acc, accept: true } }); toast('You are now friends! 🎉'); });
  fl.querySelectorAll('[data-dec]').forEach(b => b.onclick = () => {
    const uid = +b.dataset.dec; const isIncoming = S.friends.incoming.some(u => u.id === uid);
    const done = async block => { try { await api('/friends/respond', { body: { user_id: uid, accept: false, block } }); toast(block ? 'Declined and blocked' : (isIncoming ? 'Declined' : 'Cancelled')); } catch (x) { toast(x.message); } await getFriends(); drawFriends(); sync(true); };
    if (!isIncoming) return done(false);
    const v = sheet(`<div class="mgroup"><button class="mitem" data-x="d">${IC.out}<span class="grow">Decline</span></button><button class="mitem danger" data-x="db">${IC.block}<span class="grow">Decline + Block</span></button></div>`);
    v.querySelector('[data-x=d]').onclick = () => { v.close(); done(false); }; v.querySelector('[data-x=db]').onclick = () => { v.close(); done(true); };
  });
  act('[data-unb]', b => api('/block', { body: { user_id: +b.dataset.unb, unblock: true } }));
  fl.querySelectorAll('[data-msg]').forEach(b => b.onclick = () => startDM(+b.dataset.msg));
  fl.querySelectorAll('[data-u]').forEach(b => b.onclick = () => profileSheet(+b.dataset.u));
}
async function startDM(uid) { try { const d = await api('/dm', { body: { user_id: uid } }); await sync(true); openChat(d.id); } catch (x) { toast(x.message); } }
async function profileSheet(uid, server) {
  if (uid === S.me.id) { closeChat(true); S.tab = 'profile'; renderTab(); return; }
  let d; try { d = await api('/user/' + uid); } catch (x) { return toast(x.message); }
  const u = d.user; const chips = roleChips(u);
  const online = u.status && u.status !== 'offline';
  const v = document.createElement('div'); v.className = 'veil upveil';
  const uName = profLabel(u);
  v.innerHTML = `<div class="upage" role="dialog" aria-modal="true" aria-label="Profile of ${esc(uName)}">
    <div class="uphead"><button class="back" data-x="back" aria-label="Back">${IC.back}</button><span class="ttl"><b>${esc(uName)}</b>${u.username ? `<small>@${esc(u.username)}</small>` : ''}</span><button class="iconbtn" data-x="more" aria-label="More options">${IC.dots}</button></div>
    <div class="upscroll">
      <div class="prof-banner up-banner" style="background:linear-gradient(135deg, ${esc(u.banner)}, ${esc(u.banner)}88 60%, #0D0F18)"><span class="prof-av">${avatar(u, 92)}</span></div>
      <div class="up-body">
        <h2 class="prof-name">${esc(uName)}${rb(u)}</h2>
        ${u.username ? `<div class="prof-user">@${esc(u.username)}</div>` : ''}
        ${chips.length ? `<div class="badges">${chips.map(b => `<span class="bdg2" data-k="${esc(b[1])}" style="border-color:${b[2]}55;color:${b[2]}">${b[0]} ${b[1]}</span>`).join('')}</div>` : ''}
        <div class="pseen up-seen"><i class="updot ${online ? 'on' : ''}"></i>${online ? 'Online now' : (u.last_seen ? 'Last seen ' + ago(u.last_seen) : 'Offline')}</div>
        ${u.note ? `<div class="status-pill">💭 ${esc(u.note)}</div>` : ''}
        <div class="up-actions">
          ${d.friend ? `<button class="btn" data-x="msg">${sz(IC.chat, 18)} Message</button>` : (u.username && !d.blocked ? `<button class="btn" data-x="req">${sz(IC.addUser, 18)} Add friend</button>` : '')}
        </div>
        ${d.friend ? '' : '<div class="prof-user up-hint">Not friends yet · chat opens after they accept</div>'}
        ${u.bio ? `<div class="pcard"><h4>About me</h4>${linkify(u.bio)}</div>` : ''}
        <div class="pcard"><h4>Member since</h4>${new Date(u.created_at).toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' })}</div>
        <div class="ptabs2"><b>Photos & Videos</b></div><div class="ppgrid" id="ppgrid">${SKEL || ''}</div>
      </div>
    </div></div>`;
  const close = () => { v.remove(); };
  v.close = close; app.appendChild(v);
  const act = async f => { try { await f(); } catch (e) { toast(e.message); } };
  const on = (x, f, keep) => { const b = v.querySelector(`[data-x=${x}]`); if (b) b.onclick = () => { if (!keep) v.close(); act(f); }; };
  on('back', () => {});
  on('msg', () => startDM(uid));
  on('req', async () => { const r = await api('/friends/request', { body: { user_id: uid } }); toast(r.msg); sync(true); }, true);
  on('more', () => {
    const w = sheet(`<h2>${esc(u.display_name)}</h2><div class="mgroup">
      ${server && server.owner_id === S.me.id ? `<button class="mitem danger" data-x="kick">${IC.out}<span class="grow">Kick from server</span></button>` : ''}
      ${d.friend ? `<button class="mitem" data-x="rm">${IC.trash}<span class="grow">Remove friend</span></button>` : ''}
      ${d.blocked ? `<button class="mitem" data-x="unblock">${IC.block}<span class="grow">Unblock</span></button>` : `<button class="mitem danger" data-x="block">${IC.block}<span class="grow">Block</span></button>`}
      <button class="mitem danger" data-x="report">${IC.flag}<span class="grow">Report</span></button>
      ${isStaffMe() ? `<button class="mitem" data-x="mod"><span style="font-size:18px">🛡️</span><span class="grow">Moderate (Elders)</span><span class="chev">›</span></button>` : ''}</div>`);
    const won = (x, f, closeProfile) => { const b = w.querySelector(`[data-x=${x}]`); if (b) b.onclick = () => { w.close(); if (closeProfile) v.close(); act(f); }; };
    won('mod', () => modUserSheet(uid));
    won('rm', async () => { if (!(await NXUI.confirm('Remove ' + u.display_name + ' from friends?'))) return; await api('/friends/remove', { body: { user_id: uid } }); toast('Removed'); v.close(); refreshFriendsIfOpen(); });
    won('block', async () => { if (!(await NXUI.confirm('Block ' + u.display_name + '? They can\u2019t message you or add you.'))) return; await api('/block', { body: { user_id: uid } }); toast('Blocked'); v.close(); refreshFriendsIfOpen(); });
    won('unblock', async () => { await api('/block', { body: { user_id: uid, unblock: true } }); toast('Unblocked'); v.close(); refreshFriendsIfOpen(); });
    won('kick', async () => { if (!(await NXUI.confirm('Kick ' + u.display_name + '?'))) return; await api(`/server/${server.id}/kick`, { body: { user_id: uid } }); toast('Kicked'); });
    won('report', () => reportSheet(uid));
  }, true);
  loadProfilePosts(uid, v);
}
function refreshFriendsIfOpen() { if (S.tab === 'friends' && !S.chat) renderTab(); else S.friends = null; sync(true); }
function reportSheet(uid, mid) {
  const reasons = ['Spam', 'Bullying or harassment', 'Blackmail or threats', 'Violence', 'Inappropriate content', 'Pretending to be someone', 'Something else'];
  const v = sheet(`<h2>Report</h2><p class="sub">Why are you reporting? We keep this private.</p>
    <div class="mgroup">${reasons.map(r => `<button class="mitem" data-r="${esc(r)}"><span class="grow">${esc(r)}</span><span class="chev">›</span></button>`).join('')}</div>
    <p class="note">If someone makes you feel unsafe, block them and tell a trusted adult.</p>`);
  v.querySelectorAll('[data-r]').forEach(b => b.onclick = async () => { v.close(); try { const d = await api('/report', { body: { user_id: uid, message_id: mid, reason: b.dataset.r } }); toast(d.msg); } catch (x) { toast(x.message); } });
}

function nxIgHandle(uid) {
  try { return (localStorage.getItem('nx_ig_' + uid) || '').replace(/^@/, '').trim(); } catch { return ''; }
}
/* ---------- profile tab ---------- */
function renderProfileTab(m) {
  const u = S.me; const st = STATUS[u.status] || STATUS.online;
  const days = Math.max(1, Math.ceil((Date.now() - u.created_at) / 864e5));
  const ig = nxIgHandle(u.id);
  S.ptab ||= 'main';
  const badges = [...roleChips(u), ['🌟', 'Early Supporter', '#f0b232'], ...(S.servers.some(s => s.owner_id === u.id) ? [['👑', 'Server Owner', '#eb459e']] : []), ...(S.myChannel ? [['🎬', 'Creator', '#f23f43']] : []), ['🔥', days + ' day' + (days > 1 ? 's' : '') + ' streak', '#23a55a']];
  m.innerHTML = `<div class="tab" style="background:var(--bg2);position:relative"><div class="scroll pscroll" style="padding-bottom:16px">
    <div class="prof-banner" style="background:linear-gradient(135deg, ${esc(u.banner)}, ${esc(u.banner)}88 60%, #07070d)">
      <button class="pnote" data-x="status">${u.note ? '💭 ' + esc(u.note) : '+ Add a note'}</button>
      <span class="prof-av">${avatar(u, 92)}</span></div>
    <div class="prof-body">
      <h2 class="prof-name">${esc(profLabel(u))}${rb(u)}</h2><div class="prof-user">@${esc(u.username || 'paradox')} · <button class="linkbtn" data-x="status" style="display:inline;margin:0"><i class="dot ${st[1]}" style="display:inline-block;position:static;width:9px;height:9px;border:0;min-width:0;min-height:0;border-radius:50%"></i> ${st[0]}</button></div>
      <div class="badges">${badges.map(b => `<span class="bdg2" data-k="${esc(b[1])}" style="border-color:${b[2]}55;color:${b[2]}">${b[0]} ${b[1]}</span>`).join('')}</div>
      ${ig ? `<a class="nx-ig-pill" href="https://instagram.com/${encodeURIComponent(ig)}" target="_blank" rel="noopener noreferrer">📸 Instagram · @${esc(ig)} ↗</a>` : ''}
      <button class="btn full" data-x="edit" style="margin-top:14px">${sz(IC.edit, 18)} Edit Profile</button>
      <div class="tabs2" style="margin:14px 0 4px"><button data-pt="main" class="${S.ptab === 'main' ? 'on' : ''}">Main</button><button data-pt="wish" class="${S.ptab === 'wish' ? 'on' : ''}">Wishlist</button></div>
      ${S.ptab === 'main' ? `
      <div class="pcard orbs"><span class="orb pbit">P</span><span style="flex:1"><small style="color:var(--dim);font-weight:700">Parabits Balance</small><br><b style="font-size:22px">0 Parabits</b></span><button class="iconbtn sm" data-x="orbs" aria-label="Parabits">${IC.dots}</button></div>
      <div class="pcard"><h4>About me</h4>${u.bio ? linkify(u.bio) : '<span style="color:var(--dim)">Tell people about you — tap Edit Profile.</span>'}</div>
      <div class="pcard" style="display:flex;align-items:center;gap:10px">${sz(IC.calendar, 20, 'color:var(--muted)')}<span><small style="color:var(--dim);font-weight:700">Nexus member since</small><br>${new Date(u.created_at).toLocaleDateString([], { month: 'long', year: 'numeric' })}</span></div>
      <div class="pcard"><h4>Friend code</h4><div style="display:flex;align-items:center;gap:6px"><span class="code" style="flex:1">${esc(u.friend_code)}</span><button class="iconbtn" data-x="copy" aria-label="Copy">${IC.copy}</button><button class="iconbtn" data-x="qr" aria-label="My QR">${IC.qr}</button><button class="iconbtn" data-x="friends" aria-label="Friends">${IC.friends}</button></div></div>
      ${apkCardHtml('profApk')}
      <div id="mycontent"></div>` : `<div class="empty"><div class="big">🎁</div><b style="color:var(--text)">Wishlist</b><br>Save items from the Shop here. Coming soon with Parabits & Shop.</div>`}
    </div></div>
    <div class="pbar"><button data-x="quests">${IC.quest}<span>Quests</span></button><button data-x="shop">${IC.shop}<span>Shop</span></button><button data-x="boost">${IC.rocket}<span>Boost</span></button></div></div>`;
  const on = (x, f) => m.querySelectorAll(`[data-x=${x}]`).forEach(b => b.onclick = f);
  on('status', statusSheet); on('edit', editProfileSheet); on('qr', myQRSheet); on('copy', () => copy(u.friend_code)); on('settings', settingsSheet);
  on('friends', () => { S.tab = 'friends'; renderTab(); });
  on('orbs', () => toast('🪙 Parabits, Quests and Shop are coming soon!')); on('quests', () => toast('🏆 Quests are coming soon!')); on('shop', () => toast('🛍️ Shop is coming soon!')); on('boost', () => toast('🚀 Boost is coming soon!'));
  const papk = $('#profApk', m); if (papk) papk.onclick = openApkDownloadSheet;
  m.querySelectorAll('[data-pt]').forEach(b => b.onclick = () => { S.ptab = b.dataset.pt; renderProfileTab(m); });
  if (S.ptab === 'main') drawProfileContent();
  if (S.myChannel === undefined) getMyChannel().then(c => { if (c && S.tab === 'profile') renderProfileTab(m); });
}
function statusSheet() {
  const v = sheet(`<h2>Set Status</h2>
    <label class="f" for="note">Status note</label><input class="in" id="note" maxlength="60" placeholder="What's on your mind? 💭" value="${esc(S.me.note)}">
    <div class="mgroup">${['online', 'idle', 'dnd', 'invisible'].map(k => `<button class="mitem" data-s="${k}"><i class="dot ${k}" style="width:14px;height:14px;border-radius:50%;display:inline-block"></i><span class="grow">${STATUS[k][0]}${k === 'invisible' ? '<br><small style="color:var(--dim)">You will look offline</small>' : k === 'dnd' ? '<br><small style="color:var(--dim)">Busy, don\u2019t disturb</small>' : ''}</span>${S.me.status === k ? '✓' : ''}</button>`).join('')}</div>
    <button class="btn full" id="nsave">Save note</button>`);
  const save = async body => { try { const d = await api('/me', { body }); S.me = d.me; v.close(); renderTab(); } catch (x) { toast(x.message); } };
  v.querySelectorAll('[data-s]').forEach(b => b.onclick = () => save({ status: b.dataset.s, note: $('#note', v).value }));
  $('#nsave', v).onclick = () => save({ note: $('#note', v).value });
}
function editProfileSheet() {
  let av = S.me.avatar, banner = S.me.banner;
  const ig0 = nxIgHandle(S.me.id);
  const v = sheet(`<h2>Edit Profile</h2><label class="f">Avatar</label>
    <div class="presets">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<button data-p="p:${n}" class="${av === 'p:' + n ? 'on' : ''}" style="background:linear-gradient(135deg,${PRESETS[n][0]},${PRESETS[n][1]});font-size:28px" aria-label="avatar ${n}">${FACE[n]}</button>`).join('')}</div>
    <button class="btn sm sec" id="upav">${sz(IC.image, 18)} Upload a photo</button> <span id="avst" style="color:var(--dim);font-size:13px">${av.startsWith('/api/') ? '✓ photo set' : ''}</span>
    <label class="f" for="pdn">Display name</label><input class="in" id="pdn" maxlength="32" value="${esc(S.me.display_name)}">
    <label class="f" for="pbio">About me</label><textarea class="in" id="pbio" maxlength="190" placeholder="Tell friends about you">${esc(S.me.bio)}</textarea>
    <label class="f" for="pig">Instagram badge handle (optional)</label><input class="in" id="pig" maxlength="32" placeholder="username (without @)" value="${esc(ig0)}">
    <label class="f">Banner color</label>${colorRow(banner)}
    <div class="err" id="perr"></div><button class="btn full" id="psave">Save</button>`);
  v.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { av = b.dataset.p; v.querySelectorAll('[data-p]').forEach(x => x.classList.toggle('on', x === b)); $('#avst', v).textContent = ''; });
  bindColors(v, c => banner = c);
  $('#upav', v).onclick = async () => { const f = await readImageFile(); if (!f) return; $('#avst', v).textContent = 'Uploading…'; try { av = await uploadImage(f, 400, true); $('#avst', v).textContent = '✓ photo set'; v.querySelectorAll('[data-p]').forEach(x => x.classList.remove('on')); } catch (x) { $('#avst', v).textContent = x.message; } };
  $('#psave', v).onclick = async () => {
    try {
      const igVal = ($('#pig', v)?.value || '').replace(/^@/, '').replace(/[^a-zA-Z0-9._]/g, '').slice(0, 30);
      try { if (igVal) localStorage.setItem('nx_ig_' + S.me.id, igVal); else localStorage.removeItem('nx_ig_' + S.me.id); } catch {}
      const d = await api('/me', { body: { avatar: av, banner, display_name: $('#pdn', v).value, bio: $('#pbio', v).value } });
      S.me = d.me; v.close(); renderTab(); toast('Profile saved ✓');
    } catch (x) { $('#perr', v).textContent = x.message; }
  };
}
function settingsSheet() {
  const v = sheet(`<h2>Settings</h2>
    <div class="mgroup"><button class="mitem" data-x="edit">${IC.edit}<span class="grow">Edit profile</span><span class="chev">›</span></button>
      <button class="mitem" data-x="status">${IC.moon}<span class="grow">Set status</span><span class="chev">›</span></button>
      <button class="mitem" data-x="pw">${IC.lock}<span class="grow">Reset / change password</span><span class="chev">›</span></button>
      <button class="mitem" data-x="nxperm"><span style="font-size:18px">🎙️</span><span class="grow">Enable mic, camera & notifications<br><small style="color:var(--dim)">Needed for calls and alerts</small></span><span class="chev">›</span></button>
      <button class="mitem" data-x="rcrec"><span style="font-size:18px">🛟</span><span class="grow">Account recovery<br><small style="color:var(--dim)">Backup codes, email, phone</small></span><span class="chev">›</span></button>
      <label class="mitem"><span style="font-size:18px">🧭</span><span class="grow">Show me in Discovery<br><small style="color:var(--dim)">Let people find you and send requests</small></span><span class="switch"><input type="checkbox" id="sdisc" ${S.discoverFlag === 1 ? 'checked' : ''}><i></i></span></label>
      <button class="mitem" data-x="safety">${IC.shield}<span class="grow">Privacy & Safety</span><span class="chev">›</span></button>
      <button class="mitem" data-x="blocked">${IC.block}<span class="grow">Blocked users</span><span class="chev">›</span></button></div>
    <div class="mgroup"><button class="mitem" data-x="apk"><span style="font-size:18px">📱</span><span class="grow">Get Nexus for Android (.apk)<br><small style="color:var(--dim)">Download APK or install Web App</small></span><span class="chev">›</span></button><button class="mitem" data-x="help"><span style="font-size:18px">🤖</span><span class="grow">Nexus Help<br><small style="color:var(--dim)">Questions, bugs, complaints</small></span><span class="chev">›</span></button>${isStaffMe() ? `<button class="mitem" data-x="admin"><span style="font-size:18px">${S.me.role === 'owner' ? '👑' : '🛡️'}</span><span class="grow">Elders Panel${S.modOpen ? ` <span class="badge" style="position:static;display:inline-block">${S.modOpen}</span>` : ''}<br><small style="color:var(--dim)">${S.me.role === 'owner' ? 'Owner: reports, users, Elders, stats, log' : 'Reports and actions'}</small></span><span class="chev">›</span></button>` : ''}</div>
    <div class="mgroup"><button class="mitem" data-x="about"><img src="logo.svg" width="20" height="20" alt=""><span class="grow">About Nexus</span><span class="chev">›</span></button></div>
    <div class="mgroup"><button class="mitem danger" data-x="logout">${IC.out}<span class="grow">Log out</span></button><button class="mitem danger" data-x="logoutall">${IC.out}<span class="grow">Log out on all devices</span></button><button class="mitem danger" data-x="delacc">${IC.trash}<span class="grow">Delete account</span></button></div>`);
  const on = (x, f) => { v.querySelector(`[data-x=${x}]`).onclick = () => { v.close(); f(); }; };
  on('apk', openApkDownloadSheet);
  $('#sdisc', v).onchange = async e => { try { await api('/me', { body: { discoverable: e.target.checked } }); S.discoverFlag = e.target.checked ? 1 : 0; toast(e.target.checked ? 'You are visible in Discovery 🧭' : 'You are hidden from Discovery'); } catch (x) { toast(x.message); } };
  on('rcrec', () => rcRecoverySheet()); on('nxperm', () => { if (typeof nxpPermSheet === 'function') nxpPermSheet(); });
  on('edit', editProfileSheet); on('status', statusSheet); on('blocked', () => { S.tab = 'friends'; renderTab(); });
  on('pw', () => {
    const eye = id => `<button type="button" class="eye" data-eye="${id}" aria-label="Show password">👁️</button>`;
    const w = sheet(`<h2>Reset / change password 🔒</h2><label class="f" for="op">Old password</label><div class="pwrap"><input class="in" type="password" id="op" autocomplete="current-password">${eye('op')}</div><label class="f" for="np">New password (min 6)</label><div class="pwrap"><input class="in" type="password" id="np" autocomplete="new-password">${eye('np')}</div><label class="f" for="np2">Repeat new password</label><div class="pwrap"><input class="in" type="password" id="np2" autocomplete="new-password">${eye('np2')}</div><div class="err" id="pwerr"></div><button class="btn full" id="pwgo">Change password</button><p class="sub">Other phones will be logged out. This phone stays logged in.</p><button type="button" class="rc-forgot" id="rcpwf" style="margin:4px auto 0">Forgot your old password? Reset with a code</button>`);
    $('#rcpwf', w).onclick = () => { w.close(); rcForgotSheet(S.me.username); };
    w.querySelectorAll('[data-eye]').forEach(b => b.onclick = () => { const i = $('#' + b.dataset.eye, w); const s = i.type === 'password'; i.type = s ? 'text' : 'password'; b.textContent = s ? '🙈' : '👁️'; });
    $('#pwgo', w).onclick = async () => { const e = $('#pwerr', w); const np = $('#np', w).value; if (!$('#op', w).value) return e.textContent = 'Type your old password'; if (np.length < 6) return e.textContent = 'New password must be at least 6 characters'; if (np !== $('#np2', w).value) return e.textContent = 'New passwords do not match'; try { await api('/password', { body: { old: $('#op', w).value, new: np } }); w.close(); toast('Password changed ✓'); } catch (x) { e.textContent = x.message; } };
  });
  on('safety', () => sheet(`<h2>Privacy & Safety 🛡️</h2><p class="sub">• Discovery only shows people who turned on "Show me in Discovery". It's OFF until you turn it on.<br><br>• Friend codes stay private. Anyone with your code or QR can send a request — you choose who to accept.<br><br>• Max 20 friend requests per day.<br><br>• Only friends can DM you or add you to groups.<br><br>• Block anyone from their profile. They can't message or re-add you.<br><br>• Report bad behaviour from a profile or by long-pressing a message.<br><br>• Lock any chat with a PIN from the chat menu (⋯).<br><br>• Never share your password.</p><button class="btn full" data-close>Got it</button>`));
  on('about', () => sheet(`<div style="text-align:center"><img src="logo.svg" width="80" height="80" alt="Nexus"><h2>Nexus</h2><p class="sub">Version 2.6 · Live chat, calls, voice messages, Elders<br>Designed by Paradox ✨</p><p class="sub">Coming next: Quests, Shop & Parabits 🪙</p></div><button class="btn full" data-close>Close</button>`));
  on('logout', async () => { if (!(await NXUI.confirm('Log out of Nexus on this phone?'))) return; try { await api('/logout', { body: {} }); } catch {} logoutLocal(); });
  on('logoutall', async () => { if (!(await NXUI.confirm('Log out on ALL phones and computers?'))) return; try { await api('/logout', { body: { all: true } }); } catch {} logoutLocal(); });
  on('help', openHelp); const ad = v.querySelector('[data-x=admin]'); if (ad) ad.onclick = () => { v.close(); eldersPanel(); };
  on('delacc', () => {
    const w = sheet(`<h2>Delete account</h2><p class="sub">This deletes your profile, your messages, your DMs and servers you own. It can't be undone.</p><label class="f" for="dpw">Password</label><input class="in" type="password" id="dpw"><div class="err" id="derr"></div><button class="btn full red" id="dgo">Delete forever</button>`);
    $('#dgo', w).onclick = async () => { try { await api('/account/delete', { body: { password: $('#dpw', w).value } }); w.close(); logoutLocal(); toast('Account deleted'); } catch (x) { $('#derr', w).textContent = x.message; } };
  });
}

/* ---------- chat screen ---------- */
async function sha(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
function pinPad(title, onDone) {
  const el = document.createElement('div'); el.className = 'pinpad'; let pin = '';
  el.innerHTML = `<div style="font-size:40px">🔒</div><b style="font-size:18px">${esc(title)}</b><div class="dots">${'<i></i>'.repeat(4)}</div>
    <div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '✕', 0, '⌫'].map(k => `<button data-k="${k}">${k}</button>`).join('')}</div>`;
  const draw = () => el.querySelectorAll('.dots i').forEach((d, i) => d.classList.toggle('f', i < pin.length));
  el.querySelectorAll('[data-k]').forEach(b => b.onclick = async () => {
    const k = b.dataset.k;
    if (k === '✕') { el.remove(); return; }
    if (k === '⌫') pin = pin.slice(0, -1); else if (pin.length < 4) pin += k;
    draw();
    if (pin.length === 4) { const ok = await onDone(pin); if (ok) el.remove(); else { const d = el.querySelector('.dots'); d.classList.add('shake'); setTimeout(() => { pin = ''; draw(); d.classList.remove('shake'); }, 400); } }
  });
  app.appendChild(el);
}
async function openChat(id, server) {
  const p = cpref(id);
  if (p.pin && !unlocked.has(id)) return pinPad('Enter PIN to open chat', async pin => { if (await sha(pin + ':' + id) === p.pin) { unlocked.add(id); setTimeout(() => openChat(id, server), 0); return true; } return false; });
  $('#chat')?.remove();
  const conv = S.convs.find(c => c.id === id);
  const chan = server ? server.channels.find(c => c.id === id) : null;
  S.chat = { id, server, conv, chan, msgs: [], users: {}, lastId: 0, seen: 0, settings: conv?.settings || { theme: '', wallpaper: '', nicks: {} }, typing: {} };
  const scr = document.createElement('div'); scr.className = 'screen'; scr.id = 'chat'; app.appendChild(scr);
  drawChatFrame(); await loadMessages(true);
}
function chatTitle() {
  const c = S.chat;
  if (c.chan) return { t: '#' + c.chan.name, s: c.server.name, av: `<span style="font-size:26px;color:var(--dim);width:30px;text-align:center">#</span>` };
  const conv = S.convs.find(x => x.id === c.id) || c.conv;
  if (!conv) return { t: 'Chat', s: '', av: '' };
  c.conv = conv; conv.settings = c.settings;
  const typers = Object.entries(c.typing || {}).filter(([, t]) => Date.now() - t.at < 4000).map(([, t]) => t.name);
  if (conv.type === 'dm') { const o = other(conv); const st = STATUS[o.status] || STATUS.offline; return { t: convTitle(conv), s: typers.length ? 'typing…' : (o.note ? '💭 ' + o.note : st[0]), av: avatar(o, 36, true, 'var(--bg)'), uid: o.id }; }
  return { t: convTitle(conv), s: typers.length ? typers.join(', ') + ' typing…' : conv.members.length + ' members', av: convAvatar(conv, 36) };
}
function chatBg(st) {
  if (st.wallpaper) return `linear-gradient(rgba(7,8,13,.45),rgba(7,8,13,.45)), url("${st.wallpaper}") center/cover no-repeat, #07080D`;
  if (st.theme) return `linear-gradient(180deg, ${st.theme}38 0%, ${st.theme}00 55%), #07080D`;
  return '';
}
function drawChatFrame() {
  const scr = $('#chat'); if (!scr) return;
  const p = cpref(S.chat.id); const st = S.chat.settings || {}; const ti = chatTitle();
  const isDM = S.chat.conv?.type === 'dm' && !S.chat.chan;
  scr.style.setProperty('--mine', st.theme || '#c9c2ff');
  scr.style.background = chatBg(st);
  scr.classList.toggle('haswall', !!st.wallpaper);
  scr.innerHTML = `<div class="shead" style="background:${st.wallpaper ? 'rgba(17,18,20,.7)' : 'transparent'}"><button class="back" id="cback" aria-label="Back">${IC.back}</button>${ti.av}<span class="ttl" id="cttl" style="cursor:pointer"><b>${esc(ti.t)}${p.pin ? ' 🔒' : ''}</b><small>${esc(ti.s)}</small></span>${isDM ? `<button class="iconbtn" id="cvoice" aria-label="Voice call">${IC.phone}</button><button class="iconbtn" id="cvideo" aria-label="Video call">${IC.video}</button>` : ''}<button class="iconbtn" id="cmenu" aria-label="Chat menu">${IC.dots}</button></div>
    <div class="msgs" id="msgs">${SKEL}</div>
    <div id="upl" class="uploading hidden">Uploading…</div>
    <div id="emo" class="emojis hidden">${EMOJIS.map(e => `<button type="button" data-e="${e}">${e}</button>`).join('')}</div>
    <div id="recbar" class="recbar hidden"><span class="recdot"></span><span id="rectime">0:00</span><canvas id="recwave" width="200" height="32"></canvas><span class="rechint">◀ slide to cancel</span></div>
    <div id="replybar" class="replybar hidden"></div><div id="mlist" class="mlist hidden"></div>
    <form class="composer" id="comp" style="background:${st.wallpaper ? 'rgba(17,18,20,.7)' : 'transparent'}"><button type="button" class="cbtn" id="cimg" aria-label="Send photo">${IC.image}</button>
      <div class="box"><textarea id="ctext" rows="1" maxlength="2000" placeholder="Message ${esc(ti.t)}" aria-label="Message"></textarea><button type="button" class="cbtn in-box" id="cemo" aria-label="Emoji">${IC.smile}</button></div>
      <button type="button" class="cbtn mic" id="cmic" aria-label="Hold to record a voice message"${st.theme ? ` style="background:${st.theme}"` : ''}>${IC.mic}</button>
      <button class="cbtn send hidden" id="csend" aria-label="Send"${st.theme ? ` style="background:${st.theme}"` : ''}>${IC.send}</button></form>`;
  if (S.chat?.server && isSusp()) { const cp = $('#comp'); cp.style.display = 'none'; cp.insertAdjacentHTML('afterend', `<div class="susp-comp">⛔ Suspended until ${esc(untilTxt(S.me.susp_until))}. You can't send messages in servers.</div>`); }
  $('#cback').onclick = () => closeChat();
  $('#msgs').addEventListener('scroll', e => { if (e.target.scrollTop < 60 && Date.now() - (e.target._nxd || 0) > 400) loadOlder(); }, { passive: true });
  $('#cmenu').onclick = chatMenu;
  if (isDM) { const o = other(S.chat.conv); $('#cvoice').onclick = () => startCall(o, false); $('#cvideo').onclick = () => startCall(o, true); }
  $('#cttl').onclick = () => { if (ti.uid) profileSheet(ti.uid); else chatMenu(); };
  const ta = $('#ctext');
  const swap = () => { const has = !!ta.value.trim(); $('#csend').classList.toggle('hidden', !has); $('#cmic').classList.toggle('hidden', has); };
  ta.oninput = () => { ta.style.height = 'auto'; ta.style.height = Math.min(120, ta.scrollHeight) + 'px'; swap(); if (ta.value.trim()) sendTyping(); };
  ta.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !('ontouchstart' in window)) { e.preventDefault(); sendMsg(); } };
  $('#comp').onsubmit = e => { e.preventDefault(); sendMsg(); };
  $('#cemo').onclick = () => $('#emo').classList.toggle('hidden');
  $('#emo').onclick = e => { const b = e.target.closest('[data-e]'); if (!b) return; ta.value += b.dataset.e; ta.oninput(); };
  $('#cimg').onclick = async () => {
    const f = await readImageFile(); if (!f) return;
    $('#upl').textContent = 'Uploading photo…'; $('#upl').classList.remove('hidden');
    try { const url = await uploadImage(f); await sendMsg({ image: url }); } catch (x) { toast(x.message); }
    $('#upl')?.classList.add('hidden');
  };
  wireVoiceRecorder($('#cmic'));
  if (S.chat.msgs.length) drawMessages(true);
}
function closeChat(silent) { stopVoicePlayback(); $('#chat')?.remove(); S.chat = null; if (!silent) renderTab(); }
async function loadMessages(initial) {
  const c = S.chat; if (!c) return; const id = c.id;
  try {
    const d = await api(`/conv/${id}/messages` + (initial ? '' : `?after=${c.lastId}`));
    if (!S.chat || S.chat.id !== id) return;
    d.users.forEach(u => c.users[u.id] = u);
    if (d.conv.members) d.conv.members.forEach(u => c.users[u.id] = u);
    if (d.conv.settings) { const ch = JSON.stringify(d.conv.settings) !== JSON.stringify(c.settings); c.settings = d.conv.settings; if (ch && initial) drawChatFrame(); }
    let fresh = d.messages.filter(m => m.id > c.lastId && !c.msgs.some(x => x.id === m.id));
    if (!initial && fresh.length) fresh = fresh.filter(m => { if (m.user_id !== S.me.id) return true; const pi = c.msgs.findIndex(p => nxmSameAsPending(p, m)); if (pi < 0) return true; c.msgs[pi] = m; return false; });
    const seenChanged = d.seen !== c.seen; c.seen = Math.max(c.seen, d.seen);
    if (initial) c.hasMore = d.messages.length >= 50;
    if (initial || fresh.length || seenChanged) {
      c.msgs.push(...fresh); nxmSort(c);
      drawMessages(initial || fresh.length);
      const cv = S.convs.find(x => x.id === id); if (cv && cv.unread) { cv.unread = 0; navBadges(); }
    }
  } catch (x) { if (initial) { const b = $('#msgs'); if (b) b.innerHTML = `<div class="empty">${esc(x.message)}</div>`; } }
}
const metaOf = m => { if (m._meta !== undefined) return m._meta; try { m._meta = JSON.parse(m.meta || 'null') || {}; } catch { m._meta = {}; } return m._meta; };
const fmtSec = s => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
function callLabel(mt, mine) {
  const kind = mt.video ? 'Video call' : 'Voice call';
  if (mt.state === 'ended') return (mt.video ? '🎥 ' : '📞 ') + kind + ' · ' + fmtSec(mt.dur);
  if (mt.state === 'declined') return (mine ? '📵 ' + kind + ' declined' : '📵 You declined a ' + kind.toLowerCase());
  if (mt.state === 'busy') return '📵 ' + kind + ' · busy';
  return mine ? '📞 ' + kind + ' · no answer' : '📵 Missed ' + kind.toLowerCase();
}
function voiceHtml(m) {
  const mt = metaOf(m); const w = (mt.wave && mt.wave.length ? mt.wave : Array(32).fill(20));
  return `<div class="voice" data-voice="${m.id}"><button type="button" class="vplay" aria-label="Play voice message">${IC.playS}</button><span class="vwave" role="slider" aria-label="Seek voice message">${w.map(x => `<i style="height:${Math.max(14, x)}%"></i>`).join('')}</span><span class="vdur">${fmtSec(mt.dur)}</span><button type="button" class="vspd" aria-label="Playback speed">1x</button></div>`;
}
function shareHtml(m) {
  const sp = metaOf(m).post || {}; const label = { photo: '📸 Post', video: '▶️ Video', short: '⚡ Short' }[sp.kind] || 'Post';
  return `<button class="sharecard" data-share="${sp.id}" data-sk="${esc(sp.kind || '')}">${sp.thumb ? `<img src="${esc(sp.thumb)}" alt="" loading="lazy" class="${sp.kind === 'short' ? 'tall' : ''}">` : '<div class="nothumb">▶️</div>'}${sp.kind !== 'photo' ? `<span class="splay">${IC.playS}</span>` : ''}<span class="sinfo"><small>${label} · ${esc(sp.by || '')}</small><b>${esc(sp.title || 'Tap to open')}</b></span></button>`;
}
function msgHtml(m, prev, c) {
  if (m.kind === 'system') return `<div class="msg sys"><span class="ic">→</span><span>${esc(m.body)} <small>${timeShort(m.created_at)}</small></span></div>`;
  if (m.kind === 'call') { const mt = metaOf(m); return `<div class="msg sys callrow"><span class="ic">${mt.video ? '🎥' : '📞'}</span><span>${esc(callLabel(mt, m.user_id === S.me.id))} <small>${timeShort(m.created_at)}</small></span>${c.conv?.type === 'dm' ? `<button class="btn sm sec" data-callback="${mt.video ? 1 : 0}">Call back</button>` : ''}</div>`; }
  const u = c.users[m.user_id] || { display_name: 'Someone', id: m.user_id };
  const grouped = prev && prev.kind !== 'system' && prev.kind !== 'call' && prev.user_id === m.user_id && m.created_at - prev.created_at < 5 * 60e3;
  const onlyEmoji = m.body && [...m.body].length <= 8 && /^(\p{Extended_Pictographic}|\p{Emoji_Modifier}|\uFE0F|\u200D|\s)+$/u.test(m.body);
  const nick = (!c.chan && nickOf(c.conv, u)) || u.display_name;
  let inner;
  if (m.kind === 'deleted') inner = '<div class="txt">Message deleted</div>';
  else if (m.kind === 'voice') inner = voiceHtml(m);
  else if (m.kind === 'share') inner = shareHtml(m);
  else inner = `${m.body ? `<div class="txt ${onlyEmoji ? 'big' : ''}">${hlMentions(linkify(m.body))}</div>` : ''}${m.image ? `<img class="img" src="${esc(m.image)}" alt="photo" loading="lazy">` : ''}`;
  const mtx = (m.kind === 'text' || !m.kind || m.kind === 'image') ? metaOf(m) : {};
  if (mtx.reply) inner = `<button type="button" class="rquote" data-jump="${mtx.reply.id}"><b>${esc(mtx.reply.name || '')}</b><span>${esc(mtx.reply.text || '')}</span></button>` + inner;
  let rxHtml = '';
  try {
    const rxMap = JSON.parse(localStorage.getItem('nx_rx_' + c.id) || '{}');
    const rxList = rxMap[String(m.id)] || [];
    if (rxList.length) rxHtml = `<div class="nx-reacts">${rxList.map(em => `<span class="nx-react-chip">${esc(em)}</span>`).join('')}</div>`;
  } catch {}
  const mentioned = (Array.isArray(mtx.mentions) && mtx.mentions.includes(S.me.id)) ? 'mentioned' : '';
  return `<div class="msg ${mentioned} ${grouped ? '' : 'first'} ${m.user_id === S.me.id ? 'mine' : ''} ${m.kind === 'deleted' ? 'del' : ''} ${m.pending ? 'pending' : ''} ${m.failed ? 'failed' : ''}" data-mid="${m.id}">
      <div class="gut">${grouped ? '' : `<span data-uid="${u.id}" style="cursor:pointer">${avatar(u, 40, false)}</span>`}</div>
      <div class="body">${grouped ? '' : `<div class="meta"><b data-uid="${u.id}">${esc(nick)}</b>${rb(u)}<span>${m.pending ? (m.failed ? '⚠️ not sent — tap to retry' : 'sending…') : timeLong(m.created_at)}</span></div>`}
      ${inner}${rxHtml}${grouped && m.pending ? `<small class="pend">${m.failed ? '⚠️ not sent — tap to retry' : 'sending…'}</small>` : ''}</div></div>`;
}
function drawMessages(scroll) {
  const box = $('#msgs'); if (!box) return;
  const c = S.chat; const nxFromBottom = box.scrollHeight - box.scrollTop - box.clientHeight; const nearBottom = nxFromBottom < 150;
  let html = '', prev = null, prevDay = null;
  if (!c.hasMore) {
    const ti = chatTitle();
    if (c.conv?.type === 'dm') { const o = other(c.conv); html = `<div class="dmintro">${avatar(o, 80, false)}<h2>${esc(ti.t)}</h2><div style="color:var(--dim)">@${esc(o.username || '')}</div><p>This is the very beginning of your DM history with <b>${esc(o.display_name)}</b>. Customize the chat theme, wallpaper and nicknames — you both see them.</p><div style="display:flex;gap:8px;justify-content:center"><button class="btn sm sec" data-intro="profile">View profile</button><button class="btn sm sec" data-intro="custom">${sz(IC.palette, 16)} Customize</button><button class="btn sm red" data-intro="block">Block</button></div></div>`; }
    else if (!c.msgs.length) html = `<div class="empty"><div class="big">${c.chan ? '#' : '👋'}</div><b style="color:var(--text);font-size:18px">${c.chan ? 'Welcome to #' + esc(c.chan.name) + '!' : esc(ti.t)}</b><br>This is the start of the conversation. Say hi!</div>`;
  }
  for (const m of c.msgs) {
    const day = new Date(m.created_at).toDateString();
    if (day !== prevDay) { html += `<div class="daysep">${dayLabel(m.created_at)}</div>`; prevDay = day; prev = null; }
    html += msgHtml(m, prev, c); prev = m;
  }
  const last = [...c.msgs].reverse().find(m => !m.pending);
  if (c.conv?.type === 'dm' && last && last.user_id === S.me.id && c.seen >= last.id && last.kind !== 'call') html += '<div class="seen">Seen ✓✓</div>';
  const typers = Object.values(c.typing || {}).filter(t => Date.now() - t.at < 4000);
  if (typers.length) html += `<div class="typing"><span class="typing-pill"><span class="dots"><i></i><i></i><i></i><i></i></span><span>${esc(typers.map(t => t.name).join(', '))} ${typers.length > 1 ? 'are' : 'is'} typing…</span></span></div>`;
  const seenB = c._seen; box.innerHTML = html;
  if (seenB) { const fresh = [...box.querySelectorAll('.msg[data-mid]')].filter(e => !seenB.has(e.dataset.mid) && (!e.classList.contains('mine') || e.classList.contains('pending'))); if (fresh.length <= 3) fresh.forEach(e => e.classList.add('pop')); }
  c._seen = new Set([...box.querySelectorAll('.msg[data-mid]')].map(e => e.dataset.mid));
  bindMessages(box, c, scroll || nearBottom);
  if (vAudio && vMid != null) { const vm = c.msgs.find(x => x.id === vMid); if (vm) paintVoice(vm); }
  box._nxd = Date.now();
  if (scroll || nearBottom) box.scrollTop = box.scrollHeight; else box.scrollTop = Math.max(0, box.scrollHeight - box.clientHeight - nxFromBottom);
}
function bindMessages(box, c, stick) {
  box.querySelectorAll('[data-uid]').forEach(e => e.onclick = ev => { ev.stopPropagation(); profileSheet(+e.dataset.uid, c.server); });
  try { bindSwipeReply(box, c); } catch (e) { console.warn(e); }
  box.querySelectorAll('[data-intro]').forEach(b => b.onclick = async () => { const o = other(c.conv); if (b.dataset.intro === 'profile') profileSheet(o.id); else if (b.dataset.intro === 'custom') chatMenu(); else { if (!(await NXUI.confirm('Block ' + o.display_name + '?'))) return; api('/block', { body: { user_id: o.id } }).then(() => { toast('Blocked'); closeChat(); sync(true); }).catch(x => toast(x.message)); } });
  box.querySelectorAll('img.img').forEach(i => { i.onclick = ev => { ev.stopPropagation(); viewImage(i.src); }; i.onload = () => { if (stick) box.scrollTop = box.scrollHeight; }; });
  box.querySelectorAll('[data-voice]').forEach(v => {
    const vm = c.msgs.find(m => String(m.id) === String(v.dataset.voice));
    v.querySelector('.vplay').onclick = ev => { ev.stopPropagation(); toggleVoice(v, vm); };
    const spd = v.querySelector('.vspd');
    if (spd) spd.onclick = ev => { ev.stopPropagation(); cycleVoiceSpeed(v, vm); };
    const wv = v.querySelector('.vwave');
    if (wv) {
      let scrub = false;
      const seekAt = cx => {
        const rect = wv.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (cx - rect.left) / Math.max(1, rect.width)));
        seekVoice(v, vm, ratio);
      };
      wv.addEventListener('pointerdown', ev => { ev.stopPropagation(); scrub = true; try { wv.setPointerCapture(ev.pointerId); } catch {} seekAt(ev.clientX); });
      wv.addEventListener('pointermove', ev => { if (scrub) { ev.stopPropagation(); seekAt(ev.clientX); } });
      wv.addEventListener('pointerup', ev => { if (scrub) { ev.stopPropagation(); scrub = false; } });
      wv.addEventListener('pointercancel', () => { scrub = false; });
    }
  });
  box.querySelectorAll('[data-share]').forEach(b => b.onclick = ev => { ev.stopPropagation(); openShared(+b.dataset.share, b.dataset.sk); });
  box.querySelectorAll('[data-callback]').forEach(b => b.onclick = () => startCall(other(c.conv), b.dataset.callback === '1'));
  box.querySelectorAll('.msg.failed').forEach(e => e.onclick = () => { const m = c.msgs.find(x => String(x.id) === e.dataset.mid); if (m) sendMsg(m.payload, m.id); });
  box.querySelectorAll('.msg[data-mid]').forEach(e => {
    let t; e.oncontextmenu = ev => { ev.preventDefault(); msgMenu(+e.dataset.mid); };
    e.addEventListener('touchstart', () => { t = setTimeout(() => msgMenu(+e.dataset.mid), 550); }, { passive: true });
    ['touchend', 'touchmove'].forEach(n => e.addEventListener(n, () => clearTimeout(t), { passive: true }));
  });
}
async function loadOlder() {
  const c = S.chat; if (!c || !c.hasMore || c.loadingOlder || !c.msgs.length) return;
  c.loadingOlder = true; const box = $('#msgs'); const before = box.scrollHeight;
  try {
    const d = await api(`/conv/${c.id}/messages?before=${c.msgs.find(m => !m.pending)?.id || c.msgs[0].id}`);
    if (S.chat !== c) return;
    d.users.forEach(u => c.users[u.id] = u); c.msgs.unshift(...d.messages.filter(m => !c.msgs.some(x => x.id === m.id))); c.hasMore = d.messages.length >= 50;
    drawMessages(false); box.scrollTop = box.scrollHeight - before;
  } catch (x) {} c.loadingOlder = false;
}
function viewImage(src) { const v = document.createElement('div'); v.className = 'viewer'; v.innerHTML = `<img src="${esc(src)}" alt="photo"><button class="viewer-dl" data-dl="${esc(src)}" aria-label="Download">${DLI} Save</button>`; v.onclick = e => { if (!e.target.closest('[data-dl]')) v.remove(); }; app.appendChild(v); }
function msgMenu(mid) {
  const c = S.chat; const m = c.msgs.find(x => x.id === mid); if (!m || !['text', 'voice', 'share'].includes(m.kind) || m.pending) return;
  const mine = m.user_id === S.me.id; const canDel = mine || (c.server && (c.server.owner_id === S.me.id || ((S.servers.find(x => x.id === c.server.id) || c.server).perms & 4)));
  const reacts = ['❤️', '😂', '🔥', '👍', '😭', '😮'];
  const v = sheet(`<div class="nx-react-bar" aria-label="Quick reactions">${reacts.map(em => `<button type="button" data-mrx="${em}">${em}</button>`).join('')}</div>
    <div class="mgroup">${m.body ? `<button class="mitem" data-x="copy">${IC.copy}<span class="grow">Copy text</span></button>` : ''}
    ${canDel ? `<button class="mitem danger" data-x="del">${IC.trash}<span class="grow">Delete message</span></button>` : ''}
    ${!mine ? `<button class="mitem danger" data-x="rep">${IC.flag}<span class="grow">Report message</span></button>` : ''}
    ${!mine && isStaffMe() ? `<button class="mitem danger" data-x="modrm"><span style="font-size:18px">🛡️</span><span class="grow">Remove message (Elder)</span></button><button class="mitem" data-x="modu"><span style="font-size:18px">🛡️</span><span class="grow">Moderate this user</span></button>` : ''}</div>`);
  v.querySelectorAll('[data-mrx]').forEach(b => b.onclick = () => {
    const em = b.dataset.mrx;
    try {
      const k = 'nx_rx_' + c.id;
      const rxMap = JSON.parse(localStorage.getItem(k) || '{}');
      const cur = Array.isArray(rxMap[String(mid)]) ? rxMap[String(mid)] : [];
      const idx = cur.indexOf(em);
      if (idx >= 0) cur.splice(idx, 1); else cur.push(em);
      rxMap[String(mid)] = cur.slice(-6);
      localStorage.setItem(k, JSON.stringify(rxMap));
    } catch {}
    v.close();
    drawMessages(false);
  });
  const on = (x, f) => { const b = v.querySelector(`[data-x=${x}]`); if (b) b.onclick = () => { v.close(); f(); }; };
  on('copy', () => copy(m.body));
  on('del', async () => { try { await api(`/message/${mid}/delete`, { body: {} }); m.kind = 'deleted'; m.body = ''; m.image = ''; drawMessages(); } catch (x) { toast(x.message); } });
  on('rep', () => reportSheet(m.user_id, mid));
  on('modrm', () => modRemove('message', mid, () => { m.kind = 'deleted'; m.body = ''; m.image = ''; drawMessages(); }));
  on('modu', () => modUserSheet(m.user_id));
}
// Instant send: the bubble shows at once ("sending…"), the server confirms, the friend gets it live.
async function sendMsg(payload, reuseId) {
  const c = S.chat; if (!c) return; const ta = $('#ctext');
  if (!payload) { const body = ta.value.trim(); if (!body) return; payload = { body }; ta.value = ''; ta.oninput(); ta.focus(); }
  if (!reuseId && S.replyTo && S.replyTo.cid === c.id && (!payload.kind || payload.kind === 'text') && payload.kind !== 'voice') { payload = { ...payload, reply_to: S.replyTo.id }; payload._reply = { id: S.replyTo.id, name: S.replyTo.name, text: S.replyTo.text }; }
  if (!reuseId) clearReply();
  // v26: one client id per message, kept across retries, so the server echo / poll / POST reply all reconcile to the same bubble
  const tmp = reuseId || ('p' + Date.now() + Math.random().toString(36).slice(2, 6));
  const m = { id: tmp, pending: true, payload, conv_id: c.id, user_id: S.me.id, body: payload.body || '', image: payload.image || '', kind: payload.kind || 'text', meta: payload.kind === 'voice' ? JSON.stringify({ dur: payload.dur, wave: payload.wave, audio: payload.audio }) : (payload._reply ? JSON.stringify({ reply: payload._reply }) : null), created_at: Date.now() };
  c.users[S.me.id] = S.me; c.msgs = c.msgs.filter(x => x.id !== tmp); c.msgs.push(m); drawMessages(true); $('#emo')?.classList.add('hidden');
  try {
    const d = await Promise.race([
      api(`/conv/${c.id}/messages`, { body: { ...payload, cid: tmp } }),
      new Promise((_, rej) => setTimeout(() => rej(new Error('Slow connection — message not sent yet')), 25000))
    ]);
    if (S.chat !== c) return;
    nxmReconcile(c, tmp, d.message);
    drawMessages(true);
  } catch (x) {
    if (S.chat !== c) return;
    const cur = c.msgs.find(y => y.id === tmp);
    if (cur && cur.pending) { cur.failed = true; drawMessages(true); toast(x.message); }
  }
}
/* v26 message reconcile helpers (namespaced nxm*): a sent message never disappears.
   Before v26 the POST reply did c.msgs.splice(c.msgs.indexOf(m), 1) after the live echo had already swapped
   the pending bubble for the real one — indexOf returned -1 and splice(-1, 1) deleted the LAST message (your own). */
function nxmSort(c) {
  c.msgs.sort((x, y) => (x.pending ? 1e15 + (x.created_at || 0) : x.id) - (y.pending ? 1e15 + (y.created_at || 0) : y.id));
  const real = c.msgs.filter(x => !x.pending); c.lastId = Math.max(c.lastId || 0, real.length ? real[real.length - 1].id : 0);
}
function nxmReconcile(c, tmp, real) {
  if (!real || real.id == null) return;
  const pi = tmp ? c.msgs.findIndex(x => x.id === tmp) : -1;
  const has = c.msgs.some(x => x.id === real.id);
  if (pi >= 0) { if (has) c.msgs.splice(pi, 1); else c.msgs[pi] = real; }
  else if (!has) c.msgs.push(real);
  nxmSort(c);
}
function nxmSameAsPending(p, m) {
  return p.pending && p.user_id === m.user_id && (p.kind || 'text') === (m.kind || 'text') && (p.body || '') === (m.body || '') && (p.image || '') === (m.image || '');
}
let lastTypingSent = 0;
function sendTyping() { const c = S.chat; if (!c || Date.now() - lastTypingSent < 2500) return; lastTypingSent = Date.now(); api(`/conv/${c.id}/typing`, { body: {} }).catch(() => {}); }

/* ---------- voice messages: hold to record, release to send, slide left to cancel ---------- */
let rec = null;
function wireVoiceRecorder(btn) {
  if (!btn) return;
  const start = async ev => {
    ev.preventDefault(); if (rec) return;
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return toast('Voice messages are not supported on this device');
    const x0 = ev.clientX; let stream;
    rec = { x0, starting: true, cancel: false };
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch (e) { rec = null; return mediaErr(e, 'mic'); }
    if (!rec || rec.stopRequested) { stream.getTracks().forEach(t => t.stop()); const tooShort = rec?.stopRequested; rec = null; if (tooShort) toast('Hold the mic button to record'); return; }
    const type = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'].find(t => MediaRecorder.isTypeSupported(t)) || '';
    const mr = new MediaRecorder(stream, type ? { mimeType: type, audioBitsPerSecond: 32000 } : undefined);
    const ac = new (window.AudioContext || window.webkitAudioContext)(); const src = ac.createMediaStreamSource(stream); const an = ac.createAnalyser(); an.fftSize = 256; src.connect(an);
    Object.assign(rec, { mr, stream, ac, an, chunks: [], peaks: [], t0: Date.now(), starting: false });
    mr.ondataavailable = e => e.data.size && rec?.chunks.push(e.data);
    mr.start(250);
    $('#recbar')?.classList.remove('hidden'); $('#comp')?.classList.add('recording'); btn.classList.add('rec');
    const buf = new Uint8Array(an.frequencyBinCount || 64); const cv = $('#recwave'); const g = cv?.getContext('2d');
    let frameN = 0;
    const tick = () => {
      if (!rec || !rec.mr) return;
      frameN++;
      an.getByteFrequencyData(buf);
      let pk = 0;
      const bars = [];
      const barCount = 34;
      for (let i = 0; i < barCount; i++) {
        const idx = Math.min(buf.length - 1, Math.floor(i * (buf.length * 0.55) / barCount));
        let val = buf[idx] || 0;
        if (val < 8) val = Math.round(14 + 10 * Math.abs(Math.sin(frameN * 0.18 + i * 0.45)));
        const pct = Math.min(99, Math.max(10, Math.round(val / 255 * 115)));
        bars.push(pct);
        pk = Math.max(pk, pct);
      }
      rec.peaks.push(pk);
      const s = (Date.now() - rec.t0) / 1000; const tEl = $('#rectime'); if (tEl) tEl.textContent = fmtSec(s);
      if (g) {
        g.clearRect(0, 0, cv.width, cv.height);
        const grd = g.createLinearGradient(0, 0, cv.width, 0);
        grd.addColorStop(0, '#8B5CF6');
        grd.addColorStop(0.55, '#E11D48');
        grd.addColorStop(1, '#DC2626');
        g.fillStyle = grd;
        const step = cv.width / barCount;
        bars.forEach((p, i) => {
          const h = Math.max(3, p / 99 * (cv.height - 2));
          const x = Math.round(i * step + 1);
          const y = Math.round((cv.height - h) / 2);
          g.fillRect(x, y, Math.max(2, Math.floor(step - 2)), h);
        });
      }
      if (s >= 120) return stop(false);
      rec.raf = requestAnimationFrame(tick);
    };
    tick();
  };
  const stop = async cancel => {
    if (!rec) return; if (rec.starting) { rec.stopRequested = true; return; }
    const r = rec; rec = null; cancelAnimationFrame(r.raf);
    $('#recbar')?.classList.add('hidden'); $('#comp')?.classList.remove('recording'); btn.classList.remove('rec', 'cancel');
    const rb = $('#recbar'); if (rb) rb.style.transform = '';
    const dur = (Date.now() - r.t0) / 1000;
    await new Promise(res => { r.mr.onstop = res; try { r.mr.stop(); } catch { res(); } });
    r.stream.getTracks().forEach(t => t.stop()); r.ac.close().catch(() => {});
    if (cancel || r.cancel) return toast('Voice message cancelled');
    if (dur < 0.7) return toast('Hold the mic button to record');
    const blob = new Blob(r.chunks, { type: (r.mr.mimeType || 'audio/webm').split(';')[0] });
    const n = 40, wave = []; const pk = r.peaks; for (let i = 0; i < n; i++) { const sl = pk.slice(Math.floor(i * pk.length / n), Math.floor((i + 1) * pk.length / n)); wave.push(sl.length ? Math.max(...sl) : 16); }
    const mx = Math.max(15, ...wave); const norm = wave.map(v => Math.round(v / mx * 95));
    const upl = $('#upl'); if (upl) { upl.textContent = 'Sending voice message…'; upl.classList.remove('hidden'); }
    try {
      const d = await api('/upload_audio', { raw: blob, type: blob.type || 'audio/webm' });
      await sendMsg({ kind: 'voice', audio: d.url, dur: Math.round(dur * 10) / 10, wave: norm });
    } catch (x) { toast(x.message); }
    $('#upl')?.classList.add('hidden');
  };
  btn.addEventListener('pointerdown', e => { try { btn.setPointerCapture(e.pointerId); } catch {} start(e); });
  btn.addEventListener('pointermove', e => {
    if (rec && rec.x0 != null) {
      const dx = Math.max(0, rec.x0 - e.clientX);
      const c = dx > 80;
      rec.cancel = c;
      btn.classList.toggle('cancel', c);
      const rb = $('#recbar');
      if (rb) rb.style.transform = `translate3d(${-Math.min(dx * 0.35, 36)}px,0,0)`;
      const h = $('.rechint');
      if (h) { h.textContent = c ? 'release to cancel ✖' : '◀ slide to cancel'; h.classList.toggle('canceling', c); }
    }
  });
  btn.addEventListener('pointerup', () => stop(false));
  btn.addEventListener('pointercancel', () => stop(true));
  btn.addEventListener('contextmenu', e => e.preventDefault());
}
let vAudio = null, vMid = null, vRate = 1;
const VOICE_RATES = [1, 1.5, 2];
const voiceEl = () => vMid != null ? document.querySelector(`[data-voice="${vMid}"]`) : null;
function paintVoice(m) {
  const el = voiceEl(); if (!el || !vAudio) return; const mt = metaOf(m);
  const playing = !vAudio.paused; el.classList.toggle('playing', playing);
  const b = el.querySelector('.vplay'); const want = playing ? IC.pauseS : IC.playS; if (b.innerHTML !== want) b.innerHTML = want;
  const d = (isFinite(vAudio.duration) && vAudio.duration) || mt.dur || 1; const f = vAudio.currentTime / d;
  const bars = el.querySelectorAll('.vwave i'); bars.forEach((x, i) => x.classList.toggle('on', i / bars.length <= f));
  el.querySelector('.vdur').textContent = fmtSec(vAudio.currentTime);
  const sp = el.querySelector('.vspd');
  if (sp) { sp.textContent = vRate + 'x'; sp.classList.toggle('fast', vRate > 1); }
}
function stopVoicePlayback() { if (vAudio) { vAudio.pause(); vAudio = null; } const el = voiceEl(); vMid = null; if (el) { el.classList.remove('playing'); el.querySelector('.vplay').innerHTML = IC.playS; } }
function toggleVoice(el, m, startRatio) {
  if (!m) return; const mt = metaOf(m); if (!mt.audio) return;
  if (vMid === m.id && vAudio) {
    if (startRatio != null) {
      const d = (isFinite(vAudio.duration) && vAudio.duration) || mt.dur || 1;
      vAudio.currentTime = Math.max(0, Math.min(d, startRatio * d));
      if (vAudio.paused) vAudio.play().catch(() => {});
      paintVoice(m);
      return;
    }
    if (vAudio.paused) vAudio.play(); else vAudio.pause();
    setTimeout(() => paintVoice(m), 30);
    return;
  }
  stopVoicePlayback();
  const au = new Audio(mt.audio);
  au.playbackRate = vRate;
  vAudio = au; vMid = m.id;
  au.ontimeupdate = () => paintVoice(m); au.onplay = au.onpause = () => paintVoice(m);
  au.onloadedmetadata = () => {
    if (startRatio != null) {
      const d = (isFinite(au.duration) && au.duration) || mt.dur || 1;
      au.currentTime = Math.max(0, Math.min(d, startRatio * d));
    }
  };
  au.onended = () => { const e = voiceEl(); vAudio = null; vMid = null; if (e) { e.classList.remove('playing'); e.querySelector('.vplay').innerHTML = IC.playS; e.querySelectorAll('.vwave i').forEach(b => b.classList.remove('on')); e.querySelector('.vdur').textContent = fmtSec(mt.dur); } };
  au.play().then(() => paintVoice(m)).catch(() => { toast('Could not play this voice message'); vAudio = null; vMid = null; });
}
function seekVoice(el, m, ratio) {
  if (!m) return;
  if (vMid === m.id && vAudio) {
    const mt = metaOf(m);
    const d = (isFinite(vAudio.duration) && vAudio.duration) || mt.dur || 1;
    vAudio.currentTime = Math.max(0, Math.min(d, ratio * d));
    paintVoice(m);
  } else {
    toggleVoice(el, m, ratio);
  }
}
function cycleVoiceSpeed(el, m) {
  vRate = VOICE_RATES[(VOICE_RATES.indexOf(vRate) + 1) % VOICE_RATES.length];
  if (vAudio) vAudio.playbackRate = vRate;
  document.querySelectorAll('.voice .vspd').forEach(b => {
    b.textContent = vRate + 'x';
    b.classList.toggle('fast', vRate > 1);
  });
  if (m && vMid === m.id) paintVoice(m);
}

/* ---------- chat menu: shared theme / wallpaper / nicknames (both people see them) ---------- */
async function setConv(body) {
  const c = S.chat; const d = await api(`/conv/${c.id}/settings`, { body });
  c.settings = d.settings; const cv = S.convs.find(x => x.id === c.id); if (cv) cv.settings = d.settings; drawChatFrame();
}
const WALLS = ['linear-gradient(160deg,#1e1b4b,#7c3aed)', 'linear-gradient(160deg,#0f2027,#2c5364)', 'linear-gradient(160deg,#42275a,#734b6d)', 'linear-gradient(160deg,#134e5e,#71b280)', 'linear-gradient(160deg,#232526,#414345)', 'linear-gradient(160deg,#ff512f,#dd2476)'];
async function presetWallpaper(css) {
  // render a preset gradient to an image so both phones show the same wallpaper
  const cv = document.createElement('canvas'); cv.width = 720; cv.height = 1280; const g = cv.getContext('2d');
  const cols = css.match(/#[0-9a-f]{6}/gi); const gr = g.createLinearGradient(0, 0, 400, 1280); gr.addColorStop(0, cols[0]); gr.addColorStop(1, cols[1]); g.fillStyle = gr; g.fillRect(0, 0, 720, 1280);
  g.globalAlpha = .07; g.fillStyle = '#fff'; for (let i = 0; i < 60; i++) { g.beginPath(); g.arc(Math.random() * 720, Math.random() * 1280, 4 + Math.random() * 30, 0, 7); g.fill(); }
  const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', .85));
  return (await api('/upload', { raw: blob, type: 'image/jpeg' })).url;
}
function chatMenu() {
  const c = S.chat; const p = cpref(c.id); const conv = c.conv; const isDM = conv?.type === 'dm', isGroup = conv?.type === 'group';
  const st = c.settings || {}; const owner = c.server && c.server.owner_id === S.me.id;
  const v = sheet(`<h2>${esc(chatTitle().t)}</h2>
    <div class="mgroup">
      ${isDM ? `<button class="mitem" data-x="profile">${IC.user}<span class="grow">View profile</span></button><button class="mitem" data-x="vcall">${IC.phone}<span class="grow">Voice call</span></button><button class="mitem" data-x="vidcall">${IC.video}<span class="grow">Video call</span></button>` : ''}
      ${isGroup ? `<button class="mitem" data-x="members">${IC.friends}<span class="grow">Members (${conv.members.length})</span></button><button class="mitem" data-x="addm">${IC.addUser}<span class="grow">Add friends</span></button><button class="mitem" data-x="rename">${IC.edit}<span class="grow">Rename group</span></button>` : ''}
      ${owner ? `<button class="mitem" data-x="renamech">${IC.edit}<span class="grow">Rename channel</span></button>` : ''}
    </div>
    ${!c.chan ? `<div class="mgroup">
      <button class="mitem" data-x="nick">${IC.tag}<span class="grow">Nicknames<br><small style="color:var(--dim)">Everyone in this chat sees them</small></span><span class="chev">›</span></button>
      <button class="mitem" data-x="theme">${IC.palette}<span class="grow">Chat theme<br><small style="color:var(--dim)">Both sides see it</small></span><span style="width:18px;height:18px;border-radius:50%;background:${st.theme || 'var(--accent)'}"></span></button>
      <button class="mitem" data-x="wall">🖼️<span class="grow">Chat wallpaper<br><small style="color:var(--dim)">Upload your own background</small></span><span class="chev">${st.wallpaper ? 'On' : ''} ›</span></button>
    </div>` : ''}
    <div class="mgroup"><button class="mitem" data-x="lock">${IC.lock}<span class="grow">${p.pin ? 'Remove chat lock' : 'Lock chat with PIN'}<br><small style="color:var(--dim)">Only on this phone</small></span><span class="chev">›</span></button></div>
    <div class="mgroup">
      ${isDM ? `<button class="mitem danger" data-x="block">${IC.block}<span class="grow">Block</span></button><button class="mitem danger" data-x="report">${IC.flag}<span class="grow">Report</span></button>` : ''}
      ${isGroup ? `<button class="mitem danger" data-x="leave">${IC.out}<span class="grow">Leave group</span></button>` : ''}
    </div>`);
  const on = (x, f) => { const b = v.querySelector(`[data-x=${x}]`); if (b) b.onclick = async () => { v.close(); try { await f(); } catch (e) { toast(e.message); } }; };
  const o = isDM ? other(conv) : null;
  on('profile', () => profileSheet(o.id));
  on('vcall', () => startCall(o, false)); on('vidcall', () => startCall(o, true));
  on('members', () => { const w = sheet(`<h2>Members</h2>${conv.members.map(u => `<button class="row" data-u="${u.id}" style="margin:0;width:100%">${avatar(u, 38)}<span class="t"><span class="n">${esc(nickOf(conv, u) || u.display_name)}${u.id === conv.created_by ? ' 👑' : ''}</span><span class="s">@${esc(u.username)}</span></span></button>`).join('')}`); w.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { w.close(); profileSheet(+b.dataset.u); }); });
  on('addm', async () => {
    const f = await getFriends(); const ids = new Set(conv.members.map(m => m.id)); const list = f.friends.filter(u => !ids.has(u.id));
    if (!list.length) return toast('All your friends are already here');
    const w = sheet(`<h2>Add friends</h2>${list.map(u => `<button class="row" data-u="${u.id}" style="margin:0;width:100%">${avatar(u, 38)}<span class="t"><span class="n">${esc(u.display_name)}</span></span><span class="btn sm">Add</span></button>`).join('')}`);
    w.querySelectorAll('[data-u]').forEach(b => b.onclick = async () => { w.close(); try { await api(`/group/${c.id}/add`, { body: { user_id: +b.dataset.u } }); await sync(true); loadMessages(false); toast('Added ✓'); } catch (x) { toast(x.message); } });
  });
  on('rename', async () => { const n = (await NXUI.ask('Group name', conv.name || '')); if (n == null) return; await api(`/group/${c.id}/rename`, { body: { name: n } }); await sync(true); drawChatFrame(); });
  on('renamech', async () => { const n = (await NXUI.ask('Channel name', c.chan.name)); if (!n) return; await api(`/server/${c.server.id}/rename_channel`, { body: { channel_id: c.id, name: n } }); await sync(true); const s = S.servers.find(x => x.id === c.server.id); c.server = s; c.chan = s.channels.find(x => x.id === c.id) || c.chan; drawChatFrame(); });
  on('nick', () => {
    const w = sheet(`<h2>Nicknames</h2><p class="sub">Everyone in this chat sees the nicknames.</p>${conv.members.map(u => `<button class="row" data-u="${u.id}" style="margin:0;width:100%">${avatar(u, 38, false)}<span class="t"><span class="n">${esc(nickOf(conv, u) || u.display_name)}</span><span class="s">${nickOf(conv, u) ? esc(u.display_name) + ' · ' : ''}${u.id === S.me.id ? 'You' : '@' + esc(u.username)}</span></span><span class="chev">✏️</span></button>`).join('')}`);
    w.querySelectorAll('[data-u]').forEach(b => b.onclick = async () => { const u = conv.members.find(x => x.id === +b.dataset.u); const n = (await NXUI.ask(`Nickname for ${u.display_name} (empty = remove)`, nickOf(conv, u))); if (n == null) return; w.close(); try { await setConv({ nick: { user_id: u.id, nick: n.trim() } }); toast('Nickname saved ✓'); } catch (x) { toast(x.message); } });
  });
  on('theme', () => {
    const w = sheet(`<h2>Chat theme</h2><p class="sub">Pick a color for this chat. You both see it.</p>${colorRow(st.theme)}<button class="btn full sec" id="thr">Reset to default</button>`);
    bindColors(w, async col => { w.close(); try { await setConv({ theme: col }); } catch (x) { toast(x.message); } });
    $('#thr', w).onclick = async () => { w.close(); try { await setConv({ theme: '' }); } catch (x) { toast(x.message); } };
  });
  on('wall', () => {
    const w = sheet(`<h2>Chat wallpaper</h2><p class="sub">Upload a photo or pick one. You both see it.</p>
      <button class="btn full" id="wup">📷 Upload my own photo</button>
      <div class="wallgrid">${WALLS.map((g, i) => `<button data-w="${i}" style="background:${g}" aria-label="Wallpaper ${i + 1}"></button>`).join('')}</div>
      ${st.wallpaper ? '<button class="btn full sec" id="wrm">Remove wallpaper</button>' : ''}`);
    $('#wup', w).onclick = async () => { const f = await readImageFile(); if (!f) return; w.close(); toast('Uploading wallpaper…'); try { const url = await uploadImage(f, 1440); await setConv({ wallpaper: url }); toast('Wallpaper set ✓'); } catch (x) { toast(x.message); } };
    w.querySelectorAll('[data-w]').forEach(b => b.onclick = async () => { w.close(); try { await setConv({ wallpaper: await presetWallpaper(WALLS[+b.dataset.w]) }); } catch (x) { toast(x.message); } });
    const rm = $('#wrm', w); if (rm) rm.onclick = async () => { w.close(); try { await setConv({ wallpaper: '' }); } catch (x) { toast(x.message); } };
  });
  on('lock', () => {
    if (p.pin) return pinPad('Enter PIN to remove lock', async pin => { if (await sha(pin + ':' + c.id) === p.pin) { delete p.pin; savePrefs(); drawChatFrame(); toast('Lock removed'); return true; } return false; });
    pinPad('Choose a 4-digit PIN', async pin => { setTimeout(() => pinPad('Repeat your PIN', async pin2 => { if (pin2 !== pin) { toast('PINs did not match'); return true; } p.pin = await sha(pin + ':' + c.id); unlocked.add(c.id); savePrefs(); drawChatFrame(); toast('Chat locked 🔒 (on this device)'); return true; }), 50); return true; });
  });
  on('block', async () => { if (!(await NXUI.confirm('Block ' + o.display_name + '?'))) return; await api('/block', { body: { user_id: o.id } }); toast('Blocked'); closeChat(); sync(true); });
  on('report', () => reportSheet(o.id));
  on('leave', async () => { if (!(await NXUI.confirm('Leave this group?'))) return; await api(`/group/${c.id}/leave`, { body: {} }); closeChat(); sync(true); });
}

/* ================= Media / Open Media / Discovery (matched to Paradox's design) ================= */
const TAGS = ['All', 'Anime', 'Vlog', 'Food', 'Music', 'Gaming', 'Funny', 'Edits', 'Study', 'Sports'];
const fmtNum = n => n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'K' : String(n || 0);
const fmtDur = s => { s = Math.round(s || 0); const m = Math.floor(s / 60), x = s % 60; return m >= 60 ? `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}:${String(x).padStart(2, '0')}` : `${m}:${String(x).padStart(2, '0')}`; };
function ago(t) { const s = (Date.now() - t) / 1000; if (s < 60) return 'just now'; if (s < 3600) return Math.floor(s / 60) + 'm ago'; if (s < 86400) return Math.floor(s / 3600) + 'h ago'; if (s < 2592000) return Math.floor(s / 86400) + 'd ago'; return new Date(t).toLocaleDateString(); }
const fbDate = t => new Date(t).toLocaleDateString([], { month: 'short', day: 'numeric' }) + ' • ' + new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
S.media = { posts: null, grid: false }; S.om = { tag: 'All', posts: null, shorts: null, q: '', searching: false }; S.myChannel = undefined;
const chOf = p => p.channel || { id: 0, name: p.user.display_name, handle: '', avatar: p.user.avatar };
function chAvatar(ch, size = 36) {
  if (ch.avatar && ch.avatar.startsWith('/api/file/')) return `<span class="av" style="width:${size}px;height:${size}px"><img src="${esc(ch.avatar)}" alt=""></span>`;
  if (/^p:\d$/.test(ch.avatar || '')) return avatar({ avatar: ch.avatar }, size, false);
  return `<span class="av" style="width:${size}px;height:${size}px;background:linear-gradient(135deg,#7B5CFF,#e0407b);font-size:${size * .42}px">${esc([...(ch.name || '?')][0])}</span>`;
}
function openScreen(id) { $('#chat')?.remove(); S.chat = null; document.querySelectorAll('.screen').forEach(s => s.remove()); const scr = document.createElement('div'); scr.className = 'screen'; scr.id = id; app.appendChild(scr); return scr; }
function closeScreen(scr) { scr.querySelectorAll('video').forEach(v => v.pause()); scr.remove(); }

function xhrUpload(path, file, type, onprog) {
  return new Promise((res, rej) => {
    const x = new XMLHttpRequest(); x.open('POST', '/api' + path); x.setRequestHeader('authorization', 'Bearer ' + S.token); x.setRequestHeader('content-type', type);
    x.upload.onprogress = e => e.lengthComputable && onprog && onprog(e.loaded / e.total);
    x.onload = () => { let d = {}; try { d = JSON.parse(x.responseText); } catch {} x.status < 300 ? res(d) : rej(new Error(d.error || 'Upload failed')); };
    x.onerror = () => rej(new Error('Upload failed. Check your internet.')); x.send(file);
  });
}
async function videoInfo(file) {
  const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = URL.createObjectURL(file);
  try {
    await new Promise((res, rej) => { v.onloadeddata = res; v.onerror = () => rej(new Error('x')); setTimeout(() => rej(new Error('timeout')), 8000); });
    const duration = isFinite(v.duration) ? v.duration : 0;
    v.currentTime = Math.min(2, duration / 3 || 0); await new Promise(r => { v.onseeked = r; setTimeout(r, 3000); });
    const vw = v.videoWidth || 640, vh = v.videoHeight || 360; const sc = Math.min(1, 720 / Math.max(vw, vh));
    const c = document.createElement('canvas'); c.width = Math.round(vw * sc); c.height = Math.round(vh * sc); c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .8));
    return { duration, blob, preview: c.toDataURL('image/jpeg', .6), vertical: vh > vw };
  } catch { return { duration: 0, blob: null, preview: '', vertical: false }; }
}

/* ---------- DISCOVERY: people cards (opt-in) ---------- */
async function renderDiscoverTab(m) {
  m.innerHTML = `<div class="tab"><div class="phead"><span class="grow brandtxt">Discovery</span><button class="onlc" id="onlc" aria-label="People online">🟢 …</button>
      <button class="iconbtn" id="dscan" aria-label="Scan QR">${IC.scan}</button><button class="iconbtn" id="dqr" aria-label="My QR">${IC.qr}</button><button class="iconbtn" id="drf" aria-label="Refresh">${IC.refresh}</button></div>
    <div class="scroll" id="disc">${SKEL}</div></div>`;
  $('#dscan').onclick = scanSheet; $('#onlc').onclick = () => renderDiscoverTab(m); $('#dqr').onclick = myQRSheet; $('#drf').onclick = () => renderDiscoverTab(m);
  api('/online').then(o => { const e = $('#onlc'); if (e) e.textContent = '🟢 ' + o.online + ' online'; }).catch(() => {});
  let d; try { d = await api('/discover/people'); } catch (x) { $('#disc').innerHTML = `<div class="empty">${esc(x.message)}</div>`; return; }
  const el = $('#disc'); if (!el) return;
  const on = S.discoverFlag === 1;
  const card = u => {
    const cover = u.avatar && !u.avatar.startsWith('p:') ? `<img class="dc-cover" src="${esc(u.avatar)}" alt="">` : `<div class="dc-cover" style="background:radial-gradient(circle at 50% 40%, ${esc(u.banner || '#7C5CFF')}, #0D0F18 75%)"><span class="dc-face">${avatar({ ...u, status: 'offline' }, 150, false)}</span></div>`;
    const online = u.status === 'online' || u.status === 'idle' || u.status === 'dnd';
    return `<div class="dcard" data-pu="${u.id}">
      <div class="dc-img">${cover}<span class="dc-badge ${online ? 'on' : ''}">● ${online ? 'Online' : 'Offline'}</span><button class="iconbtn sm dc-more" data-pm="${u.id}" aria-label="More">${IC.dots}</button></div>
      <div class="dc-body"><div class="dc-name">${esc(u.display_name)}${u.is_new ? ' <span class="dc-tag">NEW</span>' : ''}</div><div class="dc-user">@${esc(u.username)}</div>
      <div class="dc-chips"><span>● ${online ? 'online' : (u.last_seen ? 'last seen ' + ago(u.last_seen) : 'offline')}</span><span>Nexus member</span></div>
      <p class="dc-bio">${esc(u.bio || 'Hey there! I am using Nexus ✨')}</p>
      ${u.requested ? '<button class="btn full dc-btn" disabled>✓ Request sent</button>' : `<button class="btn full dc-btn" data-padd="${u.id}">${u.wants_you ? '✓ Accept Friend Request' : sz(IC.addUser, 20) + ' Send Friend Request'}</button>`}</div></div>`;
  };
  el.innerHTML = `${on ? '' : `<div class="invite-card" style="align-items:center"><span style="font-size:24px">🧭</span><span style="flex:1"><b>Show me in Discovery</b><br><small style="color:var(--dim)">You are hidden. Turn on so people can find you.</small></span><label class="switch"><input type="checkbox" id="dself" aria-label="Show me in Discovery"><i></i></label></div>`}
    ${d.people.length ? `<div class="dcarousel" id="dcar">${d.people.map(card).join('')}</div><div class="ddots" id="ddots">${d.people.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : '<div class="empty"><div class="big">🧭</div>No one to show yet.<br>When people turn on "Show me in Discovery", they appear here.</div>'}
    <p class="note" style="margin:6px 18px 20px">🛡️ Only people who chose to be visible are shown. They must accept before you can chat.${on ? ' You are visible — change in Settings.' : ''}</p>`;
  const ds = $('#dself'); if (ds) ds.onchange = async e => { try { await api('/me', { body: { discoverable: e.target.checked } }); S.discoverFlag = e.target.checked ? 1 : 0; toast('You are visible in Discovery 🧭'); renderDiscoverTab(m); } catch (x) { toast(x.message); } };
  const car = $('#dcar'); if (car) car.addEventListener('scroll', () => { const i = Math.round(car.scrollLeft / car.clientWidth); document.querySelectorAll('#ddots i').forEach((x, k) => x.classList.toggle('on', k === i)); }, { passive: true });
  el.querySelectorAll('[data-padd]').forEach(b => b.onclick = async () => { b.disabled = true; try { const r = await api('/friends/request', { body: { user_id: +b.dataset.padd } }); toast(r.msg); b.innerHTML = r.msg.includes('now friends') ? '✓ Friends' : '✓ Request sent'; sync(true); } catch (x) { toast(x.message); b.disabled = false; } });
  el.querySelectorAll('.dc-img').forEach(b => b.addEventListener('click', e => { if (e.target.closest('[data-pm]')) return; profileSheet(+b.closest('[data-pu]').dataset.pu); }));
  el.querySelectorAll('[data-pm]').forEach(b => b.onclick = () => {
    const u = d.people.find(x => x.id === +b.dataset.pm);
    const v = sheet(`<h2>${esc(u.display_name)}</h2><div class="mgroup"><button class="mitem danger" data-x="rep">${IC.flag}<span class="grow">Report</span></button><button class="mitem danger" data-x="blk">${IC.block}<span class="grow">Block</span></button></div>`);
    v.querySelector('[data-x=rep]').onclick = () => { v.close(); reportContent({ user_id: u.id }); };
    v.querySelector('[data-x=blk]').onclick = async () => { v.close(); if (!(await NXUI.confirm('Block ' + u.display_name + '?'))) return; try { await api('/block', { body: { user_id: u.id } }); toast('Blocked'); renderDiscoverTab(m); } catch (x) { toast(x.message); } };
  });
}

/* ---------- MEDIA HUB (Feed & Reels + Live Media Chat) ---------- */
function mediaHeadHtml(sub) {
  return `<div class="phead nx-med-head">
    <span class="brandtxt" style="margin-right:6px">Media</span>
    <div class="nx-med-seg" role="tablist" aria-label="Media view">
      <button type="button" data-msub="feed" class="${sub === 'feed' ? 'on' : ''}" role="tab" aria-selected="${sub === 'feed'}">📸 Feed</button>
      <button type="button" data-msub="chat" class="${sub === 'chat' ? 'on' : ''}" role="tab" aria-selected="${sub === 'chat'}">💬 Chat</button>
    </div>
    <span class="grow"></span>
    <button class="iconbtn" id="mctxt" aria-label="Text post" title="Styled text post"><span style="font-weight:900;font-size:16px;font-family:Space Grotesk,sans-serif">Aa</span></button>
    ${sub === 'feed' ? `<button class="iconbtn" id="mgrid" aria-label="Grid view" title="Toggle grid view">${S.media?.grid ? IC.list : IC.grid}</button>` : ''}
  </div>`;
}

function wireMediaHead(m, sub) {
  m.querySelectorAll('[data-msub]').forEach(b => {
    b.onclick = () => {
      const next = b.dataset.msub || 'feed';
      if (S.media.sub === next) return;
      S.media.sub = next;
      localStorage.setItem('nx_media_sub', next);
      renderMediaTab(m);
    };
  });
  const txtBtn = $('#mctxt', m);
  if (txtBtn) txtBtn.onclick = typeof mcTextPost === 'function' ? mcTextPost : newTextPostFallback;
  const gridBtn = $('#mgrid', m);
  if (gridBtn) gridBtn.onclick = () => { S.media.grid = !S.media.grid; drawFeed(); gridBtn.innerHTML = S.media.grid ? IC.list : IC.grid; };
}

async function refreshMediaFeed() {
  if (typeof S === 'undefined' || S.tab !== 'media' || S.media?.sub === 'chat') return;
  const scope = S.media?.scope || 'all';
  const [reelsRes, postsRes] = await Promise.allSettled([
    window.NXSB?.listReels ? window.NXSB.listReels() : Promise.resolve([]),
    api('/feed?kind=mix&scope=' + encodeURIComponent(scope))
  ]);
  if (reelsRes.status === 'fulfilled') S.media.reels = reelsRes.value || [];
  if (postsRes.status === 'fulfilled') S.media.posts = postsRes.value?.posts || [];
  drawFeed(true);
}

async function renderMediaTab(m) {
  if (isSusp()) { m.innerHTML = suspLockHtml('Media'); return; }
  if (!S.media) S.media = {};
  if (!S.media.sub) S.media.sub = localStorage.getItem('nx_media_sub') === 'chat' ? 'chat' : 'feed';
  const sub = S.media.sub;

  if (sub === 'chat' && typeof window.mcwMount === 'function') {
    window.mcwMount(m, mediaHeadHtml('chat'));
    wireMediaHead(m, 'chat');
    return;
  }

  const scope = S.media.scope || 'all';
  let compVis = localStorage.getItem('mcw_vis') === 'public' ? 'public' : 'friends';
  m.innerHTML = `<div class="tab nx-med-tab" style="position:relative">
    ${mediaHeadHtml('feed')}
    <div class="chips" style="padding:4px 12px 6px">
      <button type="button" data-mscope="all" class="${scope === 'all' ? 'on' : ''}">All</button>
      <button type="button" data-mscope="public" class="${scope === 'public' ? 'on' : ''}">🌍 Public</button>
      <button type="button" data-mscope="friends" class="${scope === 'friends' ? 'on' : ''}">👥 Friends</button>
    </div>
    <div class="scroll" id="feed">
      <section class="reel-addbar" id="reelAddBar">
        <button type="button" class="reel-add-toggle" id="reelToggle" aria-expanded="false">
          <span class="reel-plus">+</span>
          <span class="grow">Share Reel, Link or Text Post</span>
          <span class="reel-chev" id="reelChev">▸</span>
        </button>
        <form class="reel-form collapsed" id="reelForm" novalidate>
          <input class="in" id="reelUrl" type="url" inputmode="url" placeholder="Reel, YouTube, video or image URL (optional for text)…" autocomplete="off">
          <textarea class="in" id="reelCap" rows="2" maxlength="1000" placeholder="Write a message, caption or #tag…"></textarea>
          <div class="reel-form-row">
            <button type="button" class="btn sm sec" id="reelVis" title="Who can see this">${compVis === 'public' ? '🌍 Public' : '👥 Friends'}</button>
            <button type="button" class="btn sm sec" id="reelPhotoBtn">📸 Photos</button>
            <span class="grow"></span>
            <button class="btn reel-post-btn" id="reelSubmit" type="submit">Post</button>
          </div>
          <div class="err" id="reelErr" role="alert"></div>
        </form>
      </section>
      <div id="reelsFeed"></div>
      <div id="postsFeed">${S.media.posts ? '' : SKEL}</div>
    </div>
    <button class="fab" id="newpost" aria-label="Upload photos">${IC.plus}</button>
  </div>`;

  wireMediaHead(m, 'feed');
  $('#newpost').onclick = typeof mcNewPost === 'function' ? mcNewPost : newPostSheet;
  const rPhoto = $('#reelPhotoBtn');
  if (rPhoto) rPhoto.onclick = typeof mcNewPost === 'function' ? mcNewPost : newPostSheet;

  m.querySelectorAll('[data-mscope]').forEach(b => {
    b.onclick = () => {
      const next = b.dataset.mscope || 'all';
      if (S.media.scope === next) return;
      S.media.scope = next;
      S.media.posts = null;
      renderMediaTab(m);
    };
  });

  const tog = $('#reelToggle'), frm = $('#reelForm'), chev = $('#reelChev'), rVis = $('#reelVis');
  if (tog && frm) {
    tog.onclick = () => {
      const hidden = frm.classList.toggle('collapsed');
      tog.setAttribute('aria-expanded', String(!hidden));
      if (chev) chev.textContent = hidden ? '▸' : '▾';
      if (!hidden) ($('#reelCap') || $('#reelUrl'))?.focus();
    };
  }
  if (rVis) {
    rVis.onclick = () => {
      compVis = compVis === 'public' ? 'friends' : 'public';
      localStorage.setItem('mcw_vis', compVis);
      rVis.textContent = compVis === 'public' ? '🌍 Public' : '👥 Friends';
    };
  }
  if (frm) {
    frm.onsubmit = async e => {
      e.preventDefault();
      const errEl = $('#reelErr'), urlIn = $('#reelUrl'), capIn = $('#reelCap'), btn = $('#reelSubmit');
      if (errEl) errEl.textContent = '';
      const rawUrl = (urlIn?.value || '').trim();
      const cap = (capIn?.value || '').trim();
      if (!rawUrl && !cap) {
        if (errEl) errEl.textContent = 'Write a message or paste a Reel / media URL first';
        capIn?.focus();
        return;
      }
      if (btn) { btn.disabled = true; btn.textContent = 'Posting…'; }
      try {
        const parsedIg = rawUrl && window.NXSB?.parseReelUrl ? window.NXSB.parseReelUrl(rawUrl) : null;
        if (parsedIg) {
          try {
            const created = await window.NXSB.createReel(rawUrl, cap);
            if (!Array.isArray(S.media.reels)) S.media.reels = [];
            S.media.reels.unshift(created);
          } catch {
            await api('/post', { body: { kind: 'reel', media: parsedIg.originalUrl, caption: cap, visibility: compVis } });
          }
          toast('Reel shared! 🎬');
        } else if (rawUrl) {
          const isVid = !!(window.nxParseVideoUrl && nxParseVideoUrl(rawUrl)?.isYouTube) || /\.(mp4|webm|mov)(\?|$)/i.test(rawUrl);
          await api('/post', { body: { kind: isVid ? 'reel' : 'photo', media: rawUrl, caption: cap, visibility: compVis } });
          toast(isVid ? 'Video posted! 🎬' : 'Media posted! 📸');
        } else {
          await api('/post', { body: { kind: 'text', caption: cap, bg: 'p', visibility: compVis } });
          toast('Posted! ✍️');
        }
        if (urlIn) urlIn.value = '';
        if (capIn) capIn.value = '';
        await refreshMediaFeed();
      } catch (x) {
        if (errEl) errEl.textContent = x.message || 'Could not post';
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = 'Post'; }
      }
    };
  }

  if (S.media.reels || S.media.posts) drawFeed();
  await refreshMediaFeed();
}

function newTextPostFallback() {
  if (typeof mcTextPost === 'function') return mcTextPost();
  let vis = 'friends';
  const v = sheet(`<h2>Text post</h2>
    <textarea class="in" id="mctx" maxlength="1000" placeholder="Write a message…"></textarea>
    <label class="f">Who can see it?</label><div class="seg"><button data-v="friends" class="on">👥 Friends only</button><button data-v="public">🌍 Everyone</button></div>
    <div class="err" id="mcterr"></div><button class="btn full" id="mctgo">Post</button>`);
  v.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { vis = b.dataset.v; v.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', x === b)); });
  $('#mctgo', v).onclick = async () => {
    const t = $('#mctx', v).value.trim(); if (!t) return ($('#mcterr', v).textContent = 'Write something first');
    const btn = $('#mctgo', v); btn.disabled = true;
    try { await api('/post', { body: { kind: 'text', caption: t, bg: 'p', visibility: vis } }); v.close(); toast('Posted! ✍️'); S.media.posts = null; if (S.tab === 'media') renderTab(); }
    catch (x) { $('#mcterr', v).textContent = x.message; btn.disabled = false; }
  };
}

function mediaReelRowCard(r) {
  const mineOrOwner = Boolean(S.me && (S.me.role === 'owner' || (r.user_uuid && S.me._uuid && r.user_uuid === S.me._uuid) || (r.user?.id && r.user.id === S.me.id)));
  const u = r.user || { id: 0, display_name: 'PARADOX', username: 'paradox', avatar: 'p:1' };
  const extUrl = r.original_url || ('https://www.instagram.com/reel/' + encodeURIComponent(r.reel_code) + '/');
  const embedUrl = r.embed_url || ('https://www.instagram.com/reel/' + encodeURIComponent(r.reel_code) + '/embed/captioned/');
  return `<article class="reel-card" data-rid="${esc(String(r.id))}">
    <header class="reel-head">
      <div class="reel-author" data-ruser="${u.id || 0}">
        ${avatar({ ...u, status: 'offline' }, 40, false)}
        <div class="reel-meta">
          <b>${esc(profLabel(u))}${rb(u)}</b>
          <small>@${esc(u.username || 'paradox')} · ${fbDate(r.created_at)}</small>
        </div>
      </div>
      ${mineOrOwner ? `<button type="button" class="iconbtn sm reel-del" data-rdel="${esc(String(r.id))}" aria-label="Delete reel" title="Delete reel">${IC.trash}</button>` : ''}
    </header>
    ${r.caption ? `<div class="reel-cap">${linkify(r.caption)}</div>` : ''}
    <div class="reel-frame">
      <iframe src="${esc(embedUrl)}" title="Instagram Reel ${esc(r.reel_code)}" loading="lazy" allowtransparency="true" allowfullscreen frameborder="0" scrolling="no" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>
    </div>
    <footer class="reel-foot">
      <button type="button" class="reel-open-btn" data-rcopy="${esc(extUrl)}">🔗 Copy Link</button>
      <a class="reel-open-btn" href="${esc(extUrl)}" target="_blank" rel="noopener noreferrer">Open on Instagram ↗</a>
    </footer>
  </article>`;
}

function postCard(p) {
  const isText = p.kind === 'text' || (!p.media && !!p.caption);
  const bg = ['p', 'o', 'b', 'g', 'd'].includes(p.tag) ? p.tag : 'p';
  const hasStyledBg = isText && ['p', 'o', 'b', 'g', 'd'].includes(p.tag);
  const tagBadge = (!isText && p.tag) ? `<span class="mc-tagp" style="display:inline-block;margin:0 14px 6px;padding:3px 10px;border-radius:999px;background:rgba(139,92,246,.2);border:1px solid rgba(167,139,250,.35);color:#ddd6fe;font-size:12px;font-weight:700">#${esc(p.tag)}</span>` : '';
  const igReel = !isText && p.media && window.NXSB?.parseReelUrl ? window.NXSB.parseReelUrl(p.media) : null;
  const ytVid = !isText && !igReel && p.media && typeof nxParseVideoUrl === 'function' ? nxParseVideoUrl(p.media) : null;
  let bodyHtml = '';
  if (isText) {
    bodyHtml = hasStyledBg
      ? `<div class="post-img" data-dbl="${p.id}" style="background:none"><div class="mc-text mc-bg-${bg} ${String(p.caption || '').length > 140 ? 'small' : ''}">${linkify(p.caption || '')}</div><span class="bigheart">❤️</span></div>`
      : `<div class="fb-cap" data-dbl="${p.id}" style="font-size:16px;padding-bottom:10px">${linkify(p.caption || '')}</div>`;
  } else {
    let mediaEl = '';
    if (igReel) {
      mediaEl = `<div class="reel-frame" style="margin-bottom:8px"><iframe src="${esc(igReel.embedUrl)}" title="Reel ${esc(igReel.code)}" loading="lazy" allowtransparency="true" allowfullscreen frameborder="0" scrolling="no" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe></div>
        <div class="reel-foot" style="padding-top:2px"><span class="reel-hint">Instagram Reel</span><a class="reel-open-btn" href="${esc(igReel.originalUrl)}" target="_blank" rel="noopener noreferrer">Open on Instagram ↗</a></div>`;
    } else if (ytVid && ytVid.isYouTube) {
      mediaEl = `<div class="post-img"><iframe src="${esc(ytVid.embedUrl)}" title="Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="border:0;width:100%;aspect-ratio:16/9;display:block"></iframe></div>`;
    } else if (p.kind === 'reel' && p.media) {
      mediaEl = `<div class="post-img" data-dbl="${p.id}"><video src="${esc(p.media)}" ${p.thumb ? `poster="${esc(p.thumb)}"` : ''} controls playsinline preload="metadata" style="width:100%;max-height:70vh;background:#000"></video><span class="bigheart">❤️</span></div>`;
    } else if (p.media) {
      mediaEl = `<div class="post-img" data-dbl="${p.id}"><img src="${esc(p.media)}" alt="${esc(p.caption || 'photo post')}" loading="lazy"><span class="bigheart">❤️</span></div>`;
    }
    bodyHtml = `${tagBadge}${p.caption ? `<div class="fb-cap">${linkify(p.caption)}</div>` : ''}${mediaEl}`;
  }
  return `<article class="fbpost" data-pid="${p.id}">
    <div class="post-head">${avatar({ ...p.user, status: 'offline' }, 42, false)}<span class="t"><b>${esc(profLabel(p.user))}${rb(p.user)}</b><small>${fbDate(p.created_at)} ${p.visibility === 'public' ? '· 🌍 Public' : '· 👥 Friends'}</small></span><button class="iconbtn sm" data-pmenu="${p.id}" aria-label="Post menu">${IC.dots}</button></div>
    ${bodyHtml}
    <div class="fb-actions"><button data-like="${p.id}" class="${p.liked ? 'liked' : ''}" aria-label="Like">${p.liked ? IC.heartF : IC.heart}<span>${fmtNum(p.likes)}</span></button><button data-cm="${p.id}" aria-label="Comments">${IC.comment}<span>${fmtNum(p.comments)}</span></button><button data-shr="${p.id}" aria-label="Share">${IC.share}<span>Share</span></button>${!isText && p.media && !igReel && !(ytVid && ytVid.isYouTube) ? `<button data-dl="${esc(p.media)}" aria-label="Save media">${DLI}<span>Save</span></button>` : ''}</div></article>`;
}

function drawFeed(forceReels) {
  const rf = $('#reelsFeed'), pf = $('#postsFeed');
  if (!rf && !pf) return;
  const reels = Array.isArray(S.media?.reels) ? S.media.reels : [];
  const posts = Array.isArray(S.media?.posts) ? S.media.posts : null;

  if (rf) {
    const sig = reels.map(r => String(r.id)).join(',');
    if (forceReels || rf.dataset.sig !== sig) {
      rf.dataset.sig = sig;
      rf.innerHTML = reels.length ? reels.map(mediaReelRowCard).join('') : '';
      rf.querySelectorAll('[data-rdel]').forEach(b => {
        b.onclick = async () => {
          if (!(await NXUI.confirm('Delete this Reel?'))) return;
          b.disabled = true;
          try {
            await window.NXSB.deleteReel(b.dataset.rdel);
            S.media.reels = (S.media.reels || []).filter(x => String(x.id) !== String(b.dataset.rdel));
            toast('Reel deleted');
            drawFeed(true);
          } catch (x) {
            toast(x.message || 'Could not delete Reel');
            b.disabled = false;
          }
        };
      });
      rf.querySelectorAll('[data-rcopy]').forEach(b => { b.onclick = () => copy(b.dataset.rcopy); });
      rf.querySelectorAll('[data-ruser]').forEach(el => { el.onclick = () => { const uid = +el.dataset.ruser; if (uid) profileSheet(uid); }; });
    }
  }

  if (pf && posts !== null) {
    if (!posts.length && !reels.length) {
      pf.innerHTML = `<div class="empty"><div class="big">📸</div>No posts yet.<br>Tap <b>+</b> to upload photos, share a Reel/text post, or open <b>💬 Chat</b>!</div><div style="height:96px"></div>`;
      return;
    }
    if (!posts.length) {
      pf.innerHTML = '<div style="height:96px"></div>';
      return;
    }
    if (S.media.grid) {
      pf.innerHTML = `<div class="pgrid" id="feed">${posts.map(p => `<button data-ph="${p.id}" aria-label="Open post">${p.media && !p.kind?.includes('reel') ? `<img src="${esc(p.media)}" alt="" loading="lazy">` : (p.thumb ? `<img src="${esc(p.thumb)}" alt="" loading="lazy">` : `<div class="mc-tt mc-bg-${['p', 'o', 'b', 'g', 'd'].includes(p.tag) ? p.tag : 'p'}">${esc(String(p.caption || '🎬').slice(0, 80))}</div>`)}<span class="pglike">❤️ ${fmtNum(p.likes)}</span></button>`).join('')}</div><div style="height:96px"></div>`;
      pf.querySelectorAll('[data-ph]').forEach(b => b.onclick = () => openPostSheet(posts.find(p => p.id === +b.dataset.ph)));
      return;
    }
    pf.innerHTML = posts.map(postCard).join('') + '<div style="height:96px"></div>';
    bindPostActions(pf, posts, () => drawFeed());
  }
}

function bindPostActions(root, list, redraw) {
  const find = id => list.find(p => p.id === id);
  const like = async (id, forceOn) => {
    const p = find(id); if (!p || (forceOn && p.liked)) return;
    p.liked = !p.liked; p.likes += p.liked ? 1 : -1; redraw();
    try { const d = await api(`/post/${id}/like`, { body: {} }); p.liked = d.liked; p.likes = d.likes; } catch (x) { toast(x.message); }
  };
  root.querySelectorAll('[data-like]').forEach(b => b.onclick = () => like(+b.dataset.like));
  root.querySelectorAll('[data-dbl]').forEach(b => { let last = 0; b.onclick = () => { const n = Date.now(); if (n - last < 350) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); like(+b.dataset.dbl, true); } last = n; }; });
  root.querySelectorAll('[data-cm]').forEach(b => b.onclick = () => commentsSheet(find(+b.dataset.cm), redraw));
  root.querySelectorAll('[data-shr]').forEach(b => b.onclick = () => shareSheet(find(+b.dataset.shr)));
  root.querySelectorAll('[data-pmenu]').forEach(b => b.onclick = () => postMenu(find(+b.dataset.pmenu), () => { const i = list.findIndex(p => p.id === +b.dataset.pmenu); if (i >= 0) list.splice(i, 1); redraw(); }));
}
function postMenu(p, onDelete) {
  const mine = S.me && p.user && p.user.id === S.me.id;
  const owner = S.me && S.me.role === 'owner';
  const canDel = mine || owner;
  const v = sheet(`<div class="mgroup">${canDel ? `<button class="mitem danger" data-x="del">${IC.trash}<span class="grow">Delete</span></button>` : ''}
    ${!mine ? `<button class="mitem danger" data-x="rep">${IC.flag}<span class="grow">Report</span></button><button class="mitem danger" data-x="blk">${IC.block}<span class="grow">Block ${esc(profLabel(p.user))}</span></button>` : ''}
    ${!mine && isStaffMe() ? `<button class="mitem danger" data-x="modrm"><span style="font-size:18px">🛡️</span><span class="grow">Remove (Elder)</span></button><button class="mitem" data-x="modu"><span style="font-size:18px">🛡️</span><span class="grow">Moderate ${esc(profLabel(p.user))}</span></button>` : ''}</div>`);
  const on = (x, f) => { const b = v.querySelector(`[data-x=${x}]`); if (b) b.onclick = async () => { v.close(); try { await f(); } catch (e) { toast(e.message); } }; };
  on('del', async () => { if (!(await NXUI.confirm('Delete this post?'))) return; await api(`/post/${p.id}/delete`, { body: {} }); onDelete(); toast('Deleted'); });
  on('rep', () => reportContent({ post_id: p.id, user_id: p.user.id }));
  on('modrm', () => modRemove('post', p.id, onDelete));
  on('modu', () => modUserSheet(p.user.id));
  on('blk', async () => { if (!(await NXUI.confirm('Block ' + profLabel(p.user) + '? You won\u2019t see their posts.'))) return; await api('/block', { body: { user_id: p.user.id } }); onDelete(); toast('Blocked'); });
}
function reportContent(extra) {
  const reasons = ['Spam', 'Bullying or harassment', 'Blackmail or threats', 'Inappropriate content', 'Violence or scary', 'Something else'];
  const v = sheet(`<h2>Report</h2><p class="sub">Why are you reporting this? It stays private.</p><div class="mgroup">${reasons.map(r => `<button class="mitem" data-r="${esc(r)}"><span class="grow">${esc(r)}</span><span class="chev">›</span></button>`).join('')}</div><p class="note">If something makes you feel unsafe, block them and tell a trusted adult.</p>`);
  v.querySelectorAll('[data-r]').forEach(b => b.onclick = async () => { v.close(); try { await api('/report', { body: { ...extra, reason: b.dataset.r } }); toast('Thanks. Report sent to the Elders 🛡️'); } catch (x) { toast(x.message); } });
}
async function commentsSheet(p, onChange) {
  const v = sheet(`<h2>Comments</h2><div id="cms" style="min-height:120px">${SKEL}</div>
    <form id="cmf" class="composer" style="padding:8px 0 0;background:none"><div class="box"><textarea id="cmt" rows="1" maxlength="500" placeholder="Add a comment…" aria-label="Comment"></textarea></div><button class="cbtn send" aria-label="Post comment">${IC.send}</button></form>`);
  let data;
  const draw = () => {
    const c = $('#cms', v); if (!c) return;
    c.innerHTML = data.comments.length ? data.comments.map(cm => `<div class="cmt">${avatar({ ...cm.user, status: 'offline' }, 32, false)}<div style="flex:1;min-width:0"><b>${esc(cm.user.display_name)}</b> <small style="color:var(--dim)">${ago(cm.created_at)}</small><div class="txt">${linkify(cm.body)}</div></div>
      ${cm.user.id === S.me.id || p.user.id === S.me.id ? `<button class="iconbtn sm" data-cdel="${cm.id}" aria-label="Delete comment">${sz(IC.trash, 16)}</button>` : `<button class="iconbtn sm" data-crep="${cm.id}" data-cu="${cm.user.id}" aria-label="Report comment">${sz(IC.flag, 16)}</button>`}</div>`).join('') : '<div class="empty">No comments yet. Be the first!</div>';
    c.querySelectorAll('[data-cdel]').forEach(b => b.onclick = async () => { await api(`/comment/${b.dataset.cdel}/delete`, { body: {} }); data.comments = data.comments.filter(x => x.id !== +b.dataset.cdel); p.comments = Math.max(0, p.comments - 1); draw(); onChange && onChange(); });
    c.querySelectorAll('[data-crep]').forEach(b => b.onclick = () => reportContent({ comment_id: +b.dataset.crep, user_id: +b.dataset.cu, post_id: p.id }));
  };
  try { data = await api('/post/' + p.id); draw(); } catch (x) { $('#cms', v).innerHTML = `<div class="empty">${esc(x.message)}</div>`; return; }
  $('#cmf', v).onsubmit = async e => {
    e.preventDefault(); const t = $('#cmt', v); const body = t.value.trim(); if (!body) return; t.value = '';
    try { const d = await api(`/post/${p.id}/comment`, { body: { body } }); data.comments.push(d.comment); p.comments++; draw(); onChange && onChange(); } catch (x) { toast(x.message); t.value = body; }
  };
}
async function newPostSheet() {
  if (typeof mcNewPost === 'function') return mcNewPost();
  const f = await readImageFile(); if (!f) return;
  const url = URL.createObjectURL(f); let vis = 'friends';
  const v = sheet(`<h2>New photo post</h2><input class="in" id="ptag" maxlength="32" placeholder="Tag (optional, e.g. #art, #vibe)" style="margin-bottom:8px">
    <textarea class="in" id="pcap" maxlength="1000" placeholder="Write a description… (optional)"></textarea>
    <img src="${url}" alt="preview" style="width:100%;max-height:320px;object-fit:contain;border-radius:12px;background:#000;margin-top:10px">
    <label class="f">Who can see it?</label><div class="seg"><button data-v="friends" class="on">👥 Friends only</button><button data-v="public">🌍 Everyone</button></div>
    <div class="err" id="perr"></div><button class="btn full" id="pshare">Post</button>`);
  v.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { vis = b.dataset.v; v.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', x === b)); });
  $('#pshare', v).onclick = async () => {
    const btn = $('#pshare', v); btn.disabled = true; btn.textContent = 'Uploading…';
    try { const media = await uploadImage(f, 1440); await api('/post', { body: { kind: 'photo', media, tag: $('#ptag', v).value, caption: $('#pcap', v).value, visibility: vis } }); v.close(); toast('Posted! 📸'); S.media.posts = null; if (S.tab === 'media' || S.tab === 'profile') renderTab(); }
    catch (x) { $('#perr', v).textContent = x.message; btn.disabled = false; btn.textContent = 'Post'; }
  };
}
function openPostSheet(p) {
  const v = sheet(`<div id="one">${postCard(p)}</div>`);
  const redraw = () => { const o = $('#one', v); if (!o) return; o.innerHTML = postCard(p); bindPostActions(o, [p], redraw); };
  bindPostActions($('#one', v), [p], redraw);
}

/* ---------- OPEN MEDIA (YouTube-style) ---------- */
async function getMyChannel(force) { if (S.myChannel === undefined || force) { try { S.myChannel = (await api('/channel/me')).channel; } catch { S.myChannel = null; } } return S.myChannel; }
async function renderOpenMediaTab(m) {
  if (isSusp()) { m.innerHTML = suspLockHtml('Open Media'); return; }
  const ch = await getMyChannel();
  if (S.tab !== 'openmedia') return;
  m.innerHTML = `<div class="tab"><div class="omhead">${S.om.searching ? `<label class="search" style="flex:1;margin:0">${IC.search}<input id="omq" placeholder="Search videos, tags, creators" value="${esc(S.om.q)}" aria-label="Search videos"></label><button class="iconbtn" id="omx" aria-label="Close search">✕</button>` :
      `<span class="omlogo">${sz(IC.play, 24)}</span><span class="grow"><b class="omt">Open Media <span class="live">LIVE</span></b><small>Video Hub</small></span><button class="iconbtn" id="oms" aria-label="Search">${IC.search}</button><button class="omme" id="omme" aria-label="Creator Studio">${ch ? chAvatar(ch, 34) : avatar(S.me, 34, false)}</button>`}</div>
    <div class="chips">${TAGS.map(t => `<button data-tag="${t}" class="${S.om.tag === t ? 'on' : ''}">#${t}</button>`).join('')}</div>
    <div class="scroll" id="vgrid">${S.om.posts ? '' : SKEL}</div></div>`;
  const s1 = $('#oms'); if (s1) s1.onclick = () => { S.om.searching = true; renderOpenMediaTab(m).then(() => $('#omq')?.focus()); };
  const x1 = $('#omx'); if (x1) x1.onclick = () => { S.om.searching = false; S.om.q = ''; S.om.posts = null; renderOpenMediaTab(m); };
  const q1 = $('#omq'); if (q1) { let t; q1.oninput = () => { clearTimeout(t); t = setTimeout(async () => { S.om.q = q1.value.trim(); await loadVideos(); drawVideos(); }, 350); }; }
  const me1 = $('#omme'); if (me1) me1.onclick = creatorStudio;
  m.querySelectorAll('[data-tag]').forEach(b => b.onclick = () => { S.om.tag = b.dataset.tag; S.om.posts = null; renderOpenMediaTab(m); });
  if (S.om.posts) drawVideos();
  try { await loadVideos(); } catch (x) { const g = $('#vgrid'); if (g) g.innerHTML = `<div class="empty">${esc(x.message)}</div>`; return; }
  drawVideos();
}
async function loadVideos() {
  const qs = `tag=${encodeURIComponent(S.om.tag)}${S.om.q ? '&q=' + encodeURIComponent(S.om.q) : ''}`;
  const [v, s] = await Promise.all([api('/videos?' + qs), api('/videos?kind=short&' + qs)]);
  S.om.posts = v.posts; S.om.shorts = s.posts;
}
function videoCard(p) {
  const ch = chOf(p);
  return `<div class="omcard"><button class="vthumb" data-vid="${p.id}" aria-label="Play ${esc(p.title)}">${p.thumb ? `<img src="${esc(p.thumb)}" alt="" loading="lazy">` : ''}${p.tag ? `<span class="vtag">#${esc(p.tag)}</span>` : ''}<span class="vplay">${sz(IC.playTri, 26)}</span>${p.duration ? `<span class="vdur">${fmtDur(p.duration)}</span>` : ''}</button>
    <div class="vinfo"><button class="chbtn" data-ch="${ch.id}" data-pvo="${p.user_id || p.user?.id || ''}" aria-label="Channel">${chAvatar(ch, 36)}</button><button class="vtext" data-vid="${p.id}"><span class="vtitle">${esc(p.title)}</span><span class="vsub">${esc(ch.name)} • ${fmtNum(p.views)} views • ${ago(p.created_at)}</span></button><button class="vcm" data-vcm="${p.id}" aria-label="Comments">${sz(IC.comment, 20)}<small>${p.comments || ''}</small></button></div></div>`;
}
function shortThumb(p, i) { return `<button class="shthumb" data-short="${i}" aria-label="Play short ${esc(p.title)}">${p.thumb ? `<img src="${esc(p.thumb)}" alt="" loading="lazy">` : ''}<span class="shtitle">${esc(p.title)}</span><span class="shviews">${fmtNum(p.views)} views</span></button>`; }
function drawVideos() {
  const g = $('#vgrid'); if (!g || !S.om.posts) return;
  const sh = S.om.shorts || [];
  g.innerHTML = `${sh.length ? `<div class="sect">${sz(IC.bolt, 18, 'color:#f23f43;margin-right:6px')}Shorts</div><div class="hscroll">${sh.map(shortThumb).join('')}</div>` : ''}
    ${S.om.posts.length ? S.om.posts.map(videoCard).join('') : (sh.length ? '' : `<div class="empty"><div class="big">🎬</div>${S.om.q ? 'No results.' : 'No videos yet.'}<br>Upload one from Creator Studio (tap your avatar).</div>`)}<div style="height:16px"></div>`;
  g.querySelectorAll('[data-vid]').forEach(b => b.onclick = () => openVideo(S.om.posts.find(p => p.id === +b.dataset.vid)));
  g.querySelectorAll('[data-vcm]').forEach(b => b.onclick = () => { const p = S.om.posts.find(x => x.id === +b.dataset.vcm); commentsSheet(p, drawVideos); });
  g.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => +b.dataset.ch && openChannel(+b.dataset.ch));
  g.querySelectorAll('[data-short]').forEach(b => b.onclick = () => openShorts(sh, +b.dataset.short));
}
async function subscribeBtn(ch, btn) {
  try { const d = await api(`/channel/${ch.id}/subscribe`, { body: {} }); ch.subscribed = d.subscribed; ch.subs = d.subs; return d; } catch (x) { toast(x.message); }
}
function omMediaEl(p, cls, extra = '') {
  const parsed = typeof nxParseVideoUrl === 'function' ? nxParseVideoUrl(p.media) : null;
  if (parsed && parsed.isYouTube) {
    return `<iframe class="${cls}" src="${esc(parsed.embedUrl)}" title="${esc(p.title || 'Video')}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="border:0;width:100%;${cls === 'shvid' ? 'height:100%' : 'aspect-ratio:16/9;display:block'}"></iframe>`;
  }
  return `<video class="${cls}" src="${esc(p.media)}" ${p.thumb ? `poster="${esc(p.thumb)}"` : ''} ${extra}></video>`;
}
async function openVideo(p) {
  if (!p) return;
  const scr = openScreen('video'); const ch = chOf(p); let chInfo = null;
  if (ch.id) { try { chInfo = (await api('/channel/' + ch.id)).channel; } catch {} }
  const draw = () => {
    const cur = scr.querySelector('.player');
    if (cur) { scr.querySelector('.vmeta').innerHTML = metaHtml(); bind(); return; }
    scr.innerHTML = `<div class="shead"><button class="back" id="vback" aria-label="Back">${IC.back}</button><span class="ttl"><b>${esc(p.title)}</b><small>Open Media</small></span><button class="iconbtn" data-dl="${esc(p.media)}" aria-label="Download">${DLI}</button><button class="iconbtn" id="vmenu" aria-label="Video menu">${IC.dots}</button></div>
      <div class="scroll">${omMediaEl(p, 'player', 'controls playsinline preload="metadata"')}<div class="vmeta">${metaHtml()}</div></div>`;
    $('#vback', scr).onclick = () => { closeScreen(scr); renderTab(); };
    $('#vmenu', scr).onclick = () => postMenu(p, () => { closeScreen(scr); S.om.posts = null; renderTab(); });
    bind();
  };
  const metaHtml = () => `<div style="padding:12px 14px"><h2 style="margin:0 0 4px;font-size:18px">${esc(p.title)}</h2><div style="color:var(--dim);font-size:13px">${fmtNum(p.views)} views · ${ago(p.created_at)}${p.tag ? ` · <span style="color:#c9c2ff">#${esc(p.tag)}</span>` : ''}</div>
      <div class="chrow"><button class="chbtn" id="vch" data-pvo="${p.user_id || p.user?.id || ''}" style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;text-align:left">${chAvatar(ch, 40)}<span style="min-width:0"><b style="display:block">${esc(ch.name)}</b><small style="color:var(--dim)">${chInfo ? fmtNum(chInfo.subs) + ' followers' : ''}</small></span></button>
      ${chInfo && !chInfo.mine ? `<button class="btn sm ${chInfo.subscribed ? 'sec' : 'subbtn'}" id="vsub">${chInfo.subscribed ? 'Following ✓' : 'Follow'}</button>` : ''}</div>
      <div style="display:flex;gap:8px;margin:12px 0"><button class="pillbtn ${p.liked ? 'on' : ''}" id="vlike">${p.liked ? sz(IC.heartF, 18) : sz(IC.heart, 18)} ${fmtNum(p.likes)}</button><button class="pillbtn" id="vcm">${sz(IC.comment, 18)} ${fmtNum(p.comments)}</button><button class="pillbtn" id="vshr">${sz(IC.share, 17)} Send</button><button class="pillbtn" id="vrep">${sz(IC.flag, 16)} Report</button></div>
      ${p.caption ? `<div class="pcard" style="white-space:pre-wrap">${linkify(p.caption)}</div>` : ''}</div>`;
  const bind = () => {
    $('#vlike', scr).onclick = async () => { p.liked = !p.liked; p.likes += p.liked ? 1 : -1; draw(); try { const d = await api(`/post/${p.id}/like`, { body: {} }); p.liked = d.liked; p.likes = d.likes; } catch (x) { toast(x.message); } };
    $('#vcm', scr).onclick = () => commentsSheet(p, draw);
    $('#vshr', scr).onclick = () => shareSheet(p);
    $('#vrep', scr).onclick = () => p.user.id === S.me.id ? toast('This is your video') : reportContent({ post_id: p.id, user_id: p.user.id });
    const vc = $('#vch', scr); if (vc) vc.onclick = () => ch.id && openChannel(ch.id);
    const vs = $('#vsub', scr); if (vs) vs.onclick = async () => { await subscribeBtn(chInfo); draw(); };
  };
  draw();
  api(`/post/${p.id}/view`, { body: {} }).then(() => { p.views++; }).catch(() => {});
}
function openShorts(list, start) {
  const scr = openScreen('shorts'); scr.classList.add('shorts');
  scr.innerHTML = `<button class="back sh-back" aria-label="Back">${IC.back}</button><div class="shlist">${list.map((p, i) => { const ch = chOf(p); return `<section class="shitem" data-i="${i}">
      ${omMediaEl(p, 'shvid', `playsinline loop preload="${Math.abs(i - start) <= 1 ? 'metadata' : 'none'}"`)}
      <span class="shmute hidden">🔇 tap for sound</span>
      <div class="shside"><button data-sl="${i}" aria-label="Like">${p.liked ? IC.heartF : IC.heart}<small>${fmtNum(p.likes)}</small></button><button data-sc="${i}" aria-label="Comments">${IC.comment}<small>${fmtNum(p.comments)}</small></button><button data-sshr="${i}" aria-label="Send to friend">${IC.share}<small>Send</small></button><button data-dl="${esc(p.media)}" aria-label="Download">${DLI}<small>Save</small></button><button data-sr="${i}" aria-label="Report">${IC.flag}<small>Report</small></button></div>
      <div class="shinfo"><button class="chbtn" data-ch="${ch.id}" data-pvo="${p.user_id || p.user?.id || ''}" style="display:flex;align-items:center;gap:8px">${chAvatar(ch, 34)}<b>@${esc(ch.handle || ch.name)}</b></button><p>${esc(p.title)}</p></div></section>`; }).join('')}</div>`;
  scr.querySelector('.sh-back').onclick = () => { closeScreen(scr); renderTab(); };
  const listEl = scr.querySelector('.shlist');
  const viewed = new Set();
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target.querySelector('video');
    if (e.isIntersecting && e.intersectionRatio > .6) {
      if (v) v.play().catch(() => { v.muted = true; e.target.querySelector('.shmute').classList.remove('hidden'); v.play().catch(() => {}); });
      const i = +e.target.dataset.i; if (!viewed.has(i)) { viewed.add(i); api(`/post/${list[i].id}/view`, { body: {} }).catch(() => {}); }
    } else if (v) v.pause();
  }), { threshold: [0, .6, 1] });
  scr.querySelectorAll('.shitem').forEach(s => { io.observe(s); const v = s.querySelector('video'); if (v) v.onclick = () => { if (v.muted) { v.muted = false; s.querySelector('.shmute').classList.add('hidden'); } else if (v.paused) v.play(); else v.pause(); }; });
  scr.querySelectorAll('[data-sl]').forEach(b => b.onclick = async () => { const p = list[+b.dataset.sl]; try { const d = await api(`/post/${p.id}/like`, { body: {} }); p.liked = d.liked; p.likes = d.likes; b.innerHTML = `${p.liked ? IC.heartF : IC.heart}<small>${fmtNum(p.likes)}</small>`; } catch (x) { toast(x.message); } });
  scr.querySelectorAll('[data-sc]').forEach(b => b.onclick = () => commentsSheet(list[+b.dataset.sc]));
  scr.querySelectorAll('[data-sshr]').forEach(b => b.onclick = () => shareSheet(list[+b.dataset.sshr]));
  scr.querySelectorAll('[data-sr]').forEach(b => b.onclick = () => { const p = list[+b.dataset.sr]; p.user.id === S.me.id ? toast('This is your short') : reportContent({ post_id: p.id, user_id: p.user.id }); });
  scr.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => +b.dataset.ch && openChannel(+b.dataset.ch));
  requestAnimationFrame(() => { listEl.scrollTop = start * listEl.clientHeight; });
}
async function openChannel(id) {
  let d; try { d = await api('/channel/' + id); } catch (x) { return toast(x.message); }
  const scr = openScreen('channel'); let tab = 'videos';
  const draw = () => {
    const c = d.channel; const bn = c.banner && c.banner.startsWith('/api/file/') ? `url(${c.banner}) center/cover` : `linear-gradient(135deg, ${c.banner || '#5865F2'}, #16152b)`;
    scr.innerHTML = `<div class="shead"><button class="back" id="cback2" aria-label="Back">${IC.back}</button><span class="ttl"><b>${esc(c.name)}</b><small>Channel</small></span></div>
      <div class="scroll"><div class="chbanner" style="background:${bn}"></div>
      <div class="chhead">${chAvatar(c, 76)}<div style="min-width:0"><h2 style="margin:0;font-size:21px">${esc(c.name)}</h2><div style="color:var(--dim);font-size:13px">@${esc(c.handle)} • ${fmtNum(c.subs)} followers • ${d.videos.length + d.shorts.length} videos</div></div></div>
      ${c.description ? `<p class="sub" style="padding:0 16px">${linkify(c.description)}</p>` : ''}
      <div style="padding:4px 16px 10px">${c.mine ? `<button class="btn full sec" id="chedit">${sz(IC.edit, 18)} Manage in Creator Studio</button>` : `<button class="btn full ${c.subscribed ? 'sec' : 'subbtn'}" id="chsub">${c.subscribed ? 'Following ✓' : 'Follow'}</button>`}</div>
      <div class="tabs2"><button data-t="videos" class="${tab === 'videos' ? 'on' : ''}">Videos</button><button data-t="shorts" class="${tab === 'shorts' ? 'on' : ''}">Shorts</button></div>
      <div id="chlist">${tab === 'videos' ? (d.videos.length ? d.videos.map(videoCard).join('') : '<div class="empty">No videos yet.</div>') : (d.shorts.length ? `<div class="shgrid">${d.shorts.map(shortThumb).join('')}</div>` : '<div class="empty">No shorts yet.</div>')}</div></div>`;
    $('#cback2', scr).onclick = () => { closeScreen(scr); renderTab(); };
    scr.querySelectorAll('.tabs2 [data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
    const sb = $('#chsub', scr); if (sb) sb.onclick = async () => { await subscribeBtn(c); draw(); };
    const ce = $('#chedit', scr); if (ce) ce.onclick = () => { closeScreen(scr); creatorStudio(); };
    scr.querySelectorAll('[data-vid]').forEach(b => b.onclick = () => openVideo(d.videos.find(p => p.id === +b.dataset.vid)));
    scr.querySelectorAll('[data-vcm]').forEach(b => b.onclick = () => commentsSheet(d.videos.find(p => p.id === +b.dataset.vcm)));
    scr.querySelectorAll('[data-short]').forEach(b => b.onclick = () => openShorts(d.shorts, +b.dataset.short));
  };
  draw();
}
async function creatorStudio() {
  const ch = await getMyChannel(true);
  const scr = openScreen('studio');
  const back = () => { closeScreen(scr); renderTab(); };
  if (!ch) {
    let av = '', banner = COLORS[1];
    scr.innerHTML = `<div class="shead"><button class="back" id="sb" aria-label="Back">${IC.back}</button><span class="ttl"><b>Creator Studio</b><small>Create your channel</small></span></div>
      <div class="scroll" style="padding:16px"><div style="text-align:center"><span style="font-size:46px">🎬</span><h2 style="margin:6px 0">Create your channel</h2><p class="sub">Your channel is your creator identity on Open Media — like a separate ID with its own name, avatar and followers.</p></div>
      <div style="display:flex;justify-content:center"><button class="ricon" id="chav" style="width:88px;height:88px;border-radius:50%;background:${banner};font-size:13px">📷 Avatar</button></div>
      <label class="f" for="chn">Channel name</label><input class="in" id="chn" maxlength="40" placeholder="${esc(S.me.display_name)} TV">
      <label class="f" for="chh">Handle</label><input class="in" id="chh" maxlength="24" autocapitalize="none" placeholder="${esc(S.me.username)}_tv">
      <label class="f" for="chd">Description</label><textarea class="in" id="chd" maxlength="300" placeholder="What is your channel about?"></textarea>
      <label class="f">Banner color</label>${colorRow(banner)}
      <div class="err" id="cherr"></div><button class="btn full" id="chgo">Create Channel</button></div>`;
    $('#sb', scr).onclick = back;
    bindColors(scr, c => { banner = c; if (!av) $('#chav', scr).style.background = c; });
    $('#chav', scr).onclick = async () => { const f = await readImageFile(); if (!f) return; try { av = await uploadImage(f, 400, true); $('#chav', scr).innerHTML = `<img src="${av}" alt="" style="width:88px;height:88px;border-radius:50%">`; } catch (x) { toast(x.message); } };
    $('#chgo', scr).onclick = async () => {
      try { S.myChannel = (await api('/channel', { body: { name: $('#chn', scr).value, handle: $('#chh', scr).value, description: $('#chd', scr).value, avatar: av, banner } })).channel; toast('Channel created! 🎉'); creatorStudio(); }
      catch (x) { $('#cherr', scr).textContent = x.message; }
    };
    return;
  }
  let mine = { videos: [], shorts: [], channel: { subs: 0 } }; try { mine = await api('/channel/' + ch.id); } catch {}
  const all = [...mine.videos, ...mine.shorts].sort((a, b) => b.id - a.id);
  scr.innerHTML = `<div class="shead"><button class="back" id="sb" aria-label="Back">${IC.back}</button><span class="ttl"><b>Creator Studio</b></span></div>
    <div class="scroll" style="padding:14px">
      <div class="studio-card" style="text-align:center">${chAvatar(ch, 84)}<div style="font-size:20px;font-weight:800;margin-top:8px">${esc(ch.name)}</div><div style="color:var(--dim);font-size:13px">@${esc(ch.handle)} • ${all.length} videos • ${fmtNum(mine.channel.subs)} followers</div>
      ${ch.description ? `<p class="sub" style="margin:8px 0 0">${esc(ch.description)}</p>` : ''}
      <button class="btn full" id="upyt">${sz(IC.play, 20)} Add YouTube / Video Link</button>
      <div style="display:flex;gap:8px;margin-top:8px"><button class="btn sm sec" style="flex:1" id="upv">${sz(IC.camera, 16)} Video file</button><button class="btn sm sec" style="flex:1" id="ups">${sz(IC.bolt, 16)} Short</button></div>
      <div style="display:flex;gap:8px;margin-top:8px"><button class="btn sm sec" style="flex:1" id="vch2">View channel</button><button class="btn sm sec" style="flex:1" id="edch">Edit channel</button></div></div>
      <div class="sect" style="padding-left:2px">My Uploaded Videos (${all.length})</div>
      ${all.length ? all.map(p => `<div class="pickrow"><span class="vthumb" style="width:110px;flex:none;border-radius:8px;${p.kind === 'short' ? 'aspect-ratio:9/12' : ''}">${p.thumb ? `<img src="${esc(p.thumb)}" alt="">` : ''}</span><span style="flex:1;min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.kind === 'short' ? '⚡ ' : ''}${esc(p.title)}</b><small style="color:var(--dim)">${fmtNum(p.views)} views · ${fmtNum(p.likes)} likes · ${fmtNum(p.comments)} comments</small></span><button class="iconbtn sm" data-del="${p.id}" aria-label="Delete">${sz(IC.trash, 16)}</button></div>`).join('') :
      `<div class="empty"><div class="big">🎞️</div><b style="color:var(--text)">No videos published yet</b><br>Tap "Add YouTube / Video Link" to publish your first video.</div>`}</div>`;
  $('#sb', scr).onclick = back;
  const pick = async kind => { const f = await new Promise(res => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'video/mp4,video/webm,video/*'; i.onchange = () => res(i.files[0] || null); i.click(); }); if (f) uploadVideoSheet(f, kind); };
  $('#upyt', scr).onclick = embedVideoSheet;
  $('#upv', scr).onclick = () => pick('video'); $('#ups', scr).onclick = () => pick('short');
  $('#vch2', scr).onclick = () => openChannel(ch.id);
  $('#edch', scr).onclick = () => editChannelSheet(ch);
  scr.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!(await NXUI.confirm('Delete this video?'))) return; try { await api(`/post/${b.dataset.del}/delete`, { body: {} }); toast('Deleted'); S.om.posts = null; creatorStudio(); } catch (x) { toast(x.message); } });
}
function embedVideoSheet() {
  let kind = 'video', tag = 'Anime', vis = 'public';
  const v = sheet(`<h2>Add YouTube / Video Link</h2>
    <div class="seg"><button data-k="video" class="on">🎬 Video</button><button data-k="short">⚡ Short</button></div>
    <label class="f" for="evu">YouTube or MP4/WebM URL</label><input class="in" id="evu" placeholder="https://youtube.com/watch?v=... or https://youtu.be/...">
    <div id="evp" style="margin-top:8px"></div>
    <label class="f" for="evt">Title</label><input class="in" id="evt" maxlength="100" placeholder="Give it a title">
    <label class="f" for="evd">Description</label><textarea class="in" id="evd" maxlength="1000" placeholder="Optional description"></textarea>
    <label class="f">Tag</label><div class="chips" style="padding:0;flex-wrap:wrap">${TAGS.slice(1).map(t => `<button type="button" data-t="${t}" class="${t === tag ? 'on' : ''}">#${t}</button>`).join('')}</div>
    <label class="f">Who can watch?</label><div class="seg"><button data-v="public" class="on">🌍 Everyone</button><button data-v="friends">👥 Friends</button></div>
    <div class="err" id="everr"></div><button class="btn full" id="evgo">Publish</button>`);
  v.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { kind = b.dataset.k; v.querySelectorAll('[data-k]').forEach(x => x.classList.toggle('on', x === b)); });
  v.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tag = b.dataset.t; v.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('on', x === b)); });
  v.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { vis = b.dataset.v; v.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', x === b)); });
  $('#evu', v).oninput = () => {
    const parsed = typeof nxParseVideoUrl === 'function' ? nxParseVideoUrl($('#evu', v).value) : null;
    $('#evp', v).innerHTML = parsed && parsed.thumb ? `<img src="${esc(parsed.thumb)}" alt="" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px">` : '';
  };
  $('#evgo', v).onclick = async () => {
    const raw = $('#evu', v).value.trim(), title = $('#evt', v).value.trim();
    if (!raw || !/^https?:\/\//i.test(raw)) { $('#everr', v).textContent = 'Paste a valid https:// YouTube or video URL'; return; }
    if (!title) { $('#everr', v).textContent = 'Give your video a title'; return; }
    const parsed = typeof nxParseVideoUrl === 'function' ? nxParseVideoUrl(raw) : { media: raw, thumb: '' };
    const btn = $('#evgo', v); btn.disabled = true; btn.textContent = 'Publishing…';
    try {
      await api('/post', { body: { kind, media: parsed.media || raw, thumb: parsed.thumb || '', title, caption: $('#evd', v).value, tag, visibility: vis, duration: 0 } });
      v.close(); toast(kind === 'short' ? 'Short published! ⚡' : 'Video published! 🎬'); S.om.posts = null; S.om.tag = 'All'; creatorStudio();
    } catch (x) { $('#everr', v).textContent = x.message; btn.disabled = false; btn.textContent = 'Publish'; }
  };
}
function editChannelSheet(ch) {
  let av = ch.avatar, banner = ch.banner && ch.banner.startsWith('#') ? ch.banner : COLORS[1];
  const v = sheet(`<h2>Edit channel</h2><div style="display:flex;justify-content:center"><button id="eav" style="border-radius:50%">${chAvatar(ch, 80)}</button></div>
    <label class="f" for="ecn">Name</label><input class="in" id="ecn" maxlength="40" value="${esc(ch.name)}"><label class="f" for="ech">Handle</label><input class="in" id="ech" maxlength="24" value="${esc(ch.handle)}">
    <label class="f" for="ecd">Description</label><textarea class="in" id="ecd" maxlength="300">${esc(ch.description || '')}</textarea><label class="f">Banner color</label>${colorRow(banner)}
    <div class="err" id="ecerr"></div><button class="btn full" id="ecgo">Save</button>`);
  bindColors(v, c => banner = c);
  $('#eav', v).onclick = async () => { const f = await readImageFile(); if (!f) return; try { av = await uploadImage(f, 400, true); $('#eav', v).innerHTML = `<img src="${av}" alt="" style="width:80px;height:80px;border-radius:50%">`; } catch (x) { toast(x.message); } };
  $('#ecgo', v).onclick = async () => { try { S.myChannel = (await api('/channel', { body: { name: $('#ecn', v).value, handle: $('#ech', v).value, description: $('#ecd', v).value, avatar: av, banner } })).channel; v.close(); toast('Saved ✓'); creatorStudio(); } catch (x) { $('#ecerr', v).textContent = x.message; } };
}
async function uploadVideoSheet(f, kind = 'video') {
  const ext = (f.name.split('.').pop() || '').toLowerCase();
  const type = f.type && f.type.startsWith('video/') ? f.type : ({ mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', m4v: 'video/mp4' }[ext] || 'video/mp4');
  if (f.size > 50 * 1024 * 1024) return toast('Video too big (max 50 MB)');
  let tag = 'Anime', vis = 'public';
  const v = sheet(`<h2>${kind === 'short' ? '⚡ New Short' : 'Upload Video'}</h2><div class="vthumb" id="vprev" style="border-radius:12px;${kind === 'short' ? 'aspect-ratio:9/16;max-height:300px;width:auto;margin:0 auto' : ''}"><span class="vph">⏳</span></div>
    <p class="sub" style="margin-top:6px">${esc(f.name)} · ${(f.size / 1048576).toFixed(1)} MB${kind === 'short' ? ' · vertical videos under 60 s work best' : ''}</p>
    <label class="f" for="vt">Title</label><input class="in" id="vt" maxlength="100" placeholder="Give it a title">
    ${kind === 'video' ? '<label class="f" for="vd">Description</label><textarea class="in" id="vd" maxlength="1000" placeholder="Tell viewers about your video"></textarea>' : ''}
    <label class="f">Tag</label><div class="chips" style="padding:0;flex-wrap:wrap">${TAGS.slice(1).map(t => `<button type="button" data-t="${t}" class="${t === tag ? 'on' : ''}">#${t}</button>`).join('')}</div>
    <label class="f">Who can watch?</label><div class="seg"><button data-v="public" class="on">🌍 Everyone</button><button data-v="friends">👥 Friends</button></div>
    <div class="progress hidden" id="vprog"><i></i></div><div class="err" id="verr"></div><button class="btn full" id="vgo">Publish</button>`);
  v.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tag = b.dataset.t; v.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('on', x === b)); });
  v.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { vis = b.dataset.v; v.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', x === b)); });
  const info = await videoInfo(f);
  const pv = $('#vprev', v); if (pv) pv.innerHTML = info.preview ? `<img src="${info.preview}" alt="thumbnail">${info.duration ? `<span class="vdur">${fmtDur(info.duration)}</span>` : ''}` : '<span class="vph">▶</span>';
  $('#vgo', v).onclick = async () => {
    const title = $('#vt', v).value.trim(); if (!title) { $('#verr', v).textContent = 'Give your video a title'; return; }
    const btn = $('#vgo', v); btn.disabled = true; btn.textContent = 'Uploading…'; $('#verr', v).textContent = '';
    const bar = $('#vprog', v); bar.classList.remove('hidden');
    try {
      let thumb = ''; if (info.blob) thumb = (await api('/upload', { raw: info.blob, type: 'image/jpeg' })).url;
      const up = await xhrUpload('/upload_video', f, type, r => { bar.firstElementChild.style.width = Math.round(r * 100) + '%'; btn.textContent = `Uploading… ${Math.round(r * 100)}%`; });
      await api('/post', { body: { kind, media: up.url, thumb, title, caption: $('#vd', v)?.value || '', tag, visibility: vis, duration: info.duration } });
      v.close(); toast(kind === 'short' ? 'Short published! ⚡' : 'Video published! 🎬'); S.om.posts = null; S.om.tag = 'All'; creatorStudio();
    } catch (x) { $('#verr', v).textContent = x.message; btn.disabled = false; btn.textContent = 'Publish'; }
  };
}

/* ---------- profile: my posts + videos ---------- */
async function drawProfileContent() {
  const box = $('#mycontent'); if (!box) return;
  let posts = [];
  try { posts = (await api(`/user/${S.me.id}/posts?all=1`)).posts; } catch { return; }
  if (typeof ppProfileMine === 'function') { if ($('#mycontent')) ppProfileMine($('#mycontent'), posts); return; }
  const photos = posts.filter(p => p.kind === 'photo'), vids = posts.filter(p => p.kind !== 'photo');
  if (!$('#mycontent')) return;
  box.innerHTML = `<div class="sect" style="padding-left:0">📸 My posts — ${photos.length}</div>
    ${photos.length ? `<div class="pgrid" style="margin:0">${photos.map(p => `<button data-ph="${p.id}" aria-label="Open post"><img src="${esc(p.media)}" alt="" loading="lazy"></button>`).join('')}</div>` : `<p class="sub">No posts yet. <button class="linkbtn" id="pfnew">Share a photo</button></p>`}
    <div class="sect" style="padding-left:0">🎬 My channel</div>
    ${S.myChannel ? `<button class="pcard" id="pfch" style="display:flex;align-items:center;gap:10px;width:100%;text-align:left;margin-top:0">${chAvatar(S.myChannel, 40)}<span style="flex:1"><b>${esc(S.myChannel.name)}</b><br><small style="color:var(--dim)">@${esc(S.myChannel.handle)} · ${vids.length} videos</small></span><span class="chev">›</span></button>` : `<p class="sub">No channel yet. <button class="linkbtn" id="pfstudio">Create one in Creator Studio</button></p>`}`;
  box.querySelectorAll('[data-ph]').forEach(b => b.onclick = () => openPostSheet(photos.find(p => p.id === +b.dataset.ph)));
  const pc = $('#pfch'); if (pc) pc.onclick = () => openChannel(S.myChannel.id);
  const a1 = $('#pfnew'); if (a1) a1.onclick = newPostSheet; const a2 = $('#pfstudio'); if (a2) a2.onclick = creatorStudio;
}

/* ---------- sync loop ---------- */
let loopT = null, syncing = false;
async function sync(force) {
  if (!S.token || (syncing && !force)) return; syncing = true;
  try {
    const d = await api('/sync');
    S.me = d.me; S.pending = d.pending_requests; S.discoverFlag = d.discover; S.ann = d.ann; S.modOpen = d.mod_open || 0;
    drawTopbars(); if (d.notices?.length) showNotices(d.notices);
    const key = JSON.stringify([d.convs, d.servers, d.pending_requests, d.me]);
    const changed = key !== S.lastKey; S.lastKey = key; S.convs = d.convs; S.servers = d.servers;
    if (changed) {
      if (S.tab === 'chat' && !document.querySelector('.veil')) { const m = $('#main'); if (m && S.chat == null) renderChatTab(m); else if (m) renderChatTab(m); }
      navBadges();
      if (S.chat && !S.chat.chan) { const ti = chatTitle(); const t = $('#cttl'); if (t) t.innerHTML = `<b>${esc(ti.t)}${cpref(S.chat.id).pin ? ' 🔒' : ''}</b><small>${esc(ti.s)}</small>`; }
      if (S.tab === 'friends' && (force || d.pending_requests)) { if (!document.querySelector('.veil')) getFriends().then(drawFriends).catch(() => {}); }
    }
  } catch (e) {} finally { syncing = false; }
}


/* ---------- send a post / video / short to a friend's DM or a group ---------- */
async function shareSheet(p) {
  if (!p) return;
  if (!S.convs.length) await sync(true);
  const list = S.convs.filter(c => c.type === 'dm' || c.type === 'group');
  const what = { photo: 'post', video: 'video', short: 'short', reel: 'reel' }[p.kind] || 'post';
  const copyVal = (p.media && /^https?:\/\//i.test(p.media)) ? p.media : (location.origin + location.pathname + '#post-' + p.id);
  const v = sheet(`<h2>Share ${what}</h2><div class="mgroup"><button class="mitem" id="nxCopyPost"><span style="font-size:18px">🔗</span><span class="grow">Copy link</span><span class="chev">›</span></button>${typeof ppAddToStory === 'function' ? `<button class="mitem" id="ppaddst"><span style="font-size:18px">⭐</span><span class="grow">Add to your story</span><span class="chev">›</span></button>` : ''}</div><div class="sect" style="padding-left:0">Send to…</div>
    <div class="sharepre">${p.thumb || p.kind === 'photo' ? `<img src="${esc(p.kind === 'photo' ? p.media : p.thumb)}" alt="">` : ''}<span><b>${esc(p.title || p.caption || 'Post')}</b><small>${esc(profLabel(p.user))}</small></span></div>
    <label class="search">${IC.search}<input id="shq" placeholder="Search friends and groups" aria-label="Search"></label>
    <div id="shlist" class="shlistbox"></div>`);
  const cpBtn = $('#nxCopyPost', v); if (cpBtn) cpBtn.onclick = () => { copy(copyVal); v.close(); };
  const draw = () => {
    const f = ($('#shq', v)?.value || '').toLowerCase();
    const rows = list.filter(c => !f || convTitle(c).toLowerCase().includes(f));
    $('#shlist', v).innerHTML = rows.length ? rows.map(c => `<div class="row" style="margin:0">${convAvatar(c, 40)}<span class="t"><span class="n">${esc(convTitle(c))}</span><span class="s">${c.type === 'group' ? c.members.length + ' members' : '@' + esc(other(c).username || '')}</span></span><button class="btn sm" data-to="${c.id}">Send</button></div>`).join('') : '<div class="empty">No chats yet. Add friends first 🙂</div>';
    v.querySelectorAll('[data-to]').forEach(b => b.onclick = async () => {
      b.disabled = true; b.textContent = '…';
      try { await api(`/conv/${b.dataset.to}/messages`, { body: { kind: 'share', post_id: p.id } }); b.textContent = 'Sent ✓'; b.classList.add('sec'); }
      catch (x) { toast(x.message); b.disabled = false; b.textContent = 'Send'; }
    });
  };
  $('#shq', v).oninput = draw; draw();
  const ppb = $('#ppaddst', v); if (ppb) ppb.onclick = () => { v.close(); ppAddToStory(p); };
}
async function openShared(id, kind) {
  try {
    const d = await api('/post/' + id); const p = d.post;
    if (p.kind === 'photo') return openPostSheet(p);
    if (p.kind === 'reel' && typeof ppViewer === 'function') return ppViewer([p], 0);
    if (p.kind === 'short') return openShorts([p], 0);
    return openVideo(p);
  } catch (x) { toast(x.message === 'Post not found' ? 'This post was deleted or is private' : x.message); }
}

/* ---------- Nexus Help: FAQ bot + bug / complaint reports ---------- */
const FAQ = [
  [['friend', 'add', 'request', 'code', 'qr'], 'To add a friend: Chat → Add Friend, then type their friend code, or scan their QR. In Discovery you can send requests to people who turned Discovery on. You can only chat and call after they accept. 🤝'],
  [['call', 'video call', 'voice call', 'ring'], 'Open a DM with a friend and tap 📞 (voice) or 🎥 (video) at the top. You can only call friends. In the call: Mute, Speaker (in the Nexus app), Video on/off (even in a voice call), Flip camera, red button = End. In the Nexus app, calls ring like a normal phone call even when the app is closed.'],
  [['voice message', 'record', 'mic', 'audio'], 'Voice messages: in a chat, HOLD the 🎤 button and talk. Let go to send. Slide left to cancel.'],
  [['wallpaper', 'theme', 'background', 'color', 'nickname', 'nick'], 'Open a chat → ⋯ menu → Chat theme, Chat wallpaper or Nicknames. Both people in the chat see them. 🎨'],
  [['send', 'share', 'post', 'reel', 'short'], 'To send a post, video or short to a friend: tap the ✈️ Send button under it, then pick the friend or group.'],
  [['password', 'forgot', 'change password'], 'Change password: Profile → Settings → Reset / change password. Forgot it? On the login screen tap “Forgot password?” and use a backup code (make them in Settings → Account recovery) or a reset code from an Elder.'],
  [['log out', 'logout', 'logged out', 'login', 'sign in'], 'Nexus keeps you logged in on this phone. Only "Log out" in Settings logs you out. If it asks you to log in again, please report a bug here.'],
  [['block', 'report', 'bully', 'stranger', 'safe', 'unsafe'], 'If someone bothers you: open their profile or chat → Block and Report. Blocked people cannot message or call you. If you feel unsafe, also tell a parent or adult you trust. 🛡️'],
  [['parabit', 'orb', 'coin', 'money', 'shop', 'quest'], 'Parabits 🪙 are Nexus coins (Paradox + orbit). Quests and Shop to earn and spend them are coming soon!'],
  [['upload', 'video', 'channel', 'open media', 'studio'], 'Videos and Shorts go in Open Media → Creator Studio. First create your channel, then upload. Photos go in Media Feed (+ button).'],
  [['server', 'invite', 'join'], 'Servers: tap + on the left rail to create one, or "Join server" with an invite code. Server owner can add channels.'],
  [['delete account'], 'Profile → Settings → Delete account. It needs your password and cannot be undone.'],
];
function helpAnswer(q) {
  const s = q.toLowerCase(); let best = null, score = 0;
  for (const [keys, ans] of FAQ) { const sc = keys.reduce((n, k) => n + (s.includes(k) ? k.length : 0), 0); if (sc > score) { score = sc; best = ans; } }
  return best;
}
function openHelp() {
  const scr = openScreen('help');
  const msgs = [{ bot: 1, t: 'Hi! I am Nexus Help 🤖 Ask me anything about Nexus, or report a bug or complaint. The Nexus team reads every report.' }];
  const draw = () => {
    scr.innerHTML = `<div class="shead"><button class="back" id="hback" aria-label="Back">${IC.back}</button><span class="grpav" style="width:36px;height:36px;font-size:18px;background:linear-gradient(135deg,#5865F2,#9b59b6)">🤖</span><span class="ttl"><b>Nexus Help</b><small>Answers + bug reports</small></span><button class="iconbtn" id="hmine" aria-label="My reports">📋</button></div>
      <div class="msgs" id="hmsgs">${msgs.map(m => `<div class="hb ${m.bot ? 'bot' : 'me'}">${m.html || esc(m.t)}</div>`).join('')}
      <div class="hchips">${['🚨 Report someone to the Elders', '🐞 Report a bug', '😠 Complaint', '💡 Idea', 'How do calls work?', 'How to send voice messages?', 'Someone is bothering me'].map(c => `<button data-hc="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>
      <form class="composer" id="hcomp"><div class="box"><textarea id="htext" rows="1" maxlength="500" placeholder="Ask a question…" aria-label="Ask Nexus Help"></textarea></div><button class="cbtn send" aria-label="Send">${IC.send}</button></form>`;
    $('#hback', scr).onclick = () => { closeScreen(scr); renderTab(); };
    $('#hmine', scr).onclick = myReports;
    const box = $('#hmsgs', scr); box.scrollTop = box.scrollHeight;
    scr.querySelectorAll('[data-hc]').forEach(b => b.onclick = () => { const t = b.dataset.hc; if (t.includes('Elders') || t.includes('bothering')) { msgs.push({ t }, { bot: 1, t: 'I am sorry 😔 You are safe here. Tell me who it is and add a screenshot. I will send it straight to the Elders. You can also block them.' }); draw(); return reportForm('abuse'); } if (t.includes('bug')) return reportForm('bug'); if (t.includes('Complaint')) return reportForm('complaint'); if (t.includes('Idea')) return reportForm('idea'); ask(t); });
    $('#hcomp', scr).onsubmit = e => { e.preventDefault(); const t = $('#htext', scr).value.trim(); if (t) ask(t); };
    scr.querySelectorAll('[data-rf]').forEach(b => b.onclick = () => reportForm(b.dataset.rf, b.dataset.q));
  };
  const ask = t => {
    msgs.push({ t });
    const a = helpAnswer(t);
    if (/bug|crash|not working|broken|error|doesn.?t work|problem/i.test(t) && !a) msgs.push({ bot: 1, html: `Sorry about that 😔 Let's report it so it gets fixed. <button class="btn sm" data-rf="bug" data-q="${esc(t)}">Report this bug</button>` });
    else if (a) msgs.push({ bot: 1, html: esc(a) + `<br><small style="color:var(--dim)">Not helpful? <a href="#" data-rf="other" data-q="${esc(t)}">Send this to the team</a></small>` });
    else msgs.push({ bot: 1, html: `I am not sure about that one. I can send your question to the Nexus team. <button class="btn sm" data-rf="other" data-q="${esc(t)}">Send to the team</button>` });
    draw();
  };
  const reportForm = (kind, text = '') => {
    let img = '';
    const toElders = kind === 'abuse' || kind === 'complaint';
    const w = sheet(`<h2>${{ bug: '🐞 Report a bug', complaint: '😠 Complaint', idea: '💡 Idea', other: '✉️ Message to the team', abuse: '🚨 Report someone' }[kind]}</h2>
      <p class="sub">${kind === 'bug' ? 'What happened? What did you tap before it?' : kind === 'abuse' ? 'Blackmail, threats, violence, bullying? Add a screenshot of the chat. Only the Elders see this.' : 'Tell us what is on your mind.'}</p>
      ${toElders ? '<label class="f" for="rtarget">Their username (if you know it)</label><input class="in" id="rtarget" maxlength="30" placeholder="@username" autocapitalize="off">' : ''}
      <textarea class="in" id="rtext" rows="5" maxlength="2000" placeholder="Write here…">${esc(text)}</textarea>
      <button class="btn full sec" id="rimg">📷 Add a screenshot${toElders ? '' : ' (optional)'}</button><div id="rimgok" class="sub"></div>
      <div class="err" id="rerr"></div><button class="btn full" id="rgo">${toElders ? 'Send to the Elders 🛡️' : 'Send report'}</button>`);
    $('#rimg', w).onclick = async () => { const f = await readImageFile(); if (!f) return; $('#rimgok', w).textContent = 'Uploading…'; try { img = await uploadImage(f, 1440); $('#rimgok', w).textContent = 'Screenshot added ✓'; } catch (x) { $('#rimgok', w).textContent = x.message; } };
    $('#rgo', w).onclick = async () => {
      try { const d = await api('/feedback', { body: { kind, body: $('#rtext', w).value, image: img, target: $('#rtarget', w)?.value || '' } }); w.close(); msgs.push({ bot: 1, t: d.to_elders ? 'Sent to the Elders 🛡️ They will check it and take action. Thank you for keeping Nexus safe. If you feel unsafe, block them and tell a trusted adult.' : 'Thank you! Your report is saved ✅ The Nexus team will look at it. You can see it under 📋 My reports.' }); draw(); }
      catch (x) { $('#rerr', w).textContent = x.message; }
    };
  };
  draw();
}
async function myReports() {
  try { const d = await api('/feedback/mine'); sheet(`<h2>My reports</h2>${d.items.length ? d.items.map(r => `<div class="pcard"><b>${{ bug: '🐞 Bug', complaint: '😠 Complaint', idea: '💡 Idea', other: '✉️ Message', abuse: '🚨 Report to Elders' }[r.kind] || r.kind}</b> · <small>${timeShort(r.created_at)} · ${r.status === 'done' ? '✅ Fixed / answered' : '⏳ Open'}</small><p style="margin:6px 0 0;white-space:pre-wrap">${esc(r.body)}</p></div>`).join('') : '<p class="sub">No reports yet.</p>'}`); } catch (x) { toast(x.message); }
}
async function eldersPanel() {
  const scr = openScreen('admin'); const owner = S.me.role === 'owner';
  let tab = 'rp', filt = 'open', d = null, users = null, uq = '', stats = null, log = null, staff = null;
  const KIND = { bug: '🐞 Bug (Help bot)', complaint: '😠 Complaint (Help bot)', idea: '💡 Idea (Help bot)', other: '✉️ Message (Help bot)', abuse: '🚨 Help bot report' };
  const uname = (n, dn) => n ? `@${esc(n)}` : '<i>deleted user</i>';
  const load = async () => {
    try {
      if (tab === 'rp') d = await api('/mod/reports');
      else if (tab === 'us' && !users) users = (await api('/mod/users?f=restricted')).users;
      else if (tab === 'ow') { [stats, staff] = await Promise.all([api('/mod/stats'), api('/mod/users?f=staff').then(r => r.users)]); if (!d) d = await api('/mod/reports'); }
      else if (tab === 'lg') log = (await api('/mod/log')).log;
      draw();
    } catch (x) { toast(x.message); }
  };
  const items = () => {
    if (!d) return [];
    const a = d.reports.map(r => ({ ...r, _t: 'report' })), b = d.feedback.filter(f => f.kind === 'abuse' || f.kind === 'complaint' || filt === 'help').map(f => ({ ...f, _t: 'feedback' }));
    let all = filt === 'help' ? d.feedback.filter(f => !['abuse', 'complaint'].includes(f.kind)).map(f => ({ ...f, _t: 'feedback' })) : [...a, ...b];
    if (filt === 'open') all = all.filter(r => r.status !== 'done'); else if (filt === 'done') all = all.filter(r => r.status === 'done');
    return all.sort((x, y) => y.created_at - x.created_at);
  };
  const card = r => {
    let what = '', prev = '', content = null;
    if (r._t === 'feedback') {
      what = KIND[r.kind] || r.kind;
      prev = `<p class="mtext">${esc(r.body)}</p>${r.image ? `<img class="mshot" src="${esc(r.image)}" alt="screenshot" data-full="${esc(r.image)}">` : ''}`;
    } else if (r.message_id) {
      what = r.msg_server ? `💬 Message in server “${esc(r.msg_server_name || '')}”` : '💬 Chat message';
      prev = r.msg_kind == null ? '<p class="mtext dim">(message no longer exists)</p>' : r.msg_kind === 'deleted' ? '<p class="mtext dim">(already removed)</p>' : `<p class="mtext">${esc(r.msg_body || (r.msg_kind === 'voice' ? '🎤 voice message' : ''))}</p>${r.msg_image ? `<img class="mshot" src="${esc(r.msg_image)}" alt="photo" data-full="${esc(r.msg_image)}">` : ''}`;
      if (r.msg_kind && r.msg_kind !== 'deleted') content = ['message', r.message_id];
    } else if (r.comment_id) {
      what = '💬 Comment'; prev = r.comment_body != null ? `<p class="mtext">${esc(r.comment_body)}</p>` : '<p class="mtext dim">(comment no longer exists)</p>'; if (r.comment_body != null) content = ['comment', r.comment_id];
    } else if (r.post_id) {
      what = { photo: '📸 Media post', video: '🎬 Open Media video', short: '⚡ Short' }[r.post_kind] || '📸 Post';
      prev = r.post_kind ? `<div class="mpost">${r.post_kind === 'photo' ? `<img class="mshot" src="${esc(r.post_media)}" alt="post" data-full="${esc(r.post_media)}">` : (r.post_thumb ? `<img class="mshot" src="${esc(r.post_thumb)}" alt="video" data-full="${esc(r.post_media)}">` : `<a href="${esc(r.post_media)}" target="_blank">▶ open video</a>`)}<p class="mtext">${esc(r.post_title || r.post_caption || '')}</p></div>` : '<p class="mtext dim">(post no longer exists)</p>';
      if (r.post_kind) content = ['post', r.post_id];
    } else if (r.story_id) {
      what = '📖 Story';
      prev = r.story_kind ? `<div class="mpost">${r.story_kind === 'photo' ? `<img class="mshot" src="${esc(r.story_media)}" alt="story" data-full="${esc(r.story_media)}">` : r.story_kind === 'video' ? `<a href="${esc(r.story_media)}" target="_blank">▶ open story video</a>` : ''}<p class="mtext">${esc(r.story_text || '')}</p></div>` : '<p class="mtext dim">(story expired or already removed)</p>';
      if (r.story_kind) content = ['story', r.story_id];
    } else what = '👤 User report';
    const tgtId = r._t === 'feedback' ? r.target_id : r.target_user; const tgtName = r._t === 'feedback' ? (r.target || '') : r.target_name;
    const who = r._t === 'feedback' ? `From ${uname(r.username)}${tgtName ? ` · about <b>@${esc(tgtName)}</b>${tgtId ? '' : ' <small>(no such user)</small>'}` : ''}` : `${uname(r.reporter_name)} reported <b>${uname(r.target_name)}</b>${r.target_role === 'owner' ? ' 👑' : r.target_role === 'elder' ? ' 🛡️' : ''}${r.target_banned ? ' <span class="mtag ban">BANNED</span>' : r.target_susp > Date.now() ? ' <span class="mtag sus">SUSPENDED</span>' : ''}`;
    const reason = r._t === 'report' && r.reason ? `<div class="mreason">Reason: <b>${esc(r.reason)}</b></div>` : '';
    const done = r.status === 'done';
    const isHelp = r._t === 'feedback' && !['abuse', 'complaint'].includes(r.kind);
    const key = `${r._t}:${r.id}`;
    return `<div class="pcard mcard ${done ? 'done' : ''}"><div class="mhead"><b>${what}</b><small>${esc(timeLong(r.created_at))}</small></div>
      <div class="mwho">${who}</div>${reason}${prev}
      ${done ? `<div class="mdone">✓ Done${r.action ? ' · ' + esc(r.action) : ''}${r.handled_name ? ' · by @' + esc(r.handled_name) : ''}</div>` : ''}
      <div class="macts">${!done && content ? `<button class="btn sm danger" data-rm="${content[0]}:${content[1]}:${key}">🗑 Remove</button>` : ''}
        ${!done && tgtId && !isHelp ? `<button class="btn sm" data-act="${tgtId}:${key}">⚖️ Action on user</button>` : ''}
        <button class="btn sm sec" data-res="${key}:${done ? 1 : 0}">${done ? '↩ Reopen' : '✓ Done'}</button></div></div>`;
  };
  const statBox = (n, l) => `<div class="sbox"><b>${n}</b><small>${l}</small></div>`;
  const userRow = u => `<button class="mitem" data-u="${u.id}">${avatar(u, 36, false)}<span class="grow"><b>${esc(u.display_name)}</b>${rb(u)}<br><small style="color:var(--dim)">@${esc(u.username)}${u.banned ? ' · <span class="mtag ban">BANNED</span>' : u.susp_until ? ` · <span class="mtag sus">SUSPENDED</span> until ${esc(untilTxt(u.susp_until))}` : ''}</small></span><span class="chev">›</span></button>`;
  const draw = () => {
    const openN = d ? d.reports.filter(r => r.status !== 'done').length + d.feedback.filter(f => f.status !== 'done' && ['abuse', 'complaint'].includes(f.kind)).length : 0;
    let body = '';
    if (tab === 'rp') {
      const list = items();
      body = `<div class="seg sm" style="margin:0 0 10px">${[['open', 'Open'], ['done', 'Done'], ['all', 'All'], ['help', 'Bugs & ideas']].map(([k, l]) => `<button data-f="${k}" class="${filt === k ? 'on' : ''}">${l}</button>`).join('')}</div>` +
        (!d ? SKEL : list.length ? list.map(card).join('') : `<div class="empty"><div class="big">🛡️</div>${filt === 'open' ? 'No open reports. Nexus is calm 😌' : 'Nothing here.'}</div>`);
    } else if (tab === 'us') {
      body = `<label class="search" style="margin:0 0 10px">${IC.search}<input id="muq" placeholder="Search username or name" value="${esc(uq)}" autocapitalize="off"></label>
        <div class="mgroup">${users === null ? SKEL : users.length ? users.map(userRow).join('') : `<div class="empty">${uq ? 'No user found' : 'No suspended or banned users. Search a username above.'}</div>`}</div>`;
    } else if (tab === 'ow') {
      body = !stats ? SKEL : `<h4 class="mh">📊 App stats</h4><div class="sgrid">${statBox(stats.users, 'Users')}${statBox(stats.active_24h, 'Active today')}${statBox(stats.new_24h, 'New today')}${statBox(stats.photos, 'Media posts')}${statBox(stats.videos + stats.shorts, 'Videos + shorts')}${statBox(stats.messages, 'Messages')}${statBox(stats.servers, 'Servers')}${statBox(stats.reports_open, 'Open reports')}${statBox(stats.reports_total, 'All reports')}${statBox(stats.suspended, 'Suspended')}${statBox(stats.banned_n, 'Banned')}${statBox(stats.elders, 'Elders')}</div>
        <h4 class="mh">📢 Announcement for everyone</h4><div class="pcard"><textarea class="in" id="anntext" rows="3" maxlength="300" placeholder="Write a message every user will see at the top">${esc(S.ann?.text || '')}</textarea><div style="display:flex;gap:8px;margin-top:8px"><button class="btn sm" id="annpost">📢 Post</button>${S.ann ? '<button class="btn sm sec" id="annclear">Remove</button>' : ''}</div></div>
        <h4 class="mh">🛡️ Elders</h4><div class="mgroup">${staff.filter(u => u.role === 'elder').map(userRow).join('') || '<div class="empty" style="padding:14px">No Elders yet. Go to Users, search someone and tap “Make Elder”.</div>'}</div>${rcMailCardHtml()}`;
    } else if (tab === 'lg') {
      const ACT = { warn: '⚠️ warned', suspend: '⛔ suspended', unsuspend: '✅ unsuspended', ban: '🔨 banned', unban: '✅ unbanned', make_elder: '🛡️ made Elder', remove_elder: '➖ removed Elder', verify: '✔ verified', unverify: '✖ removed tick from', announce: '📢 posted announcement', clear_announcement: '📢 removed announcement', remove_message: '🗑 removed a message of', remove_post: '🗑 removed a post of', remove_comment: '🗑 removed a comment of', remove_server: '🗑 deleted a server of', remove_channel: '🗑 deleted a channel', close_report: '✓ closed a report', reopen_report: '↩ reopened a report', reset_code: '🔑 made a reset code for', password_reset: '🔑 reset their password' };
      body = !log ? SKEL : log.length ? `<div class="mgroup">${log.map(l => `<div class="mlog"><div><b>@${esc(l.actor_name || '?')}</b>${l.actor_role === 'owner' ? ' 👑' : l.actor_role === 'elder' ? ' 🛡️' : ''} ${ACT[l.action] || esc(l.action)} ${l.target_name ? '<b>@' + esc(l.target_name) + '</b>' : ''}</div>${l.detail ? `<small>${esc(l.detail)}</small>` : ''}<small class="dim">${esc(timeLong(l.created_at))}</small></div>`).join('')}</div>` : '<div class="empty">No actions yet.</div>';
    }
    scr.innerHTML = `<div class="shead"><button class="back" id="aback" aria-label="Back">${IC.back}</button><span class="ttl"><b>Elders Panel</b><small>${owner ? '👑 Owner' : '🛡️ Elder'} · only staff see this</small></span><button class="iconbtn" id="arel" aria-label="Refresh">${IC.refresh || '⟳'}</button></div>
      <div class="seg" style="margin:10px 14px">${[['rp', `Reports${openN ? ` (${openN})` : ''}`], ['us', 'Users'], ...(owner ? [['ow', '👑 Owner'], ['lg', 'Log']] : [])].map(([k, l]) => `<button data-t="${k}" class="${tab === k ? 'on' : ''}">${l}</button>`).join('')}</div>
      <div class="scroll" id="ascroll" style="padding:0 14px 90px">${body}</div>`;
    $('#aback', scr).onclick = () => { closeScreen(scr); renderTab(); };
    $('#arel', scr).onclick = () => { users = tab === 'us' ? users : null; load(); };
    scr.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); load(); });
    scr.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { filt = b.dataset.f; draw(); });
    scr.querySelectorAll('[data-full]').forEach(b => b.onclick = () => window.open(b.dataset.full, '_blank'));
    scr.querySelectorAll('[data-res]').forEach(b => b.onclick = async () => { const [type, id, reopen] = b.dataset.res.split(':'); try { await api('/mod/resolve', { body: { type, id: +id, open: reopen === '1' } }); load(); } catch (x) { toast(x.message); } });
    scr.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { const [type, id, rt, rid] = b.dataset.rm.split(':'); modRemove(type, +id, load, { report_type: rt, report_id: +rid }); });
    scr.querySelectorAll('[data-act]').forEach(b => b.onclick = () => { const [uid, rt, rid] = b.dataset.act.split(':'); modUserSheet(+uid, { report_type: rt, report_id: +rid }, load); });
    scr.querySelectorAll('[data-u]').forEach(b => b.onclick = () => modUserSheet(+b.dataset.u, null, () => { users = null; load(); }));
    const q = $('#muq', scr); if (q) { q.oninput = () => { clearTimeout(q._t); q._t = setTimeout(async () => { uq = q.value.trim(); try { users = (await api(uq ? '/mod/users?q=' + encodeURIComponent(uq) : '/mod/users?f=restricted')).users; const pos = q.selectionStart; draw(); const nq = $('#muq', scr); nq.focus(); nq.setSelectionRange(pos, pos); } catch (x) { toast(x.message); } }, 300); }; }
    const ap = $('#annpost', scr); if (ap) ap.onclick = async () => { try { await api('/mod/announce', { body: { text: $('#anntext', scr).value } }); toast('Announcement posted 📢'); await sync(true); load(); } catch (x) { toast(x.message); } };
    const ac = $('#annclear', scr); if (ac) ac.onclick = async () => { try { await api('/mod/announce', { body: { text: '' } }); toast('Removed'); await sync(true); load(); } catch (x) { toast(x.message); } };
    if ($('#rcmail', scr)) rcWireMail(scr);
  };
  draw(); load();
}
function modRemove(type, id, after, rep = {}) {
  const label = { message: 'message', post: 'post / video', comment: 'comment', server: 'server', channel: 'channel' }[type] || type;
  const v = sheet(`<h2>🗑 Remove this ${label}?</h2><p class="sub">Everyone stops seeing it. This is saved in the action log.</p><label class="f" for="mrr">Reason (optional)</label><input class="in" id="mrr" maxlength="200" placeholder="e.g. violent video"><div class="err" id="mre"></div><button class="btn full danger" id="mrgo">Remove</button>`);
  $('#mrgo', v).onclick = async () => { try { await api('/mod/remove', { body: { type, id, reason: $('#mrr', v).value, ...rep } }); v.close(); toast('Removed 🗑'); after && after(); } catch (x) { $('#mre', v).textContent = x.message; } };
}
async function modUserSheet(uid, rep = null, after = null) {
  let d; try { d = await api('/mod/user/' + uid); } catch (x) { return toast(x.message); }
  const u = d.user; const owner = S.me.role === 'owner'; rep = rep || {};
  const ACTN = { warn: '⚠️ Warned', suspend: '⛔ Suspended', unsuspend: '✅ Unsuspended', ban: '🔨 Banned', unban: '✅ Unbanned', make_elder: '🛡️ Made Elder', remove_elder: '➖ Removed Elder', verify: '✔ Verified', unverify: '✖ Tick removed' };
  const lock = !d.can_act ? `<p class="note">${u.role === 'owner' ? '👑 This is the Owner. Nobody can take action on the Owner.' : u.id === S.me.id ? 'This is you.' : '🛡️ This is an Elder. Only the Owner can take action on Elders.'}</p>` : '';
  const v = sheet(`<div style="display:flex;align-items:center;gap:12px">${avatar(u, 56, false)}<div><h2 style="margin:0">${esc(u.display_name)}${rb(u)}</h2><div class="sub" style="margin:0">@${esc(u.username)} · ${d.reports} report${d.reports === 1 ? '' : 's'} · ${d.posts} post${d.posts === 1 ? '' : 's'}</div></div></div>
    ${u.banned ? `<div class="mstate ban">🔨 Banned${u.ban_reason ? ' — ' + esc(u.ban_reason) : ''}</div>` : ''}${u.susp_until ? `<div class="mstate sus">⛔ Suspended until ${esc(untilTxt(u.susp_until))}${u.susp_reason ? ' — ' + esc(u.susp_reason) : ''}</div>` : ''}
    ${lock}
    ${d.can_act ? `<label class="f" for="mreason">Reason / message</label><input class="in" id="mreason" maxlength="200" placeholder="e.g. blackmail in chat, violent video">
    <div class="mgroup">
      <button class="mitem" data-a="warn"><span style="font-size:18px">⚠️</span><span class="grow">Warn<br><small style="color:var(--dim)">They get a message from the Nexus Team</small></span></button>
      ${u.susp_until ? `<button class="mitem" data-a="unsuspend"><span style="font-size:18px">✅</span><span class="grow">Unsuspend now</span></button>` : `<div class="mitem" style="flex-wrap:wrap;gap:6px"><span style="font-size:18px">⛔</span><span class="grow">Suspend<br><small style="color:var(--dim)">No Media, Open Media, uploads or server messages. DMs still work.</small></span>
        <div class="mchips">${[[60, '1 hour'], [1440, '24 hours'], [4320, '3 days'], [10080, '7 days']].map(([m, l]) => `<button class="btn sm sec" data-sus="${m}">${l}</button>`).join('')}<button class="btn sm sec" data-sus="custom">Custom…</button></div></div>`}
      <button class="mitem" data-rcode="1"><span style="font-size:18px">🔑</span><span class="grow">Password reset code<br><small style="color:var(--dim)">For someone locked out. Check it's really them.</small></span></button>
      ${u.banned ? `<button class="mitem" data-a="unban"><span style="font-size:18px">✅</span><span class="grow">Unban</span></button>` : `<button class="mitem danger" data-a="ban"><span style="font-size:18px">🔨</span><span class="grow">Ban account<br><small style="color:var(--dim)">They cannot log in</small></span></button>`}
    </div>` : ''}
    ${owner && u.role !== 'owner' ? `<div class="mgroup"><button class="mitem" data-role="${u.role === 'elder' ? '' : 'elder'}"><span style="font-size:18px">🛡️</span><span class="grow">${u.role === 'elder' ? 'Remove Elder' : 'Make Elder'}</span></button>` : owner ? '<div class="mgroup">' : ''}
    ${owner ? `<button class="mitem" data-ver="${u.verified ? 0 : 1}">${TICK}<span class="grow">${u.verified ? 'Remove blue tick' : 'Give blue tick (verified)'}</span></button></div>` : ''}
    ${d.log.length ? `<h4 class="mh">History</h4><div class="mgroup">${d.log.map(l => `<div class="mlog"><div>${ACTN[l.action] || esc(l.action)} by <b>@${esc(l.actor_name || '?')}</b></div>${l.detail ? `<small>${esc(l.detail)}</small>` : ''}<small class="dim">${esc(timeLong(l.created_at))}</small></div>`).join('')}</div>` : ''}
    <div class="err" id="merr"></div>`);
  const err = t => { $('#merr', v).textContent = t; };
  const act = async (action, extra = {}) => {
    const reason = $('#mreason', v)?.value.trim() || '';
    if (action === 'warn' && reason.length < 2) return err('Write the warning message in the box first');
    if (action === 'ban' && !(await NXUI.confirm(`Ban @${u.username}? They will not be able to log in.`))) return;
    try { await api('/mod/act', { body: { user_id: u.id, action, reason, ...extra, ...rep } }); v.close(); toast({ warn: 'Warning sent ⚠️', suspend: 'Suspended ⛔', unsuspend: 'Unsuspended ✅', ban: 'Banned 🔨', unban: 'Unbanned ✅' }[action]); after && after(); }
    catch (x) { err(x.message); }
  };
  v.querySelectorAll('[data-a]').forEach(b => b.onclick = () => act(b.dataset.a));
  v.querySelectorAll('[data-rcode]').forEach(b => b.onclick = () => { v.close(); rcElderCode(u); });
  v.querySelectorAll('[data-sus]').forEach(b => b.onclick = async () => {
    if (b.dataset.sus !== 'custom') return act('suspend', { minutes: +b.dataset.sus });
    const n = (await NXUI.ask('Suspend for how long? Examples: 30m, 5h, 2d', '12h')); if (!n) return;
    const mm = String(n).trim().toLowerCase().match(/^(\d+(?:\.\d+)?)\s*(m|min|h|hr|hour|hours|d|day|days)?$/); if (!mm) return err('Write it like 30m, 5h or 2d');
    const mult = /^m/.test(mm[2] || 'h') ? 1 : /^d/.test(mm[2] || 'h') ? 1440 : 60; act('suspend', { minutes: Math.round(+mm[1] * mult) });
  });
  const rl = v.querySelector('[data-role]'); if (rl) rl.onclick = async () => { const role = rl.dataset.role; if (!(await NXUI.confirm(role ? `Make @${u.username} an Elder? They can see reports and suspend/ban normal users.` : `Remove @${u.username} from Elders?`))) return; try { await api('/mod/role', { body: { user_id: u.id, role } }); v.close(); toast(role ? 'Now an Elder 🛡️' : 'Elder removed'); after && after(); } catch (x) { err(x.message); } };
  const vr = v.querySelector('[data-ver]'); if (vr) vr.onclick = async () => { try { await api('/mod/verify', { body: { user_id: u.id, on: vr.dataset.ver === '1' } }); v.close(); toast(vr.dataset.ver === '1' ? 'Blue tick given ✔' : 'Tick removed'); after && after(); } catch (x) { err(x.message); } };
}
/* ---------- voice + video calls (1-to-1, friends only; WebRTC with signaling through Nexus) ---------- */
const ICE = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }, { urls: 'stun:stun.cloudflare.com:3478' }] };
const CALL = { id: null };
function callUI(state) {
  let el = $('#callscr');
  if (!el) { el = document.createElement('div'); el.id = 'callscr'; el.className = 'callscr'; app.appendChild(el); }
  const u = CALL.peer || {}; const vid = CALL.video;
  const myVid = !!CALL.stream && CALL.stream.getVideoTracks().length > 0;
  const spk = apkHasSpeaker();
  el.classList.toggle('isvideo', !!vid && state === 'active');
  const label = { calling: 'Calling…', ringing: (vid ? 'Incoming video call' : 'Incoming voice call'), connecting: 'Connecting…', active: CALL.t0 ? fmtSec((Date.now() - CALL.t0) / 1000) : '0:00' }[state] || '';
  const btn = (id, on, icon, lab) => `<div class="cbw"><button class="cb ${on ? 'on' : ''}" id="${id}" aria-label="${lab}">${icon}</button><small>${lab}</small></div>`;
  const ctrls = btn('cmute', CALL.muted, CALL.muted ? IC.micOff : IC.mic, CALL.muted ? 'Unmute' : 'Mute') +
    (spk ? btn('cspk', CALL.speaker, IC.speaker, 'Speaker') : '') +
    (myVid ? btn('ccam', CALL.camOff, CALL.camOff ? IC.camOff : IC.video, CALL.camOff ? 'Video off' : 'Video') + btn('cflip', false, IC.flip, 'Flip') : btn('cvidon', false, IC.camOff, 'Video')) +
    `<div class="cbw"><button class="cb red" id="cend" aria-label="End call">${IC.hang}</button><small>End</small></div>`;
  el.innerHTML = `<video id="rvid" class="rvid ${vid ? '' : 'hidden'}" autoplay playsinline></video><audio id="raud" autoplay></audio>
    <video id="lvid" class="lvid ${vid && myVid ? '' : 'hidden'}" autoplay playsinline muted></video>
    <div class="cinfo">${avatar({ ...u, status: 'offline' }, 104, false)}<h2>${esc(u.display_name || 'Friend')}</h2><p id="cstate">${label}</p></div>
    <div class="cbar ${state === 'ringing' ? '' : 'many'}">${state === 'ringing' ? `<button class="cb red" id="cdecl" aria-label="Decline">${IC.hang}</button><button class="cb green" id="cacc" aria-label="Accept">${vid ? IC.video : IC.phone}</button>` : ctrls}</div>`;
  const on = (id, f) => { const b = $('#' + id, el); if (b) b.onclick = f; };
  on('cacc', acceptCall); on('cdecl', () => hangup('decline')); on('cend', () => hangup('end'));
  on('cmute', toggleMute);
  on('cspk', toggleSpeaker);
  on('ccam', () => { CALL.camOff = !CALL.camOff; CALL.stream?.getVideoTracks().forEach(t => t.enabled = !CALL.camOff); callUI(CALL.state); });
  on('cflip', flipCamera);
  on('cvidon', videoOn);
  if (CALL.stream && vid && myVid) { const l = $('#lvid', el); l.srcObject = CALL.stream; }
  if (CALL.remote) { const r = $(vid ? '#rvid' : '#raud', el); r.srcObject = CALL.remote; if (vid) $('#raud', el).srcObject = null; }
  CALL.state = state;
  apkCallState();
}
function toggleMute() { if (!CALL.id) return; CALL.muted = !CALL.muted; CALL.stream?.getAudioTracks().forEach(t => t.enabled = !CALL.muted); callUI(CALL.state); }
function toggleSpeaker() { if (!CALL.id) return; CALL.speaker = !CALL.speaker; CALL.speakerSet = true; apkSpeaker(CALL.speaker); callUI(CALL.state); toast(CALL.speaker ? '🔊 Speaker on' : 'Speaker off', 1200); }
async function videoOn() {
  if (!CALL.stream || !CALL.pc || CALL.state !== 'active') return toast('Wait until the call connects');
  try {
    const ns = await navigator.mediaDevices.getUserMedia({ video: window.NX65 ? NX65.videoC(CALL.facing || 'user') : { facingMode: CALL.facing || 'user', width: { ideal: 640 }, height: { ideal: 480 } } });
    const nt = ns.getVideoTracks()[0]; if (!CALL.pc) { nt.stop(); return; }
    CALL.stream.addTrack(nt); CALL.pc.addTrack(nt, CALL.stream); if (window.NX65) NX65.hdTune(CALL.pc);
    CALL.video = true; CALL.camOff = false;
    if (!CALL.speakerSet) { CALL.speaker = true; apkSpeaker(true); }
    callUI(CALL.state);
    const pc = CALL.pc; const o = await pc.createOffer(); await pc.setLocalDescription(o); sig({ type: 'offer', sdp: pc.localDescription.sdp });
  } catch (e) { mediaErr(e, 'cam'); }
}
/* Android app bridge: background notifications, incoming calls, speaker */
function apkToken(t) { try { window.NexusAndroid && window.NexusAndroid.setToken && window.NexusAndroid.setToken(t || ''); } catch {} }
function apkHasSpeaker() { try { return !!(window.NexusAndroid && window.NexusAndroid.setSpeaker); } catch { return false; } }
function apkSpeaker(on) { try { window.NexusAndroid && window.NexusAndroid.setSpeaker && window.NexusAndroid.setSpeaker(!!on); } catch {} }
function apkCallState() { try { if (window.NexusAndroid && window.NexusAndroid.callState) window.NexusAndroid.callState(JSON.stringify(CALL.id ? { id: typeof CALL.id === 'number' ? CALL.id : 0, state: CALL.state || '', muted: !!CALL.muted, speaker: !!CALL.speaker, video: !!CALL.video, name: (CALL.peer && (CALL.peer.display_name || CALL.peer.username)) || 'Friend' } : { id: 0, state: 'idle' })); } catch {} }
window.nexusCallAction = function (a) { if (a === 'mute') toggleMute(); else if (a === 'speaker') toggleSpeaker(); else if (a === 'hangup' && CALL.id) hangup(CALL.state === 'ringing' ? 'decline' : 'end'); };
window.nexusIncoming = async function (id, answer, tries) {
  id = Number(id); tries = tries || 0; if (!id) return;
  if (!S.me || (!RT.up && tries < 8)) { if (tries < 40) setTimeout(() => window.nexusIncoming(id, answer, tries + 1), 500); return; }
  if (CALL.id === id) { if (answer && CALL.state === 'ringing') acceptCall(); return; }
  if (CALL.id) return;
  try {
    const d = await api(`/call/${id}/info`);
    if (!d.callee || d.state !== 'ringing') { toast(d.state === 'active' ? 'Call already answered' : d.state === 'declined' ? 'Call declined' : 'Missed call 📞'); return; }
    if (CALL.id) return;
    Object.assign(CALL, { id: d.call.id, peer: d.call.from, video: d.call.video, caller: false, muted: false, camOff: false, facing: 'user', queue: [], remote: null, speaker: !!d.call.video });
    apkInCall(true);
    if (answer) acceptCall();
    else { callUI('ringing'); tone('ring'); CALL.timeout = setTimeout(() => { if (CALL.state === 'ringing') endCallLocal(); }, 40000); }
  } catch (x) { toast(x.message); }
};
window.nexusOpenLink = function (link, tries) { tries = tries || 0; if (!S.me) { if (tries < 30) setTimeout(() => window.nexusOpenLink(link, tries + 1), 400); return; } try { openNotif({ link: String(link || '') }); } catch {} };
function tone(kind) {
  stopTone();
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)(); CALL.toneAc = ac;
    const beep = () => { const o = ac.createOscillator(), g = ac.createGain(); o.connect(g).connect(ac.destination); const t = ac.currentTime;
      if (kind === 'ring') { o.frequency.value = 660; g.gain.setValueAtTime(.0001, t); for (let i = 0; i < 4; i++) { g.gain.exponentialRampToValueAtTime(.25, t + i * .25 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i * .25 + .2); } o.start(t); o.stop(t + 1.1); }
      else { o.frequency.value = 440; g.gain.setValueAtTime(.08, t); g.gain.setValueAtTime(.0001, t + 1); o.start(t); o.stop(t + 1.05); } };
    beep(); CALL.toneT = setInterval(beep, kind === 'ring' ? 2000 : 3000);
    if (kind === 'ring' && navigator.vibrate) navigator.vibrate([400, 200, 400]);
  } catch {}
}
function stopTone() { clearInterval(CALL.toneT); CALL.toneAc?.close().catch(() => {}); CALL.toneAc = null; }
const IN_APK = /NexusApp/.test(navigator.userAgent) || !!window.NexusAndroid;
function mediaErr(e, what) {
  const n = (e && e.name) || '';
  const need = what === 'cam' ? 'camera' : what === 'both' ? 'microphone and camera' : 'microphone';
  let title = `Allow ${need}`, body;
  if (n === 'NotFoundError' || n === 'OverconstrainedError') { title = `No ${need} found`; body = `This phone did not give Nexus a ${need}. Check that it works in another app.`; }
  else if (n === 'NotReadableError' || n === 'AbortError') { title = `${need[0].toUpperCase() + need.slice(1)} is busy`; body = `Another app (like a phone call or camera app) is using the ${need}. Close it and try again.`; }
  else if (!window.isSecureContext) { body = 'Calls need the secure https:// link of Nexus.'; }
  else if (IN_APK) { body = `Nexus can't use your ${need}. Open Settings → Permissions and turn on Microphone${what !== 'mic' ? ' and Camera' : ''}.`; }
  else { body = `Your browser blocked the ${need}. Tap the 🔒 lock next to the address, then Permissions → allow Microphone${what !== 'mic' ? ' and Camera' : ''}. Or allow it in your phone's Settings for this browser.`; }
  const hasSettings = IN_APK && window.NexusAndroid && window.NexusAndroid.openSettings;
  const v = sheet(`<h2>${what === 'mic' ? '🎤' : '📷'} ${esc(title)}</h2><p class="sub">${esc(body)}</p>
    ${hasSettings && /^Allow/.test(title) ? '<button class="btn full" id="mopen">Open Settings</button>' : ''}<button class="btn full sec" data-close style="margin-top:8px">OK</button>`);
  const ob = v.querySelector('#mopen'); if (ob) ob.onclick = () => { try { window.NexusAndroid.openSettings(); } catch {} v.close(); };
  return v;
}
function apkInCall(on) { try { window.NexusAndroid && window.NexusAndroid.inCall && window.NexusAndroid.inCall(!!on); } catch {} }
async function maybeAskMediaPerms() {
  // In the Android app the system asks on launch; in a browser we ask once, nicely.
  if (IN_APK || localStorage.getItem('nx_permask') || !navigator.mediaDevices?.getUserMedia || !S.me) return;
  try { if (navigator.permissions) { const m = await navigator.permissions.query({ name: 'microphone' }); if (m.state === 'granted') return localStorage.setItem('nx_permask', '1'); } } catch {}
  if (document.querySelector('.veil')) return setTimeout(maybeAskMediaPerms, 4000);
  localStorage.setItem('nx_permask', '1');
  const v = sheet(`<h2>📞 Allow mic & camera</h2><p class="sub">Nexus needs your microphone for calls and voice messages, and your camera for video calls. Your browser will ask you next.</p>
    <button class="btn full" id="pmok">Allow</button><button class="btn full sec" data-close style="margin-top:8px">Later</button>`);
  v.querySelector('#pmok').onclick = async () => {
    v.close();
    let s = null;
    try { s = await navigator.mediaDevices.getUserMedia({ audio: true, video: true }); }
    catch (e) { try { s = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e2) { return mediaErr(e2, 'mic'); } }
    s.getTracks().forEach(t => t.stop()); toast('Mic & camera ready ✓');
  };
}
async function getMedia(video, facing = 'user') {
  if (video && window.NX55P) await NX55P.get(false); // v65: HD for a Plus caller
  return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true }, video: video ? (window.NX65 ? NX65.videoC(facing) : { facingMode: facing, width: { ideal: 640 }, height: { ideal: 480 } }) : false });
}
async function startCall(user, video) {
  if (CALL.id) return toast('You are already in a call');
  if (!navigator.mediaDevices?.getUserMedia || !window.RTCPeerConnection) return toast('Calls are not supported on this device');
  Object.assign(CALL, { id: 'pending', peer: user, video, caller: true, muted: false, camOff: false, facing: 'user', queue: [], remote: null, speaker: !!video }); apkSpeaker(!!video);
  callUI('calling'); apkInCall(true);
  try { CALL.stream = await getMedia(video); } catch (e) { endCallLocal(); return mediaErr(e, video ? 'both' : 'mic'); }
  if (!CALL.id) return endCallLocal();
  callUI('calling');
  try { const d = await api('/call/start', { body: { user_id: user.id, video } }); if (!CALL.id) { api(`/call/${d.call.id}/end`, { body: {} }).catch(() => {}); return; } CALL.id = d.call.id; }
  catch (x) { endCallLocal(); return toast(x.message); }
  tone('back');
  CALL.timeout = setTimeout(() => { if (CALL.state === 'calling') { toast('No answer'); hangup('end'); } }, 40000);
}
function onCallEvent(d) {
  if (d.action === 'ring') {
    if (CALL.id === d.call.id) return;
    if (CALL.id) { api(`/call/${d.call.id}/decline`, { body: {} }).catch(() => {}); return; }
    Object.assign(CALL, { id: d.call.id, peer: d.call.from, video: d.call.video, caller: false, muted: false, camOff: false, facing: 'user', queue: [], remote: null, speaker: !!d.call.video });
    callUI('ringing'); tone('ring'); apkInCall(true);
    CALL.timeout = setTimeout(() => { if (CALL.state === 'ringing') endCallLocal(); }, 40000);
    return;
  }
  if (d.id !== CALL.id) return;
  if (d.action === 'accepted' && CALL.caller) { stopTone(); clearTimeout(CALL.timeout); callUI('connecting'); makePeer(true); }
  else if (d.action === 'sig') onSignal(d.sig);
  else if (d.action === 'end') { const st = d.state; endCallLocal(); toast(st === 'declined' ? 'Call declined' : st === 'missed' ? 'Missed call' : 'Call ended'); }
}
async function acceptCall() {
  stopTone(); clearTimeout(CALL.timeout); const id = CALL.id;
  callUI('connecting');
  try { CALL.stream = await getMedia(CALL.video); } catch (e) { hangup('decline'); return mediaErr(e, CALL.video ? 'both' : 'mic'); }
  if (CALL.id !== id) return;
  apkSpeaker(!!CALL.speaker);
  callUI('connecting');
  makePeer(false);
  try { await api(`/call/${id}/accept`, { body: {} }); } catch (x) { toast(x.message); endCallLocal(); }
}
function sig(data) { const id = CALL.id; if (typeof id === 'number') api(`/call/${id}/signal`, { body: { sig: data } }).catch(() => {}); }
function makePeer(offer) {
  const pc = new RTCPeerConnection(ICE); CALL.pc = pc;
  CALL.stream.getTracks().forEach(t => pc.addTrack(t, CALL.stream)); if (window.NX65) NX65.hdTune(pc); // v65
  pc.onicecandidate = e => { if (e.candidate) sig({ type: 'ice', c: e.candidate.toJSON() }); };
  pc.ontrack = e => { CALL.remote = e.streams[0] || CALL.remote || new MediaStream([e.track]); if (e.track.kind === 'video' && !CALL.video) { CALL.video = true; if (!CALL.speakerSet) { CALL.speaker = true; apkSpeaker(true); } if (CALL.state === 'active') { callUI('active'); return; } } const r = $(CALL.video ? '#rvid' : '#raud'); if (r) r.srcObject = CALL.remote; };
  pc.onconnectionstatechange = () => {
    const s = pc.connectionState;
    if (s === 'connected' && CALL.state !== 'active') { CALL.t0 = Date.now(); apkSpeaker(!!CALL.speaker); callUI('active'); CALL.timer = setInterval(() => { const e = $('#cstate'); if (e) e.textContent = fmtSec((Date.now() - CALL.t0) / 1000); }, 1000); }
    if (s === 'connected') clearTimeout(CALL.dropT);
    if (s === 'failed') {
      // one ICE restart (helps when a phone switches Wi-Fi <-> mobile data); then give up with a clear message
      if (CALL.caller && !CALL.restarted && CALL.pc === pc) { CALL.restarted = true; try { pc.restartIce && pc.restartIce(); pc.createOffer({ iceRestart: true }).then(o => pc.setLocalDescription(o)).then(() => sig({ type: 'offer', sdp: pc.localDescription.sdp })).catch(() => {}); } catch {} }
      clearTimeout(CALL.dropT);
      CALL.dropT = setTimeout(() => { if (CALL.pc === pc && pc.connectionState !== 'connected') { toast('Call could not connect. One of you may be on mobile data that blocks calls — try Wi-Fi 📶', 4500); hangup('end'); } }, CALL.caller ? 12000 : 15000);
    }
  };
  if (offer) pc.createOffer().then(o => pc.setLocalDescription(o)).then(() => sig({ type: 'offer', sdp: pc.localDescription.sdp })).catch(() => hangup('end'));
  setTimeout(() => { if (CALL.pc === pc && pc.connectionState !== 'connected' && CALL.state === 'connecting') { toast('Call could not connect. One of you may be on mobile data that blocks calls — try Wi-Fi 📶', 4500); hangup('end'); } }, 30000);
}
async function onSignal(s) {
  const pc = CALL.pc;
  if (!pc) { CALL.queue.push(s); return; }
  try {
    if (s.type === 'offer') { if (pc.signalingState !== 'stable' && pc.signalingState !== 'have-remote-offer' && pc.remoteDescription) { try { await pc.setLocalDescription({ type: 'rollback' }); } catch {} } await pc.setRemoteDescription({ type: 'offer', sdp: s.sdp }); const ans = await pc.createAnswer(); await pc.setLocalDescription(ans); sig({ type: 'answer', sdp: pc.localDescription.sdp }); flushIce(); }
    else if (s.type === 'answer') { await pc.setRemoteDescription({ type: 'answer', sdp: s.sdp }); flushIce(); }
    else if (s.type === 'ice') { if (pc.remoteDescription) await pc.addIceCandidate(s.c); else CALL.queue.push(s); }
  } catch (e) { console.warn('signal', e); }
}
function flushIce() { const q = CALL.queue || []; CALL.queue = []; q.forEach(onSignal); }
setInterval(() => { if (CALL.pc && CALL.queue?.length) flushIce(); }, 500);
async function flipCamera() {
  if (!CALL.stream || !CALL.video) return;
  CALL.facing = CALL.facing === 'user' ? 'environment' : 'user';
  try {
    const ns = await navigator.mediaDevices.getUserMedia({ video: { facingMode: CALL.facing } }); const nt = ns.getVideoTracks()[0];
    const sender = CALL.pc?.getSenders().find(s => s.track && s.track.kind === 'video'); if (sender) await sender.replaceTrack(nt);
    CALL.stream.getVideoTracks().forEach(t => { CALL.stream.removeTrack(t); t.stop(); }); CALL.stream.addTrack(nt); nt.enabled = !CALL.camOff;
    const l = $('#lvid'); if (l) l.srcObject = CALL.stream;
  } catch { toast('Could not switch camera'); }
}
function hangup(kind) { const id = CALL.id; endCallLocal(); if (typeof id === 'number') api(`/call/${id}/${kind === 'decline' ? 'decline' : 'end'}`, { body: {} }).catch(() => {}); }
function endCallLocal() {
  stopTone(); clearTimeout(CALL.timeout); clearInterval(CALL.timer); clearTimeout(CALL.dropT); apkInCall(false);
  try { CALL.pc?.close(); } catch {} CALL.stream?.getTracks().forEach(t => t.stop());
  for (const k of Object.keys(CALL)) delete CALL[k]; CALL.id = null;
  $('#callscr')?.remove();
  apkCallState();
}
window.addEventListener('beforeunload', () => { if (typeof CALL.id === 'number') navigator.sendBeacon && fetch(`/api/call/${CALL.id}/end`, { method: 'POST', keepalive: true, headers: { authorization: 'Bearer ' + S.token, 'content-type': 'application/json' }, body: '{}' }); });

/* ---------- realtime: one live stream per phone (events arrive in well under a second) ---------- */
const RT = { since: 0, ctl: null, up: false, lastOk: 0, syncT: null, failN: 0 };
function syncSoon(ms = 250) { clearTimeout(RT.syncT); RT.syncT = setTimeout(() => sync(true), ms); }
async function streamLoop() {
  if (window.NXSB && typeof window.NXSB.startRealtime === 'function') {
    window.NXSB.startRealtime();
  }
}
function onEvent(ev, d) {
  if (ev === 'notif') { onNotif(d.n); return; }
  if (ev === 'mod') { sync(true); return; }
  if (ev === 'msg') {
    const m = d.m; const c = S.chat;
    if (c && c.id === m.conv_id) {
      if (d.u) c.users[d.u.id] = { ...(c.users[d.u.id] || {}), ...d.u };
      if (c.typing) delete c.typing[m.user_id];
      if (!c.msgs.some(x => x.id === m.id)) {
        let pend = d.cid ? c.msgs.findIndex(x => x.id === d.cid) : -1;
        if (pend < 0 && m.user_id === S.me.id) pend = c.msgs.findIndex(p => nxmSameAsPending(p, m));
        if (pend >= 0) c.msgs[pend] = m; else c.msgs.push(m);
        nxmSort(c);
        drawMessages(m.user_id === S.me.id);
        if (m.user_id !== S.me.id && document.visibilityState === 'visible') { markRead(c.id, m.id); if (m.kind !== 'system') ping(); }
      }
    } else if (m.user_id !== S.me.id && m.kind !== 'system') ping();
    // chat list: update locally, then refresh in the background
    const cv = S.convs.find(x => x.id === m.conv_id);
    if (cv) { cv.last = { id: m.id, body: m.body, image: !!m.image, kind: m.kind, meta: m.meta, user_id: m.user_id, name: d.u?.display_name || '', created_at: m.created_at }; if (m.user_id !== S.me.id && !(S.chat && S.chat.id === m.conv_id)) cv.unread = (cv.unread || 0) + 1; S.convs.sort((x, y) => (y.last?.id || 0) - (x.last?.id || 0)); refreshListUI(); }
    syncSoon(cv ? 1500 : 200);
  } else if (ev === 'del') {
    const c = S.chat; if (c && c.id === d.conv_id) { const m = c.msgs.find(x => x.id === d.id); if (m) { m.kind = 'deleted'; m.body = ''; m.image = ''; drawMessages(false); } }
  } else if (ev === 'seen') {
    const c = S.chat; if (c && c.id === d.conv_id && d.last > c.seen) { c.seen = d.last; drawMessages(false); }
  } else if (ev === 'typing') {
    const c = S.chat; if (c && c.id === d.conv_id) { c.typing[d.user_id] = { name: (c.conv && nickOf(c.conv, { id: d.user_id })) || d.name, at: Date.now() }; drawMessages(false); refreshChatHead(); setTimeout(() => { if (S.chat === c) { drawMessages(false); refreshChatHead(); } }, 4200); }
  } else if (ev === 'conv_set') {
    const cv = S.convs.find(x => x.id === d.conv_id); if (cv) cv.settings = d.settings;
    if (S.chat && S.chat.id === d.conv_id) { S.chat.settings = d.settings; drawChatFrame(); }
    refreshListUI();
  } else if (ev === 'call') onCallEvent(d);
  else if (ev === 'sync') syncSoon(100);
}
function refreshListUI() { if (S.tab === 'chat' && !S.chat && !document.querySelector('.veil')) { const m = $('#main'); if (m) renderChatTab(m); } navBadges(); }
function refreshChatHead() { if (S.chat && !S.chat.chan) { const ti = chatTitle(); const t = $('#cttl'); if (t) t.innerHTML = `<b>${esc(ti.t)}${cpref(S.chat.id).pin ? ' 🔒' : ''}</b><small>${esc(ti.s)}</small>`; } }
const readT = {};
function markRead(cid, last) { clearTimeout(readT[cid]); readT[cid] = setTimeout(() => api(`/conv/${cid}/read`, { body: { last } }).catch(() => {}), 150); }
let pingCtx = null, lastPing = 0;
function ping() { // soft notification sound for new messages
  if (Date.now() - lastPing < 1500 || CALL.id) return; lastPing = Date.now();
  try { pingCtx ||= new (window.AudioContext || window.webkitAudioContext)(); const o = pingCtx.createOscillator(), g = pingCtx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(880, pingCtx.currentTime); o.frequency.setValueAtTime(1320, pingCtx.currentTime + .08); g.gain.setValueAtTime(.0001, pingCtx.currentTime); g.gain.exponentialRampToValueAtTime(.12, pingCtx.currentTime + .02); g.gain.exponentialRampToValueAtTime(.0001, pingCtx.currentTime + .25); o.connect(g).connect(pingCtx.destination); o.start(); o.stop(pingCtx.currentTime + .3); } catch {}
}
async function loop() {
  // slow safety net: presence + unread counts; the live stream does the instant part
  if (document.visibilityState === 'visible' && S.token) { await sync(); if (S.chat && !RT.up) await loadMessages(false); }
  loopT = setTimeout(loop, RT.up ? 15000 : (S.chat ? 1500 : 3000));
}
let streamStarted = false;
function startLoop() { stopLoop(); sync(true); loopT = setTimeout(loop, 3000); if (!streamStarted) { streamStarted = true; streamLoop().finally(() => { streamStarted = false; }); } }
function stopLoop() { clearTimeout(loopT); loopT = null; RT.ctl?.abort(); try { window.NXSB?.stopRealtime?.(); } catch {} }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && S.token) { sync(true); if (S.chat) loadMessages(false); if (!streamStarted) startLoop(); } });
window.addEventListener('popstate', () => { if ($('.veil')) $('.veil').close(); else if (S.chat) closeChat(); });
boot();

window.nexusBack = function () {
  const v = document.querySelectorAll('.viewer, .pinpad'); if (v.length) { v[v.length - 1].remove(); return true; }
  const s = document.querySelectorAll('.veil'); if (s.length) { s[s.length - 1].close(); return true; }
  if (S.chat) { closeChat(); return true; }
  const scr = document.querySelector('.screen'); if (scr) { scr.remove(); renderTab(); return true; }
  if (S.tab !== 'chat') { S.tab = 'chat'; renderTab(); return true; }
  return false;
};

/* ---------- fx: micro-interactions (visual only) ---------- */
(function () {
  const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function burst(el) {
    if (RM || !el) return; const r = el.getBoundingClientRect(), a = document.getElementById('app').getBoundingClientRect();
    const box = document.createElement('div'); box.className = 'hburst'; box.style.left = (r.left - a.left + r.width / 2) + 'px'; box.style.top = (r.top - a.top + r.height / 2) + 'px';
    for (let i = 0; i < 8; i++) { const p = document.createElement('i'); p.style.setProperty('--a', (i * 45) + 'deg'); box.appendChild(p); }
    document.getElementById('app').appendChild(box); setTimeout(() => box.remove(), 700);
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-like],[data-sl],#vlike'); if (!b) return;
    const on = b.classList.contains('liked') || b.classList.contains('on') || b.innerHTML.indexOf('fill="#f23f43"') >= 0;
    if (!on) burst(b);
  }, true);
  document.addEventListener('dblclick', e => { const d = e.target.closest && e.target.closest('[data-dbl]'); if (d) burst(d); }, true);
})();

/* ===== batch 4: profiles, swipe-reply, download, online, add-by-username, mentions, notifications ===== */
const DLI = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>';
const BELL = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';
function hlMentions(html) { return String(html).replace(/(^|[\s>(])@([A-Za-z0-9_.]{2,30})/g, (all, pre, n) => `${pre}<span class="mtag${S.me && n.toLowerCase() === String(S.me.username).toLowerCase() ? ' me' : ''}">@${n}</span>`); }
function doDownload(src) {
  if (!src) return;
  const isData = src.startsWith('data:') || src.startsWith('blob:');
  const u = isData ? src : (src + (src.includes('?') ? '&' : '?') + 'dl=1');
  const fname = isData ? 'nexus-' + Date.now() + '.webp' : ('nexus-' + (src.split('/').pop().split('?')[0] || 'file'));
  if (!isData && window.NexusAndroid && window.NexusAndroid.download) { try { window.NexusAndroid.download(new URL(u, location.href).href, fname); return; } catch {} }
  const aEl = document.createElement('a'); aEl.href = u; aEl.download = fname; document.body.appendChild(aEl); aEl.click(); aEl.remove();
  toast('Saved ⬇️');
}
async function loadProfilePosts(uid, v) {
  const g = v.querySelector('#ppgrid'); if (!g) return;
  let posts = [];
  try { posts = (await api('/user/' + uid + '/posts?all=1')).posts || []; } catch (x) { g.innerHTML = `<div class="note" style="margin:8px 0">${esc(x.message)}</div>`; return; }
  if (!posts.length) { g.innerHTML = '<div class="note" style="margin:8px 0">No photos or videos yet.</div>'; return; }
  if (typeof ppCellHtml === 'function') { g.innerHTML = posts.map(ppCellHtml).join('').replace(/data-ppi=/g, 'data-pi='); g.querySelectorAll('[data-pi]').forEach(b => b.onclick = () => { const p = posts[+b.dataset.pi]; v.close(); ppOpenFromGrid(posts, p); }); return; }
  g.innerHTML = posts.map((p, i) => `<button class="ppcell" data-pi="${i}" aria-label="Open">${(p.kind === 'photo' ? p.media : p.thumb) ? `<img src="${esc(p.kind === 'photo' ? p.media : p.thumb)}" alt="" loading="lazy">` : '<span style="font-size:26px">🎬</span>'}${p.kind !== 'photo' ? `<span class="ppk">${p.kind === 'short' ? '⚡ Short' : '▶ Video'}</span>` : ''}</button>`).join('');
  g.querySelectorAll('[data-pi]').forEach(b => b.onclick = () => {
    const p = posts[+b.dataset.pi]; v.close();
    if (p.kind === 'photo') openPostSheet(p); else if (p.kind === 'short') openShorts(posts.filter(x => x.kind === 'short'), posts.filter(x => x.kind === 'short').indexOf(p)); else openVideo(p);
  });
}
/* swipe to reply */
function setReply(c, m) {
  const u = c.users[m.user_id] || {};
  const text = m.kind === 'voice' ? '🎤 Voice message' : m.kind === 'share' ? '📤 Shared post' : (m.body || (m.image ? '📷 Photo' : ''));
  S.replyTo = { cid: c.id, id: m.id, name: u.display_name || 'Someone', text: String(text).slice(0, 120) };
  const rb2 = $('#replybar'); if (!rb2) return;
  rb2.innerHTML = `<span class="rbi">↩</span><span class="rbt"><b>Replying to ${esc(S.replyTo.name)}</b><span>${esc(S.replyTo.text)}</span></span><button type="button" class="rbx" aria-label="Cancel reply">✕</button>`;
  rb2.classList.remove('hidden'); rb2.querySelector('.rbx').onclick = clearReply;
  $('#ctext')?.focus();
}
function clearReply() { S.replyTo = null; const r = $('#replybar'); if (r) { r.classList.add('hidden'); r.innerHTML = ''; } }
function bindSwipeReply(box, c) {
  box.querySelectorAll('.rquote[data-jump]').forEach(q => q.onclick = ev => {
    ev.stopPropagation(); const t = box.querySelector(`.msg[data-mid="${q.dataset.jump}"]`);
    if (!t) return toast('That message is further up');
    t.scrollIntoView({ block: 'center', behavior: 'smooth' }); t.classList.remove('flash'); void t.offsetWidth; t.classList.add('flash');
  });
  box.querySelectorAll('.msg[data-mid]').forEach(el => {
    if (el.classList.contains('sys') || el.classList.contains('pending') || el.classList.contains('del')) return;
    const m = c.msgs.find(x => String(x.id) === el.dataset.mid); if (!m || typeof m.id !== 'number') return;
    let x0 = 0, y0 = 0, dx = 0, on = false, locked = false;
    el.addEventListener('touchstart', e => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; dx = 0; on = true; locked = false; }, { passive: true });
    el.addEventListener('touchmove', e => {
      if (!on) return; const t = e.touches[0]; const ddx = t.clientX - x0, ddy = t.clientY - y0;
      if (!locked) { if (Math.abs(ddy) > 10 && Math.abs(ddy) > Math.abs(ddx)) { on = false; return; } if (Math.abs(ddx) > 10) locked = true; }
      // nx74: the message row no longer slides sideways (the whole chat screen looked like it slid). The swipe still counts: 55px to the right quotes the message.
      if (locked) { dx = Math.max(0, Math.min(80, ddx)); el.classList.toggle('swiping', dx > 55); }
    }, { passive: true });
    const end = () => { if (!on) return; on = false; el.classList.remove('swiping'); if (dx > 55) { navigator.vibrate?.(15); setReply(c, m); } dx = 0; };
    el.addEventListener('touchend', end); el.addEventListener('touchcancel', end);
    el.addEventListener('dblclick', e => { if (e.target.closest('a,button,img,audio,video')) return; setReply(c, m); });
  });
  bindMentionInput(c);
}
/* @mentions autocomplete in servers */
const memberCache = {};
function bindMentionInput(c) {
  const ta = $('#ctext'); if (!ta || ta._mb || !c.server) return; ta._mb = 1;
  const list = $('#mlist');
  ta.addEventListener('input', async () => {
    const pos = ta.selectionStart; const before = ta.value.slice(0, pos); const mm = before.match(/(^|\s)@([A-Za-z0-9_.]{0,30})$/);
    if (!mm) { list.classList.add('hidden'); return; }
    const sid = c.server.id;
    if (!memberCache[sid]) { try { const d = await api(`/server/${sid}/members`); memberCache[sid] = d.members || d.users || []; } catch { memberCache[sid] = []; } }
    const q = mm[2].toLowerCase();
    const ms = memberCache[sid].filter(u => u.id !== S.me.id && (u.username.toLowerCase().includes(q) || (u.display_name || '').toLowerCase().includes(q))).slice(0, 6);
    if (!ms.length) { list.classList.add('hidden'); return; }
    list.innerHTML = ms.map(u => `<button type="button" class="mopt" data-un="${esc(u.username)}">${avatar(u, 28, false)}<b>${esc(u.display_name)}</b><small>@${esc(u.username)}</small></button>`).join('');
    list.classList.remove('hidden');
    list.querySelectorAll('[data-un]').forEach(b => b.onmousedown = b.ontouchstart = ev => {
      ev.preventDefault(); const p2 = ta.selectionStart; const bf = ta.value.slice(0, p2).replace(/@([A-Za-z0-9_.]{0,30})$/, '@' + b.dataset.un + ' ');
      ta.value = bf + ta.value.slice(p2); ta.selectionStart = ta.selectionEnd = bf.length; list.classList.add('hidden'); ta.focus(); ta.oninput && ta.oninput();
    });
  });
  ta.addEventListener('blur', () => setTimeout(() => list.classList.add('hidden'), 200));
}
/* add friend by username */
function addByNameSheet() {
  const v = sheet(`<h3 style="margin:0 0 6px">Add friend</h3><p class="note" style="margin:0 0 10px">Type their username (or friend code). They must accept your request.</p>
    <label class="search" style="margin:0">@<input id="abn" placeholder="username" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Username"></label>
    <div id="abns" class="note" style="min-height:22px;margin:8px 2px"></div><button class="btn full" id="abngo">Send friend request</button>`);
  const inp = v.querySelector('#abn'), st = v.querySelector('#abns'); let seq = 0, found = false;
  inp.focus();
  inp.oninput = async () => {
    const q = inp.value.trim().replace(/^@/, ''); const my = ++seq; found = false;
    if (q.length < 3) { st.textContent = ''; return; }
    try {
      const d = await api('/username/suggest?name=' + encodeURIComponent(q) + '&u=' + encodeURIComponent(q)); if (my !== seq) return;
      if (d.check && !d.check.available) { found = true; st.innerHTML = `✅ <b>@${esc(q)}</b> is on Nexus`; }
      else st.innerHTML = `❌ No one with that username yet`;
    } catch { st.textContent = ''; }
  };
  v.querySelector('#abngo').onclick = async () => {
    const q = inp.value.trim().replace(/^@/, ''); if (!q) return;
    try { const r = await api('/friends/add', { body: { query: q } }); v.close(); toast(r.msg); refreshFriendsIfOpen(); } catch (x) { st.innerHTML = '⚠️ ' + esc(x.message); }
  };
}
/* notifications */
S.notifs = S.notifs || []; S.nUnread = 0;
const NICON = { msg: '💬', friend: '🤝', mention: '@', like: '❤️', call: '📞' };
async function loadNotifs() { try { const d = await api('/notifs'); S.notifs = d.notifs; S.nUnread = d.unread; paintBell(); } catch {} }
function paintBell() { document.querySelectorAll('.bellbtn .badge').forEach(b => b.remove()); if (S.nUnread) document.querySelectorAll('.bellbtn').forEach(b => b.insertAdjacentHTML('beforeend', `<span class="badge">${S.nUnread > 99 ? '99+' : S.nUnread}</span>`)); }
function addBell() {
  document.querySelectorAll('#main .phead').forEach(h => { if (h.querySelector('.bellbtn')) return; const b = document.createElement('button'); b.className = 'iconbtn bellbtn'; b.setAttribute('aria-label', 'Notifications'); b.innerHTML = BELL; b.onclick = notifSheet; h.appendChild(b); });
  paintBell();
}
function onNotif(n) {
  if (!n) return; S.notifs.unshift(n); S.nUnread++; paintBell();
  const inThisChat = S.chat && n.link === 'conv:' + S.chat.id && document.visibilityState === 'visible';
  if (n.type === 'mention' && !inThisChat) toast('@ ' + n.title);
  if (!inThisChat && n.type !== 'call' && 'Notification' in window && Notification.permission === 'granted' && document.visibilityState !== 'visible') {
    if (typeof nxpNotify === 'function') nxpNotify(n); else { try { const nn = new Notification(n.title, { body: n.body || '', icon: 'icon-192.png', tag: 'nx' + n.id }); nn.onclick = () => { window.focus(); openNotif(n); nn.close(); }; } catch {} }
  }
}
function openNotif(n) {
  const l = n.link || '';
  if (l.startsWith('conv:')) openChat(+l.slice(5));
  else if (l === 'friends') { closeChat(true); S.tab = 'friends'; renderTab(); }
  else if (n.actor) profileSheet(n.actor);
}
function notifSheet() {
  const perm = 'Notification' in window ? Notification.permission : 'unsupported';
  const v = sheet(`<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><h3 style="margin:0;flex:1">Notifications</h3>${S.nUnread ? '<button class="btn sm sec" id="nread">Mark all read</button>' : ''}</div>
    ${perm === 'default' ? '<button class="btn full" id="nperm" style="margin-bottom:10px">🔔 Turn on alerts</button>' : ''}
    <div class="nlist">${S.notifs.length ? S.notifs.map((n, i) => `<button class="nrow ${n.seen ? '' : 'unseen'}" data-ni="${i}"><span class="nic">${n.avatar !== undefined && n.actor ? avatar({ id: 0, avatar: n.avatar }, 40, false) : ''}<i>${NICON[n.type] || '🔔'}</i></span><span class="nt"><b>${esc(n.title)}</b>${n.body ? `<small>${esc(n.body)}</small>` : ''}<small class="nago">${ago(n.created_at)}</small></span></button>`).join('') : '<div class="empty"><div class="big">🔔</div>No notifications yet</div>'}</div>`);
  v.querySelectorAll('[data-ni]').forEach(b => b.onclick = () => { v.close(); openNotif(S.notifs[+b.dataset.ni]); });
  const pb = v.querySelector('#nperm'); if (pb) pb.onclick = async () => { try { const r = await Notification.requestPermission(); toast(r === 'granted' ? 'Alerts on 🔔' : 'Alerts are off'); pb.remove(); } catch {} };
  const rd = v.querySelector('#nread'); if (rd) rd.onclick = () => markNotifsRead(v);
  if (S.nUnread) setTimeout(() => markNotifsRead(), 1500);
}
async function markNotifsRead() { try { await api('/notifs/read', { body: {} }); S.notifs.forEach(n => n.seen = 1); S.nUnread = 0; paintBell(); } catch {} }
/* global taps: profile pictures anywhere, downloads, add-by-name */
document.addEventListener('click', e => {
  const dl = e.target.closest('[data-dl]');
  if (dl) { e.preventDefault(); e.stopPropagation(); doDownload(dl.dataset.dl); return; }
  if (e.target.closest('[data-act=addByName]')) { e.preventDefault(); e.stopPropagation(); addByNameSheet(); return; }
  const ow = e.target.closest('[data-pvo]');
  if (ow && e.target.closest('.av') && +ow.dataset.pvo) { e.preventDefault(); e.stopPropagation(); profileSheet(+ow.dataset.pvo); return; }
  const av = e.target.closest('.av[data-pv]');
  if (!av || e.target.closest('#msgs, nav, .prof-av, .dcard, .nrow, .mopt, .dmintro, .sbar, .sv, .vcr')) return;
  const id = +av.dataset.pv; if (!id || !S.me || id === S.me.id) return;
  e.preventDefault(); e.stopPropagation(); profileSheet(id);
}, true);
(function () {
  const _rt = renderTab;
  renderTab = function () { const r = _rt.apply(this, arguments); setTimeout(addBell, 0); setTimeout(addBell, 500); return r; };
  const _rp = renderPanel;
  renderPanel = function () { const r = _rp.apply(this, arguments); setTimeout(addBell, 0); return r; };
  setInterval(() => { if (S.me) addBell(); }, 3000);
  let first = true;
  setInterval(() => { if (S.me && first) { first = false; loadNotifs(); } }, 1000);
  setInterval(() => { if (S.me) loadNotifs(); }, 90000);
  document.addEventListener('visibilitychange', () => { if (S.me && document.visibilityState === 'visible') loadNotifs(); });
})();
