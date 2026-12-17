const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');
const fs = require('fs');
const path = require('path');

const voDir = path.join(__dirname, 'audio_assets');
if (!fs.existsSync(voDir)) fs.mkdirSync(voDir, { recursive: true });

const scenes = [
  { id: 'vo_s1', text: 'Masih repot mencatat stok barang secara manual?' },
  { id: 'vo_s2', text: 'Kenalkan NamoraStorage.' },
  { id: 'vo_s3', text: 'Pantau stok dengan lebih mudah,' },
  { id: 'vo_s4', text: 'catat barang masuk dan keluar,' },
  { id: 'vo_s5', text: 'lihat laporan harian, hingga unduh rekap Excel.' },
  { id: 'vo_s6', text: 'Semua lebih teratur, lebih mudah dipantau.' },
  { id: 'vo_s7', text: 'NamoraStorage. Saatnya kelola stok dengan lebih rapi.' }
];

async function generateAllVO() {
  const tts = new MsEdgeTTS();
  await tts.setMetadata("id-ID-ArdiNeural", OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
  
  for (const s of scenes) {
    const subDir = path.join(voDir, s.id);
    if (!fs.existsSync(subDir)) fs.mkdirSync(subDir, { recursive: true });
    await tts.toFile(subDir, s.text);
    const generated = path.join(subDir, 'audio.mp3');
    const finalPath = path.join(voDir, `${s.id}.mp3`);
    fs.copyFileSync(generated, finalPath);
    console.log(`Generated ${s.id}.mp3: "${s.text}"`);
  }
  tts.close();
  console.log('All VO files generated successfully!');
}

generateAllVO().catch(console.error);
