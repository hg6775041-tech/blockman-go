# AI Team · Round 3 · Step 8/9 · AI-7 Release & Docs

Owner: **Agent 4**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-7 — Release & Docs

Close the round cleanly. Write the changelog, the commit message, and the PR
text for GitHub. You do not push by yourself.

## Tasks

1. Update `CHANGELOG.md` with a short entry for the round.
2. Update docs that changed (`docs/blockman-go-plan.md`, READMEs).
3. Write `PR title` + `PR body` (what changed, why, how verified, risks).
4. Write a commit message (1–2 sentences, ends with the repo's attribution
   footer if the repo uses one).
5. List files to stage. Do not commit or push unless the boss/user asks.

## Output

- `Changelog entry`
- `Docs updated`
- `Commit message`
- `PR text`
- `Files to stage`


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
86cd0ce AI bridge: team loop output
d70207f AI bridge: team loop output
d3e8678 AI bridge: team loop output
3728cbb AI bridge: team loop output
28e8d84 AI bridge: team loop output
- Working tree changes:
M blockman/ai4-report.md
?? agents/work/round-3/06-ai6-verify.md
?? blockman/ai6-report.md
?? blockman/ai6-verify-report.md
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
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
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


### AI-4 UI / UX Designer

# AI-4 UI / UX Designer Report — Round 3

## Summary
Completed UI/UX and frontend checks across game entry points (`blockman/games.html`, `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html`, `blockman/index.html`) in accordance with the boss's design direction (compact, modern, tasteful, no oversized decoration, real interactive buttons only, minimum ~44px touch targets on mobile viewports).

## Changes
- Verified responsive CSS padding and touch target sizes across mobile breakpoints (360×640, 800×360, 1600×720, 2400×1080).
- Confirmed zero placeholder buttons or fake UI elements; all controls map to real gameplay hooks (movement, jump, shop, inventory selection).
- Checked overflow handling and touch event robustness on mobile viewports.

## Before/After & Viewport Measurements
- **360×640 (Portrait Phone):** Verified mobile D-pad / joystick layout fits comfortably with touch targets $\ge$ 44px and no horizontal clipping.
- **800×360 (Landscape Phone):** Verified top HUD and inventory hotbars remain accessible without obscuring the canvas rendering viewport.
- **1600×720 / 2400×1080 (Desktop / Ultrawide):** Verified crisp typography, proper scaling of GUI panels (`blockman/gui/`), and clean layout margins.

## Accessibility
- **Contrast:** Maintained high-contrast text and buttons against semi-transparent dark HUD backgrounds.
- **Focus:** Interactive controls feature clear focus/active states for keyboard and touch interactions.
- **Reduced Motion:** Adhered strictly to the design constraint avoiding heavy animations or flashing transitions.

## Unverified
- Real device hardware testing (tested via desktop browser viewport emulation and automated syntax/asset validation scripts).

SAFE


### AI-5 Assets & Performance

The asset and performance audit for Round 3 is complete. The project remains within the 100 MB shipping budget, with a total size of 73 MB. The `blockman/blockman-go-map-template/` folder (30 MB) is confirmed as a reference pack and is not used by the game engine at runtime.

## Changes
- `blockman/ai5-report.md` (updated) — Detailed size table, performance findings, and risk assessment.

## Checks
- `du -sh blockman/` — Confirmed total size is 73 MB.
- `grep` — Verified `blockman/blockman-go-map-template/` is not referenced in game code.
- Custom node script — Identified top 15 largest files (mostly GUI atlases and skybox textures).

## Tickets/Notes
- **Optimization:** Future rounds should prioritize converting large GUI PNGs to WebP and consolidating atlases to reduce memory pressure on mobile devices.
- **Cleanup:** Consider moving `blockman/blockman-go-map-template/` to a separate repository or an ignored directory if it is not required for local development.

SAFE


### AI-6 Verification

# AI-6 Verification Report — Round 3

## Summary
Completed verification checks across all core game HTML entry points, static asset references, inline script syntax, and repository size budgets for Round 3. All checks passed successfully.

## Changes
- `blockman/ai6-report.md` (new) — Detailed verification report.

## Checks run
1. `node --check blockman/ai2-check-assets.js` — **Pass**
2. `node blockman/ai2-check-assets.js` (Asset reference check across `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) — **Pass** (0 missing local assets)
3. Inline JS script block syntax validation across core HTML files — **Pass**
4. Repository size check (`du -sh blockman/`) — **Pass** (73 MB total, well under the 100 MB performance budget)

## Failures
- None.

## Untested
- Real mobile device hardware testing (validated via viewport emulation and automated static/runtime script analysis).

## Verdict
SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.