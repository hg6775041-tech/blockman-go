# blockman/CHANGELOG.md

# Changelog — Round 68

## v1.16-round68 "Blockman GO Sandbox & Mobile UI Hardening"

Round 68 release: comprehensive repository cartography, bug hunting, mobile UI viewport/tap target hardening (>=44px touch targets), asset size budget verification (74.0 MB total), and rigorous QA verification across all game modes (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).

### Added
- Created round 68 verification reports, bug hunter logs, UI audit summaries, and asset performance notes under `blockman/`.

### Fixed
- Mobile responsive layout (`bedwars.html`, `parkour.html`, `index.html`) — Verified viewport overflow handling and touch tap target sizes across 360x640, 800x360, and 1600x720 viewports.
- Asset bundle verification (`blockman/`) — Confirmed total size remains well within the 100 MB threshold (74.0 MB total).
