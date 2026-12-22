#!/usr/bin/env node
// AI worker: runs the current pending team step inside GitHub Actions with a
// free Gemini API key. No Termux, no CLI, no manual step.
//
//   env GEMINI_API_KEY  (GitHub Actions secret)   required
//   env GEMINI_MODEL    optional model override
//   env AI_WORKER_MAX_TURNS  optional, default 32
//
// Flow (one step per run):
//   1. Read agents/state.json. Stop if nothing is pending or the owner is boss.
//   2. Give the pending prompt file to Gemini with small repo tools
//      (list_files, read_file, replace_in_file, write_file, run_command).
//   3. Model edits files in the worktree and returns its Markdown report.
//   4. Report -> agents/outbox/reply.md -> `loop.mjs --ingest` -> bridge.mjs
//      handles boss steps and round start. The workflow commits and pushes.
//
// If the key is missing, the worker exits 0 and changes nothing.

import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const AGENTS = join(ROOT, 'agents');
const STATE_PATH = join(AGENTS, 'state.json');
const OUTBOX = join(AGENTS, 'outbox');
const REPLY = join(OUTBOX, 'reply.md');
const API_BASE = (process.env.GEMINI_API_BASE || 'https://generativelanguage.googleapis.com/v1beta').replace(/\/+$/, '');
const KEY = process.env.GEMINI_API_KEY || '';
const MAX_TURNS = Number(process.env.AI_WORKER_MAX_TURNS || 32);
const GAP_MS = Number(process.env.AI_WORKER_GAP_MS || 6500);

const log = (...a) => console.log('[ai-worker]', ...a);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function readJSON(p, fb) {
  try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return fb; }
}
function run(cmd, args, opts = {}) {
  return spawnSync(cmd, args, { cwd: ROOT, encoding: 'utf8', timeout: 150000, ...opts });
}

const TEXT_EXT = new Set(['.html', '.htm', '.js', '.mjs', '.css', '.json', '.md', '.txt', '.svg', '.xml', '.csv', '.webmanifest']);
const MAX_WRITE = 3 * 1024 * 1024;

