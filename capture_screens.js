const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const outDir = path.join(__dirname, 'ui_frames');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const pad = n => String(n).padStart(2, '0');
const dayKey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());

const today = new Date();
const todayKey = dayKey(today);
const yest = new Date(today); yest.setDate(yest.getDate() - 1); const yestKey = dayKey(yest);
const d2 = new Date(today); d2.setDate(d2.getDate() - 2); const d2Key = dayKey(d2);
const d3 = new Date(today); d3.setDate(d3.getDate() - 3); const d3Key = dayKey(d3);
const d4 = new Date(today); d4.setDate(d4.getDate() - 4); const d4Key = dayKey(d4);

const items = [
  { id: 'it_1', code: 'NL-0001', name: 'Sprei Katun Queen', colorHex: '#FFFFFF', colorName: 'Putih', design: 'Polos', length: 200, width: 160, weight: 450, unit: 'pcs', qty: 25, archived: false },
  { id: 'it_2', code: 'NL-0002', name: 'Sarung Bantal Floral', colorHex: '#D9A5A8', colorName: 'Pink dusty', design: 'Floral', length: 70, width: 50, weight: 120, unit: 'pcs', qty: 0, archived: false },
  { id: 'it_3', code: 'NL-0003', name: 'Selimut Tebal Navy', colorHex: '#1F3A5F', colorName: 'Navy', design: 'Polos', length: 220, width: 180, weight: 900, unit: 'pcs', qty: 3, archived: false },
  { id: 'it_4', code: 'NL-0004', name: 'Duvet Cover King', colorHex: '#EFE6D2', colorName: 'Krem', design: 'Polos', length: 240, width: 220, weight: 750, unit: 'pcs', qty: 15, archived: false },
  { id: 'it_5', code: 'NL-0005', name: 'Bed Runner Terracotta', colorHex: '#B5654A', colorName: 'Terakota', design: 'Tenun', length: 210, width: 45, weight: 320, unit: 'pcs', qty: 12, archived: false },
  { id: 'it_6', code: 'NL-0006', name: 'Sarung Guling Sage', colorHex: '#9CAF88', colorName: 'Hijau sage', design: 'Polos', length: 100, width: 35, weight: 180, unit: 'pcs', qty: 20, archived: false },
  { id: 'it_7', code: 'NL-0007', name: 'Kain Linen Premium', colorHex: '#B9B7B0', colorName: 'Abu-abu', design: 'Serat Kasar', length: 5000, width: 150, weight: 3500, unit: 'roll', qty: 8, archived: false },
  { id: 'it_arc', code: 'NL-0008', name: 'Sarung Bantal Satin Gold', colorHex: '#D4AF37', colorName: 'Gold', design: 'Satin', length: 70, width: 50, weight: 110, unit: 'pcs', qty: 0, archived: true, archivedAt: today.getTime() - 86400000, archivedReason: 'habis' }
];

