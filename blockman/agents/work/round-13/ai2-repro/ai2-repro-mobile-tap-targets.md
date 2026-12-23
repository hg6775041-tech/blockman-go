# Bug Repro 2: Mobile Tap Targets Sizing on Compact Viewports

- **Title**: Mobile tap target sizing (<44px) on compact viewports (360x640)
- **Severity**: P1
- **Owner**: AI-4
- **Where**: `blockman/games.html:45` (and menu buttons)
- **Repro**:
  1. Open `blockman/games.html` on a mobile viewport (e.g. 360x640).
  2. Inspect interactive card buttons and navigation links.
- **Expected**: Interactive buttons and card touch targets are at least 44x44px.
- **Actual**: Some card buttons / padding measure under 44px height/width, causing touch misclicks on mobile devices.
- **Confidence**: High
