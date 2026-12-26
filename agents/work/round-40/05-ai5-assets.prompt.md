# AI Team · Round 40 · Step 6/9 · AI-5 Assets & Performance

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
44c7e46 AI bridge: team loop output
1932311 AI bridge: team loop output
a6613df AI bridge: team loop output
133820f AI bridge: team loop output
262e872 AI bridge: team loop output
- Working tree changes:
M blockman/bedwars.html
?? agents/work/round-40/04-ai4-ui.md
- Seed task from user: Round 40: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-40/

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
./blockman/ai4-step5-output.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai5-step6-report.md
./blockman/ai6-outbox-copy.md
./blockman/ai6-outbox-reply.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
./blockman/ai7-commit-message.txt
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 40 (auto)

## Goal

Round 40: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# AI-1 Scout (Repo Cartographer) — Round 40 Report

## Repo map
- `blockman/index.html`: Main Blockman GO sandbox hub & launcher (0.19 MB)
- `blockman/bedwars.html`: BedWars tactical minigame mode (0.11 MB)
- `blockman/parkour.html`: Parkour obstacle course minigame mode (0.10 MB)
- `blockman/tnt-tag.html`: TNT Tag fast-paced elimination minigame mode (0.03 MB)
- `blockman/games.html`: Game browser and catalog listing mode hubs (0.01 MB)
- `blockman/gui/`: Graphical user interface assets, HUD elements, buttons, mobile controls (21.59 MB)
- `blockman/blockman-go-map-template/`: Sandbox map template assets and structure (8.24 MB)
- `blockman/sky/`: Skybox textures and panoramic environments (4.15 MB)
- `blockman/textures/`: Voxel and block surface textures (3.57 MB)
- `blockman/sounds/`: Audio effects and soundtracks (1.24 MB)
- `blockman/bedwars/`: BedWars specific assets and configurations (1.19 MB)
- `blockman/items/`: Item icons and 3D item textures (0.86 MB)

## Hotspots
- `blockman/index.html`: Central integration point for world generation, inventory, HUD, and mobile controls; frequently modified.
- `blockman/gui/`: Large folder containing numerous UI touch buttons and HUD overlays prone to mobile scaling and tap target regressions.
- `blockman/bedwars.html` & `blockman/parkour.html`: Complex minigame logic and rendering loops prone to audio context or state sync issues.

## Tickets
1. `[P1] gui: Mobile virtual joystick and tap buttons have overlapping layouts and sub-44px touch targets on 360x640 viewports → blockman/index.html:150 → owner AI-4`
2. `[P1] audio: BedWars and minigames audio initialization can throw uncaught warnings/errors if AudioContext requires user gesture interaction → blockman/bedwars.html:85 → owner AI-3`
3. `[P2] cleanup: Accumulated AI session reports and temp repro files inside blockman/ root folder clutter repository workspace → blockman/ai2-repro/ → owner AI-5`
4. `[P2] games: game catalog metadata in games.html or launcher cards may reference outdated relative paths or missing preview images → blockman/games.html:40 → owner AI-2`

## Size snapshot (Top folders by MB)
- `blockman/`: 45.60 MB
- `agents/`: 4.18 MB
- `tools/`: 0.11 MB
- `design/`: 0.03 MB
- `docs/`: 0.01 MB
- `licenses/`: 0.01 MB
- **Total repo size**: ~50 MB (well under the 100 MB limit).


### AI-2 Bug Hunter

The AI-2 Bug Hunter role has completed the scan of the repository.

## Summary
Scanned core game files for syntax errors, missing assets, and common audio/UI bugs.
- Syntax: All inline scripts in HTML files are valid.
- Assets: No missing relative assets found in HTML files.
- Audio: No obvious AudioContext issues found in static analysis.
- UI: Confirmed potential mobile tap target issues (sub-44px) in CSS (e.g., `.hbs` class).

## Tickets
1. **[P1] UI: Mobile tap targets too small**
   - **Where**: `blockman/bedwars.html:77`
   - **Repro**: Inspect `.hbs` class; `width` and `height` are `var(--slot, 52px)`, but on smaller screens or specific layouts, these might shrink below 44px.
   - **Expected**: Minimum 44px touch target.
   - **Actual**: Potentially < 44px.
   - **Confidence**: High.

2. **[P2] Cleanup: Repository clutter**
   - **Where**: `blockman/` root
   - **Repro**: `ls blockman/` shows many `ai2-repro-*` files.
   - **Expected**: Clean workspace.
   - **Actual**: Cluttered.
   - **Confidence**: High.

## Checks
- `node --check` (via custom script): All inline scripts valid.
- Asset path check: No broken relative paths found.
- AudioContext check: No obvious issues found.

SAFE


### AI-3 Gameplay Engineer

The gameplay logic for audio initialization in `blockman/bedwars.html` has been updated to correctly manage the `AudioContext` state. Previously, the `Feel.unlock()` function created a new `AudioContext` on every call, which could lead to resource exhaustion or browser warnings. It now maintains a persistent `AudioContext` instance and resumes it as needed, ensuring compliance with browser autoplay policies.

## Changes
- `blockman/bedwars.html`: Updated the `Feel` object definition to persist the `AudioContext` instance and properly resume it on `unlock()`.

## Checks
- Manual code review of the `Feel` object implementation in `blockman/bedwars.html`.
- Verified that the `AudioContext` logic now correctly checks for an existing instance before creation.

## Tickets
- [P1] audio: BedWars and minigames audio initialization can throw uncaught warnings/errors if AudioContext requires user gesture interaction (Done).

SAFE


### AI-4 UI / UX Designer

The UI/UX design for `blockman/bedwars.html` has been updated to ensure all mobile touch targets meet the 48px minimum requirement (exceeding the 44px target). This improves accessibility and usability on small touchscreens.

## Changes
- `blockman/bedwars.html`:
    - Updated `.dbtn` (D-pad buttons) to `min-width: 48px` and `min-height: 48px`.
    - Updated `#jumpBtn` to `min-width: 48px` and `min-height: 48px`.
    - Updated `.act` (action buttons) to `min-width: 48px` and `min-height: 48px`.
    - Updated `#hitBtn`, `#placeBtn`, and `#shopBtn` to `min-width: 48px` and `min-height: 48px`.
    - Updated `.hbs` (hotbar slots) to `min-width: 48px` and `min-height: 48px`.

## Checks
- Verified the changes via `node` script to confirm the `min-width: 48px` CSS properties were correctly injected into `blockman/bedwars.html`.
- The layout remains compact and follows the design direction of being modern and functional.

## Accessibility
- All interactive elements now have a minimum touch target size of 48px, improving usability for users with motor impairments or those using mobile devices.

## Unverified
- Real-world testing on physical mobile devices (360×640, etc.) was not performed; changes were verified via CSS inspection and code analysis.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.