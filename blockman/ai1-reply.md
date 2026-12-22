# Repo map
- `index.html` — Root landing to BlockWorld GO entry.
- `blockman/games.html` — Main game hub menu (`parkour.html`, `bedwars.html`, `index.html`).
- `blockman/index.html` — Voxel sandbox game mode (building, inventory, crafting).
- `blockman/bedwars.html` — BedWars 4v4 elves war game mode with bots and shop.
- `blockman/parkour.html` — 100-level parkour game mode with map world.
- `blockman/tnt-tag.html` — TNT Tag mini-game mode.
- `blockman/bedwars-whitebox.html` — BedWars test whitebox.
- `blockman/textures/`, `items/`, `sky/`, `sounds/`, `gui/`, `engine/`, `models/`, `recipes/`, `fonts/`, `settings/` — Asset and engine folders.

## Hotspots
- `blockman/bedwars.html` — Complex multiplayer/bot logic and shop state management.
- `blockman/parkour.html` — Level progression and checkpoint physics.
- `blockman/gui/` — 23 MB GUI assets; mobile responsive overlay styling.

## Tickets
1. [P1] gui: Large GUI folder size (23MB) impacting load times → `blockman/gui/` → owner AI-5
2. [P1] bedwars: Potential audio or bot state synchronization edge cases → `blockman/bedwars.html` → owner AI-3
3. [P2] ui: Mobile touch tap targets and viewport overflow on narrow screens (360x640) → `blockman/bedwars.html`, `blockman/parkour.html` → owner AI-4
4. [P2] assets: Verify all icon and sound asset paths across all game entry points → `blockman/games.html` → owner AI-2

## Size snapshot
- `blockman/gui`: 23 MB
- `blockman/textures`: 5.5 MB
- `blockman/sky`: 4.2 MB
- `blockman/engine`: 2.1 MB
- `blockman/recipes`: 1.8 MB
- `blockman/items`: 1.5 MB
- `blockman/sounds`: 1.5 MB
