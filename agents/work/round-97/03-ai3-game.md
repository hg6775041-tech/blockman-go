# AI-3 Gameplay Engineer — Round 97

The P1 gameplay bug in `blockman/tnt-tag.html` regarding the camera toggle not updating the view immediately has been fixed. I added a call to `updateCamera(0.1)` within the `applyCam()` function to ensure the camera position and orientation are refreshed instantly when the user toggles between 1st and 3rd person views.

## Tickets done
- [P1] Gameplay: Fix TNT camera/controls issues (camera toggle responsiveness)

## Files changed
- `blockman/tnt-tag.html` (lines 340-346)

## Checks
- Extracted the script block from `blockman/tnt-tag.html` to a temporary file and ran `node --check` to verify syntax. The check passed.

## Carry-over
- Mobile tap targets and missing assets remain for AI-4 and AI-5.

SAFE
