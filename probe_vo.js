const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const voDir = path.join(__dirname, 'audio_assets');
const files = fs.readdirSync(voDir).filter(f => f.endsWith('.mp3'));

for (const f of files) {
  const full = path.join(voDir, f);
  const json = execSync(`"C:\\Program Files\\FilmCraft\\filmcraft-cli.exe" probe "${full}"`, { encoding: 'utf8' });
  const data = JSON.parse(json);
  const secs = data.duration / 254016000000;
  console.log(`${f}: ${secs.toFixed(2)}s (${data.duration} ticks)`);
}
