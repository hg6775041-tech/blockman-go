# Bug Repro 2: Sandbox Joystick & Touch Input Deadzone on Small Touchscreens

- **Title**: Touch joystick handle container and jump button deadzones in sandbox / tnt-tag
- **Severity**: P1
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/index.html`, `blockman/tnt-tag.html`
- **Repro**:
  1. Load `blockman/index.html` or `blockman/tnt-tag.html` on a touch device or mobile view (360x640).
  2. Drag the on-screen virtual joystick (`#joystick` / `#dpad`) quickly near the edges.
  3. Observe that touch start/move event handling can occasionally unbind or miss touch identifier tracking (`e.changedTouches`), locking movement.
- **Expected**: Robust multi-touch tracking (`touchstart`, `touchmove`, `touchend`, `touchcancel`) with clear deadzones and fallback mouse handling.
- **Actual**: Intermittent touch lock when multiple fingers interact with joystick and jump/action buttons simultaneously.
- **Confidence**: Medium
