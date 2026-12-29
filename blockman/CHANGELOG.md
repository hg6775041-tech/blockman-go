# CHANGELOG.md

## v1.8-round69 "Sandbox Stability & UI Hardening"

Round 69 focused on repository health, asset path verification, and UI/UX hardening for mobile devices.

### Added
- Created comprehensive verification reports, bug hunter logs, UI audit summaries, and asset performance notes under `blockman/`.

### Changed
- `blockman/` — Verified all asset references and fixed pathing for sandbox index and game modes.
- Responsive mobile layout (`bedwars.html`, `parkour.html`, `index.html`) — Hardened viewport overflow handling and ensured all touch tap targets meet the >= 44px minimum constraint across 360x640, 800x360, and 1600x720 viewports.
- Performance — Audited asset footprint (74 MB total), ensuring compliance with the 100 MB production budget.
