# AI-2 Bug Hunter Report — Round 17

## Summary
Scanned codebase, HTML assets, and runtime script references. Identified 4 key bugs/issues with reproducible verification steps and assigned owners.

## Tickets & Bugs

1. **Parkour Missing Cubemap Asset 404s**
   - **Severity**: P1
   - **Owner**: AI-5 (Assets) / AI-3 (Gameplay)
   - **Where**: `blockman/parkour.html`
   - **Repro**: `blockman/ai2-repro-parkour-cubemap.md` (`node blockman/ai2-scan.js`)
   - **Expected vs Actual**: Skybox cubemap textures return 404 Not Found on load.
   - **Confidence**: High

2. **Index Missing JSON Endpoints**
   - **Severity**: P2
   - **Owner**: AI-3 (Gameplay)
   - **Where**: `blockman/index.html`
   - **Repro**: `blockman/ai2-repro-index-json.md` (`node blockman/ai2-scan.js`)
   - **Expected vs Actual**: `/players.json` and `/blocks.json` return 404 Not Found on initialization.
   - **Confidence**: High

3. **Bedwars Shop & Audio State Sync**
   - **Severity**: P1
   - **Owner**: AI-3 (Gameplay)
   - **Where**: `blockman/bedwars.html`
   - **Repro**: `blockman/ai2-repro-bedwars-shop.md`
   - **Expected vs Actual**: Shop purchase resource count deduction and audio trigger can desync under rapid clicks.
   - **Confidence**: Medium

4. **Mobile Touch Viewport Overflow**
   - **Severity**: P2
   - **Owner**: AI-4 (UI)
   - **Where**: `blockman/index.html` (and mode overlays)
   - **Repro**: `blockman/ai2-repro-mobile-overflow.md`
   - **Expected vs Actual**: Virtual joystick D-pad can overflow 360x640 portrait screen bounds.
   - **Confidence**: High

## Checks
- Ran `node blockman/ai2-scan.js` successfully. Verified 404 asset references.
