// Test audio rendering
var comp = app.project.items.addComp("AudioTestComp", 1080, 1920, 1.0, 3.0, 30);
var audioItem = app.project.importFile(new ImportOptions(new File("C:/Users/dwiki/Desktop/whatsa_audio.wav")));
var audioLayer = comp.layers.add(audioItem);
var solid = comp.layers.addSolid([0.1, 0.2, 0.1], "BG", 1080, 1920, 1.0);
app.project.save(new File("C:/Users/dwiki/Desktop/audio_test.ecproj"));
writeLn("Saved audio_test.ecproj");
