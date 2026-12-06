
'use strict';
/* ================= Nexus 3.1: PROFILE + EDIT PROFILE + SHOP (globals NXPS / nxps*) ================= */
(function () { const s = document.createElement('style'); s.textContent = `
/* ===== v3.1 Profile + Shop (nxps*) ===== */
.nxps-deco{position:absolute;inset:-18%;pointer-events:none;z-index:3;border-radius:50%}
.nxps-deco i{position:absolute;font-style:normal;line-height:1;pointer-events:none}
.nxps-deco[data-d=deco_flames]::before{content:"";position:absolute;inset:9%;border-radius:50%;padding:7%;background:conic-gradient(from 0deg,#ef4444,#f97316,#facc15,#f97316,#ef4444,#f97316,#facc15,#ef4444);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:nxpsspin 2.2s linear infinite,nxpsflick .35s ease-in-out infinite alternate;filter:blur(.6px) drop-shadow(0 0 6px #f97316)}
.nxps-deco[data-d=deco_flames] i{width:16%;height:24%;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:radial-gradient(circle at 50% 75%,#fef08a,#f97316 45%,#ef444400 72%);animation:nxpsflame 1s ease-in infinite;transform-origin:50% 100%}
@keyframes nxpsflame{0%{transform:translateY(0) scale(1);opacity:1}100%{transform:translateY(-55%) scale(.4);opacity:0}}
@keyframes nxpsflick{to{filter:blur(1px) drop-shadow(0 0 10px #facc15)}}
@keyframes nxpsspin{to{transform:rotate(360deg)}}
.nxps-deco[data-d=deco_sparkle] i{color:#fde68a;font-size:1em;text-shadow:0 0 6px #fff,0 0 12px #facc15;animation:nxpstw 1.6s ease-in-out infinite}
@keyframes nxpstw{0%,100%{opacity:.15;transform:scale(.5) rotate(0)}50%{opacity:1;transform:scale(1.2) rotate(45deg)}}
.nxps-deco[data-d^=deco_neon]::before{content:"";position:absolute;inset:11%;border-radius:50%;border:3px solid var(--nc,#22D3EE);box-shadow:0 0 8px var(--nc,#22D3EE),0 0 18px var(--nc,#22D3EE),inset 0 0 8px var(--nc,#22D3EE);animation:nxpsneon 2.4s steps(1) infinite}
.nxps-deco[data-d^=deco_neon]::after{content:"";position:absolute;inset:4%;border-radius:50%;border:1.5px dashed var(--nc,#22D3EE);opacity:.7;animation:nxpsspin 6s linear infinite}
@keyframes nxpsneon{0%,100%{opacity:1}42%{opacity:.35}44%{opacity:1}47%{opacity:.5}49%{opacity:1}}
.nxps-deco[data-d=deco_flowers] i{font-size:1.05em;animation:nxpssway 2.6s ease-in-out infinite;filter:drop-shadow(0 2px 2px #0007)}
@keyframes nxpssway{50%{transform:rotate(14deg) scale(1.08)}}
.nxps-deco[data-d=deco_snow]::before{content:"";position:absolute;inset:10%;border-radius:50%;box-shadow:0 0 0 2px #e0f2fe99,0 0 14px #7dd3fc}
.nxps-deco[data-d=deco_snow] i{color:#e0f2fe;font-size:.85em;text-shadow:0 0 6px #7dd3fc;animation:nxpssnow 3s linear infinite}
@keyframes nxpssnow{0%{transform:translateY(-30%) rotate(0);opacity:0}20%{opacity:1}100%{transform:translateY(220%) rotate(180deg);opacity:0}}
.nxps-deco[data-d=deco_galaxy]::before{content:"";position:absolute;inset:8%;border-radius:50%;padding:6%;background:conic-gradient(#8B5CF6,#1e1b4b,#EC4899,#22D3EE,#1e1b4b,#8B5CF6);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:nxpsspin 5s linear infinite;filter:drop-shadow(0 0 8px #a78bfa)}
.nxps-deco[data-d=deco_galaxy] i{inset:0;border-radius:50%;animation:nxpsspin var(--od,4s) linear infinite}
.nxps-deco[data-d=deco_galaxy] i::after{content:"";position:absolute;top:2%;left:50%;width:var(--ps,12%);height:var(--ps,12%);border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff,var(--pc,#f472b6) 60%,#0000 72%);box-shadow:0 0 8px var(--pc,#f472b6)}
/* profile effects */
.nxps-fx{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:6;border-radius:inherit;animation:nxpsfxoff .9s ease 5.2s forwards}
.nxps-fx.loop{animation:none}
@keyframes nxpsfxoff{to{opacity:0;visibility:hidden}}
.nxps-fx i{position:absolute;display:block;font-style:normal}
.nxps-fx[data-e=fx_confetti] i{top:-6%;width:7px;height:11px;border-radius:2px;animation:nxpsconf var(--d,3s) linear var(--dl,0s) infinite}
@keyframes nxpsconf{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(var(--fall,700px)) translateX(var(--dx,20px)) rotate(720deg)}}
.nxps-fx[data-e=fx_stars] i{width:90px;height:2px;border-radius:2px;background:linear-gradient(90deg,#fff,#c4b5fd88,transparent);transform:rotate(-35deg);animation:nxpsshoot var(--d,2.2s) ease-in var(--dl,0s) infinite;opacity:0;filter:drop-shadow(0 0 4px #fff)}
.nxps-fx[data-e=fx_stars]::before{content:"";position:absolute;inset:0;background-image:radial-gradient(1.5px 1.5px at 15% 20%,#fff,transparent),radial-gradient(1.5px 1.5px at 75% 12%,#fff,transparent),radial-gradient(1px 1px at 40% 40%,#fff,transparent),radial-gradient(1.5px 1.5px at 88% 45%,#fde68a,transparent),radial-gradient(1px 1px at 25% 65%,#fff,transparent),radial-gradient(1.5px 1.5px at 60% 80%,#c4b5fd,transparent);animation:nxpstwk 2s ease-in-out infinite}
@keyframes nxpstwk{50%{opacity:.4}}
@keyframes nxpsshoot{0%{transform:translate(0,0) rotate(-35deg);opacity:0}10%{opacity:1}70%{opacity:1}100%{transform:translate(-260px,190px) rotate(-35deg);opacity:0}}
.nxps-fx[data-e=fx_rain]{background:linear-gradient(#1e3a8a22,#0f172a33)}
.nxps-fx[data-e=fx_rain] i{top:-12%;width:1.5px;height:22px;background:linear-gradient(transparent,#bfdbfe);border-radius:2px;animation:nxpsrain var(--d,.8s) linear var(--dl,0s) infinite;opacity:.8}
@keyframes nxpsrain{to{transform:translateY(var(--fall,700px)) translateX(-30px)}}
.nxps-fx[data-e=fx_petals] i{top:-6%;width:12px;height:12px;border-radius:0 100% 0 100%;background:linear-gradient(135deg,#fbcfe8,#f472b6);animation:nxpspetal var(--d,5s) ease-in-out var(--dl,0s) infinite;opacity:.95}
@keyframes nxpspetal{0%{transform:translate(0,0) rotate(0)}25%{transform:translate(28px,calc(var(--fall,700px)*.25)) rotate(90deg)}50%{transform:translate(-10px,calc(var(--fall,700px)*.5)) rotate(180deg)}75%{transform:translate(30px,calc(var(--fall,700px)*.75)) rotate(270deg)}100%{transform:translate(0,var(--fall,700px)) rotate(360deg)}}
.nxps-fx[data-e=fx_glitch]{mix-blend-mode:screen}
.nxps-fx[data-e=fx_glitch]::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,#ffffff0d 0 1px,transparent 1px 3px);animation:nxpsscan 6s linear infinite}
.nxps-fx[data-e=fx_glitch] i{left:0;right:0;height:var(--h,14px);background:linear-gradient(90deg,#22d3ee66,#ec489966 50%,#a3e63566);animation:nxpsgl var(--d,1.4s) steps(2) var(--dl,0s) infinite;opacity:0}
@keyframes nxpsgl{0%,60%{opacity:0;transform:translateX(0)}62%{opacity:1;transform:translateX(-12px)}70%{opacity:.8;transform:translateX(16px)}78%{opacity:0}}
@keyframes nxpsscan{to{background-position:0 300px}}
.nxps-fx[data-e=fx_aurora] i{top:-20%;width:90%;height:55%;border-radius:50%;filter:blur(26px);opacity:.55;animation:nxpsaur var(--d,7s) ease-in-out var(--dl,0s) infinite alternate}
@keyframes nxpsaur{0%{transform:translateX(-30%) scaleY(.8)}100%{transform:translateX(30%) scaleY(1.2)}}
@media (prefers-reduced-motion:reduce){.nxps-deco *,.nxps-deco::before,.nxps-deco::after,.nxps-fx i{animation-duration:6s!important}}
/* card (live preview / what others see / shop preview) */
.nxps-card{position:relative;border-radius:22px;overflow:hidden;background:#17161f;border:1px solid #ffffff14;color:var(--text,#fff);text-align:left}
.nxps-card .nxbn{height:92px;position:relative;background-size:cover;background-position:center}
.nxps-card .nxbn .pbbg{position:absolute;inset:0}
.nxps-card .nxavw{position:absolute;left:14px;top:46px;border-radius:50%;border:5px solid #17161f;z-index:4;background:#17161f}
.nxps-card .nxavw .av::after{display:none}
.nxps-card .nxnb{position:absolute;left:96px;top:100px;max-width:calc(100% - 110px);background:#ffffff14;border:1px solid #ffffff1c;border-radius:14px;padding:5px 10px;font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;z-index:5}
.nxps-card .nxnb::before{content:"";position:absolute;left:-5px;top:9px;width:8px;height:8px;border-radius:50%;background:inherit;border:inherit}
.nxps-card .nxcb{padding:48px 14px 14px}
.nxps-card .nxcb h3{margin:0;font-size:19px;font-family:"Space Grotesk",sans-serif;display:flex;align-items:center;gap:6px}
.nxps-card .nxcb .nxun{color:var(--muted,#aaa);font-size:13px;font-weight:600;margin-top:2px}
.nxps-bdg{display:flex;gap:5px;flex-wrap:wrap;margin-top:8px}
.nxps-bdg span{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:800;padding:3px 8px;border-radius:999px;background:#ffffff0d;border:1px solid}
.nxps-card .nxsec{margin-top:10px;font-size:13.5px;line-height:1.4}
.nxps-card .nxsec small{display:block;color:var(--dim,#888);font-weight:800;font-size:11px;text-transform:uppercase;letter-spacing:.05em;margin-bottom:2px}
.nxps-card .nxchips{display:flex;flex-wrap:wrap;gap:5px}.nxps-card .nxchips span{font-size:12px;padding:3px 9px;border-radius:999px;background:#8b5cf622;border:1px solid #8b5cf655;font-weight:700}
.nxps-card .nxbub{margin-top:10px;display:flex;justify-content:flex-end}
/* own profile additions */
.nxps-pron{color:var(--muted)}
.nxps-actrow{display:flex;gap:8px;margin-top:14px}.nxps-actrow .btn{flex:1;margin:0!important}
.nxps-eye{flex:none!important;width:48px;padding:0!important;display:inline-flex;align-items:center;justify-content:center;font-size:20px}
.nxps-wishgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.nxps-lock{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--dim);font-weight:700;margin:12px 2px 2px}
.nxps-act{display:flex;gap:10px;align-items:center;padding:10px 4px;border-bottom:1px solid #ffffff0d;font-size:14px}.nxps-act .e{width:36px;height:36px;border-radius:12px;background:#ffffff10;display:flex;align-items:center;justify-content:center;font-size:18px;flex:none}.nxps-act small{color:var(--dim);display:block}
/* full screens */
.nxps-scr{position:fixed;inset:0;z-index:126;background:radial-gradient(120% 50% at 50% 0%,#24133f 0%,#0B0B10 65%);color:#fff;display:flex;flex-direction:column;animation:pbin .22s ease}
.nxps-scr .nxhd{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 12px 8px}
.nxps-scr .nxhd b{flex:1;font-size:19px;font-family:"Space Grotesk",sans-serif;text-align:center}
.nxps-scr .nxhd .ib{width:40px;height:40px;border-radius:50%;border:1px solid #ffffff22;background:#ffffff10;color:#fff;font-size:17px;display:inline-flex;align-items:center;justify-content:center;flex:none}
.nxps-scr .nxhd .sv{border:0;border-radius:14px;padding:9px 16px;font-weight:800;background:linear-gradient(135deg,#8B5CF6,#EC4899);color:#fff}
.nxps-scr .nxhd .sv[disabled]{opacity:.45}
.nxps-scr .nxbd{flex:1;overflow:auto;padding:4px 14px calc(env(safe-area-inset-bottom,0px) + 30px)}
.nxps-tabs{display:flex;background:#ffffff0d;border-radius:14px;padding:4px;margin:4px 0 12px}
.nxps-tabs button{flex:1;border:0;background:none;color:#ffffffaa;font-weight:800;padding:9px;border-radius:11px;font-size:13.5px}
.nxps-tabs button.on{background:#ffffff1c;color:#fff}
.nxps-f{margin-top:16px}
.nxps-f>label,.nxps-f>.lb{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:#ffffff99;margin-bottom:6px}
.nxps-f .in{width:100%;box-sizing:border-box}
.nxps-f textarea.in{min-height:84px;resize:none}
.nxps-cnt{font-size:11px;color:#ffffff77;text-align:right;margin-top:3px}
.nxps-row{display:flex;align-items:center;gap:10px;padding:12px;border-radius:16px;background:#ffffff0c;border:1px solid #ffffff12}
.nxps-row .grow{flex:1;min-width:0;font-weight:700}
.nxps-row .grow small{display:block;color:#ffffff88;font-weight:600}
.nxps-sw{width:44px;height:44px;border-radius:12px;flex:none;background-size:cover;background-position:center;border:2px solid #ffffff33}
.nxps-pen{width:38px;height:38px;border-radius:50%;border:0;background:#ffffff1a;color:#fff;font-size:16px;flex:none}
.nxps-pick{display:flex;gap:10px;overflow-x:auto;padding:4px 2px 6px;scrollbar-width:none}.nxps-pick::-webkit-scrollbar{display:none}
.nxps-pick button{flex:none;width:74px;height:84px;border-radius:16px;border:2px solid #ffffff14;background:#ffffff0a;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font-size:10.5px;font-weight:700;position:relative;overflow:hidden;padding:4px}
.nxps-pick button.on{border-color:#a78bfa;box-shadow:0 0 0 2px #a78bfa55}
.nxps-pick .mini{width:40px;height:40px;position:relative;display:flex;align-items:center;justify-content:center}
.nxps-pick .shopb{border-style:dashed;color:#fde68a}
.nxps-bsel{display:flex;flex-wrap:wrap;gap:7px}.nxps-bsel button{border:1.5px solid #ffffff22;background:#ffffff0a;color:#fff;border-radius:999px;padding:7px 11px;font-weight:800;font-size:12.5px}.nxps-bsel button.on{background:#8b5cf633;border-color:#a78bfa}
.nxps-dlg{position:fixed;inset:0;z-index:200;background:#000a;display:flex;align-items:center;justify-content:center;padding:24px;animation:fade .15s}
.nxps-dlg>div{width:100%;max-width:330px;background:#1b1a26;border:1px solid #ffffff1c;border-radius:22px;padding:20px;text-align:center;color:#fff}
.nxps-dlg h3{margin:0 0 6px;font-size:18px}.nxps-dlg p{margin:0 0 16px;color:#ffffffaa;font-size:14px}
.nxps-dlg button{width:100%;border:0;border-radius:14px;padding:12px;font-weight:800;font-size:15px;margin-top:8px}
.nxps-dlg .dang{background:#ef4444;color:#fff}.nxps-dlg .keep{background:#ffffff14;color:#fff}
/* colour picker */
.nxps-sv{position:relative;height:180px;border-radius:16px;touch-action:none;background:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent);margin-top:8px}
.nxps-sv .k,.nxps-hue .k{position:absolute;width:22px;height:22px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 1px #0006,0 2px 6px #0008;transform:translate(-50%,-50%);pointer-events:none}
.nxps-hue{position:relative;height:22px;border-radius:12px;margin:16px 0 12px;touch-action:none;background:linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)}
.nxps-hue .k{top:50%}
.nxps-hex{display:flex;align-items:center;gap:10px}.nxps-hex .nxsw{width:44px;height:44px;border-radius:12px;border:2px solid #ffffff33;flex:none}.nxps-hex input{flex:1;font-family:monospace;text-transform:uppercase}
/* shop */
.nxps-shop .nxhd b{text-align:left}
.nxps-car{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -14px;padding:0 14px 4px}.nxps-car::-webkit-scrollbar{display:none}
.nxps-slide{flex:none;width:calc(100% - 28px);scroll-snap-align:center;border-radius:24px;height:190px;position:relative;overflow:hidden;display:flex;align-items:flex-end;padding:16px;box-sizing:border-box;border:0;color:#fff;text-align:left}
.nxps-slide .nxt{position:relative;z-index:7}.nxps-slide .nxt small{display:block;font-weight:800;font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.85}.nxps-slide .nxt b{font-size:24px;font-family:"Space Grotesk",sans-serif;display:block}
.nxps-slide .nxt .nxpr{display:inline-flex;align-items:center;gap:5px;margin-top:6px;background:#0006;padding:5px 10px;border-radius:999px;font-weight:800;font-size:13px;color:#fde68a}
.nxps-slide .av-r{position:absolute;right:26px;top:36px;z-index:6}
.nxps-dots{display:flex;justify-content:center;gap:5px;margin:8px 0 2px}.nxps-dots i{width:6px;height:6px;border-radius:9px;background:#ffffff33}.nxps-dots i.on{width:18px;background:#fff}
.nxps-h{display:flex;align-items:center;justify-content:space-between;font-size:15px;font-weight:800;margin:20px 2px 10px;font-family:"Space Grotesk",sans-serif}.nxps-h small{color:#ffffff77;font-weight:700;font-size:12px;font-family:inherit}
.nxps-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.nxps-it{position:relative;border-radius:20px;background:#ffffff0c;border:1px solid #ffffff14;padding:10px;text-align:left;color:#fff;display:flex;flex-direction:column;gap:6px;overflow:hidden}
.nxps-it .nxpv{height:110px;border-radius:14px;background:radial-gradient(circle at 50% 40%,#ffffff12,#00000044);position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center}
.nxps-it b{font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nxps-it .nxpr{display:flex;align-items:center;gap:5px;font-weight:800;color:#fde68a;font-size:12.5px}
.nxps-it .nxpr s{color:#ffffff66;font-weight:600}
.nxps-it .own{color:#86efac;font-weight:800;font-size:12.5px}
.nxps-heart{position:absolute;top:14px;right:14px;z-index:8;width:32px;height:32px;border-radius:50%;border:0;background:#0008;color:#fff;font-size:15px;display:flex;align-items:center;justify-content:center}
.nxps-heart.on{color:#f43f5e}
.nxps-it .nxtag{position:absolute;top:14px;left:14px;z-index:8;font-size:10px;font-weight:900;background:#FACC15;color:#111;border-radius:7px;padding:2px 6px}
.nxps-bcard{grid-column:span 2}
.nxps-bcard .nxpv{height:130px}
.nxps-sheet{max-height:92%!important}
.nxps-sheet .nxps-card{margin:4px 0 12px}
.nxps-inc{display:flex;gap:8px;overflow-x:auto;padding:4px 0}
.nxps-inc button{flex:none;width:72px;height:72px;border-radius:16px;border:2px solid #ffffff1a;background:#ffffff0a;position:relative;overflow:hidden;color:#fff;font-size:26px}
.nxps-inc button.on{border-color:#a78bfa}
.nxps-var{display:flex;gap:10px;margin:6px 0}.nxps-var button{width:34px;height:34px;border-radius:50%;border:3px solid #ffffff22}.nxps-var button.on{border-color:#fff}
.nxps-buy{display:flex;gap:8px;margin-top:14px}
.nxps-buy .b1{flex:1;border:0;border-radius:16px;padding:14px;font-weight:900;font-size:15px;color:#1a1033;background:linear-gradient(135deg,#FDE68A,#FACC15);display:flex;align-items:center;justify-content:center;gap:7px}
.nxps-buy .b1.own{background:linear-gradient(135deg,#22C55E,#16A34A);color:#fff}
.nxps-buy .b1.eq{background:#ffffff1a;color:#fff}
.nxps-buy .b2{width:54px;border:0;border-radius:16px;background:#ffffff14;color:#fff;font-size:22px}
.nxps-mini{position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center}
.nxps-mini .mb{position:absolute;inset:0;border-radius:12px;overflow:hidden}

.veil.nxps-veil{z-index:150}
body .toast{z-index:300}
.nxps-card h3{color:#fff}
.nxps-scr .presets{display:flex;gap:8px;overflow-x:auto;flex-wrap:nowrap;scrollbar-width:none}.nxps-scr .presets button{flex:none;width:52px!important;height:52px!important;font-size:24px!important;aspect-ratio:auto}
`; document.head.appendChild(s); })();
const NXPS = { me: null, shop: null, played: {}, others: {} };
const NXPS_SLOTN = { deco: 'Avatar Decoration', effect: 'Profile Effect', ring: 'PFP Animation', frame: 'PFP Sticker', bubble: 'Message Animation', profile: 'Profile Banner Animation', nameplate: 'Nameplate', pfx: 'PFP Effect', pframe: 'Profile Frame' };
const nxpsR = (a, b) => a + Math.random() * (b - a);
function nxpsItems() { return (PB.me && PB.me.items) || []; }
function nxpsItem(id) { return nxpsItems().find(x => x.id === id) || null; }
function nxpsBundle(id) { return ((NXPS.shop && NXPS.shop.bundles) || []).find(x => x.id === id) || null; }
function nxpsOwned(id) { return !!(PB.me && PB.me.owned && PB.me.owned.includes(id)); }
async function nxpsLoadMe() { try { NXPS.me = await api('/ps/me'); } catch (e) {} return NXPS.me; }
async function nxpsLoadShop() { try { NXPS.shop = await api('/ps/shop'); } catch (e) {} return NXPS.shop; }
function nxpsWished(id) { return !!(NXPS.shop && NXPS.shop.wish.includes(id)) || !!(NXPS.me && NXPS.me.wish && NXPS.me.wish.includes(id)); }

