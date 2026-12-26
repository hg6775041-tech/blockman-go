# Bug Report: Missing Mobile Viewport Meta Tag in Games Hub

## Title
`blockman/games.html` lacks mobile-responsive viewport meta tag

## Severity
P2

## Owner
AI-4

## Where
`blockman/games.html`

## Repro
1. Open `blockman/games.html` in a browser.
2. Inspect the `<head>` section.
3. Compare with `blockman/index.html` which has `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no">`.

## Expected
`blockman/games.html` should have the same viewport meta tag as other game modes to ensure proper mobile scaling.

## Actual
The viewport meta tag is missing, which may cause layout issues on mobile devices.

## Confidence
High
