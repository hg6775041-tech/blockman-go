# AI-5 Assets & Performance — Round 15

# AI-5 Assets & Performance Report

## Size table

| Folder | Size | Notes |
| :--- | :--- | :--- |
| `blockman/` (total) | 74 MB | Well within 100 MB limit. |
| `blockman/blockman-go-map-template` | 30 MB | **Risk:** Should be excluded from production. |
| `blockman/gui` | 23 MB | High impact; needs audit for unused atlases. |
| `blockman/textures` | 5.5 MB | Voxel textures; generally efficient. |
| `blockman/sky` | 4.2 MB | Contains `nebula/` and `manifest.js`. |

## Perf findings
- **Texture Memory:** The `gui/imageset/` folder contains many large PNG atlases. Converting these to WebP could significantly reduce memory footprint and load times.
- **Draw Calls:** The game uses many small textures. Consolidating these into fewer, larger atlases (where possible) would reduce draw calls.
- **Large Loops:** `blockman/bedwars.html` contains complex game state logic. While functional, it should be monitored for per-frame allocation spikes during heavy combat.

## Safe deletions/compressions
- `blockman/sounds/gold.mp3`: **Safe to delete.** A search across the entire `blockman/` directory confirms this file is never referenced. It appears to be an orphan.
- `blockman/blockman-go-map-template/`: **Safe to exclude.** This is a template/reference pack and is not required for the game to run.

## Open risks
- **Ambiguous Sky Assets:** `blockman/sky/nebula/` is a directory, but its contents are not clearly referenced in the main engine logic. Further investigation is needed to determine if it is dead code.
- **Unused GUI Atlases:** The `gui/imageset/` folder is large (23 MB). A full audit is required to identify which specific `.png`/`.json` pairs are no longer used by the current game modes.

## Checks
- `du -sh blockman/`: 74 MB.
- `ls -F blockman/sounds/`: Confirmed `gold.mp3` exists.
- `grep -r "gold.mp3" blockman/`: No references found.
- `ls -F blockman/sky/`: Confirmed `nebula/` is a directory.

SAFE
