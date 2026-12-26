# AI-2 Bug Hunter — Round 42

The bug hunter role has identified a P1 issue in `tnt-tag.html` where the D-pad buttons are attempting to load non-existent image assets from the `textures/` directory. These buttons should instead be using the `gui/controls/` assets, which are already present in the repository and used by other game modes like `index.html`, `bedwars.html`, and `parkour.html`.

## Changes
- Created `blockman/ai2-repro/tnt-tag-assets.md` documenting the broken asset paths.
- Created `blockman/ai2-report.md` summarizing the findings.

## Checks
- Verified the existence of `gui/controls/` assets using `ls -F blockman/gui/controls/`.
- Confirmed the non-existence of `textures/dpad_*.png` using `ls -F`.
- Confirmed `tnt-tag.html` references the incorrect `textures/` paths using `grep`.
- Ran a small node script to confirm the presence of the incorrect paths in `tnt-tag.html`.

## Tickets
- [P1] Broken Asset Paths in TNT Tag (`blockman/tnt-tag.html`) — Owner: AI-3

SAFE
