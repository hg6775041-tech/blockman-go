# PR: Round 22 Navigation & UI Hardening

## What changed
- Fixed an incorrect navigation link in `blockman/tnt-tag.html` where the "Back" button pointed to `index.html` instead of the central `games.html` hub.
- Improved the UI for the `#back` button in `blockman/tnt-tag.html` by enforcing a minimum 44px tap target size to comply with mobile accessibility standards.

## Why
- To ensure a consistent user experience across all game modes (Bedwars, Parkour, and TNT Tag), allowing users to reliably return to the main game selection menu.
- To improve usability on mobile devices by ensuring all primary navigation elements meet the 44px minimum tap target requirement.

## How verified
- **Grep Verification**: Confirmed that `tnt-tag.html` now points to `games.html`.
- **Consistency Check**: Verified that `bedwars.html` and `parkour.html` also use `games.html` for navigation.
- **CSS Verification**: Inspected the updated CSS for `#back` in `blockman/tnt-tag.html` to ensure it meets the 44px minimum target size.

## Risks
- Minimal. The changes are localized to `tnt-tag.html` and follow the established pattern used in other game modes.
