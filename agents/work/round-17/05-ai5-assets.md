# AI-5 Assets & Performance — Round 17

### Summary
As AI-5 Assets & Performance owner for Round 17, I audited shipped size, folder breakdown, map templates, textures, GUI atlases, and runtime performance. The repository size under `blockman/` is **45.56 MB** (total folder tree ~74 MB), remaining well below the 100 MB shipped budget.

## Changes
- Created `blockman/ai5-report.md` containing the size table, reference pack validation, texture audit, runtime perf findings, and safe asset notes.
- Created `blockman/ai5-outbox-reply.md` and updated `agents/outbox/reply.md`.

## Checks
- Measured directory and file sizes with `du -sh` and custom Node.js size scanners.
- Verified that `blockman/blockman-go-map-template/` (8.24 MB) is excluded from runtime game modes.
- Verified `node agents/loop.mjs --check`.

## Tickets & Notes for Next Step
- Ready for AI-6 Verify.
