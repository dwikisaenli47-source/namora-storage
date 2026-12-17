// EffectCraft JSX Build Script: NamoraStorage Motion Graphic Advertising (30 Seconds)
// Resolution: 1080 x 1920 (9:16 vertical), 30 fps

(function() {
  writeLn("=================================================");
  writeLn("  Building NamoraStorage Motion Graphic in EffectCraft");
  writeLn("=================================================");

  // 0. Clean any existing items in the project
  while (app.project.items.length > 0) {
    app.project.items[1].remove();
  }

  // 1. Create Master Composition
  var compName = "NamoraStorage_Motion_Graphic_Ad_30s";
  var compWidth = 1080;
  var compHeight = 1920;
  var compPixelAspect = 1.0;
  var compDuration = 30.0;
  var compFps = 30.0;

  var comp = app.project.items.addComp(compName, compWidth, compHeight, compPixelAspect, compDuration, compFps);
  writeLn("Created Comp: " + comp.name + " (" + comp.width + "x" + comp.height + ", " + comp.duration + "s @ " + comp.frameRate + "fps)");

  // 2. Add Base Background Solid (Pale Green-Grey: #EDEFE8)
  var bgSolid = comp.layers.addSolid([0.93, 0.94, 0.91], "Base_Background", compWidth, compHeight, 1.0, compDuration);
  bgSolid.locked = true;
  writeLn("Added background solid: " + bgSolid.name);

  // Helper function to import a file
  function importAsset(filePath) {
    var f = new File(filePath);
    if (!f.exists) {
      writeLn("WARNING: File not found: " + filePath);
      return null;
    }
    var io = new ImportOptions(f);
    return app.project.importFile(io);
  }

  // Paths
  var basePath = "C:/Users/dwiki/Desktop/Namora-app/";
  var videoDir = basePath + "video_assets/";
  var audioDir = basePath + "audio_assets/";

  // 3. Define the 7 Visual Scenes
  var sceneConfigs = [
    {
      file: "scene1_problem.png",
      name: "Scene 1: The Problem",
      start: 0.0,
      end: 4.2,
      fadeInStart: null,
      fadeInEnd: null,
      fadeOutStart: 3.7,
      fadeOutEnd: 4.2,
      startScale: [100, 100, 100],
      endScale: [105, 105, 100]
    },
    {
      file: "scene2_solution.png",
      name: "Scene 2: Reveal Solution",
      start: 3.7,
      end: 7.2,
      fadeInStart: 3.7,
      fadeInEnd: 4.2,
      fadeOutStart: 6.7,
      fadeOutEnd: 7.2,
      startScale: [96, 96, 100],
      endScale: [102, 102, 100]
    },
    {
      file: "scene3_dashboard.png",
      name: "Scene 3: Smart Stock Dashboard",
      start: 6.7,
      end: 12.2,
      fadeInStart: 6.7,
      fadeInEnd: 7.2,
      fadeOutStart: 11.7,
      fadeOutEnd: 12.2,
      startScale: [100, 100, 100],
      endScale: [108, 108, 100]
    },
    {
      file: "scene4_items.png",
      name: "Scene 4: Stock Management",
      start: 11.7,
      end: 17.2,
      fadeInStart: 11.7,
      fadeInEnd: 12.2,
      fadeOutStart: 16.7,
      fadeOutEnd: 17.2,
      startScale: [100, 100, 100],
      endScale: [105, 105, 100]
    },
    {
      file: "scene5_report_excel.png",
      name: "Scene 5: Reports and Excel",
      start: 16.7,
      end: 23.2,
      fadeInStart: 16.7,
      fadeInEnd: 17.2,
      fadeOutStart: 22.7,
      fadeOutEnd: 23.2,
      startScale: [100, 100, 100],
      endScale: [106, 106, 100]
    },
    {
      file: "scene6_reminder.png",
      name: "Scene 6: Reminder and Archive",
      start: 22.7,
      end: 26.2,
      fadeInStart: 22.7,
      fadeInEnd: 23.2,
      fadeOutStart: 25.7,
      fadeOutEnd: 26.2,
      startScale: [102, 102, 100],
      endScale: [106, 106, 100]
    },
    {
      file: "scene7_brand_cta.png",
      name: "Scene 7: Final Brand and CTA",
      start: 25.7,
      end: 30.0,
      fadeInStart: 25.7,
      fadeInEnd: 26.2,
      fadeOutStart: null,
      fadeOutEnd: null,
      startScale: [106, 106, 100],
      endScale: [100, 100, 100]
    }
  ];

  writeLn("\n=== Adding Visual Scene Layers ===");
  var easeIn = new KeyframeEase(0, 60);
  var easeOut = new KeyframeEase(0, 60);

  // Add scenes in reverse order so Scene 1 is at the top of the stack, or normal order
  for (var i = sceneConfigs.length - 1; i >= 0; i--) {
    var sc = sceneConfigs[i];
    var footage = importAsset(videoDir + sc.file);
    if (!footage) continue;

    var layer = comp.layers.add(footage);
    layer.name = sc.name;
    layer.startTime = sc.start;
    layer.inPoint = sc.start;
    layer.outPoint = sc.end;

    // Center position
    layer.property("Transform").property("Position").setValue([540, 960, 0]);

    // Scale animation with easing
    var scaleProp = layer.property("Transform").property("Scale");
    scaleProp.setValueAtTime(sc.start, sc.startScale);
    scaleProp.setValueAtTime(sc.end, sc.endScale);
    if (scaleProp.numKeys >= 2) {
      scaleProp.setTemporalEaseAtKey(1, [easeIn], [easeOut]);
      scaleProp.setTemporalEaseAtKey(2, [easeIn], [easeOut]);
    }

    // Opacity cross-fades
    var opProp = layer.property("Transform").property("Opacity");
    if (sc.fadeInStart !== null && sc.fadeInEnd !== null) {
      opProp.setValueAtTime(sc.fadeInStart, 0);
      opProp.setValueAtTime(sc.fadeInEnd, 100);
    } else {
      opProp.setValueAtTime(sc.start, 100);
    }

    if (sc.fadeOutStart !== null && sc.fadeOutEnd !== null) {
      opProp.setValueAtTime(sc.fadeOutStart, 100);
      opProp.setValueAtTime(sc.fadeOutEnd, 0);
    }

    writeLn("Added " + sc.name + " (" + sc.start + "s - " + sc.end + "s)");
  }

  // 4. Add Background Music (BGM)
  writeLn("\n=== Adding Background Music ===");
  var bgmFootage = importAsset(audioDir + "bgm_corporate.wav");
  if (bgmFootage) {
    var bgmLayer = comp.layers.add(bgmFootage);
    bgmLayer.name = "BGM: Corporate Electronic Modern";
    bgmLayer.startTime = 0.0;
    bgmLayer.inPoint = 0.0;
    bgmLayer.outPoint = 30.0;
    var bgmAudio = bgmLayer.property("Audio").property("Audio Levels");
    bgmAudio.setValueAtTime(0.0, [-10, -10]);
    bgmAudio.setValueAtTime(29.0, [-10, -10]);
    bgmAudio.setValueAtTime(30.0, [-48, -48]); // Smooth fade out
    writeLn("BGM layer added with volume -10dB and end fade-out.");
  }

  // 5. Add Voice-Over Clips (Indonesian)
  writeLn("\n=== Adding Voice-Over Layers ===");
  var voConfigs = [
    { file: "vo_s1.mp3", time: 0.5, name: "VO 1: Masih repot catat manual?" },
    { file: "vo_s2.mp3", time: 4.2, name: "VO 2: Kenalkan NamoraStorage" },
    { file: "vo_s3.mp3", time: 7.4, name: "VO 3: Pantau stok lebih mudah" },
    { file: "vo_s4.mp3", time: 12.3, name: "VO 4: Catat barang masuk dan keluar" },
    { file: "vo_s5.mp3", time: 17.4, name: "VO 5: Laporan harian dan Excel" },
    { file: "vo_s6.mp3", time: 22.8, name: "VO 6: Semua lebih teratur" },
    { file: "vo_s7.mp3", time: 25.2, name: "VO 7: Saatnya kelola stok lebih rapi" }
  ];

  for (var v = 0; v < voConfigs.length; v++) {
    var vc = voConfigs[v];
    var voFootage = importAsset(audioDir + vc.file);
    if (voFootage) {
      var voLayer = comp.layers.add(voFootage);
      voLayer.name = vc.name;
      voLayer.startTime = vc.time;
      voLayer.inPoint = vc.time;
      voLayer.outPoint = vc.time + voFootage.duration;
      var voAudio = voLayer.property("Audio").property("Audio Levels");
      voAudio.setValue([+2.0, +2.0]); // Boost VO so it cuts clearly through music
      writeLn("Added " + vc.name + " at " + vc.time + "s");
    }
  }

  // 6. Add Sound Effects (SFX)
  writeLn("\n=== Adding Sound Effects ===");
  var sfxConfigs = [
    { file: "sfx_paper.wav", time: 0.5, name: "SFX: Paper Rustle", level: [-2, -2] },
    { file: "sfx_whoosh.wav", time: 3.8, name: "SFX: Whoosh Sweep S1->S2", level: [0, 0] },
    { file: "sfx_pop.wav", time: 4.3, name: "SFX: Tech Pop Reveal", level: [-1, -1] },
    { file: "sfx_pop.wav", time: 7.2, name: "SFX: Pop Card Reveal", level: [-1, -1] },
    { file: "sfx_tick.wav", time: 8.0, name: "SFX: Digital Counting Tick 1", level: [-3, -3] },
    { file: "sfx_tick.wav", time: 8.5, name: "SFX: Digital Counting Tick 2", level: [-3, -3] },
    { file: "sfx_click.wav", time: 13.8, name: "SFX: FAB Button Tap", level: [-1, -1] },
    { file: "sfx_pop.wav", time: 14.2, name: "SFX: Sheet Slide Pop", level: [-1, -1] },
    { file: "sfx_whoosh.wav", time: 17.0, name: "SFX: Whoosh to Reports", level: [0, 0] },
    { file: "sfx_chime.wav", time: 18.5, name: "SFX: Excel Card Chime", level: [-2, -2] },
    { file: "sfx_chime.wav", time: 23.0, name: "SFX: Notification 18.00 Chime", level: [-2, -2] },
    { file: "sfx_impact.wav", time: 26.2, name: "SFX: Brand Lockup Impact", level: [+1, +1] },
    { file: "sfx_pop.wav", time: 28.0, name: "SFX: CTA Button Pop", level: [-1, -1] }
  ];

  for (var s = 0; s < sfxConfigs.length; s++) {
    var sfc = sfxConfigs[s];
    var sfxFootage = importAsset(audioDir + sfc.file);
    if (sfxFootage) {
      var sfxLayer = comp.layers.add(sfxFootage);
      sfxLayer.name = sfc.name;
      sfxLayer.startTime = sfc.time;
      sfxLayer.inPoint = sfc.time;
      sfxLayer.outPoint = sfc.time + sfxFootage.duration;
      var sfxAudio = sfxLayer.property("Audio").property("Audio Levels");
      sfxAudio.setValue(sfc.level);
    }
  }
  writeLn("Added all " + sfxConfigs.length + " SFX audio cues.");

  writeLn("\n=================================================");
  writeLn("  Composition successfully authored and ready!");
  writeLn("=================================================");
})();
