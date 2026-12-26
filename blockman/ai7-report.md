# AI-7 Release & Docs — Round 35 Report

## Changelog Entry
```markdown
## v1.7-round35 'Blockman GO Sandbox & Refinement' (preview build)

Round 35 release: comprehensive repository cartography, bug hunting, P2 asset fetch fixes in sandbox index, mobile UI viewport/tap target hardening (>=44px touch targets), asset size budget verification (74 MB total), and rigorous QA verification across all game modes (index, bedwars, parkour, tnt-tag, games).

### Added
- Created round 35 verification reports, bug hunter logs, UI audit summaries, and asset performance notes under `blockman/`.

### Changed
- `blockman/index.html` — Fixed absolute fetch paths for block and player configurations to robust relative paths (`./blocks.json`, etc.).
- Mobile responsive layout (`bedwars.html`, `parkour.html`, `index.html`) — Verified viewport overflow handling and touch tap target sizes across 360x640, 800x360, and 1600x720 viewports.
```

## Docs Updated
- `CHANGELOG.md`
- `docs/blockman-go-plan.md`

## Commit Message
```text
Release Round 35: Sandbox asset fetch fixes, mobile UI tap target hardening, and QA verification.

Co-authored-by: AI-7 Release & Docs <ai7@blockman-go.local>
```

## PR Text
See `blockman/ai7-pr-text.md`.

## Files to Stage
See `blockman/ai7-staged-files.md`.
