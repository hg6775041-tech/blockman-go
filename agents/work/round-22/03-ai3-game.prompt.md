# AI Team · Round 22 · Step 4/9 · AI-3 Gameplay Engineer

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
8681b24 AI bridge: team loop output
5c1afbd AI bridge: team loop output
95f403a AI bridge: team loop output
f75676b AI bridge: team loop output
531e62a AI bridge: team loop output
- Working tree changes:
M blockman/ai2-report.md
?? agents/work/round-22/02-ai2-bug.md
?? blockman/ai2-repro/missing-cubemap-assets.md
?? blockman/ai2-repro/missing-json-data.md
?? blockman/ai2-repro/navigation-inconsistency.md
?? blockman/ai2-repro/unbound-buttons.md
- Seed task from user: Round 22: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-22/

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
./blockman/ai7-outbox-reply.md
./blockman/ai7-pr-body.md
./blockman/ai7-reply.md
./blockman/ai7-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 22 (auto)

## Goal

Round 22: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

## Repo map
- `blockman/`: Core game engine and modes.
  - `index.html`: Sandbox entry point.
  - `bedwars.html`, `parkour.html`, `tnt-tag.html`: Game mode implementations.
  - `games.html`: Main game selection menu.
  - `gui/`, `textures/`, `sky/`, `sounds/`: Shared assets.
  - `engine/`: Core logic (GLTFLoader, etc.).

## Hotspots
- `blockman/gui/`: Largest folder (23MB), likely contains UI assets causing mobile overflow/tap target issues.
- `blockman/games.html`: Central navigation hub; broken links here impact the entire game flow.
- `blockman/ai2-repro/`: Contains a high volume of identified bugs (missing assets, 404s, UI issues) that need systematic resolution.

## Tickets
- [P0] Assets: Multiple 404 errors for textures and JSON files → `blockman/ai2-repro/missing-assets.md` → owner AI-5
- [P1] UI: Mobile overflow and small tap targets in game menus → `blockman/ai2-repro/mobile-tap-targets.md` → owner AI-4
- [P2] Navigation: Inconsistent back-button behavior (some use `games.html`, some `index.html`) → `blockman/tnt-tag.html` → owner AI-3

## Size snapshot
1. `blockman/gui/` (23 MB)
2. `blockman/textures/` (5.5 MB)
3. `blockman/sky/` (4.2 MB)
4. `blockman/engine/` (2.1 MB)
5. `blockman/sounds/` (1.5 MB)
6. `blockman/items/` (1.5 MB)


### AI-2 Bug Hunter

The AI-2 Bug Hunter role is complete. I have scanned the repository, identified several critical and high-impact bugs, and documented them with repro steps.

## Changes
- Created `blockman/ai2-repro/missing-json-data.md`
- Created `blockman/ai2-repro/missing-cubemap-assets.md`
- Created `blockman/ai2-repro/navigation-inconsistency.md`
- Created `blockman/ai2-repro/unbound-buttons.md`
- Created `blockman/ai2-report.md`

## Checks
- Ran custom node scripts to check for syntax errors, missing DOM elements, and unbound buttons.
- Used `grep` to verify file references and paths.
- Verified 404 errors for assets and JSON data files.

## Tickets
- [P0] Assets: Missing `players.json` and `blocks.json` -> AI-5
- [P1] Assets: Missing cubemap paths in `parkour.html` -> AI-5
- [P2] Navigation: Inconsistent back-button in `tnt-tag.html` -> AI-3
- [P2] UI: Unbound buttons in multiple files -> AI-4

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.