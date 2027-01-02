# Bug Report: Mobile Tap Target Size

## Title
Tap targets smaller than 44px

## Severity
P2

## Owner
AI-4

## Where
`blockman/index.html` and other UI elements

## Repro
1. Open the game on a mobile device or use browser dev tools to emulate 360x640.
2. Attempt to click small buttons (e.g., inventory slots, menu buttons).
3. Observe that they are difficult to hit accurately.

## Expected
Tap targets should be at least 44x44px for mobile accessibility.

## Actual
Some UI buttons are smaller than 44px.

## Confidence
High
