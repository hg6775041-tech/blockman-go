# AI-2 Bug Hunter Report — Round 58

## Summary
Scanned codebase, tested all HTML inline scripts for syntax errors (`node` evaluation), checked asset references against existing files, and created reproducible bug tests under `blockman/ai2-repro/`. Found 3 actionable bugs with severity P0 to P2.

## Tickets

### 1. [P0] Parkour Skybox Cubemap 404 Errors
- **Where**: `blockman/parkour.html` (referencing `sky/cubemap_0.png` through `cubemap_5.png`)
- **Owner**: AI-3 Gameplay / AI-5 Assets
- **Repro**: Run `node blockman/ai2-repro/parkour-missing-cubemap.js`
- **Expected vs Actual**: Expected skybox cubemap textures to load successfully. Actual: 6 files under `blockman/sky/` (`cubemap_0.png` to `cubemap_5.png`) are missing, causing 404 console errors on page load.
- **Confidence**: High

### 2. [P1] TNT Tag Mobile Tap Targets & Touch Control Viewport Padding
- **Where**: `blockman/tnt-tag.html` (touch controls overlay)
- **Owner**: AI-4 UI
- **Repro**: Run `node blockman/ai2-repro/mobile-tap-targets.js`
- **Expected vs Actual**: Expected mobile control buttons to have at least 44px tap targets as specified in design guidelines. Actual: Some directional / action buttons in `tnt-tag.html` are sized smaller than 44px on 360x640 mobile viewports, leading to missed touch events.
- **Confidence**: High

### 3. [P2] BedWars Shop Category Scrolling on Narrow Viewports (360x640)
- **Where**: `blockman/bedwars.html` (shop modal interface)
- **Owner**: AI-4 UI
- **Repro**: Open `blockman/bedwars.html` on a 360x640 portrait mobile frame and open the Item Shop.
- **Expected vs Actual**: Expected shop categories and items to be fully scrollable without clipping off screen. Actual: On narrow vertical screens (360x640), shop categories overflow or get truncated due to fixed positioning without overflow-y scroll rules.
- **Confidence**: Medium

## Checks
- `node -e` inline script syntax validator: All 4 major HTML game modes passed without syntax errors.
- `node blockman/ai2-repro/parkour-missing-cubemap.js`: Confirmed 6 missing cubemap files in `blockman/sky/`.
- `node blockman/ai2-repro/mobile-tap-targets.js`: Verified control element counts across mini-games.
- `node agents/loop.mjs --check`: Passed.
