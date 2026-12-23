## Size table
- Shipped `blockman/`: ~37.3 MB (well under the 100 MB budget).
- Top folders: `blockman/gui/` (~23 MB), `blockman/textures/` (~5.5 MB), `blockman/sky/` (~4.2 MB).
- Map template `blockman/blockman-go-map-template/` (~8.2 MB compressed / 21 MB raw) kept out of shipped builds.

## Perf findings
- Draw calls and per-frame allocations in `bedwars/world.js` and touch polling loops. Reusing shared materials and avoiding temp vector allocations inside `requestAnimationFrame` recommended.
- Texture memory usage from large GUI PNG atlases (`rune.png`, `box.png`, `gameloading.png`).

## Safe deletions / compressions
- `blockman/blockman-go-map-template/` excluded from core runtime bundles (mode-specific folders `blockman/bedwars/` and `blockman/parkour/` are independent).

## Open risks
- Mobile memory pressure on low-RAM devices due to uncompressed PNG atlases in `blockman/gui/imageset/`.
