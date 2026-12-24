# Repro: Missing players.json / blocks.json relative fetch in index.html

## Where
`blockman/index.html`

## Repro steps
1. Open `blockman/index.html` in browser.
2. Check browser network tab for `./players.json` and `./blocks.json`.

## Expected vs Actual
- **Expected:** Files exist or are stubbed gracefully.
- **Actual:** 404 Not Found when fetched.

## Confidence
High
