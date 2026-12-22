# AI-5 Assets & Performance — Round 4

# AI-5 Assets & Performance Report — Round 4 (Step 6/9)

## Summary
Completed the assets and performance audit for Round 4. Measured shipped asset folders, verified that the reference map template pack stays out of active builds, analyzed texture and GUI image sets, and identified key runtime performance optimization opportunities.

## Changes
- `blockman/ai5-report.md`: Created detailed assets, size budget (<100 MB), texture audit, and runtime performance report.

## Checks
- `blockman/` folder size: **45.53 MB** (well under the 100 MB shipped limit).
- Top folder sizes verified (`gui`: 21.40 MB, `blockman-go-map-template`: 8.24 MB, `sky`: 4.15 MB, `textures`: 3.57 MB).
- Texture count & size distribution checked (877 files in `blockman/textures`).

## Open Risks
- Mobile memory usage with large GUI atlases (`rune.png`, `gameloading.png`, etc.) on low-end devices.
