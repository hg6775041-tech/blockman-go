# AI Team · Round 10 · Step 3/9 · AI-2 Bug Hunter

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
20769fa AI bridge: team loop output
9066060 AI bridge: team loop output
246e4e5 AI bridge: team loop output
0eb170b AI bridge: team loop output
2825170 AI bridge: team loop output
- Working tree changes:
?? agents/work/round-10/01-ai1-scout.md
- Seed task from user: Round 10: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-10/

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
./blockman/ai1-reply.md
./blockman/ai1-report.md
./blockman/ai1-step2-report.md
./blockman/ai2-check-assets.js
./blockman/ai2-report.md
./blockman/ai2-repro-bedwars-audio-shop.md
./blockman/ai2-repro-bedwars-audio.md
./blockman/ai2-repro-bedwars-shop-scroll.md
./blockman/ai2-repro-bedwars-shop.md
./blockman/ai2-repro-bedwars-sounds.md
./blockman/ai2-repro-dpad-stick.md
./blockman/ai2-repro-gui-assets.md
./blockman/ai2-repro-missing-apk.md
./blockman/ai2-repro-missing-assets.md
./blockman/ai2-repro-mobile-overflow.md
./blockman/ai2-repro-mobile-tap-targets.md
./blockman/ai2-repro-orphaned-docs.md
./blockman/ai2-scan.js
./blockman/ai3-report.md
./blockman/ai4-report.md
./blockman/ai5-report.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-outbox-reply.md
./blockman/ai7-reply.md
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
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 10 (auto)

## Goal

Round 10: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# AI-1 Scout Report — Round 10 Repo Cartographer

## Repo map
- `blockman/index.html` — Main landing / hub / room browser entry point.
- `blockman/games.html` — Game mode selection menu (BedWars, Parkour, TNT Tag, etc.).
- `blockman/bedwars.html` — BedWars tactical multiplayer / singleplayer mode.
- `blockman/parkour.html` — Parkour jumping challenge mode.
- `blockman/tnt-tag.html` — Fast-paced tag elimination minigame.
- `blockman/bedwars-whitebox.html` — Minimalist whitebox test environment for BedWars logic.
- `blockman/engine/` — Core game engine modules, physics, rendering support.
- `blockman/gui/` — UI assets, imagesets, buttons, and HUD textures (21.40 MB).
- `blockman/textures/` — Block and world voxel textures (3.57 MB).
- `blockman/sky/` — Skyboxes, nebula cubemaps (4.15 MB).
- `blockman/sounds/` — Sound effects and audio clips (1.24 MB).
- `blockman/items/` — Item icons and manifests (0.86 MB).
- `agents/` — AI team workflow runner, states, prompts, and bridge logs.

## Hotspots
- `blockman/gui/` (21.40 MB total, contains many large PNG atlases like `gameloading.png`, `rune.png`, `box.png`) — potential memory and loading bottleneck on mobile viewports.
- `blockman/bedwars.html` & `blockman/bedwars/world.js` — complex gameplay state machine handling shop, sounds, teams, and rendering.
- `blockman/index.html` / `blockman/games.html` — mobile touch responsiveness and overflow handling across various screen aspect ratios.

## Tickets
1. `[P1] gui: Large GUI png assets in blockman/gui/imageset/ (e.g. rune.png 1.45 MB, box.png 1.18 MB) risk mobile memory pressure → blockman/gui/imageset/ → owner AI-5`
2. `[P1] bedwars: Check BedWars shop scrolling and touch tap targets on mobile viewports (360x640) → blockman/bedwars.html → owner AI-4`
3. `[P2] engine: Verify sound initialization and audio context fallback handling in bedwars.html and tnt-tag.html → blockman/bedwars.html → owner AI-3`

## Size snapshot (Top folders by MB)
- `blockman/`: 45.55 MB
- `.git/`: 27.76 MB
- `agents/`: 1.47 MB
- `tools/`: 0.11 MB
- `design/`: 0.03 MB
- `docs/`: 0.01 MB
- `licenses/`: 0.01 MB
- `.github/`: 0.00 MB

---
Reply only with your role output in Markdown. Be concise and concrete.