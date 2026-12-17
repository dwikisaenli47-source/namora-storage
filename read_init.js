const fs = require('fs');
const html = fs.readFileSync('C:\\Users\\dwiki\\Desktop\\Namora-app\\www\\index.html', 'utf8');

const idx = html.indexOf('async function initCaps');
if (idx !== -1) {
  console.log(html.slice(idx, idx + 2000));
}
