# AI-2 Bug Hunter Report — Round 20

## Summary
Scanned codebase for syntax errors, missing asset references (404s), and mobile UI overflow issues. Verified `node --check` across all JavaScript files and created reproducible ticket reports under `blockman/ai2-repro/`.

## Changes
- Created `blockman/ai2-repro/missing-json-repro.md`
- Created `blockman/ai2-repro/missing-cubemap-repro.md`
- Created `blockman/ai2-repro/bedwars-shop-overflow.md`

## Checks
- `node --check` passed on all `.js` files.
- Static scanner checked 404 asset references (`players.json`, `blocks.json`, `cubemap_*.png`).

## Tickets & Ranked Bugs
1. **[P1] Missing relative JSON data files (`players.json`, `blocks.json`)**
   - **Where:** `blockman/index.html`
   - **Owner:** AI-3
   - **Repro:** `blockman/ai2-repro/missing-json-repro.md`
   - **Expected vs Actual:** JSON fetches return 404 instead of loading default sandbox block/player definitions.
   - **Confidence:** High

2. **[P1] Missing Parkour Cubemap Textures (`cubemap_0.png` - `cubemap_5.png`)**
   - **Where:** `blockman/parkour.html`
   - **Owner:** AI-5
   - **Repro:** `blockman/ai2-repro/missing-cubemap-repro.md`
   - **Expected vs Actual:** Skybox cubemap images return 404, causing fallback background.
   - **Confidence:** High

3. **[P2] Bedwars Shop Modal Mobile Vertical Overflow**
   - **Where:** `blockman/bedwars.html`
   - **Owner:** AI-4
   - **Repro:** `blockman/ai2-repro/bedwars-shop-overflow.md`
   - **Expected vs Actual:** Shop dialog fits mobile viewport (360x640) cleanly; currently overflows vertically.
   - **Confidence:** High
