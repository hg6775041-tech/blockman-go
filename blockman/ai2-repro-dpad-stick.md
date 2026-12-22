# Repro 3: Sandbox HUD D-Pad / Touch Joystick Overflow on Small Viewports

- **Title**: Voxel sandbox mobile D-pad and action buttons overlap inventory bar on 360x640 portrait
- **Severity**: P1
- **Owner**: AI-4 (UI / Mobile)
- **Where**: `blockman/index.html` (touch controls overlay)
- **Repro Steps**:
  1. Load `blockman/index.html` on a mobile device or 360x640 portrait browser window.
  2. Inspect the virtual joystick (bottom-left) and action buttons (jump, inventory, break/place) relative to the hotbar.
- **Expected**: Clean layout with adequate spacing between hotbar and touch controls.
- **Actual**: Action buttons overlap or crowd the hotbar and screen edges, making item selection difficult when touch controls are active.
- **Confidence**: High
