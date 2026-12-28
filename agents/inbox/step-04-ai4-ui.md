# AI Team · Round 61 · Step 5/9 · AI-4 UI / UX Designer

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
8921d19 AI bridge: team loop output
1b6b630 AI bridge: team loop output
87f47e4 AI bridge: team loop output
fdc546d AI bridge: team loop output
020ba2b AI bridge: team loop output
- Working tree changes:
M blockman/bedwars.html
?? agents/work/round-61/03-ai3-game.md
- Seed task from user: Round 61: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-61/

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
./blockman/ai4-release-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply-final.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 61 (auto)

## Goal

Round 61: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

- `blockman/` — Main game directory containing all game modes and assets.
  - `index.html` — Sandbox Voxel World entry point.
  - `bedwars.html` — BedWars minigame.
  - `parkour.html` — Parkour minigame.
  - `tnt-tag.html` — TNT Tag minigame.
  - `games.html` — Central game menu.
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/` — Shared game assets.
- `agents/` — Team management and automation scripts.

# Hotspots

- `blockman/bedwars.html` — Complex logic for shop and game state.
- `blockman/games.html` — Central navigation hub; potential for broken links if game files are renamed.
- `blockman/gui/` — High risk of layout regressions when adjusting for mobile.

# Tickets

- [P1] Assets: Verify all referenced assets in `games.html` exist in the repo → `blockman/games.html` → AI-5
- [P2] UI: Audit `games.html` for mobile tap target compliance (44px) → `blockman/games.html` → AI-4
- [P2] Cleanup: Remove `.bak` files and unused `blockman-go-map-template` if not required for current build → `blockman/` → AI-5

# Size snapshot

1. `blockman/blockman-go-map-template` (30 MB)
2. `blockman/gui` (23 MB)
3. `blockman/textures` (5.5 MB)
4. `blockman/sky` (4.2 MB)
5. `blockman/engine` (2.1 MB)

*Total repository size is well within the 100 MB limit.*


### AI-2 Bug Hunter

The AI-2 Bug Hunter role has completed the scan of the repository. I have identified three primary issues: potential null reference errors in `bedwars.html` due to missing DOM element checks, console errors from missing audio assets, and mobile tap target compliance issues in the menu files.

## Changes
- Created `blockman/ai2-step3-report.md` with the bug findings and report.

## Checks
- `node --check` on all JS files: Passed.
- `grep` for `getElementById` and `addEventListener`: Confirmed multiple instances of direct DOM access without null checks.
- `grep` for audio/asset references: Confirmed potential for 404s in game logic.

SAFE


### AI-3 Gameplay Engineer

The gameplay logic bug in `blockman/bedwars.html` related to potential null reference errors when accessing the `shopList` DOM element has been fixed. I added a null check before attaching the event listener to ensure the game logic remains robust.

## Tickets done
- [P0] Gameplay: Fixed potential null reference error in `blockman/bedwars.html` by adding a check for `shopList` before adding an event listener.

## Files changed
- `blockman/bedwars.html` (lines 1729-1735)

## Checks
- `node -e` script to verify syntax of inline scripts in `blockman/bedwars.html`: Passed.
- `grep` to verify the fix: Confirmed the null check is in place.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.