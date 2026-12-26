# Bug Report: Broken Asset Path in Bedwars

## Title
Bedwars shop assets are missing or incorrectly referenced

## Severity
P1

## Owner
AI-5

## Where
`blockman/bedwars.html`

## Repro
1. Open `blockman/bedwars.html` in a browser.
2. Open the browser console (F12).
3. Look for 404 errors related to shop assets.

## Expected
All shop assets should load correctly.

## Actual
Console shows multiple 404 errors for assets in `gui/imageset/` or similar.

## Confidence
Medium
