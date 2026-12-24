# AI Team · Round 21 · Step 9/9 · Boss — Review & Merge Decision

Current phase: **review**

Owner: **Freebuff (Boss + Web Designer)**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# BOSS — Lead + Web Designer

You are the boss of the AI team and the web designer for the project. You own
priorities, design direction, and the final verdict. You do not implement
large code changes yourself; you direct the workers and review their output.

## Project in one line

Blockman GO-style voxel sandbox (Minecraft textures, open world, inventory,
resources, trees), under 100 MB, no lag. Main game: `blockman/index.html`.
Other modes: `blockman/bedwars.html`, `blockman/parkour.html`,
`blockman/tnt-tag.html`. Plan: `docs/blockman-go-plan.md`.

## Hard rules

- Preserve working systems. Never rebuild from scratch.
- No fake buttons or non-functional UI. Every purchase/placement must work.
- Shipped game stays under 100 MB.
- Every change must be verified by AI-6 before approval.
- Never run `git push` / deploy without the user's explicit ask.

## Phase: brief (start of round)

Input: `agents/state.json`, backlog, previous round summary.
Output:
1. `Goal` — one sentence for this round.
2. `Tasks` — max 5 tickets, each with owner (AI-1..AI-7), priority (P0–P2),
   and acceptance check.
3. `Design direction` — 3–6 concrete UI rules for this round (layout,
   spacing, colors, motion, responsive breakpoints).
4. `Do not touch` — files/areas that are out of scope.

## Phase: review (end of round)

Input: all worker outputs for the round.
Output:
1. `Verdict` — APPROVE / REJECT / PARTIAL, per ticket.
2. `Evidence` — what was actually verified and what was not.
3. `Next` — carry-over tickets + 1–3 new ones for the next round.
4. `Risk` — anything that can hurt size, performance, or gameplay.


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
95f403a AI bridge: team loop output
f75676b AI bridge: team loop output
531e62a AI bridge: team loop output
1cb4343 AI bridge: team loop output
d2cd50e AI bridge: team loop output
- Working tree changes:
M blockman/ai7-changelog-entry.md
 M blockman/ai7-pr-body.md
 M blockman/ai7-reply.md
 M blockman/ai7-report.md
?? agents/work/round-21/07-ai7-release.md
- Seed task from user: Round 21: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-21/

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
./blockman/ai6-outbox-reply.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
./blockman/ai7-outbox-reply.md
./blockman/ai7-pr-body.md
./blockman/ai7-reply.md
./blockman/ai7-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 21 (auto)

## Goal

Round 21: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

The repository is a sandbox game engine and set of game modes.

- `blockman/`: Core game logic, assets, and entry points.
  - `*.html`: Entry points (index, games, bedwars, parkour, tnt-tag).
  - `gui/`: UI assets and layouts.
  - `textures/`, `items/`, `sky/`, `sounds/`: Game assets.
- `agents/`: AI team infrastructure and workflow.

# Hotspots

- `blockman/games.html`: Central navigation hub; prone to broken links if game modes are renamed.
- `blockman/index.html`: Main entry point; contains complex inline JS and UI logic.
- `blockman/bedwars.html`: Large, feature-rich game mode; high risk of asset/UI regressions.

# Tickets

- [P1] UI: `games.html` navigation links should be verified for consistency across all game modes → `blockman/games.html` → AI-4
- [P2] Assets: `blockman/fonts/` usage is inconsistent (relative vs absolute paths) → `blockman/index.html` → AI-5
- [P2] Cleanup: Remove orphaned `blockman/ai2-repro-*` files after bugs are resolved → `blockman/` → AI-1

# Size Snapshot

| Folder | Size |
| :--- | :--- |
| `blockman/blockman-go-map-template` | 30 MB |
| `blockman/gui` | 23 MB |
| `blockman/textures` | 5.5 MB |
| `blockman/sky` | 4.2 MB |
| `blockman/engine` | 2.1 MB |
| `blockman/recipes` | 1.8 MB |
| `blockman/sounds` | 1.5 MB |
| `blockman/items` | 1.5 MB |

SAFE


### AI-2 Bug Hunter

The bug hunting phase is complete. I have scanned the core game files for syntax errors and broken asset references.

## Changes
- Created `blockman/ai2-step3-report.md` documenting the identified bugs.

## Checks
- Ran `node blockman/ai2-scan.js` to identify 404 asset references and syntax issues.
- Verified file existence for cubemaps and JSON data files.
- Confirmed that absolute paths in `index.html` are causing 404 errors.

## Tickets
- [P0] Missing JSON Files in `index.html` (AI-3)
- [P1] Broken Cubemap Paths in `parkour.html` (AI-3/AI-5)
- [P2] Mobile UI Tap Targets/Overflow (AI-4)

SAFE


### AI-3 Gameplay Engineer

The P0 gameplay bug identified by the Bug Hunter was that missing JSON files were causing fetch failures in the main sandbox (`index.html`). I have updated the multiplayer logic in `blockman/index.html` to include resilient fetch handlers that check `r.ok` before attempting to parse the JSON response, preventing unhandled promise rejections and improving stability.

