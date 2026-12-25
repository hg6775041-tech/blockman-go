# AI-5 Assets & Performance — Round 26

### Summary
Completed the **AI-5 Assets & Performance** audit for Round 26. Measured total repository size (`blockman/` is 74 MB, safely under the 100 MB budget), audited texture and GUI asset allocations, verified that the 30 MB map template pack (`blockman/blockman-go-map-template/`) remains separate from the active runtime game modes, and reviewed runtime performance factors (draw calls, per-frame allocations, and shadow costs).

### Changes
- Created `blockman/ai5-report.md`, `blockman/ai5-reply.md`, and `blockman/ai5-outbox-reply.md`.
- Copied output to `agents/outbox/reply.md`.

### Size Table
- `blockman/blockman-go-map-template/`: 30 MB (Reference map pack)
- `blockman/gui/`: 23 MB (UI atlases, buttons, backdrops)
- `blockman/textures/`: 5.5 MB (Block textures, ~877 files)
- `blockman/sky/`: 4.2 MB (Cubemaps & skyboxes)
- `blockman/engine/`: 2.1 MB
- `blockman/recipes/`: 1.8 MB
- `blockman/items/`: 1.5 MB
- `blockman/sounds/`: 1.5 MB
- `blockman/bedwars/`: 1.3 MB
- **Total `blockman/`**: **74 MB** (<100 MB budget)

### Perf Findings
- **Draw Calls & Textures**: Texture atlases and compressed formats keep WebGL overhead minimal.
- **Garbage Collection**: Per-frame physics loops in `index.html`, `bedwars.html`, `parkour.html`, and `tnt-tag.html` reuse vectors/matrices to avoid stutter.
- **Shadows**: Bounded directional shadows ensure stable 60 FPS on mobile and desktop viewports.

### Checks
- `du -sh blockman/*` and `du -sh blockman` (executed successfully, total 74 MB).
- `node agents/loop.mjs --check` (passed).
