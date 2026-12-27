# AI-1 Scout — Repo Cartographer — Round 47

Repo map:
- `blockman/index.html` — Voxel sandbox world (60+ blocks, crafting, inventory, multiplayer).
- `blockman/games.html` — Main arcade menu linking to all game modes.
- `blockman/bedwars.html` — 4v4 BedWars mode with shop, team bases, and bots.
- `blockman/parkour.html` — 100-level parkour challenge with checkpoints and high scores.
- `blockman/tnt-tag.html` — Fast-paced TNT tag arena minigame.
- `blockman/textures/` — 877 texture assets (Minecraft block & item textures).
- `blockman/items/` — 249 item sprites/models.
- `blockman/sky/` — Skybox background assets.
- `blockman/sounds/` — Audio effects (10 sound files).
- `blockman/gui/` — GUI assets and button icons (7 files).

Hotspots:
- Mobile touch controls and viewport sizing across `bedwars.html`, `parkour.html`, `tnt-tag.html`, and `index.html`.
- Audio context initialization and shop asset loading in `bedwars.html`.

Tickets:
1. `[P1] bedwars: ensure sound effects and shop icon assets load without audio context warnings → blockman/bedwars.html → owner AI-3`
2. `[P2] mobile: verify tap targets and button dimensions remain above 44px on 360x640 screens across all game modes → blockman/games.html → owner AI-4`
3. `[P1] perf: monitor texture folder bundle size and ensure efficient asset caching → blockman/textures/ → owner AI-5`

Size snapshot:
- Root repository (`.`): ~79.94 MB
- `blockman/`: ~45.60 MB
- `agents/`: ~4.77 MB
- Total storage well under the 100 MB limit.