function cleanRel(p) {
  if (typeof p !== 'string') throw new Error('path must be a string');
  const s = p.replace(/\\/g, '/').trim().replace(/^\.\//, '');
  if (!s || s.startsWith('/') || s.split('/').includes('..')) throw new Error('bad path: ' + p);
  return s;
}
function assertWritable(p) {
  const s = cleanRel(p);
  if (!s.startsWith('blockman/')) throw new Error('only files under blockman/ can be changed: ' + s);
  if (!TEXT_EXT.has(extname(s).toLowerCase())) throw new Error('file type not allowed: ' + s);
  return s;
}
function truncate(s, n) {
  s = String(s);
  return s.length > n ? s.slice(0, n) + `\n...[cut ${s.length - n} chars]` : s;
}

const ALLOWED_CMD = new Set([
  'node', 'npm', 'npx', 'python3', 'python', 'ls', 'find', 'du', 'wc', 'diff', 'grep', 'head', 'tail',
  'mkdir', 'cp', 'mv', 'sed', 'cat', 'echo', 'test', 'sort', 'uniq', 'awk', 'cut', 'tr',
]);
const BAD_CMD = /\b(curl|wget|ssh|scp|nc|git\s+push|git\s+reset|git\s+config|rm\s+-rf|sudo|chmod|chown)\b|https?:\/\//;

function toolListFiles({ path = '.', depth = 2 } = {}) {
  const base = cleanRel(path);
  const d = Math.max(0, Math.min(4, Number(depth) || 2));
  const r = run('find', [base, '-maxdepth', String(d), '-not', '-path', './.git*', '-not', '-path', '*/node_modules*']);
  let lines = (r.stdout || '').split('\n').filter(Boolean);
  if (lines.length > 400) lines = lines.slice(0, 400).concat(['...[more files cut]']);
  return lines.join('\n') || '(empty)';
}

function toolReadFile({ path, start_line = 1, max_lines = 260 } = {}) {
  const s = cleanRel(path);
  if (s.startsWith('.git/')) throw new Error('cannot read .git');
  const abs = join(ROOT, s);
  if (!existsSync(abs)) throw new Error('no such file: ' + s);
  const st = statSync(abs);
  if (!st.isFile()) throw new Error('not a file: ' + s);
  if (st.size > 4 * 1024 * 1024) throw new Error('file too big to read (' + st.size + ' bytes): ' + s);
  const lines = readFileSync(abs, 'utf8').split('\n');
  const start = Math.max(1, Number(start_line) || 1);
  const count = Math.max(1, Math.min(400, Number(max_lines) || 260));
  const slice = lines.slice(start - 1, start - 1 + count);
  const head = `# ${s} (lines ${start}-${start + slice.length - 1} of ${lines.length})`;
  return truncate(head + '\n' + slice.join('\n'), 30000);
}

function toolReplaceInFile({ path, old, new: neu } = {}) {
  const s = assertWritable(path);
  if (typeof old !== 'string' || !old) throw new Error('old must be a non-empty string');
  if (typeof neu !== 'string') throw new Error('new must be a string');
  const abs = join(ROOT, s);
  if (!existsSync(abs)) throw new Error('no such file: ' + s);
  const cur = readFileSync(abs, 'utf8');
  const idx = cur.indexOf(old);
  if (idx === -1) throw new Error('old text not found in ' + s + ' (read the file again and copy the exact text)');
  if (cur.indexOf(old, idx + 1) !== -1) throw new Error('old text appears more than once in ' + s + '; include more context');
  const next = cur.slice(0, idx) + neu + cur.slice(idx + old.length);
  if (next.length > MAX_WRITE) throw new Error('file would be too big');
  writeFileSync(abs, next);
  return `replaced 1 occurrence in ${s} (now ${next.length} chars)`;
}

function toolWriteFile({ path, content } = {}) {
  const s = assertWritable(path);
  if (typeof content !== 'string') throw new Error('content must be a string');
  if (content.length > MAX_WRITE) throw new Error('content too big (' + content.length + ' chars, max ' + MAX_WRITE + ')');
  const abs = join(ROOT, s);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, content);
  return `wrote ${s} (${content.length} chars)`;
}

function toolRunCommand({ command } = {}) {
  if (typeof command !== 'string' || !command.trim()) throw new Error('command must be a non-empty string');
  const cmd = command.trim();
  if (BAD_CMD.test(cmd)) throw new Error('command not allowed: ' + cmd.slice(0, 80));
  // Team scripts advance the loop state. Only --check and --status are read-only.
  const teamScript = /(?:^|[\s/])(?:[\w.-]+\/)*(?:loop|bridge|pulse|trigger|ai-worker)\.mjs\b(?:\s+(--check|--status)\b)?/.exec(cmd);
  if (teamScript && !teamScript[1]) throw new Error('do not run team scripts (loop/bridge/pulse/trigger/ai-worker) yourself; the workflow runs them after your report');
  const first = cmd.split(/\s+/)[0];
  if (!ALLOWED_CMD.has(first)) throw new Error(`command "${first}" is not allowed; allowed: ${[...ALLOWED_CMD].join(', ')}`);
  const r = run('bash', ['-lc', cmd], { timeout: 150000, maxBuffer: 16 * 1024 * 1024 });
  const out = ((r.stdout || '') + (r.stderr ? '\n[stderr]\n' + r.stderr : '')).trim();
  return `exit ${r.status}\n` + truncate(out || '(no output)', 20000);
}

const TOOL_FNS = {
  list_files: toolListFiles,
  read_file: toolReadFile,
  replace_in_file: toolReplaceInFile,
  write_file: toolWriteFile,
  run_command: toolRunCommand,
};

