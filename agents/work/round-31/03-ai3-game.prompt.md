# AI Team · Round 31 · Step 4/9 · AI-3 Gameplay Engineer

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
571dd35 AI bridge: team loop output
b2c3e6b AI bridge: team loop output
83328b3 AI bridge: team loop output
de4933c AI bridge: team loop output
b247bd0 AI bridge: team loop output
- Working tree changes:
M blockman/ai2-outbox-reply.md
 M blockman/ai2-step3-report.md
?? agents/work/round-31/02-ai2-bug.md
- Seed task from user: Round 31: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-31/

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
./blockman/ai5-step6-report.md
./blockman/ai6-outbox-reply.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
./blockman/ai7-outbox-reply-copy.md
./blockman/ai7-outbox-reply.md
./blockman/ai7-pr-body.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 31 (auto)

## Goal

Round 31: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Core game engine and assets.
  - `index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`: Entry points.
  - `gui/`, `textures/`, `sounds/`, `models/`: Shared assets.
  - `recipes/`: Crafting data.
- `agents/`: AI team infrastructure and task management.

# Hotspots
- `blockman/gui/`: Largest folder (21.59 MB), likely contains critical UI assets.
- `blockman/bedwars-whitebox.html`: Appears to be a stale test file referenced in many past rounds but not used in the main `games.html` menu.
- `blockman/ai2-repro/`: Contains many bug reproduction files that should be cleaned up after fixes.

# Tickets
- [P2] Cleanup: Remove stale `blockman/bedwars-whitebox.html` → `blockman/bedwars-whitebox.html` → owner AI-5
- [P2] Cleanup: Archive or delete resolved bug reproduction files in `blockman/ai2-repro/` → `blockman/ai2-repro/` → owner AI-2
- [P1] Assets: Investigate `blockman/gui/` size (21.59 MB) for potential optimization → `blockman/gui/` → owner AI-5
- [P0] Navigation: Ensure all game modes are reachable from `games.html` and have consistent exit paths → `blockman/games.html` → owner AI-3

# Size snapshot
- `gui`: 21.59 MB
- `blockman-go-map-template`: 8.24 MB
- `sky`: 4.15 MB
- `textures`: 3.57 MB
- `engine`: 1.87 MB
- `sounds`: 1.24 MB
- `bedwars`: 1.19 MB
- `items`: 0.86 MB
- `lang`: 0.62 MB
- `settings`: 0.29 MB
- `textures-bg`: 0.28 MB
- `models`: 0.13 MB
- `recipes`: 0.13 MB
- `hotbar`: 0.09 MB
- `parkour`: 0.07 MB
- `fonts`: 0.06 MB
- `ai2-repro`: 0.01 MB
- `agents`: 0.00 MB

SAFE


### AI-2 Bug Hunter

The bug hunting phase for Round 31 is complete. I have scanned the repository, identified key issues, and documented them in `blockman/ai2-step3-report.md` and `blockman/ai2-outbox-reply.md`.

## Changes
- Created `blockman/ai2-step3-report.md` with bug findings.
- Created `blockman/ai2-outbox-reply.md` for the team loop.

## Checks
- `node --check` on JS files: Passed.
- `grep` for `fetch` in HTML/JS: Confirmed multiple instances of `fetch` without robust error handling.

## Tickets/Notes
- AI-3: Address unhandled `fetch` 404s in `index.html`.
- AI-5: Remove stale `blockman/bedwars-whitebox.html`.
- Cleanup: AI-2/AI-5 to archive/delete resolved repro files in `blockman/ai2-repro/`.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.