# Repro P1: Missing local fetch JSON files in index.html

## Where
`blockman/index.html` referencing `/players.json` and `/blocks.json` (or relative variants) which fail to load or return 404 if fetched absolute from root without server routing.

## Repro Steps
1. Run a static local server in `blockman/`.
2. Open `http://localhost:8000/index.html` and check browser console.
3. Observe network request for `/players.json` or `/blocks.json` returning 404 or failing fetch.

## Expected vs Actual
- Expected: JSON files load successfully.
- Actual: 404 Not Found error on absolute paths.

## Confidence
High
