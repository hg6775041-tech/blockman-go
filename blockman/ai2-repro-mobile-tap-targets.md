# Repro: Mobile Viewport Overflow and Tap Target Padding in Parkour / BedWars

## Title
Mobile viewport elements and touch buttons falling below 44px tap target on narrow screens (360x640)

## Severity
P2

## Owner
AI-4

## Where
`blockman/parkour.html`, `blockman/bedwars.html`

## Repro Steps
1. Open `blockman/parkour.html` or `blockman/bedwars.html` in viewport 360x640 (mobile portrait).
2. Inspect on-screen virtual d-pad, jump, and action buttons.
3. Verify bounding box size of mobile control buttons.

## Expected vs Actual
- **Expected:** All touch action buttons have a minimum dimension of 44px by 44px for accessibility.
- **Actual:** Some secondary buttons or close/menu icons have compact padding (<40px) or can overflow horizontally on very narrow screens (<360px width).

## Confidence
High
