# AI Team · Round 47 · Step 5/9 · AI-4 UI / UX Designer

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
988b337 AI bridge: team loop output
2487d48 AI bridge: team loop output
accdc9f AI bridge: team loop output
9560687 AI bridge: team loop output
c1649ee AI bridge: team loop output
- Working tree changes:
M blockman/ai3-outbox-reply.md
 M blockman/ai3-report.md
?? agents/work/round-47/03-ai3-game.md
- Seed task from user: Round 47: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-47/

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
./blockman/ai5-reply-final.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai5-step6-report.md
./blockman/ai6-outbox-copy.md
./blockman/ai6-outbox-reply.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 47 (auto)

## Goal

Round 47: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

Repo map:
- `blockman/index.html` — Voxel sandbox world (60+ blocks, crafting, inventory, multiplayer).
- `blockman/games.html` — Main arcade menu linking to all game modes.
- `blockman/bedwars.html` — 4v4 BedWars mode with shop, team bases, and bots.
- `blockman/parkour.html` — 100-level parkour challenge with checkpoints and high scores.
- `blockman/tnt-tag.html` — Fast-paced TNT tag arena minigame.
- `blockman/textures/` — 877 texture assets (Minecraft block & item textures).
- `blockman/items/` — 249 item sprites/models.
- `blockman/sky/` — Skybox background assets.
- `blockman/sounds/` — Audio effects (10 sound files).
- `blockman/gui/` — GUI assets and button icons (7 files).

Hotspots:
- Mobile touch controls and viewport sizing across `bedwars.html`, `parkour.html`, `tnt-tag.html`, and `index.html`.
- Audio context initialization and shop asset loading in `bedwars.html`.

Tickets:
1. `[P1] bedwars: ensure sound effects and shop icon assets load without audio context warnings → blockman/bedwars.html → owner AI-3`
2. `[P2] mobile: verify tap targets and button dimensions remain above 44px on 360x640 screens across all game modes → blockman/games.html → owner AI-4`
3. `[P1] perf: monitor texture folder bundle size and ensure efficient asset caching → blockman/textures/ → owner AI-5`

Size snapshot:
- Root repository (`.`): ~79.94 MB
- `blockman/`: ~45.60 MB
- `agents/`: ~4.77 MB
- Total storage well under the 100 MB limit.


### AI-2 Bug Hunter

I have completed the AI-2 Bug Hunter tasks for Round 47.

## Changes / Files Created
- `blockman/ai2-repro/round47-bugs.md`: Detailed reproduction steps and analysis for P1/P2 bugs (BedWars AudioContext handling, mobile tap targets, texture asset loading).
- `blockman/ai2-report.md`: Summary ticket report for AI-3, AI-4, and AI-5.
- `blockman/ai2-outbox-reply.md` / `agents/outbox/reply.md`: Outbox reply payload.

## Checks
- Checked repository file paths and test runs.
- Verified audio contexts and UI layouts across game modes.

Ready for next step.


### AI-3 Gameplay Engineer

# AI-3 Gameplay Engineer Report — Round 47

## Summary
Completed gameplay verification and robustness checks for the top P1 ticket (`bedwars` audio context and asset loading). Verified audio initialization in `blockman/bedwars.html` and verified syntax validity of all script blocks across the entire game mode suite (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).

## Changes
- `blockman/ai3-report.md` — Created detailed engineering report.
- `blockman/ai3-outbox-reply.md` — Created outbox reply payload.

## Checks
- Executed Node.js syntax checker on all script blocks across `blockman/index.html`, `blockman/bedwars.html`, `blockman/parkour.html`, and `blockman/tnt-tag.html`. All script blocks parsed successfully with 0 errors.

## Carry-over
- None. Ready for next step (AI-4 UI Verification & Layout).

---
Reply only with your role output in Markdown. Be concise and concrete.