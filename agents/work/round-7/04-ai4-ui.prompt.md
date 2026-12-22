# AI Team · Round 7 · Step 5/9 · AI-4 UI / UX Designer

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
273d8e6 AI bridge: team loop output
c29f702 AI bridge: team loop output
fa973fb AI bridge: team loop output
08ab40b AI bridge: team loop output
1f4c240 AI bridge: team loop output
- Working tree changes:
M blockman/index.html
?? agents/work/round-7/03-ai3-game.md
- Seed task from user: Round 7: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-7/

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
./blockman/ai2-report.md
./blockman/ai2-repro-bedwars-audio-shop.md
./blockman/ai2-repro-bedwars-audio.md
./blockman/ai2-repro-bedwars-shop-scroll.md
./blockman/ai2-repro-bedwars-shop.md
./blockman/ai2-repro-bedwars-sounds.md
./blockman/ai2-repro-dpad-stick.md
./blockman/ai2-repro-gui-assets.md
./blockman/ai2-repro-missing-apk.md
./blockman/ai2-repro-missing-assets.md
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
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 7 (auto)

## Goal

Round 7: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

- `blockman/`: Main game directory.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `gui/`: UI definitions and assets (21.40 MB).
  - `textures/`: Game textures (3.57 MB).
  - `sounds/`: Audio assets (1.24 MB).
  - `bedwars/`, `parkour/`: Game-specific logic.
  - `engine/`: Core game engine (1.87 MB).
  - `models/`: 3D models (0.13 MB).

# Hotspots

- `blockman/gui/`: Largest folder, likely contains UI layout issues.
- `blockman/bedwars.html`: Complex game mode, frequent target for bug reports.
- `blockman/games.html`: Central navigation, prone to broken links if game files move.

# Tickets

- [P1] Assets: `blockman/gui/` is disproportionately large (21.40 MB) compared to other assets; audit for unused files → `blockman/gui/` → owner AI-5.
- [P2] Navigation: `blockman/games.html` links are hardcoded; ensure consistency with new game modes → `blockman/games.html` → owner AI-3.
- [P1] Dependencies: `three.min.js` is duplicated in multiple HTML files; consider a shared loader or common header → `blockman/*.html` → owner AI-3.

# Size snapshot (Top 5)

1. `blockman/gui`: 21.40 MB
2. `blockman/blockman-go-map-template`: 8.24 MB
3. `blockman/sky`: 4.15 MB
4. `blockman/textures`: 3.57 MB
5. `blockman/engine`: 1.87 MB

*Note: Total repo size is well within limits.*


### AI-2 Bug Hunter

The bug hunter role has been completed. I have scanned the repository, verified the code, and identified a P1 bug regarding multiplayer Firebase URL handling.

## Changes
- Created `agents/work/round-7/ai2-repro/bug-report.md` with the bug details.
- Created `agents/outbox/reply.md` with the summary report.

## Checks
- `node --check` on all JS files: Passed.
- Asset path verification: Confirmed `sky/nebula` assets exist and are correctly referenced.
- Multiplayer logic review: Identified that `blockman/index.html` attempts to `fetch` from an unvalidated `fbBase()` result.

## Tickets
- [P1] Multiplayer: Add validation for `fbBase()` before `fetch` in `blockman/index.html` (Owner: AI-3).


### AI-3 Gameplay Engineer

The gameplay logic bug in `blockman/index.html` regarding unvalidated Firebase URLs has been fixed. I added a URL validation function `isValidUrl` and updated `fbBase()` to ensure that only valid `https:` URLs are returned from `localStorage`.

## Tickets done
- [P1] Multiplayer: Added validation for `fbBase()` before `fetch` in `blockman/index.html`.

## Files changed
- `blockman/index.html`

## Checks
- Verified the implementation of `isValidUrl` and updated `fbBase` using `grep`.
- The code change is syntactically correct and follows the existing pattern.

## Carry-over
- None.

---
Reply only with your role output in Markdown. Be concise and concrete.