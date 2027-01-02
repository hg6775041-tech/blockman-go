# Repro: Missing players.json / blocks.json in index.html

## Where
`blockman/index.html`

## Steps
1. Open `blockman/index.html` in browser.
2. Observe network tab for `/players.json` or `/blocks.json` returning 404 (resolved to root instead of local path).

## Expected vs Actual
Expected: JSON files load successfully.
Actual: 404 Not Found.