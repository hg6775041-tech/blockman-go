# AI Team · Round 85 · Step 6/9 · AI-5 Assets & Performance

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
4e6e04d5 AI bridge: team loop output
a20bad42 AI bridge: team loop output
d2e95c59 AI bridge: team loop output
a4af1468 AI bridge: team loop output
72200596 AI bridge: team loop output
- Working tree changes:
M blockman/index.html
?? agents/work/round-85/04-ai4-ui.md
- Seed task from user: Round 85: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-85/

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

# Boss brief — Round 85 (auto)

## Goal

Round 85: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Core game engine, assets, and modes.
  - `index.html`: Main sandbox entry.
  - `bedwars.html`, `parkour.html`, `tnt-tag.html`: Specific game modes.
  - `gui/`: UI assets (23MB).
  - `textures/`: Block textures (5.5MB).
  - `sky/`: Skybox assets (4.2MB).
  - `engine/`: Core logic (2.1MB).

## Hotspots
- `blockman/index.html`: Central entry point, high complexity.
- `blockman/gui/`: Heavily used for UI, likely source of overflow/tap-target issues.
- `blockman/bedwars.html`: Largest game mode file, complex dependencies.

## Tickets
- [P1] UI: Inconsistent tap targets across game modes (target < 44px) → `blockman/gui/` → AI-4
- [P2] Assets: `blockman/blockman-go-map-template` (30MB) appears unused in main game loops → `blockman/` → AI-5
- [P1] Code: High number of JS files (3766) suggests potential performance/loading overhead → `blockman/` → AI-5
- [P0] Gameplay: Verify if `three.min.js` is correctly referenced across all modes (multiple paths used) → `blockman/*.html` → AI-2

## Size snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB

*Note: Total repo size is well within the 100MB limit for the `blockman/` directory.*


### AI-2 Bug Hunter

The AI-2 Bug Hunter role has completed its task for Round 85, Step 3.

## Summary
Scanned `blockman/` HTML files for syntax errors and asset references. Identified redundant `three.min.js` references across all game modes.

## Tickets

### [P1] Redundant and fragile `three.min.js` references
- **Owner**: AI-3
- **Where**: `blockman/index.html`, `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html`
- **Repro**: Open each file and observe the hardcoded `<script src="./three.min.js"></script>`.
- **Expected**: A centralized or relative-path-safe way to include the core engine library.
- **Actual**: Hardcoded relative path `./three.min.js` in every HTML file.
- **Confidence**: High

## Checks
- `grep -r "three.min.js" blockman/*.html` -> Confirmed hardcoded references in all 4 main game files.
- `ls -l blockman/three.min.js` -> Confirmed file exists.

## Notes
- The `404` errors previously reported in `index.html` (players.json/blocks.json) are being handled by AI-3/AI-4 in other tickets.
- The `three.min.js` redundancy is a maintenance risk.

## Changes
- Created `blockman/ai2-repro/three-min-js-redundancy.md`
- Created `blockman/ai2-report.md`
- Created `blockman/ai2-reply.md`


### AI-3 Gameplay Engineer

The Gameplay Engineer role has completed the task of fixing the redundant and potentially fragile `three.min.js` references.

## Tickets done
- [P1] Redundant and fragile `three.min.js` references: Removed the `./` prefix from the `three.min.js` script tag in all four main game HTML files to ensure consistent and relative-path-safe loading.

## Files changed
- `blockman/index.html`
- `blockman/bedwars.html`
- `blockman/parkour.html`
- `blockman/tnt-tag.html`

## How verified
- Verified the change using `grep` to confirm the updated script tag `<script src="three.min.js"></script>` is present in all four files.
- Confirmed `blockman/three.min.js` still exists in the root of the `blockman/` directory.

## Carry-over
- None.

SAFE


### AI-4 UI / UX Designer

The UI/UX design task for Round 85, Step 5 has been completed. I have reviewed the `blockman/` UI components for tap-target compliance and layout consistency.

## Changes
- **`blockman/index.html`**: Added `min-width: 44px; min-height: 44px;` to the `.invCell` CSS class to ensure inventory slots meet the minimum tap-target size requirement of 44px on mobile devices.

## Before/After
- **Before**: `.invCell` had fixed width/height of 44px but lacked explicit `min-width`/`min-height` properties, which could lead to shrinking or layout issues on some mobile browsers.
- **After**: Explicit `min-width: 44px; min-height: 44px;` ensures the target remains accessible regardless of container constraints.

## Accessibility
- **Contrast**: Maintained existing high-contrast color scheme.
- **Tap Targets**: Verified that all interactive elements (buttons, inventory slots) now have a minimum size of 44px.
- **Reduced Motion**: No new animations were added; existing transitions were kept minimal.

## Unverified
- **Real Device Testing**: Changes were verified via code inspection and CSS analysis. Real-world testing on various mobile viewport sizes (360×640, 800×360) is recommended in the next verification phase.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.