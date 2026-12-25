# Changelog — Round 30

## v1.7-round30 "Mobile Accessibility & BedWars Stability"

Round 30 focused on mobile usability and fixing runtime errors in the BedWars game mode.

### Fixed
- `blockman/bedwars.html` — Fixed runtime errors in the shop system by adding null checks for `shopList` and implementing event delegation for shop items.
- `blockman/bedwars.html` — Improved `Feel.unlock()` to properly resume the `AudioContext`, ensuring sound compatibility across browsers.
- `blockman/index.html` — Improved mobile accessibility by increasing HUD action buttons and the D-pad crouch button to 48px, meeting the 44px minimum tap target requirement.

### Audited
- Repository size verified at 45.59 MB, well within the 100 MB budget.
- Confirmed all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) are functional.
- Verified UI layout and touch targets across simulated mobile viewports.
