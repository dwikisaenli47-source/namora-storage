const fs = require('fs');
let raw = fs.readFileSync('filmcraft_commands.json', 'utf8');
if (raw.charCodeAt(0) === 0xFEFF) raw = raw.slice(1);
const cmds = JSON.parse(raw);
const gCmds = cmds.filter(c => c.id.startsWith('graphics.') || c.id.startsWith('timeline.') || c.id.startsWith('effects.'));
fs.writeFileSync('g_commands.txt', gCmds.map(c => `${c.id} | ${c.label} | ${c.params}`).join('\n'), 'utf8');
console.log(`Saved ${gCmds.length} commands to g_commands.txt`);
