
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
