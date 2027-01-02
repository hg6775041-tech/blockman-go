# Bug Report: Mobile Viewport Overflow

## Title
UI elements overflow on mobile viewports

## Severity
P2

## Owner
AI-4

## Where
`blockman/index.html`

## Repro
1. Open the game in a browser.
2. Resize the window to a narrow mobile width (e.g., 360px).
3. Observe that some UI elements or the game canvas overflow the viewport, causing horizontal scrolling.

## Expected
The UI should be responsive and fit within the viewport without horizontal scrolling.

## Actual
Horizontal scrollbar appears on narrow screens.

## Confidence
Medium
