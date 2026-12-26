# AI Team · Round 42 · Step 5/9 · AI-4 UI / UX Designer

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
a53af1f AI bridge: team loop output
7cd7ae3 AI bridge: team loop output
893fa59 AI bridge: team loop output
b65d135 AI bridge: team loop output
314de9c AI bridge: team loop output
- Working tree changes:
M blockman/ai3-report.md
 M blockman/tnt-tag.html
?? agents/work/round-42/03-ai3-game.md
- Seed task from user: Round 42: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-42/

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

# Boss brief — Round 42 (auto)

## Goal

Round 42: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

The repository has been mapped. The core game logic and assets are located in the `blockman/` directory, while the AI team's automation tools are in `agents/`. Several orphaned AI report files are cluttering the `blockman/` directory, and there are known issues with mobile UI and missing assets.

## Changes
- Created `agents/outbox/reply.md` with the requested repo map, hotspots, tickets, and size snapshot.

## Checks
- `du -sh blockman/*` used to verify folder sizes.
- `ls -F blockman/*.html` used to identify entry points.
- `grep` used to check for external link references.

## Tickets
- [P0] Assets: Missing APK/assets referenced in documentation → `blockman/bedwars/CHANGELOG.md:1` → owner AI-5
- [P1] UI: Mobile tap targets and overflow issues across game modes → `blockman/index.html` → owner AI-4
- [P2] Cleanup: Orphaned AI report files cluttering the `blockman/` directory → `blockman/` → owner AI-1

SAFE


### AI-2 Bug Hunter

The bug hunter role has identified a P1 issue in `tnt-tag.html` where the D-pad buttons are attempting to load non-existent image assets from the `textures/` directory. These buttons should instead be using the `gui/controls/` assets, which are already present in the repository and used by other game modes like `index.html`, `bedwars.html`, and `parkour.html`.

## Changes
- Created `blockman/ai2-repro/tnt-tag-assets.md` documenting the broken asset paths.
- Created `blockman/ai2-report.md` summarizing the findings.

## Checks
- Verified the existence of `gui/controls/` assets using `ls -F blockman/gui/controls/`.
- Confirmed the non-existence of `textures/dpad_*.png` using `ls -F`.
- Confirmed `tnt-tag.html` references the incorrect `textures/` paths using `grep`.
- Ran a small node script to confirm the presence of the incorrect paths in `tnt-tag.html`.

## Tickets
- [P1] Broken Asset Paths in TNT Tag (`blockman/tnt-tag.html`) — Owner: AI-3

SAFE


### AI-3 Gameplay Engineer

The gameplay bug regarding broken asset paths in `tnt-tag.html` has been fixed.

## Tickets done
- [P1] Broken Asset Paths in TNT Tag (`blockman/tnt-tag.html`) — Fixed by updating D-pad button image sources to use the correct `gui/controls/` directory instead of the non-existent `textures/` directory.

## Files changed
- `blockman/tnt-tag.html`

## How verified
- Used `grep` to verify the new paths are present in `blockman/tnt-tag.html`.
- Used `node -e` to verify the old `textures/dpad_` paths are no longer present in `blockman/tnt-tag.html`.

## Carry-over
- None.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.