/* ---------- avatar decorations + profile effects (markup) ---------- */
function nxpsDeco(id, size) {
  if (!id) return ''; const it = nxpsItem(id) || {}; let p = ''; const fs = Math.max(8, Math.round((size || 80) * .2));
  const ring = (n, f, a0 = -Math.PI / 2, a1 = Math.PI * 1.5) => { for (let k = 0; k < n; k++) { const a = a0 + (a1 - a0) * (k / (a1 - a0 >= Math.PI * 2 - .01 ? n : n - 1)); p += f(k, 50 + 43 * Math.cos(a), 50 + 43 * Math.sin(a)); } };
  if (id === 'deco_flames') ring(9, (k, x, y) => `<i style="left:${(x - 8).toFixed(1)}%;top:${(y - 16).toFixed(1)}%;animation-delay:${(k * .11).toFixed(2)}s"></i>`);
  else if (id === 'deco_sparkle') ring(7, (k, x, y) => `<i style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;margin:-.5em;animation-delay:${(k * .23).toFixed(2)}s;font-size:${k % 2 ? .7 : 1.05}em">✦</i>`);
  else if (id === 'deco_flowers') ring(7, (k, x, y) => `<i style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;margin:-.55em;animation-delay:${(k * .3).toFixed(2)}s">${['🌸', '🌼', '🌺', '🌷'][k % 4]}</i>`, Math.PI * .12, Math.PI * .88);
  else if (id === 'deco_snow') for (let k = 0; k < 9; k++) p += `<i style="left:${(12 + k * 9.5).toFixed(1)}%;top:${(k % 3) * 6}%;animation-delay:${(k * .33).toFixed(2)}s;animation-duration:${(2.6 + (k % 3) * .5).toFixed(1)}s">❄</i>`;
  else if (id === 'deco_galaxy') p = `<i style="--od:4s;--pc:#f472b6;--ps:13%"></i><i style="--od:6.5s;--pc:#22d3ee;--ps:9%;animation-direction:reverse"></i><i style="--od:9s;--pc:#fde68a;--ps:7%;transform:rotate(130deg)"></i>`;
  const nc = it.color ? `--nc:${it.color};` : '';
  return `<i class="nxps-deco" data-d="${esc(id)}" style="font-size:${fs}px;${nc}">${p}</i>`;
}
function nxpsFx(id, loop, h) {
  if (!id) return ''; let p = ''; const R = nxpsR; h = h || 700;
  if (id === 'fx_confetti') { const cs = ['#F43F5E', '#FACC15', '#22D3EE', '#A3E635', '#A78BFA', '#FB923C']; for (let k = 0; k < 32; k++) p += `<i style="left:${R(0, 100).toFixed(1)}%;background:${cs[k % 6]};--d:${R(2.2, 3.8).toFixed(2)}s;--dl:${R(0, 1.6).toFixed(2)}s;--dx:${R(-40, 40) | 0}px"></i>`; }
  else if (id === 'fx_stars') for (let k = 0; k < 6; k++) p += `<i style="top:${R(-10, 45).toFixed(1)}%;left:${R(45, 110).toFixed(1)}%;--d:${R(1.6, 2.6).toFixed(2)}s;--dl:${R(0, 2.5).toFixed(2)}s"></i>`;
  else if (id === 'fx_rain') for (let k = 0; k < 46; k++) p += `<i style="left:${R(0, 112).toFixed(1)}%;--d:${R(.55, .95).toFixed(2)}s;--dl:${R(0, 1.2).toFixed(2)}s"></i>`;
  else if (id === 'fx_petals') for (let k = 0; k < 16; k++) p += `<i style="left:${R(-5, 95).toFixed(1)}%;--d:${R(4, 7).toFixed(2)}s;--dl:${R(0, 3).toFixed(2)}s;transform:scale(${R(.6, 1.2).toFixed(2)})"></i>`;
  else if (id === 'fx_glitch') for (let k = 0; k < 6; k++) p += `<i style="top:${R(0, 95).toFixed(1)}%;--h:${R(4, 22) | 0}px;--d:${R(1.1, 2.2).toFixed(2)}s;--dl:${R(0, 1.5).toFixed(2)}s"></i>`;
  else if (id === 'fx_aurora') { const cs = ['#22c55e', '#22d3ee', '#a855f7']; for (let k = 0; k < 3; k++) p += `<i style="left:${R(-20, 30).toFixed(1)}%;top:${-20 + k * 12}%;background:radial-gradient(closest-side,${cs[k]},transparent);--d:${R(5, 9).toFixed(1)}s;--dl:-${R(0, 4).toFixed(1)}s"></i>`; }
  return `<div class="nxps-fx ${loop ? 'loop' : ''}" data-e="${esc(id)}" style="--fall:${h}px">${p}</div>`;
}
/* avatar with explicit cosmetics (for previews) */
function nxpsAv(u, size, cos) {
  cos = cos || {}; let h = avatar(u || {}, size, false);
  h = h.replace('<span class="av"', `<span class="av" data-pbprev="1"${cos.ring ? ` data-pbr="${esc(cos.ring)}"` : ''}`).replace('style="width:', `style="--pbs:${size}px;width:`);
  let extra = '';
  if (cos.frame) { const it = nxpsItem(cos.frame) || (typeof PB_FALLBACK !== 'undefined' ? PB_FALLBACK.find(i => i.id === cos.frame) : null); if (it) extra += `<i class="pbfx" data-k="${esc(cos.frame)}">${it.emoji}</i>`; }
  if (cos.deco) extra += nxpsDeco(cos.deco, size);
  return extra ? h.replace(/<\/span>$/, extra + '</span>') : h;
}
/* profile card used for the live preview, "what others see" and the Shop preview */
function nxpsCard(o) {
  const u = o.u || S.me; const cos = o.cos || {};
  const bg = o.banner_img ? `background:url('${esc(o.banner_img)}') center/cover,${esc(o.banner || '#5865F2')}` : `background:linear-gradient(135deg,${esc(o.banner || '#5865F2')},${esc(o.banner || '#5865F2')}88 60%,#1e1f22)`;
  const bd = (o.badges || []).map(b => `<span style="border-color:${esc(b.color)}66;color:${esc(b.color)}">${b.emoji} ${esc(b.name)}</span>`).join('');
  const since = o.since ? new Date(o.since).toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' }) : '';
  return `<div class="nxps-card">
    <div class="nxbn" style="${bg}">${cos.profile ? `<div class="pbbg ${esc(cos.profile)}"></div>` : ''}</div>
    <span class="nxavw">${nxpsAv(u, 76, cos)}</span>
    ${o.note ? `<div class="nxnb">${esc(o.note)}</div>` : ''}
    <div class="nxcb"><h3>${esc(o.name || u.display_name || '')}${typeof rb === 'function' ? rb(u) : ''}</h3>
      <div class="nxun">${o.hideUser ? '' : '@' + esc(u.username || '')}${o.pronouns ? `${o.hideUser ? '' : ' • '}${esc(o.pronouns)}` : ''}</div>
      ${bd ? `<div class="nxps-bdg">${bd}</div>` : ''}
      ${o.about ? `<div class="nxsec"><small>About</small>${esc(o.about)}</div>` : ''}
      ${o.bio ? `<div class="nxsec"><small>Bio</small>${esc(o.bio)}</div>` : ''}
      ${o.interests && o.interests.length ? `<div class="nxsec"><small>Interests</small><div class="nxchips">${o.interests.map(i => `<span>${esc(i)}</span>`).join('')}</div></div>` : ''}
      ${since ? `<div class="nxsec"><small>Member since</small>${since}</div>` : ''}
      ${o.bubble ? `<div class="nxbub">${typeof pbPreview === 'function' ? pbPreview(nxpsItem(o.bubble) || { slot: 'bubble', id: o.bubble }) : ''}</div>` : ''}
    </div>
    ${cos.effect ? nxpsFx(cos.effect, o.loopFx !== false, 520) : ''}
  </div>`;
}
function nxpsIntTxt() { try { const ints = (NXOB.me && NXOB.me.interests) || []; const L = NXOB.I || NXOB.INT || null; return ints.map(k => (L && L[k]) || k); } catch (e) { return []; } }

