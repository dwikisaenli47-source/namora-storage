const fs = require('fs');
const path = require('path');

function createWavBuffer(sampleRate, channels, numFrames, writeSample) {
  const bytesPerSample = 2; // 16-bit
  const blockAlign = channels * bytesPerSample;
  const byteRate = sampleRate * blockAlign;
  const dataSize = numFrames * blockAlign;
  const buffer = Buffer.alloc(44 + dataSize);

  // RIFF header
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);

  // fmt chunk
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16); // chunk size
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(channels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(16, 34); // bits per sample

  // data chunk
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  let offset = 44;
  for (let i = 0; i < numFrames; i++) {
    const t = i / sampleRate;
    const [l, r] = writeSample(t, i);
    const intL = Math.max(-32768, Math.min(32767, Math.round(l * 32767)));
    buffer.writeInt16LE(intL, offset);
    offset += 2;
    if (channels === 2) {
      const intR = Math.max(-32768, Math.min(32767, Math.round(r * 32767)));
      buffer.writeInt16LE(intR, offset);
      offset += 2;
    }
  }

  return buffer;
}

// Generate SFX
const outDir = path.join(__dirname, 'audio_assets');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// 1. Whoosh: noise filtered with pitch sweep
{
  const duration = 0.5;
  const sr = 48000;
  const buf = createWavBuffer(sr, 2, Math.floor(duration * sr), (t) => {
    const p = t / duration;
    const env = Math.sin(p * Math.PI) ** 2;
    const freq = 200 + 1200 * Math.sin(p * Math.PI);
    const noise = (Math.random() * 2 - 1) * 0.4;
    const sine = Math.sin(2 * Math.PI * freq * t) * 0.3;
    const val = (noise + sine) * env * 0.8;
    return [val * (1 - p * 0.4), val * (0.6 + p * 0.4)];
  });
  fs.writeFileSync(path.join(outDir, 'sfx_whoosh.wav'), buf);
}

// 2. Paper shuffle: textured high-frequency noise bursts
{
  const duration = 0.8;
  const sr = 48000;
  const buf = createWavBuffer(sr, 2, Math.floor(duration * sr), (t) => {
    const mod = Math.sin(t * 45) * 0.5 + 0.5;
    const noise = (Math.random() * 2 - 1);
    const env = Math.exp(-t * 4) * (0.7 + 0.3 * mod);
    const val = noise * env * 0.4;
    return [val, val * 0.9];
  });
  fs.writeFileSync(path.join(outDir, 'sfx_paper.wav'), buf);
}

// 3. UI Click / Tap
{
  const duration = 0.08;
  const sr = 48000;
  const buf = createWavBuffer(sr, 2, Math.floor(duration * sr), (t) => {
    const env = Math.exp(-t * 90);
    const osc = Math.sin(2 * Math.PI * 1800 * t) + 0.5 * Math.sin(2 * Math.PI * 3600 * t);
    const val = osc * env * 0.7;
    return [val, val];
  });
  fs.writeFileSync(path.join(outDir, 'sfx_click.wav'), buf);
}

// 4. Pop / Card reveal
{
  const duration = 0.18;
  const sr = 48000;
  const buf = createWavBuffer(sr, 2, Math.floor(duration * sr), (t) => {
    const freq = 450 + 250 * Math.exp(-t * 30);
    const env = Math.exp(-t * 22);
    const val = Math.sin(2 * Math.PI * freq * t) * env * 0.75;
    return [val, val];
  });
  fs.writeFileSync(path.join(outDir, 'sfx_pop.wav'), buf);
}

// 5. Digital Tick
{
  const duration = 0.05;
  const sr = 48000;
  const buf = createWavBuffer(sr, 2, Math.floor(duration * sr), (t) => {
    const env = Math.exp(-t * 150);
    const val = Math.sin(2 * Math.PI * 2800 * t) * env * 0.6;
    return [val, val];
  });
  fs.writeFileSync(path.join(outDir, 'sfx_tick.wav'), buf);
}

// 6. Chime: crystalline bell chord
{
  const duration = 1.2;
  const sr = 48000;
  const freqs = [1046.5, 1318.5, 1567.98, 2093.0]; // C6, E6, G6, C7
  const buf = createWavBuffer(sr, 2, Math.floor(duration * sr), (t) => {
    let s = 0;
    freqs.forEach((f, idx) => {
      const decay = 3.5 + idx * 0.8;
      s += Math.sin(2 * Math.PI * f * t) * Math.exp(-t * decay) * 0.22;
    });
    return [s, s * 0.95];
  });
  fs.writeFileSync(path.join(outDir, 'sfx_chime.wav'), buf);
}

