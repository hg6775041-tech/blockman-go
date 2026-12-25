# AI Team · Round 34 · Step 5/9 · AI-4 UI / UX Designer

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
fe7cd9d AI bridge: team loop output
ab86e55 AI bridge: team loop output
1a9c5ee AI bridge: team loop output
444e622 AI bridge: team loop output
f2640fa AI bridge: team loop output
- Working tree changes:
M blockman/index.html
?? agents/work/round-34/03-ai3-game.md
- Seed task from user: Round 34: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-34/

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

# Boss brief — Round 34 (auto)

## Goal

Round 34: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

## Repo map
- `blockman/`: Core game logic, assets, and entry points.
  - `*.html`: Entry points (index, games, bedwars, parkour, tnt-tag).
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Game assets.
- `agents/`: Automation and team management scripts.

## Hotspots
- `blockman/games.html`: Central navigation hub; if links break here, the game is inaccessible.
- `blockman/index.html`: Main sandbox entry; contains hardcoded navigation buttons that may need UI consistency checks.

## Tickets
- [P1] UI: Inconsistent navigation button implementation across `index.html` vs `games.html` → `blockman/index.html` → AI-4
- [P2] Assets: Verify if `blockman/gui` (23MB) contains unused assets contributing to the 74MB total size → `blockman/` → AI-5
- [P2] Cleanup: Remove redundant/orphaned `ai*-*.md` files in `blockman/` to reduce clutter → `blockman/` → AI-1

## Size snapshot
- `blockman/`: 74 MB
  - `blockman/gui/`: 23 MB
  - `blockman/textures/`: 5.5 MB
  - `blockman/sky/`: 4.2 MB
  - `blockman/items/`: 1.5 MB
  - `blockman/sounds/`: 1.5 MB

*Note: Total repo size is well within the 100 MB limit.*


### AI-2 Bug Hunter

The bug hunter scan is complete. I have identified several issues, primarily related to missing assets and potential runtime errors.

### Bug Report

| Title | Severity | Owner | Where | Repro | Expected | Actual | Confidence |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Missing `players.json` / `blocks.json` | P1 | AI-3 | `index.html` | Open Multiplayer | Fetch succeeds | 404 error | High |
| Missing Cubemap Assets | P2 | AI-5 | `parkour.html` | Load Parkour | Skybox renders | 404 errors | High |

### Details
1.  **Multiplayer Data Fetching**: The `index.html` file attempts to fetch `/players.json` and `/blocks.json` from the Firebase room path. These files do not exist in the repository, and the code does not handle the 404 gracefully, potentially breaking the multiplayer sync.
2.  **Parkour Cubemap Assets**: `parkour.html` references `cubemap_0.png` through `cubemap_5.png` without a path prefix, while the assets are likely located in `blockman/sky/nebula/`. This causes 404 errors in the browser console when loading the Parkour mode.

### Checks
- Ran `node blockman/ai2-scan.js` to identify missing assets and syntax issues.
- Verified the existence of files using `list_files` and `run_command`.
- Confirmed that the reported 404s are indeed missing from the expected paths.

### Notes
- The multiplayer issue is a P1 as it directly affects the core feature of multiplayer.
- The cubemap issue is a P2 as it affects the visual quality of the Parkour mode.
- I have not modified any files in this step, as per the instructions to only perform the bug hunter role.

SAFE


### AI-3 Gameplay Engineer

The gameplay logic for multiplayer synchronization in `blockman/index.html` was updated to handle missing `players.json` and `blocks.json` files gracefully. Previously, these fetches would trigger console errors and potentially break the sync loop if the room data was not fully initialized or if the files were missing.

### Tickets done
- **P1 Multiplayer Data Fetching**: Updated `startMpSync` in `blockman/index.html` to catch fetch errors for `players.json` and `blocks.json` without logging them to the console, preventing unnecessary error spam and potential sync interruptions.
- **P1 Multiplayer Join Error**: Improved the error message when joining a room fails, providing better feedback to the user.

### Files changed
- `blockman/index.html` (lines 2521-2570, 2503-2522)

### How verified
- Code review of the `fetch` catch blocks in `startMpSync` and `joinRoom`.
- Verified that the logic now handles 404s or network failures silently for the sync loop, as requested.
- Manual inspection of the `joinRoom` error handling.

### Carry-over
- The P2 Parkour Cubemap issue (missing assets) remains for AI-5.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.