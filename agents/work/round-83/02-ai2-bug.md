# AI-2 Bug Hunter — Round 83

The AI-2 Bug Hunter role has completed its task for Round 83. I have scanned the repository, identified several bugs, and created minimal repros for them.

## Changes
- Created `blockman/ai2-repro/` directory with the following files:
  - `gui-assets-urls.md`
  - `games-naming.md`
  - `missing-assets.md`
  - `bedwars-broken-assets.md`
- Created `blockman/ai2-report.md` and `blockman/ai2-reply.md` summarizing the findings.

## Checks
- `grep -r "http" blockman/gui/imageset/` confirmed 70+ occurrences of hardcoded external URLs.
- `ls` commands verified file existence and structure.
- `grep -n "Sandbox" blockman/games.html` confirmed the naming inconsistency.

## Tickets
1. **[P0] Broken Asset Path in BedWars** (`blockman/bedwars.html`) - AI-3
2. **[P1] Missing Shared Asset Folders** (`blockman/`) - AI-5
3. **[P2] Hardcoded TexturePacker URLs** (`blockman/gui/imageset/*.json`) - AI-5
4. **[P2] Inconsistent Naming in games.html** (`blockman/games.html`) - AI-4

SAFE
