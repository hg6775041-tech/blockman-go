# CHANGELOG.md

## v1.8-round70 "Sandbox Maintenance & Mobile Hardening"

Round 70 focused on repository maintenance, mobile UI accessibility, and asset cleanup.

### Added
- Created comprehensive bug reproduction guides and verification audit reports under `blockman/`.

### Changed
- `blockman/games.html` — Updated game description paragraph `min-height` to `44px` to ensure consistent tap-target spacing on mobile devices.
- `blockman/` — Removed stale/unused files (`temp.js.bak`, `bedwars-whitebox.html.bak.unused`, `check_script.js.bak`) to clean up the repository.
- `blockman/` — Verified all interactive elements meet the 44px minimum tap target requirement.

## v1.8-round69 "Sandbox Stability & UI Hardening"

Round 69 focused on repository health, asset path verification, and UI/UX hardening for mobile devices.

### Added
- Created comprehensive verification reports, bug hunter logs, UI audit summaries, and asset performance notes under `blockman/`.

### Changed
- `blockman/` — Verified all asset references and fixed pathing for sandbox index and game modes.
- Responsive mobile layout (`bedwars.html`, `parkour.html`, `index.html`) — Hardened viewport overflow handling and ensured all touch tap targets meet the >= 44px minimum constraint across 360x640, 800x360, and 1600x720 viewports.
- Performance — Audited asset footprint (74 MB total), ensuring compliance with the 100 MB production budget.