const TOOLS = [{
  functionDeclarations: [
    {
      name: 'list_files',
      description: 'List files and folders under a repo-relative path.',
      parameters: {
        type: 'object',
        properties: {
          path: { type: 'string', description: 'Repo-relative folder, e.g. "blockman" or "blockman/bedwars".' },
          depth: { type: 'integer', description: 'Max depth 0-4, default 2.' },
        },
      },
    },
    {
      name: 'read_file',
      description: 'Read a text file with line numbers in the header. Use start_line and max_lines for big files.',
      parameters: {
        type: 'object',
        properties: {
          path: { type: 'string', description: 'Repo-relative file path.' },
          start_line: { type: 'integer', description: 'First line, 1-based.' },
          max_lines: { type: 'integer', description: 'How many lines to return, max 400.' },
        },
        required: ['path'],
      },
    },
    {
      name: 'replace_in_file',
      description: 'Replace one exact piece of text in a file under blockman/. Prefer this over write_file for edits in big files. Include enough context so the old text appears exactly once.',
      parameters: {
        type: 'object',
        properties: {
          path: { type: 'string', description: 'File under blockman/.' },
          old: { type: 'string', description: 'Exact existing text to replace.' },
          new: { type: 'string', description: 'New text.' },
        },
        required: ['path', 'old', 'new'],
      },
    },
    {
      name: 'write_file',
      description: 'Create or overwrite a text file under blockman/ with full content. Max 3 MB.',
      parameters: {
        type: 'object',
        properties: {
          path: { type: 'string', description: 'File under blockman/.' },
          content: { type: 'string', description: 'Full file content.' },
        },
        required: ['path', 'content'],
      },
    },
    {
      name: 'run_command',
      description: 'Run a shell command in the repo root to check your work (node, python3, grep, ls, du, wc, diff...). No network commands.',
      parameters: {
        type: 'object',
        properties: { command: { type: 'string', description: 'Shell command.' } },
        required: ['command'],
      },
    },
  ],
}];

async function api(path, opts) {
  const res = await fetch(API_BASE + path, {
    ...opts,
    headers: { 'content-type': 'application/json', 'x-goog-api-key': KEY, ...(opts?.headers || {}) },
    signal: AbortSignal.timeout(90000),
  });
  const text = await res.text();
  if (!res.ok) {
    const err = new Error(`Gemini HTTP ${res.status}: ${text.slice(0, 400)}`);
    err.status = res.status;
    throw err;
  }
  return text ? JSON.parse(text) : {};
}

// Returns an ordered list of candidate models. The worker starts with the
// first one and moves to the next when a model fails (503 overload, 404 gone, timeout).
// Free tier note: gemini-flash-latest is often overloaded; the lite alias is fast.
async function pickModels() {
  const out = [];
  const add = (m) => {
    m = String(m || '').trim().replace(/^models\//, '');
    if (m && !out.includes(m)) out.push(m);
  };
  const env = (process.env.GEMINI_MODEL || '').split(',').map((s) => s.trim()).filter(Boolean);
  for (const m of env) add(m);
  try {
    const data = await api('/models', { method: 'GET' });
    const names = (data.models || [])
      .filter((m) => (m.supportedGenerationMethods || []).includes('generateContent'))
      .map((m) => String(m.name || '').replace(/^models\//, ''));
    const has = (n) => names.includes(n);
    if (!env.length) {
      if (has('gemini-flash-lite-latest')) add('gemini-flash-lite-latest');
      if (has('gemini-flash-latest')) add('gemini-flash-latest');
    }
    const score = (n) => {
      if (!/flash/.test(n)) return -100;
      if (/tts|image|audio|live|embed/.test(n)) return -100;
      let s = 0;
      if (/latest/.test(n)) s += 8;
      if (/lite/.test(n)) s += 1;
      if (/preview|experimental|exp\b/.test(n)) s -= 2;
      const v = /gemini-(\d+)(?:\.(\d+))?/.exec(n);
      if (v) s += Number(v[1]) + Number(v[2] || 0) / 10;
      return s;
    };
    for (const n of names.filter((n) => score(n) > -100).sort((a, b) => score(b) - score(a))) add(n);
  } catch (e) {
    log('model list failed:', e.message.slice(0, 200));
  }
  add('gemini-flash-lite-latest');
  add('gemini-flash-latest');
  return out;
}

async function generate(model, body) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      return await api(`/models/${encodeURIComponent(model)}:generateContent`, {
        method: 'POST',
        body: JSON.stringify(body),
      });
    } catch (e) {
      const retry = e.status === 429 || e.status === 500 || e.status === 503 || e.status === 504 || /timeout|fetch failed|aborted/i.test(e.message);
      if (!retry || attempt === 3) throw e;
      const wait = 8000 * attempt;
      log(`retry ${attempt}/2 after ${wait} ms: ${e.message.slice(0, 120)}`);
      await sleep(wait);
    }
  }
}

