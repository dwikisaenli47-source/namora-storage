const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');
const fs = require('fs');

async function testTTS() {
  const tts = new MsEdgeTTS();
  await tts.setMetadata("id-ID-ArdiNeural", OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  console.log("TTS initialized for id-ID-ArdiNeural");
  
  const script = "Masih repot mencatat stok barang secara manual? Kenalkan NamoraStorage. Pantau stok, catat barang masuk dan keluar, lihat laporan harian, hingga unduh rekap Excel. Semua lebih teratur, lebih mudah dipantau. NamoraStorage. Saatnya kelola stok dengan lebih rapi.";
  
  const readable = tts.toStream(script);
  const out = fs.createWriteStream("test_vo.mp3");
  readable.pipe(out);
  out.on("finish", () => {
    console.log("Finished test_vo.mp3, size:", fs.statSync("test_vo.mp3").size);
  });
}

testTTS().catch(console.error);
