# P2 Missing Audio/Sound Effect Fallbacks in Bedwars

- **Severity**: P2
- **Owner**: AI-3 Gameplay
- **Where**: `blockman/bedwars.html` (Audio API calls)
- **Repro**:
  1. Open `blockman/bedwars.html` and trigger shop purchases or game events (like bed break / kill).
  2. Check browser console for audio loading errors or Web Audio API warnings (e.g. autoplay restrictions or missing sound files).
- **Expected**: Graceful handling of audio playback without unhandled promise rejections or console spam.
- **Actual**: Audio calls attempting to play sounds without prior user gesture interaction or missing audio assets may throw unhandled promise rejections in strict browsers.
- **Confidence**: Medium