function systemPrompt(role, round, step) {
  return [
    'You are a worker AI in a small game studio that improves a Blockman GO-style sandbox game in this repository.',
    `Your current role: ${role}. Round ${round}. This run does ONE step of the team loop.`,
    '',
    'Tools: you can list files, read files, edit files under blockman/ (replace_in_file or write_file), and run shell checks (node --check, grep, node scripts...).',
    'Work in small steps: read before you edit, make a minimal diff for this step only, then run a quick check (for example node --check on changed JS or a small node/python script).',
    'The repo is the real product. Current pending prompt is in the user message.',
    '',
    'Hard rules:',
    '- Only change files under blockman/. Never touch agents/, .github/, or any config/secret.',
    '- Do not rebuild the game. Keep all existing game modes (index.html, bedwars.html, parkour.html, tnt-tag.html) working.',
    '- No fake UI. Every button you add or change must do real work.',
    '- No network calls, no new dependencies, no large binaries. Keep the blockman/ folder under 100 MB total.',
    '- Make the smallest useful diff. If the prompt asks only for a report or verification, do not edit game files unless the prompt says to fix something.',
    '- Do not invent test results. Only say you checked something if a command actually ran.',
    '- Do not run the team scripts (agents/loop.mjs, bridge.mjs, pulse.mjs, trigger.mjs, ai-worker.mjs) except the read-only `node agents/loop.mjs --check` and `--status`. Writing the final report is enough; the workflow ingests it.',
    '',
    'When the work is done, stop calling tools and write your final report as Markdown in the reply text.',
    'The report is saved as this step\'s output (agents/work/round-<n>/<step>-<role>.md). Start with a short summary, then "## Changes" (files and lines), then "## Checks" (exact commands and results), then any tickets/notes for the next step.',
    'If the step is a verification role, include a clear line "SAFE" or "NOT SAFE" per the role file.',
  ].join('\n');
}

function lastText(resp) {
  const parts = resp?.candidates?.[0]?.content?.parts || [];
  return parts.filter((p) => typeof p.text === 'string' && !p.thought).map((p) => p.text).join('').trim();
}

