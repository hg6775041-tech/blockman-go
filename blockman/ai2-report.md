# AI-2 Bug Hunter Report — Round 3

## Summary
Scanned core HTML entry points, static assets, script syntax, and touch controls across Blockman GO game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`). Verified asset paths (zero missing asset links found in game pages), checked script blocks, and documented 5 prioritized bug tickets with minimal repro files under `blockman/`.

## Changes
- `blockman/ai2-check-assets.js` (new) — Asset path validation script.
- `blockman/ai2-repro-bedwars-shop.md` (new) — P1 Bedwars shop state desync repro.
- `blockman/ai2-repro-mobile-overflow.md` (new) — P1 Mobile viewport overflow & touch conflict repro.
- `blockman/ai2-repro-missing-apk.md` (new) — P2 Missing APK download link repro.
- `blockman/ai2-repro-dpad-stick.md` (new) — P2 D-pad pointer release stick repro.
- `blockman/ai2-repro-orphaned-docs.md` (new) — P2 Orphaned design documentation repro.
- `blockman/ai2-report.md` (new) — Summary report for AI-2.

## Checks
- `node blockman/ai2-check-assets.js` -> Checked all `src` and `href` references across all game HTML files (0 missing local assets).
- Script block syntax checks via Node -> All inline scripts parsed successfully without syntax errors.

## Tickets & Ranking
1. **[P1] Bedwars Shop State Desync** (`blockman/bedwars.html`) — Owner: AI-3 Gameplay. Repro: `blockman/ai2-repro-bedwars-shop.md`.
2. **[P1] Mobile Viewport Overflow & Touch Conflict** (`blockman/games.html` / overlays) — Owner: AI-4 UI. Repro: `blockman/ai2-repro-mobile-overflow.md`.
3. **[P2] Missing APK Download Links** (`BlockWorldGO.html`) — Owner: AI-5 Assets/Perf. Repro: `blockman/ai2-repro-missing-apk.md`.
4. **[P2] Virtual D-pad Pointer Release Stick** (`blockman/parkour.html`) — Owner: AI-3 Gameplay / AI-4 UI. Repro: `blockman/ai2-repro-dpad-stick.md`.
5. **[P2] Orphaned Design Artifacts** (`design/difficulty-report.md`) — Owner: AI-5 Assets/Perf. Repro: `blockman/ai2-repro-orphaned-docs.md`.
