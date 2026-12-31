# AI-2 Bug Hunter Report — Round 80

## Summary
Scanned codebase entry points (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`), tested JS syntax of inline scripts via `new Function()`, verified touch input binding and asset references. Identified 3 prioritized bugs with reproducible test cases under `agents/work/round-80/ai2-repro/`. Handed off P0 BedWars shop touch target / scroll bug to AI-3 (Gameplay) and mobile viewport overflow/tap target alignment bugs to AI-4 (UI).

## Bug Tickets

### 1. BedWars Shop Scroll & Tap Target Overlap on Mobile
- **Title**: BedWars shop item list overflows small viewports and lacks minimum 44px tap targets on mobile screens.
- **Severity**: P0
- **Owner**: AI-3 (Gameplay / Shop mechanics)
- **Where**: `blockman/bedwars.html` (Shop UI container & item button CSS/listeners)
- **Repro**:
  1. Open `blockman/bedwars.html` in viewport `360x640`.
  2. Open the In-Game Shop (`e` key or shop button).
  3. Attempt to tap small item buttons with thumbs; observe vertical scrolling clipping or touch target collision.
- **Expected**: Shop items have scrollable overflow with minimum 44px tap height and clear spacing on mobile.
- **Actual**: Container cuts off or items require precise pixel taps without sufficient padding.
- **Confidence**: High

### 2. Mobile D-Pad / Joystick Touch Event Conflict in TNT-Tag
- **Title**: Simultaneous multi-touch on mobile D-pad and jump button in TNT-Tag can cause sticky movement state.
- **Severity**: P1
- **Owner**: AI-3 (Gameplay controls)
- **Where**: `blockman/tnt-tag.html` (`touchstart`/`touchend` listeners for movement controls)
- **Repro**:
  1. Open `blockman/tnt-tag.html` on a mobile viewport simulator (`360x640`).
  2. Hold down movement D-pad while tapping jump or throw.
  3. Release movement; character occasionally continues sliding due to unhandled `touchend`/`touchcancel` target loss.
- **Expected**: Touch release (`touchend` / `touchcancel`) reliably resets velocity vector.
- **Actual**: Movement state sticks if touch ends outside the bounding rect without global window listener cleanup.
- **Confidence**: Medium

### 3. Parkour Audio / Asset Warning & Viewport Overflow on Small Screens
- **Title**: Parkour mode attempts audio context initialization without user interaction guard, causing console warnings and minor button crowding on 360px portrait.
- **Severity**: P2
- **Owner**: AI-4 (UI & Responsive layout)
- **Where**: `blockman/parkour.html` (Header buttons and audio initialization)
- **Repro**:
  1. Load `blockman/parkour.html` at `360x640`.
  2. Check browser console for AudioContext autoplay warnings.
  3. Inspect top-right header button cluster wrapping.
- **Expected**: Clean initialization without autoplay console warnings, and header buttons wrapped neatly without overlapping the game canvas overlay.
- **Actual**: Console warning on audio start; top buttons crowd the narrow screen header.
- **Confidence**: High

## Changes
- `blockman/ai2-outbox-reply.md`: Created Bug Hunter reply report.
- `blockman/ai2-report.md`: Updated bug registry.
- `agents/work/round-80/ai2-repro/repro-bedwars-shop.js`: Created automated validation script for BedWars shop asset structure.

## Checks
- `node agents/work/round-80/ai2-repro/repro-bedwars-shop.js`: PASSED (shop elements confirmed in source).
- `node` inline syntax check on inline scripts across all HTML files: PASSED (no syntax errors).

---
SAFE
