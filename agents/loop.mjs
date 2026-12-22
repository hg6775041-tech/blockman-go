#!/usr/bin/env node
// AI Team loop runner — file-based handoff, no API key required.
//
//   node agents/loop.mjs --round        start a round and emit the next prompt
//   node agents/loop.mjs --ingest       consume agents/outbox/reply.md, move on
//   node agents/loop.mjs --status       show where the loop is
//   node agents/loop.mjs --auto         run all steps with AGENT_CMD or AI_API_KEY (optional)
//
// The 2 external agents (see agents/team.json) read agents/inbox/*.md, work in
// their own Termux, and write their reply to agents/outbox/reply.md.

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, unlinkSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const AGENTS = join(ROOT, 'agents');
const STATE_PATH = join(AGENTS, 'state.json');
const TEAM_PATH = join(AGENTS, 'team.json');
const INBOX = join(AGENTS, 'inbox');
const OUTBOX = join(AGENTS, 'outbox');
const REPLY_PATH = join(OUTBOX, 'reply.md');

const ROLES = [
  { id: 'boss-brief',  name: 'Boss — Brief & Design Direction', file: 'roles/boss.md',          phase: 'brief' },
  { id: 'ai1-scout',   name: 'AI-1 Scout — Repo Cartographer',  file: 'roles/ai1-scout.md' },
  { id: 'ai2-bug',     name: 'AI-2 Bug Hunter',                 file: 'roles/ai2-bughunter.md' },
  { id: 'ai3-game',    name: 'AI-3 Gameplay Engineer',          file: 'roles/ai3-gameplay.md' },
  { id: 'ai4-ui',      name: 'AI-4 UI / UX Designer',           file: 'roles/ai4-ui.md' },
  { id: 'ai5-assets',  name: 'AI-5 Assets & Performance',       file: 'roles/ai5-assets-perf.md' },
  { id: 'ai6-verify',  name: 'AI-6 Verification',               file: 'roles/ai6-verify.md' },
  { id: 'ai7-release', name: 'AI-7 Release & Docs',             file: 'roles/ai7-release.md' },
  { id: 'boss-review', name: 'Boss — Review & Merge Decision',  file: 'roles/boss.md',          phase: 'review' },
];

function hasFlag(name) { return process.argv.includes('--' + name); }
function arg(name, fallback = null) {
  const i = process.argv.indexOf('--' + name);
  if (i === -1) return fallback;
  const next = process.argv[i + 1];
  return next && !next.startsWith('--') ? next : true;
}

function loadJSON(path, fallback) {
  if (existsSync(path)) {
    try { return JSON.parse(readFileSync(path, 'utf8')); } catch { /* ignore */ }
  }
  return fallback;
}
function saveState(s) { writeFileSync(STATE_PATH, JSON.stringify(s, null, 2) + '\n'); }
function readTeam() {
  return loadJSON(TEAM_PATH, { boss: { name: 'Boss' }, agents: [] });
}

function ownerOf(roleId, team) {
  for (const a of team.agents || []) if ((a.roles || []).includes(roleId)) return a;
  return { id: 'boss', name: team.boss?.name || 'Boss' };
}

function sh(cmd) {
  const r = spawnSync(cmd, { cwd: ROOT, shell: true, encoding: 'utf8', timeout: 30000 });
  return (r.stdout || '').trim();
}

function gitContext() {
  return {
    remote: sh('git remote get-url origin 2>/dev/null'),
    branch: sh('git rev-parse --abbrev-ref HEAD 2>/dev/null'),
    log: sh('git log --oneline -5 2>/dev/null'),
    status: sh('git status --short 2>/dev/null').split('\n').slice(0, 25).join('\n'),
  };
}

function repoTree() {
  return sh('find . -maxdepth 2 -not -path "./.git*" -not -path "*/node_modules*" | sort | head -80');
}

function roundDir(round) {
  const d = join(AGENTS, 'work', `round-${round}`);
  mkdirSync(d, { recursive: true });
  return d;
}

