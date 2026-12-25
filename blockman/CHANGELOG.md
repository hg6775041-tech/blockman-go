# CHANGELOG.md (Round 25)

## v1.8-round25 "BedWars Shop & Touch Target Hardening"

Round 25 focused on robust BedWars shop action event delegation, mobile touch target and viewport verification across all viewports (360x640, 800x360, 1600x720), and performance/size auditing.

### Changed
- `blockman/bedwars.html` — Strengthened shop purchase event delegation and click handling on `#shopList` and `.buy` buttons for seamless mouse and touch interaction.
- Shipped asset footprint verified at ~45.57 MB (well under the 100 MB budget).
- Verified responsive layouts, minimum 44px tap targets, and clean syntax across all game modes.
