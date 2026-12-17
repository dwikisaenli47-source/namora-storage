const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const outDir = path.join(__dirname, 'figcraft_assets', 'screens');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const pad = n => String(n).padStart(2, '0');
const dayKey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());

const today = new Date();
const todayKey = dayKey(today);
const yest = new Date(today); yest.setDate(yest.getDate() - 1); const yestKey = dayKey(yest);
const d2 = new Date(today); d2.setDate(d2.getDate() - 2); const d2Key = dayKey(d2);
const d3 = new Date(today); d3.setDate(d3.getDate() - 3); const d3Key = dayKey(d3);
const d4 = new Date(today); d4.setDate(d4.getDate() - 4); const d4Key = dayKey(d4);

// Sample SVG placeholder for mock photos
const makeSamplePhoto = (color, text) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
    <rect width="600" height="400" fill="${color}"/>
    <circle cx="300" cy="170" r="60" fill="rgba(255,255,255,0.2)"/>
    <text x="300" y="270" font-family="sans-serif" font-size="28" font-weight="bold" fill="#ffffff" text-anchor="middle">${text}</text>
  </svg>`;
  return 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
};

const items = [
  { id: 'it_1', code: 'NL-0001', name: 'Sprei Katun Queen', colorHex: '#FFFFFF', colorName: 'Putih', design: 'Polos', length: 200, width: 160, weight: 450, unit: 'pcs', qty: 25, photo: makeSamplePhoto('#5FA515', 'Sprei Katun Queen'), archived: false },
  { id: 'it_2', code: 'NL-0002', name: 'Sarung Bantal Floral', colorHex: '#D9A5A8', colorName: 'Pink dusty', design: 'Floral', length: 70, width: 50, weight: 120, unit: 'pcs', qty: 0, photo: makeSamplePhoto('#D9A5A8', 'Sarung Bantal Floral'), archived: false },
  { id: 'it_3', code: 'NL-0003', name: 'Selimut Tebal Navy', colorHex: '#1F3A5F', colorName: 'Navy', design: 'Polos', length: 220, width: 180, weight: 900, unit: 'pcs', qty: 3, photo: makeSamplePhoto('#1F3A5F', 'Selimut Tebal Navy'), archived: false },
  { id: 'it_4', code: 'NL-0004', name: 'Duvet Cover King', colorHex: '#EFE6D2', colorName: 'Krem', design: 'Polos', length: 240, width: 220, weight: 750, unit: 'pcs', qty: 15, photo: makeSamplePhoto('#8FD02F', 'Duvet Cover King'), archived: false },
  { id: 'it_5', code: 'NL-0005', name: 'Bed Runner Terracotta', colorHex: '#B5654A', colorName: 'Terakota', design: 'Tenun', length: 210, width: 45, weight: 320, unit: 'pcs', qty: 12, photo: makeSamplePhoto('#B5654A', 'Bed Runner Terracotta'), archived: false },
  { id: 'it_6', code: 'NL-0006', name: 'Sarung Guling Sage', colorHex: '#9CAF88', colorName: 'Hijau sage', design: 'Polos', length: 100, width: 35, weight: 180, unit: 'pcs', qty: 20, photo: makeSamplePhoto('#9CAF88', 'Sarung Guling Sage'), archived: false },
  { id: 'it_7', code: 'NL-0007', name: 'Kain Linen Premium', colorHex: '#B9B7B0', colorName: 'Abu-abu', design: 'Serat Kasar', length: 5000, width: 150, weight: 3500, unit: 'roll', qty: 8, photo: makeSamplePhoto('#47800A', 'Kain Linen Premium'), archived: false },
  { id: 'it_arc1', code: 'NL-0008', name: 'Sarung Bantal Satin Gold', colorHex: '#D4AF37', colorName: 'Gold', design: 'Satin', length: 70, width: 50, weight: 110, unit: 'pcs', qty: 0, photo: makeSamplePhoto('#D4AF37', 'Satin Gold'), archived: true, archivedAt: today.getTime() - 86400000, archivedReason: 'habis' },
  { id: 'it_arc2', code: 'NL-0009', name: 'Taplak Meja Vintage', colorHex: '#8B5A2B', colorName: 'Coklat Tua', design: 'Renda', length: 180, width: 120, weight: 290, unit: 'pcs', qty: 0, photo: makeSamplePhoto('#8B5A2B', 'Taplak Vintage'), archived: true, archivedAt: today.getTime() - 172800000, archivedReason: 'dihapus' }
];

const moves = [
  { id: 'mv_1', type: 'in', itemId: 'it_1', itemName: 'Sprei Katun Queen', colorName: 'Putih', design: 'Polos', unit: 'pcs', qty: 20, after: 25, note: 'Supplier Tekstil Utama', photo: makeSamplePhoto('#5FA515', 'Foto Masuk: Sprei Queen'), ts: today.getTime() - 3600000, day: todayKey },
  { id: 'mv_2', type: 'in', itemId: 'it_4', itemName: 'Duvet Cover King', colorName: 'Krem', design: 'Polos', unit: 'pcs', qty: 15, after: 15, note: 'Supplier Tekstil Indah', photo: makeSamplePhoto('#8FD02F', 'Foto Masuk: Duvet King'), ts: today.getTime() - 2800000, day: todayKey },
  { id: 'mv_3', type: 'out', itemId: 'it_1', itemName: 'Sprei Katun Queen', colorName: 'Putih', design: 'Polos', unit: 'pcs', qty: 10, after: 15, note: 'Pesanan Toko Linen BSD', photo: makeSamplePhoto('#2F7FD1', 'Foto Keluar: Sprei BSD'), ts: today.getTime() - 1800000, day: todayKey },
  { id: 'mv_4', type: 'out', itemId: 'it_3', itemName: 'Selimut Tebal Navy', colorName: 'Navy', design: 'Polos', unit: 'pcs', qty: 8, after: 3, note: 'Pengiriman Hotel Permata', photo: makeSamplePhoto('#1F3A5F', 'Foto Keluar: Hotel Permata'), ts: today.getTime() - 900000, day: todayKey },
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
  // Mobile device viewport (412x915, 2x scale)
  await page.setViewport({ width: 412, height: 890, deviceScaleFactor: 2 });

  await page.evaluateOnNewDocument((items, moves) => {
    localStorage.setItem('ns_items', JSON.stringify(items));
    localStorage.setItem('ns_moves', JSON.stringify(moves));
  }, items, moves);

  const htmlPath = path.resolve('C:\\Users\\dwiki\\Desktop\\Namora-app\\www\\index.html');
  await page.goto('file:///' + htmlPath.replace(/\\/g, '/'), { waitUntil: 'networkidle0' });

  // 1. Beranda (Home)
  await page.screenshot({ path: path.join(outDir, '01_beranda.png') });
  console.log('✓ 01_beranda.png');

  // 2. Daftar Barang (Items list)
  await page.evaluate(() => document.querySelector('button[data-tab="items"]').click());
  await new Promise(r => setTimeout(r, 350));
  await page.screenshot({ path: path.join(outDir, '02_daftar_barang.png') });
  console.log('✓ 02_daftar_barang.png');

  // 3. Detail Barang (Item Detail)
  await page.evaluate(() => {
    const itemBtn = document.querySelector('button[data-act="item-open"]');
    if (itemBtn) itemBtn.click();
  });
  await new Promise(r => setTimeout(r, 350));
  await page.screenshot({ path: path.join(outDir, '03_detail_barang.png') });
  console.log('✓ 03_detail_barang.png');

  // 4. Form Ubah Barang (Item Edit Form)
  await page.evaluate(() => {
    const editBtn = document.querySelector('button[data-act="item-edit"]');
    if (editBtn) editBtn.click();
  });
  await new Promise(r => setTimeout(r, 350));
  await page.screenshot({ path: path.join(outDir, '04_form_barang.png') });
  console.log('✓ 04_form_barang.png');

  // Close sheet
  await page.evaluate(() => { const s = document.querySelector('.scrim'); if (s) s.click(); });
  await new Promise(r => setTimeout(r, 250));

  // 5. Quick Actions Modal (FAB)
  await page.evaluate(() => document.querySelector('button[data-act="actions"]').click());
  await new Promise(r => setTimeout(r, 350));
  await page.screenshot({ path: path.join(outDir, '05_quick_actions.png') });
  console.log('✓ 05_quick_actions.png');

  // 6. Catat Barang Masuk (Inbound Flow)
  await page.evaluate(() => document.querySelector('button[data-act="flow-in"]').click());
  await new Promise(r => setTimeout(r, 350));
  await page.screenshot({ path: path.join(outDir, '06_barang_masuk.png') });
  console.log('✓ 06_barang_masuk.png');

  // Close sheet
  await page.evaluate(() => { const s = document.querySelector('.scrim'); if (s) s.click(); });
  await new Promise(r => setTimeout(r, 250));

  // 7. Catat Barang Keluar (Outbound Flow)
  await page.evaluate(() => document.querySelector('button[data-act="actions"]').click());
  await new Promise(r => setTimeout(r, 300));
  await page.evaluate(() => document.querySelector('button[data-act="flow-out"]').click());
  await new Promise(r => setTimeout(r, 350));
  await page.screenshot({ path: path.join(outDir, '07_barang_keluar.png') });
  console.log('✓ 07_barang_keluar.png');

  // Close sheet
  await page.evaluate(() => { const s = document.querySelector('.scrim'); if (s) s.click(); });
  await new Promise(r => setTimeout(r, 250));

  // 8. Sukses & Bagikan ke WhatsApp
  await page.evaluate(() => {
    // Open a move detail that shows the WhatsApp share button
    const m = JSON.parse(localStorage.getItem('ns_moves'))[0];
    const it = JSON.parse(localStorage.getItem('ns_items'))[0];
    if (window.openSuccessSheet) {
      window.openSuccessSheet(m, it);
    }
  });
  await new Promise(r => setTimeout(r, 350));
  await page.screenshot({ path: path.join(outDir, '08_sukses_whatsapp.png') });
  console.log('✓ 08_sukses_whatsapp.png');

  // Close sheet
  await page.evaluate(() => { const s = document.querySelector('.scrim'); if (s) s.click(); });
  await new Promise(r => setTimeout(r, 250));

  // 9. Detail Catatan Transaksi (Movement Detail)
  await page.evaluate(() => {
    const m = JSON.parse(localStorage.getItem('ns_moves'))[0];
    if (window.openMove) window.openMove(m.id);
  });
  await new Promise(r => setTimeout(r, 350));
  await page.screenshot({ path: path.join(outDir, '09_detail_transaksi.png') });
  console.log('✓ 09_detail_transaksi.png');

  // Close sheet
  await page.evaluate(() => { const s = document.querySelector('.scrim'); if (s) s.click(); });
  await new Promise(r => setTimeout(r, 250));

  // 10. Laporan Harian (Report with Bar Chart)
  await page.evaluate(() => document.querySelector('button[data-tab="report"]').click());
  await new Promise(r => setTimeout(r, 350));
  await page.screenshot({ path: path.join(outDir, '10_laporan_harian.png') });
  console.log('✓ 10_laporan_harian.png');

  // 11. Menu Utama
  await page.evaluate(() => document.querySelector('button[data-tab="menu"]').click());
  await new Promise(r => setTimeout(r, 350));
  await page.screenshot({ path: path.join(outDir, '11_menu_utama.png') });
  console.log('✓ 11_menu_utama.png');

  // 12. Unduh Rekap Excel (Excel Export Sheet)
  await page.evaluate(() => {
    if (window.openExcelSheet) window.openExcelSheet();
  });
  await new Promise(r => setTimeout(r, 350));
  await page.screenshot({ path: path.join(outDir, '12_unduh_excel.png') });
  console.log('✓ 12_unduh_excel.png');

  // Close sheet
  await page.evaluate(() => { const s = document.querySelector('.scrim'); if (s) s.click(); });
  await new Promise(r => setTimeout(r, 250));

  // 13. Arsip Barang
  await page.evaluate(() => {
    const arcBtn = document.querySelector('button[data-s="archive"]');
    if (arcBtn) arcBtn.click();
  });
  await new Promise(r => setTimeout(r, 350));
  await page.screenshot({ path: path.join(outDir, '13_arsip_barang.png') });
  console.log('✓ 13_arsip_barang.png');

  // 14. Pengingat Harian 18.00 (Notification / Reminder Sheet)
  await page.evaluate(() => {
    const notifBtn = document.querySelector('button[data-act="notif"]');
    if (notifBtn) notifBtn.click();
  });
  await new Promise(r => setTimeout(r, 350));
  await page.screenshot({ path: path.join(outDir, '14_pengingat_harian.png') });
  console.log('✓ 14_pengingat_harian.png');

  await browser.close();
  console.log('All 14 screens captured successfully in figcraft_assets/screens/ !');
}

capture().catch(console.error);
