# AI-1 Scout — Repo Cartographer — Round 28

# AI-1 Scout — Repo Cartographer Report

## Summary
Completed cartography of the Blockman GO repository. Inspected entry points, shared assets, folder sizes, and git status. Verified that all HTML entry points (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `index.html`) have valid internal links and assets.

## Changes
- Created `blockman/ai1-report.md` containing the repo map, hotspots, tickets, and size snapshot.

## Checks
- Size analysis via Node.js filesystem scan:
  - `blockman/`: 45.59 MB (includes map templates & region files)
  - `.git/`: 28.56 MB
  - `agents/`: 3.10 MB
  - Total repository size is safely under 100 MB.
- Entry point verification: Checked all `.html` files in root and `blockman/` for broken references.

## Tickets
1. `[P1] bedwars: BedWars shop scroll and touch targets on mobile viewports (<380px) → blockman/bedwars.html → owner AI-4`
2. `[P1] parkour: Touch button overlay padding on portrait mobile devices → blockman/parkour.html → owner AI-4`
3. `[P2] games: Add quick navigation link back to games hub in BedWars / TNT Tag top bars → blockman/bedwars.html → owner AI-3`
4. `[P2] assets: Monitor map template and archive size to stay well under 100 MB limit → blockman/blockman-go-map-template/ → owner AI-5`
