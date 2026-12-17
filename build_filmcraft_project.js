const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const cli = `"C:\\Program Files\\FilmCraft\\filmcraft-cli.exe"`;
const projPath = path.resolve('NamoraStorage_Ad.fcproj');
const TICKS_PER_SEC = 254016000000;

function runCmd(args, print = false) {
  const cmd = `${cli} --project "${projPath}" --save ${args}`;
  if (print) console.log('>', cmd);
  const out = execSync(cmd, { encoding: 'utf8' });
  return out.trim();
}

async function build() {
  console.log('=== Step 1: Initializing FilmCraft Project ===');
  if (fs.existsSync(projPath)) fs.unlinkSync(projPath);
  
  // Create project
  execSync(`${cli} --save-as "${projPath}" exec file.newProject name=NamoraStorage_Ad`, { encoding: 'utf8' });
  console.log('Project created at', projPath);

  // Create Sequence: 1080x1920, 30fps, 5 video tracks, 3 audio tracks
  const seqRes = JSON.parse(runCmd(`exec file.newSequence name=NamoraStorage_Ad_Vertical width=1080 height=1920 fps=30 video=5 audio=3`));
  const seqId = seqRes.sequence;
  console.log('Sequence created, ID:', seqId);

  // Set sequence track names
  runCmd(`exec timeline.setTrack track=V1 name="Main Visuals"`);
  runCmd(`exec timeline.setTrack track=V2 name="Overlays & Badges"`);
  runCmd(`exec timeline.setTrack track=A1 name="Voice Over (Indonesian)"`);
  runCmd(`exec timeline.setTrack track=A2 name="Background Music" volumeDb=-10.0`);
  runCmd(`exec timeline.setTrack track=A3 name="Sound Effects (SFX)" volumeDb=-2.0`);

  console.log('=== Step 2: Importing All Media Assets ===');
  const videoDir = path.resolve('video_assets');
  const audioDir = path.resolve('audio_assets');

  const mediaFiles = [
    // Visual plates
    path.join(videoDir, 'scene1_problem.png'),
    path.join(videoDir, 'scene2_solution.png'),
    path.join(videoDir, 'scene3_dashboard.png'),
    path.join(videoDir, 'scene4_items.png'),
    path.join(videoDir, 'scene5_report_excel.png'),
    path.join(videoDir, 'scene6_reminder.png'),
    path.join(videoDir, 'scene7_brand_cta.png'),
    // Voice overs
    path.join(audioDir, 'vo_s1.mp3'),
    path.join(audioDir, 'vo_s2.mp3'),
    path.join(audioDir, 'vo_s3.mp3'),
    path.join(audioDir, 'vo_s4.mp3'),
    path.join(audioDir, 'vo_s5.mp3'),
    path.join(audioDir, 'vo_s6.mp3'),
    path.join(audioDir, 'vo_s7.mp3'),
    // BGM & SFX
    path.join(audioDir, 'bgm_corporate.wav'),
    path.join(audioDir, 'sfx_paper.wav'),
    path.join(audioDir, 'sfx_whoosh.wav'),
    path.join(audioDir, 'sfx_pop.wav'),
    path.join(audioDir, 'sfx_click.wav'),
    path.join(audioDir, 'sfx_tick.wav'),
    path.join(audioDir, 'sfx_chime.wav'),
    path.join(audioDir, 'sfx_impact.wav')
  ];

  const itemMap = {};
  for (const f of mediaFiles) {
    const bn = path.basename(f);
    const impRes = JSON.parse(runCmd(`import "${f}"`));
    itemMap[bn] = impRes.items[0];
    console.log(`Imported ${bn} -> item ID ${itemMap[bn]}`);
  }

  console.log('=== Step 3: Placing Video Scenes on V1 ===');
  const scenes = [
    { file: 'scene1_problem.png', start: 0.0, dur: 4.0 },
    { file: 'scene2_solution.png', start: 4.0, dur: 3.0 },
    { file: 'scene3_dashboard.png', start: 7.0, dur: 5.0 },
    { file: 'scene4_items.png', start: 12.0, dur: 5.0 },
    { file: 'scene5_report_excel.png', start: 17.0, dur: 6.0 },
    { file: 'scene6_reminder.png', start: 23.0, dur: 3.0 },
    { file: 'scene7_brand_cta.png', start: 26.0, dur: 4.0 }
  ];

  const videoClips = [];
  for (const s of scenes) {
    const itemId = itemMap[s.file];
    const durTicks = Math.round(s.dur * TICKS_PER_SEC);
    const timeTicks = Math.round(s.start * TICKS_PER_SEC);
    const placeRes = JSON.parse(runCmd(`exec timeline.place item=${itemId} track=V1 seconds=${s.start} duration=${durTicks} insert=false`));
    const clipId = placeRes.clips[0];
    videoClips.push({ ...s, clipId, durTicks, timeTicks });
    console.log(`Placed ${s.file} on V1 at ${s.start}s (clip ID ${clipId})`);
  }

  console.log('=== Step 4: Adding Keyframed Motion to Scenes ===');
  for (let i = 0; i < videoClips.length; i++) {
    const vc = videoClips[i];
    // Dynamic scale drift
    let startScale = 100.0;
    let endScale = 105.0;
    if (i === 1) { startScale = 96.0; endScale = 102.0; } // S2 phone reveals
    if (i === 2) { startScale = 100.0; endScale = 108.0; } // S3 push-in
    if (i === 4) { startScale = 100.0; endScale = 106.0; } // S5 push-in
    if (i === 6) { startScale = 106.0; endScale = 100.0; } // S7 pull-out

    runCmd(`exec effects.setParam clip=${vc.clipId} effect=motion param=scale value=${startScale} keyframe=true time=${vc.timeTicks}`);
    runCmd(`exec effects.setParam clip=${vc.clipId} effect=motion param=scale value=${endScale} keyframe=true time=${vc.timeTicks + vc.durTicks}`);
    runCmd(`exec effects.setInterpolation clip=${vc.clipId} effect=motion param=scale mediaTime=0 interpolation=easeOut`);
  }

  console.log('=== Step 5: Applying Video Transitions ===');
  // Add cross dissolves between scene clips
  for (let i = 0; i < videoClips.length; i++) {
    const vc = videoClips[i];
    if (i > 0) {
      try {
        runCmd(`exec sequence.applyVideoTransition clip=${vc.clipId} effect=cross_dissolve frames=12 edge=in`);
        console.log(`Applied cross_dissolve to clip ${vc.clipId} (in edge)`);
      } catch (e) {
        console.log(`Note on transition for clip ${vc.clipId}:`, e.message.slice(0, 80));
      }
    }
  }

  console.log('=== Step 6: Placing Voice Over Clips on A1 ===');
  const voCues = [
    { file: 'vo_s1.mp3', time: 0.5 },
    { file: 'vo_s2.mp3', time: 4.2 },
    { file: 'vo_s3.mp3', time: 7.4 },
    { file: 'vo_s4.mp3', time: 12.3 },
    { file: 'vo_s5.mp3', time: 17.4 },
    { file: 'vo_s6.mp3', time: 22.8 },
    { file: 'vo_s7.mp3', time: 25.2 }
  ];

  for (const vo of voCues) {
    const itemId = itemMap[vo.file];
    const placeRes = JSON.parse(runCmd(`exec timeline.place item=${itemId} audioTrack=A1 video=false audio=true seconds=${vo.time} insert=false`));
    console.log(`Placed ${vo.file} on A1 at ${vo.time}s`);
  }

  console.log('=== Step 7: Placing Background Music on A2 ===');
  const bgmItemId = itemMap['bgm_corporate.wav'];
  runCmd(`exec timeline.place item=${bgmItemId} audioTrack=A2 video=false audio=true seconds=0.0 insert=false`);
  console.log('Placed bgm_corporate.wav on A2 at 0.0s');

  console.log('=== Step 8: Placing SFX on A3 ===');
  const sfxCues = [
    { file: 'sfx_paper.wav', time: 0.5 },
    { file: 'sfx_whoosh.wav', time: 3.8 },
    { file: 'sfx_pop.wav', time: 4.3 },
    { file: 'sfx_pop.wav', time: 7.2 },
    { file: 'sfx_tick.wav', time: 8.0 },
    { file: 'sfx_tick.wav', time: 8.5 },
    { file: 'sfx_click.wav', time: 13.8 },
    { file: 'sfx_pop.wav', time: 14.2 },
    { file: 'sfx_whoosh.wav', time: 17.0 },
    { file: 'sfx_chime.wav', time: 18.5 },
    { file: 'sfx_chime.wav', time: 23.0 },
    { file: 'sfx_impact.wav', time: 26.2 },
    { file: 'sfx_pop.wav', time: 28.0 }
  ];

  for (const sfx of sfxCues) {
    const itemId = itemMap[sfx.file];
    runCmd(`exec timeline.place item=${itemId} audioTrack=A3 video=false audio=true seconds=${sfx.time} insert=false`);
    console.log(`Placed ${sfx.file} on A3 at ${sfx.time}s`);
  }

  console.log('=== Step 9: Finalizing Project Settings & Sequence ===');
  // Set playhead to sequence start
  runCmd(`exec playhead.start`);
  console.log('Project built and saved to:', projPath);

  console.log('=== Step 10: Exporting 30s Master Video ===');
  const outVideo = path.resolve('NamoraStorage_Motion_Graphic_Ad_30s.mp4');
  console.log('Rendering to:', outVideo);
  const expCmd = `${cli} --project "${projPath}" export "${outVideo}" --allow-offline`;
  console.log('Executing export command:', expCmd);
  const expOut = execSync(expCmd, { encoding: 'utf8' });
  console.log(expOut);
  console.log('Export finished! Video size:', fs.statSync(outVideo).size, 'bytes');
}

build().catch(console.error);
