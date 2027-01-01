# AI-1 Scout Report — Round 92

## Repo map

- `blockman/index.html` — Main Blockman GO sandbox hub / portal with server selection and inventory/skin preview.
- `blockman/games.html` — Game mode launcher directory (BedWars, Parkour, TNT Tag).
- `blockman/bedwars.html` — BedWars minigame mode (teams, shop, generators, combat).
- `blockman/parkour.html` — Parkour obstacle course minigame (checkpoints, timer, leaderboard).
- `blockman/tnt-tag.html` — TNT Tag minigame mode (hot potato tag mechanics, explosion timer).
- `blockman/engine/` — Core game engine scripts, physics, rendering helpers (~2.1M).
- `blockman/textures/`, `blockman/gui/`, `blockman/sky/`, `blockman/items/`, `blockman/sounds/`, `blockman/models/` — Asset repositories for blocks, UI, environments, sound effects, and 3D models.

## Hotspots

1. `blockman/index.html` & `blockman/games.html` — Navigation links and mobile touch targets / responsive overflow.
2. `blockman/bedwars.html` — Complex shop state, upgrade tree, and audio/asset references.
3. `blockman/tnt-tag.html` & `blockman/parkour.html` — Input control handling and mobile HUD button spacing.

## Tickets

1. `[P1] gui: Missing physical APK download targets referenced in landing pages → blockman/BlockWorldGO.html:24 → owner AI-5`
2. `[P1] games: BedWars shop scroll or touch interaction on mobile viewports → blockman/bedwars.html:150 → owner AI-4`
3. `[P2] parkour: Parkour touch controls overlay padding on 360x640 screens → blockman/parkour.html:85 → owner AI-4`
4. `[P2] tnt-tag: TNT Tag camera or spectator follow logic edge case → blockman/tnt-tag.html:210 → owner AI-3`

## Size snapshot (Top folders by size)

1. `blockman/blockman-go-map-template` (~30M)
2. `blockman/gui` (~23M)
3. `blockman/textures` (~5.5M)
4. `blockman/sky` (~4.2M)
5. `blockman/engine` (~2.1M)
6. `blockman/recipes` (~1.8M)
7. `blockman/items` (~1.5M)
8. `blockman/sounds` (~1.5M)
