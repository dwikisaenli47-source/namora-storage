/**
 * NamoraStorage Excel Export Functional Test
 * Run: node test_excel_export.js
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const pad = n => String(n).padStart(2, '0');
const dayKey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const fmtTime = ts => { const d = new Date(ts); return pad(d.getHours()) + '.' + pad(d.getMinutes()); };
const ddmmyyyy = k => { const a = k.split('-'); return a[2] + '/' + a[1] + '/' + a[0]; };

const today = new Date();
const todayKey = dayKey(today);
const yesterday = new Date(today); yesterday.setDate(yesterday.getDate() - 1);
const yesterdayKey = dayKey(yesterday);

const items = [
  { id:'it_1',code:'NL-0001',name:'Sprei Katun Queen',colorHex:'#FFFFFF',colorName:'Putih',design:'Polos',length:200,width:160,weight:450,unit:'pcs',qty:25,archived:false },
  { id:'it_2',code:'NL-0002',name:'Sarung Bantal Floral',colorHex:'#D9A5A8',colorName:'Pink dusty',design:'Floral',length:70,width:50,weight:120,unit:'pcs',qty:0,archived:true,archivedAt:today.getTime()-86400000,archivedReason:'habis' },
  { id:'it_3',code:'NL-0003',name:'Selimut Tebal Navy',colorHex:'#1F3A5F',colorName:'Navy',design:'Polos',length:220,width:180,weight:900,unit:'pcs',qty:3,archived:false },
];

const moves = [
  { id:'mv_1',type:'in',itemId:'it_1',itemName:'Sprei Katun Queen',colorName:'Putih',design:'Polos',unit:'pcs',qty:10,after:25,note:'Supplier A',ts:today.getTime()-3600000,day:todayKey },
  { id:'mv_2',type:'out',itemId:'it_1',itemName:'Sprei Katun Queen',colorName:'Putih',design:'Polos',unit:'pcs',qty:5,after:20,note:'Toko B',ts:today.getTime()-1800000,day:todayKey },
  { id:'mv_3',type:'in',itemId:'it_3',itemName:'Selimut Tebal Navy',colorName:'Navy',design:'Polos',unit:'pcs',qty:3,after:3,note:'',ts:yesterday.getTime(),day:yesterdayKey },
  { id:'mv_4',type:'out',itemId:'it_2',itemName:'Sarung Bantal Floral',colorName:'Pink dusty',design:'Floral',unit:'pcs',qty:8,after:0,note:'Pelanggan C',ts:yesterday.getTime()+3600000,day:yesterdayKey },
];

let passed = 0, failed = 0;
function assert(cond, msg) {
  if (cond) { console.log(`  \u2705 ${msg}`); passed++; }
  else { console.log(`  \u274C FAIL: ${msg}`); failed++; }
}

function fetchFile(url) {
  return new Promise((resolve, reject) => {
    https.get(url, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        fetchFile(res.headers.location).then(resolve, reject);
        return;
      }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks)));
      res.on('error', reject);
    }).on('error', reject);
  });
}

async function main() {
  console.log('=== NamoraStorage Excel Export Test ===\n');

  const tmpDir = path.join(process.env.TEMP || __dirname, '_ns_test');
  const xlsxFile = path.join(tmpDir, 'xlsx.js');

  if (!fs.existsSync(xlsxFile)) {
    fs.mkdirSync(tmpDir, { recursive: true });
    const buf = await fetchFile('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js');
    fs.writeFileSync(xlsxFile, buf);
  }

  const XLSX = require(xlsxFile);

  const activeItemsList = items.filter(i => !i.archived);
  const archivedItemsList = items.filter(i => i.archived);
  const periodMoves = moves.filter(m => m.day >= yesterdayKey && m.day <= todayKey);

  const wb = XLSX.utils.book_new();

  // Sheet 1: Stok
  const stokData = activeItemsList.sort((a,b) => a.name.localeCompare(b.name)).map(i => ({
    'Kode':i.code,'Nama':i.name,'Warna':i.colorName,'Desain':i.design,
    'Panjang (cm)':i.length,'Lebar (cm)':i.width,'Berat (g)':i.weight,
    'Satuan':i.unit,'Stok saat ini':i.qty,
    'Status':i.qty<=0?'Kosong':(i.qty<=5?'Menipis':'Aman')
  }));
  const wsStok = XLSX.utils.json_to_sheet(stokData);
  XLSX.utils.book_append_sheet(wb, wsStok, 'Stok');

  // Sheet 2: Barang Masuk
  const masukData = periodMoves.filter(m=>m.type==='in').sort((a,b)=>a.ts-b.ts).map(m=>({
    'Tanggal':ddmmyyyy(m.day),'Jam':fmtTime(m.ts),'Nama barang':m.itemName,
    'Warna':m.colorName,'Desain':m.design,'Jumlah':m.qty,'Satuan':m.unit,
    'Keterangan':m.note,'Stok sesudah':m.after
  }));
  const wsMasuk = XLSX.utils.json_to_sheet(masukData);
  XLSX.utils.book_append_sheet(wb, wsMasuk, 'Barang Masuk');

  // Sheet 3: Barang Keluar
  const keluarData = periodMoves.filter(m=>m.type==='out').sort((a,b)=>a.ts-b.ts).map(m=>({
    'Tanggal':ddmmyyyy(m.day),'Jam':fmtTime(m.ts),'Nama barang':m.itemName,
    'Warna':m.colorName,'Desain':m.design,'Jumlah':m.qty,'Satuan':m.unit,
    'Keterangan':m.note,'Stok sesudah':m.after
  }));
  const wsKeluar = XLSX.utils.json_to_sheet(keluarData);
  XLSX.utils.book_append_sheet(wb, wsKeluar, 'Barang Keluar');

  // Sheet 4: Ringkasan Harian
  const dayMap = new Map();
  periodMoves.forEach(m => {
    const d = dayMap.get(m.day) || { masuk:0, keluar:0 };
    if(m.type==='in') d.masuk+=m.qty; else d.keluar+=m.qty;
    dayMap.set(m.day,d);
  });
  const ringkasanData = [...dayMap.entries()].sort().map(([k,v]) => ({
    'Tanggal':ddmmyyyy(k),'Total unit masuk':v.masuk,'Total unit keluar':v.keluar
  }));
  const wsRing = XLSX.utils.json_to_sheet(ringkasanData);
  XLSX.utils.book_append_sheet(wb, wsRing, 'Ringkasan Harian');

  // Sheet 5: Arsip
  const arsipData = archivedItemsList.map(i => {
    const d=i.archivedAt?new Date(i.archivedAt):null;
    return {
      'Kode':i.code,'Nama':i.name,'Warna':i.colorName,'Desain':i.design,
      'Stok terakhir':i.qty,'Satuan':i.unit,
      'Alasan':i.archivedReason==='habis'?'Stok habis':'Dihapus',
      'Tanggal diarsipkan':d?(pad(d.getDate())+'/'+pad(d.getMonth()+1)+'/'+d.getFullYear()):''
    };
  });
  const wsArsip = XLSX.utils.json_to_sheet(arsipData);
  XLSX.utils.book_append_sheet(wb, wsArsip, 'Arsip');

  // Generate buffer and write using fs (works in Node.js)
  const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
  const outPath = path.join(tmpDir, 'test_output.xlsx');
  fs.writeFileSync(outPath, buf);
  console.log(`Excel generated: ${outPath} (${buf.length} bytes)\n`);

  // Read back and verify
  const rb = XLSX.read(fs.readFileSync(outPath), { type: 'buffer' });

  console.log('1. Sheet names:');
  const expected = ['Stok','Barang Masuk','Barang Keluar','Ringkasan Harian','Arsip'];
  assert(rb.SheetNames.length===5, `Workbook has ${rb.SheetNames.length} sheets (expected 5)`);
  expected.forEach(n => assert(rb.SheetNames.includes(n), `Sheet "${n}" exists`));

  console.log('\n2. Sheet "Stok":');
  const ss = XLSX.utils.sheet_to_json(rb.Sheets['Stok']);
  assert(ss.length===2, `Stok has ${ss.length} rows (expected 2 active items)`);
  const sp = ss.find(r=>r['Nama']==='Sprei Katun Queen');
  assert(!!sp, 'Contains Sprei Katun Queen');
  assert(sp && sp['Stok saat ini']===25, `Sprei qty=${sp?sp['Stok saat ini']:'N/A'} (expected 25)`);
  assert(sp && sp['Status']==='Aman', `Sprei status=${sp?sp['Status']:'N/A'} (expected Aman)`);
  const sl = ss.find(r=>r['Nama']==='Selimut Tebal Navy');
  assert(!!sl, 'Contains Selimut Tebal Navy');
  assert(sl && sl['Status']==='Menipis', `Selimut status=${sl?sl['Status']:'N/A'} (expected Menipis)`);
  assert(sl && typeof sl['Panjang (cm)']==='number', 'Panjang is number type');
  assert(sl && typeof sl['Berat (g)']==='number', 'Berat is number type');

  console.log('\n3. Sheet "Barang Masuk":');
  const ms = XLSX.utils.sheet_to_json(rb.Sheets['Barang Masuk']);
  assert(ms.length===2, `Barang Masuk has ${ms.length} rows (expected 2)`);
  assert(ms.some(r=>r['Jumlah']===10), 'Has entry with qty 10');
  assert(ms.some(r=>r['Jumlah']===3), 'Has entry with qty 3');
  assert(ms[0]['Tanggal'] && ms[0]['Tanggal'].includes('/'), 'Date format dd/mm/yyyy');

  console.log('\n4. Sheet "Barang Keluar":');
  const ks = XLSX.utils.sheet_to_json(rb.Sheets['Barang Keluar']);
  assert(ks.length===2, `Barang Keluar has ${ks.length} rows (expected 2)`);
  assert(ks.some(r=>r['Jumlah']===5), 'Has entry with qty 5');
  assert(ks.some(r=>r['Jumlah']===8), 'Has entry with qty 8');
  assert(ks.some(r=>r['Keterangan']==='Pelanggan C'), 'Has keterangan "Pelanggan C"');

  console.log('\n5. Sheet "Ringkasan Harian":');
  const rs = XLSX.utils.sheet_to_json(rb.Sheets['Ringkasan Harian']);
  assert(rs.length===2, `Ringkasan has ${rs.length} rows (expected 2)`);
  const tr = rs.find(r=>r['Tanggal']===ddmmyyyy(todayKey));
  assert(!!tr, `Has today row (${ddmmyyyy(todayKey)})`);
  assert(tr && tr['Total unit masuk']===10, `Today masuk=${tr?tr['Total unit masuk']:'N/A'} (expected 10)`);
  assert(tr && tr['Total unit keluar']===5, `Today keluar=${tr?tr['Total unit keluar']:'N/A'} (expected 5)`);
  const yr = rs.find(r=>r['Tanggal']===ddmmyyyy(yesterdayKey));
  assert(!!yr, `Has yesterday row (${ddmmyyyy(yesterdayKey)})`);
  assert(yr && yr['Total unit masuk']===3, `Yesterday masuk=${yr?yr['Total unit masuk']:'N/A'} (expected 3)`);
  assert(yr && yr['Total unit keluar']===8, `Yesterday keluar=${yr?yr['Total unit keluar']:'N/A'} (expected 8)`);
  assert(typeof (tr||{})['Total unit masuk']==='number', 'Masuk value is number (not text)');

  console.log('\n6. Sheet "Arsip":');
  const as = XLSX.utils.sheet_to_json(rb.Sheets['Arsip']);
  assert(as.length===1, `Arsip has ${as.length} rows (expected 1)`);
  assert(as[0]['Nama']==='Sarung Bantal Floral', `Name=${as[0]['Nama']} (expected Sarung Bantal Floral)`);
  assert(as[0]['Alasan']==='Stok habis', `Reason=${as[0]['Alasan']} (expected Stok habis)`);
  assert(as[0]['Tanggal diarsipkan'] && as[0]['Tanggal diarsipkan'].includes('/'), 'Archived date format correct');

  // Cleanup
  try { fs.unlinkSync(outPath); } catch(e) {}

  console.log(`\n=== Results: ${passed} passed, ${failed} failed ===`);
  process.exit(failed > 0 ? 1 : 0);
}

main().catch(e => { console.error(e); process.exit(1); });
