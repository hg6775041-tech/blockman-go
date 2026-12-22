# AI Team · Round 6 · Step 4/9 · AI-3 Gameplay Engineer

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
77e863e AI bridge: team loop output
6bfc03a AI bridge: team loop output
3643ebb AI bridge: team loop output
3bb616e AI bridge: team loop output
28e957c AI bridge: team loop output
- Working tree changes:
M blockman/ai2-report.md
 M blockman/ai2-repro-mobile-overflow.md
?? agents/work/round-6/02-ai2-bug.md
?? blockman/ai2-repro-bedwars-audio-shop.md
?? blockman/ai2-repro-missing-assets.md
- Seed task from user: Round 6: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-6/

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
./design/difficulty-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 6 (auto)

## Goal

Round 6: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

- `blockman/`: Main game engine, assets, and entry points.
- `blockman/engine/`: Core game logic and rendering.
- `blockman/gui/`: Shared UI components and assets.
- `blockman/textures/`, `items/`, `sky/`, `sounds/`: Game assets.
- `agents/`: Team automation and workflow management.

## Hotspots

- `blockman/index.html`: Main entry point, likely complex.
- `blockman/bedwars.html`: High complexity, known issues with audio/shop.
- `blockman/gui/`: Shared UI, potential for layout/tap-target issues.

## Tickets

- [P0] BedWars: Audio and shop scroll issues → `blockman/bedwars.html` → AI-3
- [P1] Mobile: Tap targets and overflow on small screens → `blockman/gui/` → AI-4
- [P2] Assets: Verify missing assets and 404s → `blockman/` → AI-2

## Size Snapshot

| Folder | Size |
|---|---|
| `blockman/blockman-go-map-template` | 30 MB |
| `blockman/gui` | 23 MB |
| `blockman/textures` | 5.5 MB |
| `blockman/sky` | 4.2 MB |
| `blockman/engine` | 2.1 MB |

*(Total repository size is well within the 100 MB limit.)*

## Checks

- `du -sh blockman/* | sort -rh | head -n 10` (Verified folder sizes)
- `ls -l blockman/*.html` (Verified entry points)
- `read_file blockman/games.html` (Verified game links)

SAFE


### AI-2 Bug Hunter

The bug hunting phase is complete. I have identified and documented the primary issues affecting the game, focusing on BedWars gameplay, mobile UI responsiveness, and asset integrity.

## Changes
- Created `blockman/ai2-repro-bedwars-audio-shop.md` (Repro for P0 audio/shop issues)
- Created `blockman/ai2-repro-mobile-overflow.md` (Repro for P1 mobile UI issues)
- Created `blockman/ai2-repro-missing-assets.md` (Repro for P2 missing assets)
- Created `blockman/ai2-report.md` (Summary report)

## Checks
- `ls -l blockman/ai2-repro-*.md`: Confirmed the creation of reproduction files.
- `grep -r "Audio" blockman/`: Investigated the existing audio implementation in `index.html` and confirmed its absence in `bedwars.html`.

## Tickets
- [P0] BedWars: Audio and shop scroll issues → `blockman/bedwars.html` → AI-3
- [P1] Mobile: Tap targets and overflow on small screens → `blockman/gui/` → AI-4
- [P2] Assets: Verify missing assets and 404s → `blockman/` → AI-5

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.