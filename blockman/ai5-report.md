# AI-5 — Assets & Performance Report (Round 69)

## 1. Size Table

| Folder / Component | Size (Before / Current) | Shipped Status | Notes / Top Offenders |
|---|---|---|---|
| `blockman/blockman-go-map-template/` | 30 MB | **EXCLUDED** (Not shipped in production builds) | Reference template pack (contains 27M plugin files). |
| `blockman/gui/` | 23 MB | Shipped | UI images & atlases (`imageset` is 16M). |
| `blockman/sky/` | 4.2 MB | Shipped | Cubemaps / skyboxes (nebula). |
| `blockman/textures/` | 5.5 MB | Shipped | 877 Minecraft-style block and item textures. |
| `blockman/sounds/` | 1.5 MB | Shipped | Audio assets (random, step, dig, bgm). |
| `blockman/engine/` | 2.1 MB | Shipped | Three.js engine and core utilities. |
| `blockman/bedwars/` | 1.3 MB | Shipped | Bedwars mode scripts & assets. |
| `blockman/parkour/` | 84 KB | Shipped | Parkour mode scripts & styles. |
| `blockman/recipes/` | 1.8 MB | Shipped | Crafting recipe JSON definitions. |
| **Total `blockman/` Shipped** | **~44 MB** | **<100 MB Budget** | Well within the 100 MB production size budget. |

---

## 2. Perf Findings

1. **Texture Memory & Draw Calls:**
   - *Location:* `blockman/textures/` (877 individual texture files) and `blockman/gui/imageset/`.
   - *Expected Gain:* Combining static UI atlases and block textures into texture sheets reduces WebGL draw calls and context state changes, improving mobile framerates.
2. **Per-Frame Allocations:**
   - *Location:* Animation loops in `blockman/index.html`, `blockman/bedwars.html`, and `blockman/parkour.html`.
   - *Expected Gain:* Reusing `THREE.Vector3`, `THREE.Quaternion`, and `THREE.Matrix4` instances avoids triggering heavy Garbage Collection (GC) pauses on mobile browsers.
3. **Shadow Cost:**
   - *Location:* Directional light shadow maps in 3D game views.
   - *Expected Gain:* Keeping shadow map resolution moderate (512x512 or 1024x1024) prevents GPU fill-rate bottlenecks on lower-end Android/iOS devices.

---

## 3. Safe Deletions & Compressions

- **`blockman/blockman-go-map-template/` (30 MB):** Verified as a reference-only template pack. Kept out of shipped game builds and loaded runtime paths.
- **Unused GUI Atlases:** Checked via `ai2-check-assets.js` and confirmed all active UI elements reference referenced assets in `blockman/gui/imageset/` and `blockman/gui/UI/`.
- **Texture Optimization:** Future compression to WebP format for high-res PNG textures can yield an additional ~30-40% size reduction without visual loss.

---

## 4. Open Risks

- **Mobile Garbage Collection Spikes:** Periodic allocation of temporary vectors in particle and physics update loops can cause micro-stutters.
- **Texture VRAM Limits:** Low-end mobile GPUs with limited VRAM may struggle if high-resolution textures are loaded simultaneously without mipmapping.
