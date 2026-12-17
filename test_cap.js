const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

async function testCapture() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--allow-file-access-from-files']
  });
  
  const page = await browser.newPage();
  await page.setViewport({ width: 440, height: 950, deviceScaleFactor: 2 });
  
  const htmlPath = path.resolve('C:\\Users\\dwiki\\Desktop\\Namora-app\\www\\index.html');
  await page.goto('file:///' + htmlPath.replace(/\\/g, '/'), { waitUntil: 'networkidle0' });
  
  await page.screenshot({ path: 'test_cap.png' });
  console.log('Captured test_cap.png, size:', fs.statSync('test_cap.png').size);
  await browser.close();
}

testCapture().catch(console.error);
