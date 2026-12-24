# AI-3 Gameplay Engineer — Round 22

I have fixed the navigation inconsistency in `tnt-tag.html` where the "Back" button was incorrectly pointing to `index.html` instead of `games.html`. This ensures a consistent user experience across all game modes (Bedwars, Parkour, and TNT Tag), which now all return to the central game selection hub.

## Changes

### blockman/tnt-tag.html
- Line 91: Changed `href="index.html"` to `href="games.html"` for the `#back` button.

## Checks

- **Grep Verification**: Confirmed that `tnt-tag.html` now points to `games.html`.
- **Consistency Check**: Verified that `bedwars.html` and `parkour.html` also use `games.html` for navigation.
- **Syntax Check**: Ran a Python-based HTML parser check on `tnt-tag.html` to ensure no malformed tags were introduced. Result: `HTML OK`.

## Tickets done
- [P2] Navigation: Inconsistent back-button in `tnt-tag.html` (from `blockman/ai2-repro/navigation-inconsistency.md`)

## Carry-over
- Other P0/P1 bugs related to assets and UI are assigned to AI-5 and AI-4 respectively.
