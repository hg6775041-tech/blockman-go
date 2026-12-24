## v1.7-round21 "Sandbox Stability & UI Hardening"

Round 21 focused on stabilizing the core sandbox experience, improving mobile responsiveness, and ensuring asset reliability.

### Added
- Resilient fetch handlers in `blockman/index.html` to prevent unhandled promise rejections when loading multiplayer room and player/block data.

### Changed
- `blockman/index.html` — Enforced minimum 44px tap targets for inventory grid, hotbar slots, and D-pad buttons to improve mobile accessibility.
- `blockman/index.html` — Fixed layout overflows on small viewports (360x640) to ensure consistent UI rendering.

### Fixed
- Resolved P0 gameplay bug where missing JSON files caused fetch failures in the main sandbox.
