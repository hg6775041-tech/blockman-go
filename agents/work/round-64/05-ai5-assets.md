# AI-5 Assets & Performance — Round 64

# AI-5 Assets & Performance Report

## Size Table

| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total shipped size. |
| `blockman/blockman-go-map-template/` | 30 MB | **High risk.** Should not be in production build. |
| `blockman/gui/` | 23 MB | Contains many unused assets and hardcoded URLs. |
| `blockman/textures/` | 5.5 MB | Mostly standard Minecraft-style textures. |
| `blockman/sky/` | 4.2 MB | Skybox textures. |

## Perf Findings
- **Draw Calls:** High number of small textures in `gui/imageset/`. Consolidating these into larger sprite sheets (atlases) would reduce draw calls significantly.
- **Texture Memory:** Many textures are not compressed. Converting to WebP could reduce the footprint by ~30-50% without noticeable quality loss.
- **Large Loops:** `blockman/blockman-go-map-template/editRecord/global.json` contains a massive `waterRuinsBlock` object that is parsed at runtime. This is likely causing frame stutters during initialization.

## Safe Deletions/Compressions
- **Deletions:**
    - `blockman/blockman-go-map-template/`: This is a template folder and should be excluded from the final production build.
    - `blockman/gui/imageset/*.json`: The "app" fields pointing to `texturepacker` are metadata and can be stripped if not used by the engine.
- **Compressions:**
    - Convert all `.png` files in `blockman/textures/` and `blockman/sky/` to `.webp`.

## Open Risks
- **Hardcoded URLs:** Many JSON files in `gui/imageset/` and `blockman-go-map-template/` contain hardcoded external `http` URLs. These are potential security risks and sources of 404 errors.
- **Template Bloat:** The `blockman-go-map-template` is 30 MB, which is nearly 1/3 of the entire project size. It must be moved out of the `blockman/` directory before deployment.

## Checks
- `du -sh blockman/`: 74 MB.
- `grep -r "http" blockman/gui/imageset/`: Confirmed hardcoded URLs.
- `grep -r "http" blockman/blockman-go-map-template/`: Confirmed hardcoded URLs and large JSON configs.

SAFE
