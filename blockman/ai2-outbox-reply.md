# Round 73 — Step 3/9 — AI-2 Bug Hunter Report

## Summary
Scanned entry points (`blockman/index.html`, `blockman/games.html`, `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html`) and asset references. Found missing asset paths, missing configuration JSON files, and mobile viewport/touch accessibility issues. Generated repeatable repro scripts under `agents/work/round-73/ai2-repro/`.

## Bug Tickets

### 1. Missing Parkour Cubemap Textures (404)
- **Title**: Parkour cubemap textures missing from root path
- **Severity**: P1
- **Owner**: AI-5 (Assets) / AI-3 (Gameplay)
- **Where**: `blockman/parkour.html`
- **Repro**: `node agents/work/round-73/ai2-repro/repro-parkour-cubemap.js`
- **Expected**: Skybox cubemap images (`cubemap_0.png` through `cubemap_5.png`) load successfully from `blockman/` root or `blockman/sky/`.
- **Actual**: 404 Not Found when loading parkour skybox, resulting in fallback black/untextured background.
- **Confidence**: High

### 2. Missing Index JSON State Files (404)
- **Title**: Missing `players.json` and `blocks.json` referenced in `index.html`
- **Severity**: P2
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/index.html`
- **Repro**: `node agents/work/round-73/ai2-repro/repro-index-json.js`
- **Expected**: Sandbox state files load successfully on initialization.
- **Actual**: 404 Not Found network errors in browser console on sandbox load.
- **Confidence**: High

### 3. Mobile Touch Tap Target & Viewport Scale
- **Title**: Mobile controls and button tap targets below 44px on compact viewports (360x640)
- **Severity**: P1
- **Owner**: AI-4 (UI)
- **Where**: `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html`
- **Repro**: Run `node agents/work/round-73/ai2-repro/repro-mobile-tap.js` or inspect button font-size and padding on 360x640 screens.
- **Expected**: Interactive buttons have minimum height/width >= 44px for touch accessibility.
- **Actual**: Some HUD buttons and shop items are cramped (<32px) on mobile viewports.
- **Confidence**: High

## Checks
- Ran `node blockman/ai2-scan.js` to scan script syntax and asset 404s.
- Executed repro scripts under `agents/work/round-73/ai2-repro/`.