/* ---------- decorate avatars + play profile effects everywhere ---------- */
function nxpsDecorate() {
  if (typeof S === 'undefined' || !S.me || typeof pbCosOf !== 'function') return;
  document.querySelectorAll('.av[data-pv]:not([data-pbprev])').forEach(a => {
    const size = parseInt(a.style.width) || 0; let el = a.querySelector(':scope > .nxps-deco');
    if (size < 56) { if (el) el.remove(); return; }
    const c = pbCosOf(+a.dataset.pv); const want = c && c.deco || '';
    if (!want) { if (el) el.remove(); return; }
    if (!el || el.dataset.d !== want) { if (el) el.remove(); a.insertAdjacentHTML('beforeend', nxpsDeco(want, size)); }
  });
  // others' profile page: effect plays once when opened
  document.querySelectorAll('.upage').forEach(pg => {
    if (pg.dataset.nxpsfx) return; const a = pg.querySelector('.prof-banner .av[data-pv]'); if (!a) return; const c = pbCosOf(+a.dataset.pv); if (!c) return;
    pg.dataset.nxpsfx = '1'; if (c.effect) pg.insertAdjacentHTML('beforeend', nxpsFx(c.effect, false, pg.clientHeight || 700));
  });
  // own profile tab
  const sc = document.querySelector('.pscroll'); const tab = sc && sc.parentElement;
  if (tab && !tab.dataset.nxpsfx && S.tab === 'profile') {
    const c = pbCosOf(S.me.id); if (c) { tab.dataset.nxpsfx = '1'; const last = NXPS.played[S.me.id] || 0; if (c.effect && Date.now() - last > 60e3) { NXPS.played[S.me.id] = Date.now(); tab.insertAdjacentHTML('beforeend', nxpsFx(c.effect, false, tab.clientHeight || 700)); } }
  }
}
(function () {
  if (typeof pbDecorate === 'function') { const o = pbDecorate; pbDecorate = function () { const r = o.apply(this, arguments); try { nxpsDecorate(); } catch (e) {} return r; }; }
  let raf = 0; new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; try { nxpsDecorate(); } catch (e) {} }); }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  const prev = window.nexusBack; window.nexusBack = function () { const d = document.querySelector('.nxps-dlg'); if (d) { d.remove(); return true; } return prev ? prev.apply(this, arguments) : false; };
})();