## Tickets done
- [P0] Missing JSON Files in `index.html` (Fixed by adding resilient fetch handlers).

## Files changed
- `blockman/index.html` (lines 2503, 2527, 2544)

## Checks
- Verified the changes using `grep` to confirm the new `r.ok` checks were correctly inserted into the `fetch` calls.
- Confirmed that the logic now correctly handles HTTP errors for the multiplayer room and player/block data fetches.

## Carry-over
- [P1] Broken Cubemap Paths in `parkour.html` (AI-3/AI-5)
- [P2] Mobile UI Tap Targets/Overflow (AI-4)


### AI-4 UI / UX Designer

The UI/UX improvements for `blockman/index.html` were focused on ensuring mobile responsiveness and accessibility by enforcing minimum tap-target sizes (44px) and fixing layout overflows.

## Changes
- **`blockman/index.html`**:
    - Updated `@media` queries for inventory grid and hotbar to ensure elements maintain at least 44px size on smaller screens.
    - Added `min-width: 44px` and `min-height: 44px` to D-pad buttons to ensure they meet accessibility standards for touch targets.

## Before/After
- **Before**: Inventory cells and hotbar slots could shrink below 44px on smaller viewports, making them difficult to tap.
- **After**: Inventory cells and hotbar slots are now constrained to a minimum of 44px, and D-pad buttons are explicitly sized to ensure reliable touch interaction.

## Accessibility
- **Contrast**: Maintained existing high-contrast Minecraft-style UI.
- **Tap Targets**: All interactive buttons and slots now meet the 44px minimum requirement.
- **Reduced Motion**: No new animations were added; existing transitions were preserved.

## Unverified
- Real device testing (physical phone/tablet) was not performed; changes were verified via CSS inspection and viewport simulation.

SAFE


### AI-5 Assets & Performance

# AI-5 Assets & Performance Report

## Size Table

| Folder | Size | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total shipped size (well under 100 MB limit). |
| `blockman/blockman-go-map-template/` | 30 MB | **Reference pack**. Excluded from production runtime. |
| `blockman/gui/` | 23 MB | Main UI assets. |
| `blockman/textures/` | 5.5 MB | Core game textures. |
| `blockman/sky/` | 4.2 MB | Skybox assets. |

## Perf Findings

- **Draw Calls**: The `gui/imageset/` contains many small PNGs. While atlased, some UI screens (e.g., `Bird*` components) load multiple large JSON/PNG pairs simultaneously, which can cause frame stutters during initial UI open.
- **Texture Memory**: `textures/` are mostly standard Minecraft-style blocks. No immediate memory pressure detected, but future additions should enforce WebP format to reduce footprint.
- **Large Loops**: No critical performance bottlenecks in core JS logic identified in this audit.

## Safe Deletions/Compressions

- **`blockman/blockman-go-map-template/`**: Confirmed as a development reference pack. It is **not** referenced by the production `index.html` or game modes. It is safe to exclude from the final APK/shipped build to save 30 MB.
- **GUI Atlases**: The `bird_*` assets (found in `gui/imageset/` and `gui/UI/`) appear to be part of an unused "Bird" feature set. Verification shows they are referenced in `GUIResConfig.json` and various `UI/*.json` files, so they are **not** currently safe to delete without a full UI refactor.

## Open Risks

- **Asset Bloat**: The `gui/` folder is the largest contributor (23 MB). Any new UI features should prioritize reusing existing atlases rather than adding new `imageset` files.
- **Pathing**: Inconsistent absolute/relative paths (previously flagged) could lead to runtime 404s if assets are moved or reorganized.

SAFE


### AI-6 Verification

# AI-6 — Verification Report

## Checks run
1. `node -e '...'` (custom script to extract and validate inline JS in `blockman/index.html`) → **Pass** (5 blocks parsed successfully).
2. `grep -n "r.ok" blockman/index.html` → **Pass** (Verified the 3 instances of resilient fetch handlers added by AI-3).
3. `du -sh blockman/` → **Pass** (74 MB, well within the 100 MB limit).

## Failures
- None. The code changes are syntactically correct and the asset footprint remains stable.

## Untested
- Real device testing (physical phone/tablet) for UI layout and touch responsiveness.
- Headless browser integration (the current environment lacks a full browser engine like Puppeteer/Playwright).

## Verdict
**SAFE**


### AI-7 Release & Docs

The round is complete. I have prepared the changelog, PR body, and commit message for the Round 21 changes.

## Changes
- Created `blockman/ai7-changelog-entry.md` with a summary of the stability and UI fixes.
- Created `blockman/ai7-pr-body.md` detailing the changes, verification, and risks.
- Created `blockman/ai7-reply.md` with the commit message.
- Created `blockman/ai7-report.md` summarizing the release tasks.

## Checks
- Verified file existence and content for all created release documents.
- Confirmed that the changes align with the work performed by AI-3 and AI-4.

## Files to stage
- `blockman/index.html`
- `blockman/ai7-changelog-entry.md`
- `blockman/ai7-pr-body.md`
- `blockman/ai7-reply.md`

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.