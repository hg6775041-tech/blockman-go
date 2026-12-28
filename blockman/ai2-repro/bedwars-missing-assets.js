// Repro script for BedWars missing audio and shop item icon 404s
// File: blockman/ai2-repro/bedwars-missing-assets.js
const fs = require('fs');
const content = fs.readFileSync('blockman/bedwars.html', 'utf8');

const regex = /["\x27](sounds\/[^"\x27]+\.mp3|gui\/[^"\x27]+\.png|textures\/[^"\x27]+\.png)["\x27]/g;
let m;
let missing = 0;
while ((m = regex.exec(content)) !== null) {
  const rel = m[1];
  const full = 'blockman/' + rel;
  if (!fs.existsSync(full)) {
    console.log(`[REPRO FAIL] BedWars asset 404: ${full}`);
    missing++;
  }
}
console.log(`BedWars missing asset count: ${missing}`);
