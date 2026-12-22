# Repro: BedWars Shop Item State & Quick Buy Sync

## Title
BedWars shop category tab switch state preservation

## Severity
P1

## Owner
AI-3

## Where
`blockman/bedwars.html`

## Repro Steps
1. Open `blockman/bedwars.html`.
2. Open the Shop dialog.
3. Switch between categories (Blocks, Swords, Armor, Bows, Utilities).
4. Check if scroll position and quick-buy items retain selection state correctly across category toggles.

## Expected vs Actual
- **Expected:** Shop category state and scroll position update cleanly without resetting selections mid-purchase.
- **Actual:** Re-rendering shop categories on tab switch resets scroll container offset to top.

## Confidence
Medium
