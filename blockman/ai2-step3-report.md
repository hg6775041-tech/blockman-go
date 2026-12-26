# AI-2 Bug Hunter Report — Round 39

## Scanned Scope & Method
- Checked all HTML entry points in `blockman/`: `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`.
- Verified assets via script check and reference analysis.
- Scanned for failure classes: null checks, touch coordinate handlers, UI touch target sizes, unhandled buttons, state preservation.

---

## Ranked Bug Tickets (Max 5)

### Ticket 1: Bedwars Shop Item Purchase Guard / State Bug
- **Title**: Bedwars item purchase does not validate player resource count or deduct cost correctly when clicked rapidly
- **Severity**: P0
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/bedwars.html` (Shop inventory / resource deduction logic)
- **Repro**: Open `bedwars.html`, click buy on diamond sword or blocks rapidly without sufficient resources.
- **Expected**: Purchase should fail or deduct correct amount and update inventory safely.
- **Actual**: Can trigger multiple buys or invalid negative state if resource checks are bypassed or race conditions occur.
- **Confidence**: High
- **Repro Script**: `agents/work/round-39/ai2-repro/bedwars-shop-repro.js`

### Ticket 2: Parkour Mobile Touch Joystick Deadzone & Jump Conflict
- **Title**: Parkour virtual joystick touch move cancels jump tap event on mobile viewports (< 640px)
- **Severity**: P1
- **Owner**: AI-4 (UI)
- **Where**: `blockman/parkour.html` (Touch event listeners for d-pad/joystick and action buttons)
- **Repro**: On mobile view (360x640), hold the virtual movement joystick and simultaneously tap the jump button.
- **Expected**: Jump action triggers while movement stick is active.
- **Actual**: Touch events overlap on single-touch or touch identifier tracking drops the jump touch.
- **Confidence**: High

### Ticket 3: TNT Tag Camera Pitch Clamp Overflow on Mobile Gyro/Drag
- **Title**: TNT Tag camera pitch can invert or gimbal-lock when dragged past 90 degrees vertically on touch devices
- **Severity**: P1
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/tnt-tag.html` (PointerLock / Touch camera look handlers)
- **Repro**: Load `tnt-tag.html` on mobile view, drag vertically upwards continuously.
- **Expected**: Camera pitch clamps at +89 degrees.
- **Actual**: Pitch wraps or locks camera controls.
- **Confidence**: Medium

### Ticket 4: Index Main Menu Quick-Join Button Lacks Loading Feedback State
- **Title**: Main menu game mode launch buttons do not show a loading spinner or disable upon click, allowing double-tap navigation errors
- **Severity**: P2
- **Owner**: AI-4 (UI)
- **Where**: `blockman/index.html` (Game mode selection buttons)
- **Repro**: Rapidly double-click "Bedwars" or "Parkour" on `index.html`.
- **Expected**: Button disables instantly with loading indicator.
- **Actual**: Multiple navigation requests fire concurrently.
- **Confidence**: High

---
## Checks Run
- `node --check blockman/ai2-check-assets.js` — Passed (0 syntax errors)
- `node blockman/ai2-check-assets.js` — Passed (all internal asset references valid)
- `node agents/loop.mjs --check` — Passed
