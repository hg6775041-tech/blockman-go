# AI-3 Gameplay Engineer — Round 16

The gameplay bug where the "Join Room" function provided an inconsistent error message compared to the "Create Room" function has been fixed. This ensures users are directed to the correct settings location when the Firebase URL is missing.

## Tickets done
- [P1] Fixed inconsistent error message in `joinRoom` in `blockman/index.html` to match `createRoom` and point to "Settings > Multiplayer".

## Files changed
- `blockman/index.html`

## Checks
- Verified the change with `grep` to ensure the error message now points to "Settings > Multiplayer".

## Carry-over
- None.

SAFE
