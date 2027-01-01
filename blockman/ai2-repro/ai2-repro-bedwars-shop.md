# Bug Ticket 1: BedWars Shop Keyboard/Click Focus Trap & Missing Fallback Sound

- **Title**: BedWars Shop click event missing audio fallback and scroll overflow on narrow viewports
- **Severity**: P1
- **Owner**: AI-4 (UI) / AI-3 (Gameplay)
- **Where**: `blockman/bedwars.html:1200` (shop modal / item click handler)
- **Repro**:
  1. Open `blockman/bedwars.html` in browser or test runner.
  2. Tap the "Shop" button on mobile view (360x640).
  3. Attempt to scroll or click category tabs; if audio files fail to load or lack fallback, console logs uncaught promise rejection or audio warning.
- **Expected**: Smooth touch scrolling, audio playback fallback with zero uncaught rejections, tap targets >= 44px.
- **Actual**: Audio asset warnings and potential touch scrolling clipping on narrow screens.
- **Confidence**: High
