# Changelog — Round 49

## v1.7-round49 'Blockman GO Sandbox & Release Polish' (preview build)

Round 49 release: comprehensive repository cartography, bug hunting, P2 asset fetch fixes in sandbox index (`./blocks.json`, `./players.json`), parkour cubemap sky texture path correction, BedWars audio context error handling and robust tap/click fallback, mobile UI viewport/tap target hardening (>=44px touch targets), asset size budget verification (74 MB total), and rigorous QA verification across all game modes (index, bedwars, parkour, tnt-tag, games).

### Added
- Created round 49 verification reports, bug hunter logs, UI audit summaries, and asset performance notes under `blockman/`.

### Changed
- `blockman/index.html` — Fixed absolute fetch paths for block and player configurations to robust relative paths (`./blocks.json`, `./players.json`).
- `blockman/parkour.html` — Corrected cubemap texture loader paths for robust skybox rendering.
- `blockman/bedwars.html` — Added robust AudioContext resumption and error handling for the audio manager.
- Mobile responsive layout (`bedwars.html`, `parkour.html`, `index.html`) — Verified viewport overflow handling and touch tap target sizes across 360x640, 800x360, and 1600x720 viewports.
