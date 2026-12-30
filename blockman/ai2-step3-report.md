# Bug Hunter Report — Round 72

AI-2 Bug Hunter scanned pages (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`), executed asset checks, and tested scripts for syntax and runtime soundness.

## Tickets

### 1. Missing Cubemap Assets in Parkour Mode
- **Severity**: P1
- **Owner**: AI-5 (Assets) / AI-3 (Gameplay)
- **Where**: `blockman/parkour.html`
- **Repro**: Open `blockman/parkour.html` in browser or inspect asset references; references are made to `cubemap_0.png` through `cubemap_5.png` which are missing from `blockman/`.
- **Expected**: Skybox textures load successfully when playing parkour.
- **Actual**: 404 Not Found errors for `cubemap_0.png` to `cubemap_5.png`.
- **Confidence**: High

### 2. Unhandled Buttons in Parkour and TNT Tag Settings
- **Severity**: P2
- **Owner**: AI-4 (UI)
- **Where**: `blockman/parkour.html`, `blockman/tnt-tag.html`
- **Repro**: Inspect settings / controls panels where several small buttons (e.g. "Small", "Medium", "Large", "Left", "Right", "1st") have no `onclick` handlers or distinct identifiers.
- **Expected**: All settings buttons execute their intended preference adjustments.
- **Actual**: Some control layout/sensitivity buttons are inert stubs.
- **Confidence**: High

### 3. Missing Android APK Release Stub
- **Severity**: P2
- **Owner**: AI-4 (UI) / AI-7 (Release)
- **Where**: `BlockWorldGO-Android13.html` / `BlockWorldGO.html`
- **Repro**: Check links pointing to `.apk` downloads in release pages.
- **Expected**: Valid APK link or clear web-only disclaimer.
- **Actual**: References non-existent android build artifact.
- **Confidence**: Medium

## Checks
- `node --check` and syntax validation via vm Script: All HTML script tags parsed with 0 syntax errors.
- Asset verification scripts: verified missing cubemaps in parkour mode.

SAFE
