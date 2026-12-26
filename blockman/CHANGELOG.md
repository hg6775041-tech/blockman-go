# CHANGELOG.md

## v2.1-round41 "Mobile UI & Accessibility Hardening"

Round 41 focused on mobile responsiveness, accessibility, and UI consistency across all game modes.

### Fixed
- `blockman/games.html` — Added `viewport-fit=cover` to the meta viewport tag to ensure proper rendering on modern mobile devices.
- `blockman/tnt-tag.html` — Replaced text-based D-pad buttons with image-based buttons for better visual consistency and usability.
- `blockman/tnt-tag.html` — Standardized D-pad and action button sizes to a minimum of 44px (now 62px) to ensure mobile accessibility compliance.
- `blockman/tnt-tag.html` — Added `viewport-fit=cover` to the meta viewport tag.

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
