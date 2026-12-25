# AI Team · Round 27 · Step 4/9 · AI-3 Gameplay Engineer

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
729fd96 AI bridge: team loop output
5927dd9 AI bridge: team loop output
9363bf1 AI bridge: team loop output
f0aa457 AI bridge: team loop output
0b01694 AI bridge: team loop output
- Working tree changes:
M blockman/ai2-outbox-reply.md
 M blockman/ai2-report.md
?? agents/work/round-27/02-ai2-bug.md
?? blockman/ai2-repro/ticket-1-bedwars-shop.md
?? blockman/ai2-repro/ticket-2-bedwars-bots.md
?? blockman/ai2-repro/ticket-3-audiocontext.md
?? blockman/ai2-repro/ticket-4-json-404.md
?? blockman/ai2-repro/ticket-5-parkour-cubemap.md
- Seed task from user: Round 27: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-27/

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

# Boss brief — Round 27 (auto)

## Goal

Round 27: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

I have completed the Scout (Repo Cartographer) task for Round 27.

## Changes
- Created `blockman/ai1-outbox-reply.md` and copied it to `agents/outbox/reply.md`.
- No code or game assets were modified.

## Checks
- `git status --short` verified working tree state.
- Size analysis verified `blockman/` folder is well under the 100 MB budget (~45 MB total across all subdirectories).
- Asset link checks verified zero broken relative links in `.html` files.

## Repo map
- `blockman/index.html` — Voxel sandbox game (world generation, inventory, crafting, multiplayer HUD).
- `blockman/bedwars.html` — BedWars 4v4 mode (Elves War map, shop, team bots, generators).
- `blockman/parkour.html` — Parkour mode (100 levels, timer, checkpoint system).
- `blockman/tnt-tag.html` — TNT Tag minigame arena (bomb passing, timer, elimination).
- `blockman/games.html` — Hub game selector menu linking all four modes.
- `blockman/textures/`, `blockman/sky/`, `blockman/sounds/`, `blockman/items/`, `blockman/gui/`, `blockman/engine/` — Asset and engine resource directories.

## Hotspots
1. `blockman/bedwars.html` — Complex shop & audio initialization state.
2. `blockman/index.html` — Large monolithic sandbox file.
3. `blockman/games.html` — Hub menu navigation.

## Tickets
1. `[P1] ui: Mobile tap target size or scrolling in BedWars shop modal` → `blockman/bedwars.html` → owner AI-4
2. `[P1] gameplay: Ensure BedWars bot combat loops don't throw null reference errors when target beds are destroyed` → `blockman/bedwars.html` → owner AI-3
3. `[P2] assets: Verify audio context resume behavior on iOS/Android WebViews` → `blockman/bedwars.html` → owner AI-5

## Size snapshot
- `gui`: ~21.6 MB
- `blockman-go-map-template`: ~8.2 MB
- `sky`: ~4.2 MB
- `textures`: ~3.6 MB
- `engine`: ~1.9 MB
- `sounds`: ~1.2 MB
- `bedwars`: ~1.2 MB
- `items`: ~0.9 MB


### AI-2 Bug Hunter

# AI-2 Bug Hunter — Round 27 Step 3/9

## Summary
Scanned codebase syntax, script parsing, asset references, and mobile/UI responsiveness across all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`). Verified zero syntax errors in inline scripts. Identified 5 high-impact tickets ranging from mobile shop tap targets and bot combat null checks to AudioContext resume handling and missing JSON/cubemap assets. Created minimal reproducible ticket notes under `blockman/ai2-repro/`.

## Changes
- Created repro guides & tickets under `blockman/ai2-repro/`:
  - `blockman/ai2-repro/ticket-1-bedwars-shop.md`
  - `blockman/ai2-repro/ticket-2-bedwars-bots.md`
  - `blockman/ai2-repro/ticket-3-audiocontext.md`
  - `blockman/ai2-repro/ticket-4-json-404.md`
  - `blockman/ai2-repro/ticket-5-parkour-cubemap.md`
- Created `blockman/ai2-report.md` and `blockman/ai2-outbox-reply.md` (copied to `agents/outbox/reply.md`).

## Checks
- `node` script syntax / VM compilation checks passed across all `.html` inline scripts.
- Asset reference and 404 scan verified relative link patterns.
- `node agents/loop.mjs --check` verified success.

## Tickets for AI-3 & AI-4
1. `[P1] ui: BedWars Shop Scroll & Tap Target Overflow on Mobile` → `blockman/bedwars.html` (AI-4)
2. `[P1] gameplay: BedWars Bot Combat Null Reference on Team Bed Destruction` → `blockman/bedwars.html` (AI-3)

---
Reply only with your role output in Markdown. Be concise and concrete.