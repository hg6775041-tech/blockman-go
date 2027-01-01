const fs = require('fs');
const path = require('path');

const file = 'blockman/blockman-go-map-template/modelRes.json';
const content = fs.readFileSync(file, 'utf8');
if (content.includes('http://')) {
    console.log('Found insecure http in ' + file);
}
