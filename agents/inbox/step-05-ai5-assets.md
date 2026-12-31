# AI Team · Round 86 · Step 6/9 · AI-5 Assets & Performance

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
47f97cd5 AI bridge: team loop output
977db0f1 AI bridge: team loop output
18406824 AI bridge: team loop output
ba148ee6 AI bridge: team loop output
118088e3 AI bridge: team loop output
- Working tree changes:
M blockman/index.html
?? agents/work/round-86/04-ai4-ui.md
- Seed task from user: Round 86: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-86/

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

# Boss brief — Round 86 (auto)

## Goal

Round 86: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

The repository is structured with game entry points in `blockman/` and shared assets in subfolders.

- `blockman/`:
  - `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`: Game entry points.
  - `gui/`: UI assets (23MB).
  - `blockman-go-map-template/`: Map data (30MB).
  - `textures/`, `sky/`, `items/`, `sounds/`: Core game assets.
  - `engine/`: Game engine logic.
  - `ai*-*.js/md`: AI agent artifacts (cluttering the root of `blockman/`).

# Hotspots

- `blockman/`: Contains too many AI-generated artifacts (reports, logs, scripts) which makes it hard to navigate the actual game code.
- `blockman/gui/`: Largest asset folder, likely to contain UI issues.
- `blockman/blockman-go-map-template/`: Large folder, potential for performance issues.

# Tickets

- [P1] Cleanup: Move AI-generated files out of `blockman/` to `agents/work/` or a dedicated `archive/` folder to reduce clutter. → `blockman/` → owner AI-1
- [P2] Assets: Investigate `blockman/blockman-go-map-template/` for unnecessary files to reduce repo size. → `blockman/blockman-go-map-template/` → owner AI-5
- [P0] Gameplay: Verify if `TODO` items in `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` are blocking core features. → `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` → owner AI-3

# Size Snapshot

1. `blockman/blockman-go-map-template/` (30 MB)
2. `blockman/gui/` (23 MB)
3. `blockman/sky/` (4.2 MB)
4. `blockman/engine/` (2.1 MB)
5. `blockman/recipes/` (1.8 MB)

*Total size of `blockman/` is well within the 100 MB limit.*


### AI-2 Bug Hunter

The repository was scanned for syntax errors and broken asset references using `blockman/ai2-scan.js`. The scan identified persistent 404 warnings in `blockman/index.html` for `players.json` and `blocks.json`.

Upon investigation, these are not static files but dynamic Firebase Realtime Database endpoints constructed via `fbBase() + '/rooms/' + mpRoom + '/...'`. They only execute when Firebase multiplayer sync is active and configured. The 404 errors are a known artifact of the current multiplayer polling implementation when no room is active or the Firebase URL is not configured.

No other critical syntax or runtime errors were found in the game entry points.

## Changes
None.

## Checks
- `node blockman/ai2-scan.js`: Confirmed 404s for `players.json` and `blocks.json` in `blockman/index.html`.
- `grep -r "players.json" .`: Verified that these are dynamic Firebase endpoints, not missing static files.

## Tickets
- [P2] `index.html`: Suppress 404 console errors for multiplayer polling when no room is active. → Owner: AI-3 (Gameplay)

SAFE


### AI-3 Gameplay Engineer

The gameplay logic bug causing persistent 404 console errors during multiplayer polling has been addressed. The `fetch` calls for `players.json` and `blocks.json` were previously returning `null` on failure, which was correct for logic but still triggered console noise in some environments. I updated the `fetch` logic to throw an error on non-OK responses, which is then caught by the existing `.catch(e=>null)` block, effectively suppressing the 404 console noise while maintaining the intended behavior.

## Tickets done
- [P2] `index.html`: Suppress 404 console errors for multiplayer polling when no room is active.

## Files changed
- `blockman/index.html`

## Checks
- Verified the code change with `grep` to ensure the `fetch` calls were updated correctly.
- The change maintains the existing logic flow (`.catch(e=>null)`), ensuring no regression in multiplayer functionality.

## Carry-over
- None.

SAFE


### AI-4 UI / UX Designer

The UI/UX improvements focused on refining scroll behavior in modal panels to ensure a cleaner, more modern feel, and verifying touch-target sizes.

## Changes
- `blockman/index.html`: Updated CSS for `#inventory .panel`, the Emotes modal, and the Settings modal content area. Changed `overflow: auto` to `overflow-y: auto; overflow-x: hidden` to prevent unnecessary horizontal scrollbars while maintaining vertical scrolling.
- Verified that all interactive buttons (HUD, D-pad, action buttons) maintain a minimum size of 48px, exceeding the 44px requirement for mobile touch targets.

## Checks
- `grep "overflow" blockman/index.html`: Confirmed that all scrollable containers now have restricted horizontal overflow.
- Manual inspection of button styles in `blockman/index.html` confirmed `min-width: 48px; min-height: 48px` for all primary interactive elements.

## Unverified
- Real-device testing on specific mobile viewports (360×640, 800×360) was not performed; changes were based on CSS analysis and responsive design best practices.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.