# AI Team · Round 1 · Step 3/9 · AI-2 Bug Hunter

Owner: **Agent 2**

## How to work
1. Read this file and do the role task in your own shell (repo root: /workspace/chats/f572d79fb8bfd46e00164e7c).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-2 — Bug Hunter

Find real bugs and prove them. Prefer a repeatable repro over a guess. Do not
rewrite features; hand fixes to AI-3 (gameplay) or AI-4 (UI).

## Tasks

1. Read AI-1's repo map and the boss's brief for scope.
2. Scan for common failure classes:
   - JS syntax/runtime errors (`node --check` on extracted scripts, browser
     console errors on load).
   - Null/undefined access, wrong variable names, off-by-one in loops.
   - Broken asset paths (404), missing files, case mismatch.
   - UI that lies (button with no handler, counter that never changes).
   - State bugs: save/load, inventory count, timers, cooldowns.
   - Mobile: touch input conflicts, viewport overflow.
3. For each bug, write a minimal repro (steps or a small script) under
   `agents/work/round-N/ai2-repro/`.
4. Rank by user impact. Max 5 tickets.

## Output

For each bug:
- `Title`, `Severity` (P0–P2), `Owner` (AI-3/AI-4/AI-5)
- `Where` — `file:line`
- `Repro` — exact steps or command
- `Expected` vs `Actual`
- `Confidence` — high/medium/low


---
## Shared context
- Repo: https://github.com/hg6775041-tech/ChatVerse.git @ freebuff/f572d79fb8bfd46e00164e7c
- Last commits:
4325c0ae Start round 1: boss brief and AI-1 Scout task, new public repo docs
5ade052b Open the AI team to 4 agents and add public join instructions
74fe9018 Document signals and how to invite the second AI on GitHub
b7d70a2d Add Blockman GO-style game workspace and the 7-agent + Boss AI team loop
b66538ff Import cloud project files
- Working tree changes:
?? agents/work/round-1/01-ai1-scout.md
- Seed task from user: Round 1: verify the game baseline and find the top bugs in the Blockman GO-style game
- Backlog: []
- Round artifacts dir: agents/work/round-1/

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
./agents/README.md
./agents/inbox
./agents/join.md
./agents/loop.mjs
./agents/outbox
./agents/roles
./agents/state.json
./agents/team.json
./agents/work
./android
./android-apk
./android-apk/.github
./android-apk/.gradle
./android-apk/README.md
./android-apk/app
./android-apk/build.gradle
./android-apk/gradle.properties
./android-apk/settings.gradle
./android/build.sh
./android/index.html
./android/src
./artifacts
./artifacts/bedwars-phase1
./artifacts/bg-grass-blockman-go.jpg
./artifacts/bg-sand-blockman-go.jpg
./artifacts/bg-screen-blockman-go.jpg
./artifacts/bg-sun-blockman-go.jpg
./artifacts/bg-water-blockman-go.jpg
./artifacts/bw-blocks.png
./artifacts/bw-final.png
./artifacts/bw-fix-1.png
./artifacts/bw-fix-2.png
./artifacts/bw-fix-3.png
./artifacts/bw-fix-4.png
./artifacts/bw-fix-5.png
./artifacts/bw-freeze.png
./artifacts/bw-heal.png
./artifacts/bw-held.png
./artifacts/bw-held2.png
./artifacts/bw-hud1.png
./artifacts/bw-hud2.png
./artifacts/bw-hud3.png
./artifacts/bw-inv.png
./artifacts/bw-inv2.png
./artifacts/bw-look1.png
./artifacts/bw-look2.png
./artifacts/bw-look3.png
./artifacts/bw-look4.png
./artifacts/bw-look5.png
./artifacts/bw-look6.png
./artifacts/bw-look7.png
./artifacts/bw-look8.png
./artifacts/bw-magic-final.png
./artifacts/bw-magic-fire.png
./artifacts/bw-moon-final.png
./artifacts/bw-moon-final2.png
./artifacts/bw-moon-final3.png
./artifacts/bw-moon-shot.png
./artifacts/bw-moon.png
./artifacts/bw-moon2.png
./artifacts/bw-moon3.png
./artifacts/bw-moon4.png
./artifacts/bw-night.png
./artifacts/bw-open.png
./artifacts/bw-spawn-a.png
./artifacts/bw-spawn-b.png
./artifacts/bw-sun.png
./artifacts/bw-sun2.png
./artifacts/bw-sun3.png
./artifacts/bw-sun4.png
./artifacts/bw-texture-pack.png
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 1

## Goal

Verify the Blockman GO-style game baseline: prove the pages load clean, measure
size, and find the top real bugs before adding any new feature.

## Tasks

