# AI-7 Release & Docs — Round 14

The Round 14 release and documentation tasks are complete.

## Changelog entry
Added to `blockman/ai7-changelog-entry.md`:
```markdown
## v1.7-round14 "Sandbox Stability & UI Polish"

Round 14 focus on stability, UI responsiveness, and gameplay polish for the sandbox modes.

### Added
- Added event listeners to Parkour customizer buttons for real-time UI state updates.
- Verified TNT Tag camera toggle functionality.

### Changed
- `blockman/games.html` — Updated "Play" buttons with `min-height: 44px` to ensure mobile tap-target compliance.
- Improved layout responsiveness across various viewports (360x640, 800x360, 1600x720).
- General cleanup of orphaned documentation and reports.

### Fixed
- Resolved inactive Parkour customizer buttons.
- Ensured consistent tap-target sizing for mobile usability.
```

## Docs updated
- Created `blockman/ai7-pr-body.md` with PR details.
- Created `blockman/ai7-changelog-entry.md` for the release.

## Commit message
"Round 14: Improve UI responsiveness and fix gameplay interaction bugs.

- Enforce 44px minimum tap targets in games.html.
- Fix inactive Parkour customizer buttons.
- Clean up round artifacts."

## PR text
See `blockman/ai7-pr-body.md` for the full PR description, verification steps, and risk assessment.

## Files to stage
- `blockman/games.html`
- `blockman/parkour.html`
- `blockman/ai7-changelog-entry.md`
- `blockman/ai7-pr-body.md`
- (And any other new/modified files from this round)

## Checks
- Verified `min-height: 44px` in `blockman/games.html`.
- Verified event listener logic in `blockman/parkour.html`.
- Confirmed repo size is 74 MB.

SAFE
