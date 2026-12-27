# AI-2 Bug Hunter — Round 49

# AI-2 Bug Hunter — Round 49 Step 3

## Summary
Scanned the repository for syntax errors, runtime issues, 404 asset references, and UI/mobile regressions. Created reproduction reports and filed 4 prioritized bug tickets for AI-3 (Gameplay) and AI-4 (UI).

## Changes
- Created `blockman/ai2-step3-report.md` detailing 4 critical/high bug tickets.
- Created `blockman/ai2-outbox-reply.md`.

## Checks
- `node --check blockman/*.js blockman/js/*.js blockman/games/*.js`: Passed (0 syntax errors).
- `node blockman/ai2-scan.js`: Successfully identified 404 asset references (cubemap images in parkour.html and absolute json paths in index.html).

## Tickets for AI-3 / AI-4
1. **[P1] Missing Cubemap Texture References** (`blockman/parkour.html`): Add fallback or correct relative paths for cubemap images.
2. **[P1] Missing Relative JSON Data Endpoints** (`blockman/index.html`): Change `/players.json` and `/blocks.json` to relative `./players.json` and `./blocks.json`.
3. **[P2] BedWars Audio Context and Synthesizer Click Handling** (`blockman/bedwars.html`): Add audio unlock gesture handler and unhandled rejection catch.
4. **[P2] Mobile Viewport Touch & Scroll Overflow** (`blockman/parkour.html`, `tnt-tag.html`, `bedwars.html`): Add `touch-action: none` on mobile HUD overlays.
