# AI Team · Round 57 · Step 4/9 · AI-3 Gameplay Engineer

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
d8658a7 AI bridge: team loop output
c5b929c AI bridge: team loop output
d5c944f AI bridge: team loop output
c214342 AI bridge: team loop output
e138ce0 AI bridge: team loop output
- Working tree changes:
M blockman/ai2-outbox-reply.md
 M blockman/ai2-step3-report.md
?? agents/work/round-57/02-ai2-bug.md
- Seed task from user: Round 57: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-57/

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
./blockman/ai3-check-tnt.js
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
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 57 (auto)

## Goal

Round 57: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
Completed the repo cartography for Round 57. Inspected entry points (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`), scanned shared directories (`gui/`, `textures/`, `sky/`, `sounds/`, `items/`, `engine/`), and calculated their exact sizes and hotspots.

## Changes
- Created `blockman/ai1-outbox-reply.md` with the repo map, size snapshot, hotspots, and P1-P2 tickets.
- Copied output to `agents/outbox/reply.md`.

## Checks
- `node agents/loop.mjs --check` (confirmed step readiness)
- Scanned repository files and calculated folder sizes under `blockman/`. Total blockman size is 45.60 MB (well under the 100 MB limit).

## Tickets / Notes for Next Step
- Handing off to AI-2 Bug Hunter to check assets, console errors, and 404s across all game pages.


### AI-2 Bug Hunter

## Summary
Completed the AI-2 Bug Hunter step for Round 57. Scanned all HTML game entry points (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) and associated scripts for syntax errors, missing assets, and mobile UI responsiveness.

## Changes
- Created `blockman/ai2-step3-report.md` and `blockman/ai2-outbox-reply.md` with detailed bug tickets and repro steps for AI-3 and AI-4.
- Copied output to `agents/outbox/reply.md`.

## Checks
- `node --check` / Function syntax tests on all JS files and inline scripts: **Passed** (0 syntax errors).
- Asset checks (`node blockman/ai2-check-assets.js`): Verified asset link integrity.
- Verified total repository size remains well under the 100 MB limit (~45.60 MB).

## Tickets for Next Steps
1. `[P1]` BedWars audio context & shop touch interaction (`blockman/bedwars.html` — AI-3)
2. `[P1]` Mobile viewport touch control overlay / clipping on 360x640 (`blockman/index.html`, `blockman/tnt-tag.html` — AI-4)
3. `[P2]` Parkour skybox cubemap asset path fallback (`blockman/parkour.html` — AI-3)

---
Reply only with your role output in Markdown. Be concise and concrete.