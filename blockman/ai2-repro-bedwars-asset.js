// Repro script for BedWars template literal bug / missing asset reference in blockman/bedwars.html
const fs = require('fs');
const html = fs.readFileSync('blockman/bedwars.html', 'utf8');

console.log('Checking bedwars.html for template literal malformation or broken hotbar asset path...');
if (html.includes('hotbar/icons-atlas+(use2?@2x:')) {
  console.log('BUG FOUND: Unresolved template expression or broken string concatenation in bedwars.html');
  process.exit(1);
} else {
  console.log('No such string found.');
  process.exit(0);
}
