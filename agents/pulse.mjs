#!/usr/bin/env node
// Pulse: keeps the AI bridge loop alive without relying on GitHub cron.
//
// The workflow runs on every push to the `ai-heartbeat` branch. Each run ends
// by pushing one small heartbeat commit back to that branch (with a deploy key,
// so GitHub starts the next run). The chain never stops, so new rounds start
// and pending steps get done with no manual trigger.
//
//   node agents/pulse.mjs wait   sleep until the next beat is due
//   node agents/pulse.mjs push   push a heartbeat commit to the branch
//
// Env: PULSE_BRANCH (ai-heartbeat), PULSE_IDLE_MS (150000), PULSE_FAIL_MS
// (900000), PULSE_MAX_WAIT_MS (900000), WORKER_FAIL=1 when the AI worker failed.

import { writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BRANCH = process.env.PULSE_BRANCH || 'ai-heartbeat';
const IDLE_MS = Number(process.env.PULSE_IDLE_MS || 150000);
const FAIL_MS = Number(process.env.PULSE_FAIL_MS || 900000);
const MAX_WAIT_MS = Number(process.env.PULSE_MAX_WAIT_MS || 900000);
const log = (...a) => console.log('[pulse]', ...a);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function git(args, opts = {}) {
  return spawnSync('git', args, { cwd: ROOT, encoding: 'utf8', timeout: 120000, ...opts });
}

async function cmdWait() {
  const f = git(['fetch', '-q', 'origin', `${BRANCH}:refs/remotes/origin/${BRANCH}`]);
  if (f.status !== 0) { log('no heartbeat branch yet; starting now'); return; }
  const r = git(['show', `origin/${BRANCH}:agents/heartbeat.json`]);
  let hb = null;
  if (r.status === 0) { try { hb = JSON.parse(r.stdout); } catch { /* ignore */ } }
  if (!hb || !hb.at) { log('no previous beat; starting now'); return; }
  const gap = hb.fail ? FAIL_MS : IDLE_MS;
  const delay = Math.min(hb.at + gap - Date.now(), MAX_WAIT_MS);
  if (delay > 1000) {
    log(`waiting ${Math.round(delay / 1000)}s (last beat ${Math.round((Date.now() - hb.at) / 1000)}s ago, fail=${!!hb.fail})`);
    await sleep(delay);
  }
}

function cmdPush() {
  const fail = process.env.WORKER_FAIL === '1';
  const tmp = '/tmp/heartbeat.json';
  writeFileSync(tmp, JSON.stringify({ at: Date.now(), fail }) + '\n');
  const blob = git(['hash-object', '-w', tmp]).stdout.trim();
  const idx = '/tmp/pulse.index';
  spawnSync('rm', ['-f', idx]);
  const env = { ...process.env, GIT_INDEX_FILE: idx };
  // Build the heartbeat tree from main's tree plus agents/heartbeat.json, so the
  // branch also carries .github/workflows (GitHub reads workflow files from the
  // pushed branch). The workflow itself always checks out main for the work.
  const rt = git(['read-tree', 'origin/main'], { env });
  if (rt.status !== 0) { log('read-tree origin/main failed: ' + (rt.stderr || '').slice(0, 200)); process.exitCode = 1; return; }
  const upd = git(['update-index', '--add', '--cacheinfo', `100644,${blob},agents/heartbeat.json`], { env });
  if (upd.status !== 0) { log('update-index failed: ' + (upd.stderr || '').slice(0, 200)); process.exitCode = 1; return; }
  const tree = git(['write-tree'], { env }).stdout.trim();
  const parent = git(['rev-parse', '--verify', '--quiet', `refs/remotes/origin/${BRANCH}`]);
  const args = ['commit-tree', tree];
  if (parent.status === 0 && parent.stdout.trim()) args.push('-p', parent.stdout.trim());
  args.push('-m', `heartbeat ${new Date().toISOString()}${fail ? ' (worker fail)' : ''}`);
  const cenv = {
    ...process.env,
    GIT_AUTHOR_NAME: 'ai-loop', GIT_AUTHOR_EMAIL: 'ai-loop@users.noreply.github.com',
    GIT_COMMITTER_NAME: 'ai-loop', GIT_COMMITTER_EMAIL: 'ai-loop@users.noreply.github.com',
  };
  const commit = git(args, { env: cenv }).stdout.trim();
  if (!commit) { log('commit-tree failed'); process.exitCode = 1; return; }
  const push = git(['push', '-q', 'origin', `${commit}:refs/heads/${BRANCH}`]);
  if (push.status !== 0) { log('push failed: ' + (push.stderr || '').slice(0, 300)); process.exitCode = 1; return; }
  log(`heartbeat pushed to ${BRANCH} (fail=${fail})`);
}

const cmd = process.argv[2] || 'wait';
if (cmd === 'wait') await cmdWait();
else if (cmd === 'push') cmdPush();
else { console.error('usage: node agents/pulse.mjs wait|push'); process.exit(1); }
