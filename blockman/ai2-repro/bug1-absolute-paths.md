# Bug Report: Absolute Asset Paths in index.html

- Title: Absolute Asset Paths (/players.json, /blocks.json) in Sandbox Index
- Severity: P1
- Owner: AI-3
- Where: blockman/index.html
- Repro: Run static server at root or blockman/ and load index.html. Notice fetch("/players.json") or fetch("/blocks.json") failing with 404 because absolute root / doesn't resolve correctly under relative directory serving.
- Expected vs Actual: Expected relative paths (`./players.json`) or robust fallback, actual absolute paths fail when served from subdirectory.
- Confidence: High