function previousOutputs(round, upto) {
  const d = roundDir(round);
  let out = '';
  for (let i = 0; i < upto; i++) {
    const role = ROLES[i];
    const p = join(d, `${String(i).padStart(2, '0')}-${role.id}.md`);
    if (!existsSync(p)) continue;
    out += `\n\n### ${role.name}\n` + readFileSync(p, 'utf8').replace(/^# .*\n/, '').slice(0, 5000);
  }
  return out.trim();
}

function buildPrompt(state, idx) {
  const role = ROLES[idx];
  const team = readTeam();
  const owner = ownerOf(role.id, team);
  const roleMd = readFileSync(join(AGENTS, role.file), 'utf8');
  const phaseLine = role.phase ? `\nCurrent phase: **${role.phase}**\n` : '';
  const handoff = previousOutputs(state.round, idx);
  const task = arg('task', process.env.AI_TASK || state.task || null);
  return [
    `# AI Team · Round ${state.round} · Step ${idx + 1}/${ROLES.length} · ${role.name}`,
    phaseLine,
    `Owner: **${owner.name}**`,
    '',
    '## How to work',
    `1. Read this file and do the role task in your own shell (repo root: ${ROOT}).`,
    '2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).',
    '3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.',
    '',
    '---',
    roleMd,
    '',
    '---',
    '## Shared context',
    `- Repo: ${gitContext().remote || '(no remote)'} @ ${gitContext().branch || '?'}`,
    `- Last commits:\n${gitContext().log || '(none)'}`,
    `- Working tree changes:\n${gitContext().status || '(clean)'}`,
    `- Seed task from user: ${task || '(none)'}`,
    `- Backlog: ${JSON.stringify(state.backlog || [])}`,
    `- Round artifacts dir: agents/work/round-${state.round}/`,
    '',
    '## Repo tree (top levels)',
    '```',
    repoTree(),
    '```',
    '',
    '## Handoff from previous step(s)',
    handoff || '(none yet)',
    '',
    '---',
    'Reply only with your role output in Markdown. Be concise and concrete.',
  ].join('\n');
}

function emitPrompt(state) {
  const idx = state.step;
  if (idx >= ROLES.length) return;
  const role = ROLES[idx];
  const team = readTeam();
  const owner = ownerOf(role.id, team);
  const d = roundDir(state.round);
  const prompt = buildPrompt(state, idx);
  const promptPath = join(d, `${String(idx).padStart(2, '0')}-${role.id}.prompt.md`);
  writeFileSync(promptPath, prompt);

  mkdirSync(INBOX, { recursive: true });
  mkdirSync(OUTBOX, { recursive: true });
  // Clean old inbox files so the owning agent sees only the current step.
  for (const f of readdirSync(INBOX)) {
    if (f.endsWith('.md')) { try { unlinkSync(join(INBOX, f)); } catch { /* ignore */ } }
  }
  const inboxPath = join(INBOX, `step-${String(idx).padStart(2, '0')}-${role.id}.md`);
  writeFileSync(inboxPath, prompt);
  writeFileSync(join(INBOX, 'README.md'),
    `# Inbox\n\nCurrent step: **${role.name}** → owner **${owner.name}**\n\n` +
    `Read \`${inboxPath.replace(ROOT + '/', '')}\`, do the work, write \`agents/outbox/reply.md\`, then run \`node agents/loop.mjs --ingest\`.\n`);
  // Clear the reply only if it is stale from an earlier step.
  state.pending = {
    round: state.round,
    step: idx,
    role: role.id,
    owner: owner.id,
    prompt: promptPath.replace(ROOT + '/', ''),
    emittedAt: new Date().toISOString(),
  };
}

function ingestReply(state, replyPath) {
  if (!state.pending) {
    console.log('Nothing pending. Run --round first.');
    return;
  }
  if (!existsSync(replyPath)) {
    console.log(`No reply at ${replyPath}. Write your output there, then run --ingest again.`);
    return;
  }
  const text = readFileSync(replyPath, 'utf8').trim();
  if (!text) {
    console.log('Reply is empty. Write your output first.');
    return;
  }
  const { round, step, role } = state.pending;
  const r = ROLES[step];
  const d = roundDir(round);
  const outPath = join(d, `${String(step).padStart(2, '0')}-${role}.md`);
  writeFileSync(outPath, `# ${r.name} — Round ${round}\n\n${text}\n`);
  try { writeFileSync(REPLY_PATH, ''); } catch {}
  state.pending = null;
  state.step = step + 1;

  if (state.step >= ROLES.length) {
    const lines = [];
    for (let i = 0; i < ROLES.length; i++) {
      const rr = ROLES[i];
      lines.push(`- **${rr.name}** → \`agents/work/round-${round}/${String(i).padStart(2, '0')}-${rr.id}.md\``);
    }
    writeFileSync(join(d, 'summary.md'),
      `# Round ${round} summary\n\n- Date: ${new Date().toISOString()}\n- Seed task: ${state.task || '(none)'}\n\n## Steps\n${lines.join('\n')}\n`);
    state.history = state.history || [];
    state.history.push({ round, date: new Date().toISOString(), task: state.task || null, mode: 'file' });
    if (state.history.length > 50) state.history = state.history.slice(-50);
    state.round = round + 1;
    state.step = 0;
    state.task = null;
    saveState(state);
    console.log(`Round ${round} complete. Artifacts: agents/work/round-${round}/`);
    console.log(`Next: node agents/loop.mjs --round   (starts round ${state.round})`);
    return;
  }
  emitPrompt(state);
  saveState(state);
  const next = ROLES[state.step];
  const team = readTeam();
  const owner = ownerOf(next.id, team);
  console.log(`Saved. Next step ${state.step + 1}/${ROLES.length}: ${next.name} → ${owner.name}`);
  console.log(`Read: agents/inbox/step-${String(state.step).padStart(2, '0')}-${next.id}.md`);
}

async function callLLM(prompt) {
  const base = (process.env.AI_BASE_URL || 'https://api.openai.com/v1').replace(/\/+$/, '');
  const model = process.env.AI_MODEL || 'gpt-4o-mini';
  const res = await fetch(base + '/chat/completions', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + process.env.AI_API_KEY },
    body: JSON.stringify({ model, temperature: 0.2, messages: [{ role: 'user', content: prompt }] }),
  });
  if (!res.ok) throw new Error(`LLM HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? '';
}

async function autoRun() {
  if (!process.env.AGENT_CMD && !process.env.AI_API_KEY) {
    console.log('No AGENT_CMD or AI_API_KEY set. Use the file-based flow: --round then --ingest.');
    return;
  }
  const state = loadState();
  let guard = 0;
  while (state.step < ROLES.length && guard++ < 20) {
    const role = ROLES[state.step];
    const prompt = buildPrompt(state, state.step);
    let out;
    if (process.env.AGENT_CMD) {
      const r = spawnSync(process.env.AGENT_CMD, {
        cwd: ROOT, shell: true, input: prompt, encoding: 'utf8', timeout: 600000, maxBuffer: 16 * 1024 * 1024,
      });
      out = ((r.stdout || '') + (r.stderr || '')).trim();
    } else {
      try { out = await callLLM(prompt); } catch (e) { out = 'ERROR: ' + e.message; }
    }
    const d = roundDir(state.round);
    writeFileSync(join(d, `${String(state.step).padStart(2, '0')}-${role.id}.prompt.md`), prompt);
    writeFileSync(join(d, `${String(state.step).padStart(2, '0')}-${role.id}.md`), `# ${role.name}\n\n${out}\n`);
    console.log(`[${state.step + 1}/${ROLES.length}] ${role.id} done`);
    state.step++;
    saveState(state);
    if (state.step >= ROLES.length) {
      state.step = 0;
      state.history = state.history || [];
      state.history.push({ round: state.round, date: new Date().toISOString(), task: state.task || null, mode: 'auto' });
      state.round++;
      saveState(state);
    }
  }
}

