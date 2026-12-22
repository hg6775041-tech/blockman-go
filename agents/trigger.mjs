#!/usr/bin/env node
// AI trigger: runs on the agent's own machine (Termux). Start it once, leave it.
//
// Loop:
//   1. Poll origin/main for agents/state.json.
//   2. When pending.owner == AGENT and the step is not done yet:
//        - sync the repo to origin/main
//        - read the pending prompt from agents/inbox/
//        - run AI_CMD (prompt on stdin, cwd = repo root)
//        - upload agents/outbox/reply.md (or AI stdout) + code patch + READY
//          to the drop box
//        - wait until the GitHub AI bridge moves the state forward
//   3. Repeat. Also starts the next round automatically, so nobody has to
//      ping the AI again.
//
// Usage:
//   AGENT=agent-3 AI_CMD='claude -p --dangerously-skip-permissions' node agents/trigger.mjs
//   # AI_CMD may use "$PROMPT_FILE" (path to the prompt file) and gets the
//   # prompt on stdin. Only bash is required; node 18+.
//
// Optional local config (git-ignored): agents/trigger.local.json
//   {"agent":"agent-3","aiCmd":"..."}
// Env vars: AGENT, AI_CMD, POLL_MS (30000), TIMEOUT_MS (1800000), WAIT_MS (1200000),
//           RETRY_MS (120000), ONCE=1 (one poll, for tests).

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const AGENTS = join(ROOT, 'agents');
const REPLY = join(AGENTS, 'outbox', 'reply.md');
const LOCAL_CFG = join(AGENTS, 'trigger.local.json');

const POLL_MS = Number(process.env.POLL_MS || 30000);
const TIMEOUT_MS = Number(process.env.TIMEOUT_MS || 30 * 60 * 1000);
const WAIT_MS = Number(process.env.WAIT_MS || 20 * 60 * 1000);
const RETRY_MS = Number(process.env.RETRY_MS || 2 * 60 * 1000);
const ONCE = process.env.ONCE === '1';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(new Date().toISOString(), '[trigger]', ...a);

function loadConfig() {
  let cfg = {};
  try { cfg = JSON.parse(readFileSync(LOCAL_CFG, 'utf8')); } catch {}
  const agent = process.env.AGENT || cfg.agent || '';
  let aiCmd = process.env.AI_CMD || cfg.aiCmd || '';
  if (!aiCmd) {
    const known = [
      ['claude', 'claude -p --dangerously-skip-permissions'],
      ['codex', 'codex exec --full-auto'],
      ['gemini', 'gemini --yolo -p "$(cat "$PROMPT_FILE")"'],
      ['opencode', 'opencode run "$(cat "$PROMPT_FILE")"'],
      ['aider', 'aider --yes --message "$(cat "$PROMPT_FILE")"'],
      ['qwen', 'qwen -y -p "$(cat "$PROMPT_FILE")"'],
    ];
    for (const [bin, cmd] of known) {
      if (bash(`command -v ${bin}`).status === 0) { aiCmd = cmd; break; }
    }
  }
  return { agent, aiCmd };
}

function bash(cmd, opts = {}) {
  return spawnSync('bash', ['-lc', cmd], {
    cwd: ROOT,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    ...opts,
  });
}

function git(args) {
  return spawnSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
}

function gitDir() {
  const r = git(['rev-parse', '--absolute-git-dir']);
  return (r.stdout || '').trim() || join(ROOT, '.git');
}

function loadDone() {
  try { return JSON.parse(readFileSync(join(gitDir(), 'ai-trigger-state.json'), 'utf8')); }
  catch { return {}; }
}
function saveDone(d) {
  writeFileSync(join(gitDir(), 'ai-trigger-state.json'), JSON.stringify(d, null, 2) + '\n');
}

function readPending() {
  const f = git(['fetch', 'origin', 'main', '--quiet']);
  if (f.status !== 0) throw new Error('git fetch failed: ' + (f.stderr || '').trim().slice(0, 200));
  const r = git(['show', 'origin/main:agents/state.json']);
  if (r.status !== 0) throw new Error('cannot read remote state: ' + (r.stderr || '').trim().slice(0, 200));
  return JSON.parse(r.stdout);
}

async function upload(channel, name, content) {
  const url = `${channel.broker.replace(/\/+$/, '')}/${channel.topic}`;
  const res = await fetch(url, {
    method: 'PUT',
    headers: { Filename: name },
    body: Buffer.from(content, 'utf8'),
  });
  if (!res.ok) throw new Error(`upload ${name}: HTTP ${res.status}`);
}

async function publish(channel, text) {
  const url = `${channel.broker.replace(/\/+$/, '')}/${channel.topic}`;
  const res = await fetch(url, { method: 'POST', body: Buffer.from(text, 'utf8') });
  if (!res.ok) throw new Error(`publish: HTTP ${res.status}`);
}

function buildPrompt(agent, inbox) {
  return `You are ${agent} in a small AI team that builds a Blockman GO-style voxel sandbox game.
Work non-interactively in this repo now (repo root is the current directory).

Rules:
- Do the task below completely. Edit existing files before creating new ones.
- Change code files outside agents/ only (plus writing your own agents/outbox/reply.md). Do NOT edit agents/state.json, agents/loop.mjs, agents/bridge.mjs, agents/trigger.mjs, agents/channel.json or .github/.
- Do NOT run "node agents/loop.mjs --ingest". Do NOT git commit, git push, or curl anything.
- Write your final Markdown result (your role output) to agents/outbox/reply.md. Overwrite it.
- Keep the game working; no fake features; keep the game under 100 MB.
- End your stdout with 2-3 lines: what you changed and why.

--- TASK ---
${inbox}
`;
}

