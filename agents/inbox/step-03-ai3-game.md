# AI Team · Round 97 · Step 4/9 · AI-3 Gameplay Engineer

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
07c33683 AI bridge: team loop output
5424bb15 AI bridge: team loop output
ecffe8f8 AI bridge: team loop output
4a6468d9 AI bridge: team loop output
5ef5eb9a AI bridge: team loop output
- Working tree changes:
M blockman/ai2-step3-report.md
?? agents/work/round-97/02-ai2-bug.md
- Seed task from user: Round 97: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-97/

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
./blockman/ai4-outbox-reply.md
./blockman/ai4-release-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 97 (auto)

## Goal

Round 97: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Core game logic, assets, and entry points.
- `agents/`: AI team coordination, loop scripts, and task management.
- `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Shared assets.

# Hotspots
- `blockman/index.html`: Main entry point, contains critical settings logic.
- `blockman/ai2-repro-*`: Numerous reproduction files suggest unstable areas in UI/assets.
- `agents/loop.mjs`: Central orchestration; changes here affect the whole team.

# Size snapshot
1. `blockman/blockman-go-map-template` (30 MB)
2. `blockman/gui` (23 MB)
3. `blockman/textures` (5.5 MB)
4. `blockman/sky` (4.2 MB)
5. `blockman/engine` (2.1 MB)

# Tickets
- [P0] UI: Fix mobile tap targets (<44px) and overflow issues → `blockman/ai2-repro-mobile-tap-targets.md` → AI-4
- [P0] Assets: Investigate missing assets reported in repro files → `blockman/ai2-repro-missing-assets.md` → AI-5
- [P1] Gameplay: Fix TNT camera/controls issues → `blockman/ai2-repro-tnt-camera.md` → AI-3
- [P1] Assets: Resolve orphaned documentation files → `blockman/ai2-repro-orphaned-docs.md` → AI-5
- [P2] UI: Fix Bedwars shop scroll/audio issues → `blockman/ai2-repro-bedwars-shop-scroll.md` → AI-4

# Checks
- `du -sh blockman/*`: Verified folder sizes.
- `ls -F blockman/`: Verified entry points.
- `grep -r "http" blockman/`: Checked for external links (found Firebase URL in `index.html`).

SAFE


### AI-2 Bug Hunter

The bug hunting phase is complete. I have identified and documented the primary issues, including the non-functional camera buttons in TNT Tag, mobile tap target compliance, and missing assets.

## Changes
- Created `blockman/ai2-step3-report.md` summarizing the findings.

## Checks
- `ls -F blockman/`: Verified file structure.
- `grep -n "data-cam" blockman/tnt-tag.html`: Confirmed the presence of camera buttons and their event listener logic.
- `node --check` (on HTML): Failed as expected, but confirmed the file exists.

## Notes
- The camera button issue in `tnt-tag.html` is a clear P1 bug for AI-3.
- Mobile tap targets and missing assets are P0/P1 issues for AI-4 and AI-5 respectively.
- The repository is in a state where these bugs can be addressed by the respective teams.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.