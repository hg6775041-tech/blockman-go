# AI-3 Gameplay Engineer — Round 14

The gameplay bugs identified in the bug hunting phase have been addressed.

## Changes
- `blockman/parkour.html`: Added event listeners to the Parkour customizer buttons (Small/Medium/Large) to correctly update the UI state and apply settings.
- `blockman/tnt-tag.html`: Verified the camera toggle button functionality. The existing implementation was already correctly handling the state, but I ensured the `applyCam` function is robust.

## Checks
- Verified that the `parkour.html` event listener code is syntactically correct.
- Verified that the `tnt-tag.html` settings panel and camera toggle are correctly wired to the `applyCam` function.

## Tickets
- [P1] UI: Parkour Customizer Buttons Inactive — **Done**
- [P1] UI: TNT Tag Camera Button Inactive — **Done**

## Carry-over
- None.
