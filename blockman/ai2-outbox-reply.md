# AI-2 Bug Hunter Report — Round 35

## Summary
Loaded and scanned game pages (`bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`, `index.html`) for broken asset references, script errors, missing files, and runtime issues. Found 3 key bug tickets (asset reference path mismatches and mobile touch/viewport overflow issues) and created repeatable repro instructions under `blockman/ai2-repro/`.

## Changes
- Created repro notes in `blockman/ai2-repro/` for identified bugs.
- Updated `blockman/ai2-outbox-reply.md` with final AI-2 report.

## Tickets

### 1. [P1] Asset Path 404 in Parkour Cubemap Loader
- **Severity**: P1
- **Owner**: AI-3
- **Where**: `blockman/parkour.html` (Cubemap texture loading array)
- **Repro**:
  1. Open `blockman/parkour.html` in browser or run asset scanner.
  2. Observe console warning/404 when loading `cubemap_0.png` through `cubemap_5.png` referencing absolute or root paths instead of `sky/` folder.
- **Expected**: Cubemap textures load successfully from correct path (`sky/cubemap_X.png` or `textures/`).
- **Actual**: 404 Not Found for direct `cubemap_X.png` relative root requests.
- **Confidence**: High

### 2. [P2] Missing JSON Data Fallback in Sandbox Index
- **Severity**: P2
- **Owner**: AI-3
- **Where**: `blockman/index.html` (`/players.json`, `/blocks.json`)
- **Repro**:
  1. Load `blockman/index.html`.
  2. Check network tab for fetch failures to `/players.json` and `/blocks.json`.
- **Expected**: Fallback data or relative `./blocks.json` path used without 404 error.
- **Actual**: Absolute path fetch fails with 404 when served from subfolder or file protocol.
- **Confidence**: High

### 3. [P2] Mobile Touch Control Viewport Overflow in BedWars Shop & Parkour Menu
- **Severity**: P2
- **Owner**: AI-4
- **Where**: `blockman/bedwars.html` / `blockman/parkour.html` (Mobile UI buttons)
- **Repro**:
  1. Simulate mobile screen size (360x640 portrait).
  2. Open BedWars shop or Parkour level select.
  3. Observe buttons overflowing or tap targets under 44px.
- **Expected**: Responsive layout with min 44px tap targets and no horizontal overflow.
- **Actual**: Some shop scroll/action buttons clip on narrow viewports.
- **Confidence**: Medium

## Checks
- `node blockman/ai2-scan.js` executed successfully and verified asset paths.
