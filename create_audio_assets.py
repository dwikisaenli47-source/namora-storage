import os, sys, math, asyncio
import numpy as np
import soundfile as sf
import torchaudio
import edge_tts

AUDIO_DIR = r"C:\Users\dwiki\Desktop\NamoraStorage_Advertisement\Assets\audio"
os.makedirs(AUDIO_DIR, exist_ok=True)

SR = 48000

# ----------------- 1. GENERATE VOICE OVER -----------------
vo_lines = [
    ("vo_01", "Masih kesulitan mengelola stok barang?"),
    ("vo_02", "Kenalkan Namora Storage. Solusi praktis untuk kelola stok barang."),
    ("vo_03", "Semua stok tersusun dalam satu tampilan."),
    ("vo_04", "Pantau jumlah stok dan data setiap barang lebih terorganisir."),
    ("vo_05", "Catat barang masuk dan keluar cukup dengan foto."),
    ("vo_06", "Lihat detail barang serta riwayat transaksi secara real-time."),
    ("vo_07", "Pantau aktivitas stok melalui grafik dan tabel yang jelas."),
    ("vo_08", "Simpan barang dalam arsip dan jangan lewatkan pengingat harian."),
    ("vo_09", "Namora Storage. Kelola stok lebih mudah dan lebih teratur.")
]

async def generate_vo():
    print("Generating VO lines with edge-tts...")
    for tag, text in vo_lines:
        mp3_path = os.path.join(AUDIO_DIR, f"{tag}.mp3")
        wav_path = os.path.join(AUDIO_DIR, f"{tag}.wav")
        comm = edge_tts.Communicate(text, "id-ID-ArdiNeural", rate="+6%", pitch="+0Hz")
        await comm.save(mp3_path)
        
        # Load and resample to 48kHz stereo
        wf, sr = torchaudio.load(mp3_path)
        if sr != SR:
            resampler = torchaudio.transforms.Resample(sr, SR)
            wf = resampler(wf)
        if wf.shape[0] == 1:
            wf = wf.repeat(2, 1) # stereo
        
        torchaudio.save(wav_path, wf, SR)
        os.remove(mp3_path)
        print(f"Generated {tag}.wav (dur: {wf.shape[1]/SR:.2f}s)")

# ----------------- 2. SYNTHESIZE HIGH-QUALITY SFX -----------------
def create_whoosh(filename, duration=0.6, fast=False):
    t = np.linspace(0, duration, int(SR * duration))
    # Filtered white noise with frequency sweep
    noise = np.random.uniform(-1, 1, len(t))
    envelope = np.sin(np.pi * (t / duration)) ** (4.0 if fast else 2.5)
    
    # Pitch bend / carrier
    f_start, f_end = (800, 150) if fast else (1200, 180)
    freq = np.linspace(f_start, f_end, len(t))
    sweep = np.sin(2 * np.pi * np.cumsum(freq) / SR)
    
    audio = (0.7 * noise + 0.3 * sweep) * envelope
    # stereo panning
    pan_l = np.linspace(0.8, 0.2, len(t))
    pan_r = np.linspace(0.2, 0.8, len(t))
    stereo = np.column_stack([audio * pan_l, audio * pan_r])
    sf.write(os.path.join(AUDIO_DIR, filename), stereo, SR)
    print(f"Created {filename}")

def create_pop(filename, duration=0.15):
    t = np.linspace(0, duration, int(SR * duration))
    # Quick sine pitch drop 600Hz -> 150Hz
    freq = np.geomspace(650, 160, len(t))
    env = np.exp(-t * 35)
    wave = np.sin(2 * np.pi * np.cumsum(freq) / SR) * env
    stereo = np.column_stack([wave * 0.7, wave * 0.7])
    sf.write(os.path.join(AUDIO_DIR, filename), stereo, SR)
    print(f"Created {filename}")

def create_shutter(filename, duration=0.25):
    t = np.linspace(0, duration, int(SR * duration))
    # Two crisp clicks: mirror up and shutter curtain
    click1 = np.zeros_like(t)
    click2 = np.zeros_like(t)
    
    idx1 = 0
    idx2 = int(0.06 * SR)
    len_c = int(0.03 * SR)
    
    tc = np.linspace(0, 0.03, len_c)
    burst1 = np.random.uniform(-1, 1, len_c) * np.exp(-tc * 150) * np.sin(2 * np.pi * 3200 * tc)
    burst2 = np.random.uniform(-1, 1, len_c) * np.exp(-tc * 120) * np.sin(2 * np.pi * 2400 * tc)
    
    click1[idx1:idx1+len_c] = burst1 * 0.8
    click2[idx2:idx2+len_c] = burst2 * 0.9
    wave = click1 + click2
    stereo = np.column_stack([wave, wave])
    sf.write(os.path.join(AUDIO_DIR, filename), stereo, SR)
    print(f"Created {filename}")

