# Isleward — Phase 1 Design (Working title)

Working title stored in `CFG.title` in `blockman/bedwars/core.js`. Final name TBD by owner.

## Phase 0 audit summary (old game `backups/bedwars-v1-pre-phase1.html`)

Old game: 4 teams on one island, bots only attack blue bed, never defend own bed, farm delays red 4s/green 22s/yellow 12s, bed break after 4s hold, bots attack player when pd<2.5 (dmg 3/4, atkCd 1.05), hit reach 3.4, bed reach 3.8, hitCd 0.36, wool auto-bridge, void y<36, gen iron 1.3s gold 5s cap 64/16, center gold 2.2s, respawn bot 6s/player 3s, match ended at 1:02 "Your bed broke and you went down" (Beds broken 0, Bots defeated 0) because red bot bridges in 4s and breaks bed. Old HUD: 3 chips (iron/gold/wool), big center scoreboard #board, Hit 70px.

## Arena (whitebox procedural)

Grid: X0=Z0=-40, gw=gh=81. Cells: 0 void, 1 ground, 2 placed block, 3 bed.
Islands: center -7..7; blue x-8..8 z20..36; red x-36..-20 z-8..8; green x-8..8 z-36..-20; yellow x20..36 z-8..8; diaA x-29..-23 z-29..-23; diaB x23..29 z23..29.

Teams:
- blue: spawn[0,32] bed[[0,23],[1,23]] gen[0,29] shop[5,29]
- red: spawn[-31,0] bed[[-24,-1],[-24,0]] gen[-29,0] shop[-29,5]
- green: spawn[0,-32] bed[[0,-25],[1,-25]] gen[0,-30] shop[5,-30]
- yellow: spawn[31,0] bed[[24,-1],[24,0]] gen[29,0] shop[29,5]
- HUB=[0.5,0.5]

Neutral gens: diaA(-25.5,-25.5), diaB(26.5,26.5) interval 12s cap 4; emerald(0.5,0.5) interval 18s cap 4.

## Player feel (CFG)

WALK 5.0, SPRINT 6.6, JUMPV 8.6, GRAV 26, KB 8.0, KB_FRICTION 6.0, REACH 3.0, ATK_CD 0.5, RESPAWN 5.0 (respawn delay), INVULN 1.5, FALL_SAFE 3.5, FALL_DMG_PER 3, EAT_T 1.5 heal 8, CHARM_T 20 +25%, bedHp 45, bedLock 330s, maxTime 1200, gen iron {1.4s, cap 24}, gold {6.0s, cap 8}, genMul [1,1.25,1.6,2.0].

Weapons (dmg/blockDmg/bedDmg): Fists 3/1/1, Wood 5/1/1, Stone 6/2/2, Iron 7/3/3, Prism 8/4/4.
Armor mul: [1, 0.70, 0.50]. Blocks hp: wool 26, ward 50, deep 130. Pickaxe x1.5 blocks, Shears x2 wool.

## Economy

Shop ITEMS (cost):
- wool: 4 iron -> 16 wool
- ward: 12 iron -> 8 ward
- deep: 12 gold -> 4 deep
- sword_stone: 10 iron
- sword_iron: 7 gold
- sword_prism: 4 diamond
- armor_iron: 24 iron
- armor_prism: 8 diamond
- pickaxe: 12 iron
- shears: 20 iron
- apple: 3 gold
- charm: 3 emerald (instant)
- gen1/2/3: 2/4/6 diamond

QUICK_BUY_DEFAULT: ['wool','sword_stone','armor_iron','apple','charm','gen1'].
SLOTS 9: weapon, wool, ward, deep, pickaxe, shears, apple, charm, empty.

Time-to-afford at base gen rate (iron 1.4s, gold 6.0s): wool ~5.6s, sword_stone ~14s, armor_iron ~33.6s, apple ~18s (gold), charm ~54s (emerald), gen1 ~24s (diamond at 12s).

## Bots

