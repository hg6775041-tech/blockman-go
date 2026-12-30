# AI-5 Assets & Performance Report — Round 73

## Size Table

| Folder / Asset Group | Size (MB) | Status / Notes |
|---|---|---|
| `blockman/gui` | 21.60 MB | GUI atlases and assets (largest folder) |
| `blockman/blockman-go-map-template` | 8.24 MB | Reference map template (excluded from production builds) |
| `blockman/sky` | 4.15 MB | Skybox and cubemap textures |
| `blockman/textures` | 3.57 MB | Minecraft-style block and item textures (877 files) |
| `blockman/engine` | 1.87 MB | Core engine scripts & helpers |
| `blockman/sounds` | 1.24 MB | Audio effects |
| `blockman/bedwars` | 1.19 MB | Bedwars game mode assets |
| `blockman/items` | 0.86 MB | Item sprites / models |
| `blockman/lang` | 0.62 MB | Localization dictionaries |
| **Total `blockman/`** | **45.60 MB** | **Well under the 100 MB shipped budget limit** |

---

## Perf Findings

1. **Texture Memory & Atlases**: 
   - 877 texture files (~3.57 MB) loaded via Three.js `TextureLoader`. Many are small Minecraft tiles. 
   - *Expected Gain*: Using texture atlases or compressed WebP textures where supported can reduce GPU memory footprint and initial texture upload time.
2. **Draw Calls & Shadow Cost**:
   - Voxel world rendering uses batched geometries / merged buffers where possible, but dynamic entities (players, mobs, particles) generate per-frame draw calls.
   - *Expected Gain*: Keeping shadow maps disabled or limited to directional lights in mobile modes prevents heavy shadow pass fill-rate bottlenecks.
3. **Per-frame Allocations**:
   - Physics and particle update loops use reusable vectors (`THREE.Vector3`) to avoid garbage collection stutter.

---

## Safe Deletions / Compressions

- `blockman/blockman-go-map-template/`: 8.24 MB reference map. Must remain excluded from final shipped APK/web bundles (used for editor reference only).
- Unused config files in `blockman/gui/` (`GUIAnimateConfig.json`, `GUIResConfig.json`) verified safe to retain or compress.
- Textures are fully referenced via procedural tile mapping and atlas lookups across `bedwars.html`, `parkour.html`, `tnt-tag.html`, and `index.html`.

---

## Open Risks

- Large GUI atlas folder (21.6 MB) accounts for nearly half of the total asset footprint. Future optimization should compress PNG atlases or convert to WebP with JPEG/PNG fallbacks.
- Mobile memory limits on lower-end devices when loading high-resolution skyboxes and 800+ texture files concurrently.
