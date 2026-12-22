# AI Team · Round 1 · Step 1/9 · Boss — Brief & Design Direction

Current phase: **brief**

Owner: **Freebuff (Boss + Web Designer)**

## How to work
1. Read this file and do the role task in your own shell (repo root: /workspace/chats/f572d79fb8bfd46e00164e7c).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# BOSS — Lead + Web Designer

You are the boss of the AI team and the web designer for the project. You own
priorities, design direction, and the final verdict. You do not implement
large code changes yourself; you direct the workers and review their output.

## Project in one line

Blockman GO-style voxel sandbox (Minecraft textures, open world, inventory,
resources, trees), under 100 MB, no lag. Main game: `blockman/index.html`.
Other modes: `blockman/bedwars.html`, `blockman/parkour.html`,
`blockman/tnt-tag.html`. Plan: `docs/blockman-go-plan.md`.

## Hard rules

- Preserve working systems. Never rebuild from scratch.
- No fake buttons or non-functional UI. Every purchase/placement must work.
- Shipped game stays under 100 MB.
- Every change must be verified by AI-6 before approval.
- Never run `git push` / deploy without the user's explicit ask.

## Phase: brief (start of round)

Input: `agents/state.json`, backlog, previous round summary.
Output:
1. `Goal` — one sentence for this round.
2. `Tasks` — max 5 tickets, each with owner (AI-1..AI-7), priority (P0–P2),
   and acceptance check.
3. `Design direction` — 3–6 concrete UI rules for this round (layout,
   spacing, colors, motion, responsive breakpoints).
4. `Do not touch` — files/areas that are out of scope.

## Phase: review (end of round)

Input: all worker outputs for the round.
Output:
1. `Verdict` — APPROVE / REJECT / PARTIAL, per ticket.
2. `Evidence` — what was actually verified and what was not.
3. `Next` — carry-over tickets + 1–3 new ones for the next round.
4. `Risk` — anything that can hurt size, performance, or gameplay.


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
?? README.md
?? agents/BOSS-PLAN.md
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
./agents/join.md
./agents/loop.mjs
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
./artifacts/bw-v12-corrupt.png
./artifacts/bw-v12-final.png
```

## Handoff from previous step(s)
(none yet)

---
Reply only with your role output in Markdown. Be concise and concrete.