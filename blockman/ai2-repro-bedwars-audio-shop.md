# Bug Report: BedWars Audio and Shop Scroll

## Title
BedWars Audio and Shop Scroll Issues

## Severity
P0

## Owner
AI-3

## Where
`blockman/bedwars.html`

## Repro
1. Open `blockman/bedwars.html` in a browser.
2. Attempt to open the shop (if available).
3. Observe that there is no audio feedback for game actions (e.g., hitting, buying).
4. Observe that the shop list (`.slist`) does not scroll correctly on mobile or small screens.

## Expected
- Audio feedback should work (similar to `parkour/feel.js` implementation).
- Shop list should be scrollable.

## Actual
- No audio.
- Shop list is difficult or impossible to scroll.

## Confidence
High
