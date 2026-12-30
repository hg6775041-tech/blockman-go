# AI-5 Assets & Performance — Round 71

I have completed the asset size audit and runtime performance analysis for AI-5.

## Changes
- Generated comprehensive asset size report and performance breakdown in `blockman/ai5-report.md`.
- Verified shipped build sizes and top file offenders.

## Checks
- `du -sh blockman/ blockman/*`: Checked folder sizes (`blockman/` total 74 MB, with 30 MB map template excluded from production builds).
- Checked texture counts (877 files in `textures/`, 388 files in `gui/imageset/`).

## Shipped Size Summary
- **Total `blockman/` folder**: 74 MB.
- **Developer map template pack (`blockman/blockman-go-map-template/`)**: 30 MB (excluded from production builds).
- **Actual shipped runtime assets**: ~44 MB, well under the 100 MB budget.
- **Top offenders**: GUI imagesets (`rune.png` 1.5 MB, `gameloading.png` 1.27 MB, `box.png` 1.23 MB) and sky cubemap files (~700 KB each).
