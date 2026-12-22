# Repro: BedWars Audio Synthesis / Web Audio Auto-Resume Policy

## Title
BedWars audio context starts suspended before user gesture

## Severity
P2

## Owner
AI-3

## Where
`blockman/bedwars.html`

## Repro Steps
1. Open `blockman/bedwars.html` in browser.
2. Observe browser console or audio helper initialization.
3. Audio generated via Web Audio API (`AudioContext`) attempts to play before any user interaction (click/touch), resulting in browser autoplay policy warnings or silent audio until first click.

## Expected vs Actual
- **Expected:** Audio context resumes on first user touch/click interaction gracefully without console warning.
- **Actual:** `AudioContext` is created on load without an explicit resume handler on initial pointerdown/touchstart.

## Confidence
High
