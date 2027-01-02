# Bug Report: Missing APK/Game Assets

## Title
Missing APK/Game Assets (404s)

## Severity
P1

## Owner
AI-5

## Where
`blockman/`

## Repro
1. Run a local server in the `blockman/` directory.
2. Open `index.html` in a browser.
3. Open the browser console (F12).
4. Observe 404 errors for missing assets (e.g., `sounds/`, `textures/` or specific GUI files).

## Expected
All assets should load successfully without 404 errors.

## Actual
Multiple 404 errors in the console.

## Confidence
Medium
