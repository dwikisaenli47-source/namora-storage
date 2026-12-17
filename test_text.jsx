var comp = app.project.items.addComp("TextTest", 1080, 1920, 1, 5, 30);
var textLayer = comp.layers.addText("NAMORA STORAGE");
var sourceText = textLayer.property("Source Text");
var textDoc = sourceText.value;
writeLn("textDoc fontSize: " + textDoc.fontSize);
textDoc.fontSize = 72;
textDoc.fillColor = [0.56, 0.82, 0.18]; // #8FD02F
textDoc.justification = ParagraphJustification.CENTER_JUSTIFY;
sourceText.setValue(textDoc);
writeLn("New textDoc fontSize: " + sourceText.value.fontSize);
