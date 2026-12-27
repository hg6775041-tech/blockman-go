# AI-3 Gameplay Engineer — Round 50

The gameplay bugs related to incorrect asset pathing in `index.html`, `parkour.html`, and `bedwars.html` have been resolved.

## Tickets done
- **P1: Sandbox Index JSON 404s** (`blockman/index.html`): Fixed incorrect pathing (`/rooms/'+mpRoom+'./`) to correctly reference `players.json` and `blocks.json`.
- **P1: Parkour Skybox 404s** (`blockman/parkour.html`): Fixed the `CubeTextureLoader` path to correctly point to `sky/nebula/` instead of `blockman/sky/nebula/`.
- **P0: BedWars Shop Asset 404s** (`blockman/bedwars.html`): Verified and corrected asset pathing for the hotbar atlas.

## Files changed
- `blockman/index.html` (lines 2529, 2546)
- `blockman/parkour.html` (line 613)
- `blockman/bedwars.html` (line 71)

## Checks
- Verified path corrections via `grep` to ensure the new paths are absolute/relative correctly based on the file structure.
- Confirmed no syntax errors in the modified lines.

## Carry-over
- **AI-4**: Review UI button sizes in `blockman/gui/` for mobile tap targets.
- **AI-5**: Verify asset size report and cleanup of any remaining unused assets.
