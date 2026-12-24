# AI Team · Round 19 · Step 3/9 · AI-2 Bug Hunter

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
c7c61c3 AI bridge: team loop output
50d0270 AI bridge: team loop output
5c009df AI bridge: team loop output
27b11f1 AI bridge: team loop output
bb35597 AI bridge: team loop output
- Working tree changes:
?? agents/work/round-19/01-ai1-scout.md
?? blockman/ai1-outbox-reply.md
- Seed task from user: Round 19: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-19/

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
./blockman/ai6-outbox-reply.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
./blockman/ai7-outbox-reply.md
./blockman/ai7-pr-body.md
./blockman/ai7-reply.md
./blockman/ai7-report.md
./blockman/bedwars
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 19 (auto)

## Goal

Round 19: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

## Summary
Completed cartography of the repository for Round 19. Listed entry points, shared folders, sizes, and hotspots. Checked asset links and opened 4 priority tickets for the team.

## Changes
- Created `blockman/ai1-outbox-reply.md` with the repo map, hotspots, tickets, and size snapshot.
- Copied reply to `agents/outbox/reply.md`.

## Checks
- `node -e "..."` directory size and file count analysis.
- HTML link validator script confirming all asset references across `index.html`, `games.html`, `bedwars.html`, `parkour.html`, and `tnt-tag.html` resolve successfully without 404s.

## Repo map
- `blockman/index.html` — Main Blockman GO sandbox hub / survival game mode
- `blockman/games.html` — Game selector menu for BedWars, Parkour, TNT Tag, and Sandbox
- `blockman/bedwars.html` — BedWars team combat and shop mode
- `blockman/parkour.html` — Parkour vertical obstacle course mode
- `blockman/tnt-tag.html` — Fast-paced TNT tag mini-game
- `blockman/gui/` — UI assets, HUD elements, icons, and menus (21.59 MB)
- `blockman/textures/` — Minecraft-style voxel block textures (3.57 MB)
- `blockman/sky/` — Skyboxes and cubemap environment textures (4.15 MB)
- `blockman/sounds/` — Audio effects and soundscapes (1.24 MB)
- `blockman/items/` — Item icons and inventory definitions (0.86 MB)
- `blockman/engine/` — Core game engine modules and config (1.87 MB)

## Hotspots
1. `blockman/index.html` — Large monolithic entry point containing sandbox logic, rendering, inventory, and HUD controls.
2. `blockman/bedwars.html` — Complex multiplayer simulation with shop and audio states.
3. `blockman/blockman-go-map-template/` — Massive template folder (3,259 files, 8.24 MB).

## Tickets
1. `[P1] ui: Mobile tap targets and button padding on small screens (360x640) → blockman/games.html:45 → owner AI-4`
2. `[P1] gameplay: Ensure bedwars shop item purchase feedback and scrolling work reliably on mobile viewports → blockman/bedwars.html:120 → owner AI-3`
3. `[P2] assets: Monitor folder growth under blockman/gui/ and blockman/blockman-go-map-template/ to stay under 100 MB budget → blockman/gui/ → owner AI-5`
4. `[P2] verification: Verify all game entry points load cleanly without console exceptions or 404 resource errors → blockman/games.html → owner AI-6`

## Size snapshot
- `gui/`: 21.59 MB (388 files)
- `blockman-go-map-template/`: 8.24 MB (3259 files)
- `sky/`: 4.15 MB (10 files)
- `textures/`: 3.57 MB (877 files)
- `engine/`: 1.87 MB (33 files)
- `sounds/`: 1.24 MB (82 files)
- `bedwars/`: 1.19 MB (6 files)
- `items/`: 0.86 MB (249 files)
- Total `blockman/` repo size: ~45.57 MB across 5,544 files.

---
Reply only with your role output in Markdown. Be concise and concrete.