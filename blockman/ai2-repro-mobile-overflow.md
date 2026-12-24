# Repro 4: Mobile Touch Viewport Overflow
- **Title**: Touch control stick positioning overflow on 360x640 mobile viewports
- **Severity**: P2
- **Owner**: AI-4 (UI)
- **Where**: `blockman/index.html` (and parkour/tnt-tag mobile D-pad overlays)
- **Repro**:
  1. Load game in mobile viewport emulation (360x640 portrait).
  2. Touch and drag the virtual D-pad joystick near screen edges.
  3. Joystick container overflows or gets clipped by viewport bounds.
- **Expected**: Virtual D-pad and controls remain fully contained within safe screen padding.
- **Actual**: Joystick knob or container touches or exceeds screen boundary coordinates.
- **Confidence**: High
