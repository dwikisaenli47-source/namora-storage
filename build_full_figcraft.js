const fs = require('fs');
const path = require('path');

const script = [];

// ==========================================
// 1. DESIGN TOKENS & VARIABLES
// ==========================================
script.push(
  { command: 'variable.createCollection', params: { name: 'Namora Theme Colors', modes: ['Light', 'Dark'] } },
  // Brand colors
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Brand/Lime', type: 'color', values: { Light: '#8FD02F', Dark: '#9AD93A' }, description: 'Primary action & FAB button' } },
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Brand/Deep', type: 'color', values: { Light: '#47800A', Dark: '#A9E04D' }, description: 'Brand accents and deep text' } },
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Brand/Hero', type: 'color', values: { Light: '#CDE8A4', Dark: '#2C4015' }, description: 'Hero banner background' } },
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Brand/Soft', type: 'color', values: { Light: '#E2F1CB', Dark: '#27361A' }, description: 'Soft badge & selection' } },
  // Semantic actions
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Action/WhatsApp', type: 'color', value: '#25D366', description: 'WhatsApp share button' } },
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Movement/In', type: 'color', value: '#5FA515', description: 'Barang Masuk indicator' } },
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Movement/Out', type: 'color', value: '#2F7FD1', description: 'Barang Keluar indicator' } },
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Movement/Out-Soft', type: 'color', values: { Light: '#DCEAF9', Dark: '#1A2B40' }, description: 'Outbound pill background' } },
  // Statuses
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Status/Warn', type: 'color', values: { Light: '#7A4300', Dark: '#F2B36A' }, description: 'Stok Menipis text' } },
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Status/Warn-Bg', type: 'color', values: { Light: '#FDEBD0', Dark: '#3A2A12' }, description: 'Stok Menipis badge' } },
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Status/Bad', type: 'color', values: { Light: '#9E2229', Dark: '#F29A9E' }, description: 'Stok Kosong text' } },
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Status/Bad-Bg', type: 'color', values: { Light: '#FBE1E2', Dark: '#3B1B1D' }, description: 'Stok Kosong badge' } },
  // Neutrals
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Neutral/Ink', type: 'color', values: { Light: '#14180E', Dark: '#EFF3E6' }, description: 'Primary text color' } },
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Neutral/Muted', type: 'color', values: { Light: '#6C7360', Dark: '#98A08B' }, description: 'Secondary text color' } },
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Neutral/Background', type: 'color', values: { Light: '#EDEFE8', Dark: '#0C0F09' }, description: 'App canvas ground' } },
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Neutral/Card', type: 'color', values: { Light: '#FFFFFF', Dark: '#161A11' }, description: 'Surface container' } },
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Neutral/Field', type: 'color', values: { Light: '#F2F4EC', Dark: '#1F2418' }, description: 'Inputs and field background' } },
  { command: 'variable.create', params: { collection: 'Namora Theme Colors', name: 'Neutral/Border', type: 'color', values: { Light: '#E3E7DA', Dark: '#272D1F' }, description: 'Subtle borders and dividers' } },

  // Paint Styles
  { command: 'style.create', params: { type: 'paint', name: 'Brand / Lime', value: [{ type: 'solid', color: '#8FD02F' }] } },
  { command: 'style.create', params: { type: 'paint', name: 'Brand / Deep', value: [{ type: 'solid', color: '#47800A' }] } },
  { command: 'style.create', params: { type: 'paint', name: 'Brand / Hero', value: [{ type: 'solid', color: '#CDE8A4' }] } },
  { command: 'style.create', params: { type: 'paint', name: 'Action / WhatsApp', value: [{ type: 'solid', color: '#25D366' }] } },
  { command: 'style.create', params: { type: 'paint', name: 'Neutral / Card', value: [{ type: 'solid', color: '#FFFFFF' }] } },
  { command: 'style.create', params: { type: 'paint', name: 'Neutral / Background', value: [{ type: 'solid', color: '#EDEFE8' }] } }
);

// ==========================================
// 2. PAGE 1: 📱 MOBILE SCREENS (UI/UX FLOWS)
// ==========================================
script.push(
  { command: 'page.rename', params: { name: '📱 Mobile Screens' } },
  { command: 'page.setBackground', params: { color: '#E8EBE2' } }
);

// Page 1 Header Banner
script.push(
  { command: 'frame.create', params: { name: 'App Header Banner', x: 80, y: 60, width: 2360, height: 120, props: { fill: '#CDE8A4', cornerRadius: 24, stroke: '#8FD02F', strokeWeight: 2 } } },
  { command: 'text.create', params: { text: 'NamoraStorage — Mobile UI/UX Design System', x: 120, y: 88, props: { fontSize: 26, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  { command: 'text.create', params: { text: 'Linen Inventory & Stock Management · Full Application Screens & Flows with WhatsApp Sharing & SheetJS Excel Export', x: 120, y: 128, props: { fontSize: 14, fontFamily: 'Inter', fill: '#47800A' } } }
);

// Helper function to add a mobile screen card
function addScreenMockup(col, row, baseX, baseY, title, subtitle, tag, imagePath, tagColor = '#8FD02F', tagTextColor = '#16210A') {
  const x = baseX + col * 480;
  const y = baseY;

  // Title Box
  script.push(
    // Tag chip
    { command: 'frame.create', params: { name: 'Tag ' + tag, x: x, y: y, width: 110, height: 26, props: { fill: tagColor, cornerRadius: 999 } } },
    { command: 'text.create', params: { text: tag, x: x + 12, y: y + 6, props: { fontSize: 11, fontFamily: 'Inter', fontStyle: 'Bold', fill: tagTextColor } } },
    // Title
    { command: 'text.create', params: { text: title, x: x, y: y + 34, props: { fontSize: 18, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
    // Subtitle
    { command: 'text.create', params: { text: subtitle, x: x, y: y + 60, width: 412, props: { fontSize: 12, fontFamily: 'Inter', fill: '#6C7360' } } }
  );

  // Device Mockup Layer with Rounded Corners & Device Stroke
  const deviceY = y + 90;
  script.push(
    {
      command: 'image.place',
      params: {
        path: imagePath,
        x: x,
        y: deviceY,
        width: 412,
        height: 890,
        name: 'Device · ' + title
      }
    },
    {
      command: 'node.set',
      params: {
        cornerRadius: 28,
        stroke: '#14180E',
        strokeWeight: 2
      }
    }
  );
}

// --- Section 1: Core Navigation & Catalog ---
script.push(
  { command: 'text.create', params: { text: '01 · CORE NAVIGATION & INVENTORY CATALOG', x: 80, y: 220, props: { fontSize: 20, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  { command: 'text.create', params: { text: 'Beranda ringkasan stok, katalog barang linen, sheet spesifikasi produk, dan formulir perubahan data.', x: 80, y: 250, props: { fontSize: 13, fontFamily: 'Inter', fill: '#6C7360' } } }
);

addScreenMockup(0, 0, 80, 290, '01 · Beranda (Dashboard)', 'Ring chart persentase stok aman, kalender mingguan & daftar stok kantor.', 'CORE VIEW', 'figcraft_assets/screens/01_beranda.png');
addScreenMockup(1, 0, 80, 290, '02 · Daftar Barang', 'Katalog barang lengkap, pencarian instan, filter chip & status stok.', 'CORE VIEW', 'figcraft_assets/screens/02_daftar_barang.png');
addScreenMockup(2, 0, 80, 290, '03 · Detail Barang', 'Spesifikasi dimensi (P×L×B), swatch warna, riwayat mutasi & CTA.', 'DETAIL SHEET', 'figcraft_assets/screens/03_detail_barang.png', '#E2F1CB', '#47800A');
addScreenMockup(3, 0, 80, 290, '04 · Form Ubah / Tambah', 'Picker Kamera/Galeri, 8 preset warna bahan, dimensi kain & satuan.', 'FORM SHEET', 'figcraft_assets/screens/04_form_barang.png', '#E2F1CB', '#47800A');

// --- Section 2: Movements & WhatsApp ---
const sec2Y = 1360;
script.push(
  { command: 'text.create', params: { text: '02 · STOCK MOVEMENTS & WHATSAPP SHARING', x: 80, y: sec2Y, props: { fontSize: 20, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  { command: 'text.create', params: { text: 'Pencatatan barang masuk & keluar, bukti foto wajib, konfirmasi sukses, dan pengiriman otomatis ke WhatsApp.', x: 80, y: sec2Y + 30, props: { fontSize: 13, fontFamily: 'Inter', fill: '#6C7360' } } }
);

addScreenMockup(0, 1, 80, sec2Y + 70, '05 · Quick Action Sheet', 'Modal cepat dari FAB tengah: Barang Masuk (hijau) & Barang Keluar (biru).', 'MODAL FAB', 'figcraft_assets/screens/05_quick_actions.png');
addScreenMockup(1, 1, 80, sec2Y + 70, '06 · Catat Barang Masuk', 'Foto wajib (Kamera/Galeri), pilihan barang terdaftar/baru & stepper jumlah.', 'INBOUND', 'figcraft_assets/screens/06_barang_masuk.png', '#5FA515', '#FFFFFF');
addScreenMockup(2, 1, 80, sec2Y + 70, '07 · Catat Barang Keluar', 'Validasi stok tersedia, preview stok sesudah, dan catatan tujuan/pelanggan.', 'OUTBOUND', 'figcraft_assets/screens/07_barang_keluar.png', '#2F7FD1', '#FFFFFF');
addScreenMockup(3, 1, 80, sec2Y + 70, '08 · Sukses & Bagikan ke WA', 'Konfirmasi data tersimpan dengan tombol hijau Bagikan ke WhatsApp (#25D366).', 'WHATSAPP', 'figcraft_assets/screens/08_sukses_whatsapp.png', '#25D366', '#FFFFFF');
addScreenMockup(4, 1, 80, sec2Y + 70, '09 · Detail Catatan Transaksi', 'Foto transaksi, download ke galeri HP, dan kirim ulang via WhatsApp.', 'RECEIPT', 'figcraft_assets/screens/09_detail_transaksi.png', '#25D366', '#FFFFFF');

// --- Section 3: Reports, Tools & Settings ---
const sec3Y = 2500;
script.push(
  { command: 'text.create', params: { text: '03 · REPORTING, ARCHIVE & SETTINGS', x: 80, y: sec3Y, props: { fontSize: 20, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  { command: 'text.create', params: { text: 'Grafik batang interaktif harian, ekspor spreadsheet Excel (.xlsx), arsip barang, dan pengingat harian 18.00.', x: 80, y: sec3Y + 30, props: { fontSize: 13, fontFamily: 'Inter', fill: '#6C7360' } } }
);

addScreenMockup(0, 2, 80, sec3Y + 70, '10 · Laporan Harian', 'Grafik batang harian (Masuk vs Keluar), navigasi minggu & daftar mutasi.', 'ANALYTICS', 'figcraft_assets/screens/10_laporan_harian.png', '#CDE8A4', '#14180E');
addScreenMockup(1, 2, 80, sec3Y + 70, '11 · Menu Utama', 'Navigasi fitur admin: Unduh Rekap Excel, Arsip Barang & Pengingat.', 'SETTINGS', 'figcraft_assets/screens/11_menu_utama.png');
addScreenMockup(2, 2, 80, sec3Y + 70, '12 · Unduh Rekap Excel', 'Pilihan periode (Hari ini, 7 Hari, Bulan ini, Custom) & ekspor SheetJS 5 sheet.', 'EXCEL EXPORT', 'figcraft_assets/screens/12_unduh_excel.png', '#107C41', '#FFFFFF');
addScreenMockup(3, 2, 80, sec3Y + 70, '13 · Arsip Barang', 'Daftar stok habis atau dihapus dengan opsi Pulihkan atau Hapus Permanen.', 'ARCHIVE', 'figcraft_assets/screens/13_arsip_barang.png', '#9E2229', '#FFFFFF');
addScreenMockup(4, 2, 80, sec3Y + 70, '14 · Pengingat Stok 18.00', 'Ringkasan mutasi harian, integrasi Google Calendar & notifikasi web.', 'REMINDER', 'figcraft_assets/screens/14_pengingat_harian.png');


// ==========================================
// 3. PAGE 2: 🧩 UI COMPONENTS & KIT
// ==========================================
script.push(
  { command: 'page.add', params: { name: '🧩 UI Components' } },
  { command: 'page.setBackground', params: { color: '#EDEFE8' } }
);

// Page 2 Header Banner
script.push(
  { command: 'frame.create', params: { name: 'Components Header Banner', x: 80, y: 60, width: 1800, height: 110, props: { fill: '#CDE8A4', cornerRadius: 20, stroke: '#8FD02F', strokeWeight: 2 } } },
  { command: 'text.create', params: { text: 'NamoraStorage — UI Component Library & Kit', x: 120, y: 88, props: { fontSize: 24, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  { command: 'text.create', params: { text: 'Modular, reusable mobile UI elements built for touch responsiveness and clean visual hierarchy', x: 120, y: 124, props: { fontSize: 13, fontFamily: 'Inter', fill: '#47800A' } } }
);

// Component Card 1: Navigation Tab Bar
const cy1 = 220;
script.push(
  { command: 'text.create', params: { text: '1. Navigation Tab Bar (Mobile Shell)', x: 80, y: cy1, props: { fontSize: 18, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  {
    command: 'frame.create',
    params: {
      name: 'Component · TabBar Shell',
      x: 80,
      y: cy1 + 35,
      width: 412,
      height: 90,
      props: {
        fill: '#FFFFFF',
        cornerRadius: [24, 24, 0, 0],
        stroke: '#E3E7DA',
        strokeWeight: 1
      }
    }
  },
  // Tabs preview text
  { command: 'text.create', params: { text: 'Beranda', x: 110, y: cy1 + 90, props: { fontSize: 11, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#47800A' } } },
  { command: 'text.create', params: { text: 'Barang', x: 180, y: cy1 + 90, props: { fontSize: 11, fontFamily: 'Inter', fill: '#6C7360' } } },
  // FAB Button raised
  { command: 'shape.ellipse', params: { name: 'FAB Button', x: 256, y: cy1 + 30, width: 60, height: 60, props: { fill: '#8FD02F', stroke: '#FFFFFF', strokeWeight: 4 } } },
  { command: 'text.create', params: { text: '+', x: 279, y: cy1 + 44, props: { fontSize: 26, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#16210A' } } },
  { command: 'text.create', params: { text: 'Laporan', x: 350, y: cy1 + 90, props: { fontSize: 11, fontFamily: 'Inter', fill: '#6C7360' } } },
  { command: 'text.create', params: { text: 'Menu', x: 425, y: cy1 + 90, props: { fontSize: 11, fontFamily: 'Inter', fill: '#6C7360' } } }
);

// Component Card 2: Action Buttons
const cx2 = 560;
script.push(
  { command: 'text.create', params: { text: '2. Button Hierarchy & CTAs', x: cx2, y: cy1, props: { fontSize: 18, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  // Primary Button
  { command: 'frame.create', params: { name: 'Btn Primary', x: cx2, y: cy1 + 35, width: 380, height: 48, props: { fill: '#8FD02F', cornerRadius: 16 } } },
  { command: 'text.create', params: { text: 'Simpan ke stok (Primary CTA)', x: cx2 + 100, y: cy1 + 50, props: { fontSize: 14, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#16210A' } } },
  // WhatsApp Button
  { command: 'frame.create', params: { name: 'Btn WhatsApp', x: cx2, y: cy1 + 95, width: 380, height: 48, props: { fill: '#25D366', cornerRadius: 16 } } },
  { command: 'text.create', params: { text: 'Bagikan ke WhatsApp (#25D366)', x: cx2 + 85, y: cy1 + 110, props: { fontSize: 14, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#FFFFFF' } } },
  // Secondary / Ghost Button
  { command: 'frame.create', params: { name: 'Btn Ghost', x: cx2, y: cy1 + 155, width: 380, height: 44, props: { fill: '#FFFFFF', stroke: '#E3E7DA', strokeWeight: 1.5, cornerRadius: 14 } } },
  { command: 'text.create', params: { text: 'Simpan foto ke HP (Secondary)', x: cx2 + 105, y: cy1 + 168, props: { fontSize: 13, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  // Danger Button
  { command: 'frame.create', params: { name: 'Btn Danger', x: cx2, y: cy1 + 210, width: 180, height: 40, props: { fill: '#9E2229', cornerRadius: 12 } } },
  { command: 'text.create', params: { text: 'Hapus permanen', x: cx2 + 35, y: cy1 + 222, props: { fontSize: 13, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#FFFFFF' } } }
);

// Component Card 3: Status Chips & Movement Badges
const cx3 = 1020;
script.push(
  { command: 'text.create', params: { text: '3. Status Chips & Movement Badges', x: cx3, y: cy1, props: { fontSize: 18, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  // Chip Aman
  { command: 'frame.create', params: { name: 'Chip Aman', x: cx3, y: cy1 + 40, width: 90, height: 32, props: { fill: '#E2F1CB', cornerRadius: 999 } } },
  { command: 'text.create', params: { text: '● Aman', x: cx3 + 18, y: cy1 + 48, props: { fontSize: 12, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#47800A' } } },
  // Chip Menipis
  { command: 'frame.create', params: { name: 'Chip Menipis', x: cx3 + 105, y: cy1 + 40, width: 105, height: 32, props: { fill: '#FDEBD0', cornerRadius: 999 } } },
  { command: 'text.create', params: { text: '● Menipis', x: cx3 + 122, y: cy1 + 48, props: { fontSize: 12, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#7A4300' } } },
  // Chip Kosong
  { command: 'frame.create', params: { name: 'Chip Kosong', x: cx3 + 225, y: cy1 + 40, width: 95, height: 32, props: { fill: '#FBE1E2', cornerRadius: 999 } } },
  { command: 'text.create', params: { text: '● Kosong', x: cx3 + 242, y: cy1 + 48, props: { fontSize: 12, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#9E2229' } } },
  // Pill Masuk
  { command: 'frame.create', params: { name: 'Pill Masuk', x: cx3, y: cy1 + 90, width: 160, height: 34, props: { fill: '#E2F1CB', cornerRadius: 10 } } },
  { command: 'text.create', params: { text: '↓ +20 Masuk (pcs)', x: cx3 + 20, y: cy1 + 99, props: { fontSize: 12, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#5FA515' } } },
  // Pill Keluar
  { command: 'frame.create', params: { name: 'Pill Keluar', x: cx3 + 175, y: cy1 + 90, width: 160, height: 34, props: { fill: '#DCEAF9', cornerRadius: 10 } } },
  { command: 'text.create', params: { text: '↑ −10 Keluar (pcs)', x: cx3 + 195, y: cy1 + 99, props: { fontSize: 12, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#2F7FD1' } } }
);

// Component Card 4: Stepper & Photo Picker
const cx4 = 1480;
script.push(
  { command: 'text.create', params: { text: '4. Stepper & Dual Photo Picker', x: cx4, y: cy1, props: { fontSize: 18, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  // Stepper Component
  { command: 'frame.create', params: { name: 'Stepper Box', x: cx4, y: cy1 + 40, width: 220, height: 48, props: { fill: '#FFFFFF', cornerRadius: 14, stroke: '#E3E7DA', strokeWeight: 1.5 } } },
  { command: 'text.create', params: { text: '−', x: cx4 + 20, y: cy1 + 52, props: { fontSize: 20, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  { command: 'text.create', params: { text: '25 pcs', x: cx4 + 85, y: cy1 + 54, props: { fontSize: 15, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  { command: 'text.create', params: { text: '+', x: cx4 + 185, y: cy1 + 52, props: { fontSize: 20, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  // Photo Picker Dual Button
  { command: 'frame.create', params: { name: 'Picker Kamera', x: cx4, y: cy1 + 105, width: 165, height: 75, props: { fill: '#FFFFFF', cornerRadius: 16, stroke: '#E3E7DA', strokeWeight: 1 } } },
  { command: 'text.create', params: { text: '📷 Kamera', x: cx4 + 42, y: cy1 + 132, props: { fontSize: 14, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  { command: 'frame.create', params: { name: 'Picker Galeri', x: cx4 + 180, y: cy1 + 105, width: 165, height: 75, props: { fill: '#FFFFFF', cornerRadius: 16, stroke: '#E3E7DA', strokeWeight: 1 } } },
  { command: 'text.create', params: { text: '🖼 Galeri', x: cx4 + 225, y: cy1 + 132, props: { fontSize: 14, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } }
);

// Component Card 5: Inventory Card Showcase
const cy2 = 540;
script.push(
  { command: 'text.create', params: { text: '5. Inventory Product Card (Master List Item)', x: 80, y: cy2, props: { fontSize: 18, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  // Card Container
  { command: 'frame.create', params: { name: 'Item Card Component', x: 80, y: cy2 + 35, width: 440, height: 86, props: { fill: '#FFFFFF', cornerRadius: 18, stroke: '#E3E7DA', strokeWeight: 1 } } },
  // Swatch / Thumb
  { command: 'frame.create', params: { name: 'Card Swatch', x: 96, y: cy2 + 50, width: 56, height: 56, props: { fill: '#5FA515', cornerRadius: 14 } } },
  // Item Name
  { command: 'text.create', params: { text: 'Sprei Katun Queen', x: 168, y: cy2 + 50, props: { fontSize: 15, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  // Specs
  { command: 'text.create', params: { text: '200 × 160 cm · 450 g', x: 168, y: cy2 + 72, props: { fontSize: 12, fontFamily: 'Inter', fill: '#6C7360' } } },
  // Color dot & name
  { command: 'shape.ellipse', params: { name: 'Color Dot', x: 168, y: cy2 + 94, width: 8, height: 8, props: { fill: '#B9B7B0' } } },
  { command: 'text.create', params: { text: 'Putih · Polos', x: 182, y: cy2 + 91, props: { fontSize: 11, fontFamily: 'Inter', fill: '#6C7360' } } },
  // Qty badge & status
  { command: 'text.create', params: { text: '25 pcs', x: 420, y: cy2 + 50, props: { fontSize: 15, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  { command: 'frame.create', params: { name: 'Card Chip', x: 415, y: cy2 + 76, width: 75, height: 24, props: { fill: '#E2F1CB', cornerRadius: 999 } } },
  { command: 'text.create', params: { text: 'Aman', x: 438, y: cy2 + 81, props: { fontSize: 11, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#47800A' } } }
);

// Component Card 6: Search & Filter Component
script.push(
  { command: 'text.create', params: { text: '6. Search Bar & Filter Chips', x: 560, y: cy2, props: { fontSize: 18, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  // Search Bar
  { command: 'frame.create', params: { name: 'Search Bar', x: 560, y: cy2 + 35, width: 440, height: 48, props: { fill: '#FFFFFF', cornerRadius: 16, stroke: '#E3E7DA', strokeWeight: 1 } } },
  { command: 'text.create', params: { text: '🔍  Cari nama, warna, desain, kode...', x: 580, y: cy2 + 50, props: { fontSize: 13, fontFamily: 'Inter', fill: '#6C7360' } } },
  // Chips
  { command: 'frame.create', params: { name: 'Chip Semua On', x: 560, y: cy2 + 95, width: 85, height: 34, props: { fill: '#47800A', cornerRadius: 999 } } },
  { command: 'text.create', params: { text: 'Semua', x: 582, y: cy2 + 104, props: { fontSize: 12, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#FFFFFF' } } },
  { command: 'frame.create', params: { name: 'Chip Aman Off', x: 655, y: cy2 + 95, width: 85, height: 34, props: { fill: '#FFFFFF', cornerRadius: 999, stroke: '#E3E7DA', strokeWeight: 1 } } },
  { command: 'text.create', params: { text: 'Aman', x: 680, y: cy2 + 104, props: { fontSize: 12, fontFamily: 'Inter', fill: '#6C7360' } } },
  { command: 'frame.create', params: { name: 'Chip Menipis Off', x: 750, y: cy2 + 95, width: 95, height: 34, props: { fill: '#FFFFFF', cornerRadius: 999, stroke: '#E3E7DA', strokeWeight: 1 } } },
  { command: 'text.create', params: { text: 'Menipis', x: 772, y: cy2 + 104, props: { fontSize: 12, fontFamily: 'Inter', fill: '#6C7360' } } },
  { command: 'frame.create', params: { name: 'Chip Kosong Off', x: 855, y: cy2 + 95, width: 90, height: 34, props: { fill: '#FFFFFF', cornerRadius: 999, stroke: '#E3E7DA', strokeWeight: 1 } } },
  { command: 'text.create', params: { text: 'Kosong', x: 878, y: cy2 + 104, props: { fontSize: 12, fontFamily: 'Inter', fill: '#6C7360' } } }
);

// Component Card 7: Hero Stock Ring Card
script.push(
  { command: 'text.create', params: { text: '7. Dashboard Hero Banner (Stock Ratio)', x: 1040, y: cy2, props: { fontSize: 18, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  { command: 'frame.create', params: { name: 'Hero Card Component', x: 1040, y: cy2 + 35, width: 440, height: 130, props: { fill: '#CDE8A4', cornerRadius: 22 } } },
  { command: 'text.create', params: { text: 'Persentase Stok Aman', x: 1065, y: cy2 + 55, props: { fontSize: 13, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#47800A' } } },
  { command: 'text.create', params: { text: '86% Aman', x: 1065, y: cy2 + 82, props: { fontSize: 24, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  { command: 'text.create', params: { text: '6 dari 7 jenis barang dalam kondisi aman', x: 1065, y: cy2 + 120, props: { fontSize: 12, fontFamily: 'Inter', fill: '#47800A' } } },
  { command: 'shape.ellipse', params: { name: 'Ring Track', x: 1380, y: cy2 + 55, width: 75, height: 75, props: { fill: '#8FD02F', stroke: '#FFFFFF', strokeWeight: 6 } } },
  { command: 'text.create', params: { text: '86%', x: 1400, y: cy2 + 85, props: { fontSize: 14, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } }
);


// ==========================================
// 4. PAGE 3: 🎨 DESIGN SYSTEM & TOKENS
// ==========================================
script.push(
  { command: 'page.add', params: { name: '🎨 Design System & Tokens' } },
  { command: 'page.setBackground', params: { color: '#EDEFE8' } }
);

// Page 3 Header Banner
script.push(
  { command: 'frame.create', params: { name: 'Design Tokens Header', x: 80, y: 60, width: 1800, height: 110, props: { fill: '#CDE8A4', cornerRadius: 20, stroke: '#8FD02F', strokeWeight: 2 } } },
  { command: 'text.create', params: { text: 'NamoraStorage — Color Palette, Typography & 27 Vector Icons', x: 120, y: 88, props: { fontSize: 24, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  { command: 'text.create', params: { text: 'Comprehensive token specifications, responsive color variables (Light/Dark) & full vector icon library', x: 120, y: 124, props: { fontSize: 13, fontFamily: 'Inter', fill: '#47800A' } } }
);

// Color Palettes
const colorTokens = [
  { name: 'Brand Lime', hex: '#8FD02F', role: 'Primary CTA, FAB', textLight: false },
  { name: 'Brand Deep', hex: '#47800A', role: 'Text accent, active state', textLight: true },
  { name: 'Hero Green', hex: '#CDE8A4', role: 'Hero banner container', textLight: false },
  { name: 'Soft Green', hex: '#E2F1CB', role: 'Badges, selected day', textLight: false },
  { name: 'WhatsApp Green', hex: '#25D366', role: 'WhatsApp share button', textLight: true },
  { name: 'Mark In (Masuk)', hex: '#5FA515', role: 'Inbound indicators', textLight: true },
  { name: 'Mark Out (Keluar)', hex: '#2F7FD1', role: 'Outbound indicators', textLight: true },
  { name: 'Out Soft', hex: '#DCEAF9', role: 'Outbound pill ground', textLight: false },
  { name: 'Warning Orange', hex: '#FDEBD0', role: 'Stok menipis background', textLight: false },
  { name: 'Danger Bad', hex: '#9E2229', role: 'Stok kosong / purge', textLight: true },
  { name: 'Neutral Ink', hex: '#14180E', role: 'Primary typography', textLight: true },
  { name: 'Neutral Muted', hex: '#6C7360', role: 'Subtitles & secondary', textLight: true },
  { name: 'Card Surface', hex: '#FFFFFF', role: 'Card containers', textLight: false, stroke: true },
  { name: 'Field Ground', hex: '#F2F4EC', role: 'Inputs & secondary rows', textLight: false },
  { name: 'Border Line', hex: '#E3E7DA', role: 'Separators & dividers', textLight: false },
  { name: 'Canvas Ground', hex: '#EDEFE8', role: 'App page ground', textLight: false }
];

script.push(
  { command: 'text.create', params: { text: '1. Color Palette Tokens & Semantic Roles', x: 80, y: 200, props: { fontSize: 18, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } }
);

let ccol = 0, crow = 0;
colorTokens.forEach(t => {
  const tx = 80 + ccol * 220;
  const ty = 240 + crow * 110;
  script.push(
    { command: 'frame.create', params: { name: 'Swatch ' + t.name, x: tx, y: ty, width: 200, height: 95, props: { fill: t.hex, cornerRadius: 14, stroke: t.stroke ? '#E3E7DA' : 'none', strokeWeight: 1 } } },
    { command: 'text.create', params: { text: t.name, x: tx + 14, y: ty + 16, props: { fontSize: 13, fontFamily: 'Inter', fontStyle: 'Bold', fill: t.textLight ? '#FFFFFF' : '#14180E' } } },
    { command: 'text.create', params: { text: t.hex, x: tx + 14, y: ty + 38, props: { fontSize: 12, fontFamily: 'Inter', fill: t.textLight ? 'rgba(255,255,255,0.85)' : '#6C7360' } } },
    { command: 'text.create', params: { text: t.role, x: tx + 14, y: ty + 66, props: { fontSize: 10, fontFamily: 'Inter', fill: t.textLight ? 'rgba(255,255,255,0.7)' : '#47800A' } } }
  );
  ccol++;
  if (ccol >= 8) { ccol = 0; crow++; }
});

// Typography Scale Showcase
const typoY = 500;
script.push(
  { command: 'text.create', params: { text: '2. Typography Hierarchy (Plus Jakarta Sans & DM Mono)', x: 80, y: typoY, props: { fontSize: 18, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  { command: 'frame.create', params: { name: 'Typography Showcase Card', x: 80, y: typoY + 35, width: 880, height: 260, props: { fill: '#FFFFFF', cornerRadius: 20, stroke: '#E3E7DA', strokeWeight: 1 } } },
  { command: 'text.create', params: { text: 'Heading 1 — 26px Bold · Judul Halaman Utama', x: 110, y: typoY + 60, props: { fontSize: 26, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  { command: 'text.create', params: { text: 'Heading 2 — 20px Bold · Judul Bagian / Kartu', x: 110, y: typoY + 105, props: { fontSize: 20, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  { command: 'text.create', params: { text: 'Section Title — 16px SemiBold · Nama Barang & Sub-judul', x: 110, y: typoY + 145, props: { fontSize: 16, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } },
  { command: 'text.create', params: { text: 'Body / Label — 14px Medium · Teks Antarmuka & Keterangan', x: 110, y: typoY + 180, props: { fontSize: 14, fontFamily: 'Inter', fill: '#14180E' } } },
  { command: 'text.create', params: { text: 'Specs / Code — 12px Mono · NL-0001 · 200 × 160 cm · 450 g', x: 110, y: typoY + 215, props: { fontSize: 12, fontFamily: 'Inter', fill: '#6C7360' } } },
  { command: 'text.create', params: { text: 'Caption — 11px Regular · Timestamp, Satuan & Petunjuk', x: 110, y: typoY + 245, props: { fontSize: 11, fontFamily: 'Inter', fill: '#6C7360' } } }
);

// Fabric Color Presets Showcase
const fabricY = 800;
const fabricPresets = [
  ['#FFFFFF', 'Putih', '#14180E'],
  ['#EFE6D2', 'Krem', '#14180E'],
  ['#B9B7B0', 'Abu-abu', '#14180E'],
  ['#26282B', 'Hitam', '#FFFFFF'],
  ['#1F3A5F', 'Navy', '#FFFFFF'],
  ['#9CAF88', 'Hijau sage', '#14180E'],
  ['#B5654A', 'Terakota', '#FFFFFF'],
  ['#D9A5A8', 'Pink dusty', '#14180E']
];

script.push(
  { command: 'text.create', params: { text: '3. Fabric Color Swatch Presets (Formulir Barang)', x: 80, y: fabricY, props: { fontSize: 18, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } }
);

fabricPresets.forEach((p, idx) => {
  const fx = 80 + idx * 115;
  const fy = fabricY + 35;
  script.push(
    { command: 'frame.create', params: { name: 'Preset ' + p[1], x: fx, y: fy, width: 100, height: 75, props: { fill: p[0], cornerRadius: 14, stroke: p[0] === '#FFFFFF' ? '#E3E7DA' : 'none', strokeWeight: 1.5 } } },
    { command: 'text.create', params: { text: p[1], x: fx + 10, y: fy + 48, props: { fontSize: 11, fontFamily: 'Inter', fontStyle: 'Bold', fill: p[2] } } }
  );
});

// Complete 27 Vector Icons Import
const iconDir = path.join(__dirname, 'figcraft_assets', 'icons');
const iconFiles = fs.readdirSync(iconDir).filter(f => f.endsWith('.svg'));
const iconStartY = 960;

script.push(
  { command: 'text.create', params: { text: `4. Native Vector Icon Library (${iconFiles.length} Icons Extracted from App)`, x: 80, y: iconStartY, props: { fontSize: 18, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } }
);

let icol = 0, irow = 0;
iconFiles.forEach((f) => {
  const ix = 80 + icol * 150;
  const iy = iconStartY + 40 + irow * 105;
  const iconName = f.replace('.svg', '');

  // Icon Card Container
  script.push(
    { command: 'frame.create', params: { name: 'Card ' + iconName, x: ix, y: iy, width: 135, height: 90, props: { fill: '#FFFFFF', cornerRadius: 16, stroke: '#E3E7DA', strokeWeight: 1 } } },
    // Place vector icon inside
    {
      command: 'file.import',
      params: {
        path: path.join('figcraft_assets', 'icons', f),
        x: ix + 20,
        y: iy + 16,
        name: iconName
      }
    },
    // Label
    { command: 'text.create', params: { text: iconName, x: ix + 14, y: iy + 62, props: { fontSize: 11, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#14180E' } } }
  );

  icol++;
  if (icol >= 10) { icol = 0; irow++; }
});

// Save to JSON
const outputPath = path.join(__dirname, 'build_figcraft_project.json');
fs.writeFileSync(outputPath, JSON.stringify(script, null, 2), 'utf8');
console.log(`Generated FigCraft command script with ${script.length} commands.`);
