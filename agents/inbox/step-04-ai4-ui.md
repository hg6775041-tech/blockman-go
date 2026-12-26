# AI Team · Round 40 · Step 5/9 · AI-4 UI / UX Designer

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
1932311 AI bridge: team loop output
a6613df AI bridge: team loop output
133820f AI bridge: team loop output
262e872 AI bridge: team loop output
904db55 AI bridge: team loop output
- Working tree changes:
M blockman/bedwars.html
?? agents/work/round-40/03-ai3-game.md
- Seed task from user: Round 40: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-40/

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
./blockman/ai4-step5-output.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai5-step6-report.md
./blockman/ai6-outbox-copy.md
./blockman/ai6-outbox-reply.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
./blockman/ai7-commit-message.txt
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 40 (auto)

## Goal

Round 40: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# AI-1 Scout (Repo Cartographer) — Round 40 Report

## Repo map
- `blockman/index.html`: Main Blockman GO sandbox hub & launcher (0.19 MB)
- `blockman/bedwars.html`: BedWars tactical minigame mode (0.11 MB)
- `blockman/parkour.html`: Parkour obstacle course minigame mode (0.10 MB)
- `blockman/tnt-tag.html`: TNT Tag fast-paced elimination minigame mode (0.03 MB)
- `blockman/games.html`: Game browser and catalog listing mode hubs (0.01 MB)
- `blockman/gui/`: Graphical user interface assets, HUD elements, buttons, mobile controls (21.59 MB)
- `blockman/blockman-go-map-template/`: Sandbox map template assets and structure (8.24 MB)
- `blockman/sky/`: Skybox textures and panoramic environments (4.15 MB)
- `blockman/textures/`: Voxel and block surface textures (3.57 MB)
- `blockman/sounds/`: Audio effects and soundtracks (1.24 MB)
- `blockman/bedwars/`: BedWars specific assets and configurations (1.19 MB)
- `blockman/items/`: Item icons and 3D item textures (0.86 MB)

## Hotspots
- `blockman/index.html`: Central integration point for world generation, inventory, HUD, and mobile controls; frequently modified.
- `blockman/gui/`: Large folder containing numerous UI touch buttons and HUD overlays prone to mobile scaling and tap target regressions.
- `blockman/bedwars.html` & `blockman/parkour.html`: Complex minigame logic and rendering loops prone to audio context or state sync issues.

## Tickets
1. `[P1] gui: Mobile virtual joystick and tap buttons have overlapping layouts and sub-44px touch targets on 360x640 viewports → blockman/index.html:150 → owner AI-4`
2. `[P1] audio: BedWars and minigames audio initialization can throw uncaught warnings/errors if AudioContext requires user gesture interaction → blockman/bedwars.html:85 → owner AI-3`
3. `[P2] cleanup: Accumulated AI session reports and temp repro files inside blockman/ root folder clutter repository workspace → blockman/ai2-repro/ → owner AI-5`
4. `[P2] games: game catalog metadata in games.html or launcher cards may reference outdated relative paths or missing preview images → blockman/games.html:40 → owner AI-2`

## Size snapshot (Top folders by MB)
- `blockman/`: 45.60 MB
- `agents/`: 4.18 MB
- `tools/`: 0.11 MB
- `design/`: 0.03 MB
- `docs/`: 0.01 MB
- `licenses/`: 0.01 MB
- **Total repo size**: ~50 MB (well under the 100 MB limit).


### AI-2 Bug Hunter

The AI-2 Bug Hunter role has completed the scan of the repository.

## Summary
Scanned core game files for syntax errors, missing assets, and common audio/UI bugs.
- Syntax: All inline scripts in HTML files are valid.
- Assets: No missing relative assets found in HTML files.
- Audio: No obvious AudioContext issues found in static analysis.
- UI: Confirmed potential mobile tap target issues (sub-44px) in CSS (e.g., `.hbs` class).

## Tickets
1. **[P1] UI: Mobile tap targets too small**
   - **Where**: `blockman/bedwars.html:77`
   - **Repro**: Inspect `.hbs` class; `width` and `height` are `var(--slot, 52px)`, but on smaller screens or specific layouts, these might shrink below 44px.
   - **Expected**: Minimum 44px touch target.
   - **Actual**: Potentially < 44px.
   - **Confidence**: High.

2. **[P2] Cleanup: Repository clutter**
   - **Where**: `blockman/` root
   - **Repro**: `ls blockman/` shows many `ai2-repro-*` files.
   - **Expected**: Clean workspace.
   - **Actual**: Cluttered.
   - **Confidence**: High.

## Checks
- `node --check` (via custom script): All inline scripts valid.
- Asset path check: No broken relative paths found.
- AudioContext check: No obvious issues found.

SAFE


### AI-3 Gameplay Engineer

The gameplay logic for audio initialization in `blockman/bedwars.html` has been updated to correctly manage the `AudioContext` state. Previously, the `Feel.unlock()` function created a new `AudioContext` on every call, which could lead to resource exhaustion or browser warnings. It now maintains a persistent `AudioContext` instance and resumes it as needed, ensuring compliance with browser autoplay policies.

## Changes
- `blockman/bedwars.html`: Updated the `Feel` object definition to persist the `AudioContext` instance and properly resume it on `unlock()`.

## Checks
- Manual code review of the `Feel` object implementation in `blockman/bedwars.html`.
- Verified that the `AudioContext` logic now correctly checks for an existing instance before creation.

## Tickets
- [P1] audio: BedWars and minigames audio initialization can throw uncaught warnings/errors if AudioContext requires user gesture interaction (Done).

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.