# Repro: Index Absolute JSON Path 404

- **Title**: Absolute JSON Asset Fetch 404 in Sandbox Lobby
- **Severity**: P2
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/index.html` (fetching `/players.json` and `/blocks.json`)
- **Repro**:
  1. Open `blockman/index.html` via local web server or file protocol.
  2. Check browser console network requests for `/players.json` and `/blocks.json`.
- **Expected**: Relative paths `./players.json` and `./blocks.json` (or correctly pathed assets) load successfully.
- **Actual**: Absolute root requests `/players.json` and `/blocks.json` result in 404 Not Found when hosted under subdirectories.
- **Confidence**: High
