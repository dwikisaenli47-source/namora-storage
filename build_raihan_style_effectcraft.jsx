// EffectCraft Motion Graphic Script — Raihan Visuals Style for NamoraStorage
// Master Composition: 1920 x 1080 (16:9), 30 fps, 16.4 seconds

(function() {
  writeLn("==================================================================");
  writeLn("  Building Raihan-Style Motion Graphic in EffectCraft");
  writeLn("==================================================================");

  // 1. Reset / Clean Project
  while (app.project.items.length > 0) {
    app.project.items[1].remove();
  }

  // 2. Create Master Composition
  var compName = "NamoraStorage_Raihan_Motion_Graphic";
  var compWidth = 1920;
  var compHeight = 1080;
  var compPixelAspect = 1.0;
  var compDuration = 16.4;
  var compFps = 30.0;

  var comp = app.project.items.addComp(compName, compWidth, compHeight, compPixelAspect, compDuration, compFps);
  writeLn("Created Master Comp: " + comp.name + " (" + comp.width + "x" + comp.height + ", " + comp.duration + "s @ " + comp.frameRate + "fps)");

  // 3. Add Base White Solid
  var bgSolid = comp.layers.addSolid([1.0, 1.0, 1.0], "Base_White_Solid", compWidth, compHeight, 1.0, compDuration);
  bgSolid.locked = true;

  // Helper function to import an asset
  function importAsset(filePath) {
    var f = new File(filePath);
    if (!f.exists) {
      writeLn("WARNING: File not found: " + filePath);
      return null;
    }
    var io = new ImportOptions(f);
    return app.project.importFile(io);
  }

  var basePath = "C:/Users/dwiki/Desktop/Namora-app/";
  var imgDir = basePath + "raihan_assets/";
  var audioDir = basePath + "audio_assets/";

  var easeIn = new KeyframeEase(0, 65);
  var easeOut = new KeyframeEase(0, 65);

  // 4. Scene Configuration
  var scenes = [
    // Scene 1: Question Hook "Masih repot kelola stok?" (0.0s - 1.8s)
    {
      file: "plate1_question.png",
      name: "01_Question_Hook",
      start: 0.0,
      end: 1.8,
      inFade: null,
      outFade: [1.6, 1.8],
      scaleKeys: [[0.0, [80, 80, 100]], [0.3, [103, 103, 100]], [0.5, [100, 100, 100]], [1.6, [100, 100, 100]], [1.8, [110, 110, 100]]]
    },
    // Scene 2: Meet NamoraStorage (1.8s - 3.8s)
    {
      file: "plate2_meet.png",
      name: "02_Meet_Reveal",
      start: 1.75,
      end: 3.8,
      inFade: [1.75, 1.9],
      outFade: [3.5, 3.8],
      scaleKeys: [[1.75, [85, 85, 100]], [2.0, [100, 100, 100]], [3.2, [100, 100, 100]], [3.8, [180, 180, 100]]] // Zoom-in punch through!
    },
    // Scene 3: Smartphone Showcase "Satu aplikasi, semua stok" (3.75s - 7.5s)
    {
      file: "plate4_phone_showcase.png",
      name: "03_Phone_Showcase",
      start: 3.75,
      end: 7.5,
      inFade: [3.75, 4.0],
      outFade: [7.2, 7.5],
      scaleKeys: [[3.75, [95, 95, 100]], [4.1, [100, 100, 100]], [7.2, [103, 103, 100]], [7.5, [110, 110, 100]]]
    },
    // Scene 4: Floating Search UI & Card Stack (7.45s - 11.2s)
    {
      file: "plate5_search_ui.png",
      name: "04_Search_Micro_UI",
      start: 7.45,
      end: 11.2,
      inFade: [7.45, 7.7],
      outFade: [10.9, 11.2],
      scaleKeys: [[7.45, [92, 92, 100]], [7.8, [100, 100, 100]], [10.9, [102, 102, 100]], [11.2, [108, 108, 100]]]
    },
    // Scene 5: Full Screen CTA Pill "Kelola Stok Sekarang ->" (11.15s - 12.8s)
    {
      file: "plate6_cta_pill.png",
      name: "05_CTA_Pill",
      start: 11.15,
      end: 12.8,
      inFade: [11.15, 11.3],
      outFade: [12.6, 12.8],
      scaleKeys: [[11.15, [85, 85, 100]], [11.35, [104, 104, 100]], [11.5, [100, 100, 100]], [12.2, [100, 100, 100]], [12.4, [92, 92, 100]], [12.6, [98, 98, 100]], [12.8, [105, 105, 100]]]
    },
    // Scene 6: Circle Arrow Morph (12.75s - 13.8s)
    {
      file: "plate7_cta_circle.png",
      name: "06_CTA_Circle_Morph",
      start: 12.75,
      end: 13.8,
      inFade: [12.75, 12.85],
      outFade: [13.6, 13.8],
      scaleKeys: [[12.75, [80, 80, 100]], [12.95, [100, 100, 100]], [13.5, [100, 100, 100]], [13.8, [220, 220, 100]]] // Punch through to white!
    },
    // Scene 7: Final Brand Logo & Outro Lockup (13.75s - 16.4s)
    {
      file: "plate8_final_logo.png",
      name: "07_Final_Logo_Outro",
      start: 13.75,
      end: 16.4,
      inFade: [13.75, 14.0],
      outFade: null,
      scaleKeys: [[13.75, [85, 85, 100]], [14.05, [103, 103, 100]], [14.2, [100, 100, 100]], [16.4, [102, 102, 100]]]
    }
  ];

  writeLn("\n=== Adding Visual Scene Layers ===");
  // Add from last to first so earlier scenes are higher in layer stack
  for (var i = scenes.length - 1; i >= 0; i--) {
    var sc = scenes[i];
    var footage = importAsset(imgDir + sc.file);
    if (!footage) continue;

    var layer = comp.layers.add(footage);
    layer.name = sc.name;
    layer.startTime = sc.start;
    layer.inPoint = sc.start;
    layer.outPoint = sc.end;

    // Center position
    layer.property("Transform").property("Position").setValue([compWidth / 2, compHeight / 2, 0]);

    // Scale animation with keyframes & easing
    var scaleProp = layer.property("Transform").property("Scale");
    for (var k = 0; k < sc.scaleKeys.length; k++) {
      var keyData = sc.scaleKeys[k];
      scaleProp.setValueAtTime(keyData[0], keyData[1]);
    }
    for (var ki = 1; ki <= scaleProp.numKeys; ki++) {
      scaleProp.setTemporalEaseAtKey(ki, [easeIn], [easeOut]);
    }

    // Opacity fades
    var opProp = layer.property("Transform").property("Opacity");
    if (sc.inFade) {
      opProp.setValueAtTime(sc.inFade[0], 0);
      opProp.setValueAtTime(sc.inFade[1], 100);
    } else {
      opProp.setValueAtTime(sc.start, 100);
    }

    if (sc.outFade) {
      opProp.setValueAtTime(sc.outFade[0], 100);
      opProp.setValueAtTime(sc.outFade[1], 0);
    }

    writeLn("Added " + sc.name + " (" + sc.start + "s - " + sc.end + "s)");
  }

  // 5. Add Reference Audio Soundtrack (Energetic Beat, 16.4s)
  writeLn("\n=== Adding Music & Soundtrack ===");
  var audioFootage = importAsset(basePath + "ref_audio.wav");
  if (audioFootage) {
    var audioLayer = comp.layers.add(audioFootage);
    audioLayer.name = "Soundtrack: Raihan Energetic Beat";
    audioLayer.startTime = 0.0;
    audioLayer.inPoint = 0.0;
    audioLayer.outPoint = 16.4;
    var audioProp = audioLayer.property("Audio").property("Audio Levels");
    audioProp.setValue([0.0, 0.0]); // Full punchy level
    writeLn("Added reference energetic soundtrack (16.4s).");
  }

  // 6. Add Snappy Sound Effects (SFX Cues)
  writeLn("\n=== Adding Snappy SFX Layers ===");
  var sfxCues = [
    { file: "sfx_pop.wav", time: 0.1, name: "SFX: Pop Hook Question", level: [-2, -2] },
    { file: "sfx_pop.wav", time: 1.8, name: "SFX: Pop Meet Reveal", level: [-1, -1] },
    { file: "sfx_whoosh.wav", time: 3.3, name: "SFX: Whoosh Zoom Punch", level: [0, 0] },
    { file: "sfx_whoosh.wav", time: 3.8, name: "SFX: Whoosh Green World", level: [-1, -1] },
    { file: "sfx_tick.wav", time: 5.0, name: "SFX: Tick 1 Phone", level: [-3, -3] },
    { file: "sfx_tick.wav", time: 5.5, name: "SFX: Tick 2 Phone", level: [-3, -3] },
    { file: "sfx_pop.wav", time: 7.5, name: "SFX: Pop Search UI", level: [-1, -1] },
    { file: "sfx_click.wav", time: 9.8, name: "SFX: Cursor Click Card", level: [+1, +1] },
    { file: "sfx_pop.wav", time: 11.2, name: "SFX: Pop Full CTA Pill", level: [0, 0] },
    { file: "sfx_click.wav", time: 12.2, name: "SFX: Pill Tap Click", level: [+1, +1] },
    { file: "sfx_whoosh.wav", time: 13.0, name: "SFX: Whoosh Circle Morph", level: [0, 0] },
    { file: "sfx_impact.wav", time: 13.8, name: "SFX: Brand Impact Outro", level: [+2, +2] },
    { file: "sfx_chime.wav", time: 14.5, name: "SFX: Chime Shine", level: [-1, -1] }
  ];

  for (var s = 0; s < sfxCues.length; s++) {
    var cue = sfxCues[s];
    var sfxAsset = importAsset(audioDir + cue.file);
    if (sfxAsset) {
      var sfxLayer = comp.layers.add(sfxAsset);
      sfxLayer.name = cue.name;
      sfxLayer.startTime = cue.time;
      sfxLayer.inPoint = cue.time;
      sfxLayer.outPoint = cue.time + sfxAsset.duration;
      var sfxAudio = sfxLayer.property("Audio").property("Audio Levels");
      sfxAudio.setValue(cue.level);
    }
  }
  writeLn("Added " + sfxCues.length + " snappy SFX cues.");

  writeLn("\n==================================================================");
  writeLn("  Raihan-Style Motion Graphic Composition Built Successfully!");
  writeLn("==================================================================");
})();
