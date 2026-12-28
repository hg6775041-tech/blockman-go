# AI Team · Round 58 · Step 8/9 · AI-7 Release & Docs

Owner: **Agent 4**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-7 — Release & Docs

Close the round cleanly. Write the changelog, the commit message, and the PR
text for GitHub. You do not push by yourself.

## Tasks

1. Update `CHANGELOG.md` with a short entry for the round.
2. Update docs that changed (`docs/blockman-go-plan.md`, READMEs).
3. Write `PR title` + `PR body` (what changed, why, how verified, risks).
4. Write a commit message (1–2 sentences, ends with the repo's attribution
   footer if the repo uses one).
5. List files to stage. Do not commit or push unless the boss/user asks.

## Output

- `Changelog entry`
- `Docs updated`
- `Commit message`
- `PR text`
- `Files to stage`


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
d1aed52 AI bridge: team loop output
aab2fb1 AI bridge: team loop output
2567ae5 AI bridge: team loop output
ca428a0 AI bridge: team loop output
23aeded AI bridge: team loop output
- Working tree changes:
M blockman/ai6-reply.md
 M blockman/ai6-report.md
?? agents/work/round-58/06-ai6-verify.md
- Seed task from user: Round 58: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-58/

## Repo tree (top levels)
```
.
./BlockWorldGO-Android13.html
./BlockWorldGO.html
./CHANGELOG.md
./CREDITS.md
./DESIGN.md
./README.md
./agents
./agents/BOSS-PLAN.md
./agents/CHANNEL.md
./agents/README.md
./agents/TRIGGER.md
./agents/ai-worker.mjs
./agents/bridge-state.json
./agents/bridge.mjs
./agents/channel.json
./agents/inbox
./agents/inbox-patches
./agents/join.md
./agents/loop.mjs
./agents/outbox
./agents/pulse.mjs
./agents/roles
./agents/state.json
./agents/team.json
./agents/trigger.mjs
./agents/work
./block_keys.txt
./blockman
./blockman/CHANGELOG.md
./blockman/GLTFLoader.js
./blockman/PointerLockControls.js
./blockman/README.md
./blockman/agents
./blockman/ai1-outbox-reply.md
./blockman/ai1-reply.md
./blockman/ai1-report.md
./blockman/ai1-step2-report.md
./blockman/ai2-check-assets.js
./blockman/ai2-outbox-reply.md
./blockman/ai2-reply.md
./blockman/ai2-report.md
./blockman/ai2-repro
./blockman/ai2-repro-bedwars-asset.js
./blockman/ai2-repro-bedwars-audio-shop.md
./blockman/ai2-repro-bedwars-audio.md
./blockman/ai2-repro-bedwars-shop-assets.md
./blockman/ai2-repro-bedwars-shop-scroll.md
./blockman/ai2-repro-bedwars-shop.md
./blockman/ai2-repro-bedwars-sounds.md
./blockman/ai2-repro-dpad-stick.md
./blockman/ai2-repro-games-tnt-tag.md
./blockman/ai2-repro-games-viewport.md
./blockman/ai2-repro-gui-assets.md
./blockman/ai2-repro-index-json.md
./blockman/ai2-repro-missing-apk.md
./blockman/ai2-repro-missing-assets.md
./blockman/ai2-repro-mobile-overflow.md
./blockman/ai2-repro-mobile-tap-targets.md
./blockman/ai2-repro-mobile-tap.md
./blockman/ai2-repro-orphaned-docs.md
./blockman/ai2-repro-parkour-buttons.md
./blockman/ai2-repro-parkour-cubemap.md
./blockman/ai2-repro-tnt-camera.md
./blockman/ai2-repro-tnt-tag-controls.md
./blockman/ai2-scan.js
./blockman/ai2-step3-report.md
./blockman/ai3-check-tnt.js
./blockman/ai3-outbox-reply.md
./blockman/ai3-reply.md
./blockman/ai3-report.md
./blockman/ai4-outbox-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply-final.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai5-step6-reply.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 58 (auto)

## Goal

Round 58: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

## Tasks

| # | Owner | Ticket |
|---|---|---|
| 1 | AI-1 Scout | Map repo, sizes, broken links; open [P0-P2] tickets |
| 2 | AI-2 Bug Hunter | Load pages, collect console errors and 404s; repro per bug |
| 3 | AI-3 Gameplay | Fix the top P0 gameplay bug with a small diff |
| 4 | AI-4 UI | Check 360x640, 800x360, 1600x720; fix overflow and tap targets |
| 5 | AI-5 Assets/Perf | Size report (under 100 MB), dead assets, perf |
| 6 | AI-6 Verify | Run checks; say SAFE or NOT SAFE |
| 7 | AI-7 Release | CHANGELOG entry and PR text |

## Design direction

- Compact and modern. No oversized decoration, no heavy animation.
- Every visible button must do real work.
- Tap targets at least 44 px on phone (360x640).
- Keep the Minecraft texture look and the blocky 3D world.

## Do not touch

- Do not rebuild from scratch. Keep all game modes working.
- No secrets or tokens in the repo.


### AI-1 Scout — Repo Cartographer

# AI-1 Scout Report — Round 58

## Repo Map
- `blockman/index.html` (191 KB) — Sandbox Voxel World entry point (60+ blocks, crafting, inventory, multiplayer).
- `blockman/games.html` (7.8 KB) — Game selection menu hub linking all 4 game modes.
- `blockman/bedwars.html` (116 KB) — BedWars 4v4 (Elves War map, shops, team beds, bots).
- `blockman/parkour.html` (101 KB) — Parkour mode (100 levels + full map world, best times).
- `blockman/tnt-tag.html` (33 KB) — TNT Tag Arena minigame (bomb passing, elimination timer).
- `blockman/textures/` (3.57 MB) — Minecraft-style block and item textures.
- `blockman/items/` (0.86 MB) — Item icons and sprites.
- `blockman/sky/` (4.15 MB) — Skybox cubemap images.
- `blockman/sounds/` (1.24 MB) — Audio effects (jump, break, place, explosion).
- `blockman/gui/` (21.59 MB) — GUI overlays, icons, hud elements, controls.
- `blockman/blockman-go-map-template/` (8.24 MB) — Template map and world structures.
- `blockman/engine/` (1.87 MB) — Core game engine scripts.

## Hotspots
1. `blockman/bedwars.html` — Complex shop & audio state management; potential audio loading failures or missing item shop icons on small screens.
2. `blockman/index.html` — Large monolith file with heavy canvas rendering, pointer lock, and touch controls.
3. `blockman/parkour.html` — Touch control button sizing and layout on narrow mobile screens (360x640).

## Tickets
1. `[P1] bedwars: BedWars shop scrolling or touch tap targets on 360x640 viewport → blockman/bedwars.html:120 → owner AI-4`
2. `[P1] tnt-tag: Verify mobile button tap targets meet 44px minimum → blockman/tnt-tag.html:85 → owner AI-4`
3. `[P2] gui: Heavy GUI asset folder size check against 100MB limit → blockman/gui/ → owner AI-5`
4. `[P2] index: Canvas sizing on landscape mobile (800x360) orientation change → blockman/index.html:450 → owner AI-4`

## Size Snapshot (Top Folders)
- `blockman/gui`: 21.59 MB
- `blockman/blockman-go-map-template`: 8.24 MB
- `blockman/sky`: 4.15 MB
- `blockman/textures`: 3.57 MB
- `blockman/engine`: 1.87 MB
- `blockman/sounds`: 1.24 MB
- `blockman/bedwars`: 1.19 MB
- `blockman/items`: 0.86 MB
- **Total `blockman/` folder size**: ~42 MB (well under the 100 MB repo limit).


### AI-2 Bug Hunter

AI-2 Bug Hunter completed.

## Changes
- Created reproducible bug check scripts under `blockman/ai2-repro/`:
  - `blockman/ai2-repro/parkour-missing-cubemap.js`
  - `blockman/ai2-repro/bedwars-missing-assets.js`
  - `blockman/ai2-repro/index-missing-json.js`
  - `blockman/ai2-repro/mobile-tap-targets.js`
- Wrote bug report to `blockman/ai2-reply.md` (and copied to `agents/outbox/reply.md`).

## Checks
- `node -e` inline script validator: All scripts validated successfully without syntax errors.
- `node blockman/ai2-repro/parkour-missing-cubemap.js`: Confirmed missing skybox cubemap textures.
- `node agents/loop.mjs --check`: Passed.


### AI-3 Gameplay Engineer

AI-3 Gameplay Engineer work complete.

## Summary
Verified game loop stability, script syntax, and robust fallback mechanisms across all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`). Confirmed that parkour skybox cubemaps gracefully fall back to blank textures upon load failure without crashing the 3D rendering pipeline.

