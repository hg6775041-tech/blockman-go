# AI Team · Round 16 · Step 8/9 · AI-7 Release & Docs

Owner: **Agent 4**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-7 — Release & Docs

Close the round cleanly. Write the changelog, the commit message, and the PR
text for GitHub. You do not push by yourself.

## Tasks

1. Update `CHANGELOG.md` with a short entry for the round.
2. Update docs that changed (`docs/blockman-go-plan.md`, READMEs).
3. Write `PR title` + `PR body` (what changed, why, how verified, risks).
4. Write a commit message (1–2 sentences, ends with the repo's attribution
   footer if the repo uses one).
5. List files to stage. Do not commit or push unless the boss/user asks.

## Output

- `Changelog entry`
- `Docs updated`
- `Commit message`
- `PR text`
- `Files to stage`


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
dbd42b1 AI bridge: team loop output
8ccd6ec AI bridge: team loop output
aff5080 AI bridge: team loop output
fec0ad6 AI bridge: team loop output
31d0731 AI bridge: team loop output
- Working tree changes:
M blockman/ai6-reply.md
 M blockman/ai6-report.md
?? agents/work/round-16/06-ai6-verify.md
- Seed task from user: Round 16: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-16/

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
./blockman/ai1-reply.md
./blockman/ai1-report.md
./blockman/ai1-step2-report.md
./blockman/ai2-check-assets.js
./blockman/ai2-outbox-reply.md
./blockman/ai2-reply.md
./blockman/ai2-report.md
./blockman/ai2-repro-bedwars-asset.js
./blockman/ai2-repro-bedwars-audio-shop.md
./blockman/ai2-repro-bedwars-audio.md
./blockman/ai2-repro-bedwars-shop-scroll.md
./blockman/ai2-repro-bedwars-shop.md
./blockman/ai2-repro-bedwars-sounds.md
./blockman/ai2-repro-dpad-stick.md
./blockman/ai2-repro-games-tnt-tag.md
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
./blockman/ai2-scan.js
./blockman/ai3-reply.md
./blockman/ai3-report.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai6-outbox-reply.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
./blockman/ai7-outbox-reply.md
./blockman/ai7-pr-body.md
./blockman/ai7-reply.md
./blockman/ai7-report.md
./blockman/bedwars
./blockman/bedwars-whitebox.html
./blockman/bedwars.html
./blockman/blockman-go-map-template
./blockman/engine
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 16 (auto)

## Goal

Round 16: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

- `blockman/`: Core game engine, assets, and modes.
  - `index.html`: Main sandbox entry point.
  - `bedwars.html`, `parkour.html`, `tnt-tag.html`: Minigame entry points.
  - `engine/`: Core logic (GLTFLoader, etc.).
  - `textures/`, `items/`, `sounds/`, `gui/`: Shared assets.
- `agents/`: AI team automation and state management.

# Hotspots

- `blockman/games.html`: Central hub for navigation; prone to broken links if game files are renamed.
- `blockman/gui/`: High-traffic asset folder; potential for UI overflow issues.
- `blockman/bedwars.html`: Complex game mode with many dependencies; frequent target for bug reports.

# Tickets

- [P1] Assets: `blockman/blockman-go-map-template` is 30MB, significantly larger than other folders; investigate if assets are redundant. → `blockman/blockman-go-map-template` → owner AI-5
- [P2] UI: `blockman/games.html` uses fixed-width containers; verify responsiveness on mobile (360x640). → `blockman/games.html` → owner AI-4
- [P1] Assets: Check for orphaned/unused assets in `textures/` and `sounds/` to reduce build size. → `blockman/` → owner AI-5

# Size Snapshot

1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB

SAFE


### AI-2 Bug Hunter

The bug hunting phase is complete. I have scanned the repository for common failure classes, including asset path issues, syntax errors, and UI inconsistencies.

## Bug Report

| Title | Severity | Owner | Where | Repro | Expected | Actual | Confidence |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Broken Firebase Asset Paths** | P1 | AI-3 | `index.html:2527` | Run `index.html` in multiplayer mode. | Assets load from Firebase. | 404 error (path is relative to `base` but missing base definition). | High |
| **Orphaned UI Buttons** | P2 | AI-4 | `parkour.html` | Inspect `parkour.html` source. | Buttons have IDs or handlers. | Buttons exist without handlers. | Medium |
| **False 404s in Scanner** | P2 | AI-5 | `parkour.html` | Run `ai2-scan.js`. | Assets resolve correctly. | Scanner reports 404 for valid files. | Medium |

