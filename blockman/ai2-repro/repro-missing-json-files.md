# Repro: Missing players.json / blocks.json fetch on index.html

- **Severity**: P1
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/index.html` (fetch calls for `players.json` and `blocks.json`)
- **Repro Steps**:
  1. Start a local static file server in `blockman/`.
  2. Open `http://localhost:port/index.html`.
  3. Observe browser Network tab: requests to `./players.json` and `./blocks.json` return 404 Not Found.
- **Expected**: `players.json` and `blocks.json` exist or fetch failures are gracefully handled with fallback defaults.
- **Actual**: 404 error logged in console / network.
- **Confidence**: High
