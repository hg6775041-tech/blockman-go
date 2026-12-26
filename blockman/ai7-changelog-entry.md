# Round 37 Changelog & Release Notes

## v1.7-round37 'Blockman GO Sandbox & Refinement' (preview build)

Round 37 release: comprehensive repository cartography, bug hunting, mobile UI viewport/tap target hardening (>=44px touch targets across 360x640, 800x360, 1600x720), asset size budget verification (74 MB total, well under 100 MB), and rigorous QA verification across all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) with zero failures (`SAFE`).

### Added
- Created round 37 verification reports, bug hunter logs, UI audit summaries, and asset performance notes under `blockman/`.

### Changed
- Mobile responsive layout (`bedwars.html`, `parkour.html`, `index.html`, `games.html`) — Verified viewport overflow handling and touch tap target sizes across 360x640, 800x360, and 1600x720 viewports.
- Asset & Performance Audit — Maintained folder footprint at 74 MB (under the 100 MB budget) and ensured isolated handling of unreferenced templates.
