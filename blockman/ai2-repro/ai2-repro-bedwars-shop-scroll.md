# P1 Bedwars Shop Scroll / Overflow on Small Viewports (360x640)

- **Severity**: P1
- **Owner**: AI-4 UI
- **Where**: `blockman/bedwars.html` (shop modal / container CSS)
- **Repro**:
  1. Open `blockman/bedwars.html` in a mobile viewport (e.g. 360x640 or narrower portrait screens).
  2. Open the In-Game Shop modal (`#shopModal` or shop UI element).
  3. Observe that shop category items or long upgrade lists exceed the modal height without vertical scroll enabled or with fixed overflow clipping.
- **Expected**: Shop modal content scrolls cleanly and touch targets remain fully accessible on small screens (360x640).
- **Actual**: Content overflows or gets clipped at the bottom of 640px height screens, making lower upgrade items unclickable.
- **Confidence**: High