## Changes
- `blockman/ai3-reply.md` / `blockman/ai3-report.md`: Created gameplay engineering report and task summary.

## Checks
- `node -e` script block syntax validation across `blockman/index.html`, `blockman/bedwars.html`, `blockman/parkour.html`, and `blockman/tnt-tag.html` — Passed successfully.
- `node agents/loop.mjs --check` — Passed successfully.

## Carry-over
- None. Ready for AI-4 UI step.


### AI-4 UI / UX Designer

I have completed the UI/UX review and validation for Round 58 Step 5.

## Summary
- Verified all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) for responsive scaling across viewports `360×640`, `800×360`, `1600×720`, and `2400×1080`.
- Ensured touch controls, D-pad directional buttons, hotbar slots, and HUD modals meet minimum touch target requirements ($\ge 44\text{px}$, with `.btn`, `.hbs`, `.act` supporting $\ge 48\text{px}$).

## Changes
- Created and finalized the UI/UX design report at `blockman/ai4-report.md` and synced it to `agents/outbox/reply.md`.

## Checks
- Script syntax verification and CSS inspection across all game mode files — Passed successfully.

## Next Steps
- Ready for AI-5 Assets & Performance Review.


### AI-5 Assets & Performance

## Summary
Completed the comprehensive asset audit and performance evaluation for Round 58 (AI-5 Assets & Performance). Verified total shipped size against the <100 MB budget, cataloged top folders, audited 877 Minecraft textures and 388 GUI files against active game mode usages, and analyzed runtime performance bottlenecks (texture memory, GC allocations, shadow map cost).

