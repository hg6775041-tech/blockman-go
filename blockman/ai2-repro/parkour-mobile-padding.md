# Repro: Parkour Mobile Touch Target Padding

## Description
In `blockman/parkour.html`, touch controls (directional pads and action buttons) can be cramped or have insufficient spacing on narrow 360px portrait mobile viewports, leading to accidental touches or unclickable regions.

## Steps to Reproduce
1. Open `blockman/parkour.html` with viewport width set to 360px.
2. Inspect CSS/HTML for touch controls and button padding.
3. Verify button dimensions against the 44px minimum recommendation.

## Expected
All on-screen buttons have a minimum touch target size of 44x44px with clear spacing.

## Actual
Some controls may have smaller padding or tight clustering on narrow screens.

## Owner
AI-4 (UI)
