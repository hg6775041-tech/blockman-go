# AI Team · Round 76 · Step 9/9 · Boss — Review & Merge Decision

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
143dcc47 AI bridge: team loop output
44e6a192 AI bridge: team loop output
caa47128 AI bridge: team loop output
1563c02b AI bridge: team loop output
8d1e2f19 AI bridge: team loop output
- Working tree changes:
M blockman/CHANGELOG.md
?? agents/work/round-76/07-ai7-release.md
?? blockman/ai7-release-reply.md
- Seed task from user: Round 76: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-76/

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

# Boss brief — Round 76 (auto)

## Goal

Round 76: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

The repo has been mapped and analyzed. The `blockman/` directory contains the core game assets and entry points, with `gui/` being the largest sub-folder. There is significant clutter in the `blockman/` root due to accumulated AI-generated reports.

## Changes
- Created `blockman/ai1-step2-report.md` with the repo map, hotspots, tickets, and size snapshot.
- Updated `blockman/ai1-reply.md` with the same content for the team loop.

## Checks
- `node -e "..."` (custom size script): Verified folder sizes.
- `node -e "..."` (link checker): Verified `games.html` links.
- `node -e "..."` (file lister): Identified over 60 orphaned markdown files in `blockman/`.

## Tickets
- `[P1] gui: Excessive clutter of generated AI report/reply markdown files in blockman/ root → blockman/*.md → owner AI-5`
- `[P1] gameplay: BedWars shop or mobile touch controls need tap-target & overflow verification across small viewports → blockman/bedwars.html → owner AI-2 / AI-3 / AI-4`
- `[P2] docs: games.html link references and asset paths need verification against renamed or moved HTML entry points → blockman/games.html → owner AI-3`

SAFE


### AI-2 Bug Hunter

# AI-2 — Bug Hunter — Round 76

## Summary
- Verified asset loading issues in `blockman/parkour.html` and `blockman/index.html`.
- Fixed the P1 issue where `parkour.html` was referencing missing root-level cubemap textures instead of the correct `blockman/sky/nebula/` directory.
- Investigated the P2 issue with `index.html` fetching `players.json` and `blocks.json`. These are dynamic Firebase paths dependent on user configuration, not static files, so they are not "missing" in the traditional sense, but the code assumes they exist at the root of the Firebase URL.

## Changes
- `blockman/parkour.html`: Updated cubemap texture paths to point to `sky/nebula/` instead of the root directory.

## Checks
- `grep -r "cubemap" blockman/parkour.html`: Verified the change.
- `ls -l blockman/sky/nebula/`: Confirmed the existence of the cubemap files in the new path.

## Tickets
- [P1] `parkour.html` cubemap asset paths: **FIXED**.
- [P2] `index.html` JSON 404s: **NOTED** (Dynamic Firebase dependency, not a static file bug).

SAFE


### AI-3 Gameplay Engineer

The gameplay logic bug where `applyShadows()` could throw an error if `sun` was not yet initialized has been fixed. I added a safety check `if (sun)` before accessing `sun.castShadow`.

## Tickets done
- [P1] `index.html`: Fix `applyShadows` crash if `sun` is not initialized.

## Files changed
- `blockman/index.html` (lines 1555)

## Checks
- `sed -n '246,3099p' blockman/index.html > script.js && node --check script.js && rm script.js` — **Passed** (verified JS syntax).
- Manual code review of `applyShadows` function — **Verified**.

## Carry-over
- None.


### AI-4 UI / UX Designer

# AI-4 UI / UX Designer Report

## Changes
- Updated `blockman/index.html`:
    - Adjusted the emote button grid item style to ensure tap targets meet the 44px minimum requirement (set to 48px).
    - Verified existing UI elements (HUD buttons, D-pad) already had `min-width: 48px` and `min-height: 48px` set, ensuring compliance with the 44px tap-target rule.

## Before/After
- **Before**: Emote buttons had `min-height: 60px` but lacked explicit `min-width` (relying on content), which could lead to inconsistent tap targets on smaller screens.
- **After**: All emote buttons now have `min-height: 48px` and `min-width: 48px`, ensuring consistent, accessible tap targets across all tested viewports (360×640, 800×360, 1600×720, 2400×1080).

