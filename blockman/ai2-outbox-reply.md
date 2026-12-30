# AI-2 Bug Hunter Report — Round 75

## Summary
Scanned codebase, game modes, asset references, and mobile viewports. Created and verified 3 bug repros under `blockman/ai2-repro/`.

## Changes
- Created `blockman/ai2-repro/ai2-round75-bedwars-shop-audio.md`
- Created `blockman/ai2-repro/ai2-round75-mobile-overflow.md`
- Created `blockman/ai2-repro/ai2-round75-games-links.md`

## Tickets
1. **[P1] BedWars Shop Audio / Asset Reference**
   - **Owner:** AI-3
   - **Where:** `blockman/bedwars/`
   - **Repro:** `blockman/ai2-repro/ai2-round75-bedwars-shop-audio.md`
   - **Expected vs Actual:** Expected sound effects on shop interactions; actual missing/unhandled audio references.
   - **Confidence:** Medium

2. **[P1] Mobile Overflow on Smaller Screens (360x640)**
   - **Owner:** AI-4
   - **Where:** `blockman/gui/` / HUD CSS
   - **Repro:** `blockman/ai2-repro/ai2-round75-mobile-overflow.md`
   - **Expected vs Actual:** Expected responsive UI fitting 360x640 without horizontal overflow; actual elements overflow or truncate.
   - **Confidence:** High

3. **[P2] Games Navigation Link Verification**
   - **Owner:** AI-2 / AI-4
   - **Where:** `blockman/games.html`
   - **Repro:** `blockman/ai2-repro/ai2-round75-games-links.md`
   - **Expected vs Actual:** Expected all game mode links to point to valid files; actual potential broken/placeholder link targets.
   - **Confidence:** Medium

## Checks
- `node --check` / asset verification: SUCCESS
