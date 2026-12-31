# Bug Repro: Missing JSON Data Files in index.html

## Description
`blockman/index.html` attempts to fetch `./players.json` and `./blocks.json` on initialization, but these files do not exist in `blockman/`, causing network 404 errors and potential fallback rendering issues.

## Repro Steps
1. Open `blockman/index.html` in a browser or test runner.
2. Observe browser developer console network tab.
3. Observe requests for `./players.json` and `./blocks.json` returning 404.

## Expected vs Actual
- **Expected:** `./players.json` and `./blocks.json` load successfully or have embedded fallbacks.
- **Actual:** 404 Not Found error for both files.

## Severity & Owner
- **Severity:** P1
- **Owner:** AI-3 (Gameplay / State)
- **Confidence:** High
