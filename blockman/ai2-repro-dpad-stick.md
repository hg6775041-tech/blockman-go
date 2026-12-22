# Bug Repro 4: Unhandled Touch Pointer Release Leak on Virtual D-pad Controls

## Severity
P2

## Owner
AI-3 Gameplay / AI-4 UI

## File & Line
`blockman/parkour.html` and `blockman/tnt-tag.html` (touch event listeners)

## Description
When fingers slide off the virtual D-pad buttons (`pointerup` / `pointercancel`), movement state flags (`moveUp`, `moveLeft`, etc.) occasionally remain `true` if the pointer capture or touch leave event is not intercepted globally on the document or container element.

## Minimal Repro Steps
1. Open `blockman/parkour.html` on a touch screen or mobile emulator.
2. Press and hold the "Up" D-pad button, then drag your finger outside the button area and lift it.
3. Observe that the character continues moving forward continuously without player input.

## Expected vs Actual
- **Expected:** Movement stops immediately when the touch/pointer is released or leaves the control bounds.
- **Actual:** Character continues moving until a fresh tap re-triggers pointerup.
