# Repro 3: Missing mobile touch control / joystick responsiveness on narrow viewports

## Where
`blockman/games.html` and `blockman/index.html`

## Repro Steps
1. Load `blockman/index.html` or `blockman/games.html` on a mobile viewport (360x640).
2. Attempt to tap smaller buttons or navigate menus.
3. Observe some menu items or UI buttons are below the minimum 44px tap target recommendation or suffer from tight spacing.

## Expected vs Actual
- **Expected:** Easy touch targets (>= 44px) for all primary navigation and game controls.
- **Actual:** Some buttons have tight tap regions leading to mis-taps.

## Confidence
Medium
