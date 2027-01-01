# Nexus — Independent Source Repository

**Live Deployment:** Auto-deployed to GitHub Pages (`https://dastumpa1917-crypto.github.io/nexus-app/`) via [deploy.yml](.github/workflows/deploy.yml) on every push to `main`.

Full standalone codebase for **Nexus** (Obsidian Prism UI + Supabase adapter + modular config & ad slots), ready to edit freely in **Google Antigravity** with zero lock-in.

---

## Project Map

- `src/` — Master readable source files (always edit here, never directly in `site/`):
  - `src/nx_config.js` — Central `NEXUS_CONFIG` / `NEXUS_RULES` (app name, theme accents, locked `u18`/`18+` age-wall metadata, upload limits, feature toggles, and `owner` / `elder` / `moderator` role badges)
  - `src/nx80ads.js` & `src/nx80ads.css` — Modular, toggleable Ad & Sponsor Manager (`NEXUS_ADS_CONFIG`) for **Media**, **Open Media**, and **Discover**
  - `src/nx79redesign.css` & `src/theme.css` — Obsidian Prism UI theme and layout styles
  - `src/nx53splash.js` & `src/nx53splash.css` — Opening splash animation
  - `src/nx_supabase.js` & `supabase/migrations/20261206_init_nexus.sql` — Supabase backend adapter and schema
  - `src/app.js` & `src/nx*.js` — Core chat, Quickl, Notes, Media, Open Media, Servers, Discover, Shop, and Profile modules
  - `src/worker.js` — Optional Cloudflare Worker backend (D1 `DB` + R2 `FILES`)
- `build/build.mjs` — Self-contained minifier that compiles `src/` into `site/`
- `wrangler.toml.example` — Starter config for optional Cloudflare Workers deployment

---

## Quick Edit Guide (in Google Antigravity)

### 1. Edit App Name, Rules, Upload Limits & Feature Toggles
Open `src/nx_config.js` and edit `NEXUS_CONFIG`:
- Change `appName`, `theme` colors, `uploadLimits`, or `roles` (`owner`, `elder`, `moderator`).
- Turn any section on or off inside `features` (`chats`, `quickl`, `notes`, `media`, `openMedia`, `servers`, `discover`, `shop`).
- Keep the under-18 / 18+ age-wall separation (`sameAge`, `ageGroup`, `age_group`, `crAgeOk`, `mnIsMinor`) strictly intact.

### 2. Edit UI Theme & Animations
- Main visual redesign & dark surfaces: `src/nx79redesign.css` and `src/theme.css`
- Opening animation: `src/nx53splash.js` and `src/nx53splash.css`

### 3. Configure Ad & Sponsor Slots
Open `src/nx80ads.js` and edit `NEXUS_ADS_CONFIG`:
- Set `enabled: true` when you are ready to show ads or sponsors.
- Set `previewPlaceholdersOnLocalhost: true` to preview slot placements while testing on `127.0.0.1` / `localhost`.
- Choose a `provider` per slot (`mediaFeed`, `openMediaFeed`, `discoverTab`):
  - `'custom'` — fill in `sponsor.title`, `description`, `cta`, `url`, `image`
  - `'adsense'` — fill in `adsenseClient` (`ca-pub-...`) and each slot's `adsenseSlot` *(note: Google AdSense requires an 18+ / parent account)*
  - `'adsterra'` — fill in `scriptSrc` and optional `containerId`

---

## Build Locally

```bash
cd build
npm install
node build.mjs
```

This generates the production-ready minified `site/` folder.

---

## Deploy `site/` for $0/month

### Option A: Vercel ($0 Hobby tier — works with private GitHub repos + Supabase)
1. Push your latest commit to `main` on GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import `dastumpa1917-crypto/nexus-app`.
3. Set:
   - **Build Command:** `cd build && npm install && node build.mjs`
   - **Output Directory:** `site`
4. Click **Deploy**. Every `git push` to `main` auto-deploys live over HTTPS for $0/month.

### Option B: GitHub Pages ($0 — public repo)
1. Make the repository public in GitHub → **Settings** → **Danger Zone** (or use GitHub Pro for private Pages).
2. Add a workflow in `.github/workflows/pages.yml` that runs `cd build && npm ci && node build.mjs` and uploads `site/` via `actions/upload-pages-artifact` + `actions/deploy-pages`.

### Option C: Cloudflare Workers ($0 Free tier — if using `src/worker.js`)
1. Copy `wrangler.toml.example` to `wrangler.toml` and fill in your own Cloudflare D1 and R2 IDs.
2. Run `cd build && npm install && node build.mjs && cd .. && npx wrangler deploy`.

---

## Security Reminder
- Never commit API keys, GitHub personal access tokens (`ghp_...`), or keystore passwords into Git or paste them in chat.
