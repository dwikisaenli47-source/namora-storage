writeLn("=== TESTING EFFECTCRAFT EXTENDSCRIPT API ===");

// 1. Create comp
var comp = app.project.items.addComp("TestComp", 1080, 1920, 1.0, 10.0, 30);
writeLn("Comp created: " + comp.name + ", " + comp.width + "x" + comp.height + ", dur: " + comp.duration);

// 2. Add Solid
var bg = comp.layers.addSolid([0.05, 0.1, 0.05], "Background", 1080, 1920, 1.0);
writeLn("Solid layer created: " + bg.name);

// 3. Add Text
var textLayer = comp.layers.addText("Namora Storage");
writeLn("Text layer created: " + textLayer.name);
if (textLayer.property("Source Text")) {
    writeLn("Source Text exists");
}

// 4. Test Keyframes on Position and Scale
var pos = textLayer.property("Transform").property("Position");
pos.setValueAtTime(0, [540, 1200, 0]);
pos.setValueAtTime(2, [540, 960, 0]);
writeLn("Position keyframes set. Num keys: " + pos.numKeys);

var scale = textLayer.property("Transform").property("Scale");
scale.setValueAtTime(0, [80, 80, 100]);
scale.setValueAtTime(2, [100, 100, 100]);
writeLn("Scale keyframes set. Num keys: " + scale.numKeys);

// 5. Test Opacity
var op = textLayer.property("Transform").property("Opacity");
op.setValueAtTime(0, 0);
op.setValueAtTime(1, 100);
writeLn("Opacity keyframes set. Num keys: " + op.numKeys);

// 6. Test 3D layer
textLayer.threeDLayer = true;
writeLn("textLayer.threeDLayer = " + textLayer.threeDLayer);

// 7. Check effects
try {
    var glow = textLayer.property("Effects").addProperty("Glow");
    writeLn("Added Glow effect: " + (glow ? glow.name : "null"));
} catch(e) {
    writeLn("Effect add test Glow: " + e.message);
}

try {
    var blur = bg.property("Effects").addProperty("Fast Blur");
    writeLn("Added Fast Blur effect: " + (blur ? blur.name : "null"));
} catch(e) {
    writeLn("Effect add test Fast Blur: " + e.message);
}

// 8. Save project
var testFile = new File("C:/Users/dwiki/Desktop/test_out.ecproj");
app.project.save(testFile);
writeLn("Saved project to: " + testFile.fsName);
