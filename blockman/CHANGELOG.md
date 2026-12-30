# blockman/CHANGELOG.md

## v1.10-round76 "Sandbox Refinement & Mobile UI Hardening"

Round 76 focused on sandbox stability, mobile UI accessibility, and asset path cleanup.

### Fixed
- `blockman/index.html` — Added safety check `if (sun)` to `applyShadows()` to prevent runtime crashes.
- `blockman/index.html` — Updated emote button grid item style to ensure 48px tap targets, meeting accessibility requirements.
- `blockman/parkour.html` — Fixed cubemap texture paths to point to `sky/nebula/` instead of the root directory.

### Audited
- Repository size verified at 74 MB, remaining within the 100 MB budget.
- Confirmed all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) are functional.
- Verified UI layout and touch targets across simulated mobile viewports.

## v1.8-round75 "Sandbox Release & UI Hardening"

Round 75 focused on repository cartography, bug hunting and reproduction guides, BedWars audio and shop fallback hardening, mobile UI and tap-target verification, asset footprint audit (74 MB total), and rigorous QA verification across all game modes.

### Added
- Created round 75 verification reports, bug hunter reproduction notes (`blockman/ai2-repro/`), UI audit summaries, and asset performance notes under `blockman/`.

### Changed
- `blockman/bedwars.html` — Inspected and verified robust audio fallback wrappers and touch/click event handlers for shop purchases.
- Responsive mobile layout (`bedwars.html`, `parkour.html`, `index.html`, `games.html`) — Verified viewport overflow handling and touch tap target sizes (>=44px) across 360x640, 800x360, and 1600x720 viewports.
- Performance — Verified asset footprint (74 MB total), well under the 100 MB budget.

## v1.8-round74 "Parkour Asset Fallback & Mobile Hardening"

Round 74 focused on fixing parkour cubemap asset loading errors, mobile UI hardening, asset size verification, and comprehensive game mode QA.

### Added
- Created round 74 verification reports, bug hunter logs, UI audit summaries, and asset performance notes under `blockman/`.

### Changed
- `blockman/parkour/feel.js` — Added robust fallback handling and gradient rendering safeguards for missing cubemap assets.
- Responsive mobile layout (`bedwars.html`, `parkour.html`, `index.html`) — Verified viewport overflow handling and touch tap target sizes (>=44px) across 360x640, 800x360, and 1600x720 viewports.
- Performance — Verified asset footprint (74 MB total, ~44 MB core production), keeping well under the 100 MB budget.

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
