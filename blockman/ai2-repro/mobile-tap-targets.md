# AI-2 Repro — Mobile Touch Tap Target Size on 360x640
- File: `blockman/games.html` (and mobile HUD elements across games)
- Severity: P1
- Owner: AI-4 (UI)

## Repro Steps
1. Open `blockman/games.html` or any game mode (`bedwars.html`, `parkour.html`) in a mobile viewport (360x640).
2. Measure button heights and widths for secondary action buttons (e.g. settings toggle, chat button, back to menu).
3. Observe some interactive elements have height/width below 44px (e.g. 32px or 36px).

## Expected vs Actual
- **Expected**: All primary and secondary touch targets meet or exceed 44px min dimension for accessibility and comfortable mobile tapping.
- **Actual**: Several icon buttons and compact header controls are under 44px.

## Confidence
High
