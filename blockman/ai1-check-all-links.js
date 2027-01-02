const fs = require('fs');
const path = require('path');

const htmlFiles = ['blockman/index.html', 'blockman/bedwars.html', 'blockman/parkour.html', 'blockman/tnt-tag.html', 'blockman/games.html'];

for (const f of htmlFiles) {
  const content = fs.readFileSync(f, 'utf8');
  const matches = [...content.matchAll(/(?:src|href)=[\"']([^\"'#?]+)[\"']|url\([\"']?([^\"')#?]+)[\"']?\)/g)];
  const missing = [];
  for (const m of matches) {
    const ref = m[1] || m[2];
    if (!ref || ref.startsWith('http://') || ref.startsWith('https://') || ref.startsWith('data:') || ref.startsWith('blob:') || ref.startsWith('mailto:')) continue;
    const resolved = path.join(path.dirname(f), ref);
    if (!fs.existsSync(resolved)) {
      missing.push({ ref, resolved });
    }
  }
  console.log(f, 'Missing static refs count:', missing.length);
  if (missing.length > 0) {
    console.log(missing.slice(0, 10));
  }
}
