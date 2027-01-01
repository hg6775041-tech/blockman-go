# Bug Ticket 5: Audio Context Uncaught Promise Rejection on First Interaction

- **Title**: Background music / sound effects audio play() promise rejection on unmuted autoplay restrictions
- **Severity**: P2
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/index.html:1120` (global audio init)
- **Repro**:
  1. Load `blockman/index.html` or `blockman/parkour.html`.
  2. Check console log immediately after page load without user gesture.
  3. Observe uncaught Promise rejection from audio `.play()` call.
- **Expected**: Audio playback wrapped in try/catch or deferred until first user interaction.
- **Actual**: Uncaught exception logged in browser console.
- **Confidence**: Medium
