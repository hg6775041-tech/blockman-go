# Bug Repro 1: BedWars Shop Scroll & Tap Targets on Mobile Viewport (360x640)

- **Title**: BedWars shop items overflow and touch targets below 44px on 360x640 viewports
- **Severity**: P1
- **Owner**: AI-4 (UI)
- **Where**: `blockman/bedwars.html`
- **Repro**:
  1. Open `blockman/bedwars.html` in a browser or mobile emulator set to 360x640 portrait.
  2. Open the In-game Shop modal.
  3. Observe that shop category buttons and item cards lack vertical/horizontal scrolling containers or have tap targets < 44px height/width, causing misclicks on mobile touchscreens.
- **Expected**: Shop container fits within 360x640 viewport with smooth scroll and touch targets >= 44px.
- **Actual**: Shop buttons can overflow or crowd the screen on small screens, violating mobile usability guidelines.
- **Confidence**: High
