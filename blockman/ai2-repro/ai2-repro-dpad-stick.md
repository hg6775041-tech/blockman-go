# Bug Ticket 2: Mobile D-Pad Touch Simultaneous Multi-Touch Conflict

- **Title**: D-Pad joystick touch handlers missing passive/prevent-default coordination causing jerky camera/movement
- **Severity**: P1
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/parkour.html:420` (touchmove / touchstart listeners)
- **Repro**:
  1. Open `blockman/parkour.html` or `blockman/index.html` on mobile viewport (360x640).
  2. Simultaneously drag the virtual joystick and swipe the screen to look around.
  3. Observe default browser scrolling/zooming behavior interfering with touch controls.
- **Expected**: `touchmove` listeners prevent default behavior correctly and isolate joystick inputs from page scroll.
- **Actual**: Page occasionally rubber-bands or scrolls when touching edge of virtual d-pad/joystick.
- **Confidence**: High
