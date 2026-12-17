const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');
const fs = require('fs');

async function testTTS() {
  if (!fs.existsSync('./vo_out')) fs.mkdirSync('./vo_out');
  const tts = new MsEdgeTTS();
  await tts.setMetadata("id-ID-ArdiNeural", OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const res = await tts.toFile("./vo_out", "Masih repot mencatat stok barang secara manual?");
  console.log("Success! Result:", res);
  console.log("Files in vo_out:", fs.readdirSync("./vo_out"));
  tts.close();
}

testTTS().catch(console.error);
