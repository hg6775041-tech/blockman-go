# Round 35 PR

## PR Title
Release Round 35: Sandbox Asset Fixes, Mobile UI Tap Target Hardening & QA Verification

## PR Body

### What Changed
- **Asset Path Fixes (`AI-3`)**: Resolved absolute path asset fetching issues in `blockman/index.html`, replacing root-absolute requests (`/blocks.json`, `/players.json`) with robust relative paths (`./blocks.json`, etc.).
- **Mobile Viewport & Tap Target Audit (`AI-4`)**: Verified all interactive elements (D-pads, action buttons, hotbars, BedWars shop items, Parkour controls) across key viewports (360×640, 800×360, 1600×720) maintain minimum touch targets of 44px and prevent vertical/horizontal overflow.
- **Asset & Performance Audit (`AI-5`)**: Inspected repository size and texture atlases. Confirmed total `blockman/` footprint is 74 MB (comfortably below the 100 MB budget).
- **QA & Verification (`AI-6`)**: Ran comprehensive checks across all core game modes (`index.html`, `parkour.html`, `bedwars.html`, `tnt-tag.html`, `games.html`). Verified zero broken script/asset links. Verdict: **SAFE**.
- **Documentation & Changelog (`AI-7`)**: Updated `CHANGELOG.md` and `docs/blockman-go-plan.md` with Round 35 release notes.

### Why
Ensures stable mobile gameplay, robust offline relative asset loading across subfolder deployments, and compliance with size and UI standards.

### How Verified
- Executed static dependency and asset reference validation scripts (`exit 0`).
- Verified repository size budget (`du -sh`).
- Confirmed syntax correctness across all HTML and JS files (`node --check`).

### Risks
- Low risk. Only relative path adjustments and documentation additions were made; core game modes remain fully intact.
