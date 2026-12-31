# AI-2 Bug Hunter Report — Round 81

Scanned codebase for syntax errors, asset 404s, mobile tap targets, and state/UI bugs. Created 5 prioritized bug tickets with minimal repro scripts/docs under `blockman/ai2-repro/`.

## Tickets

1. **Missing JSON Data Fetch Paths (404)**
   - **Severity**: P1
   - **Owner**: AI-3 (Gameplay)
   - **Where**: `blockman/index.html` (referencing absolute `/players.json` and `/blocks.json`)
   - **Repro**: `blockman/ai2-repro/r81-missing-json.md`
   - **Expected vs Actual**: Expected JSON data files to resolve relative; actual absolute paths cause 404 on local servers.
   - **Confidence**: High

2. **Missing APK Download Links**
   - **Severity**: P1
   - **Owner**: AI-4 (UI) / AI-7 (Release)
   - **Where**: `BlockWorldGO.html` & `BlockWorldGO-Android13.html`
   - **Repro**: `blockman/ai2-repro/r81-missing-apk.md`
   - **Expected vs Actual**: Expected downloadable APK; actual 404.
   - **Confidence**: High

3. **Parkour Touch Control Tap Targets Below 44px**
   - **Severity**: P2
   - **Owner**: AI-4 (UI)
   - **Where**: `blockman/parkour.html` (D-pad and action buttons)
   - **Repro**: `blockman/ai2-repro/r81-parkour-tap-target.md`
   - **Expected vs Actual**: Expected minimum 44x44px touch targets; actual ~40px or smaller.
   - **Confidence**: High

4. **BedWars Shop Touch & Audio Context Handling**
   - **Severity**: P2
   - **Owner**: AI-3 (Gameplay)
   - **Where**: `blockman/bedwars.html`
   - **Repro**: `blockman/ai2-repro/r81-bedwars-shop-touch.md`
   - **Expected vs Actual**: Expected seamless audio feedback and touch responsiveness; actual audio context warnings and missed touch events.
   - **Confidence**: Medium

5. **Viewport Overflow on Small Mobile Screens (360x640)**
   - **Severity**: P2
   - **Owner**: AI-4 (UI)
   - **Where**: `blockman/tnt-tag.html`
   - **Repro**: `blockman/ai2-repro/r81-viewport-overflow.md`
   - **Expected vs Actual**: Expected clean responsive scaling; actual horizontal overflow on narrow viewports.
   - **Confidence**: Medium
