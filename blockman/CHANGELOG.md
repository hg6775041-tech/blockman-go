# Changelog — BedWars Polish

## v1.8-round13 "Blockman GO Sandbox Shop & Layout Verification" (preview build)

Round 13 bug hunting, shop purchase validation, responsive touch target audits (360x640, 800x360, 1600x720), asset size governance, and end-to-end sandbox verification.

### Added
- Reproducers and verification audits for Bedwars shop responsiveness and mobile tap targets under `blockman/agents/work/round-13/ai2-repro/`.
- Automated inline script syntax checks and UI tap target verification across all game entry points.

### Changed
- Responsive UI checks across all game modes (`games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `index.html`), maintaining touch targets >= 44 px and preventing narrow-viewport overflow.
- Bedwars shop touch/click handlers and WebAudio fallbacks verified for continuous gameplay reliability.

### Verified
- Zero syntax errors across all inline scripts in `blockman/*.html`.
- Shipped runtime assets audited at ~43-45 MB, well below the 100 MB budget ceiling.

## v1.7-sandbox "Sandbox Refinement" (Round 8)

### Added
- Accessibility: Added `aria-label="Crouch"` to the crouch button in `blockman/index.html` for screen reader support.

### Changed
- Gameplay: Cleaned up TODO comments in `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` to reflect stable state.
- Documentation: Updated `docs/blockman-go-plan.md` to reflect current repository state and progress.

### Fixed
- UI: Verified that "404" values in UI JSON files are legacy coordinate placeholders and do not impact game stability.
- Performance: Confirmed total `blockman/` folder size is 73 MB, well within the 100 MB limit.
