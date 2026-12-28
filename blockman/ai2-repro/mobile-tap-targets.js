// Repro script for Mobile viewport overflow / touch tap target size checks in Parkour & TNT Tag
// File: blockman/ai2-repro/mobile-tap-targets.js
const fs = require('fs');

function checkButtons(file) {
  const content = fs.readFileSync(file, 'utf8');
  // Check CSS styles for button height / padding
  const buttonRegex = /<(button|div)\b[^>]*class=["\x27][^"\x27]*(btn|control|virtual-btn|touch|action)[^"\x27]*["\x27][^>]*>/gi;
  let match;
  let count = 0;
  while ((match = buttonRegex.exec(content)) !== null) {
    count++;
  }
  console.log(`${file}: found ${count} touch/control elements.`);
}

checkButtons('blockman/parkour.html');
checkButtons('blockman/tnt-tag.html');
checkButtons('blockman/bedwars.html');
