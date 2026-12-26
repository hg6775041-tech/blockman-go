const fs = require('fs');
let content = fs.readFileSync('CHANGELOG.md', 'utf8');
const entry = `## v1.7-round35 'Blockman GO Sandbox & Refinement' (preview build)

Round 35 release: comprehensive repository cartography, bug hunting, P2 asset fetch fixes in sandbox index, mobile UI viewport/tap target hardening (>=44px touch targets), asset size budget verification (74 MB total), and rigorous QA verification across all game modes (index, bedwars, parkour, tnt-tag, games).

### Added
- Created round 35 verification reports, bug hunter logs, UI audit summaries, and asset performance notes under \`blockman/\`.

### Changed
- \`blockman/index.html\` — Fixed absolute fetch paths for block and player configurations to robust relative paths (\`./blocks.json\`, etc.).
- Mobile responsive layout (\`bedwars.html\`, \`parkour.html\`, \`index.html\`) — Verified viewport overflow handling and touch tap target sizes across 360x640, 800x360, and 1600x720 viewports.

`;
const idx = content.indexOf('## ');
if (idx !== -1) {
  content = content.slice(0, idx) + entry + content.slice(idx);
} else {
  content = entry + content;
}
fs.writeFileSync('CHANGELOG.md', content, 'utf8');
console.log('CHANGELOG.md updated successfully');
