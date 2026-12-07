# Nexus (by PARADOX) — 5-Phase Motion, Obsidian Prism Redesign & Android Release Plan

## Phase 1 Audit Findings
- **Build System (`build/build.mjs`):** Walks `src/`, minifies JS with `terser` (preserving top-level globals), CSS with `csso`, HTML with `html-minifier-terser`, hashes `?v=` query strings, and writes output to `site/`. Note: Capacitor webDir can point directly to `site/` (or mirror cleanly) without breaking `deploy.yml`.
- **Entry & Styles (`src/index.html`, `src/styles.css`, `src/theme.css`, `src/nx79redesign.css`):**
  - Core shell renders into `#app`, with `#nx53-splash` canvas splash screen (`src/nx53splash.js`).
  - `src/nx79redesign.css` provides the Obsidian Prism dark theme (`#07080D`, `#0D0F18`, `#131624`, `#7C5CFF` / `#8B5CF6`). Adding blood-red (`#E11D48` / `#DC2626`) highlights and `#07070d` / `#0B0612` deep obsidian surfaces will unify the flagship look.
- **Core Screens & Modules:**
  - **Splash & Login (`renderAuth` in `src/app.js`, `src/nx53splash.js`):** Email/Username + Password login/signup with password strength meter, `Age Group (Safety Wall)` (`u18`/`18+`), and recovery links. Missing fluid water-wave hero header, water-ripple touch feedback, and Android APK / PWA install experience. *(Note: "Continue with Google" remains omitted per prior user request after OAuth code exchange removal.)*
  - **Home / Chats (`renderShell`, `renderChatTab`, `renderPanel`, `convRow` in `src/app.js`):** Bottom dock with `.npill` indicator, server rail, quick actions, and chat rows. Needs translucent floating glass dock upgrade, liquid wave header divider, staggered entrance transitions, and online status halos.
  - **Direct Messages, Typing & Voice Notes (`drawChatFrame`, `drawMessages`, `wireVoiceRecorder`, `toggleVoice`, `paintVoice`, `voiceHtml` in `src/app.js`):**
    - `.typing` currently uses static grey dots without harmonic wave aura or smooth mount/unmount transitions.
    - Voice recorder (`wireVoiceRecorder`) uses `AnalyserNode` time-domain peaks into a flat `#recwave` canvas, and `.voice` bubble lacks interactive waveform scrubbing, `1x` / `1.5x` / `2x` playback speed toggle, and pulsing blood-red/violet mic ring.
    - Long-press message menu lacks instant inline emoji reaction bar.
  - **Quickl, Notes & Media Reels Hub (`src/nx72notes.js`, `src/nx70quickl.js`, `renderMediaTab` in `src/app.js`):**
    - `nx72notes.js` renders horizontal note bubbles (`120A1A`) with small animated bars and song pills; needs angled quick-reaction pill strip on tap and upgraded Obsidian Prism glass surface.
    - `renderMediaTab` renders Instagram Reels via `public.media_reels` + `#feed`; can benefit from smooth scroll-snap feel and fluid card entrance.
  - **Profile & Owner Dashboard (`renderProfileTab` in `src/app.js`, `src/nx60.js`, `src/nx80owner.js`):**
    - Profile showcases banner, avatar, badges, friend code, and parabits. Missing an interactive Android APK Download card in Profile/Settings, Instagram profile link badge option, and refreshed executive styling in `nx60.js` (`#07070d` / `#0B0612` + violet/crimson accents).
  - **PWA & Android Release (`src/manifest.json`, `src/sw.js`, `.github/workflows/`):**
    - `manifest.json` uses `start_url: "/"` instead of relative `"./"` (critical for `/nexus-app/` subpath on GitHub Pages!).
    - No Capacitor configuration (`capacitor.config.json`) or Android wrapper / Gradle workflow (`build-apk.yml`) exists yet.

---

## Screen-by-Screen Checklist
- [ ] **Phase 2 — Signature Motion & Physics System (`src/nx81motion.css`, `src/nx81motion.js`, `src/app.js`)**
  - [ ] Multi-layered SVG/Canvas fluid water-wave headers & dividers + tactile water-ripple touch feedback on buttons, nav tabs, and auth surface (`transform`/`opacity` GPU-only, honors `prefers-reduced-motion`).
  - [ ] Spring-eased card slides (`cubic-bezier(0.22, 1, 0.36, 1)`), staggered entrance for chat rows, Quickls, and notes, and spring bottom-sheet transitions.
  - [ ] Harmonic liquid-wave typing indicator pill wired to existing typing events (`c.typing` / Supabase Realtime).
  - [ ] Studio voice-note recorder (pulsing blood-red/violet mic ring, live frequency equalizer bars via `AnalyserNode` with clean fallback, slide-to-cancel indicator) + interactive scrubbing waveform & `1x` / `1.5x` / `2x` speed toggle on voice bubbles.
  - [ ] Phase 2 Self-Check + Next Best Upgrade: build verification & modal/sheet swipe-down dismiss gesture or haptic/spring polish.
- [ ] **Phase 3 — Full-App Obsidian Prism Visual Redesign (`src/nx79redesign.css`, `src/app.js`, `src/nx72notes.js`, `src/nx60.js`)**
  - [ ] Login / Splash: animated wave hero header, `#07070d`/`#0B0612` obsidian glass card, violet/blood-red rim glow, sleek inputs.
  - [ ] Floating translucent glass bottom dock + animated liquid pill + unread pulse badges.
  - [ ] Chat list & DM thread: glassmorphic rows, online status halos, custom PFP ring frames, inline quick emoji reaction strip on message hold/context menu.
  - [ ] Notes & Reels Media Hub: angled emoji reaction chips on Notes, smooth vertical Reel card framing & scroll-snap polish.
  - [ ] Profile & Executive Owner Dashboard: Instagram handle badge/link on Profile + Obsidian Prism styling for `nx60.js` Owner Control Center.
  - [ ] Phase 3 Self-Check + Next Best Upgrade: build & responsive viewport check (`360px`–`430px`), contrast & safe-area polish.
- [ ] **Phase 4 — Native Android APK & Download Center (`capacitor.config.json`, `package.json`, `android/`, `src/manifest.json`, `src/sw.js`, `.github/workflows/build-apk.yml`, `src/app.js`)**
  - [ ] Fix `src/manifest.json` (`start_url: "./"`, theme `#07070d`) and enhance `src/sw.js` + `beforeinstallprompt` PWA installer.
  - [ ] Add Capacitor config (`com.paradox.nexus`, `Nexus`, `webDir: "site"`) + full Android Gradle project (`android/`) or CI-ready Capacitor Android scaffold.
  - [ ] Create `.github/workflows/build-apk.yml` for automated Android APK builds + GitHub Releases upload (`Nexus.apk`).
  - [ ] Build **"Get Nexus for Android (.apk)"** card & modal on Login screen and inside Profile/Settings with direct release download link, Releases fallback, version/Android 8.0+ badges, 3-step install guide, and Instant PWA Install button.
- [ ] **Phase 5 — Final Verification & Deployment**
  - [ ] Run `node build/build.mjs` + JS/JSON/CSS integrity checks.
  - [ ] Commit cleanly and `git push origin main` without breaking `deploy.yml`.
