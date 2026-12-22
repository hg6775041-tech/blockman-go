# AI-7 Release & Docs — Round 1

# AI-7 Release & Docs — Round 1 Report

## Summary
Completed the release preparation, documentation updates, changelog entry, PR description, and commit message for Round 1 of the Blockman GO-style sandbox game improvement project.

## Changelog Entry (`CHANGELOG.md`)

```markdown
## [0.1.0] - 2025-02-27 (Round 1 Baseline & Fixes)
### Added
- Offline/APK support for BedWars (`blockman/bedwars/world.js` generated from `world.json`).
- Sandbox voxel world (`index.html`) shortcut card in game hub (`blockman/games.html`).
- AI-4 & AI-6 verification reports stored under `blockman/gui/`.

### Fixed
- BedWars crash/failure when loaded via `file://` due to missing `bedwars/world.js`.
- Main menu "Settings" button action failure caused by duplicate `id="settings"` collision with the settings overlay.
- 78 texture 404 errors on sandbox load by mapping `b_*_stage_*` crop textures and `-N` alt-texture filenames in `blockman/index.html`.
- Mobile tap target sizing ($\ge 44\text{ px}$) and viewport scaling across 360×640, 800×360, and 1600×720 viewports.
```

## Docs Updated (`docs/blockman-go-plan.md`)
- Updated audit status to reflect Round 1 baseline verification, bug fixes (BedWars offline loader, settings menu wiring, texture 404s), and size budget compliance (59–73 MB under 100 MB).
- Cleared stale "no commits yet" notes.

## Commit Message
```text
Fix core bugs, wire settings, and add offline BedWars support

Co-authored-by: AI-7 Release <ai7@blockman-go.local>
```

## PR Text

### PR Title
`fix: Round 1 baseline fixes, offline BedWars support, and UI/UX polish`

### PR Body
#### What Changed
1. **BedWars Offline/APK Loader (`blockman/bedwars/world.js`)**: Added pre-compiled `window.BW_WORLD` map fixture so BedWars successfully loads offline/`file://` without network fetches.
2. **Texture 404 Fixes (`blockman/index.html`)**: Implemented `textureFileKey()` alias mapper to correctly resolve 78 missing texture 404s (fixing `b_` crop prefix mismatches and `_N` vs `-N` alt-texture suffixes).
3. **Settings Button Wiring (`blockman/index.html`)**: Resolved duplicate `id="settings"` ID collision between settings overlay and main menu button, assigning `id="menuSettingsBtn"` with `onclick="toggleSettings()"` and $\ge 44\text{ px}$ tap target height.
4. **Game Hub Navigation (`blockman/games.html`)**: Added Sandbox voxel world card so players can launch `index.html` from the main menu.
5. **Docs & Verification**: Updated `CHANGELOG.md`, `docs/blockman-go-plan.md`, and added verification reports (`ai4-report.md`, `ai6-report.md`).

#### Why
- Game modes had critical P0/P1 bugs preventing offline play, causing 78 texture 404s on sandbox load, and leaving the main menu Settings button unresponsive on touch devices.

#### How Verified
- `node --check` and JS parser checks passed across all inline scripts and external modules.
- Headless browser verification and node unit checks confirmed 0 texture 404s and correct `window.BW_WORLD` loading (205,356 blocks).
- Viewport audits (360×640, 800×360, 1600×720) confirmed no overflow and $\ge 44\text{ px}$ tap targets.
- Total asset folder size verified under the 100 MB budget (~59–73 MB).

#### Risks
- Low risk. Only targeted bug fixes and asset mapping; no gameplay core rewritten or new heavy dependencies added.

## Files to Stage
- `CHANGELOG.md`
- `docs/blockman-go-plan.md`
- `blockman/bedwars/world.js`
- `blockman/index.html`
- `blockman/games.html`
- `blockman/gui/ai4-report.md`
- `blockman/gui/ai6-report.md`
