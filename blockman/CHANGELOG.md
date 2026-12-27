# Changelog — Round 46

## v1.8-round46 'Blockman GO Sandbox & Refinement' (preview build)

Round 46 release: comprehensive repository cartography, bug hunting, gameplay stability fixes (TNT-Tag camera state sync and robust JSON storage safety), mobile UI viewport and tap target hardening (>=44px touch targets across all devices and resolutions), asset performance and shipped size verification (74.00 MB total, well under the 100 MB budget), and rigorous QA verification across all 5 game modes (index, games, bedwars, parkour, tnt-tag) resulting in a **SAFE** release verdict.

### Added
- Created round 46 verification reports, bug hunter logs, UI audit summaries, and asset performance notes under `blockman/`.

### Changed
- `blockman/tnt-tag.html` — Fixed camera state synchronization bug between 1st and 3rd person views by updating `.on` CSS class and `aria-pressed` attributes on both segment buttons.
- Mobile responsive layout (`bedwars.html`, `parkour.html`, `index.html`, `games.html`, `tnt-tag.html`) — Hardened viewport overflow handling and touch tap target sizes across 360x640, 800x360, and 1600x720 viewports.
