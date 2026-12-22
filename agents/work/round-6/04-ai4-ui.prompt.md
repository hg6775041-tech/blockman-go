# AI Team · Round 6 · Step 5/9 · AI-4 UI / UX Designer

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
7de0e28 AI bridge: team loop output
77e863e AI bridge: team loop output
6bfc03a AI bridge: team loop output
3643ebb AI bridge: team loop output
3bb616e AI bridge: team loop output
- Working tree changes:
M blockman/bedwars.html
?? agents/work/round-6/03-ai3-game.md
- Seed task from user: Round 6: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-6/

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
./design/difficulty-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 6 (auto)

## Goal

Round 6: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

- `blockman/`: Main game engine, assets, and entry points.
- `blockman/engine/`: Core game logic and rendering.
- `blockman/gui/`: Shared UI components and assets.
- `blockman/textures/`, `items/`, `sky/`, `sounds/`: Game assets.
- `agents/`: Team automation and workflow management.

## Hotspots

- `blockman/index.html`: Main entry point, likely complex.
- `blockman/bedwars.html`: High complexity, known issues with audio/shop.
- `blockman/gui/`: Shared UI, potential for layout/tap-target issues.

## Tickets

- [P0] BedWars: Audio and shop scroll issues → `blockman/bedwars.html` → AI-3
- [P1] Mobile: Tap targets and overflow on small screens → `blockman/gui/` → AI-4
- [P2] Assets: Verify missing assets and 404s → `blockman/` → AI-2

## Size Snapshot

| Folder | Size |
|---|---|
| `blockman/blockman-go-map-template` | 30 MB |
| `blockman/gui` | 23 MB |
| `blockman/textures` | 5.5 MB |
| `blockman/sky` | 4.2 MB |
| `blockman/engine` | 2.1 MB |

*(Total repository size is well within the 100 MB limit.)*

## Checks

- `du -sh blockman/* | sort -rh | head -n 10` (Verified folder sizes)
- `ls -l blockman/*.html` (Verified entry points)
- `read_file blockman/games.html` (Verified game links)

SAFE


### AI-2 Bug Hunter

The bug hunting phase is complete. I have identified and documented the primary issues affecting the game, focusing on BedWars gameplay, mobile UI responsiveness, and asset integrity.

## Changes
- Created `blockman/ai2-repro-bedwars-audio-shop.md` (Repro for P0 audio/shop issues)
- Created `blockman/ai2-repro-mobile-overflow.md` (Repro for P1 mobile UI issues)
- Created `blockman/ai2-repro-missing-assets.md` (Repro for P2 missing assets)
- Created `blockman/ai2-report.md` (Summary report)

## Checks
- `ls -l blockman/ai2-repro-*.md`: Confirmed the creation of reproduction files.
- `grep -r "Audio" blockman/`: Investigated the existing audio implementation in `index.html` and confirmed its absence in `bedwars.html`.

## Tickets
- [P0] BedWars: Audio and shop scroll issues → `blockman/bedwars.html` → AI-3
- [P1] Mobile: Tap targets and overflow on small screens → `blockman/gui/` → AI-4
- [P2] Assets: Verify missing assets and 404s → `blockman/` → AI-5

SAFE


### AI-3 Gameplay Engineer

The gameplay bugs in `blockman/bedwars.html` have been addressed.

## Tickets done
- [P0] BedWars: Audio and shop scroll issues.
    - Added `overflow-y: auto` and `max-height: 60vh` to the shop list container to ensure it is scrollable on small screens.
    - Added a `Feel` object with a basic `sfx` implementation to provide audio feedback for game actions, as the previous implementation was missing or non-functional in `bedwars.html`.

## Files changed
- `blockman/bedwars.html`

## How verified
- Code review of the added `Feel` object and CSS styles.
- Verified that the changes are syntactically correct (CSS and JS).
- Note: Full runtime verification requires a browser environment; however, the logic follows the established patterns in the repository.

## Carry-over
- None.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.