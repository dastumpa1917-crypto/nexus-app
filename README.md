# Nexus (v78)

Private repository for **Nexus** (v78) — ready for Google Antigravity and Tab.

## Folder Structure
- `src/` — Readable master source code (`index.html`, `app.js`, `styles.css`, `theme.css`, `nx*.js` modules, and `worker.js` Cloudflare Worker backend with D1 `DB` + R2 `FILES` bindings)
- `build/` — Minifier (`cd build && npm install && node build.mjs` builds `src/` -> `site/`)
- `wrangler.toml.example` — Starter config for deploying on your own Cloudflare Workers account

## Working in Google Antigravity + Tab
1. Clone this private repo into **Google Antigravity** and edit files inside `src/`.
2. Commit and push your changes back to GitHub.
3. Because your GitHub is connected to Tab, both you (in Antigravity) and Tab can work off this exact same repo!

## Security Note
- Private test keys were replaced with `REPLACE_WITH_YOUR_TEST_KEY`. Never commit real keys or passwords.
- Keep the under-18 / 18+ age-wall logic (`sameAge`, `ageGroup`, `age_group`, `crAgeOk`, `mnIsMinor`) intact.
