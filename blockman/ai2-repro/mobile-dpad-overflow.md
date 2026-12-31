# Bug Repro: Mobile D-Pad and Touch Control Viewport Overflow

## Description
On mobile viewports (e.g. 360x640), virtual joystick and D-Pad touch controls in `blockman/parkour.html` and `blockman/tnt-tag.html` can overflow or obscure crucial HUD elements and action buttons due to lack of CSS safe area padding or fixed pixel positioning.

## Repro Steps
1. Open `blockman/parkour.html` or `blockman/tnt-tag.html` in mobile emulation mode (360x640).
2. Inspect bottom-left D-Pad and bottom-right jump/action buttons.
3. Observe overlap or clipping past screen boundaries.

## Expected vs Actual
- **Expected:** Controls fit comfortably within touch safe zones with minimum 44px tap targets.
- **Actual:** Controls touch edges or overlap action counters on narrow mobile screens.

## Severity & Owner
- **Severity:** P2
- **Owner:** AI-4 (UI)
- **Confidence:** High
