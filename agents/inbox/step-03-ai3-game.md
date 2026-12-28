# AI Team · Round 63 · Step 4/9 · AI-3 Gameplay Engineer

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
cf8c3bf AI bridge: team loop output
8fd9b2e AI bridge: team loop output
97b0a9b AI bridge: team loop output
4142119 AI bridge: team loop output
14119f9 AI bridge: team loop output
- Working tree changes:
M blockman/ai2-step3-report.md
?? agents/work/round-63/02-ai2-bug.md
?? blockman/ai2-repro/bedwars-missing-assets-repro.md
?? blockman/ai2-repro/mobile-ui-overflow-repro.md
?? blockman/ai2-repro/parkour-missing-cubemap-repro.md
?? blockman/ai2-repro/tnt-tag-touch-repro.md
?? blockman/ai2-repro/unbound-buttons-repro.md
- Seed task from user: Round 63: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-63/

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
./blockman/ai4-release-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply-final.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 63 (auto)

## Goal

Round 63: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# Repo Map
The repository is a web-based sandbox game engine with multiple game modes.

- `blockman/`: Core game logic, assets, and entry points.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `gui/`: UI configuration and assets.
  - `textures/`, `items/`, `sky/`, `sounds/`: Game assets.
  - `ai2-repro/`: Extensive collection of bug reproduction scripts and documentation.
- `agents/`: Automation and team loop infrastructure.

## Hotspots
- `blockman/gui/`: High risk of UI/UX regressions on mobile.
- `blockman/ai2-repro/`: Contains a large number of documented but potentially unresolved bugs.
- `blockman/games.html`: Central navigation hub; prone to broken links.

## Tickets
- [P0] Assets: Multiple missing assets reported in `blockman/ai2-repro/bedwars-missing-assets.md` → AI-5
- [P1] UI: Mobile tap targets and overflow issues in `blockman/ai2-repro/mobile-tap-targets.md` → AI-4
- [P1] Gameplay: TNT Tag camera and control issues in `blockman/ai2-repro/tnt-tag-touch.md` → AI-3
- [P2] Assets: Missing cubemap assets for Parkour mode in `blockman/ai2-repro/missing-cubemap-assets.md` → AI-5
- [P2] Docs: Orphaned/stale bug reports in `blockman/ai2-repro/` → AI-1

## Size Snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB

## Checks
- `ls blockman/*.html`: Confirmed entry points.
- `du -sh blockman/*`: Confirmed folder sizes.
- `grep -r "TODO"`: Found minor TODOs in map templates.

SAFE


### AI-2 Bug Hunter

The AI-2 Bug Hunter role is complete for this step. I have identified 5 key bugs, documented them with reproduction steps, and verified the findings.

## Changes
- Created `blockman/ai2-repro/tnt-tag-touch-repro.md`
- Created `blockman/ai2-repro/bedwars-missing-assets-repro.md`
- Created `blockman/ai2-repro/mobile-ui-overflow-repro.md`
- Created `blockman/ai2-repro/parkour-missing-cubemap-repro.md`
- Created `blockman/ai2-repro/unbound-buttons-repro.md`
- Created `blockman/ai2-step3-report.md`

## Checks
- `node --check` on all JS files: Passed.
- Manual inspection of `tnt-tag.html` touch handlers: Confirmed potential for conflict.
- Verified file existence for assets: Confirmed missing assets in Bedwars/Parkour.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.