# AI-2 Bug Hunter — Round 20

### Summary
Completed the AI-2 Bug Hunter tasks for Round 20. Scanned all game entry points (`index.html`, `parkour.html`, `bedwars.html`, `tnt-tag.html`) and scripts for syntax errors, missing asset references (404s), and mobile layout issues. Created reproducible bug reports under `blockman/ai2-repro/`.

## Changes
- Created `blockman/ai2-repro/missing-json-repro.md`
- Created `blockman/ai2-repro/missing-cubemap-repro.md`
- Created `blockman/ai2-repro/bedwars-shop-overflow.md`
- Created `blockman/ai2-outbox-reply.md`

## Checks
- `node --check` passed across all JS files.
- Asset scan identified 404 references for `players.json`, `blocks.json`, and `cubemap_*.png`.

## Tickets & Ranked Bugs
1. **[P1] Missing relative JSON data files (`players.json`, `blocks.json`)** (`blockman/index.html` -> Owner AI-3)
2. **[P1] Missing Parkour Cubemap Textures (`cubemap_0.png` through `cubemap_5.png`)** (`blockman/parkour.html` -> Owner AI-5)
3. **[P2] Bedwars Shop Modal Mobile Vertical Overflow** (`blockman/bedwars.html` -> Owner AI-4)
