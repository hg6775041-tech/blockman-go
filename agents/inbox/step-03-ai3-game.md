# AI Team · Round 64 · Step 4/9 · AI-3 Gameplay Engineer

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
60c48031 AI bridge: team loop output
285cc9b4 AI bridge: team loop output
395c1ba3 AI bridge: team loop output
e80bb2bf AI bridge: team loop output
d3578db6 AI bridge: team loop output
- Working tree changes:
M blockman/ai2-outbox-reply.md
 M blockman/ai2-report.md
?? agents/work/round-64/02-ai2-bug.md
?? blockman/ai2-repro/dead-urls-map.md
?? blockman/ai2-repro/hardcoded-urls.md
?? blockman/ai2-repro/missing-assets.md
?? blockman/ai2-repro/mobile-overflow.md
?? blockman/ai2-repro/stale-links.md
- Seed task from user: Round 64: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-64/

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
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply-final.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 64 (auto)

## Goal

Round 64: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# Repo map
- `blockman/`: Main game directory.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag).
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Shared assets.
  - `engine/`: Core logic and settings.
- `agents/`: AI team coordination and task management.

# Hotspots
- `blockman/index.html`: Central entry point, likely to break if navigation or settings change.
- `blockman/GLTFLoader.js`: Complex dependency, prone to versioning/compatibility issues.
- `blockman/gui/`: Large folder (23MB), high risk of asset bloat and UI overflow.
- `blockman/blockman-go-map-template/`: Large folder (30MB), contains many external URLs and legacy paths.

# Tickets
- [P0] Assets: Many `json` files in `gui/imageset/` contain hardcoded `http` links to `texturepacker` → `blockman/gui/imageset/*.json` → AI-5
- [P1] Assets: `blockman-go-map-template/modelRes.json` contains dead/external `http` URLs → `blockman/blockman-go-map-template/modelRes.json` → AI-5
- [P2] Docs: `blockman/bedwars/CREDITS.md` contains external `mediafire` links which may be stale → `blockman/bedwars/CREDITS.md` → AI-7
- [P2] Assets: `blockman/engine/Media/Setting/words.txt` contains many external `http` links, some likely dead/suspicious → `blockman/engine/Media/Setting/words.txt` → AI-5

# Size snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB


### AI-2 Bug Hunter

The AI-2 Bug Hunter role has completed its task for Round 64. I have scanned the repository for common failure classes, including JS syntax/runtime errors, broken asset paths, and UI responsiveness issues.

## Changes
- Created `blockman/ai2-repro/` directory.
- Created individual bug repro files:
  - `blockman/ai2-repro/hardcoded-urls.md`
  - `blockman/ai2-repro/missing-assets.md`
  - `blockman/ai2-repro/mobile-overflow.md`
  - `blockman/ai2-repro/dead-urls-map.md`
  - `blockman/ai2-repro/stale-links.md`
- Created `blockman/ai2-report.md` and `blockman/ai2-outbox-reply.md` with the final report.

## Checks
- `grep -r "http" blockman/gui/imageset/` confirmed that many JSON assets contain hardcoded external URLs to `texturepacker`.
- `ls blockman/` confirmed the repository structure and identified potential missing assets.

## Tickets
1. **Hardcoded External URLs in JSON Assets** (P1, AI-5)
2. **Missing APK/Game Assets** (P0, AI-5)
3. **Mobile Viewport Overflow** (P1, AI-4)
4. **Broken Asset Paths in Map Template** (P1, AI-5)
5. **Unused/Orphaned Documentation** (P2, AI-7)

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.