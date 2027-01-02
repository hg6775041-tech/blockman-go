# AI Team · Round 103 · Step 3/9 · AI-2 Bug Hunter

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
6cdf09dc AI bridge: team loop output
58fc8dc4 AI bridge: team loop output
dee11744 AI bridge: team loop output
7f3477c1 AI bridge: team loop output
0fc4f6c6 AI bridge: team loop output
- Working tree changes:
M blockman/ai1-check-all-links.js
?? agents/work/round-103/01-ai1-scout.md
?? blockman/ai1-check-insecure.js
- Seed task from user: Round 103: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-103/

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
./blockman/ai4-release-reply.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 103 (auto)

## Goal

Round 103: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# Repo Map

- `blockman/`: Main game engine and assets.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Shared assets.
  - `engine/`: Core logic and loaders.
- `agents/`: AI team coordination and task management.

# Hotspots

- `blockman/index.html`: Core sandbox entry point, high complexity.
- `blockman/bedwars.html`: Complex game logic, prone to asset loading issues.
- `blockman/blockman-go-map-template/modelRes.json`: Contains hardcoded insecure `http://` URLs.
- `blockman/three.min.js`: Large dependency, potential performance bottleneck.

# Tickets

- [P1] Assets: `blockman/blockman-go-map-template/modelRes.json` contains insecure `http://` URLs → `blockman/blockman-go-map-template/modelRes.json:1` → owner AI-5
- [P2] Assets: `blockman/three.min.js` is a large dependency (600KB) that should be audited for performance → `blockman/three.min.js` → owner AI-5
- [P2] UI: `blockman/games.html` needs to be verified for mobile responsiveness (tap targets) → `blockman/games.html` → owner AI-4

# Size Snapshot

| Folder | Size |
|---|---|
| blockman/blockman-go-map-template | 30 MB |
| blockman/gui | 23 MB |
| blockman/textures | 5.5 MB |
| blockman/sky | 4.2 MB |
| blockman/engine | 2.1 MB |
| blockman/recipes | 1.8 MB |
| blockman/sounds | 1.5 MB |
| blockman/items | 1.5 MB |
| blockman/bedwars | 1.3 MB |

*Total `blockman/` folder size: ~74 MB.*

---
*Note: Ran `ai1-check-all-links.js` and `ai1-check-insecure.js` to verify asset integrity and security. All local links are valid. Insecure `http://` links identified in `modelRes.json`.*

---
Reply only with your role output in Markdown. Be concise and concrete.