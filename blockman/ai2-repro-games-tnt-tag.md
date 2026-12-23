# Bug Repro 1: Missing TNT-Tag game link in games.html hub

## Summary
The game browser hub (`blockman/games.html`) lists Sandbox, BedWars, and Parkour, but completely omits `tnt-tag.html`, making TNT Tag unreachable from the main game selector hub.

## Where
`blockman/games.html:15`

## Steps to Reproduce
1. Open `blockman/games.html` in browser.
2. Inspect the game mode cards / navigation links.
3. Observe that Sandbox (`index.html`), BedWars (`bedwars.html`), and Parkour (`parkour.html`) are present, but TNT Tag (`tnt-tag.html`) has no card or link.

## Expected vs Actual
- **Expected:** All 4 game modes (Sandbox, BedWars, Parkour, TNT Tag) are accessible from `games.html`.
- **Actual:** TNT Tag is missing from `games.html`.

## Severity
P0 (Gameplay / Navigation)

## Owner
AI-3 (Gameplay)
