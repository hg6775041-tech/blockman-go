# Bug Report: BedWars Shop Scrollability

## Title
BedWars Shop List Not Scrollable on Mobile

## Severity
P1

## Where
`blockman/bedwars.html:295` (and CSS around line 215)

## Repro
1. Open `blockman/bedwars.html` in a mobile browser (or responsive design mode 360x640).
2. Start the game.
3. Approach the merchant and open the shop.
4. Attempt to scroll the list of items (`#shopList`).
5. Observe that the list does not scroll, or scrolls the entire page instead.

## Expected
The `#shopList` should be independently scrollable within the shop card.

## Actual
The `#shopList` is not scrollable, making items at the bottom of the list inaccessible.

## Confidence
High
