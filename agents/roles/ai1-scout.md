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
