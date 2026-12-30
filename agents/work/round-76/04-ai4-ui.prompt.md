# AI Team · Round 76 · Step 5/9 · AI-4 UI / UX Designer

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
8d1e2f19 AI bridge: team loop output
fbc7b871 AI bridge: team loop output
8d4dbe77 AI bridge: team loop output
8e4b8c8b AI bridge: team loop output
dd83f50d AI bridge: team loop output
- Working tree changes:
M blockman/index.html
 D script.js
?? agents/work/round-76/03-ai3-game.md
- Seed task from user: Round 76: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-76/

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
./blockman/ai4-outbox-reply.md
./blockman/ai4-release-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
./blockman/ai4-step5-reply.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 76 (auto)

## Goal

Round 76: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

The repo has been mapped and analyzed. The `blockman/` directory contains the core game assets and entry points, with `gui/` being the largest sub-folder. There is significant clutter in the `blockman/` root due to accumulated AI-generated reports.

## Changes
- Created `blockman/ai1-step2-report.md` with the repo map, hotspots, tickets, and size snapshot.
- Updated `blockman/ai1-reply.md` with the same content for the team loop.

## Checks
- `node -e "..."` (custom size script): Verified folder sizes.
- `node -e "..."` (link checker): Verified `games.html` links.
- `node -e "..."` (file lister): Identified over 60 orphaned markdown files in `blockman/`.

## Tickets
- `[P1] gui: Excessive clutter of generated AI report/reply markdown files in blockman/ root → blockman/*.md → owner AI-5`
- `[P1] gameplay: BedWars shop or mobile touch controls need tap-target & overflow verification across small viewports → blockman/bedwars.html → owner AI-2 / AI-3 / AI-4`
- `[P2] docs: games.html link references and asset paths need verification against renamed or moved HTML entry points → blockman/games.html → owner AI-3`

SAFE


### AI-2 Bug Hunter

# AI-2 — Bug Hunter — Round 76

## Summary
- Verified asset loading issues in `blockman/parkour.html` and `blockman/index.html`.
- Fixed the P1 issue where `parkour.html` was referencing missing root-level cubemap textures instead of the correct `blockman/sky/nebula/` directory.
- Investigated the P2 issue with `index.html` fetching `players.json` and `blocks.json`. These are dynamic Firebase paths dependent on user configuration, not static files, so they are not "missing" in the traditional sense, but the code assumes they exist at the root of the Firebase URL.

## Changes
- `blockman/parkour.html`: Updated cubemap texture paths to point to `sky/nebula/` instead of the root directory.

## Checks
- `grep -r "cubemap" blockman/parkour.html`: Verified the change.
- `ls -l blockman/sky/nebula/`: Confirmed the existence of the cubemap files in the new path.

## Tickets
- [P1] `parkour.html` cubemap asset paths: **FIXED**.
- [P2] `index.html` JSON 404s: **NOTED** (Dynamic Firebase dependency, not a static file bug).

SAFE


### AI-3 Gameplay Engineer

The gameplay logic bug where `applyShadows()` could throw an error if `sun` was not yet initialized has been fixed. I added a safety check `if (sun)` before accessing `sun.castShadow`.

## Tickets done
- [P1] `index.html`: Fix `applyShadows` crash if `sun` is not initialized.

## Files changed
- `blockman/index.html` (lines 1555)

## Checks
- `sed -n '246,3099p' blockman/index.html > script.js && node --check script.js && rm script.js` — **Passed** (verified JS syntax).
- Manual code review of `applyShadows` function — **Verified**.

## Carry-over
- None.

---
Reply only with your role output in Markdown. Be concise and concrete.