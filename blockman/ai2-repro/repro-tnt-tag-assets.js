const fs = require('fs');
const path = 'blockman/tnt-tag.html';
const content = fs.readFileSync(path, 'utf8');
const matches = content.match(/src="textures\/dpad_[a-z]+\.png"/g);
console.log('Found matches:', matches);
