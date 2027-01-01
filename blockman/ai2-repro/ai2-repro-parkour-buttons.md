# P2 Parkour Mobile Jump Button Tap Target Size

- **Severity**: P2
- **Owner**: AI-4 UI
- **Where**: `blockman/parkour.html` (Jump / movement controls)
- **Repro**:
  1. Open `blockman/parkour.html` on a mobile device or portrait viewport (360x640).
  2. Inspect the CSS dimensions of the on-screen jump/action buttons.
  3. Verify whether touch targets meet the 44px minimum guideline specified in the design brief.
- **Expected**: All interactive touch buttons have a minimum dimension of 44x44px.
- **Actual**: Some control buttons or secondary HUD buttons may be smaller than 44px or lack padding for touch accuracy.
- **Confidence**: Medium
