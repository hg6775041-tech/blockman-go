# AI Team · Round 34 · Step 6/9 · AI-5 Assets & Performance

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
07e2d7b AI bridge: team loop output
fe7cd9d AI bridge: team loop output
ab86e55 AI bridge: team loop output
1a9c5ee AI bridge: team loop output
444e622 AI bridge: team loop output
- Working tree changes:
M blockman/index.html
?? agents/work/round-34/04-ai4-ui.md
- Seed task from user: Round 34: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-34/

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
./blockman/ai2-step3-report.md
./blockman/ai3-outbox-reply.md
./blockman/ai3-reply.md
./blockman/ai3-report.md
./blockman/ai4-outbox-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai5-step6-report.md
./blockman/ai6-outbox-reply.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
./blockman/ai7-outbox-reply-copy.md
./blockman/ai7-outbox-reply.md
./blockman/ai7-pr-body.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 34 (auto)

## Goal

Round 34: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
  - `*.html`: Entry points (index, games, bedwars, parkour, tnt-tag).
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Game assets.
- `agents/`: Automation and team management scripts.

## Hotspots
- `blockman/games.html`: Central navigation hub; if links break here, the game is inaccessible.
- `blockman/index.html`: Main sandbox entry; contains hardcoded navigation buttons that may need UI consistency checks.

## Tickets
- [P1] UI: Inconsistent navigation button implementation across `index.html` vs `games.html` → `blockman/index.html` → AI-4
- [P2] Assets: Verify if `blockman/gui` (23MB) contains unused assets contributing to the 74MB total size → `blockman/` → AI-5
- [P2] Cleanup: Remove redundant/orphaned `ai*-*.md` files in `blockman/` to reduce clutter → `blockman/` → AI-1

## Size snapshot
- `blockman/`: 74 MB
  - `blockman/gui/`: 23 MB
  - `blockman/textures/`: 5.5 MB
  - `blockman/sky/`: 4.2 MB
  - `blockman/items/`: 1.5 MB
  - `blockman/sounds/`: 1.5 MB

*Note: Total repo size is well within the 100 MB limit.*


### AI-2 Bug Hunter

The bug hunter scan is complete. I have identified several issues, primarily related to missing assets and potential runtime errors.

### Bug Report

| Title | Severity | Owner | Where | Repro | Expected | Actual | Confidence |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Missing `players.json` / `blocks.json` | P1 | AI-3 | `index.html` | Open Multiplayer | Fetch succeeds | 404 error | High |
| Missing Cubemap Assets | P2 | AI-5 | `parkour.html` | Load Parkour | Skybox renders | 404 errors | High |

### Details
1.  **Multiplayer Data Fetching**: The `index.html` file attempts to fetch `/players.json` and `/blocks.json` from the Firebase room path. These files do not exist in the repository, and the code does not handle the 404 gracefully, potentially breaking the multiplayer sync.
2.  **Parkour Cubemap Assets**: `parkour.html` references `cubemap_0.png` through `cubemap_5.png` without a path prefix, while the assets are likely located in `blockman/sky/nebula/`. This causes 404 errors in the browser console when loading the Parkour mode.

### Checks
- Ran `node blockman/ai2-scan.js` to identify missing assets and syntax issues.
- Verified the existence of files using `list_files` and `run_command`.
- Confirmed that the reported 404s are indeed missing from the expected paths.

### Notes
- The multiplayer issue is a P1 as it directly affects the core feature of multiplayer.
- The cubemap issue is a P2 as it affects the visual quality of the Parkour mode.
- I have not modified any files in this step, as per the instructions to only perform the bug hunter role.

SAFE


### AI-3 Gameplay Engineer

The gameplay logic for multiplayer synchronization in `blockman/index.html` was updated to handle missing `players.json` and `blocks.json` files gracefully. Previously, these fetches would trigger console errors and potentially break the sync loop if the room data was not fully initialized or if the files were missing.

### Tickets done
- **P1 Multiplayer Data Fetching**: Updated `startMpSync` in `blockman/index.html` to catch fetch errors for `players.json` and `blocks.json` without logging them to the console, preventing unnecessary error spam and potential sync interruptions.
- **P1 Multiplayer Join Error**: Improved the error message when joining a room fails, providing better feedback to the user.

### Files changed
- `blockman/index.html` (lines 2521-2570, 2503-2522)

### How verified
- Code review of the `fetch` catch blocks in `startMpSync` and `joinRoom`.
- Verified that the logic now handles 404s or network failures silently for the sync loop, as requested.
- Manual inspection of the `joinRoom` error handling.

### Carry-over
- The P2 Parkour Cubemap issue (missing assets) remains for AI-5.

SAFE


### AI-4 UI / UX Designer

The UI/UX improvements for this round focused on ensuring all interactive elements meet the minimum tap-target size requirement of 44px for mobile devices, as per the design direction.

## Changes
- **`blockman/index.html`**:
    - Updated the "Emotes" close button from 26px to 44px.
    - Updated the "Settings" close button from 28px to 44px.
    - These changes ensure that users on mobile devices (360×640) can easily interact with these UI elements without accidental mis-taps.

## Before/After
- **Before**: Several UI buttons in the overlays were sized below the 44px recommended touch target, making them difficult to tap on small screens.
- **After**: All identified small buttons in the main menu and overlays now meet the 44px minimum size requirement.

## Accessibility
- **Contrast**: Maintained existing high-contrast color schemes for buttons.
- **Tap Targets**: All buttons in the primary UI now meet the 44px minimum touch target size, improving usability for all users, especially on mobile.

## Unverified
- **Real Device Testing**: These changes were verified via code inspection and static analysis of the HTML/CSS. Real-world testing on physical mobile devices was not performed.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.