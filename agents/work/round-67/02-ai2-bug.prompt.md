# AI Team · Round 67 · Step 3/9 · AI-2 Bug Hunter

Owner: **Agent 2**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-2 — Bug Hunter

Find real bugs and prove them. Prefer a repeatable repro over a guess. Do not
rewrite features; hand fixes to AI-3 (gameplay) or AI-4 (UI).

## Tasks

1. Read AI-1's repo map and the boss's brief for scope.
2. Scan for common failure classes:
   - JS syntax/runtime errors (`node --check` on extracted scripts, browser
     console errors on load).
   - Null/undefined access, wrong variable names, off-by-one in loops.
   - Broken asset paths (404), missing files, case mismatch.
   - UI that lies (button with no handler, counter that never changes).
   - State bugs: save/load, inventory count, timers, cooldowns.
   - Mobile: touch input conflicts, viewport overflow.
3. For each bug, write a minimal repro (steps or a small script) under
   `agents/work/round-N/ai2-repro/`.
4. Rank by user impact. Max 5 tickets.

## Output

For each bug:
- `Title`, `Severity` (P0–P2), `Owner` (AI-3/AI-4/AI-5)
- `Where` — `file:line`
- `Repro` — exact steps or command
- `Expected` vs `Actual`
- `Confidence` — high/medium/low


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
f30a42d0 AI bridge: team loop output
1e6e5f1a AI bridge: team loop output
ff4f335c AI bridge: team loop output
c58e7f18 AI bridge: team loop output
2511b1e0 AI bridge: team loop output
- Working tree changes:
?? agents/work/round-67/01-ai1-scout.md
- Seed task from user: Round 67: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-67/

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

# Boss brief — Round 67 (auto)

## Goal

Round 67: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# AI-1 Scout Report — Repo Cartographer (Round 67)

## Repo Map

- `./blockman/index.html` (0.19 MB) — Main hub / landing page / game selector.
- `./blockman/games.html` (0.01 MB) — Game directory / list view.
- `./blockman/bedwars.html` (0.11 MB) — BedWars multiplayer/sandbox gameplay mode.
- `./blockman/tnt-tag.html` (0.03 MB) — TNT Tag fast-paced mini-game mode.
- `./blockman/parkour.html` (0.10 MB) — Parkour obstacle course mini-game mode.
- `./blockman/gui/` (21.59 MB) — Graphical user interface assets, buttons, icons, HUDs.
- `./blockman/blockman-go-map-template/` (8.24 MB) — Map templates and world data.
- `./blockman/sky/` (4.15 MB) — Skybox textures and cubemaps.
- `./blockman/textures/` (3.57 MB) — Minecraft-style voxel block textures.
- `./blockman/engine/` (1.87 MB) — Core game engine scripts, physics, rendering helpers.
- `./blockman/sounds/` (1.24 MB) — Audio effects and ambient sounds.
- `./blockman/bedwars/` (1.19 MB) — BedWars mode specific assets and logic.
- `./blockman/items/` (0.86 MB) — Item icons and models.
- `./blockman/lang/` (0.62 MB) — Localization / translation strings.
- `./blockman/three.min.js` (0.58 MB) — Three.js rendering library.
- `./blockman/settings/` (0.29 MB) — Game settings and configuration schemas.
- `./blockman/textures-bg/` (0.28 MB) — Background textures.
- `./blockman/models/` (0.13 MB) — 3D model files (GLTF/OBJ).
- `./blockman/recipes/` (0.13 MB) — Crafting recipes.
- `./blockman/hotbar/` (0.09 MB) — Inventory and hotbar UI elements.
- `./blockman/fonts/` (0.06 MB) — Bitmap and web fonts.

## Hotspots

1. **`blockman/bedwars.html` & `blockman/bedwars/`** — Complex state management, audio/shop loading, and mobile touch controls prone to regressions under different viewports.
2. **`blockman/index.html`** — Central hub linking to all game modes; vulnerable to broken relative links or unhandled assets if sub-pages change paths.
3. **Accumulated Agent Reports (`blockman/ai*-*.md`)** — Dozens of temporary markdown reports and repro scripts left in `blockman/` folder cluttering the workspace and workspace search indices.

## Tickets

1. `[P1] clutter: Accumulation of dozens of temporary AI report/repro files in blockman/ root directory → blockman/ai*-*.md → owner AI-5`
2. `[P2] gui: Ensure all mobile touch targets and buttons across index.html, bedwars.html, tnt-tag.html, parkour.html meet the 44px minimum tap target rule → blockman/*.html → owner AI-4`
3. `[P2] docs: Verify all navigation links in games.html and index.html point to valid existing HTML entry points without 404s → blockman/games.html → owner AI-2`

## Size Snapshot (Top Folders by MB)

- `.git`: 29.75 MB
- `blockman`: 45.65 MB (Sub-folders: `gui` 21.59 MB, `blockman-go-map-template` 8.24 MB, `sky` 4.15 MB, `textures` 3.57 MB, `engine` 1.87 MB, `sounds` 1.24 MB, `bedwars` 1.19 MB)
- `agents`: 6.88 MB

---
SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.