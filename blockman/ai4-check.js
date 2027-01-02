const fs = require('fs');
for (const file of ['blockman/index.html', 'blockman/parkour.html', 'blockman/bedwars.html', 'blockman/tnt-tag.html']) {
  const content = fs.readFileSync(file, 'utf8');
  // simple check
  console.log(file, 'ok length', content.length);
}