async function main() {
  if (!KEY) { log('GEMINI_API_KEY is not set; skipping.'); return; }

  const state = readJSON(STATE_PATH, {});
  const pending = state.pending || null;
  const round = state.round || 1;
  if (!pending) { log('nothing pending; skipping.'); return; }
  if (pending.owner === 'boss') { log(`pending ${pending.role} belongs to boss (bridge handles it); skipping.`); return; }

  const promptRel = pending.prompt || `agents/inbox/step-${String(pending.step).padStart(2, '0')}-${pending.role}.md`;
  const promptAbs = join(ROOT, promptRel);
  if (!existsSync(promptAbs)) { log('prompt file missing: ' + promptRel); return; }
  const promptText = truncate(readFileSync(promptAbs, 'utf8'), 60000);

  const models = await pickModels();
  let modelIdx = 0;
  log(`round ${round} step ${pending.step + 1} role ${pending.role} owner ${pending.owner}: starting with ${models[0]} (fallbacks: ${models.slice(1, 4).join(', ')})`);

  const contents = [{
    role: 'user',
    parts: [{ text: `Here is the pending step prompt. Do the work it asks for in the repository, then write your final report.\n\n---\n${promptText}\n---\n` }],
  }];
  const sys = { parts: [{ text: systemPrompt(pending.role, round, pending.step) }] };

  const fail = (msg) => {
    log(msg);
    // Leave no half-done edits behind; the next run retries the same step.
    run('git', ['checkout', '--', 'blockman']);
    run('git', ['clean', '-fd', '--', 'blockman']);
    process.exitCode = 3;
  };

  let reply = '';
  for (let turn = 1; turn <= MAX_TURNS; turn++) {
    const body = {
      system_instruction: sys,
      contents,
      tools: TOOLS,
      tool_config: { function_calling_config: { mode: 'AUTO' } },
      generationConfig: { temperature: 0.25, maxOutputTokens: 8192 },
    };
    let resp;
    for (;;) {
      try {
        resp = await generate(models[modelIdx], body);
        break;
      } catch (e) {
        const next = modelIdx + 1 < models.length;
        log(`model ${models[modelIdx]} failed: ${e.message.slice(0, 160)}${next ? '; trying ' + models[modelIdx + 1] : ''}`);
        if (!next) { fail('generate failed: ' + e.message.slice(0, 300)); return; }
        modelIdx++;
      }
    }
    const cand = resp?.candidates?.[0];
    const parts = cand?.content?.parts || [];
    const calls = parts.filter((p) => p.functionCall);
    if (!calls.length) {
      reply = lastText(resp);
      log(`turn ${turn}: final answer (${reply.length} chars), finish=${cand?.finishReason || '?'}`);
      break;
    }
    contents.push(cand.content);
    const responses = [];
    for (const p of calls) {
      const name = p.functionCall.name;
      const args = p.functionCall.args || {};
      let out;
      try {
        const fn = TOOL_FNS[name];
        if (!fn) throw new Error('unknown tool: ' + name);
        out = await fn(args);
        log(`turn ${turn}: ${name} ${truncate(JSON.stringify(args), 90)} -> ok`);
      } catch (e) {
        out = 'ERROR: ' + (e && e.message ? e.message : String(e));
        log(`turn ${turn}: ${name} ${truncate(JSON.stringify(args), 90)} -> ${out.slice(0, 160)}`);
      }
      responses.push({ functionResponse: { name, response: { result: out } } });
    }
    contents.push({ role: 'user', parts: responses });
    await sleep(GAP_MS);
  }

  if (!reply) { fail('no final answer from the model; state unchanged.'); return; }

  const changed = (run('git', ['status', '--short', '--', 'blockman']).stdout || '').trim();
  log('changed files in blockman/:\n' + (changed || '(none)'));
  if (changed) {
    const chk = run('bash', ['-lc', "for f in $(git diff --name-only --diff-filter=ACM -- blockman | grep -E '\\.(m?js)$' || true); do node --check \"$f\" >/dev/null || { echo \"syntax check failed: $f\"; exit 1; }; done"]);
    if (chk.status !== 0) log('WARNING: ' + (chk.stdout || chk.stderr || '').trim().slice(0, 300));
    else log('JS syntax check passed for changed files.');
  }

  mkdirSync(OUTBOX, { recursive: true });
  writeFileSync(REPLY, reply.trim() + '\n');
  const ing = run('node', [join('agents', 'loop.mjs'), '--ingest']);
  if (ing.stdout) process.stdout.write(ing.stdout);
  if (ing.status !== 0) { fail('loop --ingest failed: ' + (ing.stderr || '').slice(0, 300)); return; }

  const br = run('node', [join('agents', 'bridge.mjs')]);
  if (br.stdout) process.stdout.write(br.stdout);
  if (br.status !== 0) log('bridge post-step run failed: ' + (br.stderr || '').slice(0, 300));
}

main().catch((e) => { console.error('[ai-worker] fatal:', e); process.exitCode = 3; });
