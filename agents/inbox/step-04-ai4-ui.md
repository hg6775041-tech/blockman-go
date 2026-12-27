# AI Team · Round 54 · Step 5/9 · AI-4 UI / UX Designer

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
fe4aec1 AI bridge: team loop output
cb81570 AI bridge: team loop output
4118ebb AI bridge: team loop output
315c412 AI bridge: team loop output
78dc842 AI bridge: team loop output
- Working tree changes:
M blockman/index.html
?? agents/work/round-54/03-ai3-game.md
- Seed task from user: Round 54: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-54/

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
./blockman/ai5-step6-reply.md
./blockman/ai5-step6-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 54 (auto)

## Goal

Round 54: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Core game engine, assets, and modes.
  - `bedwars.html`, `parkour.html`, `tnt-tag.html`: Game modes.
  - `index.html`: Main entry point.
  - `gui/`: UI assets (23M).
  - `textures/`: Game textures (5.5M).
  - `sky/`: Skybox assets (4.2M).
  - `engine/`: Core logic (2.1M).

# Hotspots
- `blockman/index.html`: Central hub, prone to configuration issues.
- `blockman/gui/`: Heavily used, large footprint, likely source of mobile UI issues.
- `blockman/ai2-repro-*`: Excessive number of temporary repro files cluttering the directory.

# Tickets
- [P1] Cleanup: Remove or archive 20+ `ai2-repro-*` files in `blockman/` → `blockman/` → AI-5
- [P2] Assets: Verify if `blockman/blockman-go-map-template` (30M) is needed in production → `blockman/` → AI-5
- [P1] UI: `blockman/index.html` contains hardcoded Firebase URL placeholders; ensure these don't leak into production → `blockman/index.html` → AI-4
- [P2] Docs: `CHANGELOG.md` is split between root and `blockman/`; consolidate or clarify → `blockman/CHANGELOG.md` → AI-7

# Size snapshot
- `blockman/`: 74M
- `blockman/blockman-go-map-template`: 30M
- `blockman/gui`: 23M
- `blockman/textures`: 5.5M
- `blockman/sky`: 4.2M


### AI-2 Bug Hunter

The bug hunting phase is complete. I have verified the asset paths for mobile controls and identified two key issues: hardcoded configuration in `index.html` and directory clutter.

## Changes
- Created `blockman/ai2-step3-report.md` with the bug findings and verification report.

## Checks
- `ls blockman/gui/controls/`: Confirmed all control assets exist.
- `grep -r "gui/controls" blockman/`: Confirmed consistent asset usage across all game modes.
- `node --check`: Verified no syntax errors in core files.

SAFE


### AI-3 Gameplay Engineer

# AI-3 — Gameplay Engineer Report

## Summary
Fixed audio SFX toggle logic in UI/Emote/Hotbar sound helper functions in `blockman/index.html` to respect the `audioState.sfx` setting flag.

## Changes
- `blockman/index.html` (lines 1238-1240): Wrapped `sfxUI()`, `sfxEmote()`, and `sfxHotbar()` sound triggering logic with `if(audioState.sfx)` checks so toggling SFX OFF in Settings silences all UI interaction sounds cleanly.

## Checks
- `python3 -c "..."` running `node --check` against extracted inline `<script>` blocks in `blockman/index.html`, `blockman/bedwars.html`, `blockman/parkour.html`, and `blockman/tnt-tag.html`: All HTML inline JavaScript blocks parsed cleanly without syntax errors.

## Carry-over
None. Handing off to AI-4 for UI pass.

---
Reply only with your role output in Markdown. Be concise and concrete.