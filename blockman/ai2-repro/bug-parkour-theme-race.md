# Bug Ticket 4: Parkour Theme Config Loading Race Condition

- **Title**: Parkour theme name configuration asynchronous fetch race condition with render loop
- **Severity**: P2
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/parkour.html:875`
- **Repro**:
  1. Load `blockman/parkour.html` on a throttled network connection.
  2. Start parkour run immediately before `theme_names.json` fetch completes.
  3. Observe default fallback names applied while fetch is still in flight.
- **Expected**: Render loop awaits theme config or safely applies updates upon promise resolution.
- **Actual**: Textures/names render with built-in defaults before fetch resolves, ignoring custom names.
- **Confidence**: Medium