def create_chime(filename, duration=1.2):
    t = np.linspace(0, duration, int(SR * duration))
    # Bell harmonics: 880, 1320, 1760, 2640 Hz
    h1 = np.sin(2 * np.pi * 880 * t) * np.exp(-t * 3.5)
    h2 = 0.6 * np.sin(2 * np.pi * 1320 * t) * np.exp(-t * 4.5)
    h3 = 0.4 * np.sin(2 * np.pi * 1760 * t) * np.exp(-t * 6.0)
    h4 = 0.2 * np.sin(2 * np.pi * 2640 * t) * np.exp(-t * 8.0)
    wave = (h1 + h2 + h3 + h4) * 0.35
    stereo = np.column_stack([wave * 0.9, wave * 0.8])
    sf.write(os.path.join(AUDIO_DIR, filename), stereo, SR)
    print(f"Created {filename}")

def create_sub_impact(filename, duration=1.5):
    t = np.linspace(0, duration, int(SR * duration))
    # Sub bass sweep 120Hz -> 42Hz + initial punch
    freq = np.geomspace(120, 42, len(t))
    env = np.exp(-t * 2.8)
    sub = np.sin(2 * np.pi * np.cumsum(freq) / SR) * env
    # Punch transient
    punch_t = t[:int(0.04*SR)]
    punch = np.zeros_like(t)
    punch[:len(punch_t)] = np.sin(2 * np.pi * 150 * punch_t) * np.exp(-punch_t * 80)
    wave = np.tanh(sub * 0.85 + punch * 0.3) * 0.8
    stereo = np.column_stack([wave, wave])
    sf.write(os.path.join(AUDIO_DIR, filename), stereo, SR)
    print(f"Created {filename}")

def create_digital_pulse(filename, duration=0.25):
    t = np.linspace(0, duration, int(SR * duration))
    wave = (np.sin(2 * np.pi * 1200 * t) + 0.5 * np.sin(2 * np.pi * 2400 * t)) * np.exp(-t * 25)
    stereo = np.column_stack([wave * 0.3, wave * 0.4])
    sf.write(os.path.join(AUDIO_DIR, filename), stereo, SR)
    print(f"Created {filename}")

