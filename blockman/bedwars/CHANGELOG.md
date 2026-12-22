# CHANGELOG — Isleward

## Map edition (Elves War + BG Texture Pack)
- `blockman/bedwars.html` is now the Elves War map build again (source: `backups/bedwars-v1-pre-phase1.html`).
- The Phase 1 whitebox page moved to `blockman/bedwars-whitebox.html` (unchanged).
- Textures: `blockman/textures-bg/` = 72 block PNGs from BG Texture Pack v2.22 (Dimensity, MCpedl) + 24 bed PNGs from `blockman/textures/`. Page loads `textures-bg/` instead of `textures/`. `blockman/textures/` untouched.
- Map: `Elves_War.zip` from the owner's MediaFire link downloaded and re-converted with `tools/bedwars/`; result matches `blockman/bedwars/world.json` exactly (same 205,356 rows, beds, keys, shops). world.json unchanged.
- Bot rush fix (old v1 issue): bot farm times red 4s/green 22s/yellow 12s -> 100s/118s/112s (arrival at blue base ~2:25-2:50). Bot bed break 4s -> 8s. Player bed break progress 4 -> 8 (fist 8 hits, stone sword ~6 hits). Bot respawn 6s -> 5s.
- Board title kept on one line (`white-space:nowrap`). Title strings use the neutral working title "Isleward".
- Credits updated: `blockman/bedwars/CREDITS.md`.
- Screenshots: `artifacts/bedwars-phase1/after-bg/` (1600x720 and 2400x1080).
- APK rebuilt (v1.1, versionCode 2): assets = new bedwars.html + three.min.js + fonts + parkour/tokens.js + feel.js + parkour/bg + textures-bg (96 PNG) + bedwars/world.js + games.html. Same debug key as v1.0, so it installs over it. Hosted at https://isleward-apk-download-zq3vmt-preview.freebuff.site/isleward-debug.apk (3.7 MB).
- Page `boot()`: on `file:` it loads the map from `bedwars/world.js` (fetch does not work on file:// in WebView). Exit buttons reload on `file:` instead of opening games.html. `setAllowFileAccessFromFileURLs(true)` added in MainActivity.
- Not tested on a phone yet. Phase 1 deliverables zip still holds the whitebox page.

## Phase 0 (audit)
- Audited old `blockman/bedwars.html` (backup: `backups/bedwars-v1-pre-phase1.html`).
- Extracted all mechanics/numbers (see DESIGN.md).
- Identified root cause of 1:02 defeat: red bot farms 4s, bridges, breaks bed in 4s; bots never defend; target only blue bed.

## Phase 1 (whitebox + balance + sim)
- New shared core engine `blockman/bedwars/core.js` (UMD: window.BWCore / module.exports). Whitebox procedural arena (no textures).
- Working title `Isleward` via `CFG.title`.
- 4 teams/4 islands + center; each island bed+iron gen+gold gen+shop; center 2 diamond gens + emerald gen with countdown.
- Match 8-12 min (maxTime 1200s); void respawn 5s if bed alive; no respawn after bed break; last team standing wins.
- Bots cannot break bed before 2:30 (bedLock 330s); first bot attack ~1:30 (Hard 90s, Normal 120s, Easy 150s).
- 3-layer wool bed >=8s with stone sword; stronger blocks >=15s.
- Player feel: cooldown 0.5s, reach 3, KB toward void, sprint-jump, block placement, safe bridging, fall damage, hit feedback, respawn invuln 1.5s.
- Economy: prices table + time-to-afford; gen upgrade tiers I-III (diamonds); no unbeatable item.
- Bots: 3 levels, BT printed, no wall vision, reaction 250-600ms by level, aim error/miss, void falls, collect/buy/bridge/protect/attack/fight.
- Headless sim: 200 matches per level; targets met (idle win <=0.5% normal/hard, ~1% easy; first bed break >=3:00; avg match 7-9 min).
- New page `blockman/bedwars.html` (now `blockman/bedwars-whitebox.html`): whitebox, Low preset, placeholder HUD, shop, end screen, __BW test API.
- Bot fixes: huntPoint -> nearest alive enemy; bedless-hunt home branch; away-branch returns home; tunnel hitBlock on blocked travel; charm counter; bed rot endgame.

## Not changed
- Parkour game (parkour.html, parkour site, parkour-apk/) untouched.
- Root CREDITS.md (parkour's) not overwritten.
- blockman/textures untouched.
- tools/bedwars/ map pipeline untouched.

## Combat + gameplay + UI overhaul (map edition `blockman/bedwars.html`)
- Combat pipeline: one `tryAttack` path for direct tap/click on a bot, the Hit button, F and mouse click; hit resolves at the strike frame; shared cooldown (0.3-0.52 s by weapon); range check (REACH 3.6); voxel DDA line-of-sight (no hits through walls); per-bot AABB hitboxes; one hit per attack event.
- Mobile controls: canvas drag = look (starts after 9 px), short still tap = attack/merchant, right-click = place, Hit button = attack (hold to repeat), Place button = place block; gestures separated from D-pad / jump.
- Combat animations: first-person 2D sprite renderer (separate ortho scene, atlas icon per item) with anticipation -> strike -> recovery swing, bow draw, swap drop-in, walk bob, look sway, landing dip, hurt shake; bots get windup -> strike, hurt flash (per-bot materials), stagger, knockback (slide along obstacles) and smooth yaw.
- Smoothness: dt-based accel/friction, coyote time + jump buffer, sprint (hold forward 0.4 s or Shift) with FOV kick, smoothed camera look, landing dip, camera bob.
- Bots: farm -> chase -> attack/bed state machine; detect player <= 15 blocks with LOS, aggro <= 9; attack only within reach + LOS + cooldown; react to hits (stagger + turn to attacker); bots still build their own bridges (player never auto-bridges).
- Player bridging removed: blocks are placed manually (R / right-click / PLACE) with ray placement, reach 4.8, collision/body validation, inventory decrement and walk-grid update.
- Merchants: blocky NPC with idle animation + label at every base (blue near the old shop sign); interaction radius 3.0; prompt + SHOP button on mobile; E on desktop; tap the merchant to open; shop keeps the game running.
- Shop: 6 categories (Blocks, Weapons, Armor, Tools, Ranged, Utility), 18 items with real effects (weapons, armor tiers, pickaxe, shears, bow + arrows, apples/tonics), iron/gold/diamond prices, success/fail messages, owned state.
- Hotbar: compact DOM bar (slot 46-56 px), atlas icons, stack counts, gold selected slot, 10 hearts + 6 armor pips above the bar; wooden/stone/iron/crystal blade, tools, bow, apples, tonics; block slot cycles owned block types.
- Generators: centre island now also yields diamonds (crystal) every 9 s (cap 8).
- Perf: pooled projectiles / damage numbers (6 DOM nodes), no per-frame allocations in bot AI, preallocated typed arrays for A* (generation-stamped).
- Tests + screenshots: artifacts/overhaul/, tools/hotbar/geometry_test.js (58/58 at 1600x720, 800x360, 2400x1080).
