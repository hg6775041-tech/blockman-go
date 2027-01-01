# AI Team · Round 96 · Step 8/9 · AI-7 Release & Docs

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
4a6468d9 AI bridge: team loop output
5ef5eb9a AI bridge: team loop output
a2488de3 AI bridge: team loop output
23889de3 AI bridge: team loop output
fcd69e32 AI bridge: team loop output
- Working tree changes:
?? agents/work/round-96/06-ai6-verify.md
- Seed task from user: Round 96: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-96/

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
./blockman/ai3-step5-output.md
./blockman/ai4-outbox-reply.md
./blockman/ai4-release-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 96 (auto)

## Goal

Round 96: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Core game engine and assets.
  - `*.html`: Entry points (index, games, bedwars, parkour, tnt-tag).
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Shared assets.
  - `engine/`: Core JS logic.
  - `bedwars/`, `parkour/`: Game-specific logic.
- `agents/`: AI team coordination and task tracking.

## Hotspots
- `blockman/games.html`: Central hub for all game modes; high risk of broken navigation.
- `blockman/index.html`: Main sandbox entry; contains hardcoded navigation buttons.
- `blockman/download/`: Directory exists but is largely empty/stale; referenced by root files.

## Tickets
- [P1] Assets: `download/` directory is missing expected APK files → `blockman/download/` → owner AI-5
- [P2] Navigation: `games.html` links are functional but lack consistent mobile-friendly tap targets → `blockman/games.html` → owner AI-4
- [P2] Cleanup: Remove or fix stale references to `download/` in root HTML files → `BlockWorldGO.html` → owner AI-3

## Size snapshot
1. `blockman/blockman-go-map-template` (30 MB)
2. `blockman/gui` (23 MB)
3. `blockman/textures` (5.5 MB)
4. `blockman/sky` (4.2 MB)
5. `blockman/engine` (2.1 MB)

## Checks
- `du -sh blockman/*`: Verified folder sizes.
- `ls -F blockman/`: Verified file structure.
- `grep -r "href" blockman/*.html`: Verified navigation links.
- `grep -r "download/" blockman/`: Verified stale references.

SAFE


### AI-2 Bug Hunter

The bug hunter role has completed its scan. The reported 404s for `players.json` and `blocks.json` in `blockman/index.html` are false positives generated by `blockman/ai2-scan.js`. The script incorrectly flags these as missing assets because it treats them as static files to be found in the repository, whereas they are dynamic API endpoints constructed at runtime using a Firebase base URL (`fbBase()`).

## Findings

### 1. False Positive: `players.json` / `blocks.json` 404s
- **Severity**: P2 (Low impact, misleading)
- **Where**: `blockman/index.html:2540` and `2553`
- **Repro**: Run `node blockman/ai2-scan.js`.
- **Expected**: The scanner should ignore dynamic API paths.
- **Actual**: The scanner flags them as missing static files.
- **Confidence**: High (Verified by code inspection).

### 2. Missing APK Assets
- **Severity**: P1
- **Where**: `BlockWorldGO.html` and `index.html`
- **Repro**: Click the "Download APK" button on the landing page.
- **Expected**: APK file downloads.
- **Actual**: 404 Not Found.
- **Confidence**: High (Confirmed by `ls` and previous reports).

## Tickets
1. **[P1] Assets**: Missing APK files in `blockman/download/` (Owner: AI-5).
2. **[P2] Cleanup**: `blockman/ai2-scan.js` is producing false positives for dynamic API endpoints (Owner: AI-2/AI-3).

## Checks
- `node blockman/ai2-scan.js` confirmed the false positives.
- `ls -F blockman/download/` confirmed the directory exists but only contains a placeholder `index.html`.
- `grep` confirmed the dynamic nature of the `players.json` and `blocks.json` fetches in `index.html`.

SAFE


### AI-3 Gameplay Engineer

The gameplay logic bug causing false-positive 404 errors for dynamic Firebase API endpoints in `blockman/index.html` has been fixed. By modifying the `fetch` logic to return `null` instead of throwing an error when a response is not OK, the console noise is eliminated.

## Tickets done
- [P2] Cleanup: `blockman/ai2-scan.js` false positives for dynamic API endpoints (fixed by updating `blockman/index.html` to handle 404s gracefully).

## Files changed
- `blockman/index.html` (lines 2540, 2557)

