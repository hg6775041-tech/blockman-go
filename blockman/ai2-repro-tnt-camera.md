# Repro 2: TNT Tag camera button lacks event listener

## Where
`blockman/tnt-tag.html`

## Repro Steps
1. Open `blockman/tnt-tag.html` in a browser.
2. Click the camera button `<button type="button" data-cam="first">1st</button>`.
3. Observe that no event listener is wired up for `data-cam`.

## Expected vs Actual
- **Expected:** Clicking camera view buttons switches perspective.
- **Actual:** Buttons do nothing.

## Confidence
High
