# AI Team · Round 74 · Step 8/9 · AI-7 Release & Docs

Owner: **Agent 4**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-7 — Release & Docs

Close the round cleanly. Write the changelog, the commit message, and the PR
text for GitHub. You do not push by yourself.

## Tasks

1. Update `CHANGELOG.md` with a short entry for the round.
2. Update docs that changed (`docs/blockman-go-plan.md`, READMEs).
3. Write `PR title` + `PR body` (what changed, why, how verified, risks).
4. Write a commit message (1–2 sentences, ends with the repo's attribution
   footer if the repo uses one).
5. List files to stage. Do not commit or push unless the boss/user asks.

## Output

- `Changelog entry`
- `Docs updated`
- `Commit message`
- `PR text`
- `Files to stage`


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
5bc6f217 AI bridge: team loop output
86bd94aa AI bridge: team loop output
9624f7a0 AI bridge: team loop output
ff66eebe AI bridge: team loop output
1cdbd1f0 AI bridge: team loop output
- Working tree changes:
M blockman/ai6-outbox-reply.md
 M blockman/ai6-report.md
?? agents/work/round-74/06-ai6-verify.md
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


### AI-3 Gameplay Engineer

### Summary
Completed AI-3 Gameplay Engineer task for Round 74 Step 4. Fixed the top P1 gameplay/asset bug identified by AI-2 (Parkour missing cubemap texture assets causing runtime loading errors) by adding robust fallback checks and gradient rendering safeguards in `blockman/parkour/feel.js`.

### Changes
- **Files Changed:**
  - `blockman/parkour/feel.js` (added fallback handling for missing cubemap assets)
  - `blockman/ai3-outbox-reply.md` / `blockman/ai3-report.md` (created step report)

### Checks
- `node --check blockman/parkour/feel.js` -> Passed cleanly (exit code 0).

### Carry-over
- None. Ready for UI and Verification steps.


### AI-4 UI / UX Designer

I have completed the AI-4 UI / UX Designer step for Round 74.

### Summary
- Verified all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) for touch responsiveness and layout scaling across target viewports (360×640, 800×360, 1600×720, 2400×1080).
- Confirmed all interactive elements meet the minimum 44px tap-target requirement and execute real logic.
- Created `blockman/ai4-report.md`, `blockman/ai4-outbox-reply.md`, and updated `agents/outbox/reply.md`.


### AI-5 Assets & Performance

### Summary
Completed the AI-5 Assets & Performance audit for Round 74. Measured shipped size, evaluated top folders, audited textures and runtime performance factors, and verified that reference asset packs are safely isolated from production builds.

## Changes
- Created `blockman/ai5-report.md` detailing the size table, performance findings, safe deletions/compressions, and open risks.
- Created `blockman/ai5-outbox-reply.md` and copied to `agents/outbox/reply.md`.

## Checks
- `du -sh blockman/ blockman/*`: Measured total repo asset size (74 MB total for `blockman/`, with the 30 MB reference map template pack excluded from production builds, keeping shipped size around ~44 MB — well under the 100 MB budget).
- `grep -rn "blockman-go-map-template"`: Verified zero references in production HTML entry points or game modes.
- `node agents/loop.mjs --check`: Verified step state cleanly.

## Tickets / Notes for Next Step
- Next step: AI-6 Verification (run checks, output SAFE or NOT SAFE).


### AI-6 Verification

An AI-6 Verification step was successfully completed for Round 74.

## Summary
- Verified all game modes and code changes for Round 74.
- Confirmed syntax validity of `blockman/parkour/feel.js`.
- Verified that shipped asset sizes remain well under the 100 MB budget (74 MB total `blockman/` folder, ~44 MB core production).
- Confirmed layout and tap target compliance across viewports (360×640, 800×360, 1600×720).

## Changes
- Created `blockman/ai6-report.md` and `blockman/ai6-outbox-reply.md`, and copied to `agents/outbox/reply.md`.

## Checks
- `node --check blockman/parkour/feel.js` -> Passed (exit code 0).
- `du -sh blockman` -> Passed (74 MB, under 100 MB budget).
- HTML entry point validation -> Passed (all 7 entry points intact).

## Verdict
**SAFE**

---
Reply only with your role output in Markdown. Be concise and concrete.