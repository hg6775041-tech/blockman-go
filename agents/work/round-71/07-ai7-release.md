# AI-7 Release & Docs — Round 71

I have completed the AI-7 Release & Docs task for Round 71.

## Summary of Changes
- **Changelog**: Updated `blockman/CHANGELOG.md` with Round 71 release entry detailing repository cartography, BedWars shop verification, mobile touch-target hardening ($\ge 44\text{px}$), asset footprint audit (~44 MB runtime assets), and QA verification.
- **Commit Message**: Written and saved in `blockman/ai7-commit-message.txt`.
- **PR Text**: Written and saved in `blockman/ai7-pr-text.md` (detailing changes, motivation, verification, and risks).
- **Files to Stage**:
  - `blockman/CHANGELOG.md`
  - `blockman/ai7-pr-text.md`
  - `blockman/ai7-commit-message.txt`
  - `blockman/ai7-reply.md`
  - `blockman/ai7-outbox-reply.md`

## Changes
- `blockman/CHANGELOG.md` (Added Round 71 entry)
- `blockman/ai7-pr-text.md` (Created PR description)
- `blockman/ai7-commit-message.txt` (Created commit message)
- `blockman/ai7-reply.md` & `blockman/ai7-outbox-reply.md` (Studio handoff records)

## Checks
- `node --check blockman/hotbar/atlas-map.js blockman/bedwars/core.js blockman/parkour/tokens.js` — **PASS**
- Python syntax / file checks on asset scripts and documentation — **PASS**
