const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, 'www', 'index.html'), 'utf8');
const iconDir = path.join(__dirname, 'figcraft_assets', 'icons');
if (!fs.existsSync(iconDir)) fs.mkdirSync(iconDir, { recursive: true });

const symbolRegex = /<symbol id="([^"]+)" viewBox="([^"]+)">([\s\S]*?)<\/symbol>/g;
let match;
const icons = [];
while ((match = symbolRegex.exec(html)) !== null) {
  const id = match[1];
  const viewBox = match[2];
  const content = match[3];
  
  // Custom handling for icons with fill
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="24" height="24" fill="none" stroke="#14180E" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
  fs.writeFileSync(path.join(iconDir, id + '.svg'), svg, 'utf8');
  icons.push(id);
}
console.log(`Extracted ${icons.length} icons:`, icons.join(', '));
