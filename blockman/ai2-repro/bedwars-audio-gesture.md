# AI-2 Repro — BedWars Audio Context without User Gesture
- File: `blockman/bedwars.html`
- Severity: P2
- Owner: AI-3 (Gameplay)

## Repro Steps
1. Open `blockman/bedwars.html` in browser.
2. Observe sound effect triggers (e.g. purchasing items or hitting opponents) before the user interacts with the document (click/tap).
3. Check browser console for AudioContext warnings (`The AudioContext was not allowed to start. It must be resumed (or created) after a user interaction on the page`).

## Expected vs Actual
- **Expected**: Audio playback initializes lazily upon first user interaction or handles suspended AudioContext gracefully.
- **Actual**: AudioContext attempts initialization on load / unhandled audio triggers throw warnings or fail silently.

## Confidence
High
