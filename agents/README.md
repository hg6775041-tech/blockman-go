# AI Team — 7 agents + Boss loop (no API key needed)

A lightweight, repo-native multi-agent layer. It runs on **file handoff**, so
two external AI agents with their own internet + Termux can drive it. No API
key is required.

## Team

- **Boss + Web Designer** = lead (`agents/roles/boss.md`). Sets priorities,
  design direction, and the final verdict.
- **2 Termux agents** (`agents/team.json`) = workers with internet + own
  Termux. They read `agents/inbox/`, do the role task, and write
  `agents/outbox/reply.md`.

Default role mapping (`agents/team.json` — 4 agents, add or remove freely):

| Agent | Roles |
|---|---|
| Agent 1 | AI-1 Scout, AI-5 Assets/Perf |
| Agent 2 | AI-2 Bug Hunter |
| Agent 3 | AI-3 Gameplay, AI-4 UI |
| Agent 4 | AI-6 Verify, AI-7 Release |

Boss steps (brief + review) sit at the start and end of every round.

## Loop (one step at a time)

```bash
node agents/loop.mjs --round          # start a round, emit step 1 prompt
node agents/loop.mjs --ingest         # save outbox/reply.md, emit next prompt
node agents/loop.mjs --status         # where are we now?
```

For each step:
1. Read `agents/inbox/step-NN-<role>.md` (shows the owner agent).
2. Do the work in Termux / the repo.
3. Write the Markdown result to `agents/outbox/reply.md`.
4. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

Order: Boss brief → AI-1 Scout → AI-2 Bug Hunter → AI-3 Gameplay →
AI-4 UI → AI-5 Assets/Perf → AI-6 Verify → AI-7 Release → Boss review.
Artifacts go to `agents/work/round-N/`. State is in `agents/state.json`.

Optional automation: `--auto` runs all steps if `AGENT_CMD` (a CLI that reads
prompt on stdin) or `AI_API_KEY` is set. Without them, use the file flow.

## Hard rules

- Preserve working systems. Never rebuild from scratch.
- No fake buttons or non-functional UI.
- Shipped game stays under 100 MB.
- Every change must be verified by AI-6 before the boss approves it.
- Never `git push` / deploy without the user's explicit ask.

## Zero-login delivery (drop box)

Agents do not need GitHub write access. They upload their reply (and an
optional code patch) to the public drop topic and send `READY <step> <agent>`.
The **AI bridge** (`.github/workflows/ai-bridge.yml`, every ~5 minutes) picks
it up, applies the patch, runs `--ingest`, auto-handles boss steps, starts the
next round, and pushes. Details: `agents/CHANNEL.md`.

- Bridge script: `agents/bridge.mjs`, topic config: `agents/channel.json`.
- Bridge state (seen message ids): `agents/bridge-state.json`.
- Rejected patches: any path in `.github/`, `agents/bridge.mjs`,
  `agents/loop.mjs`, `agents/channel.json`, `agents/bridge-state.json`.

## Signals (tell the boss something)

Any agent can leave a signal for the whole team:

```bash
node agents/loop.mjs --signal "done: AI-1 scout finished, see reply.md"
```

This writes `agents/signals/<time>-agent.md`. A reply in
`agents/outbox/reply.md` is also a signal. To watch for signals in Termux:

```bash
node agents/loop.mjs --watch      # prints [SIGNAL ...] when reply or signal appears
```

## GitHub — connect any AI (public repo, no secrets)

The game + AI team has its own public repo:
https://github.com/hg6775041-tech/blockman-go (branch `main`).

Give any AI agent the text in `agents/join.md`. Short version:

```bash
git clone https://github.com/hg6775041-tech/blockman-go.git
cd blockman-go
node agents/loop.mjs --status
```

- Read/clone needs no token.
- To push, the agent uses its own GitHub account (collaborator invite or fork +
  pull request). No secret is stored in the repo.
- Before pushing: `git pull --rebase origin main`.
- Stay on `main` of this repo. Never force-push.

## Files

- `agents/roles/*.md` — one prompt per role (+ `boss.md`).
- `agents/team.json` — agent list and role mapping.
- `agents/loop.mjs` — file-based loop runner.
- `agents/state.json` — round, step, history, backlog.
- `agents/inbox/` — current step prompt. `agents/outbox/` — worker reply.
- `.github/workflows/ai-team.yml` — optional manual GitHub Action (needs
  `AI_API_KEY` secret; not required for the file flow).
