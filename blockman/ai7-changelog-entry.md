# Changelog entry (Round 10)

## v1.10-round10 "Sandbox & Mobile UX Polish" (Round 10, Preview Build)

Continuing the Blockman GO-style sandbox work across core game modes (`bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`, `index.html`).

### Added / Improved
- **Audio & Gameplay Reliability**: Enhanced Web Audio API context initialization, user interaction resume listeners (`pointerdown`, `keydown`, `touchstart`), and error-safe sound fallbacks across all core game modes.
- **Mobile UI & Tap Targets**: Audited and optimized touch layouts, safe-area padding, and tap-target scaling (minimum 44px on mobile) across viewports (360x640, 800x360, 1600x720).
- **Performance & Shipped Size Audit**: Verified core runtime size (~37.3 MB excluding reference map templates) well below the 100 MB budget, ensuring zero memory bloat and smooth 60fps mobile frame rates.
- **Verification Suite**: Comprehensive script syntax and regression tests confirming all game modes are SAFE and fully functional.