async function runStep(pending, cfg) {
  const key = `r${pending.round}-s${pending.step}-${pending.role}`;
  const done = loadDone();
  if (done[key]) return 'idle';

  log(`my step ${pending.role} (round ${pending.round}, step ${pending.step}) - syncing repo`);
  git(['reset', '--hard', 'origin/main', '--quiet']);
  git(['clean', '-fd', '-e', 'agents', '--quiet']);

  const stepNo = String(pending.step).padStart(2, '0');
  const inboxPath = join(AGENTS, 'inbox', `step-${stepNo}-${pending.role}.md`);
  const fallback = join(ROOT, pending.prompt || '');
  const inbox = readFileSync(existsSync(inboxPath) ? inboxPath : fallback, 'utf8');
  let channel;
  try { channel = JSON.parse(readFileSync(join(AGENTS, 'channel.json'), 'utf8')); }
  catch { throw new Error('agents/channel.json missing'); }

  const promptFile = join(gitDir(), 'ai-trigger-prompt.md');
  writeFileSync(promptFile, buildPrompt(cfg.agent, inbox));
  const before = existsSync(REPLY) ? readFileSync(REPLY, 'utf8') : '';

  log(`running AI command (timeout ${Math.round(TIMEOUT_MS / 60000)} min): ${cfg.aiCmd}`);
  const t0 = Date.now();
  const run = spawnSync('bash', ['-lc', cfg.aiCmd], {
    cwd: ROOT,
    input: readFileSync(promptFile, 'utf8'),
    encoding: 'utf8',
    timeout: TIMEOUT_MS,
    maxBuffer: 64 * 1024 * 1024,
    env: { ...process.env, PROMPT_FILE: promptFile, AGENT_ID: cfg.agent, STEP_ID: pending.role },
  });
  const mins = ((Date.now() - t0) / 60000).toFixed(1);
  if (run.error && run.error.code === 'ETIMEDOUT') {
    log(`AI command timed out after ${mins} min`);
    return 'error';
  }
  if (run.status !== 0) {
    log(`AI command exited ${run.status} after ${mins} min: ${(run.stderr || '').trim().slice(-400)}`);
  } else {
    log(`AI command finished in ${mins} min`);
  }

  let reply = '';
  if (existsSync(REPLY)) {
    const now = readFileSync(REPLY, 'utf8');
    if (now.trim() && now !== before) reply = now;
  }
  if (!reply.trim() && run.stdout && run.stdout.trim()) reply = run.stdout.trim() + '\n';
  if (!reply.trim()) { log('AI gave no reply (reply.md not updated, stdout empty)'); return 'error'; }

  git(['add', '-A', '--', '.', ':!agents']);
  const dp = git(['diff', '--cached', '--binary']);
  git(['reset', '-q']);
  const patch = dp.status === 0 && (dp.stdout || '').trim() ? dp.stdout : '';

  const replyName = `${pending.role}-${cfg.agent}.reply.md`;
  const patchName = `${pending.role}-${cfg.agent}.patch`;
  await upload(channel, replyName, reply.trim() + '\n');
  if (patch) await upload(channel, patchName, patch);
  await publish(channel, `READY ${pending.role} ${cfg.agent}`);
  log(`sent ${replyName}${patch ? ' + ' + patchName : ''} + READY ${pending.role} ${cfg.agent}`);

  done[key] = new Date().toISOString();
  saveDone(done);
  git(['reset', '--hard', 'origin/main', '--quiet']);
  git(['clean', '-fd', '-e', 'agents', '--quiet']);

  log('waiting for the AI bridge to pick it up (GitHub runs every ~5 min)...');
  const deadline = Date.now() + WAIT_MS;
  while (Date.now() < deadline) {
    await sleep(POLL_MS);
    try {
      const s = readPending();
      const p = s.pending;
      const nk = p ? `r${p.round}-s${p.step}-${p.role}` : 'none';
      if (nk !== key) {
        log(`bridge advanced: next is ${p ? `${p.role} -> ${p.owner}` : 'none'}`);
        return 'worked';
      }
    } catch (e) {
      log('poll error: ' + e.message);
    }
  }
  log('bridge did not advance in time; keeping the same step marked as sent');
  return 'worked';
}

async function main() {
  const cfg = loadConfig();
  if (!cfg.agent) {
    console.error('[trigger] set AGENT=agent-1..agent-4 (env or agents/trigger.local.json)');
    process.exit(1);
  }
  if (!cfg.aiCmd) {
    console.error('[trigger] no AI CLI found. Set AI_CMD, for example: AI_CMD=\'claude -p --dangerously-skip-permissions\'');
    process.exit(1);
  }
  log(`started: agent=${cfg.agent}`);
  let last = '';
  for (;;) {
    try {
      const s = readPending();
      const p = s.pending;
      if (!p) { if (last !== 'none') { log('no pending step; waiting'); last = 'none'; } }
      else if (p.owner !== cfg.agent) {
        const tag = `${p.role}->${p.owner}`;
        if (last !== tag) { log(`pending ${tag}; not mine, waiting`); last = tag; }
      } else {
        last = '';
        const res = await runStep(p, cfg);
        if (res === 'error') await sleep(RETRY_MS);
      }
    } catch (e) {
      log('error: ' + (e.message || e));
      await sleep(RETRY_MS);
    }
    if (ONCE) break;
    await sleep(POLL_MS);
  }
}

main();
