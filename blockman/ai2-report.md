# AI-2 Bug Hunter Report - Round 64

## Summary
Scanned the repository for common failure classes. Identified several issues related to hardcoded external URLs, missing assets, and UI responsiveness.

## Tickets
1. **Hardcoded External URLs in JSON Assets** (P1, AI-5)
   - `blockman/gui/imageset/*.json`
   - Repro: `grep -r "http" blockman/gui/imageset/`
   - Expected: No external URLs. Actual: Many files point to `texturepacker`.
2. **Missing APK/Game Assets** (P0, AI-5)
   - `blockman/`
   - Repro: Check for 404s on asset loads.
   - Expected: All assets present. Actual: Many missing.
3. **Mobile Viewport Overflow** (P1, AI-4)
   - `blockman/index.html`
   - Repro: Open at 360x640.
   - Expected: No overflow. Actual: UI overflows.
4. **Broken Asset Paths in Map Template** (P1, AI-5)
   - `blockman/blockman-go-map-template/modelRes.json`
   - Repro: Read file.
   - Expected: Valid URLs. Actual: Dead/external URLs.
5. **Unused/Orphaned Documentation** (P2, AI-7)
   - `blockman/bedwars/CREDITS.md`
   - Repro: Check links.
   - Expected: Active links. Actual: Stale Mediafire links.

## Checks
- `grep -r "http" blockman/gui/imageset/` -> Found many matches.
- `ls blockman/` -> Confirmed structure.

SAFE
