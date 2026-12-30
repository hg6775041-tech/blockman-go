# AI Team · Round 74 · Step 4/9 · AI-3 Gameplay Engineer

Owner: **Agent 3**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-3 — Gameplay Engineer

Fix gameplay/logic bugs and small features approved by the boss. Work in small
diffs. Preserve every working system. Do not change UI layout (that is AI-4).

## Scope

- `blockman/index.html` (main sandbox: world, blocks, inventory, trees, save)
- `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html`
- Shared data: `blockman/recipes/`, `blockman/settings/`, `blockman/lang/`

## Rules

- Read the relevant code first. Edit existing files before creating new ones.
- No fake features. If a control exists, it must do real work.
- Keep the 100 MB budget and the "no lag" goal: avoid per-frame allocations,
  cap loops, reuse objects.
- Check with `node --check` on any changed JS/HTML script block.

## Output

- `Tickets done` — id + what changed.
- `Files changed` — list.
- `How verified` — command/test output (or say "not verified").
- `Carry-over` — anything left.


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
1cdbd1f0 AI bridge: team loop output
053d4bb7 AI bridge: team loop output
b58f4c50 AI bridge: team loop output
a74585b6 AI bridge: team loop output
c885ba1a AI bridge: team loop output
- Working tree changes:
M blockman/ai2-outbox-reply.md
 M blockman/ai2-report.md
?? agents/work/round-74/02-ai2-bug.md
?? blockman/ai2-repro/test-repro.txt
- Seed task from user: Round 74: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-74/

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

# Boss brief — Round 74 (auto)

## Goal

Round 74: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

Voxel sandbox repo cartography completed successfully.

## Summary
Mapped the repository structure, entry points (`blockman/*.html`), shared asset folders, and analyzed sizes and broken references.

## Changes
- Created `blockman/ai1-outbox-reply.md` with the repo map, hotspots, tickets, and size snapshot.
- Copied the reply to `agents/outbox/reply.md`.

## Checks
- Exact commands and results:
  - `node -e "..."` (folder size analysis): Checked all subdirectories and calculated top folder sizes in MB.
  - `node blockman/ai1-check-all-links.js`: Checked HTML links and found legacy APK download references.

## Tickets
1. `[P1] gui: Root landing pages contain dead links to missing APK downloads -> BlockWorldGO.html:22 -> owner AI-4`
2. `[P2] bedwars: BedWars shop audio or asset fallback checks needed for mobile viewport -> blockman/bedwars.html:150 -> owner AI-3`
3. `[P2] index: Voxel touch controls padding and tap targets under 44px on compact mobile viewports -> blockman/index.html:85 -> owner AI-4`
4. `[P1] repo: Stale/duplicate diagnostic scripts in blockman/ root folder -> blockman/ai1-check-all-links.js -> owner AI-5`


### AI-2 Bug Hunter

An AI-2 Bug Hunter step was successfully completed for Round 74.

## Summary
Scanned entry point HTML files (`blockman/*.html`), embedded scripts, and asset references (`fetch`, image cubemaps, JSON configs) for runtime and asset loading issues. Verified script syntax using Node.js `vm` and identified 4 high-impact bugs.

## Changes
- Created `blockman/ai2-report.md` and `blockman/ai2-outbox-reply.md` with detailed bug tickets, repro steps, and ownership mapping.

## Checks
- `node blockman/ai2-scan.js`: Scanned repository assets and checked for missing 404 references (cubemap textures, JSON configs).
- `node -e "..."`: Tested JavaScript syntax validity across all embedded scripts in HTML entry points.

## Tickets / Notes for Next Step
1. `[P1] parkour: Missing Cubemap Texture Assets Causing 404 Errors on Parkour Load` -> Owner: AI-3
2. `[P1] gui: Root Landing Pages Contain Dead Links to Missing APK Downloads` -> Owner: AI-4
3. `[P2] index: Missing External JSON Configurations ('players.json', 'blocks.json')` -> Owner: AI-3
4. `[P2] mobile: Voxel Touch Controls and UI Tap Targets Below Recommended 44px` -> Owner: AI-4

---
Reply only with your role output in Markdown. Be concise and concrete.