
// Repro script for BedWars shop scroll / touch target issues
const fs = require('fs');
const html = fs.readFileSync('blockman/bedwars.html', 'utf8');
console.log('BedWars HTML loaded, length:', html.length);
if (!html.includes('shopContainer') && !html.includes('shop')) {
  console.log('FAIL: shop container missing');
} else {
  console.log('PASS: shop elements present in source');
}
