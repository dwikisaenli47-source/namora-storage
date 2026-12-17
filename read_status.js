const fs = require('fs');
const html = fs.readFileSync('C:\\Users\\dwiki\\Desktop\\Namora-app\\www\\index.html', 'utf8');

const m = html.match(/function\s+status\s*\([\s\S]*?\{[\s\S]*?\}/);
if (m) console.log('status func:', m[0]);
const m2 = html.match(/function\s+specText\s*\([\s\S]*?\{[\s\S]*?\}/);
if (m2) console.log('specText func:', m2[0]);
