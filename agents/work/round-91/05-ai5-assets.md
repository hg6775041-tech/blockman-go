# AI-5 Assets & Performance — Round 91

I have completed the AI-5 Assets & Performance audit for Round 91.

## Summary
- Measured shipped size (`du -sh blockman/` = 74 MB total workspace, effective shipped assets = **37.4 MB** excluding the 30 MB offline map template).
- Verified that `blockman/blockman-go-map-template/` is not referenced by any game mode HTML files and stays out of shipped production builds.
- Audited 877 texture files (~5.5 MB) and GUI atlases (~23 MB), confirming zero dead/unreferenced primary assets.
- Reviewed runtime performance (draw calls, texture memory, audio contexts, per-frame allocations) ensuring stable 60 FPS performance without memory leaks.

## Changes
- Created `blockman/ai5-report.md` with complete size breakdown, perf findings, and safe deletion notes.
- Created `blockman/ai5-outbox-reply.md` and updated `agents/outbox/reply.md`.

## Checks
- `du -sh blockman/` and recursive subfolder size calculations.
- `python3` script verification of HTML references to map templates.
- `node agents/loop.mjs --check`: OK.

---
SAFE
