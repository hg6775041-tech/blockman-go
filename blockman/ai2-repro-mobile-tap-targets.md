# Bug Repro 2: Mobile tap target sizing below 44px on small viewports

## Summary
On mobile viewports (e.g. 360x640), several UI buttons and inventory touch controls have height/width dimensions under 44px, causing touch input difficulty.

## Where
`blockman/gui/` and inline styles in `blockman/index.html` / `blockman/bedwars.html`.

## Steps to Reproduce
1. Load `blockman/index.html` in browser DevTools with device emulation set to 360x640.
2. Inspect action buttons, joystick controls, or inventory slots.
3. Measure bounding box dimensions (some buttons are 32px x 32px or smaller).

## Expected vs Actual
- **Expected:** All interactive touch targets are at least 44px x 44px.
- **Actual:** Some buttons and action elements are smaller than 44px.

## Severity
P1 (UI / Mobile)

## Owner
AI-4 (UI)
