# AI-5 Assets & Performance Report — Round 82

## 1. Size Table

| Folder / Asset Group | Size (MB) | Shipped Status | Notes / Top Offenders |
|---|---|---|---|
| `blockman/blockman-go-map-template/` | 30.0 MB | **Reference Pack (Excluded)** | 6,215 files. Not shipped in game runtime. |
| `blockman/gui/imageset/` | 15.0 MB | Shipped | UI sprite sheets. Top: `rune.png` (1.45MB), `gameloading.png` (1.21MB). |
| `blockman/textures/` & `-bg/` | 6.0 MB | Shipped | Minecraft block/item/environment textures. |
| `blockman/sky/` | 4.2 MB | Shipped | Cubemap textures. |
| `blockman/gui/UI/` | 7.0 MB | Shipped | UI component icons and HUD graphics. |
| `blockman/engine/` | 2.1 MB | Shipped | Core engine scripts and media configs. |
| `blockman/sounds/` | 1.5 MB | Shipped | Audio feedback and BGM. |
| **Total `blockman/`** | **~74.0 MB** | **Within <100 MB budget** | Safely below the 100 MB ceiling. |

## 2. Perf Findings
- Large UI PNGs (`rune.png`, `box.png`) increase GPU texture memory.
- Three.js shadow maps and per-frame vector allocations can cause mobile GC pauses.

## 3. Safe Deletions / Compressions
- `blockman/blockman-go-map-template/` (30 MB) confirmed unreferenced by runtime HTML files.

## 4. Open Risks
- Low-end mobile VRAM limits with high-res UI atlases.
