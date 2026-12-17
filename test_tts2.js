const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');
const fs = require('fs');

async function testTTS() {
  const tts = new MsEdgeTTS();
  await tts.setMetadata("id-ID-ArdiNeural", OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  console.log("TTS initialized for id-ID-ArdiNeural");
  
  const script = "Masih repot mencatat stok barang secara manual?";
  const res = await tts.toFile("test_vo.mp3", script);
  console.log("Result:", res, "File exists:", fs.existsSync("test_vo.mp3"), "Size:", fs.statSync("test_vo.mp3").size);
  tts.close();
}

testTTS().catch(console.error);
