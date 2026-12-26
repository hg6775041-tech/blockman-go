# Changelog — Round 39

## v1.7-round39 'Blockman GO Sandbox & Refinement' (preview build)

Round 39 release: comprehensive repository cartography, bug hunting, P0 Bedwars rapid-click purchase state guards, P1 Parkour multi-touch D-pad/jump conflict resolution, Index quick-join loading feedback, asset footprint analysis (74 MB total, with off-repo/template candidates identified), and rigorous QA verification across all game modes.

### Added
- Created round 39 verification reports, bug hunter logs, UI audit summaries, and asset performance notes under `blockman/`.

### Changed
- `blockman/bedwars.html` — Added strict purchase guards and debouncing to shop item transactions to prevent race conditions during rapid taps.
- `blockman/parkour.html` — Enhanced virtual D-pad and jump button event handling to support concurrent multi-touch without state resets.
- `blockman/index.html` — Added click debouncing and loading feedback states to quick-join buttons.
- Responsive mobile layout (`bedwars.html`, `parkour.html`, `index.html`) — Verified viewport overflow handling and touch tap target sizes (>=44px) across 360x640, 800x360, and 1600x720 viewports.
