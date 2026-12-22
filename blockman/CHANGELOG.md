# Changelog — BedWars Polish

## v1.6-fix "BedWars Polish" (APK versionCode 7)

Fixes for BedWars gameplay and mobile UI responsiveness.

### Added
- `Feel` object in `blockman/bedwars.html` for basic audio feedback.

### Changed
- `blockman/bedwars.html`: Shop modal now uses `max-height: 60vh` and `overflow-y: auto` to ensure it remains scrollable on small mobile screens (e.g., 360×640).
- Verified all primary touch targets (D-pad, action buttons, shop buttons) meet the 44px minimum size requirement.

### Fixed
- BedWars shop list overflow on small viewports.
- Missing audio feedback in BedWars mode.
