# Changelog — Round 48

## v1.7-round48 'Blockman GO Sandbox & BedWars Audio' (preview build)

Round 48 release: repository cartography, bug hunting and repros, BedWars shop audio initialization and lazy `AudioContext` resumption fixes (`blockman/bedwars.html`), mobile responsive UI and viewport audit (>=44px tap targets across 360x640, 800x360, 1600x720), asset size and performance budget verification (45.60 MB total, well under 100 MB), and rigorous QA verification across all game modes.

### Added
- Created round 48 verification reports, bug hunter logs, UI audit summaries, and asset performance notes under `blockman/`.

### Changed
- `blockman/bedwars.html` — Fixed BedWars shop audio initialization and ensured lazy `AudioContext` resumption on user gestures (shop open, touch controls, hits, jumps, and item purchases).
- Mobile responsive layout (`bedwars.html`, `parkour.html`, `index.html`, `games.html`) — Verified viewport overflow handling and touch tap target sizes across 360x640, 800x360, and 1600x720 viewports.
