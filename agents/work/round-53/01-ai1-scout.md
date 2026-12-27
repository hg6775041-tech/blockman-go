# AI-1 Scout — Repo Cartographer — Round 53

The repository is in a stable state with all core game modes (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) functional and within the 100 MB size limit. Total `blockman/` size is approximately 45.6 MB.

## Repo map
- `blockman/`: Contains all game entry points and assets.
  - `index.html`: Main hub/sandbox.
  - `games.html`: Game selection menu.
  - `bedwars.html`: BedWars 4v4 mode.
  - `parkour.html`: Parkour obstacle course.
  - `tnt-tag.html`: TNT Tag minigame.
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Shared assets.

## Hotspots
- `blockman/bedwars.html`: Complex shop UI and audio state management.
- `blockman/parkour.html`: Physics and checkpoint logic on mobile.
- `blockman/index.html`: Monolithic hub script.

## Tickets
1. [P2] `navigation`: Verify consistency of "Back" button across all games (ensure all link to `games.html`) → `blockman/tnt-tag.html:98` → owner AI-2.
2. [P1] `ui`: Validate tap targets (>= 44px) and touch responsiveness across mobile viewports (360x640) → `blockman/parkour.html` → owner AI-4.
3. [P1] `gameplay`: Verify BedWars shop scroll handling and resource desynchronization → `blockman/bedwars.html` → owner AI-3.

## Size snapshot
- `blockman/blockman-go-map-template`: 30 MB
- `blockman/gui`: 23 MB
- `blockman/textures`: 5.5 MB
- `blockman/sky`: 4.2 MB
- `blockman/engine`: 2.1 MB

SAFE
