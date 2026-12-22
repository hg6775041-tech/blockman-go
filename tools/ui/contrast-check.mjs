#!/usr/bin/env node
/* Contrast check for every text/background token pair. Needs 4.5:1 or more.
 * Run: node tools/ui/contrast-check.mjs
 */
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const T = require(join(here, '../../blockman/parkour/tokens.js'));

function hexToRgb(h) {
  const s = h.replace('#', '');
  const v = s.length === 3 ? s.split('').map(c => c + c).join('') : s;
  return [0, 2, 4].map(i => parseInt(v.slice(i, i + 2), 16) / 255);
}
function lum(hex) {
  const [r, g, b] = hexToRgb(hex).map(c => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a, b) {
  const la = lum(a), lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
const get = path => path.split('.').reduce((o, k) => o[k], T);

console.log(`Colour contrast check — ${T.identity} (${T.colors ? Object.keys(T.colors).length : 0} palette colours)`);
console.log('Palette: ' + Object.entries(T.colors).map(([k, v]) => `${k} ${v}`).join(', '));
console.log('');
console.log('pair'.padEnd(46) + 'foreground  background  ratio   need   result');
let fail = 0;
for (const [fgPath, bgPath, label] of T.textPairs) {
  const fg = get(fgPath), bg = get(bgPath);
  const r = ratio(fg, bg);
  const ok = r >= 4.5;
  if (!ok) fail++;
  console.log(label.padEnd(46) + fg.padEnd(12) + bg.padEnd(12) + r.toFixed(2).padStart(5) + '   4.50   ' + (ok ? 'PASS' : 'FAIL'));
}
console.log('');
console.log(`${T.textPairs.length - fail} of ${T.textPairs.length} pairs pass 4.5:1`);
process.exit(fail ? 1 : 0);
