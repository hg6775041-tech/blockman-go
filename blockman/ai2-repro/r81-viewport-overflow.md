# Repro P2: Viewport overflow on small screens (360x640) in TNT-Tag / Games

## Where
`blockman/tnt-tag.html` HUD overlay elements exceeding 360px viewport width without horizontal scroll containment.

## Repro Steps
1. Open `blockman/tnt-tag.html` with viewport width set to 360px.
2. Check if scoreboards or action button bars overflow the right edge.

## Expected vs Actual
- Expected: UI scales or wraps cleanly within 360px.
- Actual: Elements overflow or require horizontal scrolling.

## Confidence
Medium
