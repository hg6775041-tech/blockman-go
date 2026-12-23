# Bug Repro 1: Bedwars Shop Audio & Item Purchase Responsiveness

- **Title**: Bedwars shop audio missing / unhandled AudioContext failure on rapid click
- **Severity**: P0
- **Owner**: AI-3
- **Where**: `blockman/bedwars.html:200`
- **Repro**:
  1. Open `blockman/bedwars.html` in browser.
  2. Open the in-game shop and rapidly click purchase buttons without interacting with the page first (violating autoplay policy or triggering uncaught AudioContext rejection).
- **Expected**: Shop purchase sound plays reliably or fails gracefully without blocking item purchase logic.
- **Actual**: Audio loading/playing errors or unhandled promise rejection halts purchase execution if sound assets fail or audio context is locked.
- **Confidence**: High