DIFFICULTY:
- easy: react[0.45,0.60] miss .30 (now .20) defenseLayers 2 weaponCap 2 armorCap 1 genTierMax 1 stumble .001 attackStart 150 neutralAfter 180 appleAt 7 speed 3.6
- normal: react[0.30,0.50] miss .15 layers 2 wCap 3 aCap 1 genCap 2 stumble .001 start 120 neutral 150 speed 3.9
- hard: react[0.25,0.35] miss .12 layers 3 wCap 3 aCap 1 genCap 2 stumble .001 start 90 neutral 110 speed 3.8

POLICY_PROFILES: idle (no-op), average (react[0.35,0.50] miss .15 layers 2 wCap 3 aCap 1 genCap 2 stumble .001 start 120 neutral 150 speed 5.0), good (react[0.18,0.28] miss .05 layers 3 wCap 4 aCap 2 genCap 3 stumble .001 start 90 neutral 100 sprint speed 6.6).

sab maxWool 12.

Bot BT (per bot): DEAD→respawn; THREAT (foe ≤5 LOS) → FIGHT/retreat+eat; ON HOME: shop(nextBuy priority wool→sword→armor→ward→apple→gen tier→charm), defend (place 2-3 layers around bed), offense (≥attackStart): neutral (diamonds/emerald if time≥neutralAfter & wool≥12 & charm<1), raid nearest enemy bed excluding strongest team, hunt; else collect/wait; AWAY: keep raid/neutral/hunt, wool=0 → return. Bed damage gated time ≥ bedLock (330s). Defense: bot stands near gen spot (bed ≤6.2) and places next ring cell (0.15s/cell); rings precomputed DEFENSE_RINGS (4 rings each, blue [10,18,26,34]).

Navigation: buildPath Dijkstra (ground cost 1, void 1.35 if canBridge, blocks impassable). Agent cache a.path. Bridging void cells does NOT bump blockVer. placeBlock/removeBlock/breakBed bump M.blockVer. route() now returns only [[tx,tz,0]]. GATES still computed, unused.

Fall cause stats: M.stats.voidBy={stumble,knockback,walk}; M.stats.playerDeaths.

Endgame: bed rot from 750s, -1 HP per 1.5s.

## Headless sim

`node tools/bedwars/sim.js --level easy|normal|hard --policy idle|average|good --matches 200 --seed 1000`. Fixed dt 0.05, seeded. Prints avg/p10/p50/p90 length, first bed break avg/median, win rate, end reasons, TTBB distribution, deaths void/combat, player deaths, resources, per-team, PASS/FAIL.

## UI Phase 1 (placeholder)

Top-left 4 resource chips (hide at zero). Top-center team strip + timer. Top-right pause. Bottom-center 9-slot hotbar + health bar. Crosshair. Right: Hit 72px, Jump 64px, Place/Bridge 64px (only when block held). Sprint toggle above D-pad. D-pad same. Aim drag on right half with sensitivity. Hints above hotbar 3s. Safe areas. No emoji. Existing icon set.

## Shop Phase 1

Tabs: Blocks, Weapons, Armor, Tools, Utility. Grid with icon/name/price chip, cannot afford, Owned, Quick Buy 6, inner scroll, close, buy feedback.

## Performance

Low preset: 30 FPS, DPR 1, res scale 0.8, merged geometry, no shadows. Print draw calls, triangles, frame time per match phase.

## Deliverables

- Audit tables: above.
- Balance table: prices + time-to-afford above.
- Headless sim raw: artifacts/bedwars-phase1/raw/sim-*.txt (9 files, 200 matches each).
- Before screenshots: artifacts/bedwars-phase1/before/ (12 files, 1600x720 + 2400x1080).
- After screenshots: artifacts/bedwars-phase1/after/ (to be captured; page at blockman/bedwars.html).
- DESIGN.md: this file.
- CHANGELOG.md: blockman/bedwars/CHANGELOG.md.
- CREDITS.md: blockman/bedwars/CREDITS.md.
- Zip: artifacts/bedwars-phase1/isleward-phase1-deliverables.zip.
EOF