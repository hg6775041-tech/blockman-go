## v1.9-round32 "Mobile Touch & Camera Refinement"

Round 32 focused on improving mobile gameplay responsiveness and camera behavior.

### Fixed
- `blockman/tnt-tag.html` — Increased chase camera distance on narrow screens (mobile) to prevent player character obstruction during gameplay.
- `blockman/bedwars.html` — Applied `touch-action:none` to all primary interactive controls (D-pad, action buttons, shop button) to prevent browser-level touch gestures (scrolling/zooming) from interfering with gameplay inputs.

### Audited
- Repository size verified at 74 MB, remaining within the 100 MB budget.
- Confirmed all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) are functional.
- Verified UI layout and touch targets across simulated mobile viewports.
