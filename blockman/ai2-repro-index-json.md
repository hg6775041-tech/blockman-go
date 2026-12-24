# Repro 2: Index Missing JSON Endpoints
- **Title**: Index page fetches missing players.json and blocks.json
- **Severity**: P2
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/index.html`
- **Repro**:
  1. Run `node blockman/ai2-scan.js`
  2. Observe console/scan output: `/players.json -> ./players.json` and `/blocks.json -> ./blocks.json` resulting in 404s on start.
- **Expected**: Index page loads local player/block config or fallback data without failing network fetches.
- **Actual**: 404 Not Found error responses when fetching `/players.json` and `/blocks.json`.
- **Confidence**: High
