# Repro P1: Missing APK reference in root HTML pages

## Where
`BlockWorldGO.html` and `BlockWorldGO-Android13.html` pointing to non-existent APK files.

## Repro Steps
1. Open `BlockWorldGO.html` in browser.
2. Click download APK button.
3. Observe 404 Not Found.

## Expected vs Actual
- Expected: APK downloads or graceful fallback message.
- Actual: Broken link / 404.

## Confidence
High
