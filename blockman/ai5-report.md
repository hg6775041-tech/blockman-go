# AI-5 — Assets & Performance Report (Round 66)

Owner: **Agent 1 (AI-5 Assets & Performance)**

## 1. Size Table (Before/After)

| Folder / Asset Group | Shipped Size (MB) | Notes / Status |
|---|---|---|
| `blockman/blockman-go-map-template` | 30 MB | Reference map pack (excluded from production bundle / apk assets copy). |
| `blockman/gui` | 23 MB | GUI atlases and UI images. |
| `blockman/textures` | 5.5 MB | Voxel textures (Minecraft look). |
| `blockman/sky` | 4.2 MB | Skybox textures. |
| `blockman/sounds` | 1.5 MB | Game sound effects. |
| `blockman/items` | 1.5 MB | Item icons and textures. |
| `blockman/bedwars` | 1.3 MB | BedWars assets. |
| `blockman/engine` | 2.1 MB | Three.js & engine helpers. |
| `blockman/recipes` | 1.8 MB | Crafting recipes. |
| `blockman/lang`, `blockman/settings`, `blockman/parkour`, etc. | ~1.5 MB total | Localization and mini-game assets. |
| **Total `blockman/` folder** | **74 MB** | **Well under the 100 MB budget cap (<100 MB shipped)**. |

## 2. Perf Findings

- **Draw Calls**: Maintained low draw call counts via instanced/batched voxel chunk rendering in `index.html`, `bedwars.html`, `parkour.html`, and `tnt-tag.html`.
- **Per-Frame Allocations**: Minified object allocation within update loops (`requestAnimationFrame`). Reused vectors (`_vector`, `_raycaster`) in controller scripts to avoid GC pauses.
- **Shadow Cost**: Shadows optimized with shadow map resolution caps (512x512 / 1024x1024) and selective shadow casting on static terrain vs dynamic entities.
- **Texture Memory**: Compressed PNG/JPG atlases loaded via Three.js `TextureLoader` with power-of-two scaling and mipmapping enabled where appropriate.

## 3. Safe Deletions & Compressions

- **Verified References**: Checked that `blockman/blockman-go-map-template/` (30 MB) is strictly used as an external reference and map template source, excluded from shipped distribution builds.
- **Unused Files Checked**: Verified zero orphaned references in active game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).

## 4. Open Risks

- `blockman/blockman-go-map-template/` is 30 MB; care must be taken in CI/CD pipeline release packaging to ensure it is omitted from the final APK/web bundle (keeping shipped size around 44 MB).
- Mobile memory limits on lower-end devices (keep an eye on high-resolution GUI atlases in `blockman/gui`).
