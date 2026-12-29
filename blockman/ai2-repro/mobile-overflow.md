# Bug Report: Mobile UI Overflow

## Title
Mobile UI overflow and tap target issues

## Severity
P2

## Owner
AI-4

## Where
`blockman/index.html` and other game modes.

## Repro
1. Open `blockman/index.html` in a mobile viewport (e.g., 360x640).
2. Observe that some UI elements (like the hotbar or settings menu) may overflow or have small tap targets.

## Expected
UI should be responsive, and all buttons should meet the 44px minimum tap target requirement.

## Actual
UI elements are not fully optimized for small mobile screens, leading to potential overflow and difficult-to-tap buttons.

## Confidence
Medium
