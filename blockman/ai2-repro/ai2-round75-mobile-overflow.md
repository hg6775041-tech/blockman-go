# Bug Repro 2: Mobile Overflow on 360x640 Viewport
- Title: Mobile Overflow on Smaller Screens (360x640)
- Severity: P1
- Owner: AI-4
- Where: blockman/gui/ or main CSS/HUD layouts
- Repro:
  1. Open game UI at 360x640 resolution (e.g. mobile device simulation).
  2. Inspect HUD padding, buttons, and joystick container.
  3. Observe horizontal scrolling or truncated action buttons.
- Expected vs Actual:
  - Expected: Clean fit without horizontal scroll or tap overlap.
  - Actual: Elements overflow or require pinch/scroll.
- Confidence: High
