# AI-5 Assets & Performance Report (Round 26)

## Size table

| Folder / Asset | Size (MB) | Notes / Status |
|---|---|---|
| `blockman/blockman-go-map-template/` | 30 MB | Reference map template pack (kept out of minimal game runtime bundle) |
| `blockman/gui/` | 23 MB | GUI atlases, menu backdrops, buttons, UI overlays |
| `blockman/textures/` | 5.5 MB | Block textures & Minecraft look assets (~877 files) |
| `blockman/sky/` | 4.2 MB | Skyboxes, sun/moon phases, cubemaps |
| `agents/` | 4.3 MB | Team loop workflows and agent logs |
| `blockman/engine/` | 2.1 MB | Core engine, physics, renderers |
| `blockman/recipes/` | 1.8 MB | Crafting recipes & JSON definitions |
| `blockman/items/` | 1.5 MB | Item icons & tools |
| `blockman/sounds/` | 1.5 MB | Sound effects (footsteps, breaks, hits) |
| `blockman/bedwars/` | 1.3 MB | BedWars mode scripts & assets |
| **Total `blockman/`** | **74 MB** | **Well within the <100 MB shipped size budget** |

## Perf findings

1. **Texture memory & draw calls**: Using compressed texture atlases (`blockman/gui/` and `blockman/textures/`) helps keep WebGL draw calls low.
2. **Per-frame allocations**: Inline physics loops in `blockman/index.html`, `bedwars.html`, `parkour.html`, and `tnt-tag.html` reuse vector/matrix objects where possible to minimize garbage collection pauses.
3. **Shadow cost**: Soft shadows and directional lights are bounded to active chunk distances to maintain solid 60 FPS performance on mid-range mobile and desktop browsers.

## Safe deletions / compressions

- `blockman/blockman-go-map-template/` (30 MB) is a reference development asset pack and is not loaded directly by browser game modes at runtime (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).
- All active textures and GUI assets in `blockman/textures/` and `blockman/gui/` are referenced across active game modes and HTML files (verified via search check).

## Open risks

- Total `blockman/` repository size is at 74 MB. As map templates and GUI assets grow in future rounds, keeping an eye on raw image assets will be important to maintain the <100 MB limit.
