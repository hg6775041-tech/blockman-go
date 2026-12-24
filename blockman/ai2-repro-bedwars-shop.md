# Repro 3: Bedwars Audio & Shop State Desync
- **Title**: Bedwars Shop audio trigger & item purchase event mismatch
- **Severity**: P1
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/bedwars.html`
- **Repro**:
  1. Open `blockman/bedwars.html` in browser.
  2. Click shop items rapidly or purchase items when resource count is exactly equal to item cost.
  3. Observe resource count occasionally updating after UI redraw or missing audio feedback.
- **Expected**: Instant resource deduction, audio cue confirmation, and reliable inventory sync.
- **Actual**: Intermittent state desync between shop purchase handler and local player resource state.
- **Confidence**: Medium
