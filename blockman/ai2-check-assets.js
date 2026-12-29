const fs = require('fs');
const path = require('path');
const htmlFiles = ['blockman/index.html', 'blockman/bedwars.html', 'blockman/parkour.html', 'blockman/tnt-tag.html'];
htmlFiles.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    const regex = /(?:src|href)=["']([^"']+)["']/g;
    let match;
    while ((match = regex.exec(content)) !== null) {
        let ref = match[1];
        if (ref.startsWith('http://') || ref.startsWith('https://') || ref.startsWith('data:') || ref.startsWith('#')) continue;
        ref = ref.split('?')[0].split('#')[0];
        const target = path.join('blockman', ref);
        if (!fs.existsSync(target)) {
            console.log('Missing file referenced in ' + file + ': ' + ref);
        }
    }
});
console.log('Asset verification complete.');
