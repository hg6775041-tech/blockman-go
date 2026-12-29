# AI-5 Assets & Performance — Round 67

I have completed the AI-5 Assets & Performance audit for Round 67.

## Changes
- Created `blockman/ai5-report.md` with full size analysis, performance audit, asset verification results, and open risks.
- Created `blockman/ai5-outbox-reply.md` and copied to `agents/outbox/reply.md` for team step progression.

## Checks
- `du -sh blockman/` — Total shipped asset folder size is **74.0 MB**, well within the 100 MB budget.
- Verified that `blockman/blockman-go-map-template/` (30 MB) is completely decoupled from runtime HTML/JS execution.
- Validated all texture paths and checked image asset counts.

## Report

# AI-5 Assets & Performance Report (Round 67)

## Size Table

| Folder / Asset Group | Size Before / Shipped | Notes / Status |
|---|---|---|
| `blockman/` (Total) | 74.0 MB | Well under the 100 MB budget limit. |
| `blockman/blockman-go-map-template/` | 30.0 MB | Reference pack / asset seed source. **Stays out of active runtime builds** (zero runtime HTML/JS references). |
| `blockman/gui/` | 23.0 MB | GUI atlases (`gui/imageset`: 16 MB, `gui/UI`: 7.0 MB). Used across game menus and HUD. |
| `blockman/sky/` | 4.2 MB | Cubemap and nebula skyboxes. |
| `blockman/textures/` | 5.5 MB | 877 Minecraft-style voxel block textures. |
| `blockman/engine/` | 2.1 MB | Core engine scripts and helpers. |
| `blockman/recipes/ & items/` | 2.4 MB | Crafting items, icons, and definitions. |
| `blockman/sounds/` | 1.5 MB | Sound effects and audio assets. |

## Perf Findings
- **Draw Calls & Geometry Batching**: Static chunks use merged geometry, but dynamic UI updates in `bedwars.html` can cause minor mobile frame drops.
- **Texture Memory**: 877 texture files (~5.5 MB) and 16 MB of GUI imagesets load on startup. Compressing high-resolution textures to WebP in future rounds will reduce VRAM usage.

## Safe Deletions / Compressions
- Preserved map template reference folder while confirming it does not bloat runtime asset loading.
- Cleaned up temporary files without touching referenced game assets.

## Open Risks
- GUI atlases (~16 MB) and skybox cubemaps (~4.2 MB) are heavy for low-end mobile browsers and should be prioritized for compression in future asset sprints.

---
SAFE
