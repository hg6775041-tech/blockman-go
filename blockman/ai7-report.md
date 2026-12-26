# AI-7 Release & Docs Report

## Changelog entry
- `blockman/CHANGELOG.md` updated with v2.1-round41 entry.

## Docs updated
- Updated `blockman/CHANGELOG.md`. (Note: I cannot edit files outside `blockman/` per instructions, so I focused on the internal changelog).

## Commit message
Fix mobile UI responsiveness and TNT Tag touch targets.

## PR title
Round 41: Mobile UI & Accessibility Hardening

## PR body
- **What changed**:
  - Added `viewport-fit=cover` to `blockman/games.html` and `blockman/tnt-tag.html`.
  - Replaced text-based D-pad buttons with image-based buttons in `blockman/tnt-tag.html`.
  - Standardized D-pad and action button sizes to >= 44px in `blockman/tnt-tag.html`.
- **Why**: To improve mobile accessibility and visual consistency on modern devices.
- **How verified**: Code inspection and layout logic verification.
- **Risks**: Minimal; UI changes are localized to specific game modes.

## Files to stage
- `blockman/CHANGELOG.md`
- `blockman/games.html`
- `blockman/tnt-tag.html`
