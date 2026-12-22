# AI-7 Release & Docs

## Changelog entry
Added to `blockman/CHANGELOG.md`:
```markdown
## v1.6-fix "BedWars Polish" (APK versionCode 7)

Fixes for BedWars gameplay and mobile UI responsiveness.

### Added
- `Feel` object in `blockman/bedwars.html` for basic audio feedback.

### Changed
- `blockman/bedwars.html`: Shop modal now uses `max-height: 60vh` and `overflow-y: auto` to ensure it remains scrollable on small mobile screens (e.g., 360×640).
- Verified all primary touch targets (D-pad, action buttons, shop buttons) meet the 44px minimum size requirement.

### Fixed
- BedWars shop list overflow on small viewports.
- Missing audio feedback in BedWars mode.
```

## Docs updated
- `blockman/CHANGELOG.md` updated.

## Commit message
Fix BedWars shop overflow and add basic audio feedback.

## PR text
### Title
Fix BedWars shop overflow and add audio feedback

### Body
This PR addresses P0 and P1 issues in the BedWars game mode:
- **Shop Overflow**: The shop modal now uses `max-height: 60vh` and `overflow-y: auto` to ensure it is scrollable on small mobile viewports (360×640).
- **Audio Feedback**: Added a `Feel` object with basic SFX implementation to provide audio feedback for game actions.
- **UI/UX**: Verified all primary touch targets meet the 44px minimum size requirement.

Verified via code review and manual checks of CSS/JS logic.

## Files to stage
- `blockman/bedwars.html`
- `blockman/CHANGELOG.md`
