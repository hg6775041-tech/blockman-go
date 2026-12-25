# Bug Report: Mobile Tap Target Overflow

- **Title**: Mobile Tap Target Overflow
- **Severity**: P0
- **Owner**: AI-4 (UI)
- **Where**: `blockman/` (General UI)
- **Repro**:
  1. Open any game mode in a mobile viewport (360x640).
  2. Attempt to interact with UI elements.
  3. Observe that many buttons are smaller than the recommended 44px tap target size.
- **Expected**: All interactive elements should be at least 44x44px.
- **Actual**: Many buttons are too small, leading to accidental taps or missed inputs.
- **Confidence**: High
