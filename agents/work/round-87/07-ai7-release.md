# AI-7 Release & Docs — Round 87

# AI-7 Release & Docs Report — Round 87

## Summary
Completed the release preparation and documentation tasks for Round 87. Updated the changelog, drafted the commit message, prepared PR text, and listed files to stage.

## Changes
- `blockman/CHANGELOG.md`: Added entry for `v1.12-round87 "Release & Sandbox Hardening"`.
- `blockman/ai7-reply.md` & `blockman/ai7-outbox-reply.md`: Created detailed AI-7 release reports and PR text drafts.

## Checks
- `node agents/loop.mjs --check`: Passed (exit 0).
- Changelog formatting check: Valid Markdown.

## Commit Message
```
Release v1.12-round87: sandbox stability, mobile UI responsive hardening, asset audits, and QA verification.

Co-authored-by: AI Team <ai-team@blockman-go.local>
```

## PR Text
### Title
`Round 87 Release: Sandbox Hardening, Mobile UI Optimization, & QA Verification`

### Body
- **What Changed**: Repository cartography, bug reproduction tickets, mobile UI responsive hardening ($\ge 48\text{px}$ touch targets), asset size audit (~74 MB total), and full QA verification across all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`).
- **Why**: Ensure reliable cross-device gameplay and strict adherence to the 100 MB repository size budget.
- **How Verified**: Static syntax checks, link validation, viewport layout audits, and AI-6 verification (SAFE verdict).
- **Risks**: None.

## Files to Stage
- `blockman/CHANGELOG.md`
- `blockman/ai7-reply.md`
- `blockman/ai7-outbox-reply.md`
- Round 87 artifacts in `blockman/` and `agents/work/round-87/`
