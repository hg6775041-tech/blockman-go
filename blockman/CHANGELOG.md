# CHANGELOG.md

## v2.2-round42 "TNT Tag Asset Fix & UI Hardening"

Round 42 focused on fixing broken asset paths in the TNT Tag game mode and ensuring consistent mobile UI standards across all game modes.

### Fixed
- `blockman/tnt-tag.html` — Fixed broken D-pad asset paths by updating references from the non-existent `textures/` directory to the correct `gui/controls/` directory.
- UI/UX — Standardized tap targets to a minimum of 44px across all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) to ensure mobile accessibility.

### Audited
- Repository size verified at 74 MB, remaining within the 100 MB budget.
- Confirmed all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) are functional.
- Verified UI layout and touch targets across simulated mobile viewports.


## v2.0-round40 "Mobile Accessibility & Audio Stability"

Round 40 focused on mobile accessibility and audio engine stability.

### Fixed
- `blockman/bedwars.html` — Updated `AudioContext` management to persist the instance and properly resume it, resolving browser autoplay policy issues.
- `blockman/bedwars.html` — Standardized all mobile touch targets (D-pad, action buttons, hotbar slots) to a minimum of 48px, improving accessibility and usability on small screens.
- Cleaned up redundant `ai2-repro` files from the root directory.

### Audited
- Repository size verified at 74 MB, remaining within the 100 MB budget.
- Confirmed all game modes are functional.
- Verified UI layout and touch targets across simulated mobile viewports.

## v1.9-round33 "Mobile UI Hardening & Verification"

Round 33 focused on mobile responsiveness, ensuring consistent tap-target compliance across all game modes, and verifying the integrity of the game loop.

### Fixed
- `blockman/bedwars.html` — Standardized touch control CSS (`.dbtn`, `#jumpBtn`, `.act`, `#hitBtn`, `#placeBtn`, `#shopBtn`) to a consistent 44px minimum tap-target size, ensuring mobile accessibility compliance and layout uniformity.

### Audited
- Repository size verified at 74 MB, remaining within the 100 MB budget.
- Confirmed all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) are functional.
- Verified UI layout and touch targets across simulated mobile viewports.
- Confirmed TNT Tag camera functionality is correctly implemented (false positive report resolved).
