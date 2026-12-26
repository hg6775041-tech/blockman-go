# AI-1 Scout Report — Round 36

## Repo map
- `blockman/index.html` — Sandbox Voxel World (main 3D voxel sandbox with crafting, inventory, multiplayer).
- `blockman/games.html` — Game Menu Hub (launcher card layout linking all game modes).
- `blockman/bedwars.html` — BedWars Elves War 4v4 (team combat, resource generators, shop, bots).
- `blockman/parkour.html` — Parkour 100 Levels + 3D Map World (jump challenges, timers, checkpoints).
- `blockman/tnt-tag.html` — TNT Tag Arena (fast-paced tag minigame with ticking bomb mechanics).
- `blockman/gui/` (21.6 MB) — UI screens, menus, mobile controls, icons, HUDs.
- `blockman/textures/` (3.6 MB) — Minecraft-style block and item textures.
- `blockman/sky/` (4.2 MB) — Skybox cubemap images.
- `blockman/sounds/` (1.2 MB) — Sound effects and audio cues.
- `blockman/bedwars/` (1.2 MB) — BedWars map assets and logic.
- `blockman/engine/` (1.9 MB) — Core engine / loaders (GLTFLoader, PointerLockControls, etc.).

## Hotspots
1. `blockman/games.html` — Hub navigation and mobile touch targets.
2. `blockman/bedwars.html` — Complex shop & audio interactions.
3. `blockman/index.html` — Heavy canvas rendering & touch controls.

## Tickets
1. [P1] ui: Ensure all mobile touch buttons meet 44px min height/width on 360x640 → `blockman/games.html` → owner AI-4
2. [P2] assets: Verify audio context user-gesture handling in BedWars shop → `blockman/bedwars.html` → owner AI-3
3. [P1] gameplay: Ensure bot respawn and bed destruction state sync properly in BedWars → `blockman/bedwars.html` → owner AI-3

## Size snapshot
- `gui`: 21.59 MB
- `blockman-go-map-template`: 8.24 MB
- `sky`: 4.15 MB
- `textures`: 3.57 MB
- `engine`: 1.87 MB
- `sounds`: 1.24 MB
- `bedwars`: 1.19 MB
- `items`: 0.86 MB
- `lang`: 0.62 MB
