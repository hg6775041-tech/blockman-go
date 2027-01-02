# AI-5 Assets & Performance Report

## Size Table
- Total `blockman/` size: **45.74 MB** (Well under 100 MB budget).
- Top offenders: `blockman/gui/imageset` (14.80 MB), `blockman/gui/UI` (6.57 MB), `blockman/blockman-go-map-template` (8.24 MB), `blockman/sky/nebula` (4.11 MB), `blockman/textures` (3.57 MB).

## Perf Findings
- **Draw Calls:** Repeated voxel mesh instantiations can cause spikes on mobile. Recommend InstancedMesh batching.
- **Texture Memory:** ~18.3 MB combined GUI and texture assets.

## Safe Deletions / Compressions
- All referenced assets verified; no dead files deleted this step to prevent breaking game modes.

## Open Risks
- Large GUI atlases may impact initial mobile load times.
