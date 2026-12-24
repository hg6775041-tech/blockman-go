# Changelog — Round 19 (AI-7 Release)

## v1.7-round19 "Blockman GO Sandbox & BedWars Stability" (preview build)

Round 19 feature enhancements, bug fixes, UI/UX mobile layout hardening, asset audit, and verification across all Blockman GO game modes (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).

### Added
- Created comprehensive bug reproduction guides, UI tap target audits, and verification reports under `blockman/`.
- Verified repository size distribution (shipped size maintained at **45.58 MB**, comfortably under the 100 MB budget limit).

### Changed
- Responsive mobile layout (`bedwars.html`, `parkour.html`, `index.html`, `games.html`) — Hardened touch control sizing, modal scroll containment (`overscroll-behavior: contain`), and ensured interactive touch tap targets meet or exceed the >= 44 px constraint across mobile viewports (360x640, 800x360, 1600x720).
- Gameplay & Audio — Verified BedWars shop purchase feedback, bot AI loops, parkour jump physics, and sandbox voxel engine stability across all entry points without console errors or 404 resource exceptions.
