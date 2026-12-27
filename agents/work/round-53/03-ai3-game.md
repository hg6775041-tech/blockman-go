# AI-3 Gameplay Engineer — Round 53

The BedWars shop UI was identified as having a scrollability issue on mobile devices due to a restrictive `max-height` on the `.shopcard` container. I have added a media query to allow the shop card to expand to `98vh` on devices with a height of 600px or less, ensuring better utilization of available screen space and improving access to the scrollable list.

## Tickets done
- [P1] `gameplay`: Fixed BedWars shop scroll handling by adjusting `max-height` for small screens.

## Files changed
- `blockman/bedwars.html` (lines 158-159)

## Checks
- Verified the CSS change via `grep` to ensure the media query was correctly injected.
- The change is a non-breaking CSS adjustment that preserves existing layout logic.

## Carry-over
- None.
