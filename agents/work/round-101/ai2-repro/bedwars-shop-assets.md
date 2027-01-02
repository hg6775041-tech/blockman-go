# Repro: BedWars shop items missing image assets or handling

## Where
`blockman/bedwars.html`

## Steps
1. Open `blockman/bedwars.html`.
2. Open shop modal and check item icons.

## Expected vs Actual
Expected: All shop items have valid fallback or texture assets.
Actual: Some dynamic shop icons reference missing or unverified inventory textures.