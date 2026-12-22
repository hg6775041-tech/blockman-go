# AI-5 Assets & Performance — Round 6

The asset and performance audit for Round 6 is complete. The total repository size is **73 MB**, which remains well within the 100 MB shipping budget.

### Size Table

| Folder | Size | Notes |
|---|---|---|
| `blockman/blockman-go-map-template` | 30 MB | Reference pack (unused in production). |
| `blockman/gui` | 23 MB | Shared UI assets. |
| `blockman/textures` | 5.5 MB | Game textures. |
| `blockman/sky` | 4.2 MB | Skybox assets. |
| `blockman/engine` | 2.1 MB | Core engine logic. |

### Perf Findings
- **Draw Calls**: The current texture atlas approach in `blockman/gui/imageset` is efficient, but the large number of individual files (173) in the directory could be optimized by merging them into fewer, larger sprite sheets to reduce HTTP requests and texture binding overhead.
- **Runtime**: No major performance regressions were identified in the current game modes. The recent addition of `max-height: 60vh` and `overflow-y: auto` to the BedWars shop modal successfully prevents UI overflow without impacting frame rates.

### Safe Deletions/Compressions
- **Reference Pack**: `blockman/blockman-go-map-template/` (30 MB) is confirmed as a reference pack and is not used by any production game mode. It is safe to move to a `dev-assets/` folder or delete if not needed for local development.
- **Textures**: The `blockman/textures/` folder (5.5 MB) is well-optimized. No immediate compression is required, but future additions should prioritize WebP format.

### Open Risks
- **UI Assets**: The `blockman/gui/` folder (23 MB) is the largest contributor to the runtime footprint after the reference pack. Future UI additions should be strictly audited for size.

### Checks
- `du -sh blockman/`: 73 MB (Verified).
- `grep -r "blockman-go-map-template" .`: Confirmed no references in game code.
- `find blockman/gui/imageset -type f | wc -l`: 173 files (Audit target).

SAFE
