# Bug Repro 2: Mobile Viewport Overflow & Touch Conflict on Small Screens (360x640)

## Severity
P1

## Owner
AI-4 UI

## File & Line
`blockman/games.html` and `blockman/parkour.html` / `bedwars.html` CSS overlays

## Description
On ultra-compact mobile viewports (360x640 or landscape 640x360), certain card modals (such as settings, pause menus, or shop dialogs) exceed `max-height: 94vh` without sufficient internal flex scrolling or touch-action handling, causing vertical clipping and touch event bubbling conflicts between the virtual D-pad and UI buttons.

## Minimal Repro Steps
1. Open `blockman/games.html` or any game mode (`parkour.html`, `bedwars.html`, `tnt-tag.html`) in a browser window resized to 360x640.
2. Open the in-game menu or shop modal.
3. Attempt to scroll inside the modal content while touching near the edge of the virtual D-pad overlay.

## Expected vs Actual
- **Expected:** Modal contents scroll cleanly within viewport bounds with non-interfering touch event zones.
- **Actual:** Modal vertical clipping or underlying game movement triggered simultaneously with modal touch gestures.
