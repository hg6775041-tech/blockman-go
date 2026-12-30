const fs = require('fs');
const path = require('path');

const reproDir = 'agents/work/round-73/ai2-repro';
if (!fs.existsSync(reproDir)) {
  fs.mkdirSync(reproDir, { recursive: true });
}

// Repro 1: Parkour cubemap asset missing
fs.writeFileSync(path.join(reproDir, 'repro-parkour-cubemap.js'), `
const fs = require('fs');
const content = fs.readFileSync('blockman/parkour.html', 'utf8');
const cubemaps = ['cubemap_0.png', 'cubemap_1.png', 'cubemap_2.png', 'cubemap_3.png', 'cubemap_4.png', 'cubemap_5.png'];
let missing = 0;
for (const cm of cubemaps) {
  const localPath = 'blockman/' + cm;
  if (!fs.existsSync(localPath)) {
    console.log('[FAIL] Missing cubemap asset in root blockman:', cm);
    missing++;
  }
}
if (missing > 0) {
  console.error('Repro confirmed: Parkour cubemap textures missing from blockman/ root.');
  process.exit(1);
} else {
  console.log('All cubemaps present.');
}
`);

// Repro 2: Index players.json / blocks.json fetch failure
fs.writeFileSync(path.join(reproDir, 'repro-index-json.js'), `
const fs = require('fs');
const content = fs.readFileSync('blockman/index.html', 'utf8');
const missingFiles = [];
if (content.includes('players.json') && !fs.existsSync('blockman/players.json')) {
  missingFiles.push('players.json');
}
if (content.includes('blocks.json') && !fs.existsSync('blockman/blocks.json')) {
  missingFiles.push('blocks.json');
}
if (missingFiles.length > 0) {
  console.log('[FAIL] index.html references non-existent JSON files:', missingFiles);
  process.exit(1);
} else {
  console.log('JSON files present.');
}
`);

// Repro 3: Mobile viewport / tap target check in bedwars/parkour/tnt-tag
fs.writeFileSync(path.join(reproDir, 'repro-mobile-tap.js'), `
const fs = require('fs');
const files = ['blockman/bedwars.html', 'blockman/parkour.html', 'blockman/tnt-tag.html'];
let warnings = 0;
for (const f of files) {
  const code = fs.readFileSync(f, 'utf8');
  if (!code.includes('viewport') || !code.includes('width=device-width')) {
    console.log('[WARN] File missing proper mobile viewport meta tag:', f);
    warnings++;
  }
}
console.log('Mobile viewport scan complete. Warnings:', warnings);
`);

console.log('Successfully generated AI-2 repro scripts under agents/work/round-73/ai2-repro/');