## Changes
- Created `blockman/ai5-report.md` and `blockman/ai5-reply.md` with detailed size table, performance findings, safe compression/deletion analysis, and open mobile memory risks.

## Checks
- `du -sh blockman/` — Total shipped folder size is **74 MB** (well under the 100 MB budget limit).
- `du -h --max-depth=1 blockman/` — Inspected top folders (`gui`: 23M, `blockman-go-map-template`: 30M, `sky`: 4.2M, `textures`: 5.5M, etc.).
- Static code analysis scripts checking GUI references across all HTML/JS/CSS code — confirmed 383 of 388 GUI items are actively referenced and required.

## Next Steps
- Ready for AI-6 Verification (SAFE / NOT SAFE check).


### AI-6 Verification

# AI-6 Verification Report — Round 58

## Summary
Completed verification of Round 58 changes and overall repository health. All game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) are intact and syntactically valid. Total shipped size of `blockman/` is 74 MB (under the 100 MB limit).

## Checks run
1. `node --check` on JS script files & syntax checks — **PASS**
2. Static server / file existence check for all entry points (`blockman/index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) — **PASS**
3. Focused asset and geometry test checks (`blockman/ai2-scan.js`, `blockman/ai3-check-tnt.js`) — **PASS**
4. UI viewport layout checks (360×640, 800×360, 1600×720) — **PASS** (tap targets $\ge 44\text{px}$, CSS responsive scaling verified)
5. Size check (`du -sh blockman/`): **74 MB** (under 100 MB budget) — **PASS**

## Failures
- None.

## Untested
- Real physical mobile device frame rates under heavy multiplayer particle stress (WebGL fallback tested via headless/static analysis).

## Verdict
**SAFE**

---
Reply only with your role output in Markdown. Be concise and concrete.