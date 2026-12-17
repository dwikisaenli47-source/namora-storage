const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');

async function checkVoices() {
  const tts = new MsEdgeTTS();
  const voices = await tts.getVoices();
  const idVoices = voices.filter(v => v.Locale.startsWith('id-'));
  console.log('Indonesian voices available:', idVoices.map(v => ({ name: v.Name, shortName: v.ShortName, gender: v.Gender })));
}

checkVoices().catch(console.error);
