const fs = require('fs');
const html = fs.readFileSync('blockman/tnt-tag.html', 'utf8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
if (scriptMatch) {
  fs.writeFileSync('blockman/temp_check.js', scriptMatch[1]);
  console.log('Extracted script to temp_check.js');
} else {
  console.log('No script found');
}
