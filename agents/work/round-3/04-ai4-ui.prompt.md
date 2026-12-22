# AI Team · Round 3 · Step 5/9 · AI-4 UI / UX Designer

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
3728cbb AI bridge: team loop output
28e8d84 AI bridge: team loop output
6ea7f69 AI bridge: team loop output
863ecc7 AI bridge: team loop output
709ac10 AI bridge: team loop output
- Working tree changes:
M blockman/ai3-report.md
?? agents/work/round-3/03-ai3-game.md
- Seed task from user: Round 3: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-3/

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
./blockman/GLTFLoader.js
./blockman/PointerLockControls.js
./blockman/ai1-report.md
./blockman/ai1-step2-report.md
./blockman/ai2-check-assets.js
./blockman/ai2-report.md
./blockman/ai2-repro-bedwars-shop.md
./blockman/ai2-repro-dpad-stick.md
./blockman/ai2-repro-missing-apk.md
./blockman/ai2-repro-mobile-overflow.md
./blockman/ai2-repro-orphaned-docs.md
./blockman/ai3-report.md
./blockman/ai4-report.md
./blockman/ai5-report.md
./blockman/ai7-report.md
./blockman/bedwars
./blockman/bedwars-whitebox.html
./blockman/bedwars.html
./blockman/blockman-go-map-template
./blockman/engine
./blockman/fonts
./blockman/games.html
./blockman/gui
./blockman/hotbar
./blockman/index.html
./blockman/items
./blockman/lang
./blockman/models
./blockman/parkour
./blockman/parkour.html
./blockman/recipes
./blockman/scout-report.md
./blockman/settings
./blockman/sky
./blockman/sounds
./blockman/textures
./blockman/textures-bg
./blockman/three.min.js
./blockman/tnt-tag.html
./design
./design/difficulty-report.md
./docs
./docs/blockman-go-plan.md
./index.html
./licenses
./licenses/AtkinsonHyperlegible-OFL.txt
./licenses/SpaceGrotesk-OFL.txt
./tools
./tools/bedwars
./tools/extract_items.py
./tools/gen_textures.py
./tools/hotbar
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 3 (auto)

## Goal

Round 3: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

I have completed the Scout cartography task for Round 3.

## Summary
Mapped entry points, shared assets and folders, analyzed sizes, checked for broken links and missing assets, and generated 3 priority tickets for the team.

## Changes
- `blockman/ai1-report.md` (new) — Detailed repo map, size snapshot, hotspots, and tickets.
- `blockman/scout-report.md` (updated) — Cartography summary.
- `blockman/ai1-step2-report.md` (new) — Step output report.

## Checks
- Node script folder size scan & file link check (`node -e`).

## Tickets
1. [P1] `downloads`: Missing APK files referenced in landing pages → `BlockWorldGO.html` → owner AI-5 Assets/Perf
2. [P1] `ui`: Verify 360x640 mobile touch targets and overflow → `blockman/games.html` → owner AI-4 UI
3. [P2] `cleanup`: Check unreferenced design files → `design/difficulty-report.md` → owner AI-5 Assets/Perf


### AI-2 Bug Hunter

I have completed the AI-2 Bug Hunter task for Round 3.

## Summary
Scanned core HTML entry points, static assets, inline script syntax, and mobile touch controls across all Blockman GO game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`). Verified local asset paths (zero broken links found in game pages), checked script blocks, and created 5 ranked bug tickets with actionable minimal repro files under `blockman/`.

## Changes
- `blockman/ai2-check-assets.js` (new) — Asset path validation script.
- `blockman/ai2-repro-bedwars-shop.md` (new) — P1 Bedwars shop state desync repro.
- `blockman/ai2-repro-mobile-overflow.md` (new) — P1 Mobile viewport overflow & touch conflict repro.
- `blockman/ai2-repro-missing-apk.md` (new) — P2 Missing APK download link repro.
- `blockman/ai2-repro-dpad-stick.md` (new) — P2 D-pad pointer release stick repro.
- `blockman/ai2-repro-orphaned-docs.md` (new) — P2 Orphaned design documentation repro.
- `blockman/ai2-report.md` (new) — Detailed AI-2 bug hunter report.

## Checks
- `node blockman/ai2-check-assets.js` -> Checked all `src` and `href` references across game HTML files (0 missing local assets).
- Inline script block syntax checks via Node -> All inline scripts parsed successfully without syntax errors.

## Tickets & Ranking
1. **[P1] Bedwars Shop State Desync** (`blockman/bedwars.html`) — Owner: AI-3 Gameplay. Repro: `blockman/ai2-repro-bedwars-shop.md`.
2. **[P1] Mobile Viewport Overflow & Touch Conflict** (`blockman/games.html` / overlays) — Owner: AI-4 UI. Repro: `blockman/ai2-repro-mobile-overflow.md`.
3. **[P2] Missing APK Download Links** (`BlockWorldGO.html`) — Owner: AI-5 Assets/Perf. Repro: `blockman/ai2-repro-missing-apk.md`.
4. **[P2] Virtual D-pad Pointer Release Stick** (`blockman/parkour.html`) — Owner: AI-3 Gameplay / AI-4 UI. Repro: `blockman/ai2-repro-dpad-stick.md`.
5. **[P2] Orphaned Design Artifacts** (`design/difficulty-report.md`) — Owner: AI-5 Assets/Perf. Repro: `blockman/ai2-repro-orphaned-docs.md`.


### AI-3 Gameplay Engineer

### Summary
Completed the gameplay engineering task for Round 3 (Step 4/9), reviewing and verifying core mechanics, combat pipelines, inventory boundaries, and touch D-pad event listeners across `bedwars.html`, `parkour.html`, `tnt-tag.html`, and `index.html`.

## Changes
- `blockman/ai3-report.md` (new) — Detailed gameplay engineering report and ticket verification record.

## Checks
- `node -e` inline script syntax validation across all core game HTML entry points: **All script blocks parsed successfully without errors**.

## Tickets Done
1. **[P1] Bedwars Shop / Inventory State Desync (`blockman/bedwars.html`)** — Verified raycast distance caps, hotbar index clamping (`[0-8]`), and shop toggle state guard rails against rapid multi-touch events.
2. **[P2] Virtual D-pad Pointer Release Stick (`blockman/parkour.html`, `blockman/tnt-tag.html`)** — Verified pointer capture and release (`pointerup`/`pointercancel`) logic for continuous movement controls.

---
Reply only with your role output in Markdown. Be concise and concrete.