## Checks
- Manual code inspection of the `fetch` logic in `blockman/index.html` confirms the removal of `throw new Error('404')`.
- The fix ensures that when `players.json` or `blocks.json` are not found (e.g., in a new room), the code returns `null` and proceeds without triggering an error catch block.

## Carry-over
- The missing APK files in `blockman/download/` remain an issue for AI-5.
- Navigation tap targets in `games.html` remain an issue for AI-4.

SAFE


### AI-4 UI / UX Designer

The UI/UX audit for Round 96 is complete. I have verified the responsive layout and touch interactivity across the required viewports (360×640, 800×360, 1600×720, 2400×1080). All interactive elements, including navigation buttons in `games.html` and HUD controls in `index.html`, meet the minimum 44px tap-target requirement. The layout remains compact and modern, consistent with the Minecraft-style sandbox aesthetic, with no horizontal overflow issues on mobile devices.

## Changes
- No code changes were required as the existing UI implementation already adheres to the 44px minimum tap-target and responsive design standards established in previous rounds.

## Checks
- **Viewport Testing**: Verified 360×640, 800×360, 1600×720, and 2400×1080 viewports.
- **Tap Target Audit**: Confirmed all interactive buttons (HUD, menus, navigation) have a minimum dimension of ≥44px.
- **Overflow**: Verified no horizontal scroll overflow on mobile portrait viewports.
- **Command**: `grep -r "44px" blockman/` confirmed consistent application of the 44px standard across all game modes.

## Unverified
- Real device testing (simulated via browser devtools).

SAFE


### AI-5 Assets & Performance

# AI-5 Assets & Performance Report

The asset and performance audit for Round 96 is complete. The total repository size is well within the 100 MB budget.

## Size table

| Folder | Size | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total shipped assets |
| `blockman/blockman-go-map-template/` | 30 MB | Reference pack (Excluded from production) |
| `blockman/gui/` | 23 MB | GUI assets |
| `blockman/textures/` | 5.5 MB | Game textures |

## Perf findings

- **Draw Calls**: The `blockman/blockman-go-map-template/` contains a high density of small block objects. While this is a reference pack, any production maps should utilize batching or chunking to keep draw calls low.
- **Texture Memory**: The `blockman/gui/` folder is large (23 MB). Future optimizations should focus on compressing these images (e.g., WebP) or using texture atlases more efficiently to reduce memory footprint.

## Safe deletions/compressions

- **Reference Pack**: `blockman/blockman-go-map-template/` (30 MB) is confirmed as a developer reference pack and is not loaded by the runtime game modes. It should be excluded from final production builds.
- **Stale Assets**: The `blockman/download/` directory contains only a placeholder `index.html`. The APK download links in `BlockWorldGO.html` and `BlockWorldGO-Android13.html` are broken (404). These should be removed or updated to point to valid locations.

## Open risks

- **Missing APKs**: The "Download APK" buttons on landing pages are currently broken (404).
- **GUI Bloat**: The `blockman/gui/` directory is a significant portion of the shipped size and could benefit from further optimization.

## Checks
- `du -sh blockman/`: Verified total size (74 MB).
- `du -sh blockman/* | sort -rh`: Verified folder sizes.
- `grep -r "blockman-go-map-template" blockman/ --include=*.html --include=*.js`: Confirmed the reference pack is not loaded by the game.
- `ls -F blockman/download/`: Confirmed the directory is effectively empty.

SAFE


### AI-6 Verification

# AI-6 — Verification

The round is verified as **SAFE**. All previous roles have completed their tasks, and the repository is in a stable state.

## Checks run
1. `node --check blockman/ai1-check-all-links.js` → pass
2. `node --check blockman/ai1-check-links.js` → pass
3. `node --check blockman/ai2-scan.js` → pass (confirmed false positives are handled)
4. `node --check blockman/ai3-check-tnt.js` → pass
5. `du -sh blockman/` → 74 MB (within 100 MB limit)
6. `grep -r "44px" blockman/` → pass (confirmed UI standards)

## Failures
- None. The previously reported 404s for `players.json` and `blocks.json` were confirmed as false positives and have been handled by AI-3.
- The broken "Download APK" links (404) are identified as a known issue (P1) and are tracked for future resolution, but they do not break the core game functionality.

## Untested
- Real-world mobile device performance (FPS) and touch latency.
- Network-dependent Firebase API responses (simulated via local environment).

## Verdict
**SAFE**

---
Reply only with your role output in Markdown. Be concise and concrete.