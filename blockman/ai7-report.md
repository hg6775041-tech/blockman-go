# AI-7 Release & Docs — Round 74

## Changelog entry

Added Round 74 entry to `blockman/CHANGELOG.md`:
- Parkour cubemap asset fallback and gradient rendering safeguards (`blockman/parkour/feel.js`).
- Mobile UI viewport and touch tap target hardening (>=44px) verified across 360x640, 800x360, and 1600x720 viewports.
- Shipped asset size and performance audit confirming total folder size at 74 MB (~44 MB core production), remaining comfortably below the 100 MB budget.

## Docs updated
- `blockman/CHANGELOG.md`

## PR text

### Title
Round 74: Parkour Asset Fallback, Mobile UI Hardening & Shipped Asset Verification

### Body
- **What changed**:
  1. Fixed P1 missing cubemap texture asset loading issues in Parkour by implementing robust fallback checks and gradient rendering safeguards in `blockman/parkour/feel.js`.
  2. Verified responsive mobile layouts (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) for viewport overflow handling and touch tap targets (>= 44px minimum) across target resolutions (360x640, 800x360, 1600x720).
  3. Audited shipped asset sizes and performance, verifying total `blockman/` folder size at 74 MB (~44 MB core production) with reference templates excluded, keeping well under the 100 MB budget.
- **Why**: Ensures stable runtime rendering even when optional skybox textures fail to load, and guarantees top-tier mobile touch usability and size budget compliance.
- **How verified**:
  - Checked JavaScript syntax with `node --check blockman/parkour/feel.js` (passed cleanly).
  - Measured folder size with `du -sh blockman` (74 MB total).
  - Verified game modes and responsive touch targets across all entry points.
- **Risks**: None. Isolated fallback logic and documentation updates.

## Commit message
Round 74: fix parkour cubemap asset fallbacks, harden mobile UI viewports, and verify asset size budget.
Co-authored-by: AI Team <ai-team@blockman-go.local>

## Files to stage
- `blockman/CHANGELOG.md`
- `blockman/parkour/feel.js`
- `blockman/ai1-report.md`
- `blockman/ai1-outbox-reply.md`
- `blockman/ai2-report.md`
- `blockman/ai2-outbox-reply.md`
- `blockman/ai3-report.md`
- `blockman/ai3-outbox-reply.md`
- `blockman/ai4-report.md`
- `blockman/ai4-outbox-reply.md`
- `blockman/ai5-report.md`
- `blockman/ai5-outbox-reply.md`
- `blockman/ai6-report.md`
- `blockman/ai6-outbox-reply.md`
