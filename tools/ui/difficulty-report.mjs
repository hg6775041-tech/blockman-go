#!/usr/bin/env node
/* Difficulty curve report for the 100 parkour levels. REPORT ONLY — reads world.json, changes nothing.
 * Run: node tools/ui/difficulty-report.mjs   (writes design/difficulty-report.md and prints it)
 */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../..');
const W = JSON.parse(fs.readFileSync(join(root, 'blockman/parkour/world.json'), 'utf8'));
const CFG = JSON.parse(fs.readFileSync(join(root, 'blockman/parkour/theme_names.json'), 'utf8'));
const L = W.levels;
const per = CFG.levelsPerWorld;
const worldName = n => (CFG.worlds[Math.floor((n - 1) / per)] || { name: 'World ' + (Math.floor((n - 1) / per) + 1) }).name;

/* Block columns per level, to count "holes" (gaps) along the lane. */
const cols = new Map();
for (const [x, y, z] of W.blocks) {
  const li = (z + 4) >> 3;
  if (!cols.has(li)) cols.set(li, new Set());
  cols.get(li).add(x + ',' + z);
}
function gapsOf(level) {
  const set = cols.get(level.n - 1) || new Set();
  const zs = [...new Set([...set].map(k => +k.split(',')[1]))].sort((a, b) => a - b);
  const bins = new Map();
  for (const key of set) { const [x, z] = key.split(',').map(Number); if (!bins.has(z)) bins.set(z, new Set()); const b = bins.get(z); b.add(x); }
  const sorted = [...bins.keys()].sort((a, b) => a - b);
  const gapWidths = [];
  for (let i = 1; i < sorted.length; i++) {
    const prev = bins.get(sorted[i - 1]), cur = bins.get(sorted[i]);
    const merged = new Set([...prev, ...cur]);
    const xs = [...merged].sort((a, b) => a - b);
    let run = 0, start = xs[0];
    for (let k = 1; k < xs.length; k++) {
      if (xs[k] - xs[k - 1] > 1) { gapWidths.push(xs[k - 1] - start + 1); start = xs[k]; }
    }
    gapWidths.push(xs[xs.length - 1] - start + 1);
  }
  /* a "lane row" is a z-row with at least one block; sections = contiguous rows in z; a gap = an empty x column between blocks */
  const holes = [];
  for (const z of sorted) {
    const xs = [...bins.get(z)].sort((a, b) => a - b);
    for (let k = 1; k < xs.length; k++) holes.push(xs[k] - xs[k - 1] - 1);
  }
  return { laneRows: sorted.length, maxGap: holes.length ? Math.max(...holes) : 0, gaps: holes.filter(h => h > 0), rowSpans: gapWidths };
}

const rows = L.map(lv => {
  const span = lv.x1 - lv.x0 + 1;
  const g = gapsOf(lv);
  const par = CFG.par.base + span / CFG.par.spanPerSec + lv.nb * CFG.par.perBlock;
  return { n: lv.n, tier: lv.tier, world: worldName(lv.n), span, nb: lv.nb, laneRows: g.laneRows, maxGap: g.maxGap, gapList: g.gaps, climb: Math.max(0, Math.abs(lv.finish[1] - lv.start[1])), par: +par.toFixed(1) };
});

/* Composite difficulty score (tunable, only for the report): width + blocks + tallest gap + climb. */
const score = r => +(r.span / 10 + r.nb / 6 + r.maxGap * 0.9 + r.climb * 0.35).toFixed(2);
rows.forEach(r => r.score = score(r));

/* Flags */
const flags = [];
const byTier = {};
rows.forEach(r => { (byTier[r.tier] = byTier[r.tier] || []).push(r); });
const med = a => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
for (let i = 1; i < rows.length; i++) {
  const a = rows[i - 1], b = rows[i];
  const jump = b.score - a.score;
  if (jump >= 1.2) flags.push(`**Big jump** at level ${a.n} → ${b.n}: score ${a.score} → ${b.score} (+${jump.toFixed(2)}). ${a.n} is ${a.tier}, ${b.n} is ${b.tier}; span ${a.span}→${b.span}, blocks ${a.nb}→${b.nb}, tallest gap ${a.maxGap}→${b.maxGap}.`);
  else if (jump <= -1.2) flags.push(`**Big drop** at level ${a.n} → ${b.n}: score ${a.score} → ${b.score} (${jump.toFixed(2)}). ${b.n} is easier than the level before it.`);
}
for (const tier in byTier) {
  const list = byTier[tier], m = med(list.map(r => r.score));
  list.forEach(r => {
    if (Math.abs(r.score - m) > m * 0.35) flags.push(`**Outlier** in ${tier} (median ${m.toFixed(2)}): level ${r.n} score ${r.score} — span ${r.span}, blocks ${r.nb}, tallest gap ${r.maxGap}, climb ${r.climb}.`);
  });
}
for (const t of Object.keys(byTier).slice(1)) {
  const first = byTier[t][0], lastPrev = byTier[Object.keys(byTier)[Object.keys(byTier).indexOf(t) - 1]].slice(-1)[0];
  flags.push(`**Tier change** ${lastPrev.n} (${lastPrev.tier}) → ${first.n} (${first.tier}): score ${lastPrev.score} → ${first.score}, span ${lastPrev.span} → ${first.span} (×${(first.span / lastPrev.span).toFixed(2)}), blocks ${lastPrev.nb} → ${first.nb}.`);
}

