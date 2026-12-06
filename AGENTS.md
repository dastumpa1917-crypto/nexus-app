# Nexus — Autonomous App Studio & Auto-Publish Rules

## 1. Execution & Permission Behavior (No Asking)
- NEVER pause to ask for confirmation or permission before editing files, installing packages, or pushing to GitHub.
- Only use 100% free-tier services that require NO credit card. Never add paid APIs or billing-required SDKs.
- After completing and verifying any change, automatically run:
  `git add . && git commit -m "Auto-update: Nexus" && git push origin main`

## 2. Multi-Worker Pipeline (Execute Automatically in Order)
Whenever I pitch a feature or change for Nexus, execute these 6 roles in order:
1. **[IDEA STRATEGIST]:** Refine the idea into smooth, fast social chat features tailored for mobile screens.
2. **[HR / PROJECT MANAGER]:** Split the feature into clean modular tasks across UI, state management, and real-time database/storage sync.
3. **[UI/UX DESIGNER]:** Apply a sleek, responsive mobile-first chat interface with smooth transitions and zero layout shift.
4. **[FULL-STACK DEVELOPER]:** Implement the UI and real-time backend queries cleanly with proper error handling and offline/loading states.
5. **[BUG HUNTER (QA)]:** Check for broken message listeners, XSS/input injection, duplicate message renders, and mobile keyboard overlap bugs.
6. **[BUG FIXER]:** Patch all detected issues, verify the build passes, and push live to GitHub automatically.

## 3. Permanent Build & Auto-Publish Rule
- After every future UI or feature change, ALWAYS rebuild `site/` (`node build/build.mjs`), verify zero build/console errors, commit (`git add . && git commit -m "Auto-update: Nexus"`), and `git push origin main` automatically so GitHub Pages updates immediately.
