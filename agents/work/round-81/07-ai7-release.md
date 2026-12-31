# AI-7 Release & Docs — Round 81

## Summary
Completed the AI-7 Release & Docs task for Round 81, closing out the round cleanly with changelog entries, documentation updates, commit message formulation, PR text generation, and staged file identification.

## Changes
- **`blockman/CHANGELOG.md`**: Added v1.13-round81 entry detailing the BedWars shop purchase touch handling fix, mobile tap targets, and asset footprint audit (45.62 MB).
- **`blockman/README.md` & `docs/blockman-go-plan.md`**: Updated references and round status to Round 81.
- **`blockman/ai7-report.md`, `blockman/ai7-reply.md`, `blockman/ai7-outbox-reply.md`**: Created complete release artifacts and copied outbox reply to `agents/outbox/reply.md`.

## Commit Message
```
Fix BedWars shop purchase touch handling and harden mobile UI tap targets (Round 81)

Co-authored-by: AI Team <ai@blockman-go.local>
```

## PR Text
- **Title**: Round 81: BedWars Shop Purchase Fix, Mobile Tap Targets & Size Audit
- **Body**: Summarizes bug fixes in BedWars shop interactions, mobile viewport touch controls (>=44px targets), total asset footprint of 45.62 MB, and QA verification.

## Files to Stage
- `blockman/CHANGELOG.md`
- `blockman/README.md`
- `blockman/bedwars.html`
- `docs/blockman-go-plan.md`
- Round 81 reports and reproduction files under `blockman/` and `agents/work/round-81/`.

## Checks
- Ran `node agents/loop.mjs --status` (exit 0).
- Validated outbox reply synchronization to `agents/outbox/reply.md`.
