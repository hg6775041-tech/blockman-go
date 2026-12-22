# Credits — Isleward (Bed Wars-style)

## Current page: `blockman/bedwars.html` (Elves War map edition)

### Textures — BG Texture Pack v2.22
- Blocks: `blockman/textures-bg/` (72 PNG files) come from **BG Texture Pack v2.22** by **Dimensity (dimensitybg)**.
- Source: MCpedl page https://mcpedl.com/blockman-go (v2.22 [RELOADED], 90.12 MB, download via MediaFire).
- Licence: the MCpedl page states no open licence. This is fan-made third-party art, credited to its author. Get the author's permission before public distribution.
- Beds: the BG pack has no per-team bed block textures, so the 24 bed textures (`<team>_bed_*.png`) are copied unchanged from `blockman/textures/` (project owner's own assets, per root `CREDITS.md`).

### Map — Elves War 4v4 - 8v8
- Minecraft Java 1.12 world supplied by the project owner (`Elves_War.zip`, https://www.mediafire.com/file/qhxl4umte94dwer/Elves_War.zip/file).
- Converted to `blockman/bedwars/world.json` by `tools/bedwars/` (own NBT + Anvil reader). Re-checked against the new zip: blocks, beds, keys and shops are identical.
- Signs in the map say "Shop", "Bett", "Gold" (original map text). The game draws all HUD text itself.

### Fonts
- `blockman/fonts/pk-display-600.woff2` (Space Grotesk, SIL OFL 1.1)
- `blockman/fonts/pk-body-400.woff2`, `pk-body-700.woff2` (Atkinson Hyperlegible, SIL OFL 1.1)

### D-pad art
- `blockman/parkour/bg/*` — project owner's own work (reused).

### Code
- `blockman/three.min.js` — three.js (MIT), already part of the project.

## Whitebox page: `blockman/bedwars-whitebox.html` (Phase 1)

- Uses NO textures. Arena is procedural colored blocks with vertex-color lighting.
- Shared engine `blockman/bedwars/core.js` (written for this project), headless sim in `tools/bedwars/sim.js`.
- Sounds: none. WebAudio synth helpers in `blockman/parkour/feel.js` (own work) are used for tap/jump/land sounds.

## Not mine (third-party)
- Space Grotesk font (SIL OFL 1.1) — bundled.
- Atkinson Hyperlegible font (SIL OFL 1.1) — bundled.
- three.js (MIT) — bundled library.
- BG Texture Pack v2.22 (Dimensity, no open licence) — fan-made pack, used at the project owner's request.
- Nebula Sky pack (Sodvic, All Rights Reserved) — only in parkour, not bedwars.

Everything else is original code/art generated for this project.
