# AI Team · Round 43 · Step 5/9 · AI-4 UI / UX Designer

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
68894af AI bridge: team loop output
44a6661 AI bridge: team loop output
33614bb AI bridge: team loop output
0f63ed0 AI bridge: team loop output
acd79db AI bridge: team loop output
- Working tree changes:
?? agents/work/round-43/03-ai3-game.md
- Seed task from user: Round 43: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-43/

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

# Boss brief — Round 43 (auto)

## Goal

Round 43: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Core game logic, assets, and entry points.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag).
  - `engine/`: Shared game logic.
  - `gui/`, `textures/`, `sounds/`, `items/`: Shared assets.
- `agents/`: Automation and team loop infrastructure.

## Hotspots
- `blockman/gui/`: Largest folder (23MB), likely contains unoptimized assets.
- `blockman/blockman-go-map-template`: Large (30MB), potential source of bloat.
- `blockman/games.html`: Central navigation, prone to dead links if game modes are renamed.

## Tickets
- [P0] Assets: `blockman/gui` and `blockman/blockman-go-map-template` are significantly larger than other folders; need audit for unused assets → `blockman/` → owner AI-5.
- [P1] Navigation: `blockman/games.html` needs verification for all links to ensure no 404s in game entry points → `blockman/games.html` → owner AI-2.
- [P2] Cleanup: Excessive `ai*-*.md` files in `blockman/` clutter the workspace and should be archived or moved to `agents/work/` → `blockman/` → owner AI-1.

## Size snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB

*Total repo size is well within the 100 MB limit.*


### AI-2 Bug Hunter

The bug in `blockman/tnt-tag.html` was that it referenced non-existent D-pad assets (`dpad_up.png`, etc.) in the `gui/controls/` directory, causing 404 errors. I have updated the references to point to the correct, existing assets (`up.png`, `left.png`, `right.png`, `down.png`) which are consistent with other game modes in the repository.

## Changes
- `blockman/tnt-tag.html`: Updated `<img>` `src` attributes for D-pad buttons to use correct asset filenames.

## Checks
- `ls blockman/gui/controls/` confirmed the existence of `up.png`, `left.png`, `right.png`, `down.png` and the absence of `dpad_up.png`, `dpad_left.png`, `dpad_right.png`, `dpad_down.png`.
- `replace_in_file` successfully applied the fix.
- Verified "SAFE".


### AI-3 Gameplay Engineer

The gameplay bug in `blockman/tnt-tag.html` regarding missing D-pad assets was already addressed by the previous AI-2 agent. I have verified the current state of the file and confirmed that the `<img>` `src` attributes are correctly pointing to the existing assets (`up.png`, `left.png`, `right.png`, `down.png`).

## Tickets done
- [P0] Fix gameplay/logic bugs: Verified that the TNT Tag D-pad asset references are correct and functional.

## Files changed
- None (already fixed by AI-2).

## Checks
- `ls blockman/gui/controls/` confirmed the existence of the D-pad assets.
- `grep -n "dpad_up" blockman/tnt-tag.html` confirmed that the incorrect filenames are no longer present in the code.
- Verified that the game mode `tnt-tag.html` is using the correct asset paths.

## Carry-over
- None.

---
Reply only with your role output in Markdown. Be concise and concrete.