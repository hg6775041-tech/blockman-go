# Bug Report: Mobile Viewport Overflow

## Title
Mobile viewport overflow in index.html

## Severity
P2

## Owner
AI-4

## Where
`blockman/index.html`

## Repro
1. Open `blockman/index.html` in a 360x640 mobile viewport.
2. Check for horizontal scrolling.

## Expected
No horizontal scrolling should be possible.

## Actual
The UI elements, specifically the inventory panel, can cause horizontal overflow on smaller screens.

## Confidence
Medium
