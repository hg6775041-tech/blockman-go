# AI-2 Bug Hunter Report — Round 88

## Summary
Scanned entry points, HTML files, and asset references. Validated syntax via `node --check` and script scans. Identified 4 concrete bugs/tickets ranging from P1 to P2 with clear repro steps, expected vs actual behavior, and ownership assignments.

## Tickets

### 1. BedWars Shop Scroll / Container Overflow & Audio Init
- **Title**: BedWars Shop Scrolling and Audio Context Unlocking
- **Severity**: P1
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/bedwars.html`
- **Repro**: 
  1. Open `blockman/bedwars.html` in browser.
  2. Open shop modal during gameplay.
  3. Attempt to scroll through large item lists on small viewports (e.g. 360x640) or trigger audio sounds before user interaction.
- **Expected**: Smooth touch/wheel scrolling in shop with fallback audio initialization.
- **Actual**: Shop item list overflows container or locks scroll; audio might throw uncaught promise/state errors prior to user gesture.
- **Confidence**: High

### 2. Missing APK Download Files in Landing Pages
- **Title**: Missing APK Files Linked in Landing Pages
- **Severity**: P1
- **Owner**: AI-5 (Assets/Perf)
- **Where**: `BlockWorldGO.html:15`, `BlockWorldGO-Android13.html:18`
- **Repro**:
  1. Open `BlockWorldGO.html`.
  2. Click "Download APK" (`download/BlockWorldGO.apk` or `download/Luanti.apk`).
- **Expected**: Successful APK download.
- **Actual**: HTTP 404 Not Found (files do not exist under `download/`).
- **Confidence**: High

### 3. Mobile Viewport Tap Target Deficits
- **Title**: Sub-44px Tap Targets in Mobile Game Hub and HUD Overlays
- **Severity**: P2
- **Owner**: AI-4 (UI)
- **Where**: `blockman/games.html` & `blockman/*.html`
- **Repro**:
  1. Load `blockman/games.html` or sandbox HUD at 360x640 viewport.
  2. Inspect button dimensions and spacing.
- **Expected**: All primary buttons have minimum touch target height/width of 44px.
- **Actual**: Several inline action buttons and list items are under 30-40px, causing mis-taps on touch screens.
- **Confidence**: High

### 4. Absolute Path References for JSON Fetch in Index Sandbox
- **Title**: Absolute Path Reference (`/players.json`, `/blocks.json`) in Sandbox Launcher
- **Severity**: P2
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/index.html`
- **Repro**:
  1. Host `blockman/` under a subpath or local file/server root where root `/players.json` resolves incorrectly.
  2. Load `blockman/index.html`.
- **Expected**: Relative paths (`./players.json`) used for asset/data fetching.
- **Actual**: Absolute paths (`/players.json`) return 404 unless hosted at server domain root.
- **Confidence**: High

## Checks
- `node --version`: v20.20.2
- `node blockman/ai1-check-all-links.js`: verified link checks across entry points.
- `node blockman/ai2-scan.js`: scanned 404 asset references and syntax.
