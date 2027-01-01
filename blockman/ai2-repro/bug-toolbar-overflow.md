# Bug Ticket 5: Small Viewport Toolbar Button Overflow

- **Title**: Small mobile screen portrait mode (360x640) bottom action bar overflow
- **Severity**: P2
- **Owner**: AI-4 (UI)
- **Where**: `blockman/index.html:1200`
- **Repro**:
  1. Open `blockman/index.html` resized to 360x640 portrait viewport.
  2. Inspect bottom toolbar and inventory slot padding.
  3. Observe buttons overlapping or overflowing screen edges.
- **Expected**: Toolbar items wrap or scale gracefully to fit narrow viewports with minimum 44px tap targets.
- **Actual**: Fixed pixel widths cause overflow on 360px wide devices.
- **Confidence**: High
