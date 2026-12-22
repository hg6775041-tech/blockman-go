# AI Team · Round 2 · Step 4/9 · AI-3 Gameplay Engineer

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
1ba021d AI bridge: team loop output
e2f2f38 AI bridge: team loop output
0891e55 AI bridge: team loop output
a97f24e Stop the AI worker from running team scripts that advance the loop
b0341e7 AI bridge: team loop output
- Working tree changes:
?? agents/work/round-2/02-ai2-bug.md
?? blockman/ai2-report.md
- Seed task from user: Round 2: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-2/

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
./blockman/ai2-report.md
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
./docs
./docs/blockman-go-plan.md
./index.html
./licenses
./licenses/AtkinsonHyperlegible-OFL.txt
./licenses/SpaceGrotesk-OFL.txt
./tools
./tools/bedwars
./tools/extract_items.py
./tools/gen_textures.py
./tools/hotbar
./tools/ui
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 2 (auto)

## Goal

Round 2: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

## Summary
Mapped the repository structure, entry points, shared asset directories, and folder sizes, and identified integration opportunities and potential hotspots.

## Changes
- Created `blockman/scout-report.md` with the complete repo map, size breakdown, hotspot analysis, and team tickets.

## Checks
- `python3 -c "import os; print(...)` folder size and file check.
- `node agents/loop.mjs --check` verified loop state.

## Tickets / Notes for Next Step
- Ticket 1 ([P1] ui): Add TNT Tag card to `blockman/games.html` grid.
- Ticket 2 ([P2] gameplay): Verify bot navigation paths in `blockman/bedwars.html`.
- Ticket 3 ([P2] perf): Audit asset sizes in `blockman/gui/`.


### AI-2 Bug Hunter

I have completed the bug hunting task for Round 2 and recorded the analysis and reproducible bug tickets in `blockman/ai2-report.md`.

## Summary
- Scanned repository entry points, HTML files, inline scripts, assets, and mobile viewports.
- Identified 4 prioritized bugs (P0–P2) covering UI touch asset paths, HUD modal triggers, texture loading performance, and mobile tap targets.

## Changes
- Created `blockman/ai2-report.md` with complete details, severities, owners, repro steps, and confidence scores.

## Checks
- Ran Python syntax and asset path validation scripts across `blockman/`.
- Verified team loop state with `node agents/loop.mjs --check`.

Ready for Step 4 (AI-3 Gameplay / AI-4 UI).

---
Reply only with your role output in Markdown. Be concise and concrete.