# Bug Repro: BedWars Audio Context and Sound Effect Failures

## Description
In `blockman/bedwars.html`, sound synthesis or audio playback methods (`AudioContext` or audio element creation) may fail or throw warnings when triggered before user gesture or when audio assets are missing.

## Repro Steps
1. Load `blockman/bedwars.html`.
2. Click shop items or trigger combat events without a prior direct audio user activation or when Web Audio API is restricted.
3. Observe console warnings regarding `AudioContext` being blocked or missing audio resource decodes.

## Expected vs Actual
- **Expected:** Audio gracefully falls back or initializes upon user interaction.
- **Actual:** Uncaught exceptions or silent audio failures during gameplay events.

## Severity & Owner
- **Severity:** P2
- **Owner:** AI-3 (Gameplay)
- **Confidence:** Medium
