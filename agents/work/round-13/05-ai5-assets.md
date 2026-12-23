# AI-5 Assets & Performance — Round 13

### Summary
As AI-5 Assets & Performance for Round 13, I measured shipped asset sizes, audited texture and GUI footprints, verified map template exclusion, and analyzed runtime performance bottlenecks (draw calls, per-frame allocations, and shadows).

## Changes
- Created `blockman/ai5-report.md` (detailed size table, perf findings, safe deletions/compressions, and open risks).
- Created `blockman/ai5-reply.md` and `blockman/ai5-outbox-reply.md`.
- Copied reply to `agents/outbox/reply.md`.

## Checks
- `du -sh blockman/* | sort -hr` (verified total folder size ~73 MB, core shipped footprint ~43 MB excluding the 30 MB map template).
- Reference verification script (verified zero HTML/engine references to `blockman/blockman-go-map-template`).
- `node agents/loop.mjs --check` (exit 0).
