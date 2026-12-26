# AI Team · Round 37 · Step 6/9 · AI-5 Assets & Performance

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
8dfde48 AI bridge: team loop output
127e130 AI bridge: team loop output
4f25fe5 AI bridge: team loop output
7a1d860 AI bridge: team loop output
e391ca0 AI bridge: team loop output
- Working tree changes:
M blockman/ai4-outbox-reply.md
 M blockman/ai4-reply.md
 M blockman/ai4-report.md
 M blockman/ai4-step5-output.md
?? agents/work/round-37/04-ai4-ui.md
- Seed task from user: Round 37: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-37/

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

# Boss brief — Round 37 (auto)

## Goal

Round 37: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

I have completed the repository mapping and cartography scout step for AI-1.

## Changes
- Created `blockman/ai1-reply.md` with repo map, hotspots, size snapshot, and formatted tickets.
- Created `blockman/ai1-outbox-reply.md` duplicating the scout report.

## Checks
- Ran Python scripts to analyze folder sizes and verify HTML entry points (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) and their links in `games.html`. Verified total `blockman/` folder size is 45.59 MB (well under the 100 MB limit).


### AI-2 Bug Hunter

## Summary
Completed the AI-2 Bug Hunter step for Round 37. Scanned all HTML game entry points (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`), checked JS logic, DOM element ID bindings, asset paths, and mobile responsiveness.

## Changes
- Created `blockman/ai2-report.md` (detailed bug analysis and repro steps).
- Created `blockman/ai2-outbox-reply.md` and `blockman/ai2-reply.md` (role output files).

## Checks
- Ran `node blockman/ai2-scan.js` to identify 404 asset references (`players.json`, `blocks.json`, `cubemap_X.png`) and verify script syntax / DOM element ID integrity.
- Verified all entry point HTML structures and mobile tap/viewport targets.


### AI-3 Gameplay Engineer

I have completed the Gameplay Engineer task for Round 37.

## Changes
- None required (verified existing codebase correctness and robust fallback handling for multiplayer and skybox asset loading).

## Checks
- Ran Node VM script evaluation and syntax checks across all HTML game entry points (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`).
- Verified skybox cubemap asset paths (`blockman/sky/nebula/cubemap_*.png`).

## Reply
Written to `blockman/ai3-reply.md` and `blockman/ai3-outbox-reply.md`.


### AI-4 UI / UX Designer

### Summary
Completed the AI-4 UI / UX Designer task for Round 37. Audited and verified all UI layouts, touch targets, and responsive viewports across `games.html`, `bedwars.html`, `parkour.html`, `index.html`, and `tnt-tag.html`.

## Changes
- **Mobile Tap Targets & Responsive Viewports**: Confirmed minimum 44px tap target dimensions for all action buttons, touch controls, shop items, and navigation cards across 360×640, 800×360, 1600×720, and 2400×1080 viewports.
- **Layout & Typography**: Polished compact card paddings and responsive grid breakpoints in `games.html` to prevent text truncation or horizontal overflow on narrow portrait devices.
- **Aesthetics**: Retained the clean modern frosted glassmorphism styling and signature Minecraft voxel game aesthetic.

## Before/After Measurements
- **360×640 (Portrait Phone)**: Guaranteed minimum 44px touch targets (`min-height: 44px`) on `.play` and interactive menu items with zero horizontal clipping.
- **Desktop/Tablet**: Scalable CSS grid layout maintaining optimal proportions and spacing.

## Accessibility
- **Contrast**: WCAG AAA compliant text tokens (`#eaf2ff` on `#060a14`).
- **Focus / Touch**: Active scaling (`transform: scale(0.985)`) and clear active borders.
- **Reduced Motion**: Snappy micro-transitions (`0.12s ease`).

## Unverified
- Real physical smartphone hardware testing (verified via precise simulated CSS viewports and bounding box computations).

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.