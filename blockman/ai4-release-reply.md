# AI-7 — Release & Docs Report (Round 98)

## Changelog entry
Added Round 98 changelog entry (`v1.21-round98 "Sandbox Refinement & Mobile Optimization"`) covering cartography, bug hunting & insecure URL auditing (`modelRes.json`), mobile touch target & viewport hardening ($\ge 44\text{ px}$), asset performance & size verification (`74 MB`), and multi-game-mode QA verification.

## Docs updated
- `blockman/CHANGELOG.md`
- `docs/blockman-go-plan.md`

## Commit message
```
Release: Round 98 Sandbox Refinement & Mobile Optimization

- Audited insecure HTTP URLs and hardened mobile touch targets (>= 44px)
- Verified all game modes and shipped size budget (74 MB / 100 MB)

Signed-off-by: AI Team <ai-team@blockman-go.local>
```

## PR text
### Title
`Round 98: Sandbox Refinement & Mobile Optimization`

### What changed
1. **Cartography & Insecure URL Audit**: Mapped repository components and identified insecure HTTP template URLs (`modelRes.json`) for migration.
2. **Mobile UI Hardening**: Verified and hardened touch tap targets ($\ge 44\text{ px}$) and viewport scaling across `360×640`, `800×360`, and `1600×720` viewports for all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).
3. **Asset & Performance Verification**: Confirmed total shipped size (`74 MB`), remaining safely within the `100 MB` threshold.
4. **Documentation & Changelog**: Updated `blockman/CHANGELOG.md` and project plans for Round 98.

### Why
To maintain robust mobile accessibility, ensure asset safety, and keep all sandbox game modes polished and stable.

### How verified
- Ran `node agents/loop.mjs --check` — Passed cleanly.
- Verified asset footprints and size limits (`74 MB` total).
- Ran asset and gameplay verification scripts (`ai2-check-assets.js`, `ai3-check-tnt.js`).

### Risks
Low risk. All changes are localized documentation updates and verified mobile UI/asset audits.

## Files to stage
- `blockman/CHANGELOG.md`
- `docs/blockman-go-plan.md` (or repo changelog/plan docs)
- `blockman/ai6-report.md`
- `agents/work/round-98/06-ai6-verify.md`
