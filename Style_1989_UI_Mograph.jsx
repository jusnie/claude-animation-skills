/*
 * Style (Taylor Swift) — 1:1 UI-Mograph Kinetic Typography Edit
 * Adobe After Effects ExtendScript (.jsx) — ES3 Safe (AE CC 2020 - 2026)
 *
 * HOW TO USE:
 *   1. Open Adobe After Effects.
 *   2. Go to File > Scripts > Run Script File... and select this .jsx file.
 *   3. When prompted, select your "Style by Taylor Swift.mp3" audio file (or click Cancel to skip).
 *   4. Everything builds in one undoable step: 1080x1080 @ 60fps, 95 beat markers,
 *      3D Camera + Whip-Pan Nulls, 90% speed-graph curves, 180-deg Motion Blur,
 *      Optics Compensation whip-warps, Google Maps / iMessage / Spotify / Discord UIs.
 *   5. Optional: Swap built-in "Glow" on FX_MASTER with Deep Glow or add S_Shake!
 */

(function () {
    app.beginUndoGroup("Build Style 1989 UI-Mograph Edit");

    try {
        var W = 1080;
        var H = 1080;
        var FPS = 60;
        var DUR = 60.0;
        var BEATS = [0.0348, 0.685, 1.2771, 1.904, 2.531, 3.1695, 3.7965, 4.435, 5.062, 5.7005, 6.3274, 6.9544, 7.5813, 8.185, 8.8468, 9.4854, 10.1123, 10.7508, 11.3778, 12.0047, 12.6433, 13.2702, 13.9088, 14.5357, 15.1742, 15.8012, 16.4281, 17.0551, 17.6936, 18.3322, 18.9475, 19.586, 20.2246, 20.8515, 21.4785, 22.117, 22.7439, 23.3825, 24.0094, 24.648, 25.2749, 25.9019, 26.5288, 27.1673, 27.7943, 28.4328, 29.0598, 29.6983, 30.3253, 30.9638, 31.5907, 32.2177, 32.8562, 33.4832, 34.1101, 34.7487, 35.3872, 36.1767, 36.9546, 37.5931, 38.2317, 38.8586, 39.4855, 40.1241, 40.751, 41.378, 42.0049, 42.6318, 43.2704, 43.9089, 44.5359, 45.1628, 45.6504, 46.2425, 46.7534, 47.3803, 48.0073, 48.6342, 49.2727, 49.9113, 50.5382, 51.1652, 51.7921, 52.4307, 53.0576, 53.6961, 54.3231, 54.9616, 55.5886, 56.2271, 56.8424, 57.481, 58.1195, 58.7465, 59.3734];

        // Create Project if none exists
        if (!app.project) {
            app.newProject();
        }

        var comp = app.project.items.addComp("Style_1989_UI_Mograph", W, H, 1.0, DUR, FPS);
        comp.bgColor = [1, 1, 1];
        comp.motionBlur = true;
        comp.shutterAngle = 180;
        comp.shutterPhase = -90;
        comp.openInViewer();

        // ── Optional Audio Import ──
        var audioFile = File.openDialog("Select 'Style by Taylor Swift.mp3' (or Cancel to build visuals only)");
        if (audioFile) {
            var io = new ImportOptions(audioFile);
            if (io.canImportAs(ImportAsType.FOOTAGE)) {
                var audioItem = app.project.importFile(io);
                var audioLayer = comp.layers.add(audioItem);
                audioLayer.name = "AUDIO_Style";
                audioLayer.moveToEnd();
            }
        }

        // ── Helpers (ES3 safe) ──
        function hex(h) {
            h = h.replace("#", "");
            return [
                parseInt(h.substring(0, 2), 16) / 255,
                parseInt(h.substring(2, 4), 16) / 255,
                parseInt(h.substring(4, 6), 16) / 255
            ];
        }

        function setEase(prop, infIn, infOut) {
            var n = prop.numKeys;
            if (n < 1) return;
            var eIn = new KeyframeEase(0, infIn || 88);
            var eOut = new KeyframeEase(0, infOut || 88);
            var valType = prop.propertyValueType;
            var dims = 1;
            if (valType === PropertyValueType.TwoD || valType === PropertyValueType.TwoD_SPATIAL) dims = 2;
            else if (valType === PropertyValueType.ThreeD || valType === PropertyValueType.ThreeD_SPATIAL) dims = 3;

            var inArr = [], outArr = [];
            for (var d = 0; d < dims; d++) {
                inArr.push(eIn);
                outArr.push(eOut);
            }
            for (var k = 1; k <= n; k++) {
                try {
                    prop.setTemporalEaseAtKey(k, inArr, outArr);
                } catch (err) {}
            }
        }

        function addSolid(name, colorHex, inT, outT, is3D) {
            var l = comp.layers.addSolid(hex(colorHex), name, W, H, 1.0, DUR);
            l.inPoint = inT;
            l.outPoint = outT;
            if (is3D) l.threeDLayer = true;
            l.motionBlur = true;
            return l;
        }

        function addRectShape(name, w, h, radius, fillHex, strokeHex, strokeW, pos, inT, outT, parentLayer) {
            var sh = comp.layers.addShape();
            sh.name = name;
            sh.inPoint = inT;
            sh.outPoint = outT;
            sh.threeDLayer = true;
            sh.motionBlur = true;

            var grp = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            grp.name = "RectGroup";
            var contents = grp.property("ADBE Vectors Group");

            var rect = contents.addProperty("ADBE Vector Shape - Rect");
            rect.property("ADBE Vector Rect Size").setValue([w, h]);
            rect.property("ADBE Vector Rect Roundness").setValue(radius || 0);

            if (fillHex) {
                var fill = contents.addProperty("ADBE Vector Graphic - Fill");
                fill.property("ADBE Vector Fill Color").setValue(hex(fillHex));
            }
            if (strokeHex && strokeW > 0) {
                var stroke = contents.addProperty("ADBE Vector Graphic - Stroke");
                stroke.property("ADBE Vector Stroke Color").setValue(hex(strokeHex));
                stroke.property("ADBE Vector Stroke Width").setValue(strokeW);
            }

            sh.property("ADBE Transform Group").property("ADBE Position").setValue(pos);
            if (parentLayer) sh.parent = parentLayer;
            return sh;
        }

        function addText(name, txt, size, colorHex, fontName, pos, inT, outT, opts) {
            opts = opts || {};
            var l = comp.layers.addText(txt);
            l.name = name;
            l.inPoint = inT;
            l.outPoint = outT;
            l.threeDLayer = true;
            l.motionBlur = true;

            var textProp = l.property("ADBE Text Properties").property("ADBE Text Document");
            var td = textProp.value;
            td.resetCharStyle();
            td.fontSize = size;
            td.fillColor = hex(colorHex);
            td.applyFill = (opts.strokeOnly !== true);
            if (opts.strokeHex) {
                td.applyStroke = true;
                td.strokeColor = hex(opts.strokeHex);
                td.strokeWidth = opts.strokeW || 4;
                td.strokeOverFill = false;
            }
            try { td.font = fontName; } catch (e) {}
            td.justification = opts.align || ParagraphJustification.CENTER_JUSTIFY;
            td.tracking = opts.tracking || 0;
            textProp.setValue(td);

            // Center anchor point cleanly
            var r = l.sourceRectAtTime(inT + 0.05, false);
            var ax = r.left + r.width / 2;
            var ay = r.top + r.height / 2;
            if (opts.align === ParagraphJustification.LEFT_JUSTIFY) ax = r.left;
            l.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([ax, ay, 0]);
            l.property("ADBE Transform Group").property("ADBE Position").setValue(pos);

            // Optional native AE Per-Character Pop-In Text Animator
            if (opts.popIn) {
                var anim = l.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
                anim.name = "CharPopIn";
                var props = anim.property("ADBE Text Animator Properties");
                var pPos = props.addProperty("ADBE Text Position 3D");
                pPos.setValue([0, 48, 0]);
                var pSc = props.addProperty("ADBE Text Scale 3D");
                pSc.setValue([80, 80, 100]);
                var pOp = props.addProperty("ADBE Text Opacity");
                pOp.setValue(0);

                var sel = anim.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
                var adv = sel.property("ADBE Text Range Advanced");
                adv.property("ADBE Text Range Shape").setValue(3); // Ramp Up
                adv.property("ADBE Text Levels Max Ease").setValue(85);
                var off = sel.property("ADBE Text Percent Offset");
                off.setValueAtTime(inT, -100);
                off.setValueAtTime(inT + (opts.popDur || 0.38), 100);
                setEase(off, 85, 85);
            }

            // Optional native AE Typewriter Text Animator
            if (opts.typewriter) {
                var tAnim = l.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
                tAnim.name = "Typewriter";
                var tOp = tAnim.property("ADBE Text Animator Properties").addProperty("ADBE Text Opacity");
                tOp.setValue(0);
                var tSel = tAnim.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
                var tStart = tSel.property("ADBE Text Percent Start");
                tStart.setValueAtTime(inT + 0.05, 0);
                tStart.setValueAtTime(inT + (opts.typeDur || 1.35), 100);
            }

            if (opts.parent) l.parent = opts.parent;
            return l;
        }

        function addScalePop(layer, t0, fromSc, toSc, dur) {
            var sc = layer.property("ADBE Transform Group").property("ADBE Scale");
            sc.setValueAtTime(t0, [fromSc, fromSc, 100]);
            sc.setValueAtTime(t0 + (dur || 0.28), [toSc, toSc, 100]);
            setEase(sc, 90, 85);
        }

        // ── 1. Beat Markers & Section Markers on Comp Timeline ──
        var beatNull = comp.layers.addNull();
        beatNull.name = "BEAT_MARKERS_95_7_BPM";
        beatNull.enabled = false;
        beatNull.label = 1; // Red
        for (var b = 0; b < BEATS.length; b++) {
            var bm = new MarkerValue("B" + (b + 1));
            beatNull.property("ADBE Marker").setValueAtTime(BEATS[b], bm);
        }

        var sections = [
            [0.00, "ACT 1: Mixed Opener"],
            [1.90, "DROP: JAMES DEAN Ribbon"],
            [4.10, "ACT 2: Google Maps Search"],
            [7.90, "Google Maps Pin + Route"],
            [10.82, "Maps Sheet: Crashing Down"],
            [15.80, "ACT 3: Outlined STYLE Hero"],
            [21.25, "ACT 4: iMessage Bubbles"],
            [24.68, "WHITE T-SHIRT Pop"],
            [31.36, "ACT 5: Crashing Down Slam"],
            [36.15, "Spotify Now Playing"],
            [42.05, "ACT 6: Discord Voice Call"],
            [45.70, "Discord Chat Messages"],
            [56.40, "Discord Profile Card"],
            [58.60, "ACT 7: RGB Logo Outro"]
        ];
        for (var s = 0; s < sections.length; s++) {
            comp.markerProperty.setValueAtTime(sections[s][0], new MarkerValue(sections[s][1]));
        }

        // ── 2. 3D Camera + Master Whip-Pan Null Rig ──
        var camCtrl = comp.layers.addNull();
        camCtrl.name = "CAM_CTRL_WHIP";
        camCtrl.threeDLayer = true;
        camCtrl.label = 9; // Green
        camCtrl.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2, 0]);

        var camShake = comp.layers.addNull();
        camShake.name = "CAM_SHAKE_IMPACT";
        camShake.threeDLayer = true;
        camShake.label = 11; // Orange
        camShake.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2, 0]);
        camShake.parent = camCtrl;

        // Add Slider Control for beat impact shake amount
        var shakeSlider = camShake.property("ADBE Effect Parade").addProperty("ADBE Slider Control");
        shakeSlider.name = "ShakeAmount";
        var sProp = shakeSlider.property("ADBE Slider Control-0001");
        sProp.setValueAtTime(0, 0);
        var impactTimes = [1.90, 6.80, 11.86, 17.68, 24.68, 29.50, 32.06, 37.92, 40.42, 46.48, 55.90];
        for (var it = 0; it < impactTimes.length; it++) {
            var ti = impactTimes[it];
            sProp.setValueAtTime(ti - 0.02, 0);
            sProp.setValueAtTime(ti, 28);
            sProp.setValueAtTime(ti + 0.26, 0);
        }
        setEase(sProp, 85, 85);
        camShake.property("ADBE Transform Group").property("ADBE Position").expression =
            "var amp = effect('ShakeAmount')('Slider');\n" +
            "if (amp > 0.1) { wiggle(26, amp); } else { value; }";

        var cam = comp.layers.addCamera("Main_Camera_35mm", [W / 2, H / 2]);
        cam.property("ADBE Camera Options Group").property("ADBE Camera Zoom").setValue(1500);
        cam.parent = camShake;

        // Choreograph 3D Camera Whip-Pans & Speed-Graph Zooms across the 60s
        var cPos = camCtrl.property("ADBE Transform Group").property("ADBE Position");
        var cRotX = camCtrl.property("ADBE Transform Group").property("ADBE Rotate X");
        var cRotY = camCtrl.property("ADBE Transform Group").property("ADBE Rotate Y");
        var cRotZ = camCtrl.property("ADBE Transform Group").property("ADBE Rotate Z");

        // Keyframes: [time, x, y, z, rx, ry, rz]
        var camKeys = [
            [0.00, 540, 540,    0,   0,   0,   0],
            [1.82, 540, 540,  120,   0,   0,  -2],
            [1.94, 540, 540, -140,   0,   0,   0],
            [3.95, 540, 540,  -40,   0,   0,   0],
            [4.15, 540, 540, -260,  14,  -6,  -6],
            [6.25, 540, 520, -340,  10,   4,  -3],
            [7.85, 540, 540, -480,   0,   0,   4],
            [8.05, 540, 540,  -60,   0,   0,   0],
            [10.82, 540, 540, -140,  4,   0,  -2],
            [15.65, 540, 540, -240,  0,   0,  -4],
            [15.85, 540, 540,   80,  0,   0,   0],
            [17.68, 540, 540, -210,  0,   0,   0],
            [21.15, 540, 540,  -60,  0,   0,   0],
            [21.35, 540, 540, -160,  6,  10,  -3],
            [24.68, 540, 540, -280, -4, -10,   3],
            [29.26, 540, 540, -180,  6,   8,  -3],
            [31.36, 540, 540, -320,  0,   0,  -6],
            [32.06, 540, 540, -120,  0,   0,   0],
            [36.15, 540, 540, -200,  8, -12,  -2],
            [38.90, 540, 540, -310, -4,  10,   2],
            [42.05, 540, 540,  -80, 18,   0,   0],
            [44.80, 540, 540, -240,  0, -14,  -2],
            [45.80, 540, 540, -140,  2,   8,   1],
            [51.82, 540, 520, -210, -3,  -8,  -1],
            [56.40, 540, 540, -220, -8,  10,   2],
            [58.60, 540, 540,    0,  0,   0,   0]
        ];
        for (var ck = 0; ck < camKeys.length; ck++) {
            var k = camKeys[ck];
            cPos.setValueAtTime(k[0], [k[1], k[2], k[3]]);
            cRotX.setValueAtTime(k[0], k[4]);
            cRotY.setValueAtTime(k[0], k[5]);
            cRotZ.setValueAtTime(k[0], k[6]);
        }
        setEase(cPos, 90, 90);
        setEase(cRotX, 90, 90);
        setEase(cRotY, 90, 90);
        setEase(cRotZ, 90, 90);

        // ── 3. ACT 1 (0.00 - 4.10s): Mixed-Font Opener + Outlined JAMES DEAN Ribbon Wipe ──
        addSolid("BG_Act1_White", "#FFFFFF", 0.0, 4.10, false);
        addText("A1_Header", "style\nTaylor Swift", 20, "#222222", "Arial-BoldMT", [540, 74, 0], 0.0, 4.10);
        addText("A1_Footer", "\"Style\" is a song by Taylor Swift from her fifth studio album, 1989.", 16, "#444444", "ArialMT", [540, 1015, 0], 0.0, 4.10);

        addText("A1_you", "you", 142, "#3D4147", "Georgia-Bold", [420, 480, 0], 0.35, 1.88, { popIn: true, popDur: 0.30 });
        addText("A1_got", "got", 156, "#2B8AF6", "Georgia-BoldItalic", [645, 480, 0], 0.95, 1.88, { popIn: true, popDur: 0.30 });
        addText("A1_that", "that", 142, "#3D4147", "Georgia-Bold", [540, 610, 0], 1.38, 1.88, { popIn: true, popDur: 0.28 });

        // Outlined JAMES DEAN + Sweeping Blue Dot & Ribbon Fill (Track Matte!)
        addText("A1_JAMES_Outline", "JAMES DEAN", 154, "#FFFFFF", "Arial-Black", [540, 500, 0], 1.88, 4.10, { strokeOnly: true, strokeHex: "#CFD4DD", strokeW: 4 });
        var jamesMatte = addText("A1_JAMES_Matte", "JAMES DEAN", 154, "#FFFFFF", "Arial-Black", [540, 500, 0], 1.88, 4.10);
        var jamesRibbon = addRectShape("A1_JAMES_Ribbon", 1080, 260, 0, "#E62B45", null, 0, [-540, 500, 0], 1.88, 4.10);
        var jrPos = jamesRibbon.property("ADBE Transform Group").property("ADBE Position");
        jrPos.setValueAtTime(1.88, [-540, 500, 0]);
        jrPos.setValueAtTime(3.05, [540, 500, 0]);
        setEase(jrPos, 92, 92);
        try { jamesRibbon.setTrackMatte(jamesMatte, TrackMatteType.ALPHA); } catch (e) { jamesRibbon.trackMatteType = TrackMatteType.ALPHA; }

        var blueDot = addRectShape("A1_BlueDot", 96, 96, 48, "#0B63F6", "#FFFFFF", 10, [80, 535, -10], 1.88, 3.25);
        var bdPos = blueDot.property("ADBE Transform Group").property("ADBE Position");
        bdPos.setValueAtTime(1.88, [80, 535, -10]);
        bdPos.setValueAtTime(3.05, [1000, 535, -10]);
        setEase(bdPos, 92, 92);

        addText("A1_daydream", "daydream", 118, "#2B8AF6", "Georgia-BoldItalic", [540, 640, 0], 3.12, 4.10, { popIn: true, popDur: 0.35 });

        // ── 4. ACT 2 (4.10 - 15.80s): Google Maps iOS Search + Map + Bottom Sheet ──
        addSolid("BG_Act2_White", "#FFFFFF", 4.10, 15.80, false);
        addText("GM_Time", "9:41", 28, "#111111", "Arial-BoldMT", [185, 220, 0], 4.10, 7.90);
        addRectShape("GM_SearchBar", 840, 96, 48, "#FFFFFF", "#E0E3E8", 2, [540, 330, 0], 4.10, 7.90);
        addRectShape("GM_PinIcon", 34, 34, 17, "#EA4335", "#FFFFFF", 4, [170, 330, -2], 4.10, 7.90);
        addText("GM_Query1", "Look in your eye...", 36, "#1F1F1F", "Arial-BoldMT", [215, 330, -4], 4.12, 6.22, { align: ParagraphJustification.LEFT_JUSTIFY, typewriter: true, typeDur: 1.45 });
        addText("GM_Query2", "And I got that red lip", 36, "#C91830", "Arial-BoldMT", [215, 330, -4], 6.24, 7.90, { align: ParagraphJustification.LEFT_JUSTIFY, typewriter: true, typeDur: 1.20 });
        addRectShape("GM_Pill1", 160, 56, 28, "#FFFFFF", "#E0E3E8", 2, [200, 440, 0], 4.10, 7.90);
        addText("GM_Pill1_Txt", "Home", 24, "#222222", "Arial-BoldMT", [200, 440, -2], 4.10, 7.90);
        addRectShape("GM_Pill2", 150, 56, 28, "#FFFFFF", "#E0E3E8", 2, [380, 440, 0], 4.10, 7.90);
        addText("GM_Pill2_Txt", "Gas", 24, "#222222", "Arial-BoldMT", [380, 440, -2], 4.10, 7.90);
        addRectShape("GM_Pill3", 170, 56, 28, "#FFFFFF", "#E0E3E8", 2, [560, 440, 0], 4.10, 7.90);
        addText("GM_Pill3_Txt", "Hotels", 24, "#222222", "Arial-BoldMT", [560, 440, -2], 4.10, 7.90);

        // Map & Place Bottom Sheet (7.90 - 15.80s)
        addRectShape("GM_MapBg", 1200, 1200, 0, "#EEF1F4", null, 0, [540, 540, 20], 7.90, 15.80);
        addRectShape("GM_Park", 360, 260, 80, "#C8E6C9", null, 0, [140, 320, 18], 7.90, 15.80);
        addRectShape("GM_Highway", 32, 1200, 0, "#FFE082", null, 0, [710, 540, 16], 7.90, 15.80);
        addRectShape("GM_Route", 460, 18, 9, "#00B0FF", null, 0, [450, 460, 12], 7.90, 15.80);
        var mapPin = addRectShape("GM_RedPin", 76, 76, 38, "#EA4335", "#FFFFFF", 8, [680, 330, 8], 8.15, 15.80);
        addScalePop(mapPin, 8.15, 0, 100, 0.35);
        addText("GM_MapLyric1", "classic thing", 78, "#1F242D", "Arial-Black", [390, 310, 6], 8.00, 15.80, { popIn: true });
        addText("GM_MapLyric2", "that you like", 52, "#E62B45", "Georgia-BoldItalic", [390, 385, 6], 9.20, 15.80, { popIn: true });

        // Sliding Bottom Sheet Null (10.82 - 15.80s)
        var sheetNull = comp.layers.addNull();
        sheetNull.name = "GM_Sheet_Ctrl";
        sheetNull.threeDLayer = true;
        sheetNull.inPoint = 10.82;
        sheetNull.outPoint = 15.80;
        var shPos = sheetNull.property("ADBE Transform Group").property("ADBE Position");
        shPos.setValueAtTime(10.82, [540, 1400, -10]);
        shPos.setValueAtTime(11.45, [540, 740, -10]);
        shPos.setValueAtTime(13.50, [540, 740, -10]);
        shPos.setValueAtTime(15.20, [540, 440, -10]);
        setEase(shPos, 90, 90);

        addRectShape("GM_SheetCard", 1080, 980, 42, "#FFFFFF", "#DADCE0", 2, [540, 740, -10], 10.82, 15.80, sheetNull);
        addText("GM_ShTitle", "Crashing Down", 58, "#111111", "Arial-Black", [120, 380, -14], 10.82, 15.80, { align: ParagraphJustification.LEFT_JUSTIFY, parent: sheetNull });
        addText("GM_ShStars", "5.0  ★★★★★  (1989)  ·  5 min", 28, "#5F6368", "Arial-BoldMT", [120, 445, -14], 10.82, 15.80, { align: ParagraphJustification.LEFT_JUSTIFY, parent: sheetNull });
        addText("GM_ShSub", "we come back every time", 38, "#111111", "Arial-BoldMT", [120, 505, -14], 13.50, 15.80, { align: ParagraphJustification.LEFT_JUSTIFY, popIn: true, parent: sheetNull });
        addRectShape("GM_BtnDir", 240, 68, 34, "#0B7B7D", null, 0, [240, 600, -14], 10.82, 15.80, sheetNull);
        addText("GM_BtnDirTxt", "Directions", 28, "#FFFFFF", "Arial-BoldMT", [240, 600, -16], 10.82, 15.80, { parent: sheetNull });

        // ── 5. ACT 3 (15.80 - 21.25s): Outlined STYLE Hero Ribbon Mask ──
        addSolid("BG_Act3_White", "#FFFFFF", 15.80, 21.25, false);
        addText("A3_Pre1", "'cause we never", 96, "#3D4147", "Georgia-Bold", [540, 470, 0], 15.80, 17.65, { popIn: true });
        addText("A3_Pre2", "go out of", 96, "#E62B45", "Georgia-BoldItalic", [540, 585, 0], 16.60, 17.65, { popIn: true });

        addText("A3_STYLE_Outline", "STYLE", 280, "#FFFFFF", "Arial-Black", [540, 540, 0], 17.65, 21.25, { strokeOnly: true, strokeHex: "#CFD4DD", strokeW: 5 });
        var styleMatte = addText("A3_STYLE_Matte", "STYLE", 280, "#FFFFFF", "Arial-Black", [540, 540, 0], 17.65, 21.25);
        var styleRibbon = addRectShape("A3_STYLE_Ribbon", 1100, 380, 0, "#E62B45", null, 0, [-560, 540, 0], 17.65, 21.25);
        var srPos = styleRibbon.property("ADBE Transform Group").property("ADBE Position");
        srPos.setValueAtTime(17.65, [-560, 540, 0]);
        srPos.setValueAtTime(18.90, [540, 540, 0]);
        setEase(srPos, 92, 92);
        try { styleRibbon.setTrackMatte(styleMatte, TrackMatteType.ALPHA); } catch (e) { styleRibbon.trackMatteType = TrackMatteType.ALPHA; }

        // ── 6. ACT 4 (21.25 - 31.36s): iOS iMessage Bubbles ──
        addSolid("BG_Act4_iMsg", "#F5F6F8", 21.25, 31.36, false);
        addText("IM_Hdr", "iMessage · Today 23:35", 24, "#8E8E93", "Arial-BoldMT", [540, 96, 0], 21.25, 31.36);

        var b1 = addRectShape("IM_B1", 720, 130, 36, "#E9E9EB", null, 0, [440, 290, 0], 21.26, 31.36);
        addScalePop(b1, 21.26, 75, 100, 0.30);
        addText("IM_T1", "You got that long hair, slicked back", 38, "#111111", "Arial-BoldMT", [440, 290, -4], 21.26, 31.36, { parent: b1 });

        var b2 = addRectShape("IM_B2", 540, 124, 36, "#007AFF", null, 0, [710, 455, 0], 24.66, 31.36);
        addScalePop(b2, 24.66, 70, 100, 0.26);
        addText("IM_T2", "WHITE T-SHIRT", 56, "#FFFFFF", "Arial-Black", [710, 455, -4], 24.66, 31.36, { parent: b2 });

        var b3 = addRectShape("IM_B3", 700, 124, 36, "#E9E9EB", null, 0, [430, 620, 0], 26.42, 31.36);
        addScalePop(b3, 26.42, 75, 100, 0.30);
        addText("IM_T3", "And I got that good girl faith", 40, "#111111", "Arial-BoldMT", [430, 620, -4], 26.42, 31.36, { parent: b3 });

        var b4 = addRectShape("IM_B4", 620, 124, 36, "#111111", null, 0, [670, 785, 0], 29.26, 31.36);
        addScalePop(b4, 29.26, 70, 100, 0.28);
        addText("IM_T4", "and a tight little skirt", 44, "#FFFFFF", "Arial-Black", [670, 785, -4], 29.26, 31.36, { parent: b4 });

        // ── 7. ACT 5 (31.36 - 42.05s): Kinetic Slam -> Spotify Now Playing ──
        addSolid("BG_Act5_White", "#FFFFFF", 31.36, 36.15, false);
        var kCrash = addText("A5_CRASH", "CRASHING", 150, "#E62B45", "Arial-Black", [540, 430, 0], 32.04, 36.15, { popIn: true, popDur: 0.24 });
        addScalePop(kCrash, 32.04, 135, 100, 0.24);
        var kDown = addText("A5_DOWN", "DOWN", 164, "#111111", "Arial-Black", [540, 575, 0], 32.88, 36.15, { popIn: true, popDur: 0.24 });
        addScalePop(kDown, 32.88, 135, 100, 0.24);
        addText("A5_Back", "we come back every time", 74, "#0B63F6", "Georgia-BoldItalic", [540, 710, 0], 33.96, 36.15, { popIn: true, popDur: 0.35 });

        // Spotify Now Playing Card (36.15 - 42.05s)
        addSolid("BG_Act5_Spot", "#0E1614", 36.15, 42.05, false);
        var spCard = addRectShape("SP_Card", 820, 640, 42, "#181A1E", "#2C3038", 2, [540, 540, 0], 36.15, 42.05);
        addRectShape("SP_Art", 136, 136, 20, "#E62B45", null, 0, [260, 350, -4], 36.15, 42.05, spCard);
        addText("SP_ArtTxt", "Style", 40, "#FAF3E8", "Georgia-BoldItalic", [260, 350, -6], 36.15, 42.05, { parent: spCard });
        addText("SP_Title", "Style", 46, "#FFFFFF", "Arial-Black", [360, 330, -4], 36.15, 42.05, { align: ParagraphJustification.LEFT_JUSTIFY, parent: spCard });
        addText("SP_Artist", "Taylor Swift · 1989", 28, "#B3B3B3", "ArialMT", [360, 382, -4], 36.15, 42.05, { align: ParagraphJustification.LEFT_JUSTIFY, parent: spCard });
        addRectShape("SP_LyricBox", 720, 240, 26, "#1DB954", null, 0, [540, 595, -4], 36.15, 42.05, spCard);
        addText("SP_L1", "'Cause we never go out of style", 44, "#FFFFFF", "Arial-Black", [540, 555, -8], 36.15, 38.90, { popIn: true, parent: spCard });
        addText("SP_L2", "We never go out of style", 50, "#FFFFFF", "Arial-Black", [540, 595, -8], 38.90, 42.05, { popIn: true, parent: spCard });

        // ── 8. ACT 6 (42.05 - 58.60s): Discord Dark Mode UI ──
        addSolid("BG_Act6_Discord", "#1E1F22", 42.05, 58.60, false);

        // Voice Call (42.05 - 44.80s)
        addRectShape("DC_Av1Card", 310, 220, 24, "#2B2D31", null, 0, [340, 420, 0], 42.05, 44.80);
        addRectShape("DC_Av1", 110, 110, 55, "#E62B45", "#23A55A", 8, [340, 405, -4], 42.05, 44.80);
        addText("DC_Av1T", "T", 46, "#FFFFFF", "Arial-Black", [340, 405, -6], 42.05, 44.80);
        addRectShape("DC_Av2Card", 310, 220, 24, "#2B2D31", null, 0, [740, 420, 0], 42.05, 44.80);
        addRectShape("DC_Av2", 110, 110, 55, "#2B8AF6", "#23A55A", 6, [740, 405, -4], 42.05, 44.80);
        addText("DC_Av2S", "S", 46, "#FFFFFF", "Arial-Black", [740, 405, -6], 42.05, 44.80);
        addRectShape("DC_Hangup", 110, 72, 36, "#DA373C", null, 0, [540, 640, -2], 42.05, 44.80);
        addText("DC_SoGoes", "so it goes...", 86, "#F2F3F5", "Georgia-BoldItalic", [540, 840, 0], 42.12, 44.80, { popIn: true });

        // Discord Chat Messages (44.80 - 56.40s)
        addText("DC_M1", "T  Today at 23:35\nHe can't keep his wild eyes", 40, "#F2F3F5", "Arial-BoldMT", [140, 300, 0], 44.80, 56.40, { align: ParagraphJustification.LEFT_JUSTIFY, popIn: true });
        addText("DC_M2", "T  Today at 23:35\non the road...", 40, "#DBDEE1", "Arial-BoldMT", [140, 470, 0], 47.45, 56.40, { align: ParagraphJustification.LEFT_JUSTIFY, popIn: true });
        addText("DC_M3", "S  Today at 23:36\nTakes me home", 40, "#DBDEE1", "Arial-BoldMT", [140, 640, 0], 51.82, 56.40, { align: ParagraphJustification.LEFT_JUSTIFY, popIn: true });
        addText("DC_M4", "S  Today at 23:36\nLights are off.", 44, "#FF5A6E", "Arial-Black", [140, 810, 0], 54.82, 56.40, { align: ParagraphJustification.LEFT_JUSTIFY, popIn: true });

        // Discord Profile Card (56.40 - 58.60s)
        var profCard = addRectShape("DC_ProfCard", 720, 700, 32, "#111214", "#2B2D31", 2, [540, 540, 0], 56.40, 58.60);
        addRectShape("DC_ProfBanner", 720, 170, 0, "#9E1224", null, 0, [540, 275, -2], 56.40, 58.60, profCard);
        addRectShape("DC_ProfAv", 136, 136, 68, "#232738", "#111214", 10, [290, 360, -4], 56.40, 58.60, profCard);
        addText("DC_ProfName", "Style", 48, "#FFFFFF", "Arial-Black", [230, 470, -4], 56.40, 58.60, { align: ParagraphJustification.LEFT_JUSTIFY, parent: profCard });
        addText("DC_ProfStatus", "he's taking off his coat", 36, "#F2B866", "Arial-BoldMT", [230, 545, -4], 56.40, 58.60, { align: ParagraphJustification.LEFT_JUSTIFY, popIn: true, parent: profCard });
        addRectShape("DC_ProfSpot", 620, 150, 20, "#1E1F22", null, 0, [540, 710, -4], 56.40, 58.60, profCard);
        addText("DC_ProfSpotTxt", "LISTENING TO SPOTIFY\nStyle — Taylor Swift", 28, "#DBDEE1", "Arial-BoldMT", [260, 710, -6], 56.40, 58.60, { align: ParagraphJustification.LEFT_JUSTIFY, parent: profCard });

        // ── 9. ACT 7 (58.60 - 60.00s): Pitch-Black Monogram Logo Outro ──
        addSolid("BG_Act7_Black", "#000000", 58.60, 60.00, false);
        var logo = addText("A7_Logo", "S", 260, "#FFFFFF", "Georgia-BoldItalic", [540, 540, 0], 58.60, 60.00);
        addScalePop(logo, 58.60, 60, 100, 0.42);

        // ── 10. MASTER FX ADJUSTMENT LAYER (Motion Tile + Optics Compensation Whip-Warp + Glow) ──
        var fx = comp.layers.addSolid([1, 1, 1], "FX_MASTER_AE_SAUCE", W, H, 1.0, DUR);
        fx.adjustmentLayer = true;
        fx.label = 10; // Purple
        fx.moveToBeginning();

        // Motion Tile (Mirror Edges prevents black borders during camera shakes & whip-pans)
        try {
            var mt = fx.property("ADBE Effect Parade").addProperty("ADBE Tile");
            mt.property("ADBE Tile-0004").setValue(200); // Output Width
            mt.property("ADBE Tile-0005").setValue(200); // Output Height
            mt.property("ADBE Tile-0006").setValue(1);   // Mirror Edges ON
        } catch (e) {}

        // Optics Compensation (classic AE whip-pan lens warp on major scene transitions!)
        try {
            var opt = fx.property("ADBE Effect Parade").addProperty("ADBE Optics Compensation");
            opt.property("ADBE Optics Compensation-0002").setValue(1); // Reverse Lens Distortion ON
            var fov = opt.property("ADBE Optics Compensation-0001");
            fov.setValueAtTime(0, 0);
            var whipTimes = [1.90, 4.10, 7.90, 15.80, 21.25, 31.36, 36.15, 42.05, 56.40, 58.60];
            for (var wt = 0; wt < whipTimes.length; wt++) {
                var tw = whipTimes[wt];
                fov.setValueAtTime(tw - 0.14, 0);
                fov.setValueAtTime(tw, 68);
                fov.setValueAtTime(tw + 0.18, 0);
            }
            setEase(fov, 90, 90);
        } catch (e) {}

        // Built-in Glow (swap with Deep Glow if installed!)
        try {
            var gl = fx.property("ADBE Effect Parade").addProperty("ADBE Glo2");
            gl.property("ADBE Glo2-0002").setValue(78);   // Glow Threshold
            gl.property("ADBE Glo2-0003").setValue(38);   // Glow Radius
            gl.property("ADBE Glo2-0004").setValue(0.35); // Glow Intensity
        } catch (e) {}

        alert("Style_1989_UI_Mograph built!\n\n" +
              "- 1080x1080 @ 60fps, 180-deg Motion Blur ON\n" +
              "- 95 exact beat markers + 14 section markers\n" +
              "- 3D Camera + Whip-Pan Nulls + Optics Compensation warp\n\n" +
              "Tip: Swap 'Glow' on FX_MASTER_AE_SAUCE with Deep Glow or add Sapphire S_Shake!");
    } catch (err) {
        alert("Script error at line " + err.line + ": " + err.toString());
    }

    app.endUndoGroup();
})();
