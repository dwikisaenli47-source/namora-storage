import os, sys

SCRIPT_PATH = r"C:\Users\dwiki\Desktop\Namora-app\build_project.jsx"
PROJECT_DIR = r"C:/Users/dwiki/Desktop/NamoraStorage_Advertisement"
ASSETS_DIR = f"{PROJECT_DIR}/Assets"

jsx_content = f'''// EffectCraft Native Project Generator
// Namora Storage - Professional Motion Graphic Advertisement (9:16, 1080x1920, 30fps, 45s)

(function() {{
    writeLn("=== STARTING EFFECTCRAFT PROJECT CREATION ===");
    
    // Clear project items
    while (app.project.items.length > 0) {{
        app.project.items[1].remove();
    }}
    
    var ASSETS = "{ASSETS_DIR}";
    var PROJ_FILE = "{PROJECT_DIR}/NamoraStorage_Advertisement.ecproj";
    
    // Footage cache
    var footage = {{}};
    function getFootage(relPath) {{
        if (!footage[relPath]) {{
            try {{
                var f = new File(ASSETS + "/" + relPath);
                footage[relPath] = app.project.importFile(new ImportOptions(f));
                writeLn("Loaded footage: " + relPath);
            }} catch(e) {{
                writeLn("ERROR importing " + relPath + ": " + e.message);
            }}
        }}
        return footage[relPath];
    }}

    function applyGlow(layer, radius, intensity) {{
        try {{
            var eff = layer.property("Effects").addProperty("Glow");
            if (eff) {{
                eff.property("Glow Radius").setValue(radius || 35);
                eff.property("Glow Intensity").setValue(intensity || 1.2);
            }}
        }} catch(e) {{}}
    }}

    function applyDropShadow(layer, dist, softness, op) {{
        try {{
            var eff = layer.property("Effects").addProperty("Drop Shadow");
            if (eff) {{
                eff.property("Distance").setValue(dist || 18);
                eff.property("Softness").setValue(softness || 35);
                eff.property("Opacity").setValue(op || 70);
            }}
        }} catch(e) {{}}
    }}

    function addStyledText(comp, text, fontSize, color, yPos, inT, outT) {{
        var tLayer = comp.layers.addText(text);
        var src = tLayer.property("Source Text");
        var doc = src.value;
        doc.fontSize = fontSize;
        doc.fillColor = color;
        doc.justification = ParagraphJustification.CENTER_JUSTIFY;
        src.setValue(doc);
        
        var pos = tLayer.property("Transform").property("Position");
        pos.setValue([540, yPos, 0]);
        
        var op = tLayer.property("Transform").property("Opacity");
        if (inT !== undefined) {{
            op.setValueAtTime(inT, 0);
            op.setValueAtTime(inT + 0.35, 100);
            pos.setValueAtTime(inT, [540, yPos + 25, 0]);
            pos.setValueAtTime(inT + 0.35, [540, yPos, 0]);
        }}
        if (outT !== undefined) {{
            op.setValueAtTime(outT - 0.25, 100);
            op.setValueAtTime(outT, 0);
        }}
        return tLayer;
    }}

    // =========================================================================
    // SCENE 01: OPENING / HOOK (0.0s - 4.0s)
    // =========================================================================
    var comp1 = app.project.items.addComp("Scene01_Hook", 1080, 1920, 1.0, 4.2, 30);
    var bg1 = comp1.layers.addSolid([0.02, 0.04, 0.02], "BG_Dark", 1080, 1920, 1.0);
    
    var gridFootage = getFootage("branding/neon_grid_bg.png");
    if (gridFootage) {{
        var gridL = comp1.layers.add(gridFootage);
        gridL.name = "Neon_Grid";
        var gOp = gridL.property("Transform").property("Opacity");
        gOp.setValueAtTime(0, 0);
        gOp.setValueAtTime(0.8, 30);
        gOp.setValueAtTime(3.8, 30);
        gOp.setValueAtTime(4.2, 0);
        var gScale = gridL.property("Transform").property("Scale");
        gScale.setValueAtTime(0, [100, 100, 100]);
        gScale.setValueAtTime(4.2, [108, 108, 100]);
    }}

    var laser = comp1.layers.addSolid([0.56, 0.82, 0.18], "Neon_Laser", 600, 6, 1.0);
    var laserPos = laser.property("Transform").property("Position");
    laserPos.setValueAtTime(0, [540, 840, 0]);
    var laserScale = laser.property("Transform").property("Scale");
    laserScale.setValueAtTime(0.2, [0, 100, 100]);
    laserScale.setValueAtTime(0.8, [100, 100, 100]);
    laserScale.setValueAtTime(3.8, [105, 100, 100]);
    var laserOp = laser.property("Transform").property("Opacity");
    laserOp.setValueAtTime(0, 0);
    laserOp.setValueAtTime(0.4, 100);
    laserOp.setValueAtTime(3.8, 100);
    laserOp.setValueAtTime(4.2, 0);
    applyGlow(laser, 25, 2.5);

    var t1_1 = addStyledText(comp1, "Masih kesulitan", 54, [1, 1, 1], 700, 0.4, 4.0);
    var t1_2 = addStyledText(comp1, "MENGELOLA STOK BARANG?", 66, [0.56, 0.82, 0.18], 790, 0.8, 4.0);
    applyGlow(t1_2, 30, 1.5);
    var t1_sub = addStyledText(comp1, "Pencatatan manual sering selisih & ribet?", 32, [0.75, 0.85, 0.7], 920, 1.5, 4.0);

    var phoneSilhouette = comp1.layers.addSolid([0.08, 0.14, 0.08], "Phone_Silhouette", 520, 800, 1.0);
    var pSilPos = phoneSilhouette.property("Transform").property("Position");
    pSilPos.setValueAtTime(2.0, [540, 1700, 0]);
    pSilPos.setValueAtTime(4.0, [540, 1450, 0]);
    var pSilOp = phoneSilhouette.property("Transform").property("Opacity");
    pSilOp.setValueAtTime(2.0, 0);
    pSilOp.setValueAtTime(3.2, 60);
    pSilOp.setValueAtTime(4.0, 80);
    applyGlow(phoneSilhouette, 40, 1.2);


    // =========================================================================
    // SCENE 02: PRODUCT REVEAL (4.0s - 8.0s)
    // =========================================================================
    var comp2 = app.project.items.addComp("Scene02_Reveal", 1080, 1920, 1.0, 4.2, 30);
    var bg2 = comp2.layers.addSolid([0.02, 0.05, 0.02], "BG_DarkForest", 1080, 1920, 1.0);
    
    var aura = comp2.layers.addSolid([0.56, 0.82, 0.18], "Neon_Aura", 600, 900, 1.0);
    aura.property("Transform").property("Position").setValue([540, 1260, 0]);
    var auraScale = aura.property("Transform").property("Scale");
    auraScale.setValueAtTime(0, [60, 60, 100]);
    auraScale.setValueAtTime(1.5, [95, 95, 100]);
    var auraOp = aura.property("Transform").property("Opacity");
    auraOp.setValueAtTime(0, 0);
    auraOp.setValueAtTime(0.6, 25);
    applyGlow(aura, 80, 2.0);

    var dashFootage = getFootage("ui/ui_dashboard_full.png");
    var frameFootage = getFootage("mockup/phone_frame.png");
    
    if (dashFootage && frameFootage) {{
        var sScreen = comp2.layers.add(dashFootage);
        sScreen.name = "Phone_Screen";
        var sFrame = comp2.layers.add(frameFootage);
        sFrame.name = "Phone_Frame";
        
        sScreen.parent = sFrame;
        sScreen.property("Transform").property("Position").setValue([470, 970, 0]);
        sScreen.property("Transform").property("Scale").setValue([96, 96, 100]);
        
        var fPos = sFrame.property("Transform").property("Position");
        fPos.setValueAtTime(0, [540, 1500, 0]);
        fPos.setValueAtTime(1.2, [540, 1260, 0]);
        fPos.setValueAtTime(4.0, [540, 1240, 0]);
        
        var fScale = sFrame.property("Transform").property("Scale");
        fScale.setValueAtTime(0, [55, 55, 100]);
        fScale.setValueAtTime(1.2, [72, 72, 100]);
        fScale.setValueAtTime(4.0, [74, 74, 100]);
        
        var fRot = sFrame.property("Transform").property("Rotation");
        fRot.setValueAtTime(0, -6);
        fRot.setValueAtTime(1.2, 0);
        
        applyDropShadow(sFrame, 30, 45, 80);
    }}

    addStyledText(comp2, "Kenalan dengan", 42, [1, 1, 1], 240, 0.4, 4.0);
    var brandT2 = addStyledText(comp2, "NAMORA STORAGE", 74, [0.56, 0.82, 0.18], 320, 0.7, 4.0);
    applyGlow(brandT2, 35, 1.8);
    addStyledText(comp2, "Solusi praktis untuk mengelola stok barang.", 34, [0.8, 0.9, 0.78], 400, 1.1, 4.0);


    // =========================================================================
    // SCENE 03: SMART DASHBOARD (8.0s - 13.0s) - EXPLODED UI
    // =========================================================================
    var comp3 = app.project.items.addComp("Scene03_Dashboard", 1080, 1920, 1.0, 5.2, 30);
    var bg3 = comp3.layers.addSolid([0.02, 0.04, 0.02], "BG_Dashboard", 1080, 1920, 1.0);
    
    if (dashFootage && frameFootage) {{
        var dScreen = comp3.layers.add(dashFootage);
        var dFrame = comp3.layers.add(frameFootage);
        dScreen.parent = dFrame;
        dScreen.property("Transform").property("Position").setValue([470, 970, 0]);
        dScreen.property("Transform").property("Scale").setValue([96, 96, 100]);
        
        dFrame.property("Transform").property("Position").setValue([540, 1260, 0]);
        dFrame.property("Transform").property("Scale").setValue([72, 72, 100]);
        dFrame.property("Transform").property("Opacity").setValue(35);
    }}

    addStyledText(comp3, "Semua Stok dalam Satu Dashboard", 46, [1, 1, 1], 180, 0.1, 5.0);
    var sub3 = addStyledText(comp3, "Pantau Total Stok, Masuk, Keluar & Kalender", 28, [0.56, 0.82, 0.18], 240, 0.4, 5.0);
    applyGlow(sub3, 20, 1.2);

    var cTotal = getFootage("ui/card_total_stok.png");
    if (cTotal) {{
        var lTotal = comp3.layers.add(cTotal);
        lTotal.name = "Exploded_TotalStok";
        var tpPos = lTotal.property("Transform").property("Position");
        tpPos.setValueAtTime(0.2, [540, 850, 0]);
        tpPos.setValueAtTime(1.0, [540, 520, 0]);
        tpPos.setValueAtTime(4.0, [540, 520, 0]);
        tpPos.setValueAtTime(4.8, [540, 850, 0]);
        
        var tpScale = lTotal.property("Transform").property("Scale");
        tpScale.setValueAtTime(0.2, [70, 70, 100]);
        tpScale.setValueAtTime(1.0, [95, 95, 100]);
        tpScale.setValueAtTime(4.0, [95, 95, 100]);
        tpScale.setValueAtTime(4.8, [70, 70, 100]);
        
        applyDropShadow(lTotal, 20, 30, 70);
    }}

    var cMasuk = getFootage("ui/card_stat_masuk.png");
    if (cMasuk) {{
        var lMasuk = comp3.layers.add(cMasuk);
        lMasuk.name = "Exploded_StatMasuk";
        var mPos = lMasuk.property("Transform").property("Position");
        mPos.setValueAtTime(0.6, [540, 950, 0]);
        mPos.setValueAtTime(1.3, [310, 850, 0]);
        mPos.setValueAtTime(4.0, [310, 850, 0]);
        mPos.setValueAtTime(4.8, [430, 950, 0]);
        
        var mScale = lMasuk.property("Transform").property("Scale");
        mScale.setValueAtTime(0.6, [65, 65, 100]);
        mScale.setValueAtTime(1.3, [88, 88, 100]);
        mScale.setValueAtTime(4.0, [88, 88, 100]);
        mScale.setValueAtTime(4.8, [70, 70, 100]);
        applyDropShadow(lMasuk, 18, 25, 70);
    }}

    var cKeluar = getFootage("ui/card_stat_keluar.png");
    if (cKeluar) {{
        var lKeluar = comp3.layers.add(cKeluar);
        lKeluar.name = "Exploded_StatKeluar";
        var kPos = lKeluar.property("Transform").property("Position");
        kPos.setValueAtTime(0.7, [540, 950, 0]);
        kPos.setValueAtTime(1.4, [770, 850, 0]);
        kPos.setValueAtTime(4.0, [770, 850, 0]);
        kPos.setValueAtTime(4.8, [650, 950, 0]);
        
        var kScale = lKeluar.property("Transform").property("Scale");
        kScale.setValueAtTime(0.7, [65, 65, 100]);
        kScale.setValueAtTime(1.4, [88, 88, 100]);
        kScale.setValueAtTime(4.0, [88, 88, 100]);
        kScale.setValueAtTime(4.8, [70, 70, 100]);
        applyDropShadow(lKeluar, 18, 25, 70);
    }}

    var cCal = getFootage("ui/card_calendar.png");
    if (cCal) {{
        var lCal = comp3.layers.add(cCal);
        lCal.name = "Exploded_Calendar";
        var clPos = lCal.property("Transform").property("Position");
        clPos.setValueAtTime(0.9, [540, 1350, 0]);
        clPos.setValueAtTime(1.6, [540, 1220, 0]);
        clPos.setValueAtTime(4.0, [540, 1220, 0]);
        clPos.setValueAtTime(4.8, [540, 1350, 0]);
        
        var clScale = lCal.property("Transform").property("Scale");
        clScale.setValueAtTime(0.9, [70, 70, 100]);
        clScale.setValueAtTime(1.6, [92, 92, 100]);
        clScale.setValueAtTime(4.0, [92, 92, 100]);
        clScale.setValueAtTime(4.8, [70, 70, 100]);
        applyDropShadow(lCal, 20, 30, 70);
    }}


    // =========================================================================
    // SCENE 04: MANAJEMEN BARANG (13.0s - 18.0s)
    // =========================================================================
    var comp4 = app.project.items.addComp("Scene04_Items", 1080, 1920, 1.0, 5.2, 30);
    var bg4 = comp4.layers.addSolid([0.02, 0.05, 0.03], "BG_Items", 1080, 1920, 1.0);
    
    addStyledText(comp4, "Data Setiap Barang Lebih Terorganisir", 46, [1, 1, 1], 180, 0.1, 5.0);
    var sub4 = addStyledText(comp4, "Cari nama, warna, desain, atau filter status", 28, [0.56, 0.82, 0.18], 240, 0.4, 5.0);
    applyGlow(sub4, 20, 1.2);

    var cSearch = getFootage("ui/card_search_bar.png");
    if (cSearch) {{
        var lSearch = comp4.layers.add(cSearch);
        lSearch.property("Transform").property("Position").setValue([540, 350, 0]);
        lSearch.property("Transform").property("Scale").setValue([92, 92, 100]);
        var sOp = lSearch.property("Transform").property("Opacity");
        sOp.setValueAtTime(0.2, 0);
        sOp.setValueAtTime(0.6, 100);
        applyDropShadow(lSearch, 15, 20, 60);
    }}

    var cChips = getFootage("ui/card_filter_chips.png");
    if (cChips) {{
        var lChips = comp4.layers.add(cChips);
        lChips.property("Transform").property("Position").setValue([540, 440, 0]);
        lChips.property("Transform").property("Scale").setValue([92, 92, 100]);
        var chOp = lChips.property("Transform").property("Opacity");
        chOp.setValueAtTime(0.4, 0);
        chOp.setValueAtTime(0.8, 100);
        applyDropShadow(lChips, 15, 20, 60);
    }}

    var cSage = getFootage("ui/card_item_sage.png");
    var cToyobo = getFootage("ui/card_item_toyobo.png");
    var cCrinkle = getFootage("ui/card_item_crinkle.png");

    if (cToyobo) {{
        var lToyobo = comp4.layers.add(cToyobo);
        lToyobo.name = "Card_Toyobo";
        var tPos = lToyobo.property("Transform").property("Position");
        tPos.setValueAtTime(0.6, [540, 850, 0]);
        tPos.setValueAtTime(1.3, [540, 660, 0]);
        var tScale = lToyobo.property("Transform").property("Scale");
        tScale.setValueAtTime(0.6, [75, 75, 100]);
        tScale.setValueAtTime(1.3, [88, 88, 100]);
        lToyobo.property("Transform").property("Opacity").setValue(55);
        applyDropShadow(lToyobo, 15, 20, 40);
    }}

    if (cCrinkle) {{
        var lCrinkle = comp4.layers.add(cCrinkle);
        lCrinkle.name = "Card_Crinkle";
        var crPos = lCrinkle.property("Transform").property("Position");
        crPos.setValueAtTime(0.8, [540, 950, 0]);
        crPos.setValueAtTime(1.5, [540, 1160, 0]);
        var crScale = lCrinkle.property("Transform").property("Scale");
        crScale.setValueAtTime(0.8, [75, 75, 100]);
        crScale.setValueAtTime(1.5, [88, 88, 100]);
        lCrinkle.property("Transform").property("Opacity").setValue(55);
        applyDropShadow(lCrinkle, 15, 20, 40);
    }}

    if (cSage) {{
        var lSage = comp4.layers.add(cSage);
        lSage.name = "Card_Sage_Hero";
        var sPos = lSage.property("Transform").property("Position");
        sPos.setValueAtTime(0.5, [540, 1100, 0]);
        sPos.setValueAtTime(1.2, [540, 910, 0]);
        
        var sScale = lSage.property("Transform").property("Scale");
        sScale.setValueAtTime(0.5, [80, 80, 100]);
        sScale.setValueAtTime(1.2, [105, 105, 100]);
        applyDropShadow(lSage, 25, 35, 80);
    }}

    var badge4 = addStyledText(comp4, "\u2714 Stok Aman \u2022 30 Roll \u2022 Linen Sage", 32, [0.56, 0.82, 0.18], 1380, 1.6, 5.0);
    applyGlow(badge4, 25, 1.5);


    // =========================================================================
    // SCENE 05: BARANG MASUK & KELUAR (18.0s - 25.0s) - HERO FEATURE!
    // =========================================================================
    var comp5 = app.project.items.addComp("Scene05_Transactions", 1080, 1920, 1.0, 7.2, 30);
    var bg5 = comp5.layers.addSolid([0.02, 0.04, 0.02], "BG_Trans", 1080, 1920, 1.0);

    addStyledText(comp5, "Catat Barang Masuk & Keluar", 48, [1, 1, 1], 170, 0.1, 7.0);
    var sub5 = addStyledText(comp5, "Cukup dengan foto & update stok otomatis", 30, [0.56, 0.82, 0.18], 230, 0.3, 7.0);
    applyGlow(sub5, 20, 1.3);

    var cScan = getFootage("ui/btn_scan_center.png");
    if (cScan) {{
        var lScan = comp5.layers.add(cScan);
        var scPos = lScan.property("Transform").property("Position");
        scPos.setValueAtTime(0, [540, 1400, 0]);
        scPos.setValueAtTime(0.6, [540, 520, 0]);
        var scScale = lScan.property("Transform").property("Scale");
        scScale.setValueAtTime(0, [90, 90, 100]);
        scScale.setValueAtTime(0.6, [150, 150, 100]);
        scScale.setValueAtTime(1.4, [170, 170, 100]);
        var scOp = lScan.property("Transform").property("Opacity");
        scOp.setValueAtTime(1.2, 100);
        scOp.setValueAtTime(1.6, 0);
        applyGlow(lScan, 40, 2.0);
    }}

    var cIris = getFootage("ui/camera_shutter_iris.png");
    var cFabric = getFootage("ui/fabric_sample_linen.png");
    if (cFabric && cIris) {{
        var lFab = comp5.layers.add(cFabric);
        lFab.property("Transform").property("Position").setValue([540, 500, 0]);
        lFab.property("Transform").property("Scale").setValue([62, 62, 100]);
        var fOp = lFab.property("Transform").property("Opacity");
        fOp.setValueAtTime(1.5, 0);
        fOp.setValueAtTime(1.8, 100);
        fOp.setValueAtTime(3.8, 100);
        fOp.setValueAtTime(4.2, 0);
        
        var lIris = comp5.layers.add(cIris);
        lIris.property("Transform").property("Position").setValue([540, 500, 0]);
        var irRot = lIris.property("Transform").property("Rotation");
        irRot.setValueAtTime(1.2, 0);
        irRot.setValueAtTime(1.8, 90);
        var irScale = lIris.property("Transform").property("Scale");
        irScale.setValueAtTime(1.2, [75, 75, 100]);
        irScale.setValueAtTime(1.8, [100, 100, 100]);
        irScale.setValueAtTime(3.8, [100, 100, 100]);
        irScale.setValueAtTime(4.2, [75, 75, 100]);
        var irOp = lIris.property("Transform").property("Opacity");
        irOp.setValueAtTime(1.2, 0);
        irOp.setValueAtTime(1.5, 100);
        irOp.setValueAtTime(3.8, 100);
        irOp.setValueAtTime(4.2, 0);
        applyGlow(lIris, 30, 1.6);
    }}

    var cStockIn = getFootage("ui/card_stock_change_in.png");
    if (cStockIn) {{
        var lStockIn = comp5.layers.add(cStockIn);
        lStockIn.name = "Stock_Change_In";
        var inPos = lStockIn.property("Transform").property("Position");
        inPos.setValueAtTime(2.0, [540, 1250, 0]);
        inPos.setValueAtTime(2.5, [540, 920, 0]);
        inPos.setValueAtTime(4.2, [540, 920, 0]);
        inPos.setValueAtTime(4.6, [540, 600, 0]);
        
        var inScale = lStockIn.property("Transform").property("Scale");
        inScale.setValueAtTime(2.0, [80, 80, 100]);
        inScale.setValueAtTime(2.5, [105, 105, 100]);
        
        var inOp = lStockIn.property("Transform").property("Opacity");
        inOp.setValueAtTime(2.0, 0);
        inOp.setValueAtTime(2.3, 100);
        inOp.setValueAtTime(4.2, 100);
        inOp.setValueAtTime(4.6, 0);
        applyDropShadow(lStockIn, 22, 30, 75);
    }}

    var cStockOut = getFootage("ui/card_stock_change_out.png");
    if (cStockOut) {{
        var lStockOut = comp5.layers.add(cStockOut);
        lStockOut.name = "Stock_Change_Out";
        var outPos = lStockOut.property("Transform").property("Position");
        outPos.setValueAtTime(4.6, [540, 1250, 0]);
        outPos.setValueAtTime(5.1, [540, 920, 0]);
        
        var outScale = lStockOut.property("Transform").property("Scale");
        outScale.setValueAtTime(4.6, [80, 80, 100]);
        outScale.setValueAtTime(5.1, [105, 105, 100]);
        
        var outOp = lStockOut.property("Transform").property("Opacity");
        outOp.setValueAtTime(4.6, 0);
        outOp.setValueAtTime(4.9, 100);
        applyDropShadow(lStockOut, 22, 30, 75);
    }}

    addStyledText(comp5, "Stok awal 25 \u2192 Masuk +10 \u2192 Keluar -5 \u2192 Stok Akhir 30", 30, [1, 1, 1], 1220, 2.5, 7.0);


    // =========================================================================
    // SCENE 06: DETAIL DAN RIWAYAT BARANG (25.0s - 29.0s)
    // =========================================================================
    var comp6 = app.project.items.addComp("Scene06_DetailHistory", 1080, 1920, 1.0, 4.2, 30);
    var bg6 = comp6.layers.addSolid([0.02, 0.05, 0.03], "BG_Detail", 1080, 1920, 1.0);

    addStyledText(comp6, "Riwayat & Detail Barang Selalu Terpantau", 46, [1, 1, 1], 180, 0.1, 4.0);
    var sub6 = addStyledText(comp6, "Pantau mutasi stok dan spesifikasi lengkap", 28, [0.56, 0.82, 0.18], 240, 0.4, 4.0);
    applyGlow(sub6, 20, 1.2);

    var cDetail = getFootage("ui/card_detail_modal.png");
    if (!cDetail) cDetail = getFootage("ui/ui_detail_sheet.png");
    if (cDetail) {{
        var lDetail = comp6.layers.add(cDetail);
        lDetail.name = "Detail_Modal";
        var dtPos = lDetail.property("Transform").property("Position");
        dtPos.setValueAtTime(0.2, [540, 1350, 0]);
        dtPos.setValueAtTime(0.8, [540, 890, 0]);
        dtPos.setValueAtTime(3.8, [540, 870, 0]);
        
        var dtScale = lDetail.property("Transform").property("Scale");
        dtScale.setValueAtTime(0.2, [75, 75, 100]);
        dtScale.setValueAtTime(0.8, [92, 92, 100]);
        dtScale.setValueAtTime(3.8, [94, 94, 100]);
        
        applyDropShadow(lDetail, 25, 35, 75);
    }}

    addStyledText(comp6, "\u2022 Transaksi Tercatat Lengkap dengan Waktu & Keterangan \u2022", 28, [0.8, 0.9, 0.8], 1500, 1.0, 4.0);


    // =========================================================================
    // SCENE 07: LAPORAN HARIAN (29.0s - 34.0s)
    // =========================================================================
    var comp7 = app.project.items.addComp("Scene07_Reports", 1080, 1920, 1.0, 5.2, 30);
    var bg7 = comp7.layers.addSolid([0.02, 0.04, 0.02], "BG_Reports", 1080, 1920, 1.0);

    addStyledText(comp7, "Pantau Aktivitas Lewat Laporan yang Jelas", 46, [1, 1, 1], 180, 0.1, 5.0);
    var sub7 = addStyledText(comp7, "Grafik mingguan & tabel transaksi terperinci", 28, [0.56, 0.82, 0.18], 240, 0.4, 5.0);
    applyGlow(sub7, 20, 1.2);

    var cChart = getFootage("ui/card_report_chart.png");
    if (cChart) {{
        var lChart = comp7.layers.add(cChart);
        lChart.name = "Report_Chart";
        var chPos = lChart.property("Transform").property("Position");
        chPos.setValueAtTime(0.3, [540, 1100, 0]);
        chPos.setValueAtTime(0.9, [540, 700, 0]);
        
        var chScale = lChart.property("Transform").property("Scale");
        chScale.setValueAtTime(0.3, [75, 75, 100]);
        chScale.setValueAtTime(0.9, [96, 96, 100]);
        
        var chOp = lChart.property("Transform").property("Opacity");
        chOp.setValueAtTime(0.3, 0);
        chOp.setValueAtTime(0.7, 100);
        chOp.setValueAtTime(2.8, 100);
        chOp.setValueAtTime(3.3, 0);
        
        applyDropShadow(lChart, 22, 30, 70);
    }}

    var cTable = getFootage("ui/card_report_table.png");
    if (cTable) {{
        var lTable = comp7.layers.add(cTable);
        lTable.name = "Report_Table";
        var tbPos = lTable.property("Transform").property("Position");
        tbPos.setValueAtTime(2.8, [540, 920, 0]);
        tbPos.setValueAtTime(3.4, [540, 780, 0]);
        
        var tbScale = lTable.property("Transform").property("Scale");
        tbScale.setValueAtTime(2.8, [80, 80, 100]);
        tbScale.setValueAtTime(3.4, [95, 95, 100]);
        
        var tbOp = lTable.property("Transform").property("Opacity");
        tbOp.setValueAtTime(2.8, 0);
        tbOp.setValueAtTime(3.3, 100);
        
        applyDropShadow(lTable, 22, 30, 70);
    }}

    var m1 = addStyledText(comp7, "\u2193 Masuk: 145 Roll   |   \u2191 Keluar: 85 Roll", 34, [1, 1, 1], 1340, 1.2, 5.0);
    applyGlow(m1, 20, 1.2);


    // =========================================================================
    // SCENE 08: ARSIP & PENGINGAT (34.0s - 38.0s)
    // =========================================================================
    var comp8 = app.project.items.addComp("Scene08_ArchiveReminder", 1080, 1920, 1.0, 4.2, 30);
    var bg8 = comp8.layers.addSolid([0.02, 0.04, 0.02], "BG_Archive", 1080, 1920, 1.0);

    addStyledText(comp8, "Arsip Rapi & Pengingat Teratur", 46, [1, 1, 1], 180, 0.1, 4.0);
    var sub8 = addStyledText(comp8, "Data tersimpan aman, tak ada stok terlewat", 28, [0.56, 0.82, 0.18], 240, 0.4, 4.0);
    applyGlow(sub8, 20, 1.2);

    // Isolated Archive Card with Pulihkan & Hapus Buttons
    var cArch = getFootage("ui/card_archive_item.png");
    if (cArch) {{
        var lArch = comp8.layers.add(cArch);
        lArch.name = "Archive_Card";
        var aPos = lArch.property("Transform").property("Position");
        aPos.setValueAtTime(0.2, [540, 800, 0]);
        aPos.setValueAtTime(0.7, [540, 660, 0]);
        
        var aScale = lArch.property("Transform").property("Scale");
        aScale.setValueAtTime(0.2, [80, 80, 100]);
        aScale.setValueAtTime(0.7, [98, 98, 100]);
        
        var aOp = lArch.property("Transform").property("Opacity");
        aOp.setValueAtTime(0.2, 0);
        aOp.setValueAtTime(0.6, 100);
        applyDropShadow(lArch, 22, 30, 75);
    }}

    // HD Reminder Card
    var cRem = getFootage("ui/card_reminder_notification.png");
    if (cRem) {{
        var lRem = comp8.layers.add(cRem);
        lRem.name = "Reminder_Notification";
        var rPos = lRem.property("Transform").property("Position");
        rPos.setValueAtTime(1.5, [540, 1400, 0]);
        rPos.setValueAtTime(2.1, [540, 1140, 0]);
        
        var rScale = lRem.property("Transform").property("Scale");
        rScale.setValueAtTime(1.5, [75, 75, 100]);
        rScale.setValueAtTime(2.1, [102, 102, 100]);
        
        var rOp = lRem.property("Transform").property("Opacity");
        rOp.setValueAtTime(1.5, 0);
        rOp.setValueAtTime(1.9, 100);
        
        applyDropShadow(lRem, 25, 35, 80);
    }}


    // =========================================================================
    // SCENE 09: FINAL PRODUCT REVEAL & OUTRO (38.0s - 45.0s)
    // =========================================================================
    var comp9 = app.project.items.addComp("Scene09_FinalReveal", 1080, 1920, 1.0, 7.2, 30);
    var bg9 = comp9.layers.addSolid([0.015, 0.035, 0.015], "BG_Outro", 1080, 1920, 1.0);

    var neonRing = comp9.layers.addSolid([0.56, 0.82, 0.18], "Neon_Outro_Ring", 750, 750, 1.0);
    neonRing.property("Transform").property("Position").setValue([540, 1420, 0]);
    var nrScale = neonRing.property("Transform").property("Scale");
    nrScale.setValueAtTime(0, [60, 60, 100]);
    nrScale.setValueAtTime(2.0, [95, 95, 100]);
    var nrRot = neonRing.property("Transform").property("Rotation");
    nrRot.setValueAtTime(0, 0);
    nrRot.setValueAtTime(7.0, 180);
    var nrOp = neonRing.property("Transform").property("Opacity");
    nrOp.setValueAtTime(0, 0);
    nrOp.setValueAtTime(1.0, 25);
    applyGlow(neonRing, 90, 2.2);

    if (dashFootage && frameFootage) {{
        var fScreen = comp9.layers.add(dashFootage);
        var fPhone = comp9.layers.add(frameFootage);
        fScreen.parent = fPhone;
        fScreen.property("Transform").property("Position").setValue([470, 970, 0]);
        fScreen.property("Transform").property("Scale").setValue([96, 96, 100]);
        
        var fpPos = fPhone.property("Transform").property("Position");
        fpPos.setValueAtTime(0, [540, 1650, 0]);
        fpPos.setValueAtTime(1.2, [540, 1420, 0]);
        fpPos.setValueAtTime(7.0, [540, 1400, 0]);
        
        var fpScale = fPhone.property("Transform").property("Scale");
        fpScale.setValueAtTime(0, [55, 55, 100]);
        fpScale.setValueAtTime(1.2, [70, 70, 100]);
        fpScale.setValueAtTime(7.0, [72, 72, 100]);
        
        applyDropShadow(fPhone, 30, 45, 80);
    }}

    var cLogo = getFootage("branding/logo_namora.png");
    if (cLogo) {{
        var lLogo = comp9.layers.add(cLogo);
        lLogo.name = "Logo_Emblem";
        var lgPos = lLogo.property("Transform").property("Position");
        lgPos.setValueAtTime(0.5, [540, 280, 0]);
        lgPos.setValueAtTime(1.3, [540, 220, 0]);
        
        var lgScale = lLogo.property("Transform").property("Scale");
        lgScale.setValueAtTime(0.5, [30, 30, 100]);
        lgScale.setValueAtTime(1.3, [45, 45, 100]);
        
        var lgOp = lLogo.property("Transform").property("Opacity");
        lgOp.setValueAtTime(0.5, 0);
        lgOp.setValueAtTime(1.0, 100);
        
        applyDropShadow(lLogo, 20, 30, 80);
        applyGlow(lLogo, 35, 1.8);
    }}

    var tBrand = addStyledText(comp9, "NAMORA STORAGE", 72, [0.56, 0.82, 0.18], 380, 0.8, 7.0);
    applyGlow(tBrand, 35, 1.8);
    var tTag = addStyledText(comp9, "Kelola Stok. Lebih Mudah. Lebih Teratur.", 36, [1, 1, 1], 460, 1.2, 7.0);
    var tCta = addStyledText(comp9, "Mulai kelola stok barangmu dengan lebih praktis.", 28, [0.8, 0.9, 0.78], 530, 1.8, 7.0);


    // =========================================================================
    // MAIN COMPOSITION (1080x1920, 30fps, 45.0s)
    // =========================================================================
    var mainComp = app.project.items.addComp("NamoraStorage_Advertisement", 1080, 1920, 1.0, 45.0, 30);
    var mainBg = mainComp.layers.addSolid([0.015, 0.03, 0.015], "Main_BG", 1080, 1920, 1.0);
    
    var scenes = [
        {{ comp: comp1, start: 0.0, end: 4.1 }},
        {{ comp: comp2, start: 4.0, end: 8.1 }},
        {{ comp: comp3, start: 8.0, end: 13.1 }},
        {{ comp: comp4, start: 13.0, end: 18.1 }},
        {{ comp: comp5, start: 18.0, end: 25.1 }},
        {{ comp: comp6, start: 25.0, end: 29.1 }},
        {{ comp: comp7, start: 29.0, end: 34.1 }},
        {{ comp: comp8, start: 34.0, end: 38.1 }},
        {{ comp: comp9, start: 38.0, end: 45.0 }}
    ];

    for (var i = 0; i < scenes.length; i++) {{
        var sc = scenes[i];
        var sLayer = mainComp.layers.add(sc.comp);
        sLayer.startTime = sc.start;
        sLayer.inPoint = sc.start;
        sLayer.outPoint = sc.end;
        
        var op = sLayer.property("Transform").property("Opacity");
        if (sc.start > 0) {{
            op.setValueAtTime(sc.start, 0);
            op.setValueAtTime(sc.start + 0.15, 100);
        }}
        if (sc.end < 45.0) {{
            op.setValueAtTime(sc.end - 0.15, 100);
            op.setValueAtTime(sc.end, 0);
        }}
    }}

    // Master Audio Track
    var masterAudioFootage = getFootage("audio/master_audio_track.wav");
    if (masterAudioFootage) {{
        var aLayer = mainComp.layers.add(masterAudioFootage);
        aLayer.name = "Master_Audio_Soundtrack";
        aLayer.audioEnabled = true;
        writeLn("Added Master Audio Track to MainComp (duration: " + masterAudioFootage.duration + "s)");
    }}

    // Save project
    var projFile = new File(PROJ_FILE);
    app.project.save(projFile);
    writeLn("=== SUCCESS: SAVED EFFECTCRAFT PROJECT TO " + projFile.fsName + " ===");
}})();
'''

with open(SCRIPT_PATH, "w", encoding="utf-8") as f:
    f.write(jsx_content)

print(f"Generated {SCRIPT_PATH} successfully!")
