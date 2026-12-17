const fs = require('fs');
const html = fs.readFileSync('C:\\Users\\dwiki\\Desktop\\Namora-app\\www\\index.html', 'utf8');

const m = html.match(/const\s+status\s*=[\s\S]*?;/);
if (m) console.log('status def:', m[0]);
const m2 = html.match(/const\s+specText\s*=[\s\S]*?;/);
if (m2) console.log('specText def:', m2[0]);
