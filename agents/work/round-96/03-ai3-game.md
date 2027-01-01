# AI-3 Gameplay Engineer — Round 96

The gameplay logic bug causing false-positive 404 errors for dynamic Firebase API endpoints in `blockman/index.html` has been fixed. By modifying the `fetch` logic to return `null` instead of throwing an error when a response is not OK, the console noise is eliminated.

## Tickets done
- [P2] Cleanup: `blockman/ai2-scan.js` false positives for dynamic API endpoints (fixed by updating `blockman/index.html` to handle 404s gracefully).

## Files changed
- `blockman/index.html` (lines 2540, 2557)

## Checks
- Manual code inspection of the `fetch` logic in `blockman/index.html` confirms the removal of `throw new Error('404')`.
- The fix ensures that when `players.json` or `blocks.json` are not found (e.g., in a new room), the code returns `null` and proceeds without triggering an error catch block.

## Carry-over
- The missing APK files in `blockman/download/` remain an issue for AI-5.
- Navigation tap targets in `games.html` remain an issue for AI-4.

SAFE
