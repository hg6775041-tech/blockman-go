# Bug Report: TNT Tag Touch Input Conflict

## Title
TNT Tag: Touch rotation conflicts with UI elements and default gestures.

## Severity
P1

## Owner
AI-3 (Gameplay) / AI-4 (UI)

## Where
`blockman/tnt-tag.html`

## Repro
1. Open `blockman/tnt-tag.html` on a mobile device or browser simulator.
2. Attempt to rotate the camera by dragging on the right side of the screen.
3. Observe that dragging often triggers browser-level scrolling or interferes with UI buttons if the touch start point is near them.
4. The `touchstart` handler for rotation is `cvs.addEventListener('touchstart', ...)` which covers the whole canvas, and the logic `t.clientX > innerWidth * 0.42` is a crude way to separate rotation from D-pad.

## Expected
Camera rotation should be smooth, and touch events should be properly isolated from UI elements and browser gestures. `touch-action: none` is set on `body`, but the event handling logic is fragile.

## Actual
Touch dragging is inconsistent and prone to interference.

## Confidence
High
