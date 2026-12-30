
const fs = require('fs');
const files = ['blockman/bedwars.html', 'blockman/parkour.html', 'blockman/tnt-tag.html'];
let warnings = 0;
for (const f of files) {
  const code = fs.readFileSync(f, 'utf8');
  if (!code.includes('viewport') || !code.includes('width=device-width')) {
    console.log('[WARN] File missing proper mobile viewport meta tag:', f);
    warnings++;
  }
}
console.log('Mobile viewport scan complete. Warnings:', warnings);
