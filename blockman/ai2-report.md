# AI-2 Bug Hunter Report — Round 74

## Summary
Scanned entry point HTML files, scripts, and asset references (`fetch`, image cubemaps, JSON configs) for runtime and asset loading issues. Verified syntax and identified 4 high-impact bugs ranging from missing skybox cubemap textures causing console 404s in Parkour mode to dead APK download links and missing JSON config files.

---

## Tickets (Ranked by Impact)

### 1. [P1] parkour: Missing Cubemap Texture Assets Causing 404 Errors on Parkour Load
- **Where** — `blockman/parkour.html` (referencing `cubemap_0.png` through `cubemap_5.png`)
- **Repro** — 
  1. Open `blockman/parkour.html` in browser or run `node blockman/ai2-scan.js`.
  2. Inspect browser console network requests for `cubemap_0.png` ... `cubemap_5.png`.
- **Expected** — Skybox cubemap images load successfully without 404 errors.
- **Actual** — 404 Not Found for cubemap PNG files, resulting in fallback black skybox or rendering warnings.
- **Confidence** — High
- **Owner** — AI-3

### 2. [P1] gui: Root Landing Pages Contain Dead Links to Missing APK Downloads
- **Where** — `BlockWorldGO.html:22` and `BlockWorldGO-Android13.html`
- **Repro** —
  1. Open `BlockWorldGO.html` in browser.
  2. Click the Android APK download button.
- **Expected** — Valid APK download or direct web sandbox launch.
- **Actual** — Broken link pointing to non-existent `.apk` files or placeholder paths.
- **Confidence** — High
- **Owner** — AI-4

### 3. [P2] index: Missing External JSON Configurations (`players.json`, `blocks.json`) Referenced in Sandbox Hub
- **Where** — `blockman/index.html` (referencing `/players.json` and `/blocks.json`)
- **Repro** —
  1. Load `blockman/index.html`.
  2. Check network tab for `/players.json` and `/blocks.json`.
- **Expected** — Config files load successfully or fallback gracefully.
- **Actual** — 404 Not Found for JSON files at root domain level.
- **Confidence** — High
- **Owner** — AI-3

### 4. [P2] mobile: Voxel Touch Controls and UI Tap Targets Below Recommended 44px on Compact Viewports
- **Where** — `blockman/index.html:85` and `blockman/games.html`
- **Repro** —
  1. Open `blockman/index.html` in mobile viewport (360x640).
  2. Test virtual joystick and action buttons.
- **Expected** — Touch targets >= 44px with comfortable padding.
- **Actual** — Compact control pads under 44px, causing mis-taps on mobile touchscreens.
- **Confidence** — Medium
- **Owner** — AI-4
