# AI Team · Round 38 · Step 4/9 · AI-3 Gameplay Engineer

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
f7d987f AI bridge: team loop output
702bee9 AI bridge: team loop output
f9df7ac AI bridge: team loop output
fb5430f AI bridge: team loop output
e26e2f1 AI bridge: team loop output
- Working tree changes:
M blockman/ai2-outbox-reply.md
 M blockman/ai2-report.md
 M blockman/ai2-repro/README.md
?? agents/work/round-38/02-ai2-bug.md
- Seed task from user: Round 38: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-38/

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
./blockman/ai4-step5-output.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai5-step6-report.md
./blockman/ai6-outbox-copy.md
./blockman/ai6-outbox-reply.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
./blockman/ai7-commit-message.txt
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 38 (auto)

## Goal

Round 38: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# AI-1 Scout Report — Round 38

## Summary
Surveyed repository structure, entry points, shared asset folders, and sizes. All game modes (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) are operational and link cleanly. Total size of `blockman/` is ~45.60 MB, well within the 100 MB studio limit.

## Changes
- `blockman/scout-report.md`: Created scout summary documenting repo map, hotspots, size snapshot, and opened tickets.

## Checks
- `git log --oneline -10`: Verified last 10 commits. Clean git status.
- `python3 -c "get_size()"`: Computed directory sizes across `blockman/` and repository root.
- `node agents/loop.mjs --check`: Verified team loop state (Round 38, step 2/9 ai1-scout).

## Repo Map
- `blockman/index.html` (195 KB) — Main voxel sandbox game (mining, building, multiplayer, crafting).
- `blockman/games.html` (5 KB) — Game menu portal linking Parkour, BedWars, Sandbox, and TNT Tag.
- `blockman/bedwars.html` (116 KB) — BedWars 4v4 mode with bot AI, shop UI, and WebAudio synth.
- `blockman/parkour.html` (105 KB) — 100-level parkour obstacle course with timer and checkpoints.
- `blockman/tnt-tag.html` (31 KB) — TNT Tag arena minigame with passing mechanic.
- `blockman/gui/` (21.59 MB) — UI textures, icons, HUD elements.
- `blockman/textures/` (3.57 MB) — Block and environmental textures.
- `blockman/sky/` (4.15 MB) — Skybox / cubemap assets.
- `blockman/sounds/` (1.24 MB) — Audio clips and SFX.
- `blockman/items/` (0.86 MB) — Item icons and definitions.

## Hotspots
- `blockman/bedwars.html`: Shop interface, touch controls, and WebAudio synth state transitions.
- `blockman/parkour.html`: Touch HUD layout, canvas resizing, and jump/movement controls on narrow viewports.
- `blockman/index.html`: Large monolithic script requiring careful modular handling during updates.

## Size Snapshot (blockman/)
- `gui/`: 21.59 MB
- `blockman-go-map-template/`: 8.24 MB
- `sky/`: 4.15 MB
- `textures/`: 3.57 MB
- `engine/`: 1.87 MB
- `sounds/`: 1.24 MB
- `bedwars/`: 1.19 MB
- `items/`: 0.86 MB
- **Total `blockman/`**: ~45.60 MB

## Tickets
1. `[P1] ui: Validate tap targets (>= 44px) and touch responsiveness across mobile viewports (360x640, 800x360) → blockman/parkour.html:45 → owner AI-4`
2. `[P1] gameplay: Verify BedWars shop scroll handling and balance purchases → blockman/bedwars.html:120 → owner AI-3`
3. `[P2] perf: Audit gui/ and textures/ for unused legacy art to maintain compact footprint → blockman/gui/:1 → owner AI-5`
4. `[P2] navigation: Ensure back-to-menu navigation consistency across all minigames → blockman/games.html:30 → owner AI-2`

SAFE


### AI-2 Bug Hunter

I have completed the bug hunter analysis for Round 38.

## Changes
- `blockman/ai2-report.md`: Created comprehensive bug hunter report detailing checks, asset verification, and tickets for AI-3 and AI-4.
- `blockman/ai2-repro/README.md`: Created minimal reproduction steps for parkour touch controls and BedWars shop interaction.
- `blockman/ai2-outbox-reply.md`: Staged report output for ingest.

## Checks
- Script syntax verification across all HTML game modes (`bedwars.html`, `parkour.html`, `index.html`, `games.html`, `tnt-tag.html`).
- Asset link check: verified all `gui/`, `textures/`, `sounds/`, and `sky/` references exist and resolve under `blockman/`.
- `node agents/loop.mjs --check`: Verified team loop state.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.