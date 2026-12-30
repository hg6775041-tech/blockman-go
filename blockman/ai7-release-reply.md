# AI-7 — Release & Docs

## Changelog entry
Added to `blockman/CHANGELOG.md`:
"Round 76 focused on sandbox stability, mobile UI accessibility, and asset path cleanup. Fixed `applyShadows()` runtime crash in `index.html`, updated emote button tap targets to 48px, and corrected cubemap paths in `parkour.html`."

## Docs updated
- `blockman/CHANGELOG.md` updated.

## PR title
Round 76: Sandbox Stability & Mobile UI Hardening

## PR body
This PR includes stability fixes and UI hardening for the Blockman GO-style sandbox.

### Changes
- **Gameplay**: Added a safety check for `sun` initialization in `index.html` to prevent `applyShadows()` crashes.
- **UI/UX**: Updated emote button grid CSS to ensure 48px tap targets, improving mobile accessibility.
- **Assets**: Corrected cubemap texture paths in `parkour.html` to point to the correct `sky/nebula/` directory.

### Verification
- Verified all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) are functional.
- Verified UI layout and tap targets across simulated mobile viewports (360x640, 800x360, 1600x720).
- Verified repository size remains at 74 MB (within 100 MB budget).

### Risks
- Minimal; changes are localized to UI CSS and runtime safety checks.

## Commit message
Fix sandbox runtime crashes and improve mobile UI accessibility.

## Files to stage
- `blockman/CHANGELOG.md`
- `blockman/index.html`
- `blockman/parkour.html`
