# Credits and licences — Parkour, BlockWorld GO (UI redesign v1.2-ui "Stillwater Dusk")

## Block textures (project owner's own work)

No block texture was regenerated, replaced or restyled. The game loads these files unchanged and only adds vertex tint, fog, sky light and water light around them.

| File | Used for | Bytes |
|---|---|---|
| `blockman/textures/concrete_lime.png` | Easy tier blocks (`minecraft:lime_concrete`) | 2219 |
| `blockman/textures/concrete_yellow.png` | Medium tier blocks (`minecraft:yellow_concrete`) | 2363 |
| `blockman/textures/concrete_orange.png` | Hard tier blocks (`minecraft:orange_concrete`) | 2150 |
| `blockman/textures/concrete_red.png` | Insane tier blocks (`minecraft:red_concrete`) | 2161 |
| `blockman/textures/pkr_start_pad_top.png` | Start pad (`pkr:start_pad`) | 251 |
| `blockman/textures/pkr_finish_pad_top.png` | Finish pad (`pkr:finish_pad`) | 370 |

Fallback if an unknown block appears: `blockman/textures/concrete_white.png` (pink tint, not used by this map).

`blockman/parkour/texmap.js` declares 190 block-name mappings for other Bedrock maps. On `Parkour100Levels-1.0.0.mcworld` only the six files above are requested.

### On-screen control images (also project owner's own work, unchanged)

`blockman/parkour/bg/up.png`, `up_pressed.png`, `down.png`, `down_pressed.png`, `left.png`, `left_pressed.png`, `right.png`, `right_pressed.png`, `jump.png`, `jump_pressed.png`.
They are drawn exactly as before. The redesign only adds a dark backing plate and a 2 px outline behind them.

## Nebula Sky texture pack (third-party, supplied by the project owner)

| File | Use |
|---|---|
| `blockman/sky/nebula/cubemap_0.png` ... `cubemap_5.png` | Transparent overworld cubemap sky overlay (512 px subpack) |
| `blockman/sky/nebula/sun.png` | Sun sprite, additive blend |
| `blockman/sky/nebula/clouds.png` | Pack cloud texture (1 x 1, fully transparent; game clouds are off while the pack is on) |

Pack: **Nebula Sky - Custom Sky (Transparent Version)** by **Sodvic**.
Source: https://www.curseforge.com/minecraft-bedrock/texture-packs/nebula-sky (file 26.60, Dec 6 2026).
Licence: **All Rights Reserved** (CurseForge project 1313494). These files are third-party work, bundled at the project owner's request. Public distribution needs permission from the author. See `blockman/sky/nebula/NOTICE.txt`.
This pack changes only the sky and sun. It has no block textures, so the block files above are unchanged.

## Fonts (bundled locally, SIL Open Font License 1.1)

| File | Font | Weights used | Copyright |
|---|---|---|---|
| `blockman/fonts/pk-display-600.woff2` | Space Grotesk | 600 (display, numbers, titles) | © 2020 The Space Grotesk Project Authors |
| `blockman/fonts/pk-body-400.woff2` | Atkinson Hyperlegible | 400 (body) | © 2020 Braille Institute of America, Inc. |
| `blockman/fonts/pk-body-700.woff2` | Atkinson Hyperlegible | 700 (labels, buttons) | © 2020 Braille Institute of America, Inc. |

Licence texts: `licenses/SpaceGrotesk-OFL.txt` and `licenses/AtkinsonHyperlegible-OFL.txt`. No CDN or network request is made for fonts.

## Original work made for this redesign

- **Icons** — every icon in `blockman/parkour/tokens.js` (30 icons, 24 px grid, 2 px stroke, round joins and caps) was drawn for this project. No icon font, no icon library, no emoji.
- **Art drawn in code** — default sky gradient, sun disc, clouds (sky shader), water with waves, shallow band, foam line, sky reflection and contact shadow (water shader), checkpoint ring and post, finish beacon (beam, diamond, rings), landing dust, water splash, falling dip, the 20-particle clear burst. No image files for these. The optional Nebula Sky pack replaces the sky layer with its own images (see above).
- **Sound** — jump, land, splash, checkpoint, level clear and button tap, plus the slow ambient pad. All generated with the WebAudio API in `blockman/parkour/feel.js`. No audio files.
- **Motion and haptics** — `blockman/parkour/feel.js` (150–220 ms, ease-out in, ease-in out, reduced-motion switch) and `navigator.vibrate` presets.
- **Interface, layout and design tokens** — `blockman/parkour.html` and `blockman/parkour/tokens.js`.

## Other bundled code

- `blockman/three.min.js` — three.js (MIT), already part of the project before this redesign. Unchanged.
- `blockman/parkour/world.json` — converted blocks and level markers from the map `Parkour100Levels-1.0.0.mcworld`. Unchanged by this redesign.

## Statement

Apart from the third-party Nebula Sky pack listed above, nothing here is taken from, copied from or made to imitate Minecraft, Blockman GO or any other game: no block textures, block names, UI layouts, icons, sounds or characters. The Blockman GO texture pack files in `blockman/textures` are the project owner's own assets, as stated by the owner, and were not modified. The Nebula Sky pack was supplied by the project owner; it is credited to Sodvic and keeps its own All Rights Reserved licence.

## BedWars (v1.5-bedwars)