const moves = [
  { id: 'mv_1', type: 'in', itemId: 'it_1', itemName: 'Sprei Katun Queen', colorName: 'Putih', design: 'Polos', unit: 'pcs', qty: 20, after: 25, note: 'Supplier Tekstil Utama', ts: today.getTime() - 3600000, day: todayKey },
  { id: 'mv_2', type: 'in', itemId: 'it_4', itemName: 'Duvet Cover King', colorName: 'Krem', design: 'Polos', unit: 'pcs', qty: 15, after: 15, note: 'Supplier A', ts: today.getTime() - 2800000, day: todayKey },
  { id: 'mv_3', type: 'out', itemId: 'it_1', itemName: 'Sprei Katun Queen', colorName: 'Putih', design: 'Polos', unit: 'pcs', qty: 10, after: 15, note: 'Toko Linen BSD', ts: today.getTime() - 1800000, day: todayKey },
  { id: 'mv_4', type: 'out', itemId: 'it_3', itemName: 'Selimut Tebal Navy', colorName: 'Navy', design: 'Polos', unit: 'pcs', qty: 8, after: 3, note: 'Hotel Permata', ts: today.getTime() - 900000, day: todayKey },
  { id: 'mv_5', type: 'in', itemId: 'it_6', itemName: 'Sarung Guling Sage', unit: 'pcs', qty: 25, ts: yest.getTime(), day: yestKey },
  { id: 'mv_6', type: 'out', itemId: 'it_6', itemName: 'Sarung Guling Sage', unit: 'pcs', qty: 12, ts: yest.getTime(), day: yestKey },
  { id: 'mv_7', type: 'in', itemId: 'it_5', itemName: 'Bed Runner Terracotta', unit: 'pcs', qty: 30, ts: d2.getTime(), day: d2Key },
  { id: 'mv_8', type: 'out', itemId: 'it_5', itemName: 'Bed Runner Terracotta', unit: 'pcs', qty: 18, ts: d2.getTime(), day: d2Key },
  { id: 'mv_9', type: 'in', itemId: 'it_7', itemName: 'Kain Linen Premium', unit: 'pcs', qty: 15, ts: d3.getTime(), day: d3Key },
  { id: 'mv_10', type: 'out', itemId: 'it_7', itemName: 'Kain Linen Premium', unit: 'pcs', qty: 10, ts: d3.getTime(), day: d3Key },
  { id: 'mv_11', type: 'in', itemId: 'it_1', itemName: 'Sprei Katun Queen', unit: 'pcs', qty: 20, ts: d4.getTime(), day: d4Key },
  { id: 'mv_12', type: 'out', itemId: 'it_1', itemName: 'Sprei Katun Queen', unit: 'pcs', qty: 8, ts: d4.getTime(), day: d4Key }
];

async function capture() {
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--allow-file-access-from-files']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 440, height: 950, deviceScaleFactor: 2 });

  await page.evaluateOnNewDocument((items, moves) => {
    localStorage.setItem('ns_items', JSON.stringify(items));
    localStorage.setItem('ns_moves', JSON.stringify(moves));
  }, items, moves);

  const htmlPath = path.resolve('C:\\Users\\dwiki\\Desktop\\Namora-app\\www\\index.html');
  await page.goto('file:///' + htmlPath.replace(/\\/g, '/'), { waitUntil: 'networkidle0' });

  // 1. Capture Beranda (Home)
  await page.screenshot({ path: path.join(outDir, 'screen_home.png') });
  console.log('Captured screen_home.png');

  // Click notification button for reminder banner or toggle notif
  await page.evaluate(() => {
    const btn = document.querySelector('button[data-act="notif"]');
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(outDir, 'screen_reminder.png') });
  console.log('Captured screen_reminder.png');

  // 3. Capture Barang (Items list)
  await page.evaluate(() => {
    const btn = document.querySelector('button[data-tab="items"]');
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(outDir, 'screen_items.png') });
  console.log('Captured screen_items.png');

  // 4. Capture Catat Barang (Bottom sheet)
  await page.evaluate(() => {
    const btn = document.querySelector('button[data-act="actions"]');
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(outDir, 'screen_actions.png') });
  console.log('Captured screen_actions.png');

  // Close sheet by clicking scrim
  await page.evaluate(() => {
    const scrim = document.querySelector('.scrim');
    if (scrim) scrim.click();
  });
  await new Promise(r => setTimeout(r, 300));

  // 5. Capture Laporan Harian (Report with Bar Chart)
  await page.evaluate(() => {
    const btn = document.querySelector('button[data-tab="report"]');
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(outDir, 'screen_report.png') });
  console.log('Captured screen_report.png');

  // 6. Capture Menu with Excel Download
  await page.evaluate(() => {
    const btn = document.querySelector('button[data-tab="menu"]');
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(outDir, 'screen_menu.png') });
  console.log('Captured screen_menu.png');

  // 7. Click Arsip in Menu
  await page.evaluate(() => {
    const btn = document.querySelector('button[data-s="archive"]');
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(outDir, 'screen_archive.png') });
  console.log('Captured screen_archive.png');

  await browser.close();
  console.log('All screen captures saved successfully!');
}

capture().catch(console.error);
