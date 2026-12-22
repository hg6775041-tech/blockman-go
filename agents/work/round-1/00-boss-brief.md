# Boss — Brief & Design Direction — Round 1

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
