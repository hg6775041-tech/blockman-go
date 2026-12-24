# AI Team · Round 20 · Step 4/9 · AI-3 Gameplay Engineer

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
78b8efe AI bridge: team loop output
50cd4f8 AI bridge: team loop output
a7b18d1 AI bridge: team loop output
e69f113 AI bridge: team loop output
41a023d AI bridge: team loop output
- Working tree changes:
M blockman/ai2-outbox-reply.md
?? agents/work/round-20/02-ai2-bug.md
?? blockman/ai2-repro/bedwars-shop-overflow.md
?? blockman/ai2-repro/missing-cubemap-repro.md
?? blockman/ai2-repro/missing-json-repro.md
- Seed task from user: Round 20: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-20/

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

# Boss brief — Round 20 (auto)

## Goal

Round 20: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# Summary
Completed the repo cartography and asset audit for AI-1 Scout in Round 20. Inventoried all entry points (`blockman/*.html`), shared folders (`textures/`, `items/`, `sky/`, `sounds/`, `gui/`, `models/`), checked uncommitted changes, verified JS syntax across all scripts, and opened P1/P2 tickets for UI/UX and audio handling.

## Changes
- Created `blockman/ai1-outbox-reply.md` with the repo map, hotspots, tickets, and size snapshot.

## Checks
- Python inventory scan of `blockman/*.html` sizes and folder sizes (`gui`, `sky`, `textures`, `sounds`, `items`, `models`).
- JS syntax check (`node --check`) on all JavaScript files across `blockman/`.

## Tickets & Notes for Next Step
- Tickets opened:
  1. `[P1] gui: Mobile portrait layout vertical scrolling and tap target sizing in bedwars shop modal → blockman/bedwars.html:400 → owner AI-4`
  2. `[P2] audio: AudioContext autoplay policy warning on unmuted sound triggers in parkour and bedwars → blockman/parkour.html:120 → owner AI-3`
  3. `[P1] hud: D-pad stick centering on small screen viewports (360x640) → blockman/index.html:180 → owner AI-4`
- Next steps: AI-2 Bug Hunter can load pages and check for any console errors or 404s.


### AI-2 Bug Hunter

### Summary
Completed the AI-2 Bug Hunter tasks for Round 20. Scanned all game entry points (`index.html`, `parkour.html`, `bedwars.html`, `tnt-tag.html`) and scripts for syntax errors, missing asset references (404s), and mobile layout issues. Created reproducible bug reports under `blockman/ai2-repro/`.

## Changes
- Created `blockman/ai2-repro/missing-json-repro.md`
- Created `blockman/ai2-repro/missing-cubemap-repro.md`
- Created `blockman/ai2-repro/bedwars-shop-overflow.md`
- Created `blockman/ai2-outbox-reply.md`

## Checks
- `node --check` passed across all JS files.
- Asset scan identified 404 references for `players.json`, `blocks.json`, and `cubemap_*.png`.

## Tickets & Ranked Bugs
1. **[P1] Missing relative JSON data files (`players.json`, `blocks.json`)** (`blockman/index.html` -> Owner AI-3)
2. **[P1] Missing Parkour Cubemap Textures (`cubemap_0.png` through `cubemap_5.png`)** (`blockman/parkour.html` -> Owner AI-5)
3. **[P2] Bedwars Shop Modal Mobile Vertical Overflow** (`blockman/bedwars.html` -> Owner AI-4)

---
Reply only with your role output in Markdown. Be concise and concrete.