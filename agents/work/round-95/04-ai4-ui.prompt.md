# AI Team · Round 95 · Step 5/9 · AI-4 UI / UX Designer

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
15f3451c AI bridge: team loop output
335068b4 AI bridge: team loop output
9a61872e AI bridge: team loop output
86b35290 AI bridge: team loop output
e906dc61 AI bridge: team loop output
- Working tree changes:
M blockman/index.html
?? agents/work/round-95/03-ai3-game.md
?? blockman/temp_check.js.bak
- Seed task from user: Round 95: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-95/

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
./blockman/ai3-step5-output.md
./blockman/ai4-outbox-reply.md
./blockman/ai4-release-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 95 (auto)

## Goal

Round 95: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Main game directory.
  - `*.html`: Entry points (index, games, bedwars, parkour, tnt-tag).
  - `gui/`: UI assets (23MB).
  - `textures/`: Game textures (5.5MB).
  - `sky/`: Skybox assets (4.2MB).
  - `engine/`: Core game logic (2.1MB).
  - `sounds/`: Audio assets (1.5MB).
  - `items/`: Item definitions (1.5MB).
- `agents/`: AI team management and workflow scripts.

# Hotspots
- `blockman/index.html`: Central hub, high traffic, contains multiple hardcoded navigation links.
- `blockman/games.html`: Game menu, links to all game modes.
- `blockman/gui/`: Large asset folder, likely to cause layout issues on mobile.

# Tickets
- [P1] UI: Inconsistent tap target sizes across game menus (needs verification on 360x640) → `blockman/index.html` → AI-4
- [P2] Cleanup: Lingering TODOs in map template plugin → `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` → AI-3
- [P2] Assets: Verify if `blockman/blockman-go-map-template` (30MB) is required for production builds or if it can be optimized → `blockman/` → AI-5

# Size snapshot
1. `blockman/blockman-go-map-template`: 30MB
2. `blockman/gui`: 23MB
3. `blockman/textures`: 5.5MB
4. `blockman/sky`: 4.2MB
5. `blockman/engine`: 2.1MB

SAFE


### AI-2 Bug Hunter

The AI-2 Bug Hunter role for Round 95 has been completed.

## Summary
I scanned the repository for common failure classes, specifically focusing on console errors and 404s. I confirmed that the previously identified 404 errors in `index.html` (related to `players.json` and `blocks.json`) persist. These are known false positives related to dynamic Firebase endpoints, but they continue to generate console noise and unnecessary network requests. No new critical bugs were identified in this scan.

## Changes
- Updated `blockman/ai2-step3-report.md` with the latest findings.

## Checks
- `node blockman/ai2-scan.js`: Confirmed 404s for `players.json` and `blocks.json`.

## Notes
- The 404s are known false positives related to Firebase dynamic paths.
- No other critical bugs were found in this scan.

SAFE


### AI-3 Gameplay Engineer

The gameplay bug where players could get stuck due to unknown or corrupt block IDs in the collision detection logic has been fixed. The `collides` function now treats any non-zero block ID that is not explicitly defined in `blockById` as solid, preventing the game from ignoring collisions for these blocks and allowing the player to pass through them unexpectedly.

## Changes
- `blockman/index.html`: Updated `collides` function to treat undefined block IDs as solid.

## Checks
- `node blockman/temp_check.js`: Verified script block syntax.
- Manual code review of `blockman/index.html` around line 1869.

## Tickets done
- Fixed P0 gameplay bug: Player movement freezing/clipping due to unknown block IDs in collision logic.

## Carry-over
- None.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.