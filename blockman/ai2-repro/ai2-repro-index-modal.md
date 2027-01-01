# Bug Ticket 4: Index Sandbox Inventory Modal Accessibility & Escape Key

- **Title**: Index sandbox inventory modal lacks keyboard trap and ESC key listener to dismiss
- **Severity**: P2
- **Owner**: AI-4 (UI)
- **Where**: `blockman/index.html:1550` (inventory modal open/close logic)
- **Repro**:
  1. Open `blockman/index.html` and press `E` to open inventory.
  2. Press `ESC` key to attempt closing inventory.
  3. Notice `ESC` does not close the inventory modal, forcing a mouse click on the close `X` button.
- **Expected**: Pressing `ESC` closes any active modal (inventory, settings, shop).
- **Actual**: `ESC` key is ignored, requiring precise mouse/touch click on close button.
- **Confidence**: High
