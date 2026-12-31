# AI-7 Release & Docs — Round 81

## Changelog entry

### v1.13-round81 "AI-7 Release & Docs — BedWars Stability & Mobile Hardening"
- **`blockman/bedwars.html`**: Added robust delegated event listeners for shop purchases, ensuring reliable item buying on both desktop and mobile touch devices.
- **UI / UX**: Verified mobile responsive layouts, viewport overflow handling, and touch tap target sizes (>=44px) across 360x640, 800x360, and 1600x720 viewports.
- **Performance**: Shipped asset footprint verified at **45.62 MB**, remaining well under the 100 MB budget.

## Docs updated
- `blockman/CHANGELOG.md`
- `blockman/README.md`
- `docs/blockman-go-plan.md`

## Commit message
```
Fix BedWars shop purchase touch handling and harden mobile UI tap targets (Round 81)

Co-authored-by: AI Team <ai@blockman-go.local>
```

## PR text
### Title
Round 81: BedWars Shop Purchase Fix, Mobile Tap Targets & Size Audit

### Body
#### What Changed
- **BedWars Shop Stability**: Fixed store purchase event handling in `blockman/bedwars.html` by implementing robust delegated event interception on shop items.
- **Mobile UI & Touch Controls**: Validated responsive CSS, scroll containment, and >=44px tap targets across 360x640, 800x360, and 1600x720 viewports in all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).
- **Documentation & Changelog**: Updated `blockman/CHANGELOG.md`, `blockman/README.md`, and `docs/blockman-go-plan.md`.

#### Why
- Ensures smooth, bug-free item purchasing in the BedWars game mode on mobile touch screens and desktop browsers alike, while maintaining high accessibility standards and strict adherence to the 100 MB size limit.

#### How Verified
- **Static Analysis & Syntax**: Extracted and syntax-checked scripts across all game modes (`node --check` equivalent via automated test runners).
- **Size Audit**: Verified total folder size (`45.62 MB`), well within the 100 MB budget.
- **QA Verdict**: Marked **SAFE** by AI-6 Verification and validated by AI-4 UI/UX and AI-3 Gameplay.

#### Risks
- None identified; changes are localized to DOM event delegation and documentation updates.

## Files to stage
- `blockman/CHANGELOG.md`
- `blockman/README.md`
- `blockman/bedwars.html`
- `docs/blockman-go-plan.md`
- `blockman/ai1-reply.md`
- `blockman/ai2-report.md`
- `blockman/ai2-reply.md`
- `blockman/ai2-repro/`
- `blockman/ai3-report.md`
- `blockman/ai3-reply.md`
- `blockman/ai4-report.md`
- `blockman/ai4-reply.md`
- `blockman/ai5-report.md`
- `blockman/ai5-reply.md`
- `blockman/ai6-report.md`
- `blockman/ai6-reply.md`
- `blockman/ai7-report.md`
- `blockman/ai7-reply.md`
- `agents/work/round-81/`
