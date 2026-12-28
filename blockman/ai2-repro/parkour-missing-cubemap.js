// Repro script for Parkour missing cubemap skybox assets
// File: blockman/ai2-repro/parkour-missing-cubemap.js
const fs = require('fs');
const path = 'blockman/parkour.html';
const content = fs.readFileSync(path, 'utf8');

const cubemaps = ['cubemap_0.png', 'cubemap_1.png', 'cubemap_2.png', 'cubemap_3.png', 'cubemap_4.png', 'cubemap_5.png'];
let missingCount = 0;
for (const cm of cubemaps) {
  const fullPath = `blockman/sky/${cm}`;
  if (!fs.existsSync(fullPath)) {
    console.log(`[REPRO FAIL] Cubemap texture missing: ${fullPath}`);
    missingCount++;
  } else {
    console.log(`[OK] Cubemap texture exists: ${fullPath}`);
  }
}

if (missingCount > 0) {
  console.log(`RESULT: Parkour has ${missingCount} missing skybox textures causing 404 console errors.`);
} else {
  console.log(`RESULT: All cubemap textures present.`);
}