/* ASCII graph: 10 levels per line column, 5 rows of worlds */
const WIDTH = 5, maxS = Math.max(...rows.map(r => r.score));
const graph = [];
for (let i = 0; i < rows.length; i += WIDTH) {
  const chunk = rows.slice(i, i + WIDTH);
  const levels = 10;
  for (let lv = levels; lv >= 1; lv--) {
    let line = String(lv * Math.ceil(maxS / levels)).padStart(4) + ' | ';
    for (const r of chunk) { const h = Math.round(r.score / maxS * levels); line += (h >= lv ? ' ███ ' : '     ') + ' '; }
    graph.push(line);
  }
  graph.push('     + ' + chunk.map(r => '─────').join(' ') + '  levels ' + chunk[0].n + '–' + chunk[chunk.length - 1].n);
  graph.push('       ' + chunk.map(r => ('L' + r.n).padEnd(5)).join(' ').padEnd(50) + ' ' + chunk.map(r => r.tier[0]).join(' ') + '   peak ' + Math.max(...chunk.map(r => r.score)).toFixed(2));
  graph.push('');
}

const table = ['| Level | World | Tier | Span (x) | Blocks | Lane rows | Tallest gap | Climb | Par time (s) | 3★ under (s) | 2★ under (s) | Score |',
  '|---|---|---|---|---|---|---|---|---|---|---|---|'];
for (const r of rows) {
  table.push(`| ${r.n} | ${r.world} | ${r.tier} | ${r.span} | ${r.nb} | ${r.laneRows} | ${r.maxGap} | ${r.climb} | ${r.par} | ${(r.par * CFG.par.three).toFixed(1)} | ${(r.par * CFG.par.two).toFixed(1)} | ${r.score} |`);
}
const worldTable = ['| World | Levels | Name | Avg score | Med score | Max gap | Avg blocks |', '|---|---|---|---|---|---|---|'];
for (let wi = 0; wi < rows.length / per; wi++) {
  const list = rows.slice(wi * per, (wi + 1) * per);
  worldTable.push(`| ${wi + 1} | ${list[0].n}–${list[list.length - 1].n} | ${list[0].world} | ${(list.reduce((s, r) => s + r.score, 0) / list.length).toFixed(2)} | ${med(list.map(r => r.score)).toFixed(2)} | ${Math.max(...list.map(r => r.maxGap))} | ${(list.reduce((s, r) => s + r.nb, 0) / list.length).toFixed(1)} |`);
}

const md = `# Difficulty curve — REPORT ONLY (no level was changed)

Generated by \`tools/ui/difficulty-report.mjs\` from \`blockman/parkour/world.json\`. Tunable weights live in the script (\`score\` function) and in \`blockman/parkour/theme_names.json\` (\`par\`).

**What the map contains:** ${rows.length} levels, ${rows.reduce((s, r) => s + r.nb, 0)} block rows in total. The map has **no moving platforms and no hazards** — every level is a static run of concrete blocks with one start pad, one finish pad and one checkpoint. "Number of moving parts" and "hazards" are therefore 0 in every row; gap length is the empty x-run inside a lane, platform size is the x-span and the block count.

## Graph (score per level, 10 levels per column block)

\`\`\`
${graph.join('\n')}
\`\`\`

## Per world

${worldTable.join('\n')}

## Flags

${flags.length ? flags.map(f => '- ' + f).join('\n') : '- None.'}

## Teaching order proposal for levels 1–10 (waiting for your approval — not applied)

| Level | One mechanic | Why |
|---|---|---|
| 1 | Walk and reach the beacon | Flat runway. Learn the pad, the camera drag and the goal. |
| 2 | First small step up | One 1-block step. Learn that jump has height. |
| 3 | First single gap | One short gap between two flat blocks. Learn jump distance. |
| 4 | Gap plus step down | Landing from a small drop. Learn that falling is safe. |
| 5 | Checkpoint | Longer lane, checkpoint in the middle. Learn what the teal ring does. |
| 6 | Two gaps in a row | Rhythm: jump, land, jump. |
| 7 | Step up then gap | Combine height and distance. |
| 8 | Narrow landing | No gap change, but a shorter landing pad. Learn to stop. |
| 9 | Gap with height change | Up-jump across a gap. |
| 10 | Mixed run | Everything from 1–9 in one lane, with the beacon in sight from the start. |

## Current levels 1–10 in data

${rows.slice(0, 10).map(r => `- Level ${r.n}: span ${r.span}, blocks ${r.nb}, tallest gap ${r.maxGap}, climb ${r.climb}, score ${r.score}`).join('\n')}
`;
fs.mkdirSync(join(root, 'design'), { recursive: true });
fs.writeFileSync(join(root, 'design/difficulty-report.md'), md);
console.log(md);
