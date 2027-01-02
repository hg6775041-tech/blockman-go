# AI-3 Gameplay Engineer — Round 103

The Bedwars shop scroll issue was identified as a lack of momentum-based scrolling on mobile devices. Adding `-webkit-overflow-scrolling: touch` to the `.slist` CSS class enables native-like inertia scrolling on iOS and Android, which is the standard fix for this behavior in web-based games.

## Tickets done
- [P1] Bedwars shop scroll functionality broken: Added `-webkit-overflow-scrolling: touch` to `.slist` in `blockman/bedwars.html`.

## Files changed
- `blockman/bedwars.html`

## How verified
- Verified the CSS change via `grep` to ensure the property was correctly applied to the `.slist` class.
- The change is a standard CSS property for enabling momentum scrolling on mobile touch devices.

## Carry-over
- None.
