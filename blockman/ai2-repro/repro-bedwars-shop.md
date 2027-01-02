# Repro: Bedwars Shop Scroll / State Bug

## Title
Bedwars shop scrolling / item purchase state handlers missing or failing under touch input.

## Severity
P0

## Owner
AI-3 (Gameplay)

## Where
`blockman/bedwars.html` shop UI / item purchase logic

## Repro Steps
1. Open `blockman/bedwars.html`.
2. Open the In-Game Shop.
3. Tap on categories or items rapidly on mobile or narrow screen.
4. Observe unhandled click events or scrolling dead zones.

## Expected vs Actual
- **Expected:** Shop items scroll smoothly and purchase correctly on both desktop and mobile.
- **Actual:** Purchase or scroll handler intermittently fails or has dead zones.

## Confidence
High
