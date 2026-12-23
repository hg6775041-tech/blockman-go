## v1.7-round15 "Sandbox Refinement & UI Hardening"

Round 15 focused on improving mobile usability, centralizing asset management, and cleaning up the codebase for better maintainability.

### Added
- Centralized UI control assets in `blockman/gui/controls/` to eliminate cross-game dependencies.

### Changed
- Responsive mobile layout (`bedwars.html`, `parkour.html`, `index.html`) — Hardened touch controls and ensured all tap targets satisfy the >= 44 px minimum constraint across viewports (360x640, 800x360, 1600x720).
- Asset cleanup — Removed orphaned `blockman/sounds/gold.mp3` and identified `blockman/blockman-go-map-template/` as an exclusion candidate for production builds.

### Fixed
- Fixed broken asset paths in `bedwars.html` and `parkour.html` by migrating from local `parkour/bg/` references to the new shared `gui/controls/` directory.
