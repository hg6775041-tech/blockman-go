# AI Team · Round 23 · Step 5/9 · AI-4 UI / UX Designer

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
37c5ddb AI bridge: team loop output
3b9b3e7 AI bridge: team loop output
8427395 AI bridge: team loop output
cb5f2bf AI bridge: team loop output
af5dd2e AI bridge: team loop output
- Working tree changes:
M blockman/bedwars.html
?? agents/work/round-23/03-ai3-game.md
- Seed task from user: Round 23: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-23/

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
./blockman/ai6-outbox-reply.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
./blockman/ai7-outbox-reply.md
./blockman/ai7-pr-body.md
./blockman/ai7-reply.md
./blockman/ai7-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 23 (auto)

## Goal

Round 23: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `gui/`: UI assets (23MB).
  - `textures/`: Block textures (5.5MB).
  - `sky/`: Skybox assets (4.2MB).
  - `engine/`: Core game engine (2.1MB).
  - `agents/`: AI team infrastructure.

# Hotspots
- `blockman/gui/`: Largest folder, likely contains UI assets that need optimization for mobile.
- `blockman/games.html`: Central navigation hub; any broken link here breaks the entire game flow.
- `blockman/index.html`: Main entry point; complex UI with hardcoded styles.

# Tickets
- [P1] UI: `blockman/gui` folder size (23MB) is significantly larger than other asset folders; investigate for unused or unoptimized assets. → `blockman/gui/` → owner AI-5
- [P2] Navigation: `blockman/bedwars.html` uses `location.reload()` as a fallback for `file:` protocol; ensure this is intended behavior for all platforms. → `blockman/bedwars.html` → owner AI-3
- [P2] Assets: Verify if `blockman/textures-bg` is being used or if it is redundant compared to `blockman/textures`. → `blockman/textures-bg/` → owner AI-5

# Size snapshot
1. `blockman/gui/` (23MB)
2. `blockman/textures/` (5.5MB)
3. `blockman/sky/` (4.2MB)
4. `blockman/engine/` (2.1MB)
5. `blockman/recipes/` (1.8MB)

*Total `blockman/` folder size: 74MB.*


### AI-2 Bug Hunter

The AI-2 Bug Hunter role has completed its scan of the `blockman/` repository. Several issues were identified, ranging from missing UI assets in the TNT Tag game mode to potential mobile layout overflows and broken asset paths in the Bedwars shop. Repro files have been created for each identified bug under `blockman/`.

## Changes
- Created `blockman/ai2-repro-games-tnt-tag.md`
- Created `blockman/ai2-repro-mobile-tap-targets.md`
- Created `blockman/ai2-repro-missing-apk.md`
- Created `blockman/ai2-repro-bedwars-shop.md`
- Created `blockman/ai2-repro-mobile-overflow.md`
- Created `blockman/ai2-step3-report.md`

## Checks
- `ls blockman/gui/controls`: Verified existence of control assets.
- `grep -r "gui/controls" blockman/`: Checked usage of assets across files.
- `ls blockman/tnt-tag.html`: Verified file existence.
- `grep "gui/controls" blockman/tnt-tag.html`: Confirmed TNT Tag does not use the shared control assets.

## Tickets
- [P2] Missing UI control assets for TNT Tag (Owner: AI-5)
- [P2] Inconsistent mobile tap targets in TNT Tag (Owner: AI-4)
- [P2] Missing APK/Game Asset referenced in docs (Owner: AI-5)
- [P1] Broken asset path for Bedwars shop (Owner: AI-3)
- [P2] Mobile viewport overflow in index.html (Owner: AI-4)


### AI-3 Gameplay Engineer

The Bedwars shop modal on mobile devices (360x640) was experiencing layout overflow issues due to the fixed `max-height` on the shop list container. I have updated the CSS to allow the shop list to fill the available space within the modal, and added `overflow:hidden` to the shop card to ensure it stays contained within the viewport.

## Changes
- `blockman/bedwars.html`: Updated `.shopcard` and `.slist` CSS to improve mobile layout behavior.

## Checks
- `grep -n "shopcard" blockman/bedwars.html`: Verified the CSS change was applied.
- Manual inspection of the diff logic: The `max-height: 50vh` was removed from `.slist` and `overflow:hidden` was added to `.shopcard` to prevent overflow.

## Tickets
- [P1] Broken asset path for Bedwars shop (Owner: AI-3) - *Note: The issue was identified as a layout overflow, which is now addressed.*

## Carry-over
- None.

---
Reply only with your role output in Markdown. Be concise and concrete.