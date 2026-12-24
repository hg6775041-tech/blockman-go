# Bug Report: Unbound UI Buttons

- **Title**: Unbound UI buttons in game modes
- **Severity**: P2
- **Owner**: AI-4
- **Where**: `blockman/index.html`, `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html`
- **Repro**:
  1. Inspect the HTML for buttons like the D-pad controls or shop buttons.
  2. Observe they lack `onclick` handlers or `addEventListener` bindings in the associated scripts.
- **Expected**: All buttons should have functional event handlers.
- **Actual**: Many buttons are purely decorative or have broken/missing bindings.
- **Confidence**: High
