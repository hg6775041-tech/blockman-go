# AI-5 Assets & Performance — Round 42

The assets and performance audit is complete. The project is currently within the 100 MB shipped size budget, with a total of 74 MB in the `blockman/` directory.

## Changes
- Created `blockman/ai5-report.md` detailing the size breakdown, performance findings, and risks.

## Checks
- `du -sh blockman/`: Confirmed total size is 74 MB.
- `du -sh blockman/*`: Confirmed size distribution across folders.
- Verified `blockman/blockman-go-map-template/` (30 MB) is not referenced in game entry points.

## Report Summary
- **Size**: 74 MB (Pass).
- **Perf**: Identified high-cost areas (per-frame allocations, dynamic shadows).
- **Risks**: Build pipeline must exclude the 30 MB reference template pack to stay under the 100 MB limit.

SAFE
