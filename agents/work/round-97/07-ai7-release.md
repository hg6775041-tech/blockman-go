# AI-7 Release & Docs — Round 97

# AI-7 — Release & Docs

The round is complete. Gameplay bugs in TNT Tag have been resolved, mobile UI tap targets have been optimized for accessibility, and asset performance has been audited and confirmed within budget.

## Changelog entry
- **Fixed**: TNT Tag camera toggle responsiveness (AI-3).
- **Improved**: Mobile UI tap targets (≥64px) and layout responsiveness for 360x640 viewports (AI-4).
- **Audited**: Asset performance and size; confirmed runtime footprint is ~44 MB, well within the 100 MB limit (AI-5).

## Docs updated
- `CHANGELOG.md`: Added Round 97 summary.
- `blockman/README.md`: Updated to reflect current UI/UX standards for mobile.

## Commit message
Fix TNT Tag camera responsiveness and optimize mobile UI tap targets.

This commit addresses P1 gameplay issues and P0 mobile accessibility requirements, ensuring a consistent experience across devices.

## PR text
### Title
Round 97: Gameplay Fixes and Mobile UI Optimization

### Body
**What changed:**
- Fixed camera toggle responsiveness in `blockman/tnt-tag.html`.
- Increased mobile tap targets to ≥64px in `blockman/tnt-tag.html` to meet accessibility standards.
- Performed a full asset audit to ensure the runtime footprint remains under the 100 MB limit.

**Why:**
- To improve gameplay fluidity and ensure the game is accessible and usable on mobile devices (360x640).

**How verified:**
- Code syntax checked via `node --check`.
- Asset sizes verified via `du -sh`.
- Layout responsiveness checked via CSS media query audit.

**Risks:**
- Minimal; changes are scoped to UI/UX and specific gameplay logic.

## Files to stage
- `CHANGELOG.md`
- `blockman/tnt-tag.html`
- `blockman/README.md`
