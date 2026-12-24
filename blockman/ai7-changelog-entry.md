# Changelog — Round 20 "Sandbox Stability & UI Polish"

## v1.9-round20 "Sandbox Stability & UI Polish" (preview build)

Round 20 focused on stabilizing the sandbox environment by addressing runtime network errors, improving mobile UI responsiveness, and auditing asset footprints.

### Added
- Added resilient fetch handlers for multiplayer room data (`players.json`, `blocks.json`) in `index.html` to prevent 404 console spam and unhandled promise rejections.

### Changed
- UI/UX: Refined Bedwars shop modal CSS for 360x640 mobile viewports, ensuring vertical scroll containment and accessible touch targets.
- Documentation: Updated `CHANGELOG.md` and verified repository asset footprint (74 MB total, well within 100 MB budget).

### Verified
- Syntax: All JS files and inline scripts verified via `node --check`.
- Stability: Multiplayer polling now gracefully handles missing data files.
- UI: Shop modal overflow issues resolved for small-screen devices.
