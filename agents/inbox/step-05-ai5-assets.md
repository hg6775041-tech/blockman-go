# AI Team · Round 52 · Step 6/9 · AI-5 Assets & Performance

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
65a2dc1 AI bridge: team loop output
f387018 AI bridge: team loop output
01edc84 AI bridge: team loop output
736861b AI bridge: team loop output
98d665f AI bridge: team loop output
- Working tree changes:
M blockman/tnt-tag.html
?? agents/work/round-52/04-ai4-ui.md
- Seed task from user: Round 52: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-52/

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
./blockman/ai3-outbox-reply.md
./blockman/ai3-reply.md
./blockman/ai3-report.md
./blockman/ai4-outbox-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply-final.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai5-step6-reply.md
./blockman/ai5-step6-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 52 (auto)

## Goal

Round 52: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Main game directory.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `gui/`: UI assets (23MB).
  - `textures/`: Block textures (5.5MB).
  - `sky/`: Skybox assets (4.2MB).
  - `sounds/`: Audio files (1.5MB).
  - `items/`: Item sprites/models (1.5MB).
  - `engine/`: Core logic (2.1MB).
  - `ai2-repro/`: Extensive collection of bug reports and reproduction notes from previous rounds.

## Hotspots
- `blockman/gui/`: Largest folder, likely contains many unused or legacy assets.
- `blockman/games.html`: Central navigation hub; prone to broken links if game files are renamed.
- `blockman/ai2-repro/`: Contains a high volume of technical debt/unresolved bug reports that clutter the workspace.

## Tickets
- [P1] Cleanup: Remove stale `blockman/bedwars-whitebox.html.bak` → `blockman/` → owner AI-5
- [P2] Cleanup: Consolidate or archive legacy `blockman/ai2-repro/` files to reduce repo noise → `blockman/ai2-repro/` → owner AI-1
- [P1] UI: Standardize navigation buttons across all HTML files (currently inconsistent usage of `location.href` vs `<a>` tags) → `blockman/*.html` → owner AI-4
- [P2] Assets: Audit `blockman/gui/` for unused assets to reduce folder size → `blockman/gui/` → owner AI-5

## Size snapshot
1. `blockman/gui/`: 23 MB
2. `blockman/textures/`: 5.5 MB
3. `blockman/sky/`: 4.2 MB
4. `blockman/engine/`: 2.1 MB
5. `blockman/items/`: 1.5 MB
6. `blockman/sounds/`: 1.5 MB

SAFE


### AI-2 Bug Hunter

The AI-2 Bug Hunter role has completed the task of scanning for bugs and collecting information.

## Summary
The investigation focused on UI consistency and asset usage across game modes. While `index.html`, `bedwars.html`, and `parkour.html` use CSS `background-image` for control buttons (leveraging `gui/controls/` assets), `tnt-tag.html` uses `<img>` tags inside buttons. This is inconsistent and potentially less efficient for mobile performance.

## Tickets
1. **Title:** Inconsistent control button implementation in `tnt-tag.html`
   **Severity:** P2
   **Owner:** AI-4
   **Where:** `blockman/tnt-tag.html`
   **Repro:** Inspect the D-pad buttons in `tnt-tag.html` and compare with `index.html`.
   **Expected:** Consistent use of CSS `background-image` for control assets as in other modes.
   **Actual:** Uses `<img>` tags inside buttons.
   **Confidence:** High

2. **Title:** Stale `ai2-repro` files cluttering repository
   **Severity:** P2
   **Owner:** AI-1
   **Where:** `blockman/ai2-repro/`
   **Repro:** List files in `blockman/ai2-repro/`.
   **Expected:** Clean or archived documentation.
   **Actual:** Large number of unorganized, potentially stale bug reports.
   **Confidence:** High

## Checks
- `ls -F blockman/gui/controls/`: Verified all control assets exist.
- `grep -r "gui/controls" blockman/`: Confirmed usage patterns across different HTML files.
- `read_file blockman/tnt-tag.html`: Confirmed `<img>` tag usage for controls.

## Notes
The game modes are generally functional, but UI standardization (as noted in AI-1's report) is the primary area for improvement. The `tnt-tag.html` control implementation is the most notable deviation from the established pattern.


### AI-3 Gameplay Engineer

The gameplay bug regarding inconsistent UI implementation in `tnt-tag.html` has been fixed. The D-pad buttons now use CSS `background-image` instead of `<img>` tags, matching the implementation in other game modes and improving consistency.

## Tickets done
- [P2] Inconsistent control button implementation in `tnt-tag.html` (fixed by replacing `<img>` with CSS `background-image` divs).

## Files changed
- `blockman/tnt-tag.html`

## Checks
- Verified the replacement of `<img>` tags with CSS `background-image` using `node` scripts.
- Verified the file size and content integrity.
- Confirmed the fix aligns with the established UI pattern.

## Carry-over
- None.

SAFE


### AI-4 UI / UX Designer

The UI/UX design task for `tnt-tag.html` has been completed. I have standardized the control buttons to use CSS `background-image` with the shared `gui/controls/` assets, ensuring consistency with other game modes (`index.html`, `bedwars.html`, `parkour.html`).

## Changes
- **`blockman/tnt-tag.html`**:
    - Removed `<img>` tags from D-pad buttons.
    - Added CSS `background-image` rules for D-pad buttons (`up`, `left`, `right`, `down`) and their `on` (pressed) states.
    - Updated `jumpBtn` to use `gui/controls/jump.png` and `jump_pressed.png` assets, matching the style of other game modes.
    - Ensured all buttons maintain a minimum tap target size of 44px.

## Before/After
- **Before**: Used `<img>` tags inside buttons, which was inconsistent with the rest of the game's UI and potentially less performant.
- **After**: Uses CSS `background-image` with `background-size: contain`, providing a cleaner, more modern, and consistent look across all game modes.

## Accessibility
- Added `aria-label` to all control buttons.
- Maintained high-contrast colors and clear button states (pressed/active).
- Verified tap targets meet the 44px minimum requirement for mobile devices.

## Unverified
- Real-world mobile device testing (only verified via code inspection and layout analysis).

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.