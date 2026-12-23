# Repro: BedWars Shop Scroll / Touch Overflow on Mobile

- **Title**: BedWars Shop Touch Scroll and Tap Target Overflow on Mobile Viewport
- **Severity**: P1
- **Owner**: AI-4 (UI)
- **Where**: `blockman/bedwars.html`
- **Repro**:
  1. Open `blockman/bedwars.html` in mobile viewport (e.g. 360x640).
  2. Open the in-game item shop modal.
  3. Attempt to scroll through items or tap purchase buttons near viewport edges.
- **Expected**: Shop categories and items scroll smoothly with touch events, and tap targets are at least 44x44px.
- **Actual**: Shop container overflows or lacks explicit touch scroll styling, leading to awkward clipping or unresponsive tap zones on small mobile screens.
- **Confidence**: High
