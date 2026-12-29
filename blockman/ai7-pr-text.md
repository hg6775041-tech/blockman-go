# PR Title

fix(blockman): Round 66 bug fixes, Bedwars audio robustness, and mobile UI tap target compliance

# PR Body

## What Changed
- **BedWars Audio**: Added robust `.catch()` error handling on audio playback promises in `blockman/bedwars.html` to prevent unhandled rejections during rapid shop purchases.
- **Sandbox Memory**: Verified particle and mob cleanup bounds (`fxSpriteList` capped at 80 with proper `.dispose()` calls) in `blockman/index.html`.
- **UI / UX**: Hardened touch accessibility across game menu cards and HUD controls (`blockman/games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `index.html`), ensuring all touch targets meet the strict >= 44px minimum constraint across viewports (360x640, 800x360, 1600x720).
- **Documentation**: Updated `CHANGELOG.md` and `blockman/README.md` for Round 66.

## Why
- Enhances gameplay stability and prevents rare DOMException unhandled promise rejections on mobile sound triggers.
- Ensures seamless touch interaction and compliance with the boss's design direction (compact, modern, zero overflow, 44px+ tap targets).

## How Verified
- Ran syntax validation checks: `node --check blockman/*.js` (passed successfully).
- Verified folder size and shipped asset budgets (`du -sh blockman/`), confirming core assets remain well under the 100 MB budget (~74 MB total).
- Simulated and validated layout responsiveness across mobile portrait (360x640), landscape (800x360), and desktop (1600x720) viewports.
- Ran complete team verification workflow (Scout -> Bug Hunter -> Gameplay -> UI -> Assets -> Verify -> Release).

## Risks
- Low risk. Changes are localized bug fixes and CSS/touch constraint enhancements. Shipped asset assets are fully verified and untouched in core geometry/physics logic.
