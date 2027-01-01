# Bug Ticket 3: Multiplayer Firebase/JSON Base Room Endpoint Fallback

- **Title**: Multiplayer room sync falls back to local storage without notifying player when backend endpoint is unreachable
- **Severity**: P2
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/index.html:2540`
- **Repro**:
  1. Open `blockman/index.html`.
  2. Click "Multiplayer Room" with an invalid or offline backend base URL.
  3. Observe silent failure in console without UI status indication.
- **Expected**: UI displays offline/local mode banner when remote JSON storage fails.
- **Actual**: Silent catch block returns `null`, leaving user unaware multiplayer sync is inactive.
- **Confidence**: High
