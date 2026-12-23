# Bug Repro 3: BedWars audio element autoplay / missing sound handling

## Summary
In `blockman/bedwars.html`, audio effects and ambient sound initializations attempt to play or load audio without checking if user interaction has occurred or if audio assets fail to load (potential 404 / uncaught promise rejection).

## Where
`blockman/bedwars.html`

## Steps to Reproduce
1. Open `blockman/bedwars.html` in browser console.
2. Observe console output on load or when game events trigger audio playback.
3. Audio play promises may reject with NotAllowedError or 404 for missing sound files.

## Expected vs Actual
- **Expected:** Audio playback is gracefully wrapped in try/catch or checked against user gesture policies, with fallback handling for missing audio files.
- **Actual:** Unhandled promise rejections or console warnings when audio assets fail or autoplay is blocked.

## Severity
P1 (Engine / Robustness)

## Owner
AI-3 (Gameplay)
