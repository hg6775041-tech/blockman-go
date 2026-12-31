# Bug Report: Broken Asset Path in BedWars

## Title
Broken asset path in BedWars

## Severity
P0

## Owner
AI-3

## Where
`blockman/bedwars.html`

## Repro
1. Open `blockman/bedwars.html` in a browser.
2. Check the console for 404 errors related to `bedwars/world.js` or `hotbar/atlas-map.js`.

## Expected
All scripts should load correctly.

## Actual
`bedwars.html` attempts to load `bedwars/world.js` and `hotbar/atlas-map.js`. While these files exist, the relative paths might be incorrect depending on the base URL.

## Confidence
Medium
