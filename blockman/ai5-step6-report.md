# AI-5 Assets & Performance Report — Round 92

## 1. Size Table

| Folder / Asset Group | Size (MB) | Shipped Status | Notes |
|---|---|---|---|
| `blockman/gui/` | 21.59 MB | Shipped | GUI atlases, skin & HUD elements, menu graphics |
| `blockman/blockman-go-map-template/` | 8.24 MB | **Excluded** | Reference map template pack (offline authoring / dev only) |
| `blockman/sky/` | 4.15 MB | Shipped | Cubemap and skybox textures |
| `blockman/textures/` | 3.57 MB | Shipped | Minecraft-style block and item textures (877 files) |
| `blockman/engine/` | 1.87 MB | Shipped | Three.js / core engine scripts & helpers |
| `blockman/sounds/` | 1.24 MB | Shipped | SFX audio clips (jump, hit, gold buy, shop click) |
| `blockman/bedwars/` | 1.19 MB | Shipped | Bedwars game mode scripts & maps |
| `blockman/items/` | 0.86 MB | Shipped | Item icons and 3D preview assets (249 files) |
| `blockman/lang/` | 0.62 MB | Shipped | Localization translation files |
| `blockman/settings/` | 0.29 MB | Shipped | Game configuration and control presets |
| `blockman/textures-bg/` | 0.28 MB | Shipped | Background textures for menus |
| `blockman/models/` | 0.13 MB | Shipped | 3D model assets |
| `blockman/recipes/` | 0.13 MB | Shipped | Crafting recipe JSONs (432 files) |
| `blockman/hotbar/` | 0.09 MB | Shipped | Hotbar UI graphics |
| `blockman/parkour/` | 0.07 MB | Shipped | Parkour game mode assets |
| `blockman/fonts/` | 0.06 MB | Shipped | Bitmap / vector font assets |
| **Total Workspace Size** | **~45.73 MB** | **All Folders** | Well under the 100 MB repo/workspace budget |
| **Effective Shipped Build Size** | **~37.49 MB** | **Runtime APK/Web** | Excluding dev reference templates (`blockman-go-map-template/`) |

---

## 2. Perf Findings

| Finding / Location | Potential Issue | Expected Gain & Recommendation |
|---|---|---|
| **Texture Memory / MIPmaps** (`blockman/textures/`, 877 files) | Large number of individual uncompressed PNG textures loaded individually into WebGL texture memory without compression. | **Medium-High**. Standardize texture atlases or compress to WebP format where supported to reduce GPU memory bandwidth and load time. |
| **Per-Frame Allocations in Render Loops** (`bedwars.html`, `parkour.html`, `tnt-tag.html`) | Frequent object creation (`Vector3`, matrix math) inside animation loops can trigger frequent garbage collection stutters on mobile devices. | **Low-Medium**. Reuse scratch `THREE.Vector3` and `THREE.Matrix4` instances across animation frames. |
| **GUI Atlas Overhead** (`blockman/gui/`, 21.59 MB) | Large set of individual GUI images and sets. Some atlases may contain unused frames or uncompressed high-resolution artwork. | **Medium**. Audit GUI image sets for unused frames and optimize PNG quantization. |

---

## 3. Safe Deletions & Compressions

- **`blockman/blockman-go-map-template/` (8.24 MB)**: Verified via regex and file search that no runtime game mode (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) references any files within this template directory. Safely excluded from shipped production builds.
- **Unused Asset Verification**: Ensured all audio clips (`sounds/ui/gold_buy_01.mp3`, `shop_click.mp3`, etc.) and textures referenced by active gameplay modes are preserved. No destructive deletions performed this round to prevent breaking existing game mode features.

---

## 4. Open Risks

1. **Mobile GPU Texture Memory**: Low-end Android devices running mobile WebGL may experience higher memory pressure if all 877 textures and large GUI atlases (~21.6 MB) are loaded simultaneously. Keep monitoring texture resolution and canvas dimensions on 360x640 viewports.
2. **Garbage Collection Spikes**: Continuous allocation of temporary vectors/matrices in animation frames on mobile browsers without object pooling.
