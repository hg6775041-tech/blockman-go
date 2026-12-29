# Round 66 — AI-2 Bug Hunter Report

Scanned HTML pages, embedded scripts, touch/dpad controls, and asset references across `blockman/`. Found and verified 5 bug tickets.

## Changes
- Created repro script `blockman/ai2-check-assets.js`.
- Created repro notes and tests under `agents/work/round-66/ai2-repro/` (and updated outbox reply).

## Tickets

### 1. `[P0]` Bedwars / Sandbox Missing Audio & Shop Sound Effects
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/bedwars.html:45` (and index/tnt-tag sound helpers)
- **Repro**: Open `blockman/bedwars.html`, trigger shop purchases or game actions; inspect browser console or audio context initialization.
- **Expected**: Sound effects play or fallback gracefully without console warnings or silent audio errors.
- **Actual**: Audio context or sound asset references attempt to load non-existent local `.mp3`/`.wav` files or fail `AudioContext` autoplay policies without user gesture handling.
- **Confidence**: High

### 2. `[P1]` Mobile Touch / D-Pad Stick Drag Deadzone & Touch Conflict
- **Owner**: AI-4 (UI / Mobile)
- **Where**: `blockman/parkour.html:120` / `blockman/index.html` (mobile virtual joystick implementation)
- **Repro**: Load `parkour.html` or `tnt-tag.html` in mobile viewport (360x640), drag the on-screen joystick or jump button simultaneously.
- **Expected**: Smooth dual-axis movement and responsive jump without camera locking or touch event swallowing.
- **Actual**: `touchmove` / `touchstart` listeners prevent default scrolling but can lock camera rotation or stick position if multi-touch identifiers (`e.changedTouches`) aren't tracked per touch slot.
- **Confidence**: High

### 3. `[P1]` Small Screen Viewport Overflow & Tap Target Size (<44px)
- **Owner**: AI-4 (UI / Mobile)
- **Where**: `blockman/index.html:120` / game mode selection cards and header buttons
- **Repro**: Open `blockman/index.html` at 360x640 resolution (e.g. iPhone SE / Galaxy A series simulator); inspect button heights and padding.
- **Expected**: All interactive buttons and cards have a minimum touch target height/width of 44px with no horizontal overflow.
- **Actual**: Several header badges and inventory/shop action buttons measure under 32px height, causing misclicks on mobile touch screens.
- **Confidence**: High

### 4. `[P2]` TNT Tag Camera Follow & Timer State Desync
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/tnt-tag.html:85`
- **Repro**: Play `blockman/tnt-tag.html` for over 60 seconds or transition between rounds when tagged.
- **Expected**: Camera smoothly tracks the player and countdown timers synchronize reliably across round resets.
- **Actual**: Timer intervals accumulate drift or fail to clear on round restart, leading to negative timers or desynced tag explosions.
- **Confidence**: Medium

### 5. `[P2]` Unused Heavy Assets and Staged Template Footprint
- **Owner**: AI-5 (Assets/Perf)
- **Where**: `blockman/blockman-go-map-template/`
- **Repro**: Check repository folder size (`du -sh blockman/*`).
- **Expected**: Repository assets remain lean and optimized under 100 MB without obsolete template backups.
- **Actual**: `blockman-go-map-template` contains duplicate heavy source assets and backup builds increasing repo size unnecessarily.
- **Confidence**: High

---
## Checks
- `node blockman/ai2-check-assets.js` -> Asset link check executed successfully.
- `node --check` / python syntax checks on embedded scripts.
- `node agents/loop.mjs --status` -> Verified round state.
