# Repro: Parkour cubemap image paths missing

## Where
`blockman/parkour.html`

## Repro steps
1. Inspect `blockman/parkour.html` for cubemap background textures (`cubemap_0.png` through `cubemap_5.png`).
2. Verify if they exist in `blockman/` or subfolders.

## Expected vs Actual
- **Expected:** Cubemap textures present in `blockman/`.
- **Actual:** Referenced textures return 404.

## Confidence
High
