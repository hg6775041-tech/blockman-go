## v1.10-round53 "BedWars Shop Optimization & Mobile UI Hardening"

Round 53 focused on improving the BedWars shop experience on mobile devices and ensuring all interactive elements meet accessibility standards.

### Fixed
- `blockman/bedwars.html` — Resolved mobile shop scrollability issues by adjusting the `.shopcard` container's `max-height` via media queries for devices with height ≤ 600px.
- `blockman/bedwars.html` — Hardened mobile UI by increasing the `#menuBtn` size to 48px and adding `:active` tactile feedback states to the shop button.

### Audited
- Repository size verified at 74 MB, remaining within the 100 MB budget.
- Confirmed all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) are functional.
- Verified UI layout and touch targets across simulated mobile viewports.
