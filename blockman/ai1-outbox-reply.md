# Round 73 — Step 2/9 — AI-1 Scout Report

## Repo map
- `blockman/index.html`: Main sandbox / voxel building game mode.
- `blockman/games.html`: Game hub / launcher page listing available minigames.
- `blockman/bedwars.html`: BedWars tactical combat & shop minigame mode.
- `blockman/parkour.html`: Parkour vertical obstacle course mode.
- `blockman/tnt-tag.html`: Fast-paced TNT tag elimination minigame mode.
- `BlockWorldGO.html` / `BlockWorldGO-Android13.html`: Alternative standalone mobile wrappers.
- `blockman/textures/`: Voxel and block textures (~3.57 MB).
- `blockman/items/`: Item icons and sprites (~0.86 MB).
- `blockman/sky/`: Skybox cubemaps and backgrounds (~4.15 MB).
- `blockman/sounds/`: Sound effects and audio assets (~1.24 MB).
- `blockman/gui/`: User interface graphics, HUDs, buttons (~21.59 MB).

## Hotspots
- `blockman/parkour.html`: References missing cubemap files (`cubemap_0.png` through `cubemap_5.png`) directly in root rather than `sky/`.
- `blockman/index.html`: References root-level json files (`players.json`, `blocks.json`) which can cause 404 network errors if not served or generated.
- `blockman/bedwars.html`: Complex shop and audio integration logic that frequently undergoes gameplay tuning.

## Tickets
1. `[P1] assets: Parkour cubemap textures missing from root path → blockman/parkour.html:cubemap_0.png → owner AI-5`
2. `[P2] network: Missing players.json and blocks.json referenced in index → blockman/index.html:/players.json → owner AI-3`
3. `[P1] ui: Mobile tap targets and overflow verification across 360x640 screens → blockman/bedwars.html → owner AI-4`
4. `[P2] docs: Root games.html missing / redundant with blockman/games.html → games.html → owner AI-1`

## Size snapshot
- `blockman/gui`: 21.59 MB
- `blockman/sky`: 4.15 MB
- `blockman/textures`: 3.57 MB
- `blockman/sounds`: 1.24 MB
- `blockman/items`: 0.86 MB
- Total `blockman` folder: 45.60 MB (well under the 100 MB limit).
