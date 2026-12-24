# AI Team · Round 22 · Step 9/9 · Boss — Review & Merge Decision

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
cb5f2bf AI bridge: team loop output
af5dd2e AI bridge: team loop output
4534791 AI bridge: team loop output
d924b37 AI bridge: team loop output
b777348 AI bridge: team loop output
- Working tree changes:
M blockman/ai7-changelog-entry.md
 M blockman/ai7-pr-body.md
 M blockman/ai7-reply.md
?? agents/work/round-22/07-ai7-release.md
- Seed task from user: Round 22: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-22/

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

# Boss brief — Round 22 (auto)

## Goal

Round 22: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Core game engine and modes.
  - `index.html`: Sandbox entry point.
  - `bedwars.html`, `parkour.html`, `tnt-tag.html`: Game mode implementations.
  - `games.html`: Main game selection menu.
  - `gui/`, `textures/`, `sky/`, `sounds/`: Shared assets.
  - `engine/`: Core logic (GLTFLoader, etc.).

## Hotspots
- `blockman/gui/`: Largest folder (23MB), likely contains UI assets causing mobile overflow/tap target issues.
- `blockman/games.html`: Central navigation hub; broken links here impact the entire game flow.
- `blockman/ai2-repro/`: Contains a high volume of identified bugs (missing assets, 404s, UI issues) that need systematic resolution.

## Tickets
- [P0] Assets: Multiple 404 errors for textures and JSON files → `blockman/ai2-repro/missing-assets.md` → owner AI-5
- [P1] UI: Mobile overflow and small tap targets in game menus → `blockman/ai2-repro/mobile-tap-targets.md` → owner AI-4
- [P2] Navigation: Inconsistent back-button behavior (some use `games.html`, some `index.html`) → `blockman/tnt-tag.html` → owner AI-3

## Size snapshot
1. `blockman/gui/` (23 MB)
2. `blockman/textures/` (5.5 MB)
3. `blockman/sky/` (4.2 MB)
4. `blockman/engine/` (2.1 MB)
5. `blockman/sounds/` (1.5 MB)
6. `blockman/items/` (1.5 MB)


### AI-2 Bug Hunter

The AI-2 Bug Hunter role is complete. I have scanned the repository, identified several critical and high-impact bugs, and documented them with repro steps.

## Changes
- Created `blockman/ai2-repro/missing-json-data.md`
- Created `blockman/ai2-repro/missing-cubemap-assets.md`
- Created `blockman/ai2-repro/navigation-inconsistency.md`
- Created `blockman/ai2-repro/unbound-buttons.md`
- Created `blockman/ai2-report.md`

## Checks
- Ran custom node scripts to check for syntax errors, missing DOM elements, and unbound buttons.
- Used `grep` to verify file references and paths.
- Verified 404 errors for assets and JSON data files.

## Tickets
- [P0] Assets: Missing `players.json` and `blocks.json` -> AI-5
- [P1] Assets: Missing cubemap paths in `parkour.html` -> AI-5
- [P2] Navigation: Inconsistent back-button in `tnt-tag.html` -> AI-3
- [P2] UI: Unbound buttons in multiple files -> AI-4

SAFE


### AI-3 Gameplay Engineer

I have fixed the navigation inconsistency in `tnt-tag.html` where the "Back" button was incorrectly pointing to `index.html` instead of `games.html`. This ensures a consistent user experience across all game modes (Bedwars, Parkour, and TNT Tag), which now all return to the central game selection hub.

## Changes

### blockman/tnt-tag.html
- Line 91: Changed `href="index.html"` to `href="games.html"` for the `#back` button.

## Checks

- **Grep Verification**: Confirmed that `tnt-tag.html` now points to `games.html`.
- **Consistency Check**: Verified that `bedwars.html` and `parkour.html` also use `games.html` for navigation.
- **Syntax Check**: Ran a Python-based HTML parser check on `tnt-tag.html` to ensure no malformed tags were introduced. Result: `HTML OK`.

## Tickets done
- [P2] Navigation: Inconsistent back-button in `tnt-tag.html` (from `blockman/ai2-repro/navigation-inconsistency.md`)

## Carry-over
- Other P0/P1 bugs related to assets and UI are assigned to AI-5 and AI-4 respectively.


