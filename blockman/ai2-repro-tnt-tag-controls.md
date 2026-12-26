# Bug Report: TNT Tag Control Assets Inconsistency

## Title
TNT Tag uses text-based D-pad instead of standard game control assets

## Severity
P2

## Owner
AI-3

## Where
`blockman/tnt-tag.html`

## Repro
1. Open `blockman/tnt-tag.html` in a browser.
2. Observe the D-pad controls (▲, ◀, ▶, ▼).
3. Compare with `blockman/index.html` or `blockman/bedwars.html` which use `gui/controls/*.png` assets.

## Expected
TNT Tag should use the same consistent control assets (`gui/controls/up.png`, `jump.png`, etc.) as the rest of the game modes to maintain a unified UI/UX.

## Actual
TNT Tag uses CSS-styled text buttons for the D-pad, which looks inconsistent and potentially harder to tap on mobile compared to the image-based controls used in other modes.

## Confidence
High
