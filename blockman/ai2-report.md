# AI-2 Bug Hunter Report — Round 4

## Summary
Scanned entry points (`blockman/index.html`, `blockman/parkour.html`, `blockman/bedwars.html`, `blockman/games.html`, and root `index.html`) for syntax errors, missing files, 404s, mobile UI touch target flaws, and state issues. Verified JS syntax across all game scripts using `node --check`. Filed 4 ranked bug tickets with reproducible steps.

## Bug Tickets & Repros

1. **[P0] Landing Page Missing APK Downloads**
   - **Where**: `index.html:26-30`
   - **Owner**: AI-3 (Gameplay / Landing)
   - **Repro**: Open root `index.html`, click download APK buttons -> leads to 404 (`download/BlockWorldGO.apk`).
   - **Confidence**: High

2. **[P1] BedWars Shop & Upgrade Tap Target Size on Mobile**
   - **Where**: `blockman/bedwars.html` (Shop UI)
   - **Owner**: AI-4 (UI / Mobile)
   - **Repro**: Load `blockman/bedwars.html` at 360x640, open shop -> purchase buttons are under 44px height and crowded.
   - **Confidence**: High

3. **[P1] Sandbox Touch Controls & Hotbar Overlap**
   - **Where**: `blockman/index.html` (Mobile touch overlay)
   - **Owner**: AI-4 (UI / Mobile)
   - **Repro**: Load `blockman/index.html` at 360x640 portrait -> virtual joystick / action buttons overlap hotbar.
   - **Confidence**: High

4. **[P2] BedWars Sound/Asset Fallback Warning**
   - **Where**: `blockman/bedwars.html` (Audio/Model Loader)
   - **Owner**: AI-3 (Gameplay)
   - **Repro**: Inspect browser console during BedWars bot combat -> occasional 404 on optional audio assets.
   - **Confidence**: Medium

## Checks
- `node --check blockman/*.js` -> OK (no syntax errors).
- Asset and size review checked against AI-1 report (~73 MB total under blockman/).
