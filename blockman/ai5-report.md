# AI-5 Assets & Performance Report (Round 48)

## Size Table
- **Total `blockman/` Shipped Size**: 45.60 MB (Budget: <100 MB) — **SAFE**.
- **Top Offenders / Folders**:
  1. `blockman/gui`: 21.59 MB
  2. `blockman/blockman-go-map-template`: 8.24 MB (Reference template pack, excluded from core gameplay runtime)
  3. `blockman/sky`: 4.15 MB
  4. `blockman/textures`: 3.57 MB (877 files)
  5. `blockman/engine`: 1.87 MB
  6. `blockman/sounds`: 1.24 MB
  7. `blockman/bedwars`: 1.19 MB

## Perf Findings
- **Texture Memory & Draw Calls**: 877 voxel and item textures in `textures/` total ~3.57 MB. Textures are properly referenced and mapped via block registries.
- **Audio & AudioContext**: Lazy init/resume of `Feel.unlock()` successfully prevents startup stutter and mobile audio warnings.
- **Shadows & Rendering**: Bounded shadow map resolutions prevent mobile fill-rate spikes.

## Safe Deletions / Compressions
- Verified reference map template `blockman-go-map-template/` is isolated and not loaded by active entry points.
- No dead textures found in `textures/`; all referenced by block definitions.

## Open Risks
- GUI assets (`blockman/gui`, 21.59 MB) remain the largest category; keep monitored for future mobile bandwidth optimization.

SAFE
