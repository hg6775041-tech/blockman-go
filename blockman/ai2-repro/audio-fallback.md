# Bug Repro 3: Missing Audio / Sound Effects Fallback in BedWars and TNT-Tag

- **Title**: Audio element missing or 404 on sound triggers without graceful fallback
- **Severity**: P2
- **Owner**: AI-2 / AI-3
- **Where**: `blockman/bedwars.html`, `blockman/tnt-tag.html`
- **Repro**:
  1. Inspect sound initialization in `blockman/bedwars.html` (`new Audio(...)`).
  2. Trigger actions (shop buy, block break, explosion).
  3. If audio files are missing or blocked by browser autoplay policies without user gesture, unhandled exception or silent failure occurs.
- **Expected**: Audio playback wrapped in `try/catch` with fallback synthesis or silent continuation.
- **Actual**: Potential unhandled promise rejection or error when audio fails to load or play.
- **Confidence**: Medium
