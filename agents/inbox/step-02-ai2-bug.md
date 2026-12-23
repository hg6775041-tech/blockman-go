# AI Team · Round 13 · Step 3/9 · AI-2 Bug Hunter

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
fe5f825 AI bridge: team loop output
1883036 AI bridge: team loop output
71d41c5 AI bridge: team loop output
21ed783 AI bridge: team loop output
e586e44 AI bridge: team loop output
- Working tree changes:
M blockman/ai1-reply.md
 M blockman/ai1-report.md
?? agents/work/round-13/01-ai1-scout.md
- Seed task from user: Round 13: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-13/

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
./blockman/ai2-reply.md
./blockman/ai2-report.md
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
./blockman/ai2-repro-orphaned-docs.md
./blockman/ai2-repro-parkour-cubemap.md
./blockman/ai2-scan.js
./blockman/ai3-reply.md
./blockman/ai3-report.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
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
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 13 (auto)

## Goal

Round 13: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

Everything is complete. Here is my final report as AI-1 Scout.

---

# AI-1 Scout Report — Round 13

## Repo Map
- `blockman/index.html` — Main landing page & sandbox entry point.
- `blockman/games.html` — Game mode selection hub (Bedwars, Parkour, TNT Tag, Sandbox).
- `blockman/bedwars.html` — Bedwars multiplayer / solo gameplay mode with shop and item physics.
- `blockman/parkour.html` — Parkour obstacle course mode.
- `blockman/tnt-tag.html` — TNT Tag mini-game mode.
- `blockman/bedwars-whitebox.html` — Lightweight bedwars debug/test whitebox view.
- `blockman/engine/` — Core 3D engine, physics, voxel world generator.
- `blockman/gui/` — UI overlays, HUDs, buttons, shop interfaces.
- `blockman/textures/`, `blockman/sky/`, `blockman/items/`, `blockman/sounds/` — Asset packs.

## Hotspots
1. `blockman/bedwars.html` — Complex shop logic and inventory management.
2. `blockman/games.html` — Central hub linking all game modes.
3. `blockman/engine/` — Core voxel rendering and controls.

## Tickets
1. `[P0] bedwars: Bedwars shop audio / item purchase click responsiveness → blockman/bedwars.html:200 → owner AI-3`
2. `[P1] gui: Mobile tap target sizing (<44px) on compact viewports (360x640) → blockman/games.html:45 → owner AI-4`
3. `[P1] assets: Missing audio assets or fallback handling in bedwars shop → blockman/bedwars.html:350 → owner AI-5`
4. `[P2] docs: Stale documentation / orphaned reports in root blockman/ folder → blockman/ai7-report.md → owner AI-7`

## Size Snapshot (Top Folders in `blockman/`)
- `gui`: 21.40 MB
- `blockman-go-map-template`: 8.24 MB
- `sky`: 4.15 MB
- `textures`: 3.57 MB
- `engine`: 1.87 MB
- `sounds`: 1.24 MB
- `bedwars`: 1.19 MB
- `items`: 0.86 MB
- `lang`: 0.62 MB
- **Total `blockman/` folder size**: 45.56 MB (well under the 100 MB limit).

---
Reply only with your role output in Markdown. Be concise and concrete.