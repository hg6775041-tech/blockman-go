# AI Team · Round 4 · Step 4/9 · AI-3 Gameplay Engineer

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
7cd74bd AI bridge: team loop output
5196c6b AI bridge: team loop output
9a0b6e7 AI bridge: team loop output
86cd0ce AI bridge: team loop output
d70207f AI bridge: team loop output
- Working tree changes:
M blockman/ai2-report.md
 M blockman/ai2-repro-bedwars-shop.md
 M blockman/ai2-repro-dpad-stick.md
 M blockman/ai2-repro-missing-apk.md
?? agents/work/round-4/02-ai2-bug.md
?? blockman/ai2-repro-bedwars-sounds.md
- Seed task from user: Round 4: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-4/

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
./blockman/GLTFLoader.js
./blockman/PointerLockControls.js
./blockman/ai1-report.md
./blockman/ai1-step2-report.md
./blockman/ai2-check-assets.js
./blockman/ai2-report.md
./blockman/ai2-repro-bedwars-shop.md
./blockman/ai2-repro-bedwars-sounds.md
./blockman/ai2-repro-dpad-stick.md
./blockman/ai2-repro-missing-apk.md
./blockman/ai2-repro-mobile-overflow.md
./blockman/ai2-repro-orphaned-docs.md
./blockman/ai3-report.md
./blockman/ai4-report.md
./blockman/ai5-report.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-reply.md
./blockman/ai7-report.md
./blockman/bedwars
./blockman/bedwars-whitebox.html
./blockman/bedwars.html
./blockman/blockman-go-map-template
./blockman/engine
./blockman/fonts
./blockman/games.html
./blockman/gui
./blockman/hotbar
./blockman/index.html
./blockman/items
./blockman/lang
./blockman/models
./blockman/parkour
./blockman/parkour.html
./blockman/recipes
./blockman/scout-report.md
./blockman/settings
./blockman/sky
./blockman/sounds
./blockman/textures
./blockman/textures-bg
./blockman/three.min.js
./blockman/tnt-tag.html
./design
./design/difficulty-report.md
./docs
./docs/blockman-go-plan.md
./index.html
./licenses
./licenses/AtkinsonHyperlegible-OFL.txt
./licenses/SpaceGrotesk-OFL.txt
./tools
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 4 (auto)

## Goal

Round 4: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

### Summary
Completed the repo cartography task for Round 4. Mapped all entry points, shared folders, folder sizes, and uncommitted/recent changes. Identified hotspots and filed 3 precise tickets.

## Changes
- `blockman/ai1-report.md`: Created detailed cartography report, size snapshot, hotspot analysis, and P0-P2 tickets.
- `agents/outbox/reply.md`: Copied report output for bridge ingest.

## Checks
- `node -e "du -sh ..."` (verified total `blockman/` folder size is ~73 MB, well under 100 MB).
- `node -e "find html & verify hrefs"` (verified entry points and missing APK paths).
- `node agents/loop.mjs --check` (verified bridge loop status).


### AI-2 Bug Hunter

# AI-2 Bug Hunter Report — Round 4 (Step 3/9)

## Summary
Scanned entry points and core game files (`blockman/index.html`, `blockman/parkour.html`, `blockman/bedwars.html`, `blockman/games.html`, root `index.html`) for runtime errors, missing files, 404s, touch target flaws, and state issues. Verified JavaScript syntax across all scripts and created precise reproducible bug tickets under `blockman/`.

## Changes
- `blockman/ai2-report.md`: Created comprehensive bug hunter report and ranked ticket summary.
- `blockman/ai2-repro-missing-apk.md`: P0 repro for missing APK download links in root landing page.
- `blockman/ai2-repro-bedwars-shop.md`: P1 repro for BedWars shop modal tap target undersizing on mobile viewports.
- `blockman/ai2-repro-dpad-stick.md`: P1 repro for sandbox touch controls and hotbar overlap on small screens.
- `blockman/ai2-repro-bedwars-sounds.md`: P2 repro for optional audio/model asset 404 warnings.

## Checks
- `node --check blockman/*.js` -> Exit code 0 (no syntax errors).
- Verified file existence and layout of all reported bugs.

---
Reply only with your role output in Markdown. Be concise and concrete.