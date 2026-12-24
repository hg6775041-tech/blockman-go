# Bug Report: Missing UI Control Assets

## Title
Missing UI control assets for TNT Tag

## Severity
P2

## Owner
AI-5

## Where
`blockman/tnt-tag.html`

## Repro
1. Open `blockman/tnt-tag.html` in a browser.
2. Observe the D-Pad and Jump button.
3. Check the console for 404 errors related to `gui/controls/`.

## Expected
The TNT Tag game should use the same control assets as `index.html`, `bedwars.html`, and `parkour.html` (e.g., `gui/controls/up.png`, `jump.png`, etc.).

## Actual
TNT Tag uses text-based buttons ("▲", "◀", "▶", "▼", "JUMP", "TAG") instead of the graphical assets used in other game modes, leading to an inconsistent UI experience.

## Confidence
High
