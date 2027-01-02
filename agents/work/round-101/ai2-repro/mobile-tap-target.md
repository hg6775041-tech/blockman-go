# Repro: Mobile tap target size below 44px

## Where
`blockman/games.html` and `blockman/bedwars.html` toolbars

## Steps
1. Open `blockman/games.html` at 360x640 viewport.
2. Measure button heights and padding.

## Expected vs Actual
Expected: Minimum 44px tap targets.
Actual: Some buttons/icon buttons are under 360x640 recommended touch size.