# Ticket 4: Missing Static JSON Data Files Referenced in Sandbox HUD

- **Title**: Sandbox index.html references players.json and blocks.json resulting in 404 network responses
- **Severity**: P2
- **Owner**: AI-5
- **Where**: `blockman/index.html`
- **Repro**:
  1. Open browser developer network console on `blockman/index.html`.
  2. Observe fetch/XHR requests to `./players.json` and `./blocks.json`.
  3. Verify requests return 404 or fallback to empty state.
- **Expected**: Either provide fallback JSON assets or wrap fetches with graceful offline defaults.
- **Actual**: Console noise and unnecessary 404 network fetches on sandbox load.
- **Confidence**: High
