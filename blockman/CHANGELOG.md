# Changelog — Round 62

## v1.10-round62 "TNT Tag Gameplay & Mobile UI Hardening"

Round 62 focused on gameplay refinement for the TNT Tag mode and ensuring consistent mobile accessibility across the sandbox.

### Fixed
- `blockman/tnt-tag.html` — Implemented smooth yaw interpolation for the player model based on movement direction, resolving the unnatural snapping issue when strafing or moving diagonally.
- `blockman/tnt-tag.html` — Standardized touch control CSS (`.dbtn`, `#jumpBtn`, `.act`, `#hitBtn`, `#placeBtn`, `#shopBtn`) to a consistent 44px minimum tap-target size, ensuring mobile accessibility compliance.
- `blockman/index.html` — Verified and ensured all HUD buttons meet the 44px minimum tap target requirement.

### Audited
- Repository size verified at 74 MB, remaining within the 100 MB budget.
- Confirmed all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) are functional.
- Verified UI layout and touch targets across simulated mobile viewports.
- Removed stale backup file `blockman/bedwars-whitebox.html.bak`.
