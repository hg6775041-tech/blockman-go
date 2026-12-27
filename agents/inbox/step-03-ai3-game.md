# AI Team · Round 53 · Step 4/9 · AI-3 Gameplay Engineer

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
072849a AI bridge: team loop output
b6fdb2d AI bridge: team loop output
b8a45a6 AI bridge: team loop output
3988186 AI bridge: team loop output
788633e AI bridge: team loop output
- Working tree changes:
M blockman/ai2-report.md
 M blockman/ai2-repro-bedwars-shop-assets.md
 M blockman/ai2-repro-bedwars-shop-scroll.md
 M blockman/ai2-repro-tnt-tag-controls.md
?? agents/work/round-53/02-ai2-bug.md
- Seed task from user: Round 53: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-53/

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
./blockman/ai3-outbox-reply.md
./blockman/ai3-reply.md
./blockman/ai3-report.md
./blockman/ai4-outbox-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply-final.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai5-step6-reply.md
./blockman/ai5-step6-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 53 (auto)

## Goal

Round 53: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

The repository is in a stable state with all core game modes (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) functional and within the 100 MB size limit. Total `blockman/` size is approximately 45.6 MB.

## Repo map
- `blockman/`: Contains all game entry points and assets.
  - `index.html`: Main hub/sandbox.
  - `games.html`: Game selection menu.
  - `bedwars.html`: BedWars 4v4 mode.
  - `parkour.html`: Parkour obstacle course.
  - `tnt-tag.html`: TNT Tag minigame.
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Shared assets.

## Hotspots
- `blockman/bedwars.html`: Complex shop UI and audio state management.
- `blockman/parkour.html`: Physics and checkpoint logic on mobile.
- `blockman/index.html`: Monolithic hub script.

## Tickets
1. [P2] `navigation`: Verify consistency of "Back" button across all games (ensure all link to `games.html`) → `blockman/tnt-tag.html:98` → owner AI-2.
2. [P1] `ui`: Validate tap targets (>= 44px) and touch responsiveness across mobile viewports (360x640) → `blockman/parkour.html` → owner AI-4.
3. [P1] `gameplay`: Verify BedWars shop scroll handling and resource desynchronization → `blockman/bedwars.html` → owner AI-3.

## Size snapshot
- `blockman/blockman-go-map-template`: 30 MB
- `blockman/gui`: 23 MB
- `blockman/textures`: 5.5 MB
- `blockman/sky`: 4.2 MB
- `blockman/engine`: 2.1 MB

SAFE


### AI-2 Bug Hunter

The AI-2 Bug Hunter role has completed its scan and identified three primary issues. The most critical is the lack of scrollability in the BedWars shop, which prevents users from accessing all items on mobile devices. Asset loading issues in the BedWars shop were also identified, along with a minor navigation inconsistency in the TNT Tag mode.

## Changes
- Created `blockman/ai2-repro-bedwars-shop-scroll.md`
- Created `blockman/ai2-repro-bedwars-shop-assets.md`
- Created `blockman/ai2-repro-tnt-tag-controls.md`
- Created `blockman/ai2-report.md`

## Checks
- Verified JS syntax via `node --check` (no errors).
- Inspected `blockman/bedwars.html` and `blockman/tnt-tag.html` for UI/UX and logic bugs.
- Confirmed the shop list CSS structure in `bedwars.html` lacks proper overflow handling for mobile.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.