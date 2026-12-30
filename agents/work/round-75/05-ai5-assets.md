# AI-5 Assets & Performance — Round 75

The asset and performance audit for Round 75 is complete. The repository size is 74 MB, with approximately 44 MB of essential runtime assets once the developer-only reference pack (`blockman/blockman-go-map-template/`) is excluded.

## Changes
- Created `blockman/ai5-report.md` and `blockman/ai5-reply.md` with the updated size analysis and performance findings.

## Checks
- `du -sh blockman/`: 74 MB.
- `du -sh blockman/* | sort -rh`: Identified `blockman/blockman-go-map-template/` (30 MB) and `blockman/gui/` (23 MB) as the largest folders.
- Verified `blockman/blockman-go-map-template/` is not referenced by production game modes.

## Notes
- The game remains well within the 100 MB shipped budget.
- Future optimizations should focus on the GUI atlas size (16 MB) if mobile performance issues arise.
- The `blockman/ai2-repro/` folder and various diagnostic scripts are candidates for cleanup in the next release cycle.

SAFE
