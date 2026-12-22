# Bug Report: Mobile UI Overflow

## Title
Mobile UI Overflow and Tap Target Issues

## Severity
P1

## Owner
AI-4

## Where
`blockman/gui/` and `blockman/bedwars.html`

## Repro
1. Open `blockman/bedwars.html` in a browser.
2. Resize the window to 360x640 (mobile portrait).
3. Observe that some UI elements (like the shop or hotbar) may overflow or have small tap targets.

## Expected
- UI should fit within 360x640.
- Tap targets should be at least 44px.

## Actual
- UI elements overflow or are too small to tap easily.

## Confidence
Medium