# ----------------- 3. SYNTHESIZE FULL 45s ELECTRONIC BGM -----------------
def generate_music_track(filename, total_dur=45.0):
    total_samples = int(SR * total_dur)
    t = np.linspace(0, total_dur, total_samples)
    
    bpm = 124
    beat_dur = 60.0 / bpm # ~0.4838s
    
    left = np.zeros(total_samples)
    right = np.zeros(total_samples)
    
    # 1. Opening Drone & Riser (0 to 4s)
    intro_mask = (t < 4.5)
    t_intro = t[intro_mask]
    drone = (np.sin(2 * np.pi * 55 * t_intro) + 0.3 * np.sin(2 * np.pi * 110 * t_intro)) * np.linspace(0.1, 0.4, len(t_intro))
    riser = np.sin(2 * np.pi * np.cumsum(np.geomspace(100, 1400, len(t_intro))) / SR) * np.linspace(0.01, 0.35, len(t_intro))
    left[intro_mask] += (drone + riser) * 0.6
    right[intro_mask] += (drone + riser * 0.9) * 0.6
    
    # 2. Main Tech Beat (4s to 42s)
    # 124 BPM grid
    start_beat = int(4.0 / beat_dur)
    end_beat = int(42.0 / beat_dur)
    
    # Bass notes sequence (F minor: F1, Ab1, Eb1, C1)
    bass_notes = [43.65, 43.65, 51.91, 38.89] # Hz
    
    for b in range(start_beat, end_beat):
        beat_t = b * beat_dur
        s_idx = int(beat_t * SR)
        
        # Kick on every beat (4/4)
        k_dur = 0.22
        k_len = int(k_dur * SR)
        if s_idx + k_len < total_samples:
            tk = np.linspace(0, k_dur, k_len)
            k_freq = np.geomspace(140, 48, k_len)
            kick = np.sin(2 * np.pi * np.cumsum(k_freq) / SR) * np.exp(-tk * 18) * 0.75
            left[s_idx:s_idx+k_len] += kick
            right[s_idx:s_idx+k_len] += kick
            
        # Snare / Clap on beats 2 and 4
        if b % 2 == 1:
            sn_dur = 0.2
            sn_len = int(sn_dur * SR)
            if s_idx + sn_len < total_samples:
                tsn = np.linspace(0, sn_dur, sn_len)
                sn_noise = np.random.uniform(-1, 1, sn_len) * np.exp(-tsn * 22) * 0.4
                sn_tone = np.sin(2 * np.pi * 220 * tsn) * np.exp(-tsn * 35) * 0.3
                snare = sn_noise + sn_tone
                left[s_idx:s_idx+sn_len] += snare * 0.8
                right[s_idx:s_idx+sn_len] += snare * 0.85
                
        # Hi-hat on 8th notes
        for sub in [0, 0.5]:
            hh_t = beat_t + sub * beat_dur
            hh_idx = int(hh_t * SR)
            hh_dur = 0.04
            hh_len = int(hh_dur * SR)
            if hh_idx + hh_len < total_samples:
                thh = np.linspace(0, hh_dur, hh_len)
                hh = np.random.uniform(-1, 1, hh_len) * np.exp(-thh * 90) * 0.18
                left[hh_idx:hh_idx+hh_len] += hh * (0.8 if sub==0 else 0.6)
                right[hh_idx:hh_idx+hh_len] += hh * (0.6 if sub==0 else 0.8)
                
        # Driving Synth Pluck / Arp (16th notes)
        note_idx = (b // 4) % len(bass_notes)
        root_f = bass_notes[note_idx] * 4 # pluck register
        chord = [root_f, root_f * 1.2, root_f * 1.5, root_f * 1.8]
        
        for p in range(4):
            p_t = beat_t + p * (beat_dur / 4.0)
            p_idx = int(p_t * SR)
            p_dur = 0.12
            p_len = int(p_dur * SR)
            if p_idx + p_len < total_samples:
                tp = np.linspace(0, p_dur, p_len)
                pf = chord[p % len(chord)]
                # Saw-like pluck
                pluck = (np.sin(2*np.pi*pf*tp) + 0.4*np.sin(4*np.pi*pf*tp) + 0.2*np.sin(6*np.pi*pf*tp)) * np.exp(-tp * 24) * 0.22
                pan = 0.3 + 0.4 * (p / 3.0)
                left[p_idx:p_idx+p_len] += pluck * (1 - pan)
                right[p_idx:p_idx+p_len] += pluck * pan

    # 3. Outro Chord & Tail (40s to 45s)
    outro_mask = (t >= 40.0)
    t_out = t[outro_mask] - 40.0
    out_chord = (np.sin(2*np.pi*174.61*t_out) + 0.6*np.sin(2*np.pi*220.0*t_out) + 0.4*np.sin(2*np.pi*261.63*t_out)) * np.linspace(0.4, 0, len(t_out))
    left[outro_mask] += out_chord * 0.4
    right[outro_mask] += out_chord * 0.4

    # Master limiter & gentle compression
    left = np.tanh(left * 0.9) * 0.8
    right = np.tanh(right * 0.9) * 0.8
    
    music = np.column_stack([left, right])
    sf.write(os.path.join(AUDIO_DIR, filename), music, SR)
    print(f"Created music track {filename} (dur: {total_dur}s)")

# ----------------- 4. COMBINE MASTER SOUNDTRACK -----------------
def create_master_soundtrack():
    print("Assembling master soundtrack with VO, SFX, and BGM ducking...")
    total_samples = int(SR * 45.0)
    master_l = np.zeros(total_samples)
    master_r = np.zeros(total_samples)
    
    # Load BGM
    bgm, _ = sf.read(os.path.join(AUDIO_DIR, "bgm_futuristic.wav"))
    
    # VO timings aligned to scenes:
    # Scene 1: 0 - 4s -> VO at 0.8s
    # Scene 2: 4 - 8s -> VO at 4.4s
    # Scene 3: 8 - 13s -> VO at 8.5s
    # Scene 4: 13 - 18s -> VO at 13.5s
    # Scene 5: 18 - 25s -> VO at 18.5s
    # Scene 6: 25 - 29s -> VO at 25.4s
    # Scene 7: 29 - 34s -> VO at 29.5s
    # Scene 8: 34 - 38s -> VO at 34.4s
    # Scene 9: 38 - 45s -> VO at 38.8s
    vo_schedule = [
        ("vo_01.wav", 0.8),
        ("vo_02.wav", 4.3),
        ("vo_03.wav", 8.4),
        ("vo_04.wav", 13.4),
        ("vo_05.wav", 18.5),
        ("vo_06.wav", 25.3),
        ("vo_07.wav", 29.4),
        ("vo_08.wav", 34.3),
        ("vo_09.wav", 38.8),
    ]
    
    # Build ducking curve for BGM
    duck_curve = np.ones(total_samples)
    vo_track_l = np.zeros(total_samples)
    vo_track_r = np.zeros(total_samples)
    
    for wav_name, start_sec in vo_schedule:
        vo_data, _ = sf.read(os.path.join(AUDIO_DIR, wav_name))
        start_idx = int(start_sec * SR)
        end_idx = min(total_samples, start_idx + len(vo_data))
        length = end_idx - start_idx
        
        vo_track_l[start_idx:end_idx] += vo_data[:length, 0] * 1.05
        vo_track_r[start_idx:end_idx] += vo_data[:length, 1] * 1.05
        
        # Duck BGM to 30% during VO with smooth attack/release
        att = int(0.2 * SR)
        rel = int(0.3 * SR)
        d_start = max(0, start_idx - att)
        d_end = min(total_samples, end_idx + rel)
        duck_curve[d_start:start_idx] *= np.linspace(1.0, 0.32, start_idx - d_start)
        duck_curve[start_idx:end_idx] = 0.32
        duck_curve[end_idx:d_end] *= np.linspace(0.32, 1.0, d_end - end_idx)
        
    # SFX Schedule
    sfx_schedule = [
        ("sfx_whoosh.wav", 0.2, 0.4),
        ("sfx_impact.wav", 4.0, 0.7),
        ("sfx_whoosh_fast.wav", 8.0, 0.4),
        ("sfx_pop.wav", 9.2, 0.5),
        ("sfx_pop.wav", 10.4, 0.5),
        ("sfx_whoosh.wav", 13.0, 0.4),
        ("sfx_digital_pulse.wav", 15.0, 0.4),
        ("sfx_whoosh.wav", 18.0, 0.5),
        ("sfx_camera_shutter.wav", 19.8, 0.7),
        ("sfx_pop.wav", 22.0, 0.5),
        ("sfx_whoosh_fast.wav", 25.0, 0.4),
        ("sfx_whoosh.wav", 29.0, 0.4),
        ("sfx_whoosh_fast.wav", 34.0, 0.4),
        ("sfx_chime.wav", 36.0, 0.6),
        ("sfx_impact.wav", 38.0, 0.8),
        ("sfx_whoosh.wav", 38.2, 0.5),
        ("sfx_chime.wav", 41.5, 0.4)
    ]
    
    sfx_track_l = np.zeros(total_samples)
    sfx_track_r = np.zeros(total_samples)
    
    for sfx_name, start_sec, vol in sfx_schedule:
        sfx_data, _ = sf.read(os.path.join(AUDIO_DIR, sfx_name))
        start_idx = int(start_sec * SR)
        end_idx = min(total_samples, start_idx + len(sfx_data))
        length = end_idx - start_idx
        sfx_track_l[start_idx:end_idx] += sfx_data[:length, 0] * vol
        sfx_track_r[start_idx:end_idx] += sfx_data[:length, 1] * vol
        
    # Mix BGM + SFX + VO
    master_l = bgm[:total_samples, 0] * duck_curve * 0.7 + sfx_track_l + vo_track_l
    master_r = bgm[:total_samples, 1] * duck_curve * 0.7 + sfx_track_r + vo_track_r
    
    # Master limiter
    master_l = np.tanh(master_l * 0.95) * 0.92
    master_r = np.tanh(master_r * 0.95) * 0.92
    
    master = np.column_stack([master_l, master_r])
    out_master_path = os.path.join(AUDIO_DIR, "master_audio_track.wav")
    sf.write(out_master_path, master, SR)
    print(f"Master soundtrack written to {out_master_path}")

async def main():
    await generate_vo()
    create_whoosh("sfx_whoosh.wav", duration=0.7, fast=False)
    create_whoosh("sfx_whoosh_fast.wav", duration=0.35, fast=True)
    create_pop("sfx_pop.wav")
    create_shutter("sfx_camera_shutter.wav")
    create_chime("sfx_chime.wav")
    create_sub_impact("sfx_impact.wav")
    create_digital_pulse("sfx_digital_pulse.wav")
    generate_music_track("bgm_futuristic.wav", total_dur=45.0)
    create_master_soundtrack()

if __name__ == "__main__":
    asyncio.run(main())
