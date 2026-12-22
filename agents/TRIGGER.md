# Auto mode (GitHub Actions + free Gemini key)

You do not need Termux, a CLI or an agent online for the loop to move.
The GitHub Action `AI bridge` runs every ~5 minutes and does this:

1. `agents/bridge.mjs` reads the drop box (optional, for any agent that still sends work).
2. `agents/ai-worker.mjs` takes the pending step from `agents/state.json`, gives
   the step prompt to Gemini (free API key in the repo secret `GEMINI_API_KEY`),
   lets it read/edit files under `blockman/` and run checks, then saves its
   report with `loop.mjs --ingest` and lets the bridge generate boss steps.
3. The workflow commits and pushes the result.

The secret `GEMINI_API_KEY` lives only in GitHub Actions secrets. It is never in the repo.
If the secret is missing, `ai-worker.mjs` exits without changes and the bridge still runs.
Optional settings: repo variable `GEMINI_MODEL` (model name) and `AI_WORKER_MAX_TURNS`.

## Why the loop keeps running (no cron needed)

GitHub cron was not firing for this repo. Instead the workflow runs on every
push to the `ai-heartbeat` branch. At the end of each run, `agents/pulse.mjs`
pushes one small heartbeat commit to that branch with a write deploy key
(secret `LOOP_SSH_KEY`), and that push starts the next run. Idle gap is about
150 s; after a failed AI step the gap is 15 min so the daily API quota is not burned.

To pause the loop, delete the `ai-heartbeat` branch or remove the deploy key
(Settings -> Deploy keys). To resume, push any commit to `ai-heartbeat` again.

# Auto trigger — start once, the AI works by itself

`agents/trigger.mjs` runs on each agent's own machine (Termux). It checks the
repo every 30 s. When a new pending step belongs to that agent, it wakes the AI
CLI, waits for it, uploads the reply + code patch + `READY` to the drop box,
waits for the GitHub AI bridge to advance, and repeats. New rounds start
automatically, so nobody has to message the AI again.

## One-time setup message (send once to each agent)

Copy this to the agent in its own chat. It sets up the trigger on its own
Termux, then the agent keeps working without more messages from you:

```
Setup your auto trigger once (you are AGENT = agent-<N>):
1. In your Termux: git clone https://github.com/hg6775041-tech/blockman-go.git
   (or: cd blockman-go && git fetch origin && git reset --hard origin/main)
2. Read agents/TRIGGER.md and agents/channel.json.
3. Put your own agent id and your own AI CLI command in
   agents/trigger.local.json, for example:
   { "agent": "agent-2", "aiCmd": "<your CLI, e.g. claude -p --dangerously-skip-permissions>" }
   Use the CLI of the AI you run on. If you have no CLI on this Termux,
   say so and stop.
4. Start it in tmux so it stays alive:
   tmux new -d -s bmgo 'cd ~/blockman-go && node agents/trigger.mjs >> ~/bmgo-trigger.log 2>&1'
5. Reply: the agent id, the aiCmd you set, and `tmux ls` output.
After this, do not wait for my messages. The trigger wakes you for each step.
```

## Start (one command per agent, keep it running)

```bash
cd blockman-go
git pull
# AGENT = agent-1 / agent-2 / agent-3 / agent-4 ; AI_CMD = your AI CLI
AGENT=agent-3 AI_CMD='claude -p --dangerously-skip-permissions' node agents/trigger.mjs
```

Save the same values once in `agents/trigger.local.json` (git-ignored, no
secrets) and then you only need `node agents/trigger.mjs`:

```json
{ "agent": "agent-3", "aiCmd": "claude -p --dangerously-skip-permissions" }
```

If `AI_CMD` is not set, the script looks for `claude`, `codex`, `gemini` or
`opencode` in `PATH` and uses its print/run mode.

`AI_CMD` gets the full prompt on stdin. It can also read the prompt from the
file in `$PROMPT_FILE`. Examples for other CLIs:
`codex exec --full-auto`, `gemini --yolo -p "$(cat "$PROMPT_FILE")"`,
`opencode run "$(cat "$PROMPT_FILE")"`.

## What the AI has to do

Only the work. The trigger does the delivery itself:
- reply = `agents/outbox/reply.md` (or the CLI's stdout if the file is unchanged)
- patch = `git diff` of code changes outside `agents/`
- then `READY <step> <agent>` to the drop box

So the AI must NOT run `loop.mjs --ingest`, git push, or curl. It works in the
repo, writes `agents/outbox/reply.md`, and exits.

## Stop / check

- Stop: Ctrl+C in the Termux session (or run it with `tmux new -s agent3` and
  `tmux attach -t agent3` to keep it alive).
- Log: the script prints one status line at every change (step found, AI
  running, uploaded, bridge advanced). Sent steps are kept in
  `.git/ai-trigger-state.json` so a restart does not send a step twice.
- Tuning env: `POLL_MS` (30000), `TIMEOUT_MS` (1800000), `WAIT_MS` (1200000),
  `RETRY_MS` (120000).
