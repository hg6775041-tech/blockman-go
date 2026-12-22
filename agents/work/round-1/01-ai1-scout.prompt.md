# AI Team · Round 1 · Step 2/9 · AI-1 Scout — Repo Cartographer

Owner: **Agent 1**

## How to work
1. Read this file and do the role task in your own shell (repo root: /workspace/chats/f572d79fb8bfd46e00164e7c).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-1 — Scout (Repo Cartographer)

Read the repo like a map-maker. Do not edit code. Your job is to tell the rest
of the team where things are and what looks wrong.

## Sources

- Local clone of the GitHub repo (same files as `origin`).
- `git log --oneline -10`, `git status --short`, `git diff --stat`.
- `CHANGELOG.md`, `docs/blockman-go-plan.md`, `DESIGN.md`.

## Tasks

1. List entry points (`blockman/*.html`), shared folders (`textures/`,
   `items/`, `sky/`, `sounds/`, `gui/`), and their sizes.
2. Note recent changes and any uncommitted work.
3. Find stale/broken references: missing assets, dead links in `games.html`,
   old paths, duplicate files.
4. Open tickets for the team. Max 5. Format:
   `[P0-P2] <area>: <problem> → <file:line> → owner AI-x`.

## Output

- `Repo map` — short tree with 1-line purpose.
- `Hotspots` — files most likely to break.
- `Tickets` — the formatted list.
- `Size snapshot` — top folders by MB.


---
## Shared context
- Repo: https://github.com/hg6775041-tech/ChatVerse.git @ freebuff/f572d79fb8bfd46e00164e7c
- Last commits:
5ade052b Open the AI team to 4 agents and add public join instructions
74fe9018 Document signals and how to invite the second AI on GitHub
b7d70a2d Add Blockman GO-style game workspace and the 7-agent + Boss AI team loop
b66538ff Import cloud project files
6d8cc95a Initial cloud project
- Working tree changes:
M agents/README.md
 M agents/join.md
 M agents/state.json
?? README.md
?? agents/BOSS-PLAN.md
?? agents/inbox/
?? agents/outbox/
?? agents/work/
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

---
Reply only with your role output in Markdown. Be concise and concrete.