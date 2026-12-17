// Check available effects in EffectCraft
// Let's test common effect names
var names = [
    "Gaussian Blur", "Fast Blur", "Box Blur", "Directional Blur", "Radial Blur",
    "Glow", "Drop Shadow", "Fill", "Tint", "Hue/Saturation", "Brightness & Contrast",
    "Levels", "Curves", "Linear Wipe", "Slider Control", "Color Control",
    "Transform", "CC Radial Blur", "Stroke", "Bevel Alpha", "Ramp", "Gradient Ramp",
    "Simple Choker", "Matte Choker", "Set Matte", "Invert"
];

var comp = app.project.items.addComp("EffectTest", 100, 100, 1, 1, 30);
var solid = comp.layers.addSolid([1,1,1], "Test", 100, 100, 1);
var effects = solid.property("Effects");

writeLn("Testing effects:");
for (var i = 0; i < names.length; i++) {
    var name = names[i];
    try {
        var eff = effects.addProperty(name);
        writeLn("  + SUPPORTED: " + name + " -> " + eff.name + " (matchName: " + eff.matchName + ")");
    } catch(e) {
        // unsupported
    }
}
