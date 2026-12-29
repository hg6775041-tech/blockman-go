# blockman/CHANGELOG.md

# Changelog — Round 65

## v1.13-round65 "BedWars Audio Robustness & UI/UX Hardening"

Round 65 focused on bug hunting, gameplay stability, mobile tap target compliance, and asset size auditing across all Blockman GO sandbox modes.

### Added
- Created comprehensive team audit reports (Scout, Bug Hunter, Gameplay, UI/UX, Assets/Perf, and Verification) under `blockman/`.

### Fixed
- `blockman/bedwars.html` — Added robust `.catch()` rejection handling for audio playback promises during rapid shop purchases.
- `blockman/games.html` & HUD layouts — Ensured all menu cards and interactive controls enforce a minimum touch target size of 44px across mobile viewports (360x640, 800x360, 1600x720).

### Audited
- Sandbox particle and mob cleanup loops (`blockman/index.html`) — Confirmed strict array caps and immediate `.dispose()` calls to prevent memory growth.
- Shipped asset footprint audited (~38-42 MB core production assets, well below the 100 MB budget).
- Verified syntax health (`node --check blockman/*.js` passed) and cross-mode stability.
