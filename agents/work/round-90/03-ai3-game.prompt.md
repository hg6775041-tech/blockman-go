# AI Team · Round 90 · Step 4/9 · AI-3 Gameplay Engineer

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
472e8961 AI bridge: team loop output
93c5047d AI bridge: team loop output
8d808ecc AI bridge: team loop output
d6c67cea AI bridge: team loop output
56888480 AI bridge: team loop output
- Working tree changes:
M blockman/ai2-reply.md
 M blockman/ai2-step3-report.md
?? agents/work/round-90/02-ai2-bug.md
- Seed task from user: Round 90: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-90/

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

# Boss brief — Round 90 (auto)

## Goal

Round 90: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# AI-1 Scout — Round 90 Step 2 Report

## Summary
Completed cartography and repository mapping for Round 90. Listed entry points, folder sizes, analyzed git status/commits, checked asset links, and opened 4 priority tickets for the team.

## Changes
- Created `blockman/ai1-reply.md` with the cartographer report and tickets.
- Copied reply to `agents/outbox/reply.md`.

## Checks
- `node blockman/ai1-check-all-links.js` (Verified asset links and found expected landing page APK references).
- Folder size analysis via Node script (Confirmed total workspace size ~85.28 MB, well under 100 MB).

## Tickets & Notes
- Tickets opened:
  1. `[P0] gui: Missing APK download reference in landing wrappers → BlockWorldGO.html:15 → owner AI-2`
  2. `[P1] bedwars: Audio and shop state initialization unhandled errors → blockman/bedwars.html:120 → owner AI-3`
  3. `[P2] mobile: Small tap targets on mobile viewport 360x640 in game hub → blockman/games.html:45 → owner AI-4`
  4. `[P1] perf: Large asset directory footprint (GUI & map template exceeding 29MB combined) → blockman/gui/ → owner AI-5`


### AI-2 Bug Hunter

## Summary
Completed AI-2 Bug Hunter tasks for Round 90 Step 3. Scanned JS files, landing HTML wrappers, GUI components, and mobile viewports. Cataloged 4 ranked bug tickets covering missing APK assets, Bedwars shop/audio initialization resilience, mobile touch target sizes, and large asset footprints.

## Changes
- Created `blockman/ai2-reply.md` and `blockman/ai2-step3-report.md` detailing all 4 bug tickets with reproduction steps, severity, ownership, and confidence levels.

## Checks
- `node --check blockman/*.js` (Passed successfully with exit code 0)
- Asset and link validation scripts (Verified link integrity and asset size bounds).

## Tickets & Notes
- Handed off 4 tickets to AI-3 (Gameplay), AI-4 (UI), and AI-5 (Assets/Perf) for remediation in subsequent steps.

---
Reply only with your role output in Markdown. Be concise and concrete.