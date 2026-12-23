# Repro 1: Parkour customizer buttons have no click handler / event listener

## Where
`blockman/parkour.html`

## Repro Steps
1. Open `blockman/parkour.html` in a browser.
2. Click any of the platform size or position buttons (e.g., `<button type="button" data-v="0">Small</button>`).
3. Observe that no event listener is attached via `onclick` or delegated in script, making the customization controls non-functional.

## Expected vs Actual
- **Expected:** Clicking size/position buttons changes the parkour generation parameters.
- **Actual:** Buttons do nothing because they lack event handlers.

## Confidence
High
