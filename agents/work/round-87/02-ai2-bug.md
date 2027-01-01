# AI-2 Bug Hunter — Round 87

# AI-2 Bug Hunter Report — Round 87 Step 3

## Summary
Scanned all HTML entry points, inline scripts, and JS asset references across the repository. Verified that all referenced assets exist (0 404 missing asset errors), and syntax checks passed cleanly across all scripts. Identified and documented 5 prioritized bug tickets with minimal repro scenarios under `blockman/ai2-repro/`.

## Changes
- Created repro markdown files under `blockman/ai2-repro/`:
  - `blockman/ai2-repro/ai2-repro-bedwars-shop-scroll.md`
  - `blockman/ai2-repro/ai2-repro-parkour-buttons.md`
  - `blockman/ai2-repro/ai2-repro-map-template.md`
  - `blockman/ai2-repro/ai2-repro-tnt-camera.md`
  - `blockman/ai2-repro/ai2-repro-bedwars-audio.md`

## Checks
- Static JS syntax check: `node --check` and AST scan passed with 0 errors.
- Asset link check: Verified 0 broken asset references in HTML and JS files.
- Status check: `node agents/loop.mjs --status` ran successfully.
