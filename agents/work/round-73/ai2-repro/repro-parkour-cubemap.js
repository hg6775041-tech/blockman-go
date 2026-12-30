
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
