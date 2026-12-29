# AI-1 Scout — Repo Cartographer — Round 67

# AI-1 Scout Report — Repo Cartographer (Round 67)

## Repo Map

- `./blockman/index.html` (0.19 MB) — Main hub / landing page / game selector.
- `./blockman/games.html` (0.01 MB) — Game directory / list view.
- `./blockman/bedwars.html` (0.11 MB) — BedWars multiplayer/sandbox gameplay mode.
- `./blockman/tnt-tag.html` (0.03 MB) — TNT Tag fast-paced mini-game mode.
- `./blockman/parkour.html` (0.10 MB) — Parkour obstacle course mini-game mode.
- `./blockman/gui/` (21.59 MB) — Graphical user interface assets, buttons, icons, HUDs.
- `./blockman/blockman-go-map-template/` (8.24 MB) — Map templates and world data.
- `./blockman/sky/` (4.15 MB) — Skybox textures and cubemaps.
- `./blockman/textures/` (3.57 MB) — Minecraft-style voxel block textures.
- `./blockman/engine/` (1.87 MB) — Core game engine scripts, physics, rendering helpers.
- `./blockman/sounds/` (1.24 MB) — Audio effects and ambient sounds.
- `./blockman/bedwars/` (1.19 MB) — BedWars mode specific assets and logic.
- `./blockman/items/` (0.86 MB) — Item icons and models.
- `./blockman/lang/` (0.62 MB) — Localization / translation strings.
- `./blockman/three.min.js` (0.58 MB) — Three.js rendering library.
- `./blockman/settings/` (0.29 MB) — Game settings and configuration schemas.
- `./blockman/textures-bg/` (0.28 MB) — Background textures.
- `./blockman/models/` (0.13 MB) — 3D model files (GLTF/OBJ).
- `./blockman/recipes/` (0.13 MB) — Crafting recipes.
- `./blockman/hotbar/` (0.09 MB) — Inventory and hotbar UI elements.
- `./blockman/fonts/` (0.06 MB) — Bitmap and web fonts.

## Hotspots

1. **`blockman/bedwars.html` & `blockman/bedwars/`** — Complex state management, audio/shop loading, and mobile touch controls prone to regressions under different viewports.
2. **`blockman/index.html`** — Central hub linking to all game modes; vulnerable to broken relative links or unhandled assets if sub-pages change paths.
3. **Accumulated Agent Reports (`blockman/ai*-*.md`)** — Dozens of temporary markdown reports and repro scripts left in `blockman/` folder cluttering the workspace and workspace search indices.

## Tickets

1. `[P1] clutter: Accumulation of dozens of temporary AI report/repro files in blockman/ root directory → blockman/ai*-*.md → owner AI-5`
2. `[P2] gui: Ensure all mobile touch targets and buttons across index.html, bedwars.html, tnt-tag.html, parkour.html meet the 44px minimum tap target rule → blockman/*.html → owner AI-4`
3. `[P2] docs: Verify all navigation links in games.html and index.html point to valid existing HTML entry points without 404s → blockman/games.html → owner AI-2`

## Size Snapshot (Top Folders by MB)

- `.git`: 29.75 MB
- `blockman`: 45.65 MB (Sub-folders: `gui` 21.59 MB, `blockman-go-map-template` 8.24 MB, `sky` 4.15 MB, `textures` 3.57 MB, `engine` 1.87 MB, `sounds` 1.24 MB, `bedwars` 1.19 MB)
- `agents`: 6.88 MB

---
SAFE
