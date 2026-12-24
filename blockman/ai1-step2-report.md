# AI-1 Scout Report — Round 18

## Repo Map
- `blockman/index.html` — Main landing / Game launcher hub (Blockman GO style portal).
- `blockman/games.html` — Game selector / catalog page.
- `blockman/bedwars.html` — BedWars mini-game mode with shops, teams, generator, and combat.
- `blockman/bedwars-whitebox.html` — BedWars whitebox / test environment.
- `blockman/parkour.html` — Parkour obstacle course mini-game mode.
- `blockman/tnt-tag.html` — TNT Tag mini-game mode.
- `blockman/gui/` — GUI sprites, icons, mobile joystick and HUD elements.
- `blockman/textures/` & `blockman/textures-bg/` — Minecraft-style block and environment textures.
- `blockman/sounds/` — Audio effects and background music.
- `blockman/sky/` — Cubemap and skybox assets.
- `blockman/items/` & `blockman/hotbar/` — Item icons and hotbar assets.
- `blockman/models/` — 3D models and assets.
- `blockman/engine/` — Engine libraries and utilities.
- `blockman/blockman-go-map-template/` — Map templates and world data.

## Hotspots
1. `blockman/bedwars.html` — Complex game loop, UI management, shop state, audio/sound integration, and mobile touch controls.
2. `blockman/index.html` — Central hub handling navigation, modal states, and user profile/settings.
3. `blockman/parkour.html` — Physics, checkpoint, and timer loops on mobile and desktop viewports.

## Tickets
1. [P0] `bedwars`: Mobile shop scroll overflow and touch target sizing on compact screens (360x640) → `blockman/bedwars.html` → owner AI-4 UI
2. [P1] `bedwars`: Audio playback error handling / missing sound effect graceful fallbacks → `blockman/bedwars.html` → owner AI-3 Gameplay
3. [P1] `parkour`: Checkpoint collision / timer HUD responsiveness on mobile viewport → `blockman/parkour.html` → owner AI-4 UI
4. [P2] `index`: Verify all launcher portal links and modal buttons have proper ARIA attributes and tap targets → `blockman/index.html` → owner AI-4 UI
5. [P2] `assets`: Audit and cleanup unused test reports and temp files under `blockman/` → `blockman/` → owner AI-5 Assets/Perf

## Size Snapshot (Top Folders)
- `blockman/gui`: ~21.59 MB
- `blockman/blockman-go-map-template`: ~8.24 MB
- `blockman/sky`: ~4.15 MB
- `blockman/textures`: ~3.57 MB
- `blockman/engine`: ~1.87 MB
- `blockman/sounds`: ~1.24 MB
- `blockman/bedwars`: ~1.19 MB
- `blockman/items`: ~0.86 MB
