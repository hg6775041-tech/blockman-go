# Changelog — Round 27 Release

## v1.7-round27 "Blockman Sandbox Refinement" (preview build)

Round 27 bug fixes, mobile responsiveness hardening, touch target optimization, and bot combat resilience across core game modes (`bedwars.html`, `index.html`, `parkour.html`, `tnt-tag.html`, `games.html`).

### Added
- Comprehensive bug reproduction guides, verification audit reports, and performance measurements under `blockman/`.
- Documented asset distribution and folder footprints (shipped size maintained at ~44 MB excluding reference map template, well below the 100 MB budget).

### Changed
- `blockman/bedwars.html` — Hardened bot combat logic and target null safety when team beds are destroyed.
- Responsive mobile layout (`bedwars.html`, `parkour.html`, `index.html`, `games.html`) — Refined CSS touch targets and padding for inventory, shop modal items, hotbar buttons, and modal overlays to meet minimum >= 44px tap target requirements across mobile viewports (360x640, 800x360, 1600x720).
- Workflow verification — Verified zero syntax errors across all inline scripts and ensured robust workflow state and file integrity.
