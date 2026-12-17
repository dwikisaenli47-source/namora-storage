const fs = require('fs');
const p = JSON.parse(fs.readFileSync('test.fcproj', 'utf8'));
const seq = Object.values(p.project.items).find(i => i.kind && i.kind.Sequence);
for (const t of seq.kind.Sequence.video_tracks) {
  console.log(`Track ${t.name}:`, t.items.map(c => ({ id: c.id, name: c.name, effects: c.effects ? c.effects.map(e => e.effect) : [] })));
}
