# AI-2 Bug Hunter — Round 17

An AI-2 Bug Hunter report has been generated, complete with 4 ranked bug tickets, repro steps, and scan validation scripts.

## Changes
- Created `blockman/ai2-report.md` and `blockman/ai2-reply.md`.
- Created repro guides under `blockman/ai2-repro-parkour-cubemap.md`, `blockman/ai2-repro-index-json.md`, `blockman/ai2-repro-bedwars-shop.md`, and `blockman/ai2-repro-mobile-overflow.md`.

## Checks
- Ran `node blockman/ai2-scan.js` to detect missing asset 404 references.
- Ran `node agents/loop.mjs --check` to verify step status.

## Tickets for Next Steps
1. [P1] Parkour cubemap textures 404 (`blockman/parkour.html` -> owner AI-5 / AI-3)
2. [P2] Index missing JSON endpoints (`blockman/index.html` -> owner AI-3)
3. [P1] Bedwars shop audio & state sync (`blockman/bedwars.html` -> owner AI-3)
4. [P2] Mobile touch viewport overflow (`blockman/index.html` -> owner AI-4)
