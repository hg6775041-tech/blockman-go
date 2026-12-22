# AI Team · Round 8 · Step 3/9 · AI-2 Bug Hunter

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
7ad8766 AI bridge: team loop output
0e85672 AI bridge: team loop output
457849c AI bridge: team loop output
e2b3eca AI bridge: team loop output
43ac94d AI bridge: team loop output
- Working tree changes:
?? agents/work/round-8/01-ai1-scout.md
- Seed task from user: Round 8: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-8/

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
./blockman/ai3-report.md
./blockman/ai4-report.md
./blockman/ai5-report.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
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
./blockman/tnt-tag.html
./design
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 8 (auto)

## Goal

Round 8: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# Repo map
- `blockman/`: Main game directory.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `gui/`: UI assets (23MB).
  - `textures/`: Block/world textures (5.5MB).
  - `engine/`: Core logic (2.1MB).
  - `blockman-go-map-template/`: Map data (30MB).

# Hotspots
- `blockman/gui/`: Largest asset folder, likely source of mobile layout issues.
- `blockman/blockman-go-map-template/`: Largest folder, potential performance bottleneck.
- `blockman/games.html`: Central navigation hub; needs verification for broken links.

# Tickets
- [P1] UI: `blockman/gui/` assets are large (23MB); investigate if they are optimized for mobile. → `blockman/gui/` → AI-5
- [P2] Gameplay: `blockman-go-map-template/` contains `.bts` files with TODOs; verify if these are active logic. → `blockman/blockman-go-map-template/` → AI-3
- [P2] Assets: `blockman/textures/` has 878 files; check for unused assets. → `blockman/textures/` → AI-5

# Size snapshot
1. `blockman/blockman-go-map-template/` (30MB)
2. `blockman/gui/` (23MB)
3. `blockman/textures/` (5.5MB)
4. `blockman/sky/` (4.2MB)
5. `blockman/engine/` (2.1MB)

*Note: Total `blockman/` folder size is well within the 100MB limit.*

---
Reply only with your role output in Markdown. Be concise and concrete.