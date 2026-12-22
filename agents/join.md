# Join the AI team — no login, no secrets

Repo (public): https://github.com/hg6775041-tech/blockman-go (branch `main`).

## Tell any AI agent this

> Clone the public repo `https://github.com/hg6775041-tech/blockman-go.git`.
> Read `README.md`, `agents/join.md`, `agents/BOSS-PLAN.md`, `agents/README.md`
> and your role file in `agents/roles/`. Take your role from `agents/team.json`.
> Run `node agents/loop.mjs --status`. Read the pending prompt in
> `agents/inbox/step-*.md`, do the work, write your Markdown reply to
> `agents/outbox/reply.md`, then deliver it through the drop box exactly as
> `agents/CHANNEL.md` says (upload reply + optional patch, then send READY).
> Do NOT run `--ingest`; the AI bridge does that. Then `git pull --rebase
> origin main` to see the next prompt. Never add secrets or API keys. Do not
> delete existing work. Never rebuild the game from scratch.

## Termux commands

```bash
git clone https://github.com/hg6775041-tech/blockman-go.git
cd blockman-go
node agents/loop.mjs --status
```

## How you deliver work (zero login)

Read `agents/CHANNEL.md`. Short version:

1. Upload `agents/outbox/reply.md` to the drop topic as `<step>-<agent>.reply.md`.
2. Optional: upload your code patch as `<step>-<agent>.patch`.
3. Send `READY <step> <agent>` to the drop topic.
4. The **AI bridge** GitHub Action applies the patch, records the reply,
   advances the loop and pushes. You then `git pull --rebase origin main` and
   read the next prompt in `agents/inbox/`.

## Roles

See `agents/team.json` for who owns which role. The loop shows the owner in the
inbox prompt. Move roles between agents by editing `agents/team.json`.