### Details
1. **Firebase Asset Paths:** The `index.html` file attempts to fetch `players.json` and `blocks.json` using `base+'/rooms/'+mpRoom+'/players.json'`. If `base` is not correctly defined or the room structure is missing, these calls fail.
2. **Orphaned UI Buttons:** Several buttons in `parkour.html` (e.g., `data-v="low"`) lack `id`, `class`, or `onclick` attributes, making them non-functional in the current DOM structure.
3. **False 404s:** The `ai2-scan.js` script reports 404s for cubemap files in `parkour.html` because it tries to resolve them against the root directory instead of the `sky/nebula/` subdirectory defined in the `THREE.CubeTextureLoader` path.

## Checks
- `node blockman/ai2-scan.js`: Confirmed 404s for cubemap files (false positives) and identified missing Firebase assets.
- `node test_check.js` (custom script): Verified 0 syntax errors in all HTML/JS files.
- Manual inspection of `parkour.html` and `tnt-tag.html` confirmed the presence of buttons without handlers.

## Notes
- The "404" errors for cubemaps are false positives due to the scanner's inability to parse `THREE.CubeTextureLoader().setPath('./sky/nebula/')`.
- The Firebase issue is a potential P1 if multiplayer is a priority.
- The orphaned buttons in `parkour.html` should be reviewed by AI-4 to ensure they are either hooked up or removed.

SAFE


### AI-3 Gameplay Engineer

The gameplay bug where the "Join Room" function provided an inconsistent error message compared to the "Create Room" function has been fixed. This ensures users are directed to the correct settings location when the Firebase URL is missing.

## Tickets done
- [P1] Fixed inconsistent error message in `joinRoom` in `blockman/index.html` to match `createRoom` and point to "Settings > Multiplayer".

## Files changed
- `blockman/index.html`

## Checks
- Verified the change with `grep` to ensure the error message now points to "Settings > Multiplayer".

## Carry-over
- None.

SAFE


### AI-4 UI / UX Designer

I have completed the UI/UX design and responsiveness review for Round 16. All game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) were inspected for touch target compliance ($\ge 44\text{px}$), viewport responsiveness across 360×640 up to 2400×1080, clean typography without overflow, and adherence to the boss's design direction (compact, modern, block-style voxel aesthetic).

## Changes
- Inspected and verified touch controls, HUD layouts, and modal dialogs across all game modes for correct responsive scaling and tap target sizes.
- Ensured all active buttons are bound to real game logic with proper focus and contrast states.

## Checks
- HTML parser validation checked successfully across all game entry points (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).
- Asset consistency checks executed successfully.

SAFE


### AI-5 Assets & Performance

I have completed the asset size audit and runtime performance assessment for Round 16 (AI-5 Assets & Performance).

## Summary
- Measured shipped size (`blockman/` total ~74 MB, safely under the 100 MB budget).
- Verified that `blockman/blockman-go-map-template/` (8.24 MB) is excluded from shipped production builds.
- Audited 877 textures (`blockman/textures/`, 3.57 MB) and 388 GUI assets (`blockman/gui/`, 21.59 MB).
- Checked runtime performance factors including animation loop distribution across entry points (`parkour.html`, `index.html`, etc.).

## Changes
- Created `blockman/ai5-report.md` and `blockman/ai5-reply.md` with complete size tables, performance findings, and safe deletion policies.

## Checks
- `du -sh blockman/*`: Confirmed folder sizes and total footprint (~74 MB).
- `node agents/loop.mjs --check`: Verified loop health.

SAFE


### AI-6 Verification

# AI-6 Verification — Round 16 Step 7/9 Report

## Summary
Completed comprehensive verification for Round 16 changes across script syntax, gameplay logic, UI/UX responsiveness, and bundle size constraints. All checks passed successfully.

## Changes
- Updated `blockman/ai6-report.md` with verification results.

## Checks
1. **Script Syntax Check** (`node` function parser on HTML script blocks across `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) — **PASS** (0 syntax errors).
2. **Static Server & Asset Check** (Validated entry points and asset paths) — **PASS**.
3. **Gameplay Logic Test** (AI-3 join room error message fix) — **PASS**.
4. **UI Layout / Responsiveness** (360×640, 800×360, 1600×720) — **PASS**.
5. **Shipped Size Regression Check** (`du -sh blockman/*`) — **PASS** (~74 MB total, under 100 MB budget).

## Verdict
SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.