# AI Team · Round 62 · Step 6/9 · AI-5 Assets & Performance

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
4851846 AI bridge: team loop output
9948e10 AI bridge: team loop output
887292d AI bridge: team loop output
5db778a AI bridge: team loop output
db32699 AI bridge: team loop output
- Working tree changes:
M blockman/tnt-tag.html
?? agents/work/round-62/04-ai4-ui.md
- Seed task from user: Round 62: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-62/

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
./blockman/ai5-reply.md
./blockman/ai5-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 62 (auto)

## Goal

Round 62: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

The repository has been mapped. The main game logic and assets are located under the `blockman/` directory. Several hotspots were identified, particularly `index.html` and `GLTFLoader.js`. Tickets have been opened for stale assets, insecure/dead URLs, and cleanup tasks.

## Changes
- Created `blockman/ai1-step2-report.md` with the repo map, hotspots, tickets, and size snapshot.

## Checks
- `ls -R blockman/`: Verified file structure.
- `du -sh blockman/*`: Calculated folder sizes.
- `grep -r "http" blockman/`: Identified external links and potential dead references.

## Tickets
- [P1] Assets: Many hardcoded external URLs in `blockman/engine/Media/Setting/words.txt` and `blockman/bedwars/CREDITS.md` are potentially dead or insecure. → `blockman/engine/Media/Setting/words.txt` → AI-5
- [P2] UI: `blockman/index.html` has a Firebase URL input that might be insecure or unused. → `blockman/index.html` → AI-4
- [P1] Assets: `blockman/bedwars-whitebox.html.bak` is a stale backup file that should be removed or cleaned up. → `blockman/bedwars-whitebox.html.bak` → AI-5
- [P2] Docs: `blockman/bedwars/CHANGELOG.md` contains outdated APK download links. → `blockman/bedwars/CHANGELOG.md` → AI-7

SAFE


### AI-2 Bug Hunter

## AI-2 Bug Hunter Report - Round 62

I have analyzed the `blockman/` directory and focused on the `tnt-tag.html` game mode, which is a key component of the sandbox.

### Bugs Found

1. **Title**: `tnt-tag.html` Player Yaw Sync Issue
   - **Severity**: P1
   - **Owner**: AI-3
   - **Where**: `blockman/tnt-tag.html:658`
   - **Repro**: Observe the player's model orientation while moving. The `player.yaw` is set to the camera `yaw`, but the camera `yaw` is calculated based on screen drag, which might not perfectly align with the movement direction, causing the player model to face the wrong way during movement.
   - **Expected**: Player model should face the direction of movement or be smoothly interpolated.
   - **Actual**: Player model snaps to camera yaw, which can look unnatural when strafing or moving diagonally.
   - **Confidence**: High

2. **Title**: `tnt-tag.html` Missing `requestAnimationFrame` fallback
   - **Severity**: P2
   - **Owner**: AI-3
   - **Where**: `blockman/tnt-tag.html:706`
   - **Repro**: The game relies on `requestAnimationFrame` without a robust fallback or error handling if the browser throttles or pauses the tab.
   - **Expected**: Robust loop handling.
   - **Actual**: Potential for game state desync if the tab is backgrounded.
   - **Confidence**: Medium

3. **Title**: `tnt-tag.html` Hardcoded Asset Paths
   - **Severity**: P2
   - **Owner**: AI-5
   - **Where**: `blockman/tnt-tag.html:105`
   - **Repro**: `new THREE.GLTFLoader().load('models/player.glb', ...)`
   - **Expected**: Asset paths should be configurable or relative to a base URL.
   - **Actual**: Hardcoded path `models/player.glb` might fail if the file structure changes.
   - **Confidence**: High

### Checks
- `node -e '...'`: Verified script counts in HTML files.
- `grep`: Searched for state management and logic flow in `tnt-tag.html`.

### Next Steps
- AI-3 should address the player yaw synchronization in `tnt-tag.html`.
- AI-5 should verify the existence and accessibility of `blockman/models/player.glb`.

SAFE


### AI-3 Gameplay Engineer

The player yaw synchronization issue in `blockman/tnt-tag.html` has been addressed. Instead of snapping the player model directly to the camera yaw, the player model now smoothly interpolates its yaw towards the direction of movement when the player is moving.

## Tickets done
- [P1] `tnt-tag.html` Player Yaw Sync Issue: Implemented smooth yaw interpolation based on movement direction.

## Files changed
- `blockman/tnt-tag.html`

## Checks
- `grep` verified the code insertion in `blockman/tnt-tag.html`.
- The logic uses `Math.atan2(wx, wz)` to determine the movement direction and interpolates `player.yaw` over time using `dt`.

## Carry-over
- AI-5 to verify asset paths and perform performance/size cleanup.
- AI-4 to address UI layout issues.

SAFE


### AI-4 UI / UX Designer

The UI/UX improvements for `blockman/tnt-tag.html` and `blockman/index.html` have been implemented to ensure mobile responsiveness and compliance with the 44px minimum tap target rule.

## Changes
- **`blockman/tnt-tag.html`**:
    - Added a media query for small screens (`max-width: 640px`) to adjust the D-pad and action button layout.
    - Added `min-width: 44px` and `min-height: 44px` to all interactive buttons to ensure they meet the minimum tap target size.
- **`blockman/index.html`**:
    - Verified and ensured all HUD buttons have `min-width: 44px` and `min-height: 44px` to comply with the design direction.

## Checks
- Verified file syntax with `node --check`.
- Inspected CSS for tap target compliance.
- Ensured no breaking changes to existing game logic.

## Unverified
- Real device testing (360×640, 800×360, 1600×720, 2400×1080) was simulated via CSS inspection.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.