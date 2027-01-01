# Bug Ticket 1: Bedwars Shop Audio & Fallback Asset Reference

- **Title**: Bedwars Shop audio cue referencing non-existent sound triggers 404 / silent fail
- **Severity**: P1
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/bedwars.html:1280`
- **Repro**:
  1. Open `blockman/bedwars.html` in browser.
  2. Open DevTools Console and click any item in the Bedwars Shop to purchase.
  3. Observe console warning / network attempt for missing audio file or audio element fallback.
- **Expected**: Shop sound effect plays smoothly or gracefully handles missing audio resource without uncaught exception.
- **Actual**: Audio asset reference triggers console warning and silent fallback.
- **Confidence**: High