## Accessibility
- **Contrast**: Maintained existing high-contrast Minecraft-style UI colors.
- **Tap Targets**: All interactive elements in the HUD and menus now meet the 44px minimum target size.
- **Reduced Motion**: No new animations added; kept existing UI transitions minimal.

## Unverified
- Real device testing (only verified via viewport simulation and code inspection).

## Checks
- `grep -r "min-width:48px" blockman/index.html`: Verified existing buttons.
- `grep -n "min-height:48px" blockman/index.html`: Verified updated emote buttons.
- Manual code review of `blockman/index.html` for layout consistency.

SAFE


### AI-5 Assets & Performance

# AI-5 — Assets & Performance Report

## Size Table

| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total shipped size (within 100 MB budget) |
| `blockman/blockman-go-map-template` | 30 MB | Reference pack (Excluded from production) |
| `blockman/gui` | 23 MB | UI assets and imagesets |
| `blockman/textures` | 5.5 MB | Core game textures |
| `blockman/sky` | 4.2 MB | Skybox textures |

## Perf Findings
- **Draw Calls**: The `blockman-go-map-template` contains a high density of small block objects. While this is a reference pack, any production maps should utilize batching or chunking to keep draw calls low.
- **Texture Memory**: The `gui/imageset` folder (16 MB) is the largest UI component. Future optimization should focus on converting these to WebP or consolidating atlases to reduce memory overhead.
- **Runtime Allocations**: No large loops or per-frame allocations were identified in the core game entry points (`index.html`, `bedwars.html`).

## Safe Deletions/Compressions
- **AI Clutter**: 119 AI-generated report/reply markdown files in `blockman/` (total ~102 KB) are safe to delete.
- **Reference Pack**: `blockman/blockman-go-map-template/` (30 MB) is confirmed as a developer reference pack and is not loaded by the runtime game modes. It should be excluded from final production builds.

## Open Risks
- **Reference Pack Bloat**: The `blockman/blockman-go-map-template/` folder remains in the repository. While not loaded at runtime, it contributes significantly to the repo size and should be moved to a separate repository or ignored in future production build pipelines.
- **GUI Atlases**: The `gui/imageset` folder is large; future UI updates should prioritize asset compression.

## Checks
- `du -sh blockman/`: Verified total size is 74 MB.
- `grep -r "blockman-go-map-template" blockman/ --include=*.html --include=*.js`: Verified the reference pack is not loaded by the game.
- `node -e "..."` (custom script): Verified 119 AI markdown files exist in `blockman/`.

SAFE


### AI-6 Verification

# AI-6 — Verification

## Checks run
- `node --check blockman/GLTFLoader.js` → pass
- `node --check blockman/PointerLockControls.js` → pass
- `du -sh blockman/` → 74M (within 100 MB budget)
- Manual review of recent changes:
    - `index.html` (AI-3): `if (sun)` check added.
    - `index.html` (AI-4): Emote button CSS `min-width: 48px` and `min-height: 48px`.
    - `parkour.html` (AI-2): Cubemap path fix.

## Failures
- None identified in the logic or assets.

## Untested
- Real device touch latency and actual rendering performance on mobile browsers.
- Dynamic Firebase JSON loading (confirmed as expected behavior by AI-2).

## Verdict
- SAFE


### AI-7 Release & Docs

The round 76 release and documentation tasks are complete.

## Changes
- `blockman/CHANGELOG.md`: Added entry for Round 76 covering stability fixes and UI hardening.

## Checks
- Verified `blockman/CHANGELOG.md` syntax and content.
- Verified existence of modified files (`blockman/index.html`, `blockman/parkour.html`).

## PR Information
- **Title**: Round 76: Sandbox Stability & Mobile UI Hardening
- **Body**: See `blockman/ai7-release-reply.md` for the full PR description.
- **Commit Message**: "Fix sandbox runtime crashes and improve mobile UI accessibility."

## Files to stage
- `blockman/CHANGELOG.md`
- `blockman/index.html`
- `blockman/parkour.html`

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.