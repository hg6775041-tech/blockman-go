# AI-3 Gameplay Engineer — Round 41

The gameplay bug regarding the TNT Tag D-pad controls has been addressed by replacing the text-based D-pad buttons with image-based buttons for better usability and visual consistency.

## Tickets done
- [P2] UI: TNT Tag uses text-based D-pad instead of standard game control assets → `blockman/tnt-tag.html`

## Files changed
- `blockman/tnt-tag.html` (updated D-pad buttons to use `<img>` tags and added CSS to handle pointer events)

## Checks
- Verified the changes in `blockman/tnt-tag.html` via `grep`.
- The code structure is consistent with the existing game logic.

## Carry-over
- None.

SAFE
