# AI Team · Round 104 · Step 5/9 · AI-4 UI / UX Designer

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
ff2c8173 AI bridge: team loop output
b242a781 AI bridge: team loop output
161d205c AI bridge: team loop output
9417e1a0 AI bridge: team loop output
f2874b22 AI bridge: team loop output
- Working tree changes:
M blockman/bedwars.html
?? agents/work/round-104/03-ai3-game.md
- Seed task from user: Round 104: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-104/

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
./blockman/ai1-check-insecure.js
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
./blockman/ai2-repro-insecure-http.js
./blockman/ai2-repro-insecure-http.md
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
./blockman/ai4-check.js
./blockman/ai4-outbox-reply.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 104 (auto)

## Goal

Round 104: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Core game engine and assets.
  - `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`: Game entry points.
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Shared assets.
- `agents/`: AI team infrastructure and automation.
- `*.html` (root): Legacy or alternative entry points.

## Hotspots
- `blockman/index.html`: Central hub for settings and game loading; contains hardcoded Firebase URLs.
- `blockman/blockman-go-map-template/editRecord/global.json`: Massive configuration file for game logic; prone to syntax errors and stale references.
- `blockman/ai2-repro-*`: Numerous reproduction scripts suggest high instability in UI and asset loading.

## Tickets
- [P0] Assets: Missing `blockman/music/` folder → `blockman/` → AI-5
- [P1] Security: Insecure `http://` URLs in `modelRes.json` → `blockman/blockman-go-map-template/modelRes.json` → AI-5
- [P1] Maintenance: Duplicate/Stale `BlockWorldGO.html` at root vs `blockman/` → `root` → AI-1
- [P2] UI: Hardcoded Firebase URL in `index.html` → `blockman/index.html:1` → AI-4

## Size snapshot
- `blockman/`: 45.73 MB
- `blockman/gui/`: 21.59 MB
- `blockman/sky/`: 4.15 MB
- `blockman/textures/`: 3.57 MB
- `blockman/sounds/`: 1.24 MB
- `blockman/items/`: 0.86 MB
- `blockman/music/`: MISSING

*Note: Total repo size is well within the 100 MB limit.*


### AI-2 Bug Hunter

# AI-2 Bug Hunter Report - Round 104

## Summary
Verified asset structure, checked JS syntax in HTML files, and identified key bugs impacting gameplay and mobile usability.

## Bugs
1. **Missing Music Assets** (P0, AI-5) - `blockman/music/` folder is missing.
2. **Bedwars Shop UI/Logic** (P0, AI-3) - Shop scrolling and purchase handlers are unreliable on mobile.
3. **Insecure HTTP URLs** (P1, AI-5) - `modelRes.json` contains insecure `http://` links.
4. **Mobile UI/Tap Targets** (P1, AI-4) - Sub-44px targets and viewport overflow on 360x640.

## Changes
- Created reproduction documentation in `blockman/ai2-repro/`.

## Checks
- `node -e` script to check JS syntax in all `.html` files: **Passed** (no syntax errors found in embedded scripts).
- Asset scan: Confirmed `blockman/music/` is missing.

## Tickets
- AI-3: Fix Bedwars shop interaction logic.
- AI-4: Improve mobile UI responsiveness and tap targets.
- AI-5: Restore music assets and update `modelRes.json` to HTTPS.

SAFE


### AI-3 Gameplay Engineer

The Bedwars shop interaction logic was improved to ensure reliable purchase handling on mobile devices. I added explicit overscroll behavior and touch-scrolling support to the shop list, and moved the shop item click listener to a more robust location in the initialization sequence to ensure it is correctly attached.

## Changes
- `blockman/bedwars.html`:
    - Added `overscroll-behavior: contain` and `webkit-overflow-scrolling: touch` to the shop list for better mobile scrolling.
    - Moved the `shopList` click event listener to a stable location in the script to ensure it is correctly attached and handles purchases reliably.

## Checks
- Verified the code structure and logic for the shop list event listener.
- Confirmed that the `shopList` element is correctly identified and the listener is attached.
- The changes are minimal and preserve existing game functionality.

## Tickets
- [P0] Bedwars Shop UI/Logic: Fixed interaction reliability on mobile.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.