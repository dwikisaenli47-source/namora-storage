const fs = require('fs');
const proj = JSON.parse(fs.readFileSync('demo_dump.fcproj', 'utf8'));
console.log('Root keys:', Object.keys(proj));
console.log('Project keys:', Object.keys(proj.project));
console.log('Project items count:', Object.keys(proj.project.items).length);
for (const [id, item] of Object.entries(proj.project.items)) {
  const itemType = Object.keys(item)[0] || item.type;
  console.log(`Item ${id}:`, JSON.stringify(item).slice(0, 150));
}
