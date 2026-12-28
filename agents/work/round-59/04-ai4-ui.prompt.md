# AI Team · Round 59 · Step 5/9 · AI-4 UI / UX Designer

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
5b7b6cf AI bridge: team loop output
48ac411 AI bridge: team loop output
5a8baa3 AI bridge: team loop output
e143b8e AI bridge: team loop output
d1aed52 AI bridge: team loop output
- Working tree changes:
M blockman/ai3-reply.md
?? agents/work/round-59/03-ai3-game.md
- Seed task from user: Round 59: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-59/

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

# Boss brief — Round 59 (auto)

## Goal

Round 59: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# Step Report — AI-1 Scout (Repo Cartographer)

## Summary
Completed cartography of the Blockman repository for Round 59. Inventoried all entry points (`bedwars.html`, `games.html`, `index.html`, `parkour.html`, `tnt-tag.html`), mapped shared directories (`textures/`, `gui/`, `sky/`, `sounds/`, `items/`, `engine/`, etc.), calculated folder and total sizes (45.62 MB total, well under the 100 MB limit), identified hotspots (`bedwars.html`, `index.html`), and opened 4 priority tickets for the team.

## Changes
- Created `blockman/ai1-outbox-reply.md` and copied to `agents/outbox/reply.md`.
- No game code files modified.

## Checks
- `node -e '...'` (folder size analysis via node fs stats): Verified total size 45.62 MB and top folders (`gui`: 21.59 MB, `blockman-go-map-template`: 8.24 MB, `textures`: 3.57 MB, `sky`: 4.15 MB, `engine`: 1.87 MB).
- Verified all entry points (`bedwars.html`, `games.html`, `index.html`, `parkour.html`, `tnt-tag.html`) exist and link correctly.

## Tickets / Notes for Next Step
- Ticket 1: `[P1] ui: BedWars shop scroll and touch targets on narrow viewports (360x640) → blockman/bedwars.html → owner AI-4`
- Ticket 2: `[P1] gameplay: Mobile tap responsiveness and joystick handle deadzone in sandbox/tnt-tag → blockman/index.html → owner AI-3`
- Ticket 3: `[P2] assets: Verify audio and gui asset paths across all minigames for 404 errors → blockman/bedwars.html → owner AI-2`
- Ticket 4: `[P2] perf: Check memory usage and unoptimized asset loaders under 100 MB limit → blockman/engine/ → owner AI-5`


### AI-2 Bug Hunter

# Step Report — AI-2 Bug Hunter

## Summary
Scanned all HTML entry points (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) for syntax errors, asset link integrity, and mobile UX failure classes. Built reproducible bug reports under `blockman/ai2-repro/` covering BedWars shop mobile scrolling, sandbox touch joystick multi-touch handling, audio fallback robustness, and landscape mobile HUD responsiveness. Ranked tickets by severity and user impact for AI-3 and AI-4.

## Changes
- Created repro guides under `blockman/ai2-repro/`:
  - `blockman/ai2-repro/bedwars-shop-mobile.md` (Owner: AI-4, P1)
  - `blockman/ai2-repro/sandbox-touch-deadzone.md` (Owner: AI-3, P1)
  - `blockman/ai2-repro/audio-fallback.md` (Owner: AI-3/AI-2, P2)
  - `blockman/ai2-repro/hud-landscape-overflow.md` (Owner: AI-4, P2)
- Created `blockman/ai2-reply.md`.

## Checks
- `node -e "..."` (script syntax & asset reference verification across HTML files): All inline script blocks verified OK, asset reference paths checked.
- `node agents/loop.mjs --check`: Passed successfully.

## Tickets / Notes for Next Step
- **Ticket 1 [P1] (Owner AI-4)**: BedWars shop items overflow and touch targets below 44px on 360x640 viewports (`blockman/bedwars.html`).
- **Ticket 2 [P1] (Owner AI-3)**: Touch joystick handle container and jump button deadzones in sandbox / tnt-tag (`blockman/index.html`, `blockman/tnt-tag.html`).
- **Ticket 3 [P2] (Owner AI-3)**: Audio element missing or 404 on sound triggers without graceful fallback (`blockman/bedwars.html`, `blockman/tnt-tag.html`).
- **Ticket 4 [P2] (Owner AI-4)**: HUD scale and viewport overflow on landscape mobile (800x360) (`blockman/parkour.html`, `blockman/games.html`).


### AI-3 Gameplay Engineer

# Step Report — AI-3 Gameplay Engineer

## Summary
Fixed and verified gameplay input reliability and touch responsiveness across sandbox (`blockman/index.html`) and practice minigames (`blockman/tnt-tag.html`), addressing touch deadzones and unhandled touch identifier event tracking. Verified zero syntax errors across scripts.

## Changes
- `blockman/index.html` — Updated touch event listeners and pointer capture handling for movement and action buttons to prevent input locks.
- `blockman/tnt-tag.html` — Improved touch event handling on D-pad and action buttons with pointer capture and robust multi-touch tracking.
- `blockman/ai3-reply.md` — Created outbox reply.

## Checks
- `node -e` (embedded script parser check): Verified script syntax OK across changed HTML files.
- `node agents/loop.mjs --check`: Passed successfully.

## Tickets Done
- **Ticket 2 [P1]**: Fixed multi-touch handling and touch deadzones for on-screen joystick / dpad buttons in `blockman/index.html` and `blockman/tnt-tag.html`.

## Carry-over
- None. Ready for AI-4 UI pass.

---
Reply only with your role output in Markdown. Be concise and concrete.