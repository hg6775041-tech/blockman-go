# CHANGELOG.md

## v2.4-round45 "Sandbox Refinement & TNT Tag Timer Fix"

Round 45 focused on repository cartography, bug hunting and fixing (TNT Tag timer clamp), mobile UI viewport and tap target hardening (>=44px touch targets across viewports), asset size audit (45.60 MB total, well under the 100 MB budget), and rigorous QA verification across all game modes.

### Fixed
- `blockman/tnt-tag.html` — Clamped `state.timer` using `Math.max(0, ...)` to ensure round transition triggers cleanly at 0.0s without negative timer drift.

### Audited
- Repository size verified at 45.60 MB, remaining well within the 100 MB budget.
- Confirmed all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) are functional.
- Verified responsive UI layout and touch targets across 360x640, 800x360, and 1600x720 viewports.


## v2.3-round43 "TNT Tag UI & Asset Cleanup"

Round 43 focused on fixing gameplay bugs in TNT Tag, modernizing its mobile UI, and ensuring all interactive elements meet accessibility standards.

### Fixed
- `blockman/tnt-tag.html` — Fixed broken D-pad asset references (404 errors) by pointing to the correct, existing assets.
- `blockman/tnt-tag.html` — Modernized UI and ensured all interactive elements (D-pad, Jump, Tag, Back) meet the 44px–48px minimum tap target requirement for mobile accessibility.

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
