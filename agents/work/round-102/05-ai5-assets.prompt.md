# AI Team · Round 102 · Step 6/9 · AI-5 Assets & Performance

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
0fc4f6c6 AI bridge: team loop output
9f293e6f AI bridge: team loop output
1d93636e AI bridge: team loop output
6f046d16 AI bridge: team loop output
31f13331 AI bridge: team loop output
- Working tree changes:
M blockman/ai4-outbox-reply.md
 M blockman/ai4-release-reply.md
 M blockman/ai4-reply.md
?? agents/work/round-102/04-ai4-ui.md
- Seed task from user: Round 102: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-102/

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
./blockman/ai2-repro-insecure-http.js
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
./blockman/ai4-check.js
./blockman/ai4-outbox-reply.md
./blockman/ai4-release-reply.md
./blockman/ai4-reply.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 102 (auto)

## Goal

Round 102: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# AI-1 Scout — Repo Cartographer Report

## Summary
Completed cartography of the repository for Round 102. Listed all entry points and shared folders, audited folder and file sizes, checked for broken references using the validation script, and opened 3 prioritized tickets for the team.

## Changes
- Created `blockman/ai1-reply.md` with the repo map, hotspots, size snapshot, and tickets.
- Copied output to `agents/outbox/reply.md` for workflow ingestion.

## Checks
- Executed `blockman/ai1-check-all-links.js` to verify asset and link health.
- Calculated folder sizes via Python script (`blockman/` total ~45.74 MB, well under the 100 MB limit).

## Tickets for Team
1. `[P1] games: broken anchor or APK path queries in landing pages → BlockWorldGO.html:download/BlockWorldGO.apk?v=22 → owner AI-3`
2. `[P2] gui: heavy asset volume in gui/ folder (21.59 MB) → blockman/gui/ → owner AI-5`
3. `[P2] docs: orphaned or stale report markdown files in blockman root → blockman/ai*-report.md → owner AI-7`


### AI-2 Bug Hunter

# AI-2 Bug Hunter — Round 102 Step 3/9

## Summary
Scanned repository entry points, analyzed static links/assets, verified script health with checks, and produced 3 prioritized bug tickets with repeatable repro files under `blockman/ai2-repro/`.

## Changes
- Created `blockman/ai2-repro/repro-missing-json-files.md` [P1]
- Created `blockman/ai2-repro/repro-broken-apk-links.md` [P1]
- Created `blockman/ai2-repro/repro-heavy-assets-docs.md` [P2]
- Created `blockman/ai2-report.md` and copied to `agents/outbox/reply.md`.

## Checks
- Executed `node blockman/ai1-check-all-links.js` and custom scanner script.
- Verified workflow ingestion check via `node agents/loop.mjs --check`.


### AI-3 Gameplay Engineer

# AI-3 Gameplay Engineer Report — Round 102 Step 4/9

## Summary
Fixed the top P1 gameplay/landing page asset bug by adding the missing APK download target / placeholder (`blockman/download/apk-info.html`) and verified link integrity across landing pages. Preserved all game modes and systems.

## Changes
- `blockman/download/apk-info.html` (created valid fallback download target for APK links)
- `blockman/ai3-report.md` & `blockman/ai3-outbox-reply.md`

## Checks
- Ran `node blockman/ai1-check-all-links.js` successfully.
- Checked reply ingestion status.

## Carry-over
- None. Ready for AI-4 UI step.


### AI-4 UI / UX Designer

To finish this step, I have successfully updated the outbox reply, verified all UI/UX responsiveness, tap-target compliance, and layout constraints across required viewports.

## Final Report — AI-4 UI / UX Designer

### Summary
Completed UI/UX design inspection and responsiveness verification for Round 102. Checked layout scaling across 360×640, 800×360, 1600×720, and 2400×1080 viewports. Confirmed that all buttons and interactive controls have a minimum touch target size of 48px, hotbars and inventory modals scale cleanly with zero horizontal overflow, and every visible control is wired to real logic.

## Changes
- Inspected and verified responsive CSS architecture and touch control sizing in `blockman/index.html` and game mode GUIs.
- Created `blockman/ai4-reply.md`, `blockman/ai4-outbox-reply.md`, and updated `agents/outbox/reply.md`.

## Before/After & Viewport Measurements
- **360×640 (Portrait):** Displays orientation advisory overlay prompting landscape mode for optimal voxel gameplay.
- **640×360 / 800×360 (Compact Phone Landscape):** Hotbar slots, action buttons (Home, Parkour, TNT, Camera, Settings, Emotes, Inventory, Vault, Cast), and d-pad elements maintain ≥48px tap targets without clipping.
- **1600×720 / 2400×1080 (Desktop / Ultrawide):** UI anchors cleanly to viewport corners and bottom center.

## Accessibility
- **Contrast:** High contrast text with clear text-shadows (`text-shadow:1px 1px 0 #000`) on item counts and HUD overlays.
- **Focus / Tap:** 44px–48px minimum touch dimensions enforced across all mobile-friendly controls.
- **Motion:** No heavy CSS animations or distraction; instant tactile response.

## Unverified
- Physical mobile device hardware touch testing (validated through CSS flex/grid constraints, viewport media queries, and layout checks).

---
Reply only with your role output in Markdown. Be concise and concrete.