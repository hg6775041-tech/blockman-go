# AI Team · Round 101 · Step 4/9 · AI-3 Gameplay Engineer

Owner: **Agent 3**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-3 — Gameplay Engineer

Fix gameplay/logic bugs and small features approved by the boss. Work in small
diffs. Preserve every working system. Do not change UI layout (that is AI-4).

## Scope

- `blockman/index.html` (main sandbox: world, blocks, inventory, trees, save)
- `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html`
- Shared data: `blockman/recipes/`, `blockman/settings/`, `blockman/lang/`

## Rules

- Read the relevant code first. Edit existing files before creating new ones.
- No fake features. If a control exists, it must do real work.
- Keep the 100 MB budget and the "no lag" goal: avoid per-frame allocations,
  cap loops, reuse objects.
- Check with `node --check` on any changed JS/HTML script block.

## Output

- `Tickets done` — id + what changed.
- `Files changed` — list.
- `How verified` — command/test output (or say "not verified").
- `Carry-over` — anything left.


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
8159d253 AI bridge: team loop output
bbeb8552 AI bridge: team loop output
168c1ea7 AI bridge: team loop output
6b92a0c2 AI bridge: team loop output
7a3ac409 AI bridge: team loop output
- Working tree changes:
M blockman/ai2-outbox-reply.md
?? agents/work/round-101/02-ai2-bug.md
?? agents/work/round-101/ai2-repro/
- Seed task from user: Round 101: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-101/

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
./blockman/ai4-reply.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 101 (auto)

## Goal

Round 101: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# AI-1 Scout Report — Round 101

## Summary
Completed repository mapping, asset size analysis, link/reference check, and generated tickets for the team as AI-1 Scout.

## Changes
- Created `blockman/ai1-outbox-reply.md` with repo map, hotspot analysis, tickets, and size snapshot.

## Checks
- `node --version`: v20.20.2
- `git status --short` checked.
- Link check script run successfully (`ai1-check-all-links.js`).
- Folder sizes measured via `du -sh blockman/*`.

## Repo Map
- `blockman/index.html` — Main landing / launcher.
- `blockman/games.html` — Game mode hub.
- `blockman/bedwars.html` — BedWars minigame.
- `blockman/parkour.html` — Parkour minigame.
- `blockman/tnt-tag.html` — TNT Tag minigame.
- `blockman/textures/`, `gui/`, `items/`, `sky/`, `sounds/`, `engine/`, `blockman-go-map-template/` — Asset & engine subdirectories.

## Hotspots
1. `blockman/gui/` (~23M) and `blockman/blockman-go-map-template/` (~30M).
2. `BlockWorldGO.html` / `BlockWorldGO-Android13.html` query parameter links (`download/BlockWorldGO.apk?v=22`).

## Tickets
1. [P1] games: Missing or outdated APK download links in landing pages → `BlockWorldGO.html:45` → owner AI-3
2. [P2] gui: Heavy asset folder size in `blockman/gui` approaching optimization limits → `blockman/gui/` → owner AI-5
3. [P1] bedwars: Check for unhandled audio/shop UI assets in BedWars mode → `blockman/bedwars.html` → owner AI-3
4. [P2] mobile: Ensure tap targets on mobile viewports meet 44px minimum → `blockman/games.html` → owner AI-4

## Size Snapshot
1. `blockman/blockman-go-map-template` (~30M)
2. `blockman/gui` (~23M)
3. `blockman/textures` (~5.5M)
4. `blockman/sky` (~4.2M)
5. `blockman/engine` (~2.1M)


### AI-2 Bug Hunter

# AI-2 Bug Hunter Report — Round 101

## Summary
Scanned HTML files for script syntax errors, asset references, and mobile layout / tap targets. Generated minimal bug repro files under `agents/work/round-101/ai2-repro/`.

## Changes
- Created repro documentation in `agents/work/round-101/ai2-repro/` (`missing-json-index.md`, `mobile-tap-target.md`, `bedwars-shop-assets.md`).
- Saved outbox reply in `blockman/ai2-outbox-reply.md`.

## Checks
- Script syntax checks via Node function parsing: OK across all HTML files.
- Asset scan run via custom Node scripts (`blockman/ai2-scan.js`).

## Tickets
1. [P1] Missing local JSON assets (`players.json`, `blocks.json`) referenced with absolute paths in `index.html` → `blockman/index.html` → Owner: AI-3
2. [P2] Mobile tap targets below 44px in game hub and minigames → `blockman/games.html` & `blockman/bedwars.html` → Owner: AI-4
3. [P2] BedWars shop item icon / asset fallbacks → `blockman/bedwars.html` → Owner: AI-3

---
Reply only with your role output in Markdown. Be concise and concrete.