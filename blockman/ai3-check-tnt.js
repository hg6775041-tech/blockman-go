const fs = require('fs');
const content = fs.readFileSync('blockman/tnt-tag.html', 'utf8');
const scriptMatch = content.match(/<script>([\s\S]*?)<\/script>/);
if (scriptMatch) {
  fs.writeFileSync('blockman/temp_script.js', scriptMatch[1]);
  const { execSync } = require('child_process');
  try {
    execSync('node --check blockman/temp_script.js');
    console.log('Syntax OK');
  } catch (e) {
    console.error('Syntax Error');
  }
  fs.unlinkSync('blockman/temp_script.js');
} else {
  console.error('No script found');
}
