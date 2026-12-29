const fs = require('fs');
const path = require('path');
function checkHtml(file) {
  if (!fs.existsSync(file)) return;
  const content = fs.readFileSync(file, 'utf8');
  const dir = path.dirname(file);
  const matches = content.matchAll(/(?:href|src)=['\"]([^'\"]+)['\"]/g);
  for (const m of matches) {
    const target = m[1];
    if (target.startsWith('http://') || target.startsWith('https://') || target.startsWith('data:') || target.startsWith('#') || target.startsWith('javascript:') || target.startsWith('mailto:')) continue;
    const cleanTarget = target.split('?')[0].split('#')[0];
    if (!cleanTarget) continue;
    const resolved = path.join(dir, cleanTarget);
    if (!fs.existsSync(resolved)) {
      console.log('Broken ref in', file, '->', target, '(resolved:', resolved, ')');
    }
  }
}
['BlockWorldGO.html', 'BlockWorldGO-Android13.html', 'blockman/index.html', 'blockman/games.html', 'blockman/bedwars.html', 'blockman/parkour.html', 'blockman/tnt-tag.html'].forEach(checkHtml);
console.log('All pages checked.');
