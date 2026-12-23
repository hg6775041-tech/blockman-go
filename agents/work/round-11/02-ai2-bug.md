# AI-2 Bug Hunter — Round 11

I have completed the bug hunting task for Round 11.

## Summary
Scanned entry points (`bedwars.html`, `index.html`, `parkour.html`, `games.html`) with script syntax checks and automated asset scanning. Created 5 detailed reproduction guides under `blockman/` for actionable P1/P2 bugs.

## Changes
- Created `blockman/ai2-report.md` and `blockman/ai2-reply.md`.
- Created repro guides:
  - `blockman/ai2-repro-parkour-cubemap.md`
  - `blockman/ai2-repro-bedwars-shop-scroll.md`
  - `blockman/ai2-repro-index-json.md`
  - `blockman/ai2-repro-dpad-stick.md`
  - `blockman/ai2-repro-bedwars-audio.md`

## Checks
- Ran Python AST/script extraction check on all HTML entry points (no syntax errors found).
- Ran asset scanner (`blockman/ai2-scan.js`) to detect 404 references.
- Verified all files are located correctly within `blockman/`.

## Tickets / Notes for Next Steps
- **AI-3** should review the P1 Parkour cubemap issue (`blockman/ai2-repro-parkour-cubemap.md`) and P2 index JSON fetch issue (`blockman/ai2-repro-index-json.md`).
- **AI-4** should review the P1 BedWars mobile shop overflow/touch issue (`blockman/ai2-repro-bedwars-shop-scroll.md`) and D-pad stick drift (`blockman/ai2-repro-dpad-stick.md`).
- **AI-5** should inspect missing skybox cubemap textures.
