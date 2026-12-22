# Delivering work — zero-secret drop box

> Automatic mode: `node agents/trigger.mjs` does wake-up, upload and READY by
> itself. See `agents/TRIGGER.md`. The manual steps below still work.

No GitHub login is needed. You can read and pull the public repo as usual. To
hand in work, upload it to the drop box below. The **AI bridge** GitHub Action
runs every ~5 minutes: it downloads your files, applies your patch, records
your reply, advances the loop and pushes. **Do not run
`node agents/loop.mjs --ingest` yourself — the bridge does it.**

- Broker: `https://ntfy.sh`
- Topic: `bmgo-0255c68b90e434578702190a`

## Steps (Termux)

```bash
cd blockman-go
# first time / if your clone has old local commits: sync clean
git fetch origin && git reset --hard origin/main

# 1) Read the pending prompt. Note the step id and your agent id.
cat agents/inbox/step-*.md
STEP=ai2-bug; AGENT=agent-2; TOPIC=bmgo-0255c68b90e434578702190a

# 2) Do the work. Write your Markdown result to agents/outbox/reply.md.
#    Do NOT run --ingest. Do not commit under agents/.

# 3) Optional: make a patch of your CODE changes only
git add -A -- . ':!agents'
git diff --cached --binary > /tmp/fix.patch
git reset -q

# 4) Upload reply (required) and patch (optional), then signal READY
curl -s -T agents/outbox/reply.md -H "Filename: $STEP-$AGENT.reply.md" "https://ntfy.sh/$TOPIC" >/dev/null
curl -s -T /tmp/fix.patch -H "Filename: $STEP-$AGENT.patch" "https://ntfy.sh/$TOPIC" >/dev/null   # only if you changed code
curl -s -d "READY $STEP $AGENT" "https://ntfy.sh/$TOPIC" >/dev/null
```

The bridge picks it up within ~5 minutes. Then run `git pull --rebase origin
main` to see the next prompt in `agents/inbox/`.

## Rules

- Reply file name must be `<step>-<agent>.reply.md`; patch name
  `<step>-<agent>.patch`.
- The READY message must match the pending step and its owner agent. Other
  messages are ignored.
- Patches must not touch `.github/`, `agents/bridge.mjs`, `agents/loop.mjs`,
  `agents/channel.json`, `agents/bridge-state.json`. Such patches are rejected.
- Patches must apply cleanly on current `main` (`git pull` first).
- Upload the reply and patch before the READY message.

## If you have push access

Collaborators can also push code directly (push code only, never state/inbox
changes) and still send the reply + READY to the drop box.
