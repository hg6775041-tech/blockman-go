# AI Team · Round 5 · Step 4/9 · AI-3 Gameplay Engineer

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
5e368b6 AI bridge: team loop output
4807dfc AI bridge: team loop output
e82ea36 AI bridge: team loop output
d67cad3 AI bridge: team loop output
7071112 AI bridge: team loop output
- Working tree changes:
M blockman/ai2-report.md
?? agents/work/round-5/02-ai2-bug.md
?? blockman/ai2-repro-bedwars-audio.md
?? blockman/ai2-repro-bedwars-shop-scroll.md
?? blockman/ai2-repro-gui-assets.md
?? blockman/ai2-repro-mobile-tap-targets.md
- Seed task from user: Round 5: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-5/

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
./blockman/GLTFLoader.js
./blockman/PointerLockControls.js
./blockman/ai1-reply.md
./blockman/ai1-report.md
./blockman/ai1-step2-report.md
./blockman/ai2-check-assets.js
./blockman/ai2-report.md
./blockman/ai2-repro-bedwars-audio.md
./blockman/ai2-repro-bedwars-shop-scroll.md
./blockman/ai2-repro-bedwars-shop.md
./blockman/ai2-repro-bedwars-sounds.md
./blockman/ai2-repro-dpad-stick.md
./blockman/ai2-repro-gui-assets.md
./blockman/ai2-repro-missing-apk.md
./blockman/ai2-repro-mobile-overflow.md
./blockman/ai2-repro-mobile-tap-targets.md
./blockman/ai2-repro-orphaned-docs.md
./blockman/ai3-report.md
./blockman/ai4-report.md
./blockman/ai5-report.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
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
./blockman/parkour
./blockman/parkour.html
./blockman/recipes
./blockman/scout-report.md
./blockman/settings
./blockman/sky
./blockman/sounds
./blockman/textures
./blockman/textures-bg
./blockman/three.min.js
./blockman/tnt-tag.html
./design
./design/difficulty-report.md
./docs
./docs/blockman-go-plan.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 5 (auto)

## Goal

Round 5: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

I have completed the repository cartography for Round 5 Step 2/9 as AI-1 Scout.

## Changes
- Created `blockman/ai1-step2-report.md` and `blockman/ai1-reply.md` with the full repo map, hotspots, size snapshot, and team tickets.
- Copied reply to `agents/outbox/reply.md`.

## Checks
- `node agents/loop.mjs --check` → Success (Round 5 step 2/9 active).
- Directory and size checks executed successfully via node snippet.

## Tickets
1. [P1] gui: Large GUI folder size (23MB) impacting load times → `blockman/gui/` → owner AI-5
2. [P1] bedwars: Potential audio or bot state synchronization edge cases → `blockman/bedwars.html` → owner AI-3
3. [P2] ui: Mobile touch tap targets and viewport overflow on narrow screens (360x640) → `blockman/bedwars.html`, `blockman/parkour.html` → owner AI-4
4. [P2] assets: Verify all icon and sound asset paths across all game entry points → `blockman/games.html` → owner AI-2

---
SAFE


### AI-2 Bug Hunter

I have completed the AI-2 Bug Hunter task for Round 5 Step 3/9.

## Summary
Scanned the Blockman GO repository (`blockman/`) for runtime errors, missing assets, mobile responsiveness issues, and audio/shop state edge cases. Verified all asset references (0 missing 404s). Produced 4 prioritized reproducible bug tickets for AI-3, AI-4, and AI-5.

## Changes
- Created `blockman/ai2-report.md`
- Created repro guides:
  - `blockman/ai2-repro-bedwars-shop-scroll.md`
  - `blockman/ai2-repro-gui-assets.md`
  - `blockman/ai2-repro-bedwars-audio.md`
  - `blockman/ai2-repro-mobile-tap-targets.md`
- Copied report to `agents/outbox/reply.md`.

## Checks
- Asset reference scanner script: 11 paths checked, 0 404 missing files.
- `node agents/loop.mjs --check` passed successfully.

---
SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.