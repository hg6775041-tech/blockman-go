# Bug Report: Bedwars Shop Item Purchase Sound / Audio Feedback Missing

## Title
Bedwars Shop Item Purchase Lacks Sound / Audio Feedback

## Severity
P1

## Owner
AI-3 (Gameplay)

## Where
`blockman/bedwars.html` (around shop purchase handling functions like `buyItem` or `buyUpgrade`)

## Repro
1. Open `blockman/bedwars.html` in browser.
2. Click the Shop button and purchase an item (e.g. Sword or Block).
3. Observe inventory update, but notice complete lack of audio feedback or sound effect for purchase confirmation.

## Expected vs Actual
- **Expected:** Purchasing items in Bedwars shop triggers a satisfying coin/purchase sound effect (`buy.ogg` or similar).
- **Actual:** Transaction completes silently with no audio cue.

## Confidence
High
