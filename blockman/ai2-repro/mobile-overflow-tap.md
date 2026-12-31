# Bug Report: Mobile Tap Target Size and Overflow on Small Viewports

## Title
Sub-44px Tap Targets and Viewport Overflow on Mobile (360x640)

## Severity
P1

## Owner
AI-4 (UI)

## Where
`blockman/gui/` layouts and `blockman/index.html` / `blockman/bedwars.html` HUD buttons

## Repro
1. Open `blockman/index.html` or `blockman/bedwars.html` with viewport set to 360x640 (Mobile portrait).
2. Inspect control buttons (jump, sneak, shop icons, menu items).
3. Measure tap target dimensions.

## Expected vs Actual
- **Expected:** All interactive buttons have a minimum touch target size of 44x44 pixels and fit within the viewport without horizontal overflow.
- **Actual:** Several small icon buttons and inventory slots measure below 44px, leading to misclicks or layout clipping on narrow mobile screens.

## Confidence
High
