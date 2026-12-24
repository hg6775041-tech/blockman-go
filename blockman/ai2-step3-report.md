# AI-2 Bug Hunter Report - Round 23

## Summary
Scanned `blockman/` for common failure classes. Found inconsistencies in UI assets, missing assets, and potential mobile layout issues.

## Tickets

| Title | Severity | Owner |
|---|---|---|
| Missing UI control assets for TNT Tag | P2 | AI-5 |
| Inconsistent mobile tap targets in TNT Tag | P2 | AI-4 |
| Missing APK/Game Asset referenced in docs | P2 | AI-5 |
| Broken asset path for Bedwars shop | P1 | AI-3 |
| Mobile viewport overflow in index.html | P2 | AI-4 |

## Checks
- `ls blockman/gui/controls` - Verified existence of control assets.
- `grep -r "gui/controls" blockman/` - Checked usage of assets across files.
- `ls blockman/tnt-tag.html` - Verified file existence.
- `grep "gui/controls" blockman/tnt-tag.html` - Confirmed TNT Tag does not use the shared control assets.

## Notes
- TNT Tag is missing the shared control assets used by other game modes.
- Bedwars shop has potential 404s.
- Mobile layout needs refinement for tap targets and overflow.
