#!/usr/bin/env node
// AI bridge: zero-secret drop box (ntfy.sh) -> repo.
// Runs from GitHub Actions (every ~5 min) or manually: node agents/bridge.mjs
//
// - Reads READY <step> <agent> messages from the drop topic.
// - Downloads <step>-<agent>.reply.md (required) and <step>-<agent>.patch (optional).
// - Applies the patch (blocked paths are rejected), records the reply via
//   `loop.mjs --ingest`, auto-handles boss steps, auto-starts the next round.
// The workflow step commits and pushes the result.

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const AGENTS = join(ROOT, 'agents');
const CHANNEL_PATH = process.env.BRIDGE_CHANNEL || join(AGENTS, 'channel.json');
const STATE_PATH = join(AGENTS, 'state.json');
const BRIDGE_STATE_PATH = process.env.BRIDGE_STATE || join(AGENTS, 'bridge-state.json');
const OUTBOX = join(AGENTS, 'outbox');
const REPLY = join(OUTBOX, 'reply.md');

const BLOCKED = [
  '.github/',
  'agents/bridge.mjs',
  'agents/trigger.mjs',
  'agents/ai-worker.mjs',
  'agents/pulse.mjs',
  'agents/bridge-state.json',
  'agents/channel.json',
  'agents/loop.mjs',
];

const log = (...a) => console.log('[bridge]', ...a);

function readJSON(p, fb) {
  try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return fb; }
}
function writeJSON(p, v) { writeFileSync(p, JSON.stringify(v, null, 2) + '\n'); }
function run(cmd, args) {
  return spawnSync(cmd, args, { cwd: ROOT, encoding: 'utf8', timeout: 120000 });
}

async function fetchMessages(channel) {
  const url = `${channel.broker.replace(/\/+$/, '')}/${channel.topic}/json?poll=1&since=all`;
  const res = await fetch(url, { headers: { accept: 'application/x-ndjson' } });
  if (!res.ok) throw new Error('ntfy HTTP ' + res.status);
  const text = await res.text();
  const out = [];
  for (const line of text.split('\n')) {
    const t = line.trim();
    if (!t) continue;
    let d;
    try { d = JSON.parse(t); } catch { continue; }
    if (d.event === 'message') out.push(d);
  }
  out.sort((a, b) => (a.time || 0) - (b.time || 0));
  return out;
}

async function download(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('download HTTP ' + res.status);
  return await res.text();
}

function patchPaths(patch) {
  const paths = [];
  for (const line of patch.split('\n')) {
    const m = /^\+\+\+ b\/(.+)$/.exec(line) || /^--- a\/(.+)$/.exec(line);
    if (m) paths.push(m[1].trim());
  }
  return [...new Set(paths)];
}

function isBlockedPath(p) {
  return BLOCKED.some((b) => p === b || p.startsWith(b.endsWith('/') ? b : b + '/'));
}

function applyPatch(patchText, name) {
  const paths = patchPaths(patchText);
  if (!paths.length) { log(`patch ${name}: no file paths, rejected`); return false; }
  const bad = paths.filter(isBlockedPath);
  if (bad.length) { log(`patch ${name}: blocked path(s) ${bad.join(', ')}, rejected`); return false; }
  const dir = join(AGENTS, 'inbox-patches');
  mkdirSync(dir, { recursive: true });
  const p = join(dir, name);
  writeFileSync(p, patchText);
  const chk = run('git', ['apply', '--check', p]);
  if (chk.status !== 0) {
    log(`patch ${name}: git apply --check failed: ${(chk.stderr || '').trim().slice(0, 300)}`);
    return false;
  }
  const ap = run('git', ['apply', '--whitespace=nowarn', p]);
  if (ap.status !== 0) {
    log(`patch ${name}: git apply failed: ${(ap.stderr || '').trim().slice(0, 300)}`);
    return false;
  }
  log(`patch ${name}: applied (${paths.length} file(s))`);
  return true;
}

function loopIngest(replyText) {
  mkdirSync(OUTBOX, { recursive: true });
  writeFileSync(REPLY, replyText.trim() + '\n');
  const r = run('node', [join('agents', 'loop.mjs'), '--ingest']);
  if (r.stdout) process.stdout.write(r.stdout);
  if (r.status !== 0) console.error(r.stderr || 'loop --ingest failed');
  return r.status === 0;
}

function bossBrief(round, task) {
  const goal = task || `Round ${round}: continue the Blockman GO-style sandbox work from agents/BOSS-PLAN.md`;
  return `# Boss brief — Round ${round} (auto)

## Goal

${goal}

## Tasks

| # | Owner | Ticket |
|---|---|---|
| 1 | AI-1 Scout | Map repo, sizes, broken links; open [P0-P2] tickets |
| 2 | AI-2 Bug Hunter | Load pages, collect console errors and 404s; repro per bug |
| 3 | AI-3 Gameplay | Fix the top P0 gameplay bug with a small diff |
| 4 | AI-4 UI | Check 360x640, 800x360, 1600x720; fix overflow and tap targets |
| 5 | AI-5 Assets/Perf | Size report (under 100 MB), dead assets, perf |
| 6 | AI-6 Verify | Run checks; say SAFE or NOT SAFE |
| 7 | AI-7 Release | CHANGELOG entry and PR text |

## Design direction

- Compact and modern. No oversized decoration, no heavy animation.
- Every visible button must do real work.
- Tap targets at least 44 px on phone (360x640).
- Keep the Minecraft texture look and the blocky 3D world.

## Do not touch

- Do not rebuild from scratch. Keep all game modes working.
- No secrets or tokens in the repo.
`;
}

