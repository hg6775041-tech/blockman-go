# Repro: BedWars Audio Context Autoplay Restriction

- **Title**: BedWars Web Audio Synthesizer Autoplay Block on Mobile
- **Severity**: P2
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/bedwars.html` (AudioContext initialization)
- **Repro**:
  1. Open `blockman/bedwars.html` on mobile browser.
  2. Play game without interacting with a designated "Start Audio / Tap to Play" button.
- **Expected**: Audio context resumes or gracefully handles browser autoplay policy without unhandled promise rejection warnings.
- **Actual**: Console warning / error regarding `AudioContext` being allowed to start only after user interaction.
- **Confidence**: Medium
