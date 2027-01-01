# P2 TNT Tag Camera / Viewport Rotation on Touch Drag

- **Severity**: P2
- **Owner**: AI-3 Gameplay
- **Where**: `blockman/tnt-tag.html` (pointer / touch movement handling)
- **Repro**:
  1. Open `blockman/tnt-tag.html` on mobile / touch emulation.
  2. Drag across the screen to rotate the camera.
  3. Observe if touch drag conflicts with page scrolling or default touch gestures.
- **Expected**: Smooth camera rotation without accidental page scroll or touch lockups.
- **Actual**: Pointer lock or touch listeners may occasionally conflict with default browser gestures if `e.preventDefault()` is missing on touchmove.
- **Confidence**: Medium
