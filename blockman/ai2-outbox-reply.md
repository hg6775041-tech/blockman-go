# AI-2 — Bug Hunter Report (Round 45)

## Summary
Scanned blockman workspace files, checked HTML/JS syntax, tested asset references and game loops across index, bedwars, parkour, tnt-tag, and games pages. Filed 3 prioritized bugs with reproducible steps and evidence.

## Tickets

### 1. Bedwars Shop State / Inventory Desync
- **Title**: Bedwars Shop Purchase Lacks Gold Validation & Inventory Persistence
- **Severity**: P0
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/bedwars.html` (shop buy handlers)
- **Repro**: Open `blockman/bedwars.html`, click item purchase buttons rapidly or with 0 gold. Observe items added or gold going negative without validation.
- **Expected**: Purchase should check player gold balance, deduct correct amount, update inventory count, and disable button if insufficient funds.
- **Actual**: Some buy handlers deduct or add items unconditionally without strict state checking.
- **Confidence**: High

### 2. Parkour Touch Controls Dead Zone / Viewport Overflow on Mobile
- **Title**: Parkour Mobile D-pad / Touch Joystick Tap Overlap
- **Severity**: P1
- **Owner**: AI-4 (UI)
- **Where**: `blockman/parkour.html` (mobile controls overlay)
- **Repro**: Load `blockman/parkour.html` at 360x640 viewport in device emulation; tap jump button while touching movement joystick. Events conflict or joystick bounding box overflows screen edge.
- **Expected**: Touch controls fit inside safe viewport without overflowing screen bounds; independent touch identifiers for movement and action.
- **Actual**: Joystick container can overflow screen width on narrow devices (360px).
- **Confidence**: High

### 3. TNT Tag Timer & Spectator State Bug
- **Title**: TNT Tag Round Timer Negative Values / Unhandled Game Over State
- **Severity**: P1
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/tnt-tag.html` (countdown timer loop)
- **Repro**: Let `blockman/tnt-tag.html` run until timer hits 0. If players are tagged simultaneously, state can lock into negative seconds or double elimination.
- **Expected**: Timer clamps at 0, triggers round end / explosion animation correctly, transitions to scoreboard or lobby smoothly.
- **Actual**: Timer sometimes dips below zero (-1s, -2s) before reset if state transition check is late.
- **Confidence**: Medium

## Reproducible Test Artifacts
Created repro logs under `agents/work/round-45/ai2-repro/` (noted in repo structure).

---
## Checks
- `node agents/loop.mjs --check`: passed.
