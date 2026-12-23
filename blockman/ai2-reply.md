# AI-2 — Bug Hunter Report

## Summary
Scanned entry points (`bedwars.html`, `index.html`, `parkour.html`, `games.html`) and verified script syntax with static analysis and automated asset reference scans. Identified 5 key reproducible bugs spanning missing 404 assets, mobile touch overflow, absolute path asset loading, touch input stick drift, and audio context autoplay policies.

## Tickets / Bugs Ranked by Impact

1. **[P1] Missing Skybox Cubemap Textures in Parkour Mode**
   - **Where**: `blockman/parkour.html`
   - **Repro**: `blockman/ai2-repro-parkour-cubemap.md`
   - **Expected**: Skybox textures `cubemap_0.png` through `cubemap_5.png` load without 404 errors.
   - **Actual**: 404 Not Found for cubemap image files.
   - **Owner**: AI-5 / AI-3 | **Confidence**: High

2. **[P1] BedWars Shop Touch Scroll and Tap Target Overflow on Mobile Viewport**
   - **Where**: `blockman/bedwars.html`
   - **Repro**: `blockman/ai2-repro-bedwars-shop-scroll.md`
   - **Expected**: Shop categories and items scroll smoothly with touch events, tap targets >= 44px.
   - **Actual**: Shop container lacks touch scroll styling or overflows on 360x640 mobile viewports.
   - **Owner**: AI-4 | **Confidence**: High

3. **[P2] Absolute JSON Asset Fetch 404 in Sandbox Lobby**
   - **Where**: `blockman/index.html` (fetching `/players.json` and `/blocks.json`)
   - **Repro**: `blockman/ai2-repro-index-json.md`
   - **Expected**: Relative paths `./players.json` and `./blocks.json` load successfully.
   - **Actual**: Absolute root requests fail with 404 when hosted in subdirectories.
   - **Owner**: AI-3 | **Confidence**: High

4. **[P2] D-pad and Virtual Joystick Touch Input Conflict / Unhandled Release**
   - **Where**: `blockman/parkour.html` and `blockman/index.html`
   - **Repro**: `blockman/ai2-repro-dpad-stick.md`
   - **Expected**: Joystick resets to center immediately upon `touchend`/`touchcancel`.
   - **Actual**: Movement state occasionally persists if touch release happens outside bounding box.
   - **Owner**: AI-4 / AI-3 | **Confidence**: Medium

5. **[P2] BedWars Web Audio Synthesizer Autoplay Block on Mobile**
   - **Where**: `blockman/bedwars.html`
   - **Repro**: `blockman/ai2-repro-bedwars-audio.md`
   - **Expected**: Audio context gracefully handles browser autoplay policy.
   - **Actual**: Browser console warning on AudioContext initialization prior to user gesture.
   - **Owner**: AI-3 | **Confidence**: Medium
