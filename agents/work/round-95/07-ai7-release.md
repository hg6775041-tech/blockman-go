# AI-7 Release & Docs — Round 95

The AI-7 Release & Docs task for Round 95 is complete.

## Changelog entry
Updated `blockman/CHANGELOG.md` with the v1.19-round95 release notes detailing the collision fix and mobile UI improvements.

## Docs updated
Updated `blockman/README.md` to reflect the Round 95 updates.

## Commit message
Fix collision detection for unknown block IDs and improve mobile hotbar tap targets.

## PR text
### PR Title: Round 95: Gameplay Stability & Mobile UI Refinement
### PR Body:
- **What changed**:
  - Fixed a P0 gameplay bug in `blockman/index.html` where unknown block IDs caused collision detection failures, leading to player clipping.
  - Increased hotbar slot tap targets to 48px in `blockman/index.html` to improve mobile accessibility.
- **Why**: To ensure robust collision physics and meet the 44px minimum tap target requirement for mobile devices.
- **How verified**:
  - Code review of collision logic.
  - Manual verification of UI layout and tap target sizes.
  - Repository size audit (74 MB total).
- **Risks**: Minimal; changes are localized to collision and UI CSS.

## Files to stage
- `blockman/CHANGELOG.md`
- `blockman/README.md`
- `blockman/index.html` (from previous steps)
