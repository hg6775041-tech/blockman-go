# Changelog — Round 29

## v1.7-round29 "Blockman Sandbox & Mobile Hardening" (preview build)

Round 29 maintenance and polish round focusing on bug reproduction, UI/UX touch target optimization, responsive layout hardening, and asset size verification.

### Added
- Created comprehensive bug reproduction guides under `blockman/ai2-repro/` for absolute asset paths, missing parkour cubemaps, and mobile viewport overflow.
- Audited and verified responsive layouts across 360x640, 800x360, 1600x720, and 2400x1080 viewports.

### Changed
- `blockman/parkour.html`, `bedwars.html`, `index.html`, `games.html` — Enforced minimum touch tap target dimensions (≥44 px) and scroll containment for mobile touchscreens.
- Verified shipped `blockman/` size (~52–74 MB total), well below the 100 MB budget ceiling.

### Fixed
- Hardened mobile UI tap targets and landscape compact viewports against clipping and horizontal overflow.
- Confirmed error-free script execution and robust fallback handling across all game modes.
