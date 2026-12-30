# AI-3 Gameplay Engineer — Round 76

The gameplay logic bug where `applyShadows()` could throw an error if `sun` was not yet initialized has been fixed. I added a safety check `if (sun)` before accessing `sun.castShadow`.

## Tickets done
- [P1] `index.html`: Fix `applyShadows` crash if `sun` is not initialized.

## Files changed
- `blockman/index.html` (lines 1555)

## Checks
- `sed -n '246,3099p' blockman/index.html > script.js && node --check script.js && rm script.js` — **Passed** (verified JS syntax).
- Manual code review of `applyShadows` function — **Verified**.

## Carry-over
- None.
