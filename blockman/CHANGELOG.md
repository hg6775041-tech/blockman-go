# blockman/CHANGELOG.md

# Changelog — Round 67

## v1.15-round67 "BedWars AudioContext Fix & Mobile Tap Target Hardening"

Round 67 release: comprehensive repository cartography, bug hunting, P1 BedWars AudioContext touch-unlock and race condition fix, mobile UI viewport/tap target hardening (>=44px touch targets), asset size budget verification (74.0 MB total), and rigorous QA verification across all game modes.

### Added
- Created round 67 verification reports, bug hunter logs, UI audit summaries, and asset performance notes under `blockman/`.

### Fixed
- `blockman/bedwars.html` — Fixed BedWars AudioContext & touch activation race condition by adding robust global event listeners for `pointerdown`, `touchstart`, and `keydown` to cleanly initialize and resume `Feel.ctx` upon user interaction.
- Mobile responsive layout (`bedwars.html`, `parkour.html`, `index.html`) — Verified viewport overflow handling and touch tap target sizes across 360x640, 800x360, and 1600x720 viewports.