/* ---------- small dialogs ---------- */
function nxpsConfirm(title, text, yes, no, danger) {
  return new Promise(res => {
    const d = document.createElement('div'); d.className = 'nxps-dlg'; d.setAttribute('role', 'alertdialog');
    d.innerHTML = `<div><h3>${esc(title)}</h3>${text ? `<p>${esc(text)}</p>` : ''}<button class="${danger ? 'dang' : 'pb-btn'}" data-y>${esc(yes)}</button><button class="keep" data-n>${esc(no)}</button></div>`;
    const done = v => { d.remove(); res(v); };
    d.querySelector('[data-y]').onclick = () => done(true); d.querySelector('[data-n]').onclick = () => done(false);
    d.onclick = e => { if (e.target === d) done(false); };
    app.appendChild(d);
  });
}
/* ---------- colour picker: gradient square + hue slider + hex ---------- */
function nxpsHex2hsv(hex) { const n = parseInt(hex.slice(1), 16); const r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = 0; if (d) { h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; } return [h, mx ? d / mx : 0, mx]; }
function nxpsHsv2hex(h, s, v) { const f = n => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return '#' + [f(5), f(3), f(1)].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('').toUpperCase(); }
function nxpsColorPicker(start, cb) {
  let [h, s, v] = nxpsHex2hsv(/^#[0-9a-f]{6}$/i.test(start || '') ? start : '#8B5CF6');
  const pre = ['#8B5CF6', '#EC4899', '#F43F5E', '#F97316', '#FACC15', '#22C55E', '#14B8A6', '#22D3EE', '#3B82F6', '#6366F1', '#111827', '#F5F5F5'];
  const w = nxpsSheet(`<h2>Banner Colour</h2><div class="nxps-sv" id="nxsv"><span class="k"></span></div><div class="nxps-hue" id="nxhue"><span class="k"></span></div>
    <div class="nxps-hex"><span class="nxsw" id="nxsw"></span><input class="in" id="nxhex" maxlength="7" aria-label="Hex colour" spellcheck="false"></div>
    <div class="colors" style="margin-top:12px">${pre.map(c => `<button type="button" style="background:${c}" data-pc="${c}" aria-label="colour ${c}"></button>`).join('')}</div>
    <button class="btn full" id="nxcdone" style="margin-top:14px">Done</button>`);
  const sv = $('#nxsv', w), hue = $('#nxhue', w), hx = $('#nxhex', w), sw = $('#nxsw', w);
  const draw = (fromHex) => { const c = nxpsHsv2hex(h, s, v); sv.style.backgroundColor = nxpsHsv2hex(h, 1, 1); sv.querySelector('.k').style.cssText = `left:${s * 100}%;top:${(1 - v) * 100}%;background:${c}`; hue.querySelector('.k').style.cssText = `left:${h / 360 * 100}%;background:${nxpsHsv2hex(h, 1, 1)}`; sw.style.background = c; if (!fromHex) hx.value = c; cb(c); };
  const drag = (el, f) => { const mv = e => { const r = el.getBoundingClientRect(); const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)); f(x, y); draw(); };
    el.addEventListener('pointerdown', e => { e.preventDefault(); el.setPointerCapture(e.pointerId); mv(e); el.onpointermove = mv; }); el.addEventListener('pointerup', () => { el.onpointermove = null; }); el.addEventListener('pointercancel', () => { el.onpointermove = null; }); };
  drag(sv, (x, y) => { s = x; v = 1 - y; }); drag(hue, x => { h = Math.min(359.9, x * 360); });
  hx.oninput = () => { const t = hx.value.trim(); const c = (t[0] === '#' ? t : '#' + t); if (/^#[0-9a-f]{6}$/i.test(c)) { [h, s, v] = nxpsHex2hsv(c); draw(true); } };
  w.querySelectorAll('[data-pc]').forEach(b => b.onclick = () => { [h, s, v] = nxpsHex2hsv(b.dataset.pc); draw(); });
  $('#nxcdone', w).onclick = () => w.close();
  draw(); return w;
}

/* ---------- status: "What are you currently into?" ---------- */
function nxpsStatusSheet() {
  const STA = typeof STATUS !== 'undefined' ? STATUS : {};
  const v = nxpsSheet(`<h2>What are you currently into? 💭</h2><p class="sub">A short status on your profile. Friends can see it.</p>
    <input class="in" id="nxnote" maxlength="60" placeholder="e.g. grinding ranked 🎮" value="${esc(S.me.note || '')}"><div class="nxps-cnt" id="nxnotec"></div>
    <div class="mgroup">${['online', 'idle', 'dnd', 'invisible'].map(k => `<button class="mitem" data-s="${k}"><i class="dot ${k}" style="width:14px;height:14px;border-radius:50%;display:inline-block"></i><span class="grow">${(STA[k] || [k])[0]}</span>${S.me.status === k ? '✓' : ''}</button>`).join('')}</div>
    <div style="display:flex;gap:8px"><button class="btn sec" id="nxnclr" style="flex:1">Clear</button><button class="btn" id="nxnsave" style="flex:2">Save</button></div>`);
  const inp = $('#nxnote', v), cnt = $('#nxnotec', v); const upd = () => { cnt.textContent = inp.value.length + '/60'; }; inp.oninput = upd; upd();
  const save = async body => { try { const d = await api('/me', { body }); S.me = d.me; v.close(); renderTab(); if (body.note !== undefined && d.me.note !== body.note.trim() && body.note) toast('Some words were hidden by the filter'); } catch (x) { toast(x.message); } };
  v.querySelectorAll('[data-s]').forEach(b => b.onclick = () => save({ status: b.dataset.s, note: inp.value }));
  $('#nxnsave', v).onclick = () => save({ note: inp.value }); $('#nxnclr', v).onclick = () => save({ note: '' });
}

/* ---------- own Profile tab: banner image, status bubble, pronouns, badges, Edit + Preview, Main / Activity / Wishlist ---------- */
function nxpsMyCard(st, view) {
  // st = edit state (or current profile); view = 'friends' | 'everyone' | undefined (own preview)
  const me = S.me; const ob = (typeof NXOB !== 'undefined' && NXOB.me) || {};
  const o = { u: { ...me, display_name: st.display_name, avatar: st.avatar }, name: st.display_name, pronouns: st.pronouns, banner: st.banner, banner_img: st.banner_img, note: st.note, bio: st.bio, since: me.created_at,
    badges: (NXPS.me ? NXPS.me.badges : []).filter(b => (st.badges || []).includes(b.id)), cos: { ...((PB.me && PB.me.equip) || {}), deco: st.deco || '', effect: st.effect || '' }, loopFx: true };
  if (view) { o.interests = nxpsIntTxt(); }
  if (view === 'friends' && ob.answered) o.about = [NXOB.G[ob.gender], ob.age ? '🎂 ' + (NXOB.A[ob.age] || '') : '', ob.rel ? NXOB.R[ob.rel] : ''].filter(Boolean).join(' · ');
  if (view === 'everyone') { o.note = ''; if (S.discoverFlag !== 1) { o.bio = ''; o.hideUser = true; } }
  return nxpsCard(o);
}
function nxpsCurState() {
  const me = S.me, pm = (NXPS.me && NXPS.me.prof) || {}, eq = (PB.me && PB.me.equip) || {};
  return { display_name: me.display_name || '', pronouns: pm.pronouns || '', bio: me.bio || '', note: me.note || '', avatar: me.avatar || 'p:1', banner: me.banner || '#5865F2', banner_img: pm.banner_img || '', deco: eq.deco || '', effect: eq.effect || '', badges: (NXPS.me && NXPS.me.shown) || [] };
}
function nxpsOthersSee(st) {
  st = st || nxpsCurState(); let view = 'everyone';
  const w = nxpsSheet(`<h2>This is what others see 👀</h2><div class="nxps-tabs"><button data-v="everyone" class="on">Everyone else</button><button data-v="friends">Friends</button></div><div id="nxosc"></div><p class="note" id="nxosn" style="margin-top:10px"></p>`);
  w.querySelector('.sheet').classList.add('nxps-sheet');
  const draw = () => { $('#nxosc', w).innerHTML = nxpsMyCard(st, view); w.querySelectorAll('[data-v]').forEach(b => b.classList.toggle('on', b.dataset.v === view));
    $('#nxosn', w).textContent = view === 'everyone' ? '🔒 People who are not your friends never see your gender, age, relationship or status. ' + (S.discoverFlag === 1 ? 'They see your bio because you are in Discovery.' : 'Your bio and @username stay hidden because you are not in Discovery.') + ' Adults (18+) and under-18s can\u2019t see each other\u2019s interests.' : '💜 Friends also see your status, bio and your About me answers.'; };
  w.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { view = b.dataset.v; draw(); }); draw(); return w;
}
function nxpsActivityHtml() {
  const a = NXPS.me && NXPS.me.activity; if (!a) return SKEL || '';
  const ic = { buy: '🛍️', bundle: '📦', gift: '🎁', gift_in: '🎁', quest: '🏆', owner_refill: '👑', pt_send: '🎁', pt_recv: '🎁' }; const pk = { photo: '📸', video: '🎬', short: '🎞️', text: '💬' };
  const rows = [...a.ledger.map(l => ({ t: l.created_at, e: ic[l.reason] || '🪙', h: esc(l.note || l.reason), s: l.reason === 'gift_in' ? 'Received' : l.reason === 'pt_recv' ? `+${l.delta} Parabits received` : (l.delta ? `${l.delta > 0 ? '+' : ''}${l.delta} Parabits` : '') })),
    ...a.posts.map(p => ({ t: p.created_at, e: pk[p.kind] || '📝', h: p.caption ? esc(p.caption.slice(0, 60)) : 'Shared a ' + esc(p.kind === 'text' ? 'message' : p.kind) + ' in Media', s: 'Post' }))].sort((x, y) => y.t - x.t).slice(0, 15);
  if (!rows.length) return '<div class="empty"><div class="big">🌱</div>Nothing here yet. Post in Media or grab something from the Shop!</div>';
  return rows.map(r => `<div class="nxps-act"><span class="e">${r.e}</span><span style="flex:1;min-width:0"><b style="font-weight:700">${r.h}</b><small>${esc(r.s)}${r.s ? ' · ' : ''}${ago(r.t)}</small></span></div>`).join('');
}
function nxpsWishHtml(ids, ownView) {
  if (!ids) return SKEL || '';
  const lock = `<div class="nxps-lock">🔒 Only your friends can see this tab</div>`;
  if (!ids.length) return (ownView ? lock : '') + `<div class="empty"><div class="big">💝</div>${ownView ? 'Tap ♥ on items in the Shop to save them here.<br><br><button class="btn" data-nxshop>Open Shop</button>' : 'Nothing on the wishlist yet.'}</div>`;
  return (ownView ? lock : '') + `<div class="nxps-wishgrid">${ids.map(id => nxpsCardHtml(id, true)).join('')}</div>`;
}
(function () {
  if (typeof renderProfileTab !== 'function') return; const o = renderProfileTab;
  renderProfileTab = function (m) {
    if (S.ptab !== 'main' && S.ptab !== 'activity' && S.ptab !== 'wish') S.ptab = 'main';
    const real = S.ptab; const r = o.apply(this, arguments); S.ptab = real;
    try { nxpsProfileDress(m); } catch (e) { console.warn('nxps profile', e); }
    if (!NXPS.me) nxpsLoadMe().then(() => { if (S.tab === 'profile' && m.isConnected) { try { nxpsProfileDress(m); } catch (e) {} } });
    if (!PB.me || !NXPS.shop) Promise.all([PB.me ? 0 : pbLoad(), NXPS.shop ? 0 : nxpsLoadShop()]).then(() => { if (S.tab === 'profile' && m.isConnected && S.ptab === 'wish') { try { nxpsProfileDress(m); } catch (e) {} } });
    return r;
  };
})();
function nxpsProfileDress(m) {
  const u = S.me, d = NXPS.me, pm = d ? d.prof : {};
  const bn = m.querySelector('.prof-banner'); if (bn && pm.banner_img) { bn.style.background = `url('${pm.banner_img}') center/cover, ${u.banner}`; }
  const pn = m.querySelector('.pnote'); if (pn) { pn.textContent = u.note ? '💭 ' + u.note : '💭 What are you currently into?'; pn.onclick = nxpsStatusSheet; }
  const pu = m.querySelector('.prof-body .prof-user'); if (pu && pu.firstChild && pu.firstChild.nodeType === 3) pu.firstChild.textContent = '@' + u.username + (pm.pronouns ? ' • ' + pm.pronouns : '') + ' · ';
  const bd = m.querySelector('.prof-body .badges'); if (bd && d) bd.innerHTML = d.badges.filter(b => d.shown.includes(b.id)).map(b => `<span class="bdg2" style="border-color:${b.color}55;color:${b.color}">${b.emoji} ${esc(b.name)}</span>`).join('') || '<span style="color:var(--dim);font-size:12px">No badges shown — pick up to 3 in Edit Profile</span>';
  const eb = m.querySelector('.prof-body [data-x=edit]');
  if (eb && !eb.parentNode.classList.contains('nxps-actrow')) { const row = document.createElement('div'); row.className = 'nxps-actrow'; eb.before(row); row.appendChild(eb); row.insertAdjacentHTML('beforeend', `<button class="btn sec nxps-eye" data-nxeye aria-label="This is what others see" title="What others see">👁️</button>`); }
  if (eb) eb.onclick = () => nxpsEdit();
  const ey = m.querySelector('[data-nxeye]'); if (ey) ey.onclick = () => nxpsOthersSee();
  const tb = m.querySelector('.prof-body .tabs2');
  if (tb && !tb.dataset.nxps) { tb.dataset.nxps = 1; tb.innerHTML = [['main', 'Main'], ['activity', 'Activity'], ['wish', 'Wishlist']].map(([k, l]) => `<button data-pt="${k}" class="${S.ptab === k ? 'on' : ''}">${l}</button>`).join(''); tb.querySelectorAll('[data-pt]').forEach(b => b.onclick = () => { S.ptab = b.dataset.pt; renderProfileTab(m); }); }
  if (S.ptab !== 'main') {
    let box = m.querySelector('.nxps-ptab'); const em = m.querySelector('.prof-body > .empty');
    if (!box) { box = document.createElement('div'); box.className = 'nxps-ptab'; if (em) em.replaceWith(box); else m.querySelector('.prof-body').appendChild(box); }
    box.innerHTML = S.ptab === 'activity' ? nxpsActivityHtml() : nxpsWishHtml(d && PB.me ? d.wish.filter(id => nxpsItem(id) || nxpsBundle(id)) : null, true);
    nxpsBindCards(box, () => { nxpsLoadMe().then(() => { if (S.tab === 'profile') renderProfileTab(m); }); });
    box.querySelectorAll('[data-nxshop]').forEach(b => b.onclick = () => nxpsOpenStore());
  }
}

