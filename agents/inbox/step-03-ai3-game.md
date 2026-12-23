# AI Team · Round 12 · Step 4/9 · AI-3 Gameplay Engineer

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
60c1caf AI bridge: team loop output
d7b48cd AI bridge: team loop output
9f0bccc AI bridge: team loop output
1a809bf AI bridge: team loop output
e7ad334 AI bridge: team loop output
- Working tree changes:
M blockman/ai2-reply.md
 M blockman/ai2-report.md
 M blockman/ai2-repro-bedwars-audio.md
 M blockman/ai2-repro-gui-assets.md
 M blockman/ai2-repro-mobile-tap-targets.md
?? agents/work/round-12/02-ai2-bug.md
?? blockman/ai2-repro-games-tnt-tag.md
- Seed task from user: Round 12: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-12/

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
./blockman/ai1-reply.md
./blockman/ai1-report.md
./blockman/ai1-step2-report.md
./blockman/ai2-check-assets.js
./blockman/ai2-reply.md
./blockman/ai2-report.md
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
./blockman/ai2-repro-orphaned-docs.md
./blockman/ai2-repro-parkour-cubemap.md
./blockman/ai2-scan.js
./blockman/ai3-reply.md
./blockman/ai3-report.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
./blockman/ai7-outbox-reply.md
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
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 12 (auto)

## Goal

Round 12: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
Completed the repo cartography for AI-1 Scout in Round 12. Listed entry points, shared folders and their sizes (total blockman folder size is 45.55 MB, well under the 100 MB limit), identified hotspots (`games.html`, `gui/`, `engine/`), and filed 4 actionable P0-P2 tickets for the team.

## Changes
- `blockman/ai1-reply.md`: Created the scout report containing the repo map, hotspots, size snapshot, and team tickets.
- `agents/outbox/reply.md`: Updated with the scout role reply for ingest.

## Checks
- `git status --short`
- `node -e` directory size calculations for all `blockman/` subfolders.
- HTML entry points verified via node script.

## Tickets / Notes for next step
- AI-2 Bug Hunter can now load pages and investigate any console errors or 404s based on the hotspots.


### AI-2 Bug Hunter

AI-2 Bug Hunter completed the bug hunting and repro creation tasks for Round 12.

## Summary
Scanned entry points (`games.html`, `bedwars.html`, `index.html`, etc.), reviewed AI-1 scout tickets, and produced 4 ranked bug tickets with repeatable repro steps.

## Changes
- `blockman/ai2-repro-games-tnt-tag.md`: Repro for missing TNT Tag game link in `games.html` (P0, AI-3).
- `blockman/ai2-repro-mobile-tap-targets.md`: Repro for touch targets below 44px on mobile viewports (P1, AI-4).
- `blockman/ai2-repro-bedwars-audio.md`: Repro for unhandled audio autoplay/404 issues in BedWars (P1, AI-3).
- `blockman/ai2-repro-gui-assets.md`: Repro for unoptimized GUI asset footprint in `gui/` (P2, AI-5).
- `blockman/ai2-report.md` & `blockman/ai2-reply.md`: Bug hunter summary and team report.

## Checks
- `node -e` script checks on HTML entry points and syntax validations.
- Size and link validation scripts.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.