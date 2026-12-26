# AI Team · Round 41 · Step 5/9 · AI-4 UI / UX Designer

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
e3e990d AI bridge: team loop output
f9bedb9 AI bridge: team loop output
6186ad6 AI bridge: team loop output
c7d1574 AI bridge: team loop output
bad5261 AI bridge: team loop output
- Working tree changes:
M blockman/tnt-tag.html
?? agents/work/round-41/03-ai3-game.md
- Seed task from user: Round 41: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-41/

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
./blockman/ai3-outbox-reply.md
./blockman/ai3-reply.md
./blockman/ai3-report.md
./blockman/ai4-outbox-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai5-step6-report.md
./blockman/ai6-outbox-copy.md
./blockman/ai6-outbox-reply.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 41 (auto)

## Goal

Round 41: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

## Repo map
- `blockman/`: Main game source.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `gui/`: UI assets and layouts.
  - `textures/`, `items/`, `sky/`, `sounds/`: Game assets.
  - `engine/`: Core game logic.
- `agents/`: AI team coordination and state.

## Hotspots
- `blockman/games.html`: Central navigation hub; prone to broken links if game files move.
- `blockman/gui/`: High churn area for UI/UX improvements.
- `blockman/bedwars.html`: Complex game mode with many dependencies.

## Tickets
- [P1] Assets: `blockman/` contains many `aiX-*.js/md` files that clutter the workspace and should be archived or cleaned up. → `blockman/` → owner AI-5
- [P2] UI: `blockman/games.html` lacks mobile-responsive meta tags or viewport handling compared to other game modes. → `blockman/games.html` → owner AI-4
- [P2] Assets: Verify if `blockman/blockman-go-map-template` (30MB) is still required for production or is a development artifact. → `blockman/blockman-go-map-template` → owner AI-5

## Size snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB


### AI-2 Bug Hunter

The bug hunting phase for Round 41 is complete. I have identified three key issues and created repro documentation for each.

## Changes
- Created `blockman/ai2-repro-tnt-tag-controls.md`
- Created `blockman/ai2-repro-games-viewport.md`
- Created `blockman/ai2-repro-bedwars-shop-assets.md`
- Created `blockman/ai2-step3-report.md`

## Checks
- `node --check blockman/*.js blockman/engine/*.js` -> Passed.
- Verified file existence for `blockman/tnt-tag.html` and `blockman/games.html`.
- Verified asset path usage via `grep`.

## Tickets
- [P2] UI: TNT Tag uses text-based D-pad instead of standard game control assets → `blockman/tnt-tag.html` → owner AI-3
- [P2] UI: `blockman/games.html` lacks mobile-responsive meta tags → `blockman/games.html` → owner AI-4
- [P1] Assets: Bedwars shop assets are missing or incorrectly referenced → `blockman/bedwars.html` → owner AI-5

SAFE


### AI-3 Gameplay Engineer

The gameplay bug regarding the TNT Tag D-pad controls has been addressed by replacing the text-based D-pad buttons with image-based buttons for better usability and visual consistency.

## Tickets done
- [P2] UI: TNT Tag uses text-based D-pad instead of standard game control assets → `blockman/tnt-tag.html`

## Files changed
- `blockman/tnt-tag.html` (updated D-pad buttons to use `<img>` tags and added CSS to handle pointer events)

## Checks
- Verified the changes in `blockman/tnt-tag.html` via `grep`.
- The code structure is consistent with the existing game logic.

## Carry-over
- None.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.