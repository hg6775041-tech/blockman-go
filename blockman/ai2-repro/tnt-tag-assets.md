# Bug: Broken Asset Paths in TNT Tag

## Severity
P1

## Where
blockman/tnt-tag.html: 104-107

## Repro
1. Open `blockman/tnt-tag.html` in a browser.
2. Inspect the D-pad buttons.
3. Observe 404 errors in the console for:
   - `textures/dpad_up.png`
   - `textures/dpad_left.png`
   - `textures/dpad_right.png`
   - `textures/dpad_down.png`

## Expected
The buttons should load the correct control assets from `gui/controls/` as used in `index.html`, `bedwars.html`, and `parkour.html`.

## Actual
The game attempts to load non-existent assets from `textures/`.

## Confidence
High
