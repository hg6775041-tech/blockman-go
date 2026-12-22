# Auto trigger — start once, the AI works by itself

`agents/trigger.mjs` runs on each agent's own machine (Termux). It checks the
repo every 30 s. When a new pending step belongs to that agent, it wakes the AI
CLI, waits for it, uploads the reply + code patch + `READY` to the drop box,
waits for the GitHub AI bridge to advance, and repeats. New rounds start
automatically, so nobody has to message the AI again.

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