function loadState() {
  const s = loadJSON(STATE_PATH, {});
  return { round: s.round || 1, step: s.step || 0, pending: s.pending || null, history: s.history || [], backlog: s.backlog || [], task: s.task || null };
}

function writeSignal(text, from = 'agent') {
  const dir = join(AGENTS, 'signals');
  mkdirSync(dir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const p = join(dir, `${stamp}-${from}.md`);
  writeFileSync(p, text.trim() + '\n');
  console.log(`Signal saved: ${p.replace(ROOT + '/', '')}`);
}

function watch() {
  const sigDir = join(AGENTS, 'signals');
  const seen = new Set();
  let replyMtime = 0, replySize = 0;
  console.log('Watching for signals... (Ctrl+C to stop)');
  console.log('Signals: agents/outbox/reply.md or agents/signals/*.md');
  const tick = () => {
    if (existsSync(REPLY_PATH)) {
      const st = statSync(REPLY_PATH);
      if (st.size > 0 && (st.mtimeMs !== replyMtime || st.size !== replySize)) {
        replyMtime = st.mtimeMs; replySize = st.size;
        console.log(`\n[SIGNAL ${new Date().toLocaleTimeString()}] reply.md updated (${st.size} bytes). Run: node agents/loop.mjs --ingest`);
      }
    }
    if (existsSync(sigDir)) {
      for (const f of readdirSync(sigDir).sort()) {
        if (!f.endsWith('.md') || seen.has(f)) continue;
        seen.add(f);
        const txt = readFileSync(join(sigDir, f), 'utf8').trim().slice(0, 2000);
        console.log(`\n[SIGNAL ${new Date().toLocaleTimeString()}] ${f}\n${txt}`);
      }
    }
  };
  tick();
  setInterval(tick, 10000);
}

function status() {
  const s = loadState();
  console.log(`Round ${s.round} · step ${s.step + 1}/${ROLES.length}`);
  if (s.pending) {
    console.log(`Pending: ${s.pending.role} → ${s.pending.owner} (${s.pending.prompt})`);
    console.log('Reply to: agents/outbox/reply.md');
  } else if (s.step === 0) console.log('Idle. Run --round to start.');
}

async function main() {
  if (hasFlag('status')) { status(); return; }
  if (hasFlag('watch')) { watch(); return; }
  if (hasFlag('auto')) { await autoRun(); return; }
  if (hasFlag('signal')) {
    const t = arg('signal');
    writeSignal(typeof t === 'string' ? t : 'ping');
    return;
  }

  const state = loadState();

  if (hasFlag('ingest')) {
    const p = arg('ingest');
    const path = typeof p === 'string' ? resolve(ROOT, p) : REPLY_PATH;
    ingestReply(state, path);
    return;
  }

  if (hasFlag('round')) {
    if (state.pending) {
      console.log(`Step pending: ${state.pending.role} → write agents/outbox/reply.md and run --ingest.`);
      return;
    }
    if (state.step > 0) {
      console.log(`Round ${state.round} in progress at step ${state.step + 1}. Run --ingest after replying.`);
      return;
    }
    const t = arg('task');
    if (typeof t === 'string') state.task = t;
    emitPrompt(state);
    saveState(state);
    const role = ROLES[state.step];
    const team = readTeam();
    const owner = ownerOf(role.id, team);
    roundDir(state.round);
    console.log(`Round ${state.round} started. Step 1/${ROLES.length}: ${role.name} → ${owner.name}`);
    console.log(`Prompt: agents/inbox/step-${String(state.step).padStart(2, '0')}-${role.id}.md`);
    console.log('When done, write agents/outbox/reply.md and run: node agents/loop.mjs --ingest');
    return;
  }

  status();
  console.log('\nUsage: --round [--task "..."] | --ingest [file] | --status | --watch | --signal "msg" | --auto');
}

main().catch((e) => { console.error(e); process.exit(1); });
