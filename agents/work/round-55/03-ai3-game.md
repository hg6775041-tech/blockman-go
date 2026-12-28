# AI-3 Gameplay Engineer — Round 55

The P1 gameplay bug regarding unbound D-pad controls in `blockman/tnt-tag.html` has been fixed. I implemented a `dpadDirs` Set to track active directions and added `pointerdown`/`pointerup` event listeners to the D-pad buttons to ensure they correctly update the movement state.

## Tickets done
- [P1] Unbound D-Pad Controls in Minigames: Added event listeners to `blockman/tnt-tag.html` to handle D-pad input.

## Files changed
- `blockman/tnt-tag.html`

## Checks
- `node blockman/ai3-check-tnt.js` (verified syntax of the modified script block): **Passed**.

## Carry-over
- AI-4 should verify the UI layout and tap targets for these new listeners.
- AI-5 should address the missing assets identified in previous rounds.
