# Repo map
- `blockman/`: Main game directory containing HTML entry points and assets.
- `blockman/gui/`: UI assets and imagesets.
- `blockman/textures/` & `blockman/textures-bg/`: Game block and environment textures.
- `blockman/sky/`: Skybox assets.
- `blockman/sounds/`: Audio files.
- `blockman/items/`: Item definitions and assets.
- `agents/`: AI team management and automation scripts.

## Hotspots
- `blockman/index.html`: Main entry point, likely handles settings and game initialization.
- `blockman/GLTFLoader.js`: Core 3D model loading logic, complex and prone to breaking with new models.
- `blockman/bedwars/`: Contains game-specific logic and assets, high churn area.

## Tickets
- [P1] Assets: Many hardcoded external URLs in `blockman/engine/Media/Setting/words.txt` and `blockman/bedwars/CREDITS.md` are potentially dead or insecure. → `blockman/engine/Media/Setting/words.txt` → AI-5
- [P2] UI: `blockman/index.html` has a Firebase URL input that might be insecure or unused. → `blockman/index.html` → AI-4
- [P1] Assets: `blockman/bedwars-whitebox.html.bak` is a stale backup file that should be removed or cleaned up. → `blockman/bedwars-whitebox.html.bak` → AI-5
- [P2] Docs: `blockman/bedwars/CHANGELOG.md` contains outdated APK download links. → `blockman/bedwars/CHANGELOG.md` → AI-7

## Size snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB
