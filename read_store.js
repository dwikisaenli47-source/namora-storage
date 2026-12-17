const fs = require('fs');
const html = fs.readFileSync('C:\\Users\\dwiki\\Desktop\\Namora-app\\www\\index.html', 'utf8');

// Look for initial data, sample data, seed data, Store, or DB initialization
const seedMatches = [...html.matchAll(/(const|let|var)\s+(SEED|SAMPLE|ITEMS|INITIAL|Store|DB)[\s\S]{0,100}/gi)].map(m => m[0]);
console.log('Seed/Store matches:', seedMatches);

const storeDef = html.match(/const\s+Store\s*=\s*\{[\s\S]*?\n\};/);
if (storeDef) console.log('Store def:', storeDef[0].slice(0, 500));
