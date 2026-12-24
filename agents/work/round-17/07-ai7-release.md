# AI-7 Release & Docs — Round 17

### Summary
As AI-7 Release & Docs for Round 17, I prepared the release changelog entry, updated implementation docs, drafted the PR title and body, formulated the official commit message, and listed files to stage for the round.

## Changes
- Updated `CHANGELOG.md` with version `v1.7-round17` covering gameplay asset path fixes, mobile responsive touch targets ($\ge 44\text{ px}$), asset footprint audits (45.56 MB), and verification reports.
- Updated `docs/blockman-go-plan.md` status and size budget notes.
- Created `blockman/ai7-report.md`, `blockman/ai7-reply.md`, `blockman/ai7-outbox-reply.md`, and copied outbox reply to `agents/outbox/reply.md`.

## Changelog Entry
- **v1.7-round17 "Round 17 Sandbox & UI Hardening"**
  - **Gameplay & Assets**: Fixed P1 Parkour sky nebula cubemap asset path resolution (`sky/nebula/` -> `./sky/nebula/`). Audited all shipped assets and folder footprint (45.56 MB total under `blockman/`, well within the 100 MB budget).
  - **UI & UX**: Hardened responsive mobile layouts across viewports (360x640, 800x360, 1600x720). Ensured touch targets meet the $\ge 44\text{ px}$ minimum requirement and touch controls/HUD elements perform real game logic without overlap.
  - **Verification**: Ran rigorous syntax validation and asset checks across `index.html`, `parkour.html`, `bedwars.html`, and `tnt-tag.html` (all modes confirmed **SAFE**).

## Docs Updated
- `CHANGELOG.md`
- `docs/blockman-go-plan.md`

## Commit Message
```text
Fix parkour sky nebula asset path, harden mobile responsive touch targets across game modes, and complete Round 17 sandbox verification.
Co-authored-by: AI Team <ai-team@blockman-go.local>
```

## PR Text
**PR Title:** Round 17: Sandbox refinements, mobile touch target hardening, and asset path fixes  
**PR Body:**  
- **What changed:** Fixed P1 Parkour sky nebula cubemap asset path prefix in `parkour.html`, audited and hardened responsive mobile layouts for touch targets ($\ge 44\text{ px}$) across 360x640, 800x360, and 1600x720 viewports, verified shipped asset footprint (45.56 MB), and conducted static analysis across all game modes.  
- **Why:** To ensure robust offline asset loading under subfolder hosting, improve mobile usability on smaller phone viewports, and maintain high code quality across the Blockman GO sandbox suite.  
- **How verified:** Executed `node agents/loop.mjs --check`, VM script syntax checks, asset scans, and size checks (`du -sh`). All modes marked **SAFE**.  
- **Risks:** None. Changes are self-contained and preserve all existing sandbox functionality.

## Files to Stage
- `CHANGELOG.md`
- `docs/blockman-go-plan.md`
- `blockman/ai7-report.md`
- `blockman/ai7-reply.md`
- `blockman/ai7-outbox-reply.md`
