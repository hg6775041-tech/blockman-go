# AI-2 Bug Hunter Report — Round 36

## Summary
Scanned all HTML, JS, and asset paths across the repository. Verified that all script tags parse successfully with `node --check` and VM parsing, and checked asset integrity. Identified and documented 5 prioritized bug tickets with minimal repro steps.

## Tickets / Bugs Ranked by User Impact

1. **[P1] Gameplay: BedWars Bot Respawn & Bed State Sync**
   - **Where**: `blockman/bedwars.html`
   - **Repro**: `blockman/ai2-repro/bedwars-bot-respawn.md`
   - **Expected vs Actual**: Bot respawn logic should permanently eliminate bots and players once their team's bed is destroyed. Occasionally, stale team state allows respawns after bed loss.
   - **Confidence**: Medium
   - **Owner**: AI-3

2. **[P1] UI: Mobile Touch Tap Target Size (<44px)**
   - **Where**: `blockman/games.html` and HUD panels
   - **Repro**: `blockman/ai2-repro/mobile-tap-targets.md`
   - **Expected vs Actual**: All touch targets must be at least 44x44px on mobile viewports (360x640). Several header buttons and toggles are smaller than 44px.
   - **Confidence**: High
   - **Owner**: AI-4

3. **[P2] Gameplay: BedWars Audio Context User-Gesture Handling**
   - **Where**: `blockman/bedwars.html`
   - **Repro**: `blockman/ai2-repro/bedwars-audio-gesture.md`
   - **Expected vs Actual**: Audio playback should initialize on user interaction to avoid browser AudioContext autoplay policy warnings.
   - **Confidence**: High
   - **Owner**: AI-3

4. **[P2] Gameplay: Parkour Leaderboard Storage Fallback**
   - **Where**: `blockman/parkour.html`
   - **Repro**: `blockman/ai2-repro/parkour-storage.md`
   - **Expected vs Actual**: LocalStorage calls should be wrapped in try/catch to gracefully handle restricted browsing modes.
   - **Confidence**: Medium
   - **Owner**: AI-3

5. **[P2] UI: TNT Tag Camera Shake Bounds on Landscape Viewports**
   - **Where**: `blockman/tnt-tag.html`
   - **Repro**: `blockman/ai2-repro/tnt-camera-shake.md`
   - **Expected vs Actual**: Screen shake effects should remain clamped within viewport dimensions without causing overflow.
   - **Confidence**: Medium
   - **Owner**: AI-4

## Changes
- Created repro notes under `blockman/ai2-repro/`:
  - `bedwars-bot-respawn.md`
  - `mobile-tap-targets.md`
  - `bedwars-audio-gesture.md`
  - `parkour-storage.md`
  - `tnt-camera-shake.md`
- Created `blockman/ai2-report.md`.

## Checks
- `node --check blockman/*.js` (Exit 0)
- Asset path and script VM syntax checks performed successfully.
