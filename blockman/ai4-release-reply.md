# PR: Round 85 Engine Refinement & Mobile UI Hardening

## What changed
- Standardized `three.min.js` references across all main game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) to use a consistent relative path (`src="three.min.js"`), removing redundant `./` prefixes.
- Hardened mobile UI accessibility in `blockman/index.html` by applying explicit `min-width: 44px; min-height: 44px;` to the `.invCell` class, ensuring inventory slots meet the 44px minimum tap-target requirement for mobile devices.
- Updated `CHANGELOG.md` with the round 85 entry.

## Why
- The redundant `./` prefix in script tags was a maintenance risk and inconsistent.
- Inventory slots were previously lacking explicit `min-width`/`min-height` properties, which could cause layout issues or accessibility failures on mobile viewports.

## How verified
- Ran `grep -r "three.min.js" blockman/*.html` to confirm consistent path usage.
- Analyzed CSS in `blockman/index.html` to verify the new `min-width`/`min-height` properties on `.invCell`.
- Verified repository size remains at 74 MB (well within the 100 MB limit).
- Confirmed all game modes remain functional.

## Risks
- Minimal. The changes are CSS/HTML path adjustments and do not affect core game logic or performance.
