const fs = require('fs');
const html = fs.readFileSync('C:\\Users\\dwiki\\Desktop\\Namora-app\\www\\index.html', 'utf8');

// Find major sections or functions
const matches = [...html.matchAll(/function\s+([a-zA-Z0-9_]+)\s*\(/g)].map(m => m[1]);
console.log('Functions:', matches.slice(0, 40));

// Find state definition
const stateMatch = html.match(/const\s+S\s*=\s*\{[\s\S]*?\};/);
if (stateMatch) console.log('State sample:', stateMatch[0].slice(0, 500));
