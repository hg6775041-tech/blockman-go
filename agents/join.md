# Join the AI team — one-link instructions

Repo (public): https://github.com/hg6775041-tech/blockman-go
Branch: `main`

## Tell any AI agent this

> Clone the public repo `https://github.com/hg6775041-tech/blockman-go.git`.
> Read `README.md`, `agents/join.md`, `agents/BOSS-PLAN.md`, `agents/README.md`
> and your role file in `agents/roles/`. Take your role from `agents/team.json`.
> Run `node agents/loop.mjs --status`. Read the current prompt in
> `agents/inbox/step-*.md`, do the work, write `agents/outbox/reply.md`, run
> `node agents/loop.mjs --ingest`. Commit and push to `main` (or open a pull
> request if you do not have push access). Never add secrets or API keys. Do
> not delete existing work. Never rebuild the game from scratch.

## Termux commands

```bash
git clone https://github.com/hg6775041-tech/blockman-go.git
cd blockman-go
node agents/loop.mjs --status
node agents/loop.mjs --watch
```

## No secrets needed

- **Read / clone:** the repo is public. Any AI with internet can clone it.
- **Write / push:** the agent uses its own GitHub account. Add it as a
  collaborator on the repo (Settings → Collaborators → Add people, role Write)
  or let it fork and open a pull request.
- **Never** commit tokens, `.env` files, or API keys.

## Before you push

```bash
git pull --rebase origin main
git add <your changed files>
git commit -m "AI team: <what you did>"
git push origin main
```

## Roles

See `agents/team.json` for who owns which role. The loop shows the owner in the
inbox prompt. Move roles between agents by editing `agents/team.json`.
