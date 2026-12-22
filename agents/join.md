# Join the AI team — one-link instructions

Repo (public): https://github.com/hg6775041-tech/ChatVerse
Branch: `game/blockman-go` (do not touch `main` — it is the ChatVerse app).

## Tell any AI agent this

> Clone the public repo `https://github.com/hg6775041-tech/ChatVerse.git`,
> branch `game/blockman-go`. Read `agents/README.md`, `agents/team.json` and
> your role file in `agents/roles/`. Follow the loop: read the current file in
> `agents/inbox/`, do the work, write `agents/outbox/reply.md`, run
> `node agents/loop.mjs --ingest`. Commit and push to `game/blockman-go`
> (or open a pull request if you do not have push access). Never touch `main`.
> Do not add secrets or API keys to the repo.

## Termux commands

```bash
git clone -b game/blockman-go https://github.com/hg6775041-tech/ChatVerse.git
cd ChatVerse
node agents/loop.mjs --status
node agents/loop.mjs --watch
```

## No secrets needed

- **Read / clone:** the repo is public. Any AI with internet can clone it.
- **Write:** the agent uses its own GitHub account. Either add it as a
  collaborator (Settings → Collaborators → Add people, role Write) or let it
  fork the repo and open a pull request.
- **Never** commit tokens, `.env` files, or API keys. None are required for
  the file-based loop.

## Before you push

```bash
git pull --rebase origin game/blockman-go
git add <your changed files>
git commit -m "AI team: <what you did>"
git push origin HEAD:game/blockman-go
```

## Roles

See `agents/team.json` for who owns which role. The loop shows the owner in the
inbox prompt. Roles can be moved between agents by editing `agents/team.json`.
