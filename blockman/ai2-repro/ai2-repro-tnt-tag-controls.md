# Bug Ticket 3: TNT Tag Mobile Viewport Overflow & Action Buttons

- **Title**: TNT Tag action buttons below 400px width clip or overflow right margin
- **Severity**: P2
- **Owner**: AI-4 (UI)
- **Where**: `blockman/tnt-tag.html:280` (bottom control bar CSS)
- **Repro**:
  1. Open `blockman/tnt-tag.html` with viewport set to 360x640.
  2. Inspect bottom action buttons (Throw TNT, Dash, Jump).
  3. Notice right-side buttons extend past viewport boundary or have < 44px tap target spacing.
- **Expected**: All buttons stack or wrap gracefully with minimum 8px padding and 44px touch targets.
- **Actual**: Horizontal overflow on 360px portrait devices.
- **Confidence**: High
