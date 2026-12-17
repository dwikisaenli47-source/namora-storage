const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

async function testSceneRender() {
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=DM+Mono:wght@500&display=swap" rel="stylesheet">
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          width: 1080px; height: 1920px;
          background: #EDEFE8;
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #14180E;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        .glow {
          position: absolute; width: 800px; height: 800px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(143, 208, 47, 0.28) 0%, rgba(205, 232, 164, 0.08) 50%, transparent 70%);
          top: 300px; left: 140px;
        }
        .badge {
          background: #CDE8A4; color: #16210A;
          padding: 12px 28px; border-radius: 999px;
          font-size: 24px; font-weight: 700;
          margin-bottom: 24px;
          box-shadow: 0 4px 12px rgba(143, 208, 47, 0.2);
        }
        h1 {
          font-size: 64px; font-weight: 800; text-align: center;
          line-height: 1.15; letter-spacing: -0.02em;
          margin-bottom: 16px;
        }
        h1 span { color: #5FA515; }
        p {
          font-size: 28px; font-weight: 600; color: #6C7360; text-align: center;
          margin-bottom: 48px;
        }
        .phone {
          width: 760px; height: 1200px;
          background: #14180E;
          border-radius: 54px;
          padding: 14px;
          box-shadow: 0 30px 80px rgba(20, 24, 14, 0.25);
          position: relative;
        }
        .screen {
          width: 100%; height: 100%;
          border-radius: 42px;
          background: #EDEFE8;
          overflow: hidden;
          position: relative;
        }
        .screen img {
          width: 100%; height: auto; display: block;
        }
      </style>
    </head>
    <body>
      <div class="glow"></div>
      <div class="badge">Sistem Pengelolaan Stok Modern</div>
      <h1>Kenalkan<br><span>NamoraStorage</span></h1>
      <p>Kelola stok barang dalam satu tempat.</p>
      <div class="phone">
        <div class="screen">
          <img src="file:///C:/Users/dwiki/Desktop/Namora-app/ui_frames/screen_home.png" />
        </div>
      </div>
    </body>
    </html>
  `;

  await page.setContent(html, { waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'test_composite.png' });
  console.log('Saved test_composite.png, size:', fs.statSync('test_composite.png').size);
  await browser.close();
}

testSceneRender().catch(console.error);
