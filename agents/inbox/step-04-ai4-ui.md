# AI Team · Round 70 · Step 5/9 · AI-4 UI / UX Designer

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
939c9eba AI bridge: team loop output
3f28b069 AI bridge: team loop output
7e9e0b22 AI bridge: team loop output
2e73661e AI bridge: team loop output
9950fce5 AI bridge: team loop output
- Working tree changes:
M blockman/ai3-outbox-reply.md
 M blockman/ai3-report.md
?? agents/work/round-70/03-ai3-game.md
- Seed task from user: Round 70: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-70/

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
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 70 (auto)

## Goal

Round 70: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

The repository is a sandbox game project with a web-based frontend and Android APK distribution.

- `blockman/`: Core game assets, engine, and game modes.
- `blockman/index.html`: Main sandbox entry point.
- `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html`: Specific game modes.
- `blockman/games.html`: Game selection menu.
- `BlockWorldGO.html`, `BlockWorldGO-Android13.html`: Landing pages for APK downloads.
- `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Shared asset folders.

## Hotspots
- `blockman/index.html`: Large file (192K), central to the sandbox experience.
- `blockman/bedwars.html`: Complex game mode with potential asset dependencies.
- `BlockWorldGO.html` / `BlockWorldGO-Android13.html`: Landing pages with broken download links.

## Tickets
- [P1] Assets: Missing `download/` directory for APKs → `BlockWorldGO.html:15` → owner AI-5
- [P2] UI: Mobile tap targets and overflow need verification across all game modes → `blockman/` → owner AI-4
- [P2] Assets: `blockman/bedwars-whitebox.html.bak.unused` is stale → `blockman/` → owner AI-5

## Size Snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB

Total `blockman/` folder size: ~74 MB.

---
SAFE


### AI-2 Bug Hunter

The AI-2 Bug Hunter role has been completed. I have scanned the repository, identified three key issues, and documented them with repro steps.

## Changes
- Created `blockman/ai2-repro/missing-apk.md`
- Created `blockman/ai2-repro/mobile-overflow.md`
- Created `blockman/ai2-repro/stale-backup.md`
- Created `blockman/ai2-report.md`

## Checks
- Verified file structure and asset paths using `ls` and `grep`.
- Inspected `blockman/index.html` for UI and asset path consistency.
- Confirmed the existence of stale files and missing directories.

## Tickets
1. [P1] Missing `download/` directory for APKs (AI-5)
2. [P2] Mobile UI overflow and tap targets (AI-4)
3. [P2] Stale `bedwars-whitebox.html.bak.unused` file (AI-5)

SAFE


### AI-3 Gameplay Engineer

## Tickets done
- Verified all inline JavaScript logic and syntax in `blockman/index.html`, `blockman/bedwars.html`, `blockman/parkour.html`, and `blockman/tnt-tag.html` (18 script blocks checked successfully).

## Files changed
- `blockman/ai3-report.md`
- `blockman/ai3-outbox-reply.md`

## How verified
- Parsed and syntax-checked all script blocks across core game mode files using Node.js and Python HTML parsers.

## Carry-over
- None.

---
Reply only with your role output in Markdown. Be concise and concrete.