/* ---------- someone else's profile: banner image, pronouns, badges, per-server nickname, wishlist (friends only) ---------- */
(function () {
  if (typeof profileSheet !== 'function') return; const o = profileSheet;
  profileSheet = async function (uid, server) {
    const r = await o.apply(this, arguments);
    if (typeof S === 'undefined' || !S.me || uid === S.me.id) return r;
    try {
      const pg = [...document.querySelectorAll('.upveil')].pop(); if (!pg) return r;
      const d = await api('/ps/user/' + uid + (server && server.id ? '?server=' + server.id : '')); NXPS.others[uid] = d;
      const bn = pg.querySelector('.up-banner'); if (bn && d.banner_img) bn.style.background = `url('${d.banner_img}') center/cover, ${bn.style.background || '#5865F2'}`;
      const body = pg.querySelector('.up-body'); if (!body) return r;
      const sv = d.server || {};
      if (sv.nick) { const h = body.querySelector('.prof-name'); if (h) { h.insertAdjacentHTML('afterend', `<div class="prof-user" style="margin-top:-2px">🏷️ ${esc(sv.nick)} <small style="color:var(--dim)">in ${esc(server.name || 'this server')}</small></div>`); } }
      if (sv.avatar) { const pa = pg.querySelector('.up-banner .prof-av'); if (pa) { const old = pa.querySelector('.av'); const uu = { id: uid, avatar: sv.avatar }; if (old) old.outerHTML = avatar(uu, 92); } }
      const pron = sv.pronouns || d.pronouns; const un = body.querySelector('.prof-user'); if (un && pron) un.insertAdjacentHTML('beforeend', `<span class="nxps-pron"> • ${esc(pron)}</span>`);
      if (d.badges && d.badges.length) { let bd = body.querySelector('.badges'); const h = d.badges.map(b => `<span class="bdg2" style="border-color:${b.color}55;color:${b.color}">${b.emoji} ${esc(b.name)}</span>`).join(''); if (bd) bd.innerHTML = h; else (body.querySelector('.prof-user') || body.firstElementChild).insertAdjacentHTML('afterend', `<div class="badges">${h}</div>`); }
      if (d.wish_visible) {
        const w = await api('/ps/wish/' + uid).catch(() => null); if (!PB.me) await pbLoad(); if (!NXPS.shop) await nxpsLoadShop();
        const ids = w ? w.wish.filter(id => nxpsItem(id) || nxpsBundle(id)) : [];
        const anchor = body.querySelector('.ptabs2');
        if (anchor && ids.length) { const box = document.createElement('div'); box.className = 'pcard nxps-owish'; box.innerHTML = `<h4>💝 Wishlist <small style="color:var(--dim)">(friends only)</small></h4><div class="nxps-wishgrid">${ids.slice(0, 6).map(id => nxpsCardHtml(id, false, w.owned)).join('')}</div>`; anchor.before(box); nxpsBindCards(box, null, uid); }
      }
    } catch (e) {}
    return r;
  };
})();
(function () {
  if (typeof openNotif === 'function') { const o = openNotif; openNotif = function (n) { if (n && n.link === 'shop') return nxpsOpenStore('mine'); return o.apply(this, arguments); }; }
  try { if (typeof NICON === 'object') NICON.gift = '🎁'; } catch (e) {}
  if (typeof editProfileSheet === 'function') editProfileSheet = function () { nxpsEdit(); };
  if (typeof statusSheet === 'function') statusSheet = nxpsStatusSheet;
})();

