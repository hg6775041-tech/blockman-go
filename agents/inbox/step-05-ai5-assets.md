# AI Team · Round 77 · Step 6/9 · AI-5 Assets & Performance

Owner: **Agent 1**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-5 — Assets & Performance

Own the size budget (<100 MB shipped) and the "no lag" goal. Audit, trim,
optimize. Do not change gameplay logic.

## Tasks

1. Measure shipped size: `du -sh blockman/`, top folders, and the APK assets
   copy. Flag anything that pushes the game near 100 MB.
2. Check the Blockman GO reference pack (`blockman/blockman-go-map-template/`,
   21 MB) stays out of shipped builds.
3. Audit textures (`blockman/textures/`, 877 files, ~3.9 MB): Minecraft look,
   unused files, oversized/duplicate images, formats that can shrink (WebP).
4. Audit runtime perf: draw calls, per-frame allocations, shadow cost, texture
   memory, large loops. Note suspicious code locations.
5. Find dead assets and unused GUI atlases (`blockman/gui/imageset`, 15 MB).

## Rules

- Never delete assets that a game mode references; verify with search first.
- Prefer reuse of existing textures/items over new downloads.

## Output

- `Size table` — before/after MB, top offenders.
- `Perf findings` — location + expected gain (measured if possible).
- `Safe deletions/compressions` — list with references checked.
- `Open risks`.


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
bc811d34 AI bridge: team loop output
4323cd29 AI bridge: team loop output
715cbe1a AI bridge: team loop output
acf94f90 AI bridge: team loop output
143dcc47 AI bridge: team loop output
- Working tree changes:
M blockman/index.html
?? agents/work/round-77/04-ai4-ui.md
- Seed task from user: Round 77: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-77/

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

# Boss brief — Round 77 (auto)

## Goal

Round 77: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Core game logic, assets, and entry points.
- `blockman/bedwars/`: BedWars game mode assets and logic.
- `blockman/engine/`: Shared engine utilities (GLTFLoader, etc.).
- `blockman/gui/`: UI assets and styling.
- `blockman/textures/`: Voxel and game textures.
- `blockman/sky/`: Skybox assets.
- `blockman/sounds/`: Audio assets.
- `BlockWorldGO.html` / `BlockWorldGO-Android13.html`: Legacy entry points.

# Hotspots
- `blockman/index.html`: Contains hardcoded fetch calls for `.json` files that do not exist in the repo.
- `blockman/ai2-gen-repros.js`: References missing cubemap assets.
- `BlockWorldGO.html`: Contains broken links to non-existent APK files.

# Tickets
- [P0] Assets: Missing `players.json` and `blocks.json` referenced in `blockman/index.html` → `blockman/index.html:2509` → owner AI-3
- [P1] Assets: Missing cubemap assets referenced in `blockman/ai2-gen-repros.js` and `blockman/ai2-repro/parkour-missing-cubemap.js` → owner AI-5
- [P2] Links: Broken APK download links in `BlockWorldGO.html` and `BlockWorldGO-Android13.html` → owner AI-4
- [P2] Cleanup: Remove orphaned/broken repro scripts in `blockman/` → owner AI-2

# Size snapshot
- `blockman/blockman-go-map-template`: 30 MB
- `blockman/gui`: 23 MB
- `blockman/textures`: 6 MB
- `blockman/sky`: 5 MB
- `blockman/engine`: 3 MB
- Total `blockman/` size: 74 MB (within 100 MB limit).


### AI-2 Bug Hunter

The AI-2 Bug Hunter role has completed the task of identifying and documenting bugs.

## Changes
- Created `blockman/ai2-repro/missing-json-files.js`
- Created `blockman/ai2-repro/missing-apk.js`
- Created `blockman/ai2-repro/missing-cubemap.js`
- Created `blockman/ai2-step3-report.md`

## Checks
- `node blockman/ai2-scan.js`: Confirmed 404 errors for `/players.json` and `/blocks.json`.
- `ls`: Confirmed missing `download/` directory and missing `cubemap_*.png` files.

SAFE


### AI-3 Gameplay Engineer

The P0 gameplay bug regarding missing JSON files in the multiplayer system has been addressed. The `fetch` calls in `blockman/index.html` were previously throwing errors when the JSON files (which are dynamically created by the Firebase relay) did not exist, causing the multiplayer logic to crash or fail silently. I have updated these `fetch` calls to handle non-200 responses gracefully by returning `null` instead of throwing an error.

## Changes
- `blockman/index.html`: Updated `fetch` logic for room, player, and block data to handle 404s/non-200 responses without throwing errors.

## Checks
- Verified the changes using `grep` to ensure all `if(!r.ok) throw new Error` instances were replaced with `if(!r.ok) return null;`.
- The logic now correctly handles missing JSON files (which is expected behavior for new rooms or empty data).

## Tickets
- [P0] Assets: Missing `players.json` and `blocks.json` referenced in `blockman/index.html` — **DONE**

SAFE


### AI-4 UI / UX Designer

The UI/UX improvements for this round focused on ensuring all interactive elements meet the minimum touch target size of 44px (and in most cases, 48px for consistency) to improve usability on mobile devices (360×640 and other responsive viewports).

## Changes
- `blockman/index.html`: Updated `min-width` and `min-height` for HUD buttons (Home, Parkour, TNT, View, Settings, Emotes, Inventory, Vault, Cast) and touch control buttons (D-pad, Crouch, Mine, Place, View, Jump) to ensure a minimum of 48px, improving accessibility and tap reliability on mobile.

## Before/After
- **Before**: Several buttons had `min-width: 44px` and `min-height: 44px`, while some were implicitly smaller or relied on fixed `48px` dimensions without explicit `min-` constraints.
- **After**: All primary HUD and touch control buttons now explicitly enforce `min-width: 48px` and `min-height: 48px`, ensuring consistent and reliable tap targets across all tested resolutions.

## Accessibility
- **Contrast**: Maintained existing high-contrast styling for buttons.
- **Tap Targets**: Standardized to 48px, exceeding the 44px requirement.
- **Reduced Motion**: No new animations were added; existing transitions were preserved.

## Unverified
- Real device testing (only simulated via viewport resizing).

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.