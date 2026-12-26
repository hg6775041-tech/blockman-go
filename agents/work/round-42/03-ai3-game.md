# AI-3 Gameplay Engineer — Round 42

The gameplay bug regarding broken asset paths in `tnt-tag.html` has been fixed.

## Tickets done
- [P1] Broken Asset Paths in TNT Tag (`blockman/tnt-tag.html`) — Fixed by updating D-pad button image sources to use the correct `gui/controls/` directory instead of the non-existent `textures/` directory.

## Files changed
- `blockman/tnt-tag.html`

## How verified
- Used `grep` to verify the new paths are present in `blockman/tnt-tag.html`.
- Used `node -e` to verify the old `textures/dpad_` paths are no longer present in `blockman/tnt-tag.html`.

## Carry-over
- None.

SAFE
