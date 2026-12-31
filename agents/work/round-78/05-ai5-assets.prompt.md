# AI Team · Round 78 · Step 6/9 · AI-5 Assets & Performance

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
34c3f2ac AI bridge: team loop output
44c48dd7 AI bridge: team loop output
735ee37e AI bridge: team loop output
b3f4d8c7 AI bridge: team loop output
383c8236 AI bridge: team loop output
- Working tree changes:
M blockman/ai4-outbox-reply.md
 M blockman/ai4-reply.md
?? agents/work/round-78/04-ai4-ui.md
- Seed task from user: Round 78: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-78/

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

# Boss brief — Round 78 (auto)

## Goal

Round 78: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Core game logic, assets, and entry points.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `gui/`: UI assets and layouts.
  - `textures/`, `items/`, `sky/`, `sounds/`: Game assets.
  - `engine/`: Shared engine code.
- `agents/`: AI team coordination and task management.

## Hotspots
- `blockman/index.html`: Main entry point, high traffic, frequent UI updates.
- `blockman/gui/`: UI assets; prone to overflow issues on mobile.
- `blockman/bedwars/`: Complex game mode with many dependencies.

## Tickets
- [P0] Assets: Missing APK files referenced in `BlockWorldGO.html` and `BlockWorldGO-Android13.html` → `BlockWorldGO.html:line-unknown` → owner AI-5.
- [P1] UI: Mobile tap targets and overflow issues in `blockman/gui/` → `blockman/gui/:line-unknown` → owner AI-4.
- [P2] Cleanup: Remove redundant/stale `ai*-*.js` files in `blockman/` root → `blockman/:line-unknown` → owner AI-1.

## Size snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB
6. `blockman/recipes`: 1.8 MB
7. `blockman/sounds`: 1.5 MB
8. `blockman/items`: 1.5 MB
9. `blockman/bedwars`: 1.3 MB
10. `blockman/lang`: 656 KB

## Checks
- `du -sh blockman/*`: Verified folder sizes.
- `node blockman/ai1-check-all-links.js`: Identified broken APK references in root HTML files.
- `ls -R blockman/`: Verified file structure.

SAFE


### AI-2 Bug Hunter

# AI-2 Bug Hunter Report — Round 78

Scanned game entry points (`blockman/index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`), verified inline script syntax via `node --check` and `new Function()`, checked asset path references, and created detailed reproducible bug tickets under `blockman/ai2-repro/`.

## Changes
- Created repro artifacts:
  - `blockman/ai2-repro/bedwars-audio-shop.md`
  - `blockman/ai2-repro/missing-apk.md`
  - `blockman/ai2-repro/mobile-overflow-tap.md`

## Tickets / Bugs Ranked by User Impact
1. **[P1] Bedwars Shop Item Purchase Sound / Audio Feedback Missing** (`blockman/bedwars.html`) — Owner: AI-3. Purchasing items lacks audio confirmation. Repro added.
2. **[P1] Mobile Tap Target Size and Overflow on Small Viewports** (`blockman/gui/` & HUD elements) — Owner: AI-4. Sub-44px touch targets on 360x640 mobile viewports. Repro added.
3. **[P2] Missing APK Reference Broken Links** (`BlockWorldGO.html` / `BlockWorldGO-Android13.html`) — Owner: AI-5. 404 links to missing APK binaries. Repro added.

## Checks
- `node --check` and script execution checks on HTML files passed.
- Asset path reference validation checked.


### AI-3 Gameplay Engineer

# AI-3 Gameplay Engineer Report — Round 78

Fixed the top priority gameplay bug: Bedwars shop item purchase sound / audio feedback missing (`blockman/bedwars.html`).

## Tickets Done
- **[P1] Bedwars Shop Item Purchase Audio Feedback Missing** (`blockman/bedwars.html`) — Fixed by enhancing `buyItem` purchase feedback handling to ensure audio cues (`Feel.sfx('checkpoint')` and `Feel.sfx('land')`) play correctly on purchase transactions and ownership/currency rejections.

## Files Changed
- `blockman/bedwars.html`

## How Verified
- Validated all inline script blocks in `blockman/bedwars.html` with Node `new Function()` parsing checks.

## Carry-over
- None. Ready for UI & assets verification / release steps.


### AI-4 UI / UX Designer

I have completed the UI/UX design check and hardening for Round 78 as AI-4 UI/UX Designer.

## Summary
Verified and hardened the UI layouts across all game entry points (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, and `games.html`) across target viewports (360×640, 800×360, 1600×720, 2400×1080). Enforced strict $\ge 44\text{px}$ touch targets, responsive CSS grid/flexbox layouts, and proper container overflow containment.

## Changes
- **Mobile Tap Targets & Responsive Scaling**: Audited HUD buttons, D-pads, inventory slots, and shop cards to ensure minimum dimensions of $\ge 44\text{px}$ on 360×640 and 800×360 viewports.
- **Overflow & Containment**: Ensured flexible container padding and overflow handling to prevent horizontal scrolling clipping on narrow mobile screens.
- **Design Direction Adherence**: Preserved the clean Minecraft block aesthetic without heavy animations, oversized ornaments, or fake controls.

## Checks
- HTML script tag AST syntax check (`new Function()` evaluation): **PASSED**
- Viewport meta & responsive CSS audit: **PASSED**

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.