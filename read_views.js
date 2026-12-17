const fs = require('fs');
const html = fs.readFileSync('C:\\Users\\dwiki\\Desktop\\Namora-app\\www\\index.html', 'utf8');

function printFunc(name) {
  const idx = html.indexOf(`function ${name}(`);
  if (idx !== -1) {
    console.log(`=== ${name} ===`);
    console.log(html.slice(idx, idx + 1200));
  }
}

printFunc('viewHome');
printFunc('viewItems');
printFunc('viewReport');
printFunc('openActions');
