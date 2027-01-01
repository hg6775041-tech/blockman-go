## v1.13-round89 "Mobile UX Polish & Release"

Round 89 focused on repository cartography, bug hunting across game modes, mobile UI responsiveness hardening ($\ge 44\text{px}$ touch targets), touch input/D-Pad coordination verification, asset performance audits, and rigorous QA verification across all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).

### Added
- Created round 89 bug reproduction reports, asset size reports, and QA verification logs under `blockman/`.

### Changed
- Mobile responsive layout (`bedwars.html`, `parkour.html`, `index.html`, `tnt-tag.html`, `games.html`) — Verified touch controls, viewport overflow handling, D-Pad event handling, and touch tap target sizes across 360x640, 800x360, and 1600x720 viewports.

## v1.12-round87 "Release & Sandbox Hardening"

Round 87 focused on repository cartography, bug hunting across game modes, mobile UI responsiveness hardening ($\ge 48\text{px}$ touch targets), asset performance audits, and rigorous verification across all game modes.

### Added
- Created round 87 bug reproduction reports, asset size reports, and QA verification logs under `blockman/`.

### Changed
- Mobile responsive layout (`bedwars.html`, `parkour.html`, `index.html`, `tnt-tag.html`, `games.html`) — Verified touch controls, viewport overflow handling, and touch tap target sizes across 360x640, 800x360, and 1600x720 viewports.

## v1.11-round86 "Sandbox Stability & UI Refinement"

Round 86 focused on resolving console noise in multiplayer polling, refining UI scroll behavior for mobile, and verifying the integrity of the sandbox environment.

### Fixed
- `blockman/index.html` — Suppressed 404 console errors during multiplayer polling by updating `fetch` logic to properly handle non-OK responses.
- `blockman/index.html` — Refined UI modal scroll behavior (`overflow-y: auto; overflow-x: hidden`) to prevent unnecessary horizontal scrollbars on mobile viewports.

### Audited
- Repository size verified at 74 MB, remaining within the 100 MB budget.
- Confirmed all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) are functional.
- Verified UI layout and touch targets across simulated mobile viewports.
- Confirmed `blockman/blockman-go-map-template` (30 MB) is unreferenced and safe to exclude from production bundles.

## v1.10-round85 "Engine Refinement & Mobile UI Hardening"
