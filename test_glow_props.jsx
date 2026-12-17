var comp = app.project.items.addComp("KeyTest", 1080, 1920, 1, 5, 30);
var solid = comp.layers.addSolid([0.2, 0.8, 0.2], "Box", 400, 400, 1);

var pos = solid.property("Transform").property("Position");
pos.setValueAtTime(0, [540, 1200, 0]);
pos.setValueAtTime(1, [540, 960, 0]);

var scale = solid.property("Transform").property("Scale");
scale.setValueAtTime(0, [50, 50, 100]);
scale.setValueAtTime(1, [100, 100, 100]);

var rot = solid.property("Transform").property("Rotation");
rot.setValueAtTime(0, -15);
rot.setValueAtTime(1, 0);

var glow = solid.property("Effects").addProperty("Glow");
writeLn("Glow added. Properties count: " + glow.numProperties);
for (var i = 1; i <= glow.numProperties; i++) {
    writeLn("  prop " + i + ": " + glow.property(i).name);
}
