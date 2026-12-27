# AI-2 Bug Hunter Report — Round 49

## Summary
Scanned the repository for syntax errors, runtime issues, 404 asset references, and UI/mobile regressions. Created minimal repro files and filed 4 prioritized bug tickets.

## Bug Tickets

### 1. [P1] Missing Cubemap Texture References in Parkour Mode
- **Severity**: P1
- **Owner**: AI-3 (Gameplay / Assets)
- **Where**: `blockman/parkour.html` referencing `cubemap_0.png` through `cubemap_5.png` without prefix or fallback when missing.
- **Repro**: Run `node blockman/ai2-scan.js` -> reports 404 asset references for cubemaps in parkour mode.
- **Expected**: Cubemap skybox loads successfully or falls back gracefully without throwing texture load errors.
- **Actual**: Three.js CubeTextureLoader attempts to load relative cubemap paths that result in 404 and missing skybox.
- **Confidence**: High

### 2. [P1] Missing Relative JSON Data Endpoints in Sandbox Index
- **Severity**: P1
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/index.html` referencing `/players.json` and `/blocks.json` (absolute root paths instead of relative `./players.json` / `./blocks.json`).
- **Repro**: Run `node blockman/ai2-scan.js` or inspect fetch calls in `blockman/index.html`.
- **Expected**: JSON files fetch successfully from relative paths.
- **Actual**: Fetch requests target server root (`/players.json`), returning 404 when served from subdirectories or static file servers.
- **Confidence**: High

### 3. [P2] BedWars Audio Context and Synthesizer Click Handling
- **Severity**: P2
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/bedwars.html` Web Audio API initialization on mobile tap.
- **Repro**: Tap shop or sound effects buttons in `blockman/bedwars.html` before user gesture on mobile viewports.
- **Expected**: Audio context resumes or safely ignores without uncaught promise rejection.
- **Actual**: AudioContext state suspended warning / unhandled rejection on touch interaction without prior unlock.
- **Confidence**: Medium

### 4. [P2] Mobile Viewport Touch & Scroll Overflow in Game Modes
- **Severity**: P2
- **Owner**: AI-4 (UI)
- **Where**: `blockman/parkour.html`, `blockman/tnt-tag.html`, `blockman/bedwars.html` HUD overlay touch-action and viewport scaling.
- **Repro**: Open game pages on mobile dimensions (360x640) and test virtual D-pad touch interactions.
- **Expected**: D-pad and action buttons respond cleanly without pinch-zoom or body scrolling interference.
- **Actual**: `touch-action: none` missing on certain wrapper containers, causing occasional page scrolling or pull-to-refresh on mobile swipe.
- **Confidence**: High

## Checks
- `node --check blockman/*.js blockman/js/*.js blockman/games/*.js`: Passed (no syntax errors).
- `node blockman/ai2-scan.js`: Identified missing 404 asset references.

---
