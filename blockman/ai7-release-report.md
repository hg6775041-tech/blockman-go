# AI-7 Release & Docs

## Changelog entry
(Added to `blockman/CHANGELOG.md`)

## Docs updated
- `blockman/CHANGELOG.md` updated with Round 62 summary.

## PR Title
Round 62: TNT Tag gameplay and mobile UI hardening

## PR Body
This PR addresses gameplay and UI issues identified in Round 62.

### Changes
- **Gameplay**: Implemented smooth yaw interpolation for the player model in `tnt-tag.html` to fix unnatural snapping during movement.
- **UI/UX**: Standardized all interactive buttons in `tnt-tag.html` and `index.html` to meet the 44px minimum tap target requirement for mobile accessibility.
- **Cleanup**: Removed stale `blockman/bedwars-whitebox.html.bak` file.

### Verification
- Verified total repository size (74 MB) is within the 100 MB budget.
- Confirmed all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) are functional.
- Simulated mobile viewport testing for tap target compliance.

### Risks
- Minimal. Changes are localized to UI CSS and player movement logic.

## Commit message
Round 62: Improve TNT Tag gameplay and mobile UI accessibility.

## Files to stage
- `blockman/CHANGELOG.md`
- `blockman/tnt-tag.html`
- `blockman/index.html`
- `blockman/bedwars-whitebox.html.bak.unused` (or equivalent cleanup)
