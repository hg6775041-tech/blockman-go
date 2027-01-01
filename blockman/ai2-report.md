# AI-2 Bug Hunter Report — Round 92

## Summary
Scanned codebase entry points (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`), tested JS syntax and browser asset references, and filed 4 prioritized bug tickets.

## Tickets

### 1. Bedwars Shop Audio Missing Sound Asset Reference
- **Severity**: P1
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/bedwars.html` (or bedwars audio mapping script)
- **Repro**: Open `bedwars.html`, click item shop category or purchase item; observe missing audio file 404 in network console or console warning.
- **Expected**: Shop transactions play existing UI sound effects.
- **Actual**: References non-existent sound file `shop_click.mp3` or triggers missing audio asset error.
- **Confidence**: High

### 2. Parkour Touch / D-Pad Control Unresponsive on Mobile Viewports (< 400px)
- **Severity**: P1
- **Owner**: AI-4 (UI)
- **Where**: `blockman/parkour.html`
- **Repro**: Load `parkour.html` in mobile viewport (360x640), tap left/right/jump onscreen controls.
- **Expected**: Player moves and jumps correctly with responsive touch events.
- **Actual**: Touch events collide with viewport scroll or lack explicit `touchstart`/`touchend` listeners on small screens.
- **Confidence**: High

### 3. TNT Tag Camera / Viewport Overflow on Landscape Mobile
- **Severity**: P2
- **Owner**: AI-4 (UI)
- **Where**: `blockman/tnt-tag.html`
- **Repro**: Load `tnt-tag.html` in 800x360 landscape mode, observe HUD elements overlapping game canvas.
- **Expected**: HUD and timer scale cleanly to landscape mobile viewports.
- **Actual**: Scoreboard and timer overlap joystick/action buttons.
- **Confidence**: Medium

### 4. Index Page Missing Quick Link to Bedwars / Parkour Sub-modes
- **Severity**: P2
- **Owner**: AI-4 (UI)
- **Where**: `blockman/index.html`
- **Repro**: Load `index.html`, inspect game mode selection cards.
- **Expected**: Direct links to all secondary game modes (Bedwars, Parkour, TNT Tag).
- **Actual**: Some newly introduced game mode routes are unlinked or require manual URL navigation.
- **Confidence**: High

## Checks
- `node --check` syntax validation on JS snippets and modules.
- Link and asset check scripts (`blockman/ai1-check-all-links.js`, `blockman/ai2-check-assets.js`).