function bossReview(round) {
  const dir = join(AGENTS, 'work', `round-${round}`);
  const roles = [
    ['ai1-scout', 'AI-1 Scout'], ['ai2-bug', 'AI-2 Bug Hunter'],
    ['ai3-game', 'AI-3 Gameplay'], ['ai4-ui', 'AI-4 UI'],
    ['ai5-assets', 'AI-5 Assets/Perf'], ['ai6-verify', 'AI-6 Verify'],
    ['ai7-release', 'AI-7 Release'],
  ];
  let verify = '';
  const lines = roles.map(([id, name], i) => {
    const p = join(dir, `${String(i + 1).padStart(2, '0')}-${id}.md`);
    const ok = existsSync(p);
    if (id === 'ai6-verify' && ok) verify = readFileSync(p, 'utf8');
    return `- ${name}: ${ok ? 'done (`' + p.replace(ROOT + '/', '') + '`)' : 'missing'}`;
  });
  const safe = /SAFE/i.test(verify) && !/NOT SAFE/i.test(verify);
  const verdict = safe
    ? 'APPROVE (AI-6 reported SAFE)'
    : verify ? 'REJECT / PARTIAL (AI-6 did not report SAFE)' : 'PENDING (AI-6 output missing)';
  return `# Boss review — Round ${round} (auto)

## Verdict

${verdict}

## Evidence

${lines.join('\n')}

## Next

- Next round starts automatically with the same roadmap.
- Boss spot-check a random step output when available.

## Risk

- This verdict is generated by the bridge. Check AI-6 evidence before release.
`;
}

function autoAdvance() {
  for (let i = 0; i < 8; i++) {
    const s = readJSON(STATE_PATH, {});
    const pending = s.pending || null;
    const round = s.round || 1;
    const step = s.step || 0;
    if (pending && pending.owner === 'boss') {
      log(`auto boss step: ${pending.role} (round ${round})`);
      const body = pending.role === 'boss-brief'
        ? bossBrief(round, s.task)
        : bossReview(round);
      loopIngest(body);
      continue;
    }
    if (!pending && step === 0) {
      const task = s.task || `Round ${round}: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)`;
      log(`auto start round ${round}`);
      const r = run('node', [join('agents', 'loop.mjs'), '--round', '--task', task]);
      if (r.stdout) process.stdout.write(r.stdout);
      const after = readJSON(STATE_PATH, {});
      if (after.pending && after.pending.owner === 'boss') continue;
      break;
    }
    break;
  }
}

async function main() {
  const channel = readJSON(CHANNEL_PATH, null);
  if (!channel || !channel.topic) { console.error('bridge: no channel config'); process.exit(1); }

  const bstate = readJSON(BRIDGE_STATE_PATH, { seen: [] });
  const seen = new Set(bstate.seen || []);
  const msgs = await fetchMessages(channel);
  const fresh = msgs.filter((m) => !seen.has(m.id));
  log(`messages: ${msgs.length}, new: ${fresh.length}`);

  const attachments = msgs.filter((m) => m.attachment && m.attachment.name);
  let changed = false;

  for (const m of fresh) {
    seen.add(m.id);
    changed = true;
    const ready = /^READY\s+(\S+)\s+(\S+)\s*$/i.exec((m.message || '').trim());
    if (!ready) continue;
    const step = ready[1];
    const agent = ready[2];
    const s = readJSON(STATE_PATH, {});
    const pending = s.pending || null;
    if (!pending || pending.role !== step || pending.owner !== agent) {
      log(`READY ${step} ${agent}: does not match pending (${pending ? pending.role + ' -> ' + pending.owner : 'none'}), skipped`);
      continue;
    }
    const prefix = `${step}-${agent}.`;
    const replyAtt = attachments.find((a) => a.attachment.name === `${prefix}reply.md`);
    const patchAtt = attachments.find((a) => a.attachment.name === `${prefix}patch`);
    if (!replyAtt) { log(`READY ${step} ${agent}: reply attachment missing, skipped`); continue; }
    if (patchAtt) {
      const patchText = await download(patchAtt.attachment.url);
      if (!applyPatch(patchText, `${step}-${agent}.patch`)) {
        log(`READY ${step} ${agent}: patch rejected, skipped`);
        continue;
      }
    }
    const replyText = await download(replyAtt.attachment.url);
    log(`step ${step} reply from ${agent} (${replyText.length} chars)`);
    loopIngest(replyText);
  }

  autoAdvance();

  if (changed) {
    bstate.seen = [...seen].slice(-300);
    bstate.updatedAt = new Date().toISOString();
    writeJSON(BRIDGE_STATE_PATH, bstate);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
