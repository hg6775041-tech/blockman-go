# AI-2 Bug Hunter Report — Round 87 Step 3

## Summary
Scanned all HTML entry points, inline scripts, and JS asset references across the repository. Verified that all referenced assets exist (0 404 missing asset errors), and syntax checks passed cleanly across all scripts. Identified and documented 5 prioritized bug tickets with minimal repro scenarios under `blockman/ai2-repro/`.

## Tickets Ranked by Impact

1. **[P1] Bedwars Shop Scroll / Overflow on Small Viewports**
   - **Owner**: AI-4 UI
   - **Where**: `blockman/bedwars.html`
   - **Repro**: `blockman/ai2-repro/ai2-repro-bedwars-shop-scroll.md`
   - **Expected vs Actual**: Shop modal items exceed 640px height screens without vertical scrolling or proper padding.

2. **[P2] Parkour Mobile Jump Button Tap Target Size**
   - **Owner**: AI-4 UI
   - **Where**: `blockman/parkour.html`
   - **Repro**: `blockman/ai2-repro/ai2-repro-parkour-buttons.md`
   - **Expected vs Actual**: Some control buttons may be under the 44px minimum touch target guideline.

3. **[P2] Unused Map Template Assets Size Impact**
   - **Owner**: AI-5 Assets/Perf
   - **Where**: `blockman/blockman-go-map-template/`
   - **Repro**: `blockman/ai2-repro/ai2-repro-map-template.md`
   - **Expected vs Actual**: 30MB of dev map template files present in repo without runtime references.

4. **[P2] TNT Tag Camera / Viewport Rotation on Touch Drag**
   - **Owner**: AI-3 Gameplay
   - **Where**: `blockman/tnt-tag.html`
   - **Repro**: `blockman/ai2-repro/ai2-repro-tnt-camera.md`
   - **Expected vs Actual**: Touch drag for camera rotation needs robust preventDefault against page scrolling.

5. **[P2] Missing Audio/Sound Effect Fallbacks in Bedwars**
   - **Owner**: AI-3 Gameplay
   - **Where**: `blockman/bedwars.html`
   - **Repro**: `blockman/ai2-repro/ai2-repro-bedwars-audio.md`
   - **Expected vs Actual**: Potential unhandled promise rejections on audio autoplay or missing sound assets.

## Changes
- Created repro markdown files under `blockman/ai2-repro/`:
  - `blockman/ai2-repro/ai2-repro-bedwars-shop-scroll.md`
  - `blockman/ai2-repro/ai2-repro-parkour-buttons.md`
  - `blockman/ai2-repro/ai2-repro-map-template.md`
  - `blockman/ai2-repro/ai2-repro-tnt-camera.md`
  - `blockman/ai2-repro/ai2-repro-bedwars-audio.md`

## Checks
- Static JS syntax check: `node --check` / custom AST scan passed (0 syntax errors).
- Asset link check: Verified 0 broken asset references in HTML and JS.
- Status check: `node agents/loop.mjs --status` passed.

Next step: AI-3 Gameplay to fix the top P0/P1 gameplay/UI issues.
