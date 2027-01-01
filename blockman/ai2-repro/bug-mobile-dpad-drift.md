# Bug Ticket 2: Mobile D-Pad Touch Multi-touch Drift

- **Title**: Mobile virtual D-pad joystick floating touch drift on quick release
- **Severity**: P2
- **Owner**: AI-4 (UI)
- **Where**: `blockman/index.html:1840`
- **Repro**:
  1. Open `blockman/index.html` on a mobile device or touch emulator (e.g. 360x640 viewport).
  2. Drag the on-screen D-pad joystick and quickly release finger outside the touch radius.
  3. Observe player continuous movement without touch input active.
- **Expected**: Joystick resets position and zeros out velocity immediately upon `touchend`/`touchcancel`.
- **Actual**: `touchmove` release tracking occasionally leaves velocity non-zero if `changedTouches` identifier differs.
- **Confidence**: Medium
