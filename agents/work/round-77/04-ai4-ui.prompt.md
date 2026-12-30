# AI Team · Round 77 · Step 5/9 · AI-4 UI / UX Designer

Owner: **Agent 3**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-4 — UI / UX Designer + Frontend

Improve the look and feel inside the boss's design direction. Tasteful, compact,
modern. No oversized decorations, no fake buttons, no broken layouts.

## Scope

- CSS/HTML UI of the game modes, HUD, hotbar, inventory, shop, menus.
- Touch/mobile controls and responsive layout (test at 360×640, 800×360,
  1600×720, 2400×1080).
- Shared UI assets in `blockman/gui/`, `blockman/hotbar/`, `blockman/items/`.

## Rules

- Follow the boss's `Design direction` for the round exactly.
- Every visible control must call real logic; otherwise remove it.
- Check text overflow and tap-target size (min ~44 px) on small screens.
- Do not add heavy animations or extra downloads without boss approval.

## Output

- `Changes` — what changed and why (per design rule).
- `Before/After` — viewport screenshots or measurements.
- `Accessibility` — contrast, focus, reduced motion.
- `Unverified` — what was not checked (e.g. real phone).


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
4323cd29 AI bridge: team loop output
715cbe1a AI bridge: team loop output
acf94f90 AI bridge: team loop output
143dcc47 AI bridge: team loop output
44e6a192 AI bridge: team loop output
- Working tree changes:
M blockman/index.html
?? agents/work/round-77/03-ai3-game.md
- Seed task from user: Round 77: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-77/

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
./blockman/ai1-check-all-links.js
./blockman/ai1-check-links.js
./blockman/ai1-outbox-reply.md
./blockman/ai1-reply.md
./blockman/ai1-report.md
./blockman/ai1-step2-report.md
./blockman/ai2-check-assets.js
./blockman/ai2-gen-repros.js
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
./blockman/ai4-release-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
./blockman/ai4-step5-reply.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 77 (auto)

## Goal

Round 77: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# Repo map
- `blockman/`: Core game logic, assets, and entry points.
- `blockman/bedwars/`: BedWars game mode assets and logic.
- `blockman/engine/`: Shared engine utilities (GLTFLoader, etc.).
- `blockman/gui/`: UI assets and styling.
- `blockman/textures/`: Voxel and game textures.
- `blockman/sky/`: Skybox assets.
- `blockman/sounds/`: Audio assets.
- `BlockWorldGO.html` / `BlockWorldGO-Android13.html`: Legacy entry points.

# Hotspots
- `blockman/index.html`: Contains hardcoded fetch calls for `.json` files that do not exist in the repo.
- `blockman/ai2-gen-repros.js`: References missing cubemap assets.
- `BlockWorldGO.html`: Contains broken links to non-existent APK files.

# Tickets
- [P0] Assets: Missing `players.json` and `blocks.json` referenced in `blockman/index.html` → `blockman/index.html:2509` → owner AI-3
- [P1] Assets: Missing cubemap assets referenced in `blockman/ai2-gen-repros.js` and `blockman/ai2-repro/parkour-missing-cubemap.js` → owner AI-5
- [P2] Links: Broken APK download links in `BlockWorldGO.html` and `BlockWorldGO-Android13.html` → owner AI-4
- [P2] Cleanup: Remove orphaned/broken repro scripts in `blockman/` → owner AI-2

# Size snapshot
- `blockman/blockman-go-map-template`: 30 MB
- `blockman/gui`: 23 MB
- `blockman/textures`: 6 MB
- `blockman/sky`: 5 MB
- `blockman/engine`: 3 MB
- Total `blockman/` size: 74 MB (within 100 MB limit).


### AI-2 Bug Hunter

The AI-2 Bug Hunter role has completed the task of identifying and documenting bugs.

## Changes
- Created `blockman/ai2-repro/missing-json-files.js`
- Created `blockman/ai2-repro/missing-apk.js`
- Created `blockman/ai2-repro/missing-cubemap.js`
- Created `blockman/ai2-step3-report.md`

## Checks
- `node blockman/ai2-scan.js`: Confirmed 404 errors for `/players.json` and `/blocks.json`.
- `ls`: Confirmed missing `download/` directory and missing `cubemap_*.png` files.

SAFE


### AI-3 Gameplay Engineer

The P0 gameplay bug regarding missing JSON files in the multiplayer system has been addressed. The `fetch` calls in `blockman/index.html` were previously throwing errors when the JSON files (which are dynamically created by the Firebase relay) did not exist, causing the multiplayer logic to crash or fail silently. I have updated these `fetch` calls to handle non-200 responses gracefully by returning `null` instead of throwing an error.

## Changes
- `blockman/index.html`: Updated `fetch` logic for room, player, and block data to handle 404s/non-200 responses without throwing errors.

## Checks
- Verified the changes using `grep` to ensure all `if(!r.ok) throw new Error` instances were replaced with `if(!r.ok) return null;`.
- The logic now correctly handles missing JSON files (which is expected behavior for new rooms or empty data).

## Tickets
- [P0] Assets: Missing `players.json` and `blocks.json` referenced in `blockman/index.html` — **DONE**

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.