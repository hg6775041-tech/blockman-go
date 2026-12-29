const fs = require('fs');
const path = require('path');
function checkHtml(file) {
  const content = fs.readFileSync(file, 'utf8');
  const dir = path.dirname(file);
  const matches = content.matchAll(/(?:href|src)=['\"]([^'\"]+)['\"]/g);
  for (const m of matches) {
    const target = m[1];
    if (target.startsWith('http://') || target.startsWith('https://') || target.startsWith('data:') || target.startsWith('#') || target.startsWith('javascript:')) continue;
    const cleanTarget = target.split('?')[0].split('#')[0];
    const resolved = path.join(dir, cleanTarget);
    if (!fs.existsSync(resolved)) {
      console.log('Broken ref in', file, '->', target, '(resolved:', resolved, ')');
    }
  }
}
['blockman/index.html', 'blockman/games.html', 'blockman/bedwars.html', 'blockman/parkour.html', 'blockman/tnt-tag.html'].forEach(checkHtml);
console.log('Link check complete.');
