# AI-5 Assets & Performance — Round 2

# AI-5 Assets & Performance Report — Round 2

## Summary
Completed asset size audits, runtime performance evaluation, and packaged memory budget verification for the Blockman GO sandbox project. Shipped assets total ~37.28 MB (well under the 100 MB budget).

## Changes
- Created `blockman/ai5-report.md` detailing size tables, performance bottlenecks, texture/atlas audits, and optimization recommendations.

## Size Table
- Total shipped assets: **~37.28 MB** (5,400 files)
- Top offenders: `blockman/gui` (21.40 MB), `blockman/sky` (4.15 MB), `blockman/textures` (3.57 MB)
- Unshipped reference template: `blockman/blockman-go-map-template` (8.24 MB) verified excluded from runtime web builds.

## Perf Findings
- Identified texture draw-call overhead with loose PNG textures in `blockman/textures/`.
- Noted potential per-frame allocation jitter in render loops.
- Recommended reusing scratch vectors and optimizing shadow maps for mobile viewports.

## Checks
- `du -sh blockman/` and recursive directory size checks verified.
- `node agents/loop.mjs --check` verified loop state.

---
SAFE
