const fs = require('fs');
const html = fs.readFileSync('C:\\Users\\dwiki\\Desktop\\Namora-app\\www\\index.html', 'utf8');

const idx = html.indexOf('function itemRow(');
if (idx !== -1) {
  console.log(html.slice(idx, idx + 1000));
}

const idx2 = html.indexOf('function status(');
if (idx2 !== -1) {
  console.log(html.slice(idx2, idx2 + 500));
}
