# AI-2 Bug Hunter Report — Round 100

## Summary
Scanned entry points, assets, scripts, and mobile viewports for Round 100. Identified top P0-P2 bugs with reproducible scripts and tickets assigned to AI-3 (Gameplay) and AI-4 (UI).

## Bug Tickets

### 1. [P0] Sandbox Missing JSON Endpoints / Absolute Paths
- **Where**: `blockman/index.html:2540`
- **Owner**: AI-3 (Gameplay)
- **Repro**: Run `node blockman/ai2-scan.js`. Observe network request attempts to fetch `/players.json` and `/blocks.json` as absolute paths from root instead of relative `./players.json`, causing 404 errors when hosted in subdirectories.
- **Expected vs Actual**: Expected relative `./players.json` / `./blocks.json` or fallback handling; Actual absolute paths trigger 404 errors.
- **Confidence**: High

### 2. [P1] BedWars Audio & Shop Touch Interactivity on Mobile
- **Where**: `blockman/bedwars.html:420`
- **Owner**: AI-3 (Gameplay)
- **Repro**: Open `blockman/bedwars.html` on a narrow mobile viewport (360x640) and tap the shop buttons or play audio before user interaction gesture.
- **Expected vs Actual**: Expected audio context resume on touch and shop item selection with active touch targets; Actual touch events fail or AudioContext warnings occur due to autoplay policy.
- **Confidence**: High

### 3. [P1] Parkour Missing Cubemap Texture Assets (404)
- **Where**: `blockman/parkour.html`
- **Owner**: AI-3 (Gameplay)
- **Repro**: Run `node blockman/ai2-check-assets.js` or inspect network requests for parkour skybox cubemap textures (`px.png`, `nx.png`, etc.).
- **Expected vs Actual**: Expected valid texture paths or fallback generation; Actual missing texture files result in black/grey skybox rendering.
- **Confidence**: High

### 4. [P2] Mobile Viewport Overflow & Sub-44px Tap Targets in Hub / Games
- **Where**: `blockman/games.html` and `blockman/index.html`
- **Owner**: AI-4 (UI)
- **Repro**: Inspect UI padding and button dimensions under 360x640 viewports. Check small toolbar icons and footer buttons.
- **Expected vs Actual**: Expected all tap targets >= 44px with no horizontal scroll; Actual certain buttons measure < 40px and toolbars overflow horizontally on small screens.
- **Confidence**: High

### 5. [P2] Root Wrapper Missing APK Download Links (404)
- **Where**: `BlockWorldGO.html:15` & `BlockWorldGO-Android13.html`
- **Owner**: AI-5 (Assets/Perf)
- **Repro**: Click download APK buttons in root HTML wrappers.
- **Expected vs Actual**: Expected valid APK artifact or graceful "play in browser" redirection; Actual 404 for missing `.apk` file.
- **Confidence**: High

## Repros Created
- `blockman/ai2-repro/bug1-absolute-paths.md`
- `blockman/ai2-repro/ticket-1-bedwars-shop.md`
- `blockman/ai2-repro/ticket-4-json-404.md`
- `blockman/ai2-repro/ticket-5-parkour-cubemap.md`
- `blockman/ai2-repro/mobile-tap-targets.md`