- **Map** — `Elves War4v4 - 8v8` Minecraft Java 1.12 world, supplied by the project owner (`Elves War.zip`). Converted to `blockman/bedwars/world.json` by `tools/bedwars/` (own NBT + Anvil reader). Bed and wool textures come from the project owner's `blockman/textures`.
- **Controls** — D-pad and jump art from `blockman/parkour/bg/` (same as Parkour).
- **Code, icons, shop logic, bot A\* pathing, HUD** — written for this project in `blockman/bedwars.html`. Icons are inline SVG, no emoji.

## Gothic hotbar art round (hotbar art integration + original icon set, Dec 21 2026)

### Project owner's work

- **Hotbar reference frame** — the 1672x941 PNG with transparency (dark red gothic frame, crown ornament, 9 slots, 10 hearts, 10 drumsticks, red glow on slot 1) was supplied by the project owner in the chat. The owner answered that they **made it themselves** (hand-drawn / edited in a tool). The PNG file itself was not on the build machine, so it was **not copied, traced, measured or modified**. The owner chose a full code redraw instead.
- **Map, block textures, fonts, controls art** — unchanged; see the sections above.

### Generated by the assistant in code (original, no third-party art)

| Item | Source | Output |
|---|---|---|
| Gothic frame redraw (same mood as the reference: dark red/black metal, crown + red gem, side flame tongues, 9 dark slot wells, 10 heart sockets, 6 armor-pip sockets, bottom gem) | `tools/hotbar/gen_hotbar.py` (Pillow polygons, gradients, blur glow; no reference pixels used) | `blockman/hotbar/frame-1x.webp` (760x191, 15,188 B), `frame-2x.webp` (1140x286, 24,454 B), `artifacts/hotbar/frame-master.png` |
| Selection highlight sprite (red glow + hot inner line, 24 px design margin) | same script | `blockman/hotbar/selection-1x.webp` (85x85, 1,788 B), `selection-2x.webp` (127x127, 2,790 B) |
| 57 pixel-art icons, 32x32 grid (1 px outline, 3-tone shading, red rim light) | same script, every icon drawn from primitives | `blockman/hotbar/icons-atlas.png` (256x256), `icons-atlas@2x.png` (512x512, nearest x2), `icons-atlas.json`, `atlas-map.js`, contact sheets `artifacts/hotbar/contact-sheet-1x.png`, `contact-sheet-4x.png` |
| Low-poly held-item viewmodels (sword tiers, tools, bow, arrow, orb, shield, wool, blocks, apple, tonics, egg, bubble) | `blockman/bedwars.html` (three.js boxes / spheres / cylinders, same silhouettes as the icons) | runtime only, no files |
| HUD integration (DOM/CSS frame layer, hearts, armor pips, 9 slots, swipe, stack counts, cooldown sweep, cannot-use tint, resource chips, shop / team strip / toast / end-card icons) | `blockman/bedwars.html` | runtime only |
| Geometry test | `tools/hotbar/geometry_test.js` | `artifacts/hotbar/geometry-test.json` |

### Icon list (all drawn in code, original names; no Minecraft or other game names in the UI)

- **Weapons (9):** `wpn_blade_wood` Wood Blade, `wpn_blade_stone` Stone Blade, `wpn_blade_iron` Iron Blade, `wpn_blade_crystal` Crystal Blade, `wpn_blade_crimson` Crimson Blade (rare), `wpn_bow` Shortbow, `wpn_arrow` Arrow, `wpn_ember_orb` Ember Orb (fireball charge), `wpn_shield` Roundshield
- **Tools (12):** `tool_axe_{wood,stone,iron,crystal}`, `tool_pick_{wood,stone,iron,crystal}`, `tool_shears_{wood,stone,iron,crystal}`
- **Blocks (10):** `blk_wool_{blue,red,green,yellow}` (stitched), `blk_planks` Oak Planks, `blk_brick` Stone Brick, `blk_glass` Glass Pane, `blk_warded` Warded Block (blast-proof), `blk_ladder` Ladder, `blk_ledge` Ledge Slab (platform)
- **Armor (4 + 2 pips):** `arm_chest_{cloth,chain,iron,crystal}`, `ui_pip_on` / `ui_pip_off` (armor strip pip, also heart-row slot isolates)
- **Consumables (5):** `use_apple` Gilded Apple, `use_tonic_health` Health Tonic, `use_tonic_speed` Swift Tonic, `use_egg_bridge` Bridge Egg, `use_bubble` Ward Bubble
- **Resources (4):** `res_iron` Iron Ingot, `res_gold` Gold Ingot, `res_crystal` Sky Crystal (gem cut), `res_emerald` Grove Gem (hex cut) — different silhouettes, not just colours
- **Misc (13):** `bed_{blue,red,green,yellow}`, `ui_heart_full`, `ui_heart_half`, `ui_heart_empty`, `ui_heart_flash`, `ui_bag` Shop Bag, `ui_compass` Tracker Compass, `ui_chip` Coin Chip

### Notes

- No file above is copied from, traced from or recoloured from Minecraft or any other game. Icons are generic item concepts (sword, apple, gem, bed) drawn in an original gothic pixel style. The frame keeps only the general mood (dark red gothic metal, crown, flames) of the owner's reference.
- Drumstick row: removed, because `blockman/bedwars/core.js` and the map build have **no hunger** (only health, armor tier and apples). The freed right-side sockets hold the armor strip (6 pips) instead.
- Fonts for stack counts: Space Grotesk (OFL), already bundled; see above.
