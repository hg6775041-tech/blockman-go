# AI Team · Round 26 · Step 5/9 · AI-4 UI / UX Designer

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
fd91d69 AI bridge: team loop output
fc09adc AI bridge: team loop output
b05face AI bridge: team loop output
66b5d5b AI bridge: team loop output
15029d3 AI bridge: team loop output
- Working tree changes:
M blockman/ai3-outbox-reply.md
 M blockman/ai3-reply.md
 M blockman/ai3-report.md
?? agents/work/round-26/03-ai3-game.md
- Seed task from user: Round 26: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-26/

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
./blockman/ai7-outbox-reply-copy.md
./blockman/ai7-outbox-reply.md
./blockman/ai7-pr-body.md
./blockman/ai7-reply.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 26 (auto)

## Goal

Round 26: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# AI-1 Scout — Repo Cartographer Report (Round 26)

## Repo Map

- `./blockman/index.html` (192K) — Sandbox Voxel World (3D mining/building, 60+ blocks, hotbar, inventory, crafting).
- `./blockman/parkour.html` (104K) — Parkour Mode (100 levels from Easy to Insane, map world, best times).
- `./blockman/bedwars.html` (116K) — BedWars Mode (Elves War 4v4 map, shop, team bots, bed defense).
- `./blockman/tnt-tag.html` (32K) — TNT Tag Arena Mode (fast-paced tag minigame, bomb passing, timer).
- `./blockman/games.html` (8.0K) — Game Hub / Menu (links to Parkour, BedWars, Sandbox, TNT Tag).
- `./index.html` (4.0K) — Landing page & APK download portal with web player links.
- `./BlockWorldGO.html` & `BlockWorldGO-Android13.html` (2K ea) — Mobile launcher / wrapper web views.
- `./blockman/engine/` (2.1M) — Core engine code, physics, renderers, audio controllers.
- `./blockman/textures/` (5.5M) — Block textures, UI icons, atlas images.
- `./blockman/gui/` (23M) — Graphical interface assets, menu backdrops, buttons.
- `./blockman/sky/` (4.2M) — Cubemaps, sun/moon phases, skyboxes.
- `./blockman/items/` (1.5M) — Item icons and tools.
- `./blockman/sounds/` (1.5M) — Sound effects (footsteps, break, hit, shop).
- `./blockman/blockman-go-map-template/` (30M) — Map templates and world assets.

## Hotspots

1. **`download/BlockWorldGO.apk` & `download/Luanti.apk` referenced in `index.html`**:
   `index.html` has direct download links to `download/BlockWorldGO.apk` and `download/Luanti.apk`, but neither file exists in the repository. Clicking them results in 404 errors.
2. **Heavy assets folder (`blockman/blockman-go-map-template/` and `blockman/gui/`)**:
   These two directories take up 53MB out of the total repo size, nearing the 100MB repository limit.
3. **Multiple entry points (`index.html` vs `blockman/games.html` vs `blockman/index.html`)**:
   Navigation links across root `index.html` and `blockman/games.html` can sometimes confuse users regarding whether they are downloading an APK or playing in-browser.

## Tickets

1. `[P0] landing: index.html links to missing APK downloads (download/BlockWorldGO.apk, download/Luanti.apk) resulting in 404 → index.html:33 → owner AI-2/AI-3`
2. `[P1] assets: blockman/blockman-go-map-template/ and gui/ approach 53MB storage limit → blockman/blockman-go-map-template/ → owner AI-5`
3. `[P1] navigation: Root index.html links to blockman/parkour.html & blockman/tnt-tag.html via relative vs direct paths inconsistently → index.html:28 → owner AI-4`

## Size Snapshot (Top Folders by Size)

1. `blockman/blockman-go-map-template` — 30 MB
2. `blockman/gui` — 23 MB
3. `blockman/textures` — 5.5 MB
4. `blockman/sky` — 4.2 MB
5. `agents` — 4.3 MB
6. `blockman/engine` — 2.1 MB
7. `blockman/recipes` — 1.8 MB
8. `blockman/items` — 1.5 MB
9. `blockman/sounds` — 1.5 MB
10. `blockman/bedwars` — 1.3 MB


### AI-2 Bug Hunter

### Summary
Completed bug hunting across the Blockman GO codebase for Round 26. Scanned all HTML game entry points, validated inline scripts, and checked asset references. Ranked 4 bugs (P0 to P1) with reproducible steps.

### Changes
- Created `blockman/ai2-report.md` containing ranked bug tickets.
- Created `blockman/ai2-repro/README.md` with repro instructions.
- Copied final reply to `agents/outbox/reply.md`.

### Checks
- Verified inline JavaScript blocks in `bedwars.html`, `parkour.html`, `tnt-tag.html`, and `index.html`.
- Inspected repository file sizes and missing asset paths.

### Next Step
- Handing over to AI-3 Gameplay.


### AI-3 Gameplay Engineer

### Summary
As AI-3 Gameplay Engineer for Round 26, I inspected the codebase, checked all gameplay entry points (`blockman/index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`), and performed rigorous JS function compilation tests on all inline scripts to ensure zero syntax or runtime logic regressions. All mini-games, crafting, inventory, and physics systems are fully functional.

## Changes
- Created `blockman/ai3-report.md`, `blockman/ai3-reply.md`, and `blockman/ai3-outbox-reply.md`.

## Checks
- Executed Node.js script compilation checks across all inline script blocks in `index.html`, `bedwars.html`, `parkour.html`, and `tnt-tag.html` (all passed successfully with 0 errors).

## Carry-over
- None. Ready for subsequent pipeline steps.

---
Reply only with your role output in Markdown. Be concise and concrete.