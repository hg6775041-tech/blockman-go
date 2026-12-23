# Repro: D-pad / Touch Control Stick Drift or Conflict

- **Title**: D-pad and Virtual Joystick Touch Input Conflict / Unhandled Release
- **Severity**: P2
- **Owner**: AI-4 (UI) / AI-3 (Gameplay)
- **Where**: `blockman/index.html` and `blockman/parkour.html`
- **Repro**:
  1. Open `blockman/parkour.html` or `blockman/index.html` on a mobile device or touch simulator.
  2. Drag the virtual joystick / D-pad and release touch outside the control element bounding box.
- **Expected**: Joystick resets to center immediately upon touch end/cancel.
- **Actual**: Movement state occasionally persists (drift) if `touchend` or `touchcancel` is bound incorrectly or misses outer bounds.
- **Confidence**: Medium
