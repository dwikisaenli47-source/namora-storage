const puppeteer = require('puppeteer-core');
const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

async function bench() {
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  
  await page.setContent('<div style="width:1080px;height:1920px;background:#EDEFE8;display:grid;place-items:center;font-size:80px;font-family:sans-serif;">Bench Frame</div>');
  
  const start = Date.now();
  for (let i = 0; i < 10; i++) {
    await page.screenshot({ path: `bench_${i}.png` });
  }
  const elapsed = (Date.now() - start) / 1000;
  console.log(`Rendered 10 frames in ${elapsed.toFixed(2)}s (${(10 / elapsed).toFixed(1)} fps)`);
  
  await browser.close();
}

bench().catch(console.error);