/* ---------- EDIT PROFILE screen ---------- */
async function nxpsEdit() {
  if (!NXPS.me) await nxpsLoadMe(); if (!PB.me) await pbLoad(); if (typeof NXOB !== 'undefined' && !NXOB.me && typeof nxobLoad === 'function') nxobLoad().catch(() => {});
  if (!NXPS.me) return toast('Could not load your profile, try again');
  const init = nxpsCurState(); const st = JSON.parse(JSON.stringify(init));
  let tab = 'main', srvSel = null, srvSt = null, srvInit = null;
  const el = document.createElement('div'); el.className = 'pbx nxps-scr nxps-ed'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Edit Profile');
  el.innerHTML = `<div class="nxhd"><button class="ib" data-x="close" aria-label="Close">✕</button><b>Edit Profile</b><button class="sv" data-x="save" disabled>Save</button></div><div class="nxbd" id="nxedb"></div>`;
  app.appendChild(el);
  const body = $('#nxedb', el);
  const dirtyMain = () => JSON.stringify(st) !== JSON.stringify(init);
  const dirtySrv = () => srvSt && JSON.stringify(srvSt) !== JSON.stringify(srvInit);
  const dirty = () => dirtyMain() || dirtySrv();
  const upd = () => { el.querySelector('[data-x=save]').disabled = !dirty(); };
  const close = () => { el.remove(); };
  const tryClose = async () => { if (dirty() && !(await nxpsConfirm('Discard unsaved changes?', 'You made changes to your profile that are not saved.', 'Discard', 'Keep Editing', true))) return; close(); };
  el.nxBack = tryClose; el.querySelector('[data-x=close]').onclick = tryClose;
  const owned = slot => nxpsItems().filter(i => i.slot === slot && nxpsOwned(i.id));
  const pick = (slot, cur) => `<div class="nxps-pick" data-slot="${slot}"><button type="button" data-pk="" class="${cur ? '' : 'on'}"><span class="mini" style="font-size:22px">🚫</span>None</button>${owned(slot).map(i => `<button type="button" data-pk="${i.id}" class="${cur === i.id ? 'on' : ''}"><span class="mini">${slot === 'deco' ? nxpsAv(S.me, 34, { deco: i.id }) : `<span style="position:absolute;inset:0;border-radius:10px;overflow:hidden;background:#2a2340">${nxpsFx(i.id, true, 60)}</span><span style="position:relative;font-size:18px">${i.emoji}</span>`}</span>${esc(i.name)}${i.cname ? ' · ' + esc(i.cname) : ''}</button>`).join('')}<button type="button" class="shopb" data-shop="${slot}"><span class="mini" style="font-size:22px">🛍️</span>Get more</button></div>`;
  const prev = () => { const p = $('#nxedprev', el); if (p) p.innerHTML = nxpsMyCard(st); };
  const avRow = (cur, key) => `<div class="presets">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<button type="button" data-av${key}="p:${n}" class="${cur === 'p:' + n ? 'on' : ''}" style="background:linear-gradient(135deg,${PRESETS[n][0]},${PRESETS[n][1]});font-size:26px" aria-label="avatar ${n}">${FACE[n]}</button>`).join('')}</div>
      <div style="display:flex;gap:8px;align-items:center;margin-top:8px"><button type="button" class="btn sm sec" data-up${key}>📷 Upload a photo</button>${key === 's' ? `<button type="button" class="btn sm sec" data-avmain>Use main avatar</button>` : ''}<small style="color:#ffffff88" data-avst${key}>${cur && cur.startsWith('/api/') ? '✓ photo set' : ''}</small></div>`;
  function drawMain() {
    const ob = NXPS.me.badges;
    body.innerHTML = `<div class="nxps-tabs"><button data-tb="main" class="on">Main Profile</button><button data-tb="srv">Per-server Profiles</button></div>
      <div id="nxedprev"></div>
      <button class="btn sec full" data-x="others" style="margin-top:10px">👁️ This is what others see</button>
      <div class="nxps-f"><label for="nxdn">Display Name</label><input class="in" id="nxdn" maxlength="32" value="${esc(st.display_name)}"></div>
      <div class="nxps-f"><label for="nxpr">Pronouns</label><input class="in" id="nxpr" maxlength="40" placeholder="e.g. he/him, she/her, they/them" value="${esc(st.pronouns)}"><div class="nxps-cnt" data-c="nxpr"></div></div>
      <div class="nxps-f"><label for="nxst">What are you currently into?</label><input class="in" id="nxst" maxlength="60" placeholder="e.g. learning guitar 🎸" value="${esc(st.note)}"><div class="nxps-cnt" data-c="nxst"></div></div>
      <div class="nxps-f"><div class="lb">Avatar</div>${avRow(st.avatar, 'm')}</div>
      <div class="nxps-f"><div class="lb">Profile Banner</div><div class="nxps-row"><span class="nxps-sw" id="nxbsw"></span><span class="grow">Banner<small id="nxbtx"></small></span><button class="nxps-pen" data-x="banner" aria-label="Edit banner">✏️</button></div></div>
      <div class="nxps-f"><div class="lb">Avatar Decoration</div>${pick('deco', st.deco)}</div>
      <div class="nxps-f"><div class="lb">Profile Effect</div>${pick('effect', st.effect)}</div>
      <div class="nxps-f"><div class="lb">Badges <span style="text-transform:none;letter-spacing:0">choose up to 3</span></div><div class="nxps-bsel">${ob.length ? ob.map(b => `<button type="button" data-bd="${b.id}" class="${st.badges.includes(b.id) ? 'on' : ''}">${b.emoji} ${esc(b.name)}</button>`).join('') : '<small style="color:#ffffff88">No badges yet. Earn them by making friends, posting and collecting items.</small>'}</div></div>
      <div class="nxps-f"><label for="nxbio">Bio</label><textarea class="in" id="nxbio" maxlength="190" placeholder="Tell people about you">${esc(st.bio)}</textarea><div class="nxps-cnt" data-c="nxbio"></div></div>
      <p class="note" style="margin-top:14px">Bad words are hidden automatically. Be kind 💜</p>`;
    prev(); bindTabs();
    const cnt = () => { [['nxpr', 40], ['nxst', 60], ['nxbio', 190]].forEach(([id, mx]) => { const c = body.querySelector(`[data-c=${id}]`); if (c) c.textContent = $('#' + id, body).value.length + '/' + mx; }); };
    const bsw = () => { const sw = $('#nxbsw', body); sw.style.background = st.banner_img ? `url('${st.banner_img}') center/cover` : st.banner; $('#nxbtx', body).textContent = st.banner_img ? 'Image banner' : 'Colour ' + st.banner; };
    bsw(); cnt();
    [['nxdn', 'display_name'], ['nxpr', 'pronouns'], ['nxst', 'note'], ['nxbio', 'bio']].forEach(([id, k]) => { $('#' + id, body).oninput = e => { st[k] = e.target.value; cnt(); prev(); upd(); }; });
    body.querySelectorAll('[data-avm]').forEach(b => b.onclick = () => { st.avatar = b.dataset.avm; body.querySelectorAll('[data-avm]').forEach(x => x.classList.toggle('on', x === b)); body.querySelector('[data-avstm]').textContent = ''; prev(); upd(); });
    body.querySelector('[data-upm]').onclick = async () => { const f = await readImageFile(); if (!f) return; const s = body.querySelector('[data-avstm]'); s.textContent = 'Uploading…'; try { st.avatar = await uploadImage(f, 400, true); s.textContent = '✓ photo set'; body.querySelectorAll('[data-avm]').forEach(x => x.classList.remove('on')); prev(); upd(); } catch (x) { s.textContent = x.message; } };
    body.querySelector('[data-x=others]').onclick = () => nxpsOthersSee(st);
    body.querySelector('[data-x=banner]').onclick = () => {
      const w = nxpsSheet(`<h2>Profile Banner</h2><div class="mgroup"><button class="mitem" data-b="color"><span class="nxps-sw" style="width:28px;height:28px;border-radius:8px;background:${esc(st.banner)}"></span><span class="grow">Banner Colour<br><small style="color:var(--dim)">${esc(st.banner)}</small></span><span class="chev">›</span></button>
        <button class="mitem" data-b="img"><span style="font-size:20px">🖼️</span><span class="grow">${st.banner_img ? 'Change Banner image' : 'Add Banner'}<br><small style="color:var(--dim)">Upload an image — free on Nexus</small></span><span class="chev">›</span></button>
        ${st.banner_img ? `<button class="mitem danger" data-b="rm"><span style="font-size:20px">🗑️</span><span class="grow">Remove banner image</span></button>` : ''}</div>`);
      w.querySelector('[data-b=color]').onclick = () => { w.close(); nxpsColorPicker(st.banner, c => { st.banner = c; bsw(); prev(); upd(); }); };
      w.querySelector('[data-b=img]').onclick = async () => { w.close(); const f = await readImageFile(); if (!f) return; $('#nxbtx', body).textContent = 'Uploading…'; try { st.banner_img = await uploadImage(f, 1280, false); bsw(); prev(); upd(); } catch (x) { toast(x.message); bsw(); } };
      const rm = w.querySelector('[data-b=rm]'); if (rm) rm.onclick = () => { w.close(); st.banner_img = ''; bsw(); prev(); upd(); };
    };
    body.querySelectorAll('.nxps-pick').forEach(row => { const slot = row.dataset.slot; row.querySelectorAll('[data-pk]').forEach(b => b.onclick = () => { st[slot] = b.dataset.pk; row.querySelectorAll('[data-pk]').forEach(x => x.classList.toggle('on', x === b)); prev(); upd(); }); });
    body.querySelectorAll('[data-shop]').forEach(b => b.onclick = () => nxpsOpenStore(b.dataset.shop));
    body.querySelectorAll('[data-bd]').forEach(b => b.onclick = () => { const id = b.dataset.bd; if (st.badges.includes(id)) st.badges = st.badges.filter(x => x !== id); else { if (st.badges.length >= 3) return toast('You can show up to 3 badges'); st.badges.push(id); } b.classList.toggle('on', st.badges.includes(id)); prev(); upd(); });
  }
  function bindTabs() { body.querySelectorAll('[data-tb]').forEach(b => b.onclick = async () => { if (b.dataset.tb === tab) return; if (tab === 'srv' && dirtySrv() && !(await nxpsConfirm('Discard unsaved changes?', 'Your server profile changes are not saved.', 'Discard', 'Keep Editing', true))) return; tab = b.dataset.tb; srvSel = null; srvSt = srvInit = null; upd(); tab === 'main' ? drawMain() : drawSrv(); }); }
  function drawSrv() {
    const svs = NXPS.me.servers || [];
    if (!srvSel) {
      body.innerHTML = `<div class="nxps-tabs"><button data-tb="main">Main Profile</button><button data-tb="srv" class="on">Per-server Profiles</button></div>
        <p class="note" style="margin:0 2px 10px">Use a different nickname, pronouns or avatar in each server. Empty = your main profile is used.</p>
        ${svs.length ? svs.map(s => `<button class="nxps-row" data-sv="${s.id}" style="width:100%;margin-bottom:8px;color:#fff;text-align:left"><span class="nxps-sw" style="background:${esc(s.color || '#5865F2')};display:flex;align-items:center;justify-content:center;font-size:20px;border-radius:14px">${s.icon && s.icon.startsWith('/api/') ? `<img src="${esc(s.icon)}" alt="" style="width:100%;height:100%;border-radius:12px;object-fit:cover">` : esc((s.icon || s.name || '?').slice(0, 2))}</span><span class="grow">${esc(s.name)}<small>${s.nick ? '🏷️ ' + esc(s.nick) : 'Using main profile'}</small></span><span class="chev">›</span></button>`).join('') : '<div class="empty"><div class="big">🏠</div>You are not in any server yet.</div>'}`;
      bindTabs(); body.querySelectorAll('[data-sv]').forEach(b => b.onclick = () => { srvSel = svs.find(s => s.id === +b.dataset.sv); srvSt = { nick: srvSel.nick || '', pronouns: srvSel.pronouns || '', avatar: srvSel.avatar || '' }; srvInit = { ...srvSt }; drawSrv(); });
      return;
    }
    const s = srvSel; const pv = () => { const p = $('#nxsvprev', body); if (p) p.innerHTML = nxpsCard({ u: { ...S.me, avatar: srvSt.avatar || st.avatar }, name: srvSt.nick || st.display_name, pronouns: srvSt.pronouns || st.pronouns, banner: st.banner, banner_img: st.banner_img, bio: st.bio, cos: { ...((PB.me && PB.me.equip) || {}), deco: st.deco, effect: st.effect }, loopFx: true }); };
    body.innerHTML = `<div class="nxps-tabs"><button data-tb="main">Main Profile</button><button data-tb="srv" class="on">Per-server Profiles</button></div>
      <button class="btn sm sec" data-x="sback">‹ All servers</button> <b style="margin-left:6px">${esc(s.name)}</b>
      <div id="nxsvprev" style="margin-top:10px"></div>
      <div class="nxps-f"><label for="nxsn">Server Nickname</label><input class="in" id="nxsn" maxlength="32" placeholder="${esc(st.display_name)}" value="${esc(srvSt.nick)}"></div>
      <div class="nxps-f"><label for="nxsp">Server Pronouns</label><input class="in" id="nxsp" maxlength="40" placeholder="${esc(st.pronouns || 'same as main')}" value="${esc(srvSt.pronouns)}"></div>
      <div class="nxps-f"><div class="lb">Server Avatar</div>${avRow(srvSt.avatar, 's')}</div>
      <div style="display:flex;gap:8px;margin-top:16px"><button class="btn sec" data-x="sreset" style="flex:1">Reset</button><button class="btn" data-x="ssave" style="flex:2">Save for ${esc(s.name)}</button></div>`;
    bindTabs(); pv();
    body.querySelector('[data-x=sback]').onclick = async () => { if (dirtySrv() && !(await nxpsConfirm('Discard unsaved changes?', 'Your server profile changes are not saved.', 'Discard', 'Keep Editing', true))) return; srvSel = null; srvSt = srvInit = null; upd(); drawSrv(); };
    $('#nxsn', body).oninput = e => { srvSt.nick = e.target.value; pv(); upd(); }; $('#nxsp', body).oninput = e => { srvSt.pronouns = e.target.value; pv(); upd(); };
    body.querySelectorAll('[data-avs]').forEach(b => b.onclick = () => { srvSt.avatar = b.dataset.avs; body.querySelectorAll('[data-avs]').forEach(x => x.classList.toggle('on', x === b)); pv(); upd(); });
    body.querySelector('[data-avmain]').onclick = () => { srvSt.avatar = ''; body.querySelectorAll('[data-avs]').forEach(x => x.classList.remove('on')); body.querySelector('[data-avsts]').textContent = ''; pv(); upd(); };
    body.querySelector('[data-ups]').onclick = async () => { const f = await readImageFile(); if (!f) return; const t = body.querySelector('[data-avsts]'); t.textContent = 'Uploading…'; try { srvSt.avatar = await uploadImage(f, 400, true); t.textContent = '✓ photo set'; body.querySelectorAll('[data-avs]').forEach(x => x.classList.remove('on')); pv(); upd(); } catch (x) { t.textContent = x.message; } };
    const ssave = async body2 => { try { const r = await api('/ps/srv', { body: { server_id: s.id, ...body2 } }); Object.assign(s, { nick: r.nick, pronouns: r.pronouns, avatar: r.avatar }); srvSt = { nick: r.nick, pronouns: r.pronouns, avatar: r.avatar }; srvInit = { ...srvSt }; upd(); toast('Saved for ' + s.name + ' ✓'); if (typeof memberCache === 'object') delete memberCache[s.id]; drawSrv(); } catch (x) { toast(x.message); } };
    body.querySelector('[data-x=ssave]').onclick = () => ssave(srvSt);
    body.querySelector('[data-x=sreset]').onclick = () => ssave({ nick: '', pronouns: '', avatar: '' });
  }
  el.querySelector('[data-x=save]').onclick = async () => {
    const b = el.querySelector('[data-x=save]'); b.disabled = true; b.textContent = 'Saving…';
    try {
      if (dirtySrv() && srvSel) { const r = await api('/ps/srv', { body: { server_id: srvSel.id, ...srvSt } }); Object.assign(srvSel, r); srvInit = { ...srvSt }; if (typeof memberCache === 'object') delete memberCache[srvSel.id]; }
      if (dirtyMain()) {
        const d = await api('/me', { body: { display_name: st.display_name, bio: st.bio, note: st.note, banner: st.banner, avatar: st.avatar } }); S.me = d.me;
        await api('/ps/me', { body: { pronouns: st.pronouns, banner_img: st.banner_img, badges: st.badges } });
        for (const slot of ['deco', 'effect']) if (st[slot] !== init[slot]) await api('/pb/equip', { body: { slot, item: st[slot] || null } });
        await Promise.all([nxpsLoadMe(), pbLoad()]); if (PB.me) PB.cos[S.me.id] = { ...(PB.me.equip || {}), t: Date.now() }; NXPS.played[S.me.id] = 0;
      }
      close(); toast('Profile saved ✓'); if (S.tab === 'profile') renderTab(); else if (typeof pbDecorate === 'function') pbDecorate();
    } catch (x) { toast(x.message); b.disabled = false; b.textContent = 'Save'; }
  };
  drawMain(); upd();
}

/* ---------- SHOP ---------- */
let nxpsS = null, nxpsView = 'all', nxpsCarT = 0;
function nxpsMini(id) {
  const me = S.me; const b = nxpsBundle(id);
  if (b) { const its = b.items.map(nxpsItem).filter(Boolean); const dc = its.find(i => i.slot === 'deco'), fx = its.find(i => i.slot === 'effect');
    return `<div class="nxps-mini"><div class="mb" style="background:linear-gradient(135deg,${b.colors[0]},${b.colors[1]})">${fx ? nxpsFx(fx.id, true, 160) : ''}</div><span style="position:relative">${nxpsAv(me, 62, { deco: dc ? dc.id : '' })}</span></div>`; }
  const it = nxpsItem(id); if (!it) return '';
  if (it.slot === 'deco') return `<div class="nxps-mini">${nxpsAv(me, 64, { deco: id })}</div>`;
  if (it.slot === 'effect') return `<div class="nxps-mini"><div class="mb" style="background:linear-gradient(160deg,#2e1065,#111827)">${nxpsFx(id, true, 140)}</div><span style="position:relative">${nxpsAv(me, 46)}</span></div>`;
  if (it.slot === 'ring' || it.slot === 'frame') return `<div class="nxps-mini">${nxpsAv(me, 60, { [it.slot]: id })}</div>`;
  if (it.slot === 'profile') return `<div class="nxps-mini"><div class="mb"><div class="pbbg ${esc(id)}" style="position:absolute;inset:0"></div></div><span style="position:relative">${nxpsAv(me, 46)}</span></div>`;
  return typeof pbPreview === 'function' ? pbPreview(it) : '';
}
function nxpsSum(b) { return b.items.reduce((a, i) => a + ((nxpsItem(i) || {}).price || 0), 0); }
function nxpsBPrice(b, ownedList) { const own = ownedList || (PB.me ? PB.me.owned : []); const newOnes = b.items.filter(i => !own.includes(i)); const part = newOnes.reduce((a, i) => a + ((nxpsItem(i) || {}).price || 0), 0); return { price: newOnes.length === b.items.length ? b.price : Math.round(b.price * part / (nxpsSum(b) || 1)), newOnes }; }
function nxpsCardHtml(id, heart, ownedList) {
  const b = nxpsBundle(id), it = nxpsItem(id); if (!b && !it) return '';
  const own = ownedList || (PB.me ? PB.me.owned : []);
  const eq = it && PB.me && PB.me.equip[it.slot] === id && !ownedList;
  let pr;
  if (b) { const bp = nxpsBPrice(b, own); pr = !bp.newOnes.length ? `<span class="own">✓ Owned</span>` : `<span class="nxpr">${pbCoin()} ${bp.price} <s>${nxpsSum(b)}</s></span>`; }
  else pr = own.includes(id) ? `<span class="own">${eq ? '✓ Equipped' : '✓ Owned'}</span>` : `<span class="nxpr">${pbCoin()} ${it.price}</span>`;
  const vars = it && it.group ? nxpsItems().filter(x => x.group === it.group).length : 0;
  return `<div class="nxps-it ${b ? 'nxps-bcard' : ''}" data-open="${esc(id)}" role="button" tabindex="0"><div class="nxpv">${nxpsMini(id)}</div>${b ? `<span class="nxtag">BUNDLE · ${b.items.length} ITEMS</span>` : vars ? `<span class="nxtag">${vars} COLOURS</span>` : (it && /^(deco|fx)_/.test(id) ? '<span class="nxtag">NEW</span>' : '')}
    ${heart !== false ? `<button class="nxps-heart ${nxpsWished(id) ? 'on' : ''}" data-heart="${esc(id)}" aria-label="Wishlist">${nxpsWished(id) ? '♥' : '♡'}</button>` : ''}
    <b>${b ? b.emoji + ' ' : ''}${esc(b ? b.name : it.name)}</b>${pr}</div>`;
}
async function nxpsToggleWish(id) {
  const on = !nxpsWished(id);
  try { await api('/ps/wish', { body: { item: id, on } }); } catch (x) { return toast(x.message); }
  for (const l of [NXPS.shop && NXPS.shop.wish, NXPS.me && NXPS.me.wish]) if (l) { const i = l.indexOf(id); if (on && i < 0) l.unshift(id); if (!on && i >= 0) l.splice(i, 1); }
  toast(on ? '♥ Added to your wishlist' : 'Removed from wishlist');
}
function nxpsBindCards(root, after, giftTo) {
  root.querySelectorAll('[data-heart]').forEach(h => h.onclick = async e => { e.stopPropagation(); await nxpsToggleWish(h.dataset.heart); const on = nxpsWished(h.dataset.heart); h.classList.toggle('on', on); h.textContent = on ? '♥' : '♡'; if (after) after(); });
  root.querySelectorAll('[data-open]').forEach(c => c.onclick = () => nxpsItemSheet(c.dataset.open, { after, giftTo }));
}
async function nxpsOpenStore(view) {
  if (nxpsS && nxpsS.isConnected) nxpsS.remove();
  nxpsView = view === 'mine' ? 'mine' : view === 'wish' ? 'wish' : 'all';
  const sec = ['deco', 'effect', 'ring', 'frame', 'bubble', 'profile', 'nameplate', 'pfx', 'pframe'].includes(view) ? view : null;
  nxpsS = document.createElement('div'); nxpsS.className = 'pbx nxps-scr nxps-shop'; nxpsS.setAttribute('role', 'dialog'); nxpsS.setAttribute('aria-label', 'Shop');
  nxpsS.innerHTML = `<div class="nxhd"><button class="ib" data-x="back" aria-label="Back">←</button><b>Shop</b><button type="button" class="pbchip" data-x="coins" aria-label="Parabits">${pbCoin()}<span data-pbbal>${PB.me ? PB.me.bal : '…'}</span></button><button class="ib" data-x="wish" aria-label="Wishlist">♡</button><button class="ib" data-x="menu" aria-label="Menu">☰</button></div><div class="nxbd"></div>`;
  app.appendChild(nxpsS); const S0 = nxpsS;
  S0.nxBack = () => { if (nxpsView !== 'all') { nxpsView = 'all'; nxpsDrawStore(); return; } S0.remove(); nxpsS = null; clearInterval(nxpsCarT); };
  S0.querySelector('[data-x=back]').onclick = S0.nxBack;
  S0.querySelector('[data-x=coins]').onclick = () => { if (typeof pbOpenQuests === 'function') pbOpenQuests(); };
  S0.querySelector('[data-x=wish]').onclick = () => { nxpsView = nxpsView === 'wish' ? 'all' : 'wish'; nxpsDrawStore(); };
  S0.querySelector('[data-x=menu]').onclick = () => { const w = nxpsSheet(`<h2>Shop</h2><div class="mgroup"><button class="mitem" data-m="all"><span style="font-size:18px">🛍️</span><span class="grow">All items</span></button><button class="mitem" data-m="mine"><span style="font-size:18px">🎒</span><span class="grow">My items<br><small style="color:var(--dim)">Equip what you own or got as a gift</small></span></button><button class="mitem" data-m="wish"><span style="font-size:18px">💝</span><span class="grow">My wishlist</span></button><button class="mitem" data-m="earn"><span style="font-size:18px">🏆</span><span class="grow">Earn Parabits (Quests)</span></button></div><p class="note">Everything in the Shop is bought with Parabits only — never real money.</p>`);
    w.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { w.close(); if (b.dataset.m === 'earn') { if (typeof pbOpenQuests === 'function') pbOpenQuests(); return; } nxpsView = b.dataset.m; nxpsDrawStore(); }); };
  nxpsDrawStore();
  await Promise.all([pbLoad(), nxpsLoadShop()]); nxpsDrawStore();
  if (sec) { const h = S0.querySelector(`[data-sec=${sec}]`); if (h) h.scrollIntoView({ block: 'start' }); }
}
function nxpsDrawStore() {
  const S0 = nxpsS; if (!S0 || !S0.isConnected) return; const bd = S0.querySelector('.nxbd'); const d = PB.me, sh = NXPS.shop;
  if (typeof pbChips === 'function') pbChips();
  const wb = S0.querySelector('[data-x=wish]'); wb.textContent = nxpsView === 'wish' ? '♥' : '♡'; wb.style.color = nxpsView === 'wish' ? '#f43f5e' : '';
  if (!d || !sh) { bd.innerHTML = SKEL || '<p class="pb-note">Loading…</p>'; return; }
  const sy = bd.scrollTop; clearInterval(nxpsCarT);
  const items = d.items; const firstOfGroup = it => !it.group || items.find(x => x.group === it.group) === it;
  const grid = ids => `<div class="nxps-grid">${ids.map(id => nxpsCardHtml(id)).join('')}</div>`;
  let h = '';
  if (nxpsView === 'wish') { const ids = sh.wish.filter(id => nxpsItem(id) || nxpsBundle(id)); h = `<div class="nxps-h">💝 My Wishlist <small>${ids.length} saved</small></div><div class="nxps-lock">🔒 Only your friends can see your wishlist</div>${ids.length ? grid(ids) : '<div class="empty"><div class="big">♡</div>Tap ♡ on any item to save it here.</div>'}`; }
  else if (nxpsView === 'mine') { const ids = d.owned.filter(id => nxpsItem(id)); h = `<div class="nxps-h">🎒 My items <small>${ids.length} owned</small></div>${ids.length ? grid(ids) : '<div class="empty"><div class="big">🎒</div>You don\u2019t own anything yet.</div>'}`; }
  else {
    const feat = sh.featured.map(nxpsBundle).filter(Boolean);
    h = `<div class="nxps-car" id="nxcar">${feat.map(b => { const its = b.items.map(nxpsItem).filter(Boolean); const dc = its.find(i => i.slot === 'deco'), fx = its.find(i => i.slot === 'effect'); const bp = nxpsBPrice(b);
        return `<button class="nxps-slide" data-open="${b.id}" style="background:linear-gradient(135deg,${b.colors[0]},${b.colors[1]})">${fx ? nxpsFx(fx.id, true, 200) : ''}<span class="av-r">${nxpsAv(S.me, 92, { deco: dc ? dc.id : '' })}</span><span class="nxt"><small>Featured bundle</small><b>${b.emoji} ${esc(b.name)}</b>${bp.newOnes.length ? `<span class="nxpr">${pbCoin()} ${bp.price} · ${b.items.length} items</span>` : '<span class="nxpr">✓ Owned</span>'}</span></button>`; }).join('')}</div>
      <div class="nxps-dots" id="nxdots">${feat.map((b, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>
      <div class="nxps-h" data-sec="bundles">📦 Bundles <small>save Parabits</small></div>${grid(sh.bundles.map(b => b.id))}
      ${[['deco', '💫 Avatar Decorations'], ['effect', '✨ Profile Effects'], ['ring', '🌀 PFP Animations'], ['frame', '🎨 PFP Stickers'], ['bubble', '💬 Message Animations'], ['profile', '🌌 Profile Banners'], ['nameplate', '🪪 Nameplates'], ['pfx', '🎞️ PFP Effects'], ['pframe', '🖼️ Profile Frames'], ['theme', '🎨 Profile Themes'], ['badge', '🏅 Badges']].map(([k, l]) => `<div class="nxps-h" data-sec="${k}">${l} <small>${items.filter(i => i.slot === k && firstOfGroup(i)).length}</small></div>${grid(items.filter(i => i.slot === k && firstOfGroup(i)).map(i => i.id))}`).join('')}
      <p class="pb-note">Parabits only — no real money. Equipped items show to everyone on your profile and avatar.</p>
      <button class="pb-btn sec" style="width:100%" data-x="earn">🏆 Earn more Parabits</button>`;
  }
  bd.innerHTML = h; bd.scrollTop = sy;
  nxpsBindCards(bd, () => nxpsDrawStore());
  bd.querySelectorAll('.nxps-slide').forEach(s => s.onclick = () => nxpsItemSheet(s.dataset.open, { after: () => nxpsDrawStore() }));
  const er = bd.querySelector('[data-x=earn]'); if (er) er.onclick = () => { if (typeof pbOpenQuests === 'function') pbOpenQuests(); };
  const car = bd.querySelector('#nxcar');
  if (car) { const dots = [...bd.querySelectorAll('#nxdots i')]; const cur = () => Math.round(car.scrollLeft / (car.firstElementChild ? car.firstElementChild.offsetWidth + 10 : 1));
    car.onscroll = () => { const i = cur(); dots.forEach((x, k) => x.classList.toggle('on', k === i)); };
    let touched = false; car.addEventListener('pointerdown', () => { touched = true; });
    nxpsCarT = setInterval(() => { if (!car.isConnected) return clearInterval(nxpsCarT); if (touched || document.querySelector('.nxps-veil')) return; const n = dots.length; const i = (cur() + 1) % n; car.scrollTo({ left: i * (car.firstElementChild.offsetWidth + 10), behavior: 'smooth' }); }, 4000); }
}
function nxpsItemSheet(id, opts) {
  opts = opts || {}; let sel = id; let focus = null; // focus = one item of a bundle being previewed
  const w = nxpsSheet('<div id="nxis"></div>'); w.querySelector('.sheet').classList.add('nxps-sheet');
  const draw = () => {
    const b = nxpsBundle(sel), it = nxpsItem(sel); if (!b && !it) { w.close(); return; }
    const eq = (PB.me && PB.me.equip) || {}; const cos = { ...eq };
    let bubble = '';
    const apply = x => { if (!x) return; if (x.slot === 'bubble') bubble = x.id; else cos[x.slot] = x.id; };
    if (b) { if (focus) apply(nxpsItem(focus)); else b.items.forEach(i => apply(nxpsItem(i))); } else apply(it);
    const pm = (NXPS.me && NXPS.me.prof) || {};
    const card = nxpsCard({ u: S.me, pronouns: pm.pronouns, banner: S.me.banner, banner_img: pm.banner_img, note: S.me.note, cos, bubble, loopFx: true, badges: NXPS.me ? NXPS.me.badges.filter(x => NXPS.me.shown.includes(x.id)) : [] });
    const vars = it && it.group ? nxpsItems().filter(x => x.group === it.group) : [];
    let btn;
    if (b) { const bp = nxpsBPrice(b); btn = bp.newOnes.length ? `<button class="b1" data-buy>Buy with Parabits · ${pbCoin()} ${bp.price}${bp.price < nxpsSum(b) ? ` <s style="opacity:.55;font-weight:700">${nxpsSum(b)}</s>` : ''}</button>` : `<button class="b1 own" disabled>✓ You own this bundle</button>`; }
    else { const own = nxpsOwned(sel), isEq = eq[it.slot] === sel; btn = !own ? `<button class="b1" data-buy>Buy with Parabits · ${pbCoin()} ${it.price}</button>` : isEq ? `<button class="b1 eq" data-eq>✓ Equipped · tap to take off</button>` : `<button class="b1 own" data-eq>Owned · Equip</button>`; }
    $('#nxis', w).innerHTML = `${card}
      <div style="display:flex;align-items:flex-start;gap:10px"><div style="flex:1;min-width:0"><small style="color:var(--dim);font-weight:800;text-transform:uppercase;font-size:11px;letter-spacing:.05em">${b ? 'Bundle' : esc(NXPS_SLOTN[it.slot] || it.slot)}</small><h2 style="margin:2px 0 4px">${b ? b.emoji : it.emoji} ${esc(b ? b.name : it.name)}${it && it.cname ? ` <small style="color:var(--dim);font-size:14px">· ${esc(it.cname)}</small>` : ''}</h2>${it && it.desc ? `<p class="sub" style="margin:0">${esc(it.desc)}</p>` : ''}</div>
        <button class="nxps-heart ${nxpsWished(sel) ? 'on' : ''}" data-h style="position:static;flex:none;width:42px;height:42px;font-size:19px;background:#ffffff14">${nxpsWished(sel) ? '♥' : '♡'}</button></div>
      ${b ? `<div style="margin-top:10px;font-weight:800;font-size:13px">Bundle includes ${b.items.length} items <small style="color:var(--dim);font-weight:600">· tap one to preview it</small></div><div class="nxps-inc">${b.items.map(i => { const x = nxpsItem(i); return x ? `<button data-inc="${i}" class="${focus === i ? 'on' : ''}" title="${esc(x.name)}"><span class="nxps-mini" style="position:absolute;inset:0;transform:scale(.62)">${nxpsMini(i)}</span>${nxpsOwned(i) ? '<span style="position:absolute;bottom:3px;right:5px;font-size:12px">✅</span>' : ''}</button>` : ''; }).join('')}</div>` : ''}
      ${vars.length > 1 ? `<div style="margin-top:10px;font-weight:800;font-size:13px">Colour</div><div class="nxps-var">${vars.map(v => `<button data-var="${v.id}" class="${v.id === sel ? 'on' : ''}" style="background:${v.color}" aria-label="${esc(v.cname)}"></button>`).join('')}</div>` : ''}
      <div class="nxps-buy">${btn}<button class="b2" data-gift aria-label="Gift to a friend" title="Gift to a friend">🎁</button></div>
      <p class="note" style="text-align:center;margin-top:8px">${opts.giftTo ? '🎁 Tap the gift to send this to your friend' : 'You have ' + (PB.me ? PB.me.bal : 0) + ' Parabits · gifts go to friends only'}</p>`;
    const q = s => w.querySelector(s);
    q('[data-h]').onclick = async () => { await nxpsToggleWish(sel); draw(); if (opts.after) opts.after(); };
    w.querySelectorAll('[data-inc]').forEach(x => x.onclick = () => { focus = focus === x.dataset.inc ? null : x.dataset.inc; draw(); });
    w.querySelectorAll('[data-var]').forEach(x => x.onclick = () => { sel = x.dataset.var; draw(); });
    const bb = q('[data-buy]'); if (bb) bb.onclick = () => nxpsBuy(sel, () => { draw(); if (opts.after) opts.after(); });
    const be = q('[data-eq]'); if (be) be.onclick = async () => { try { await api('/pb/equip', { body: { slot: it.slot, item: eq[it.slot] === sel ? null : sel } }); await pbLoad(); PB.cos[S.me.id] = { ...(PB.me.equip || {}), t: Date.now() }; NXPS.played[S.me.id] = 0; if (typeof pbDecorate === 'function') pbDecorate(); toast(eq[it.slot] === sel ? 'Taken off' : '✓ Equipped'); draw(); if (opts.after) opts.after(); } catch (x) { toast(x.message); } };
    q('[data-gift]').onclick = () => nxpsGift(sel, opts.giftTo, () => { draw(); if (opts.after) opts.after(); });
  };
  draw(); return w;
}
async function nxpsBuy(id, after) {
  const b = nxpsBundle(id), it = nxpsItem(id); const price = b ? nxpsBPrice(b).price : it.price; const name = b ? b.name + ' bundle' : it.name;
  if (!PB.me || PB.me.bal < price) return toast(`Not enough Parabits — you need ${price - (PB.me ? PB.me.bal : 0)} more. Earn them in Quests!`);
  if (!(await nxpsConfirm(`Buy ${name}?`, `${price} Parabits will be taken from your balance (${PB.me.bal}). It shows on your profile right away.`, `Buy for ${price}`, 'Cancel'))) return;
  try {
    if (b) await api('/ps/buy', { body: { bundle: id } }); else await api('/pb/buy', { body: { item: id } });
    await Promise.all([pbLoad(), nxpsLoadShop(), nxpsLoadMe()]); PB.cos[S.me.id] = { ...(PB.me.equip || {}), t: Date.now() }; NXPS.played[S.me.id] = 0; if (typeof pbDecorate === 'function') pbDecorate();
    toast(`🎉 ${name} unlocked & equipped!`); if (after) after();
  } catch (x) { toast(x.message); }
}
async function nxpsGift(id, to, after) {
  const b = nxpsBundle(id), it = nxpsItem(id); const name = b ? b.name + ' bundle' : it.name;
  let fr; try { fr = (await api('/friends')).friends || []; } catch (x) { return toast(x.message); }
  const send = async f => {
    let owned = null; try { const wv = await api('/ps/wish/' + f.id); owned = wv.owned || null; } catch (e) {}
    const price = b ? nxpsBPrice(b, owned || []).price : it.price;
    if (!(await nxpsConfirm(`Gift ${name} to ${f.display_name}?`, `${price} Parabits from your balance (${PB.me ? PB.me.bal : 0}). They get it right away.`, `Send gift 🎁`, 'Cancel'))) return;
    try { const r = await api('/ps/gift', { body: { to: f.id, item: id } }); await pbLoad(); toast(`🎁 Sent ${name} to ${f.display_name}!`); if (after) after(); return r; } catch (x) { toast(x.message); }
  };
  if (to) { const f = fr.find(x => x.id === to); if (f) return send(f); }
  const w = nxpsSheet(`<h2>🎁 Gift ${esc(name)}</h2><p class="sub">Pick a friend. Gifts can only go to friends.</p><div class="mgroup">${fr.length ? fr.map(f => `<button class="mitem" data-f="${f.id}">${avatar(f, 36, false)}<span class="grow">${esc(f.display_name)}<br><small style="color:var(--dim)">@${esc(f.username)}</small></span><span class="chev">›</span></button>`).join('') : '<div class="empty" style="padding:20px">No friends yet — add some first!</div>'}</div>`);
  w.querySelectorAll('[data-f]').forEach(x => x.onclick = () => { w.close(); send(fr.find(f => f.id === +x.dataset.f)); });
}
function nxpsSheet(html) { const v = sheet(html); v.classList.add('nxps-veil'); return v; }
(function () { try { if (typeof pbOpenStore === 'function') pbOpenStore = function (cat) { return nxpsOpenStore(cat); }; } catch (e) {} })();
