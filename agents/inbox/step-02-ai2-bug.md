# AI Team · Round 35 · Step 3/9 · AI-2 Bug Hunter

Owner: **Agent 2**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-2 — Bug Hunter

Find real bugs and prove them. Prefer a repeatable repro over a guess. Do not
rewrite features; hand fixes to AI-3 (gameplay) or AI-4 (UI).

## Tasks

1. Read AI-1's repo map and the boss's brief for scope.
2. Scan for common failure classes:
   - JS syntax/runtime errors (`node --check` on extracted scripts, browser
     console errors on load).
   - Null/undefined access, wrong variable names, off-by-one in loops.
   - Broken asset paths (404), missing files, case mismatch.
   - UI that lies (button with no handler, counter that never changes).
   - State bugs: save/load, inventory count, timers, cooldowns.
   - Mobile: touch input conflicts, viewport overflow.
3. For each bug, write a minimal repro (steps or a small script) under
   `agents/work/round-N/ai2-repro/`.
4. Rank by user impact. Max 5 tickets.

## Output

For each bug:
- `Title`, `Severity` (P0–P2), `Owner` (AI-3/AI-4/AI-5)
- `Where` — `file:line`
- `Repro` — exact steps or command
- `Expected` vs `Actual`
- `Confidence` — high/medium/low


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
050c229 AI bridge: team loop output
86bb81e AI bridge: team loop output
5aca7b2 AI bridge: team loop output
8700700 AI bridge: team loop output
de19f44 AI bridge: team loop output
- Working tree changes:
M blockman/ai1-outbox-reply.md
?? agents/work/round-35/01-ai1-scout.md
- Seed task from user: Round 35: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-35/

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
./blockman
./blockman/CHANGELOG.md
./blockman/GLTFLoader.js
./blockman/PointerLockControls.js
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
./blockman/ai2-repro-bedwars-shop-scroll.md
./blockman/ai2-repro-bedwars-shop.md
./blockman/ai2-repro-bedwars-sounds.md
./blockman/ai2-repro-dpad-stick.md
./blockman/ai2-repro-games-tnt-tag.md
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
./blockman/ai2-scan.js
./blockman/ai2-step3-report.md
./blockman/ai3-outbox-reply.md
./blockman/ai3-reply.md
./blockman/ai3-report.md
./blockman/ai4-outbox-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai5-step6-report.md
./blockman/ai6-outbox-reply.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
./blockman/ai7-outbox-reply-copy.md
./blockman/ai7-outbox-reply.md
./blockman/ai7-pr-body.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 35 (auto)

## Goal

Round 35: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# AI-1 Scout — Repo Cartographer Report

## Summary
Completed cartography of the repository, mapping entry points, shared folders, folder sizes, and checking for broken references/links across all HTML pages. Opened prioritized tickets for the team.

## Changes
- Created `blockman/ai1-outbox-reply.md` and copied to `agents/outbox/reply.md`.
- No game code was modified (Scout role).

## Checks
- `node -e` scripts checking asset and script references across `index.html`, `parkour.html`, `bedwars.html`, `tnt-tag.html`, and `games.html` returned zero missing references (`exit 0`).
- Folder size analysis completed successfully.

## Repo map
- `blockman/index.html` — Sandbox Voxel World (60+ blocks, inventory, crafting, multiplayer).
- `blockman/parkour.html` — Parkour game with 100 levels and map world.
- `blockman/bedwars.html` — BedWars 4v4 Elves War minigame with shop and bots.
- `blockman/tnt-tag.html` — TNT Tag arena minigame.
- `blockman/games.html` — Main landing page / game selector menu.
- `blockman/engine/` — Core game engine, physics, voxel rendering, controls.
- `blockman/textures/` — Block and item textures (PNG, etc.).
- `blockman/gui/` — GUI assets, icons, menus, mobile touch controls.
- `blockman/sounds/` — Audio effects and ambient sounds.
- `blockman/items/` & `blockman/sky/` — Item models and skyboxes/cubemaps.

## Hotspots
- `blockman/bedwars.html` — Complex multiplayer simulation with bots, shop, and bed state tracking.
- `blockman/index.html` — Large sandbox monolith handling rendering, chunk generation, and inventory UI.
- `blockman/gui/` — Heavy asset folder (~21.6 MB).

## Tickets
1. `[P1] gui: High memory footprint in gui/ folder (21.6 MB) with potential redundant or uncompressed assets → blockman/gui/ → owner AI-5`
2. `[P1] bedwars: BedWars bot pathfinding and bed destruction collision edge cases under heavy load → blockman/bedwars.html → owner AI-3`
3. `[P2] ui: Mobile viewport overflow check needed for small screens (360x640) on bedwars shop & parkour level select → blockman/parkour.html → owner AI-4`
4. `[P2] assets: Verify audio fallback handling for missing mp3 cues in tnt-tag and parkour → blockman/tnt-tag.html → owner AI-2`

## Size snapshot (Top folders in blockman/)
1. `gui/` — 21.59 MB
2. `blockman-go-map-template/` — 8.24 MB
3. `textures/` — 3.57 MB
4. `sky/` — 4.15 MB
5. `engine/` — 1.87 MB
6. `sounds/` — 1.24 MB
7. `bedwars/` — 1.19 MB
8. `items/` — 0.86 MB

---
Reply only with your role output in Markdown. Be concise and concrete.