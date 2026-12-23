# AI-2 Bug Hunter — Round 12

AI-2 Bug Hunter completed the bug hunting and repro creation tasks for Round 12.

## Summary
Scanned entry points (`games.html`, `bedwars.html`, `index.html`, etc.), reviewed AI-1 scout tickets, and produced 4 ranked bug tickets with repeatable repro steps.

## Changes
- `blockman/ai2-repro-games-tnt-tag.md`: Repro for missing TNT Tag game link in `games.html` (P0, AI-3).
- `blockman/ai2-repro-mobile-tap-targets.md`: Repro for touch targets below 44px on mobile viewports (P1, AI-4).
- `blockman/ai2-repro-bedwars-audio.md`: Repro for unhandled audio autoplay/404 issues in BedWars (P1, AI-3).
- `blockman/ai2-repro-gui-assets.md`: Repro for unoptimized GUI asset footprint in `gui/` (P2, AI-5).
- `blockman/ai2-report.md` & `blockman/ai2-reply.md`: Bug hunter summary and team report.

## Checks
- `node -e` script checks on HTML entry points and syntax validations.
- Size and link validation scripts.

SAFE