| # | Owner | Priority | Ticket | Acceptance check |
|---|---|---|---|---|
| 1 | AI-1 Scout | P0 | Map `blockman/`: list the 4 game pages, shared asset folders and sizes; find broken links in `blockman/games.html` and missing asset refs. | Repo map + tickets with `file:line` |
| 2 | AI-2 Bug Hunter | P0 | Load `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html` in a headless browser. Collect console errors and 404s. Write one repro per real bug. | Console/404 log + repro steps |
| 3 | AI-3 Gameplay | P1 | Fix the top P0 gameplay bug found by AI-2 with a small diff. Do not change UI. | `node --check` passes; bug no longer reproduces |
| 4 | AI-4 UI | P1 | Check the main game UI at 360×640, 800×360, 1600×720. Fix overflow, tiny tap targets, and any control that does nothing. | Before/after notes per viewport |
| 5 | AI-5 Assets/Perf | P1 | Size report: top folders by MB, total `blockman/` size, confirm under 100 MB. List dead/unused assets. | Number table + list |
| 6 | AI-6 Verify | P0 | Run the checks: `node --check`, server + page load, console errors, 404s, size. State SAFE or NOT SAFE. | Pass/fail table with evidence |
| 7 | AI-7 Release | P1 | Update `CHANGELOG.md` for this round. Write PR text. Do not push by yourself. | Changelog entry + PR text |

## Design direction

- Compact and modern. No oversized decorations, no heavy animation.
- Every visible button must do real work; remove fake controls.
- Tap targets at least ~44 px on phone (360×640).
- Keep the Minecraft texture look and the blocky 3D world.
- Layout must not overflow at 800×360 landscape.

## Do not touch

- Do not rebuild from scratch. Keep `bedwars.html`, `parkour.html`,
  `tnt-tag.html` working.
- Do not commit `blockman/blockman-go-map-template/` into shipped builds.
- No secrets or tokens in the repo.

## Next

Agent 1 (AI-1 Scout) starts now: read the new inbox prompt and report the repo
map and tickets.


### AI-1 Scout — Repo Cartographer

# AI-1 Scout — Round 1 (relayed by user, verified by Boss)

Scope: read-only map of `blockman/`. No game code changed.

## Repo map

- `blockman/index.html` — main Blockman GO-style sandbox (Three.js voxel world).
- `blockman/bedwars.html` — BedWars PvP mode; loads `bedwars/world.js` (APK/offline)
  or `bedwars/world.json` (HTTP).
- `blockman/bedwars/` — `core.js`, `world.json`, `CHANGELOG.md`,
  `CREDITS.md`, `DESIGN.md`. **No `world.js`.**
- `blockman/parkour.html` + `blockman/parkour/`
- `blockman/tnt-tag.html`
- `blockman/games.html` — game menu.
- Shared assets: `textures/` (877 files, 3.9 MB), `textures-bg/` (96 files,
  306 KB), `items/` (249 icons, 961 KB), `sky/` (4.2 MB), `sounds/` (1.3 MB),
  `models/` (142 KB), `fonts/` (64 KB), `recipes/` (263 KB), `settings/`
  (310 KB), `lang/` (644 KB), `hotbar/` (103 KB).
- `blockman/gui/` — 22 MB (imageset 15 MB + UI 6.7 MB). Not referenced by any
  page.
- `blockman/blockman-go-map-template/` — 21 MB Blockman GO data pack
  (reference only).
- `blockman/engine/` — 2.4 MB. `blockman/three.min.js` — 590 KB.
- `docs/blockman-go-plan.md` — audit and size budget.

## Size snapshot

- `blockman/` total: 59 MB.
- Without `blockman-go-map-template/`: 38 MB (inside the 100 MB budget).

## Hotspots

- `blockman/bedwars.html:1669` — offline/APK path loads `bedwars/world.js`,
  which does not exist.
- `blockman/games.html:52,63` — menu has only Parkour and BedWars.
- `blockman/gui/` — dead 22 MB inside the shipped folder.
- `blockman/blockman-go-map-template/` — 21 MB reference pack inside the
  shipped folder.
- `docs/blockman-go-plan.md:156` — stale note: "Git has no commits yet".

## Tickets

- [P0] BedWars offline/APK load fails: `bedwars/world.js` is missing
  (`blockman/bedwars.html:1669`) → owner AI-3 (fix) / AI-6 (verify).
- [P1] Game menu misses Sandbox and TNT Tag links (`blockman/games.html:52,63`)
  → owner AI-4.
- [P1] `gui/` (22 MB) is unused by any page (`blockman/gui/`) → owner AI-5
  (confirm then exclude from ship).
- [P1] `blockman/blockman-go-map-template/` (21 MB) sits inside the shipped
  folder → owner AI-5 (keep as reference, exclude from shipped build).
- [P2] `docs/blockman-go-plan.md:156` says "no commits yet" and has stale APK
  paths → owner AI-7.

---
Reply only with your role output in Markdown. Be concise and concrete.