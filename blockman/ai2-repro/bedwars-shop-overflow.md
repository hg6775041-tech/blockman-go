# Repro: Bedwars shop modal mobile layout overflow

## Where
`blockman/bedwars.html`

## Repro steps
1. Load `blockman/bedwars.html` on a mobile viewport (360x640).
2. Open the shop modal.

## Expected vs Actual
- **Expected:** Shop content scrolls smoothly and fits inside viewport without horizontal or vertical clipping.
- **Actual:** Modal content overflows vertically on 360x640 portrait screens.

## Confidence
High
