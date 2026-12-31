# Repro P2: Touch control tap target size below 44px in parkour.html

## Where
`blockman/parkour.html` D-pad and action buttons (`style` width/height set to 40px or less).

## Repro Steps
1. Open `blockman/parkour.html` in a mobile browser view (360x640).
2. Inspect CSS dimensions of virtual D-pad buttons (`#btn-left`, `#btn-right`, etc.).
3. Measure bounding box (< 44px x 44px).

## Expected vs Actual
- Expected: Minimum tap target size >= 44x44px for accessibility.
- Actual: 40px or smaller buttons lead to missed touch inputs.

## Confidence
High