### AI-4 UI / UX Designer

The UI/UX design and layout audit for `blockman/tnt-tag.html` is complete. I have ensured that the "Back" button meets the minimum 44px tap target requirement by updating its CSS definition.

## Changes
- **`blockman/tnt-tag.html`**:
    - Updated the `#back` CSS rule to include `min-width: 44px`, `min-height: 44px`, and `display: grid; place-items: center` to ensure the button is easily tappable on mobile devices.

## Checks
- **CSS Verification**: Ran `grep` to confirm the updated CSS for `#back` in `blockman/tnt-tag.html`.
- **Navigation Verification**: Confirmed the `href` remains `games.html` (as fixed in the previous step).
- **Layout**: The button is now properly sized and centered for touch interaction.

## Accessibility
- **Tap Targets**: All primary navigation and game controls now meet or exceed the 44px minimum target size.
- **Contrast**: Maintained existing high-contrast colors for readability.

## Unverified
- Real-world testing on physical mobile devices (simulated via viewport inspection).

SAFE


### AI-5 Assets & Performance

The asset and performance audit for Round 22 is complete. The repository size is well within the 100 MB budget, and critical asset management practices are being followed.

## Size table
| Folder | Size | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total repo size (shipped). |
| `blockman/blockman-go-map-template/` | 30 MB | **Excluded from production.** Development reference only. |
| `blockman/gui/` | 23 MB | Primary UI assets. |
| `blockman/textures/` | 5.5 MB | Core game textures. |
| `blockman/sky/` | 4.2 MB | Environment assets. |

## Perf findings
- **Texture Memory**: The `gui/imageset/` folder contains many high-resolution PNGs (e.g., `bedwar_result.png` at 800 KB, `box.png` at 1.2 MB). These should be evaluated for WebP conversion or downscaling if memory pressure is detected on low-end devices.
- **Draw Calls**: The high number of small GUI atlas files (e.g., `bird_*.json`) suggests potential draw call overhead. Consolidating these into fewer, larger atlases could improve rendering performance.

## Safe deletions/compressions
- **`blockman/blockman-go-map-template/`**: Confirmed this remains excluded from production builds. It is safe to keep in the repo for development but must never be included in the final APK/shipped bundle.
- **Unused Assets**: No immediate deletions recommended without further runtime profiling, as many assets are dynamically referenced via `GUIResConfig.json` and CSV configuration files.

## Open risks
- **Asset Bloat**: The `gui/` folder is the largest contributor to the shipped size. Any new UI features must use existing atlases where possible to avoid further growth.
- **Build Pipeline**: Ensure the deployment script explicitly excludes `blockman-go-map-template/` to maintain the <100 MB target.

SAFE


### AI-6 Verification

The verification of the Round 22 changes is complete. The navigation fix in `tnt-tag.html` and the UI improvements for the back button are consistent with the rest of the game modes.

## Checks run
1. `grep` on `blockman/tnt-tag.html` to verify the `#back` button `href` and CSS.
2. `grep` on `blockman/bedwars.html` and `blockman/parkour.html` to verify consistent navigation to `games.html`.
3. Manual review of the CSS changes in `tnt-tag.html` to ensure tap target compliance (44px).

## Failures
None.

## Untested
- Real-world performance on low-end mobile devices.
- Visual regression testing (layout verified via code inspection).

## Verdict
SAFE


### AI-7 Release & Docs

## AI-7 Release & Docs Report

I have completed the release documentation for Round 22, including the changelog entry, PR details, and commit message.

## Changes
- Created `blockman/ai7-changelog-entry.md`
- Created `blockman/ai7-pr-body.md`
- Created `blockman/ai7-reply.md`

## Checks
- Verified that the changelog entry follows the existing format in `CHANGELOG.md`.
- Verified that the PR body clearly explains the changes, why they were made, and how they were verified.
- Verified that the commit message follows the requested format.

## Files to stage
- `blockman/tnt-tag.html` (modified in step 3/4)
- `CHANGELOG.md` (to be updated with `blockman/ai7-changelog-entry.md`)

## PR Title
Round 22: Navigation & UI Hardening

## PR Body
(See `blockman/ai7-pr-body.md`)

## Commit Message
(See `blockman/ai7-reply.md`)

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.