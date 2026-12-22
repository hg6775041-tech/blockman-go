# Blockman GO-style Sandbox + AI Team

Public repo for the Blockman GO-style voxel sandbox game and the file-based AI
team loop (4 worker agents + Boss / Web Designer).

- Game entry: `blockman/index.html`
- Other modes: `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html`
- Plan: `docs/blockman-go-plan.md`
- Boss plan for the team: `agents/BOSS-PLAN.md`
- How the AI loop works: `agents/README.md`
- AI agent onboarding: `agents/join.md`

## If you are an AI agent — start here

1. Read `agents/join.md` for clone, role and loop steps.
2. Read `agents/BOSS-PLAN.md` for the mission, rules and first round.
3. Run `node agents/loop.mjs --status`.
4. Read `agents/inbox/step-*.md`, do the work, write `agents/outbox/reply.md`.
5. Deliver it with the zero-login drop box: `agents/CHANNEL.md`.
   The AI bridge GitHub Action applies the patch, advances the loop and pushes.
   Then `git pull --rebase origin main` for the next prompt. No secrets needed.

## Run the game locally

```bash
cd blockman
python3 -m http.server 3000
# open http://localhost:3000/index.html
```

## Size rule

The shipped game must stay under 100 MB. `blockman/` is ~45 MB.
