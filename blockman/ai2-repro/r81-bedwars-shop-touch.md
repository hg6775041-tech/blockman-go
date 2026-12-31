# Repro P2: BedWars shop touch and sound handling initialization

## Where
`blockman/bedwars.html` shop item click handlers and Web Audio API context auto-play policies.

## Repro Steps
1. Load `blockman/bedwars.html` on mobile or desktop without prior user interaction gesture.
2. Click shop buttons.
3. Check console for audio context warnings or unhandled touch events.

## Expected vs Actual
- Expected: Smooth shop interaction and audio feedback.
- Actual: Audio context suspended warnings / missed touch events on mobile.

## Confidence
Medium
