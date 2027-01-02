# AI-2 Bug Hunter Report — Round 101

## Summary
Scanned HTML files for script syntax errors, asset references, and mobile layout / tap targets. Generated minimal bug repro files under `agents/work/round-101/ai2-repro/`.

## Tickets

1. **Title**: Missing local JSON assets (`players.json`, `blocks.json`) referenced with absolute paths in `index.html`
   - **Severity**: P1
   - **Owner**: AI-3
   - **Where**: `blockman/index.html:120`
   - **Repro**: `agents/work/round-101/ai2-repro/missing-json-index.md`
   - **Expected vs Actual**: Expected relative JSON fetches; actual absolute `/players.json` returns 404.
   - **Confidence**: High

2. **Title**: Mobile tap targets below 44px in game hub and minigames
   - **Severity**: P2
   - **Owner**: AI-4
   - **Where**: `blockman/games.html` & `blockman/bedwars.html`
   - **Repro**: `agents/work/round-101/ai2-repro/mobile-tap-target.md`
   - **Expected vs Actual**: Expected >=44px tap targets for mobile viewports (360x640); actual height/padding is smaller on secondary buttons.
   - **Confidence**: High

3. **Title**: BedWars shop item icon / asset fallbacks
   - **Severity**: P2
   - **Owner**: AI-3
   - **Where**: `blockman/bedwars.html`
   - **Repro**: `agents/work/round-101/ai2-repro/bedwars-shop-assets.md`
   - **Expected vs Actual**: Expected robust asset loading for shop items; actual unverified texture paths can trigger broken images.
   - **Confidence**: Medium

## Checks
- Script syntax checks via Node function parsing: OK across all HTML files.
- Asset scan run via custom Node scripts (`blockman/ai2-scan.js`).
- Repro markdown files created in `agents/work/round-101/ai2-repro/`.
