# AI-3 Gameplay Engineer — Round 85

The Gameplay Engineer role has completed the task of fixing the redundant and potentially fragile `three.min.js` references.

## Tickets done
- [P1] Redundant and fragile `three.min.js` references: Removed the `./` prefix from the `three.min.js` script tag in all four main game HTML files to ensure consistent and relative-path-safe loading.

## Files changed
- `blockman/index.html`
- `blockman/bedwars.html`
- `blockman/parkour.html`
- `blockman/tnt-tag.html`

## How verified
- Verified the change using `grep` to confirm the updated script tag `<script src="three.min.js"></script>` is present in all four files.
- Confirmed `blockman/three.min.js` still exists in the root of the `blockman/` directory.

## Carry-over
- None.

SAFE
