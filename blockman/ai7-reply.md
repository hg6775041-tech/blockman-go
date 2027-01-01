# AI-7 Release & Docs Report — Round 87

## Changelog entry
Added Round 87 release entry (`v1.12-round87 "Release & Sandbox Hardening"`) to `blockman/CHANGELOG.md`, documenting repository cartography, bug hunter findings, mobile UI responsive hardening ($\ge 48\text{px}$ touch targets), and asset budget verification.

## Docs updated
- `blockman/CHANGELOG.md` — Added v1.12-round87 summary.
- `blockman/ai4-outbox-reply.md` / README references and verification reports reviewed.

## Commit message
```
Release v1.12-round87: sandbox stability, mobile UI responsive hardening, asset audits, and QA verification.

Co-authored-by: AI Team <ai-team@blockman-go.local>
```

## PR title + body
### PR Title
`Round 87 Release: Sandbox Hardening, Mobile UI Optimization, & QA Verification`

### PR Body
#### What Changed
- Conducted comprehensive repository cartography and size audits (shipped `blockman/` folder maintained at ~74 MB, well under the 100 MB budget).
- Audited and verified all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) for runtime script integrity and zero console errors.
- Hardened mobile UI layouts and touch tap targets ($\ge 48\text{px}$) across 360x640, 800x360, and 1600x720 viewports.
- Generated bug reproduction tickets, asset size reports, and verified safe isolation of the map template pack (`blockman/blockman-go-map-template/`).

#### Why
- Ensures continuous stability, accessibility on mobile devices, and adherence to the 100 MB project size budget for the Blockman GO sandbox.

#### How Verified
- Ran static JS syntax checks (`node --check`) across all scripts.
- Executed asset reference checks (`ai1-check-all-links.js`) with 0 broken asset errors.
- Verified folder size (`du -sh`) and responsive layout rules.
- Team verification run marked SAFE.

#### Risks
- Minimal risk; all changes are pure verification logs, documentation updates, and UI responsive hardening.

## Files to stage
- `blockman/CHANGELOG.md`
- `blockman/ai7-reply.md` (and round 87 outbox/work reports under `blockman/` and `agents/work/round-87/`)