// 7. Soft Bass Impact / Boom
{
  const duration = 1.0;
  const sr = 48000;
  const buf = createWavBuffer(sr, 2, Math.floor(duration * sr), (t) => {
    const freq = 120 * Math.exp(-t * 6);
    const env = Math.exp(-t * 3.5);
    const sub = Math.sin(2 * Math.PI * freq * t) * env * 0.8;
    const click = (t < 0.01 ? (Math.random() * 2 - 1) * 0.3 : 0);
    const val = (sub + click) * 0.85;
    return [val, val];
  });
  fs.writeFileSync(path.join(outDir, 'sfx_impact.wav'), buf);
}

// 8. Electronic Corporate Background Music (30 seconds, 120 BPM, professional, modern, energic, light)
{
  const duration = 30.5;
  const sr = 48000;
  const bpm = 120;
  const beatLen = 60 / bpm; // 0.5s per beat
  
  // Chord progression: F#m7, Dmaj7, A, E (or in C: Am, F, C, G)
  // Let's use Eb maj / C min modern SaaS keys: C minor / Eb major:
  // Chords: Abmaj7 (Ab, C, Eb, G), Bb (Bb, D, F), Cm7 (C, Eb, G, Bb), Gm7 (G, Bb, D, F)
  const chordRoots = [207.65, 233.08, 261.63, 196.00]; // Ab3, Bb3, C4, G3
  
  const buf = createWavBuffer(sr, 2, Math.floor(duration * sr), (t) => {
    if (t > 30.0) {
      // fade out last 0.5s
      const fo = Math.max(0, 1 - (t - 30.0) / 0.5);
      return [0, 0];
    }
    
    const bar = Math.floor(t / (beatLen * 4));
    const beatInBar = (t / beatLen) % 4;
    const beat = Math.floor(t / beatLen);
    const timeInBeat = (t % beatLen);
    
    const chordIdx = bar % 4;
    const root = chordRoots[chordIdx];
    
    // 1. Kick (on beats 0, 1, 2, 3 - four on the floor, soft modern electronic pulse)
    let kick = 0;
    if (t >= 2.0 && t <= 29.0) { // drops in after 2s
      const kickFreq = 110 * Math.exp(-timeInBeat * 28);
      const kickEnv = Math.exp(-timeInBeat * 14);
      kick = Math.sin(2 * Math.PI * kickFreq * timeInBeat) * kickEnv * 0.35;
    }
    
    // 2. Crisp Hi-hat on 8th notes
    let hat = 0;
    if (t >= 4.0 && t <= 29.0) {
      const halfBeat = (t % (beatLen / 2));
      const hatEnv = Math.exp(-halfBeat * 45);
      hat = (Math.random() * 2 - 1) * hatEnv * 0.08;
    }
    
    // 3. Warm Pluck / Arpeggio (16th notes)
    const sixteenth = Math.floor((t % beatLen) / (beatLen / 4));
    const timeIn16th = (t % (beatLen / 4));
    const arpHarmonics = [1, 1.25, 1.5, 1.875, 2.0, 1.5, 1.25, 1.0];
    const harm = arpHarmonics[(beat * 4 + sixteenth) % arpHarmonics.length];
    const arpFreq = root * harm;
    const arpEnv = Math.exp(-timeIn16th * 18);
    const arp = Math.sin(2 * Math.PI * arpFreq * t) * arpEnv * 0.16;
    
    // 4. Warm Pad / Chords (gentle detuned saw/sine)
    const pad1 = Math.sin(2 * Math.PI * root * t);
    const pad2 = Math.sin(2 * Math.PI * root * 1.25 * t);
    const pad3 = Math.sin(2 * Math.PI * root * 1.5 * t);
    const pad = (pad1 + pad2 * 0.8 + pad3 * 0.6) * 0.08;
    
    // 5. Bassline (8th notes on offbeats)
    let bass = 0;
    if (t >= 3.0 && t <= 29.0) {
      const bassEnv = Math.exp(-timeInBeat * 7);
      bass = Math.sin(2 * Math.PI * (root * 0.5) * t) * bassEnv * 0.22;
    }
    
    // Master mix
    // Ducking / sidechain with kick
    const sidechain = 1.0 - kick * 0.4;
    const left = (pad * 0.8 + arp * 0.9 + bass) * sidechain + kick * 0.9 + hat * 0.7;
    const right = (pad * 0.8 + arp * 0.7 + bass) * sidechain + kick * 0.9 + hat * 0.9;
    
    // Overall track volume balancing so VO shines clearly over it
    const bgmGain = 0.28; // -11dB under VO
    return [left * bgmGain, right * bgmGain];
  });
  fs.writeFileSync(path.join(outDir, 'bgm_corporate.wav'), buf);
}

console.log('All audio assets and music generated in audio_assets!');
