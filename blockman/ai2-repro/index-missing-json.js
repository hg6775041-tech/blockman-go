// Repro script for Index.html missing /players.json and /blocks.json fetches
// File: blockman/ai2-repro/index-missing-json.js
const fs = require('fs');
const content = fs.readFileSync('blockman/index.html', 'utf8');

const matches = content.match(/fetch\s*\(\s*["\x27]([^"\x27]+)["\x27]\s*\)/g);
if (matches) {
  for (const match of matches) {
    const urlMatch = match.match(/["\x27]([^"\x27]+)["\x27]/);
    if (urlMatch) {
      const url = urlMatch[1];
      const checkPath = url.startsWith("/") ? "blockman" + url : "blockman/" + url;
      if (!fs.existsSync(checkPath)) {
        console.log(`[REPRO FAIL] index.html fetches missing file: ${url} (checked ${checkPath})`);
      } else {
        console.log(`[OK] fetch target exists: ${checkPath}`);
      }
    }
  }
}
