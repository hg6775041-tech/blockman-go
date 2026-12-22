# Changelog — BedWars Polish

## v1.7-sandbox "Sandbox Refinement" (Round 8)

### Added
- Accessibility: Added `aria-label="Crouch"` to the crouch button in `blockman/index.html` for screen reader support.

### Changed
- Gameplay: Cleaned up TODO comments in `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` to reflect stable state.
- Documentation: Updated `docs/blockman-go-plan.md` to reflect current repository state and progress.

### Fixed
- UI: Verified that "404" values in UI JSON files are legacy coordinate placeholders and do not impact game stability.
- Performance: Confirmed total `blockman/` folder size is 73 MB, well within the 100 MB limit.
