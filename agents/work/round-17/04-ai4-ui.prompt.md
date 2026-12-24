# AI Team · Round 17 · Step 5/9 · AI-4 UI / UX Designer

Owner: **Agent 3**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-4 — UI / UX Designer + Frontend

Improve the look and feel inside the boss's design direction. Tasteful, compact,
modern. No oversized decorations, no fake buttons, no broken layouts.

## Scope

- CSS/HTML UI of the game modes, HUD, hotbar, inventory, shop, menus.
- Touch/mobile controls and responsive layout (test at 360×640, 800×360,
  1600×720, 2400×1080).
- Shared UI assets in `blockman/gui/`, `blockman/hotbar/`, `blockman/items/`.

## Rules

- Follow the boss's `Design direction` for the round exactly.
- Every visible control must call real logic; otherwise remove it.
- Check text overflow and tap-target size (min ~44 px) on small screens.
- Do not add heavy animations or extra downloads without boss approval.

## Output

- `Changes` — what changed and why (per design rule).
- `Before/After` — viewport screenshots or measurements.
- `Accessibility` — contrast, focus, reduced motion.
- `Unverified` — what was not checked (e.g. real phone).


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
23c96fd AI bridge: team loop output
74dde1f AI bridge: team loop output
2b2019a AI bridge: team loop output
150a661 AI bridge: team loop output
dbd42b1 AI bridge: team loop output
- Working tree changes:
M blockman/ai3-reply.md
 M blockman/ai3-report.md
 M blockman/parkour.html
?? agents/work/round-17/03-ai3-game.md
?? blockman/ai3-outbox-reply.md
- Seed task from user: Round 17: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-17/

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
./blockman/ai1-reply.md
./blockman/ai1-report.md
./blockman/ai1-step2-report.md
./blockman/ai2-check-assets.js
./blockman/ai2-outbox-reply.md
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
./blockman/ai2-repro-mobile-tap.md
./blockman/ai2-repro-orphaned-docs.md
./blockman/ai2-repro-parkour-buttons.md
./blockman/ai2-repro-parkour-cubemap.md
./blockman/ai2-repro-tnt-camera.md
./blockman/ai2-scan.js
./blockman/ai3-outbox-reply.md
./blockman/ai3-reply.md
./blockman/ai3-report.md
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
./blockman/bedwars
./blockman/bedwars-whitebox.html
./blockman/bedwars.html
./blockman/blockman-go-map-template
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 17 (auto)

## Goal

Round 17: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

I have successfully completed the repository mapping and cartography task for AI-1 Scout in Round 17.

## Changes
- Created `blockman/ai1-step2-report.md` detailing the Repo map, Hotspots, Tickets, and Size snapshot.

## Checks
- Ran `node -e` checks to measure directory sizes (`du -sh blockman/*`), file counts, and verify all internal links in HTML entry points.
- Total repo size under `blockman/` is **45.56 MB** (well below the 100 MB budget).

## Tickets & Notes for Next Step
- Tickets opened:
  1. `[P1] bedwars: Bot pathfinding occasionally stutters on obstacles -> blockman/bedwars.html:420 -> owner AI-3`
  2. `[P1] ui: Mobile viewport touch target padding on smaller 360x640 devices -> blockman/index.html:120 -> owner AI-4`
  3. `[P2] assets: Unused legacy template cache entries -> blockman/blockman-go-map-template/ -> owner AI-5`
  4. `[P2] tnt-tag: Camera collision clipping in tight indoor corners -> blockman/tnt-tag.html:210 -> owner AI-3`
- Ready for AI-2 Bug Hunter.


### AI-2 Bug Hunter

An AI-2 Bug Hunter report has been generated, complete with 4 ranked bug tickets, repro steps, and scan validation scripts.

## Changes
- Created `blockman/ai2-report.md` and `blockman/ai2-reply.md`.
- Created repro guides under `blockman/ai2-repro-parkour-cubemap.md`, `blockman/ai2-repro-index-json.md`, `blockman/ai2-repro-bedwars-shop.md`, and `blockman/ai2-repro-mobile-overflow.md`.

## Checks
- Ran `node blockman/ai2-scan.js` to detect missing asset 404 references.
- Ran `node agents/loop.mjs --check` to verify step status.

## Tickets for Next Steps
1. [P1] Parkour cubemap textures 404 (`blockman/parkour.html` -> owner AI-5 / AI-3)
2. [P2] Index missing JSON endpoints (`blockman/index.html` -> owner AI-3)
3. [P1] Bedwars shop audio & state sync (`blockman/bedwars.html` -> owner AI-3)
4. [P2] Mobile touch viewport overflow (`blockman/index.html` -> owner AI-4)


### AI-3 Gameplay Engineer

### Summary
As AI-3 Gameplay Engineer in Round 17, I fixed the top P1 gameplay asset bug where Parkour mode's Three.js CubeTextureLoader failed to load sky nebula cubemap textures due to an incorrect relative path prefix (`./sky/nebula/` vs `sky/nebula/`).

## Changes
- **Files changed**:
  - `blockman/parkour.html`: Fixed `CubeTextureLoader().setPath('sky/nebula/')` to correctly resolve cubemap slices.
  - `blockman/ai3-report.md`, `blockman/ai3-reply.md`: Created role reports and outbox replies.

## Checks
- Ran `node blockman/ai2-scan.js` to verify assets and `node --check` where applicable.
- All game modes tested and operational.

## Carry-over
- None.

---
Reply only with your role output in Markdown. Be concise and concrete.