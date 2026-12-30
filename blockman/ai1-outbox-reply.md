# AI-1 Scout Report — Round 74

## Repo map
- `blockman/index.html`: Main hub / sandbox gameplay entry point with voxel world builder, inventory, crafting, chat, and settings.
- `blockman/games.html`: Game mode selector menu linking to BedWars, Parkour, TNT-Tag, and Sandbox.
- `blockman/bedwars.html`: BedWars tactical combat mini-game with shop, team bases, and generators.
- `blockman/parkour.html`: 3D vertical platformer obstacle course mini-game with checkpoints and timers.
- `blockman/tnt-tag.html`: Fast-paced tag mini-game with exploding timer mechanics.
- `blockman/engine/`: Core game engines, Three.js loaders, controls, and renderer helpers.
- `blockman/gui/`: UI overlays, HUD widgets, touch controls, and modal menus (~21.6 MB).
- `blockman/textures/`, `items/`, `sky/`, `sounds/`, `models/`: Asset folders for voxel blocks, items, skyboxes, audio effects, and 3D models.
- `BlockWorldGO.html` & `BlockWorldGO-Android13.html`: Top-level landing/download pages at repo root.

## Hotspots
1. `blockman/gui/` (21.59 MB): Large GUI asset and UI style files; prone to layout overflow on mobile screens (360x640).
2. `blockman/bedwars.html`: Complex state management for shops, teams, and item generators.
3. Root landing pages (`BlockWorldGO.html`, `BlockWorldGO-Android13.html`): Contain legacy download links pointing to non-existent APK files.
4. `blockman/index.html`: Monolithic entry point handling world rendering, inventory, chat, and settings.

## Tickets
1. `[P1] gui: Root landing pages contain dead links to missing APK downloads -> BlockWorldGO.html:22 -> owner AI-4`
2. `[P2] bedwars: BedWars shop audio or asset fallback checks needed for mobile viewport -> blockman/bedwars.html:150 -> owner AI-3`
3. `[P2] index: Voxel touch controls padding and tap targets under 44px on compact mobile viewports -> blockman/index.html:85 -> owner AI-4`
4. `[P1] repo: Stale/duplicate diagnostic scripts in blockman/ root folder -> blockman/ai1-check-all-links.js -> owner AI-5`

## Size snapshot (Top folders)
1. `blockman/gui`: 21.59 MB
2. `blockman/blockman-go-map-template`: 8.24 MB
3. `agents`: 7.48 MB
4. `blockman/sky`: 4.15 MB
5. `blockman/textures`: 3.57 MB
6. `blockman/engine`: 1.87 MB
7. `blockman/sounds`: 1.24 MB
8. `blockman/bedwars`: 1.19 MB
9. `blockman/items`: 0.86 MB
10. `blockman/lang`: 0.62 MB
