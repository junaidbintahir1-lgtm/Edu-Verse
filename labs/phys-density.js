/* EduVerse lab: density of solids and liquids. The mass comes from an electronic balance. The volume comes from a ruler
   (rectangular blocks), from the rise in water level in a measuring cylinder (irregular solids) or from the cylinder scale
   (liquids). The student identifies each material by comparing its density with a table of accepted values. */
(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'phys-density',
  title: 'Density of solids and liquids',
  papers: { o: 'Practical and Alternative to Practical papers' },
  aim: 'Find the density of rectangular blocks, irregular solids and a liquid, and use the results to identify the materials.',
  theory: 'Density is the mass of each unit of volume: ρ = m ÷ V, in g/cm³. The volume of a rectangular block is length × width × height. The volume of an irregular solid equals the volume of water it displaces, V₂ − V₁. Note that 1 g/cm³ = 1000 kg/m³.',
  apparatus: ['electronic balance reading to 0.1 g', '30 cm ruler marked in millimetres', '100 cm³ measuring cylinder with 1 cm³ divisions', 'rectangular metal blocks A, B and C, each in three sizes', 'a stone, a set of identical keys and a glass stopper, each on a thread', 'liquids P and Q', 'water and paper towels'],
  method: ['Choose an object and a piece. Put it on the balance and note its mass. Find the mass first, while the object is dry.', 'Rectangular block: measure the length, width and height with the ruler. Read each one to the nearest 0.1 cm.', 'Irregular solid: pour water into the measuring cylinder and read the level V₁. Lower the object gently on a thread until it is completely covered, then read the new level V₂.', 'Liquid: put the empty, dry measuring cylinder on the balance (m₁). Pour in the liquid, read its volume, and note the new balance reading (m₂). The mass of the liquid is m₂ − m₁.', 'Record the readings. The table works out the volume and the density.', 'Repeat with other pieces of the same material and look at the graph of mass against volume. Its gradient is the density.', 'Compare each density with the table of accepted densities to identify the material.'],
  safety: ['Read the measuring cylinder with your eye level with the bottom of the meniscus, to avoid parallax error.', 'Lower the object gently on a thread. Dropping it splashes water out and can crack the glass.', 'Find the mass before the volume, or dry the object first. Water on the object adds to the balance reading.', 'Make sure the object is completely under water and that no air bubbles cling to it.', 'Check that the balance reads zero before you use it.', 'Put the zero of the ruler exactly at one edge of the block and look straight down at the scale.', 'Wipe up spilt water at once so that nobody slips.'],
  setup: function (b) {
    var C = b.col, A = b.art, esc = window.EV.esc, CYL = 86.4, PX = 2.8;
    /* blocks: [name, [length, width, height] in cm]. irregular solids: [name, volume in cm³, drawn width, drawn height, keys drawn] */
    var OBJ = {
      A: { name: 'Block A', type: 'block', kind: 'metal', rho: 2.70, col: '#c3cbd4', pieces: [['small', [2.52, 1.98, 1.51]], ['medium', [3.48, 2.52, 2.01]], ['large', [4.52, 2.98, 2.51]]] },
      B: { name: 'Block B', type: 'block', kind: 'metal', rho: 7.85, col: '#7f8997', pieces: [['small', [2.02, 1.98, 1.51]], ['medium', [3.02, 1.99, 1.98]], ['large', [3.98, 2.52, 2.01]]] },
      C: { name: 'Block C', type: 'block', kind: 'metal', rho: 8.94, col: '#c9793f', pieces: [['small', [2.48, 1.52, 1.49]], ['medium', [3.03, 2.48, 1.51]], ['large', [4.01, 2.49, 2.02]]] },
      stone: { name: 'Stone', type: 'irr', kind: 'stone', rho: 2.68, col: '#8f877b', pieces: [['small', 5.8, 26, 22], ['medium', 9.4, 30, 28], ['large', 13.7, 34, 34]] },
      keys: { name: 'Keys', type: 'irr', kind: 'metal', rho: 7.85, col: '#aab3be', pieces: [['1 key', 1.21, 14, 62, 1], ['5 keys', 6.05, 26, 62, 3], ['10 keys', 12.1, 34, 62, 4]] },
      stopper: { name: 'Glass stopper', type: 'irr', kind: 'glass', rho: 2.50, col: C.glass, pieces: [['small', 5.2, 20, 32], ['medium', 8.8, 24, 40], ['large', 12.6, 28, 48]] },
      P: { name: 'Liquid P', type: 'liq', kind: 'liquid', rho: 1.00, col: C.water, pieces: [['', 0]] },
      Q: { name: 'Liquid Q', type: 'liq', kind: 'liquid', rho: 0.92, col: 'rgba(240,200,70,.42)', pieces: [['', 0]] }
    };
    var ACC = { metal: [['aluminium', 2.7, '2.7'], ['iron or steel', 7.9, '7.9'], ['copper', 8.9, '8.9'], ['lead', 11.3, '11.3']], liquid: [['ethanol', 0.79, '0.79'], ['cooking oil', 0.92, '0.92'], ['water', 1, '1.00'], ['glycerol', 1.26, '1.26']], stone: [['granite', 2.7, '2.7']], glass: [['glass', 2.5, '2.5']] };
    var o = OBJ.A, loc = 'bench', got = {}, wet = false, water = 50, dip = 1, shown = null, fresh = false, moving = false, seq = 0;
    function pc() { return o.pieces[cPiece()] || o.pieces[0]; }
    function vol() { var p = pc()[1]; return o.type === 'block' ? p[0] * p[1] * p[2] : p; }
    function r1(v) { return Math.round(v * 10) / 10; }
    function half(v) { return Math.round(v * 2) / 2; }
    function shift() { var e = cEye(); return e === 'above' ? 1.3 : e === 'below' ? -1.3 : 0; }
    function name() { return o.type === 'liq' ? o.name : o === OBJ.keys ? pc()[0] : o.name + ' (' + pc()[0] + ')'; }
    function vis(ctl, on) { ctl.el.parentNode.style.display = on ? '' : 'none'; }
    function ready() { return o.type === 'block' ? got.m != null && !!got.d : o.type === 'irr' ? got.m != null && loc === 'cyl' && !moving && !!got.ok : got.m1 != null && got.m2 != null && water > 0; }

    b.stageSize(640, 410);
    var cObj = b.control({ id: 'obj', label: 'Object', type: 'select', value: 'A', options: [['A', 'Block A (metal)'], ['B', 'Block B (metal)'], ['C', 'Block C (metal)'], ['stone', 'Stone'], ['keys', 'Keys'], ['stopper', 'Glass stopper'], ['P', 'Liquid P'], ['Q', 'Liquid Q']], onChange: pickObj });
    var cPiece = b.control({ id: 'piece', label: 'Piece', type: 'select', value: 0, options: [[0, 'small'], [1, 'medium'], [2, 'large']], onChange: function () { putBack(); b.note(''); } });
    var cVol = b.control({ id: 'vol', label: 'Poured into the cylinder (about)', type: 'range', min: 0, max: 90, step: 5, value: 50, unit: 'cm³', onChange: pour });
    var cEye = b.control({ id: 'eye', label: 'Your eye when you read the cylinder', type: 'select', value: 'level', options: [['level', 'level with the meniscus'], ['above', 'above the meniscus'], ['below', 'below the meniscus']], onChange: function () { b.note(eyeMsg(), 'bad'); if (o.type === 'liq') fresh = true; sync(); } });
    function eyeMsg() { var v = cEye(); return v === 'level' ? '' : 'Your eye is ' + v + ' the meniscus, so the reading looks too ' + (v === 'above' ? 'high' : 'low') + '. This is parallax error. Read the scale with your eye level with the bottom of the meniscus.'; }
    var cThread = b.control({ id: 'thread', label: 'Lower the object gently on a thread', type: 'toggle', value: true });

    function putBack() { seq++; loc = 'bench'; got = {}; wet = false; shown = null; dip = 1; moving = false; fresh = false; cVol.disable(false); sync(); }
    function pickObj(v) {
      o = OBJ[v] || OBJ.A; var t = o.type;
      cPiece.el.innerHTML = o.pieces.map(function (p, i) { return '<option value="' + i + '">' + p[0] + '</option>'; }).join('');
      vis(cPiece, t !== 'liq'); vis(cVol, t !== 'block'); vis(cEye, t !== 'block'); vis(cThread, t === 'irr');
      cVol.el.min = t === 'liq' ? 0 : 10;
      if (t === 'liq') { cVol.set(0); water = 0; } else if (t === 'irr') { cVol.set(50); water = 50 + b.rand(-1.4, 1.4); }
      putBack(); b.note('');
    }
    function pour(v) {
      if (o.type === 'liq') { water = v > 0 ? v + b.rand(-1.4, 1.4) : 0; got.m2 = null; fresh = true; if (loc === 'balance') readCyl(); else b.note(''); }
      else if (loc !== 'cyl') water = v + b.rand(-1.4, 1.4);
      sync();
    }
    function readCyl() {
      shown = r1(CYL + o.rho * water + b.noise(0.03)); fresh = true;
      if (water > 0) { got.m2 = shown; b.note(got.m1 == null ? 'You have not found the mass of the empty cylinder yet. Set the volume to 0 to empty and dry the cylinder, and weigh it.' : '', 'gold'); }
      else { got.m1 = shown; got.m2 = null; b.note(''); }
    }
    function weigh() {
      if (moving) return;
      if (loc === 'balance') { loc = 'bench'; shown = null; sync(); return; }
      if (o.type === 'liq') { loc = 'balance'; readCyl(); sync(); return; }
      if (loc === 'cyl') { wet = true; got.V1 = null; got.ok = false; cVol.disable(false); }
      loc = 'balance'; got.wet = wet; fresh = true;
      shown = got.m = r1(o.rho * vol() + (wet ? b.rand(0.3, 0.7) : 0) + b.noise(0.03));
      b.note(wet ? 'The object is wet. The water on it adds to the balance reading, so this mass is too large. Dry the object and weigh it again. Next time, find the mass before the volume.' : '', 'bad');
      sync();
    }
    function measure() {
      if (moving) return;
      if (o.type === 'block') { loc = 'ruler'; shown = null; fresh = true; got.d = pc()[1].map(function (x) { return x + b.noise(0.012); }); b.note(''); sync(); return; }
      if (loc === 'cyl') { loc = 'bench'; wet = true; got.V1 = null; got.ok = false; cVol.disable(false); b.note(''); sync(); return; }
      var run = ++seq, drop = !cThread();
      shown = null; got.V1 = water + shift(); got.ok = false; got.drop = drop; loc = 'cyl'; moving = true; dip = 0; cVol.disable(true); b.note(''); sync();
      b.tween(drop ? 350 : 1000, function (k) { if (run === seq) dip = k; }, function () {
        if (run !== seq) return;
        moving = false; dip = 1; fresh = true;
        if (drop) water -= b.rand(1.2, 2.4);
        var lev = water + vol();
        if (lev > 100) b.note('The water has risen above the 100 cm³ mark, so the second level cannot be read. Lift the object out and start with less water.', 'bad');
        else if (PX * lev < pc()[3] + 3) b.note('The object is not completely under water, so the rise in level is less than its volume. Lift it out and start with more water.', 'bad');
        else { got.ok = true; b.note(drop ? 'You dropped the object in. Water splashed out, so the second level is too low and the volume will be too small. A heavy object can also crack the glass. Lift it out and lower it gently on a thread.' : eyeMsg(), 'bad'); }
        sync();
      });
    }
    function record() {
      var row = { obj: name(), grp: o.name, kind: o.kind }, sh = shift(), t = o.type;
      if (t === 'block') { row.m = got.m; row.l = r1(got.d[0]); row.w = r1(got.d[1]); row.h = r1(got.d[2]); }
      else if (t === 'irr') { row.m = got.m; row.V1 = half(got.V1); row.V2 = half(water + vol() + sh); }
      else { row.m1 = got.m1; row.m2 = got.m2; row.m = r1(got.m2 - got.m1); row.V2 = half(water + sh); }
      if (b.record(row) === false) return;
      fresh = false;
      if (t === 'irr' && got.wet) b.note('This mass was taken while the object was wet, so the density in this row is too high. Dry the object and repeat.', 'bad');
      else if (t === 'irr' && got.drop) b.note('The object was dropped in and water splashed out, so the volume in this row is too small and the density too high. Repeat, lowering it on a thread.', 'bad');
      else if (t !== 'block' && sh) b.note('You read the cylinder with your eye ' + cEye() + ' the meniscus, so ' + (t === 'irr' ? 'both levels are' : 'the volume is') + ' too ' + (sh > 0 ? 'high' : 'low') + ' by about 1 cm³. Read with your eye level with the bottom of the meniscus.', 'bad');
      else if (t === 'irr' && vol() < 3) b.note('The rise in level is only about one division, so the volume is very uncertain. Measure 5 or 10 identical keys together: the total mass and total volume are much larger than the reading error.', 'gold');
      else if ((document.getElementById('lb-manual') || {}).checked) b.note('Now read the magnified scales and type your readings in the box above the results table.', 'gold');
      else b.note(t === 'liq' ? 'Recorded. Change the volume and record again to add a point to the graph.' : 'Recorded. Measure another piece of the same material to add a point to the graph.', 'ok');
      sync();
    }
    function sync() {
      var t = o.type, onB = loc === 'balance';
      bWeigh.textContent = t === 'liq' ? (onB ? 'Take the cylinder off the balance' : 'Put the cylinder on the balance') : (onB ? 'Take it off the balance' : 'Put the object on the balance');
      bMeas.style.display = t === 'liq' ? 'none' : ''; bMeas.textContent = t === 'block' ? 'Measure it with the ruler' : loc === 'cyl' ? 'Lift it out of the cylinder' : 'Lower it into the cylinder';
      bDry.style.display = t === 'irr' ? '' : 'none'; bDry.disabled = !wet || loc === 'cyl';
      bRec.disabled = !(fresh && ready());
    }

    /* ---------- drawing ---------- */
    function poly(g, pts) { g.beginPath(); pts.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.closePath(); g.fill(); g.stroke(); }
    function block(g, x, by, d, s) {
      var w = d[0] * s, h = d[2] * s, dx = d[1] * s * 0.3, dy = d[1] * s * 0.22;
      g.save(); g.fillStyle = o.col; g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 1;
      g.globalAlpha = 0.75; poly(g, [[x, by - h], [x + dx, by - h - dy], [x + w + dx, by - h - dy], [x + w, by - h]]);
      g.globalAlpha = 0.5; poly(g, [[x + w, by - h], [x + w + dx, by - h - dy], [x + w + dx, by - dy], [x + w, by]]);
      g.globalAlpha = 1; poly(g, [[x, by - h], [x + w, by - h], [x + w, by], [x, by]]); g.restore();
      A.label(g, o.name.slice(-1), x + w / 2, by - h / 2, { align: 'center', color: '#0b0e12', bold: true, size: 13 });
    }
    function thing(g, cx, by, flat) {
      var p = pc(), w = p[2], h = p[3], i, n, dx;
      g.save();
      if (o === OBJ.stone) { g.fillStyle = o.col; g.beginPath(); g.moveTo(cx - w / 2, by - h * 0.35); g.quadraticCurveTo(cx - w * 0.45, by - h, cx - w * 0.05, by - h); g.quadraticCurveTo(cx + w * 0.5, by - h * 0.95, cx + w / 2, by - h * 0.4); g.quadraticCurveTo(cx + w * 0.45, by, cx, by); g.quadraticCurveTo(cx - w * 0.5, by, cx - w / 2, by - h * 0.35); g.fill(); }
      else if (o === OBJ.stopper) {
        g.fillStyle = 'rgba(200,228,255,.3)'; g.strokeStyle = C.glass; g.lineWidth = 1.4;
        g.beginPath(); g.moveTo(cx - w * 0.3, by); g.lineTo(cx + w * 0.3, by); g.lineTo(cx + w / 2, by - h * 0.62); g.lineTo(cx - w / 2, by - h * 0.62); g.closePath(); g.fill(); g.stroke();
        g.beginPath(); g.arc(cx, by - h * 0.81, h * 0.19, 0, 6.2832); g.fill(); g.stroke();
      } else {
        n = p[4]; g.strokeStyle = o.col; g.fillStyle = o.col; g.lineWidth = 2.6;
        if (flat) { g.translate(cx, by - 9 - (n - 1) * 1.5); g.rotate(Math.PI / 2); } else g.translate(cx, by - h / 2);
        for (i = 0; i < n; i++) { dx = (i - (n - 1) / 2) * (flat ? 3 : 7); g.beginPath(); g.arc(dx, -h / 2 + 8, 6, 0, 6.2832); g.stroke(); g.fillRect(dx - 1.5, -h / 2 + 14, 3, h - 14); g.fillRect(dx + 1.5, h / 2 - 12, 4, 3); g.fillRect(dx + 1.5, h / 2 - 6, 3, 3); }
      }
      g.restore();
    }
    function eye(g, ex, ey, tx, ty) {
      A.line(g, [[ex + 11, ey], [tx, ty]], C.teal, 1, [4, 4]);
      g.save(); g.strokeStyle = C.ink; g.lineWidth = 1.3; g.beginPath(); g.moveTo(ex - 10, ey); g.quadraticCurveTo(ex, ey - 9, ex + 10, ey); g.quadraticCurveTo(ex, ey + 9, ex - 10, ey); g.stroke(); g.restore();
      A.circle(g, ex + 3, ey, 3, C.ink); A.label(g, 'eye', ex, ey + 15, { align: 'center', size: 10 });
    }
    function czoom(g, x, title, v) {
      var k = 152 / 24, top = 128 - (100 - v) * k, bot = 128 + v * k;
      A.zoom(g, x, 44, { value: v, minor: 1, major: 10, unit: 'cm³', title: title, meniscus: true });
      if (top > 47) A.rect(g, x + 2, 46, 92, Math.min(164, top - 49), '#0d1117'); if (bot < 209) A.rect(g, x + 2, Math.max(46, bot + 3), 92, 210 - Math.max(46, bot + 3), '#0d1117');
    }
    function list(g, x, y, items) {
      A.label(g, 'Readings so far', x, y, { bold: true, color: C.ink, size: 11 });
      items.forEach(function (it, i) { A.label(g, (it[1] ? '✓ ' : '• ') + it[0], x, y + 17 + i * 15, { size: 11, color: it[1] ? C.ok : C.dim }); });
    }
    b.draw(function (g) {
      var t = o.type, onB = loc === 'balance', sh = shift(), mTxt = got.m != null ? 'mass m = ' + got.m.toFixed(1) + ' g' : 'mass m: not taken yet';
      A.line(g, [[10, 384], [630, 384]], C.faint, 1);
      A.rect(g, 20, 322, 160, 62, '#151a21', C.rim, 8); A.rect(g, 36, 306, 128, 7, C.metal, null, 3); A.rect(g, 94, 313, 12, 9, C.metal);
      A.meter(g, 52, 331, { label: 'BALANCE', value: shown == null ? '0.0' : shown.toFixed(1), unit: 'g' });
      A.label(g, 'electronic balance', 100, 398, { align: 'center', size: 11 });
      if (t === 'block') {
        var d = pc()[1], s = 24;
        if (loc === 'ruler') {
          block(g, 196, 364, d, s); A.ruler(g, 196, 364, 288, { max: 12, major: 1, minor: 0.1 });
          A.line(g, [[196 + d[0] * s, 364 - d[2] * s - 8], [196 + d[0] * s, 372]], C.teal, 1, [3, 3]);
          A.label(g, 'ruler / cm, zero at the edge of the block', 340, 398, { align: 'center', size: 11 });
        } else {
          var bx = onB ? 100 - (d[0] + d[1] * 0.3) * s / 2 : 196; block(g, bx, onB ? 306 : 384, d, s); if (!onB) A.label(g, name(), bx + d[0] * s / 2, 398, { align: 'center', size: 11 });
          A.ruler(g, 340, 364, 288, { max: 12, major: 1, minor: 0.1 }); A.label(g, 'ruler / cm', 484, 398, { align: 'center', size: 11 });
        }
        if (got.d) {
          ['length l', 'width w', 'height h'].forEach(function (n, i) { A.zoom(g, 412 + i * 76, 44, { w: 68, h: 160, value: got.d[i], minor: 0.1, major: 1, unit: 'cm', title: n }); });
          A.label(g, 'the ruler against each side, magnified', 522, 220, { align: 'center', size: 11 });
        }
        list(g, 20, 24, [[mTxt, got.m != null], [got.d ? 'length, width, height: read the ruler' : 'length, width, height: not measured yet', !!got.d]]);
        return;
      }
      var cx = t === 'liq' && onB ? 76 : 268, cy = t === 'liq' && onB ? 8 : 78, inC = loc === 'cyl', p = pc(), oy = cy + 292 * dip, y0 = cy + 290, v;
      var sub = inC ? Math.max(0, Math.min(1, (oy - (y0 - PX * water)) / p[3])) : 0, lev = water + (inC ? vol() * sub : 0), ly = y0 - PX * Math.min(100, lev);
      A.cylinder(g, cx, cy, 48, 296, { max: 100, value: lev, step: 2, liquid: t === 'liq' ? o.col : C.water });
      for (v = 10; v <= 100; v += 10) { A.line(g, [[cx + 48, y0 - PX * v], [cx + 34, y0 - PX * v]], C.dim, 1); if (v % 20 === 0) A.label(g, v === 100 ? '100 cm³' : v, cx + 54, y0 - PX * v, { size: 9 }); }
      if (t === 'liq' && onB) A.label(g, 'measuring cylinder\non the balance', 196, 300, { size: 11 }); else A.label(g, 'measuring cylinder', cx + 18, 398, { align: 'center', size: 11 });
      if (t === 'irr') {
        if (inC) { thing(g, cx + 24, oy, false); if (!got.drop) { A.line(g, [[cx + 24, oy - p[3]], [cx + 24, 40]], C.ink, 1); A.line(g, [[cx + 10, 40], [cx + 38, 40]], C.metal, 3); A.label(g, 'thread', cx + 44, 52, { size: 11 }); } }
        else { thing(g, onB ? 100 : 384, onB ? 306 : 384, true); if (!onB) A.label(g, o.name, 384, 398, { align: 'center', size: 11 }); if (wet) { A.drop(g, (onB ? 100 : 384) + p[2] / 2 + 22, (onB ? 306 : 384) - 12, C.blue); A.label(g, 'wet', (onB ? 100 : 384) + p[2] / 2 + 30, (onB ? 306 : 384) - 12, { size: 10, color: C.blue }); } }
        czoom(g, 424, 'Before, V₁', inC ? got.V1 : water + sh);
        if (inC && !moving) { if (lev > 100) A.label(g, 'above the top\nof the scale', 580, 120, { align: 'center', color: C.bad }); else czoom(g, 532, 'After, V₂', lev + sh); }
        A.label(g, 'measuring cylinder scale, magnified', 526, 228, { align: 'center', size: 11 });
        list(g, 20, 24, [[mTxt, got.m != null], [inC ? 'first level V₁: read the "before" scale' : 'first level V₁: read it, then lower the object', inC], ['second level V₂: ' + (inC && got.ok ? 'read the "after" scale' : 'not ready yet'), inC && !!got.ok]]);
      } else {
        A.beaker(g, 358, 322, 56, 62, { level: 0.7, liquid: o.col }); A.label(g, o.name, 386, 398, { align: 'center', size: 11 });
        if (water > 0) { czoom(g, 424, 'Volume V', water + sh); A.label(g, 'cylinder scale, magnified', 472, 228, { align: 'center', size: 11 }); }
        list(g, 424, 262, [[got.m1 != null ? 'empty cylinder m₁ = ' + got.m1.toFixed(1) + ' g' : 'empty cylinder m₁: not taken yet', got.m1 != null], [got.m2 != null ? 'cylinder + liquid m₂ = ' + got.m2.toFixed(1) + ' g' : 'cylinder + liquid m₂: not taken yet', got.m2 != null], [water > 0 ? 'volume V: read the scale' : 'volume V: no liquid yet', water > 0]]);
      }
      if (lev > 0 && !moving) eye(g, cx - 50, ly + (sh > 0 ? -34 : sh < 0 ? 34 : 0), cx + 24, ly);
    });

    var bWeigh = b.action('Put the object on the balance', weigh, { gold: true, id: 'weigh' });
    var bMeas = b.action('Measure it with the ruler', measure, { id: 'measure' });
    var bDry = b.action('Dry the object', function () { wet = false; b.note('The object is dry.', 'ok'); sync(); }, { id: 'dry' });
    var bRec = b.action('Record the readings', record, { id: 'record' });

    var cm = { tol: 0.1, hint: 'Each small division on the ruler is 0.1 cm. Read where the line crosses the scale, to the nearest 0.1 cm.' };
    var cc = { tol: 0.5, hint: 'Each small division is 1 cm³. Read the bottom of the meniscus, to the nearest 0.5 cm³.' };
    b.table({ columns: [
      { id: 'obj', head: 'Object', text: true },
      { id: 'm1', head: 'Empty cylinder m₁ / g', dp: 1 }, { id: 'm2', head: 'Cylinder + liquid m₂ / g', dp: 1 }, { id: 'm', head: 'Mass m / g', dp: 1 },
      { id: 'l', head: 'Length l / cm', dp: 1, read: cm }, { id: 'w', head: 'Width w / cm', dp: 1, read: cm }, { id: 'h', head: 'Height h / cm', dp: 1, read: cm },
      { id: 'V1', head: 'Level before V₁ / cm³', dp: 1, read: cc }, { id: 'V2', head: 'Level after V₂ / cm³', dp: 1, read: cc },
      { id: 'V', head: 'Volume V / cm³', dp: 1, calc: function (r) { return r.l != null ? r.l * r.w * r.h : r.V2 - (r.V1 || 0); } },
      { id: 'rho', head: 'Density ρ / g/cm³', dp: 2, calc: function (r) { return r.V > 0 ? r.m / r.V : NaN; } }
    ], empty: 'No readings yet. Put the object on the balance, find its volume, then record the readings.' });
    b.graph({ title: 'Graph of mass against volume (one line for each material)', x: 'V', y: 'm', xLabel: 'volume V / cm³', yLabel: 'mass m / g', fit: 'origin', series: 'grp' });
    b.conclusion(function (rows) {
      var names = [], by = {};
      rows.forEach(function (r) { if (!(r.rho > 0) || !isFinite(r.rho)) return; var k = String(r.grp); if (!by[k]) { by[k] = []; names.push(k); } by[k].push(r); });
      if (!names.length) return '<span class="muted">Record a reading to see the density here. Measure two or more pieces of the same material and the gradient of the line gives a better value.</span>';
      return names.map(function (n) {
        var rs = by[n], vs = {}, f, rho, how, acc = ACC[rs[0].kind] || [], best = null, h, pct;
        rs.forEach(function (r) { vs[r.V.toFixed(1)] = 1; });
        if (Object.keys(vs).length >= 2 && (f = b.linfit(rs.map(function (r) { return { x: r.V, y: r.m }; }), true))) { rho = f.m; how = 'the gradient of your mass against volume line, ' + rs.length + ' readings'; }
        else { rho = rs.reduce(function (a, r) { return a + r.rho; }, 0) / rs.length; how = rs.length > 1 ? 'the mean of ' + rs.length + ' readings' : 'one reading'; }
        acc.forEach(function (a) { if (!best || Math.abs(rho - a[1]) / a[1] < Math.abs(rho - best[1]) / best[1]) best = a; });
        h = '<b>' + esc(n) + '</b>: density = <b>' + rho.toFixed(2) + ' g/cm³</b> (' + b.sig(rho * 1000, 3) + ' kg/m³), from ' + how + '.';
        if (!best) return h;
        pct = (rho - best[1]) / best[1] * 100;
        if (acc.length === 1) return h + ' The accepted value for ' + best[0] + ' is about ' + best[2] + ' g/cm³. Your value is ' + Math.abs(pct).toFixed(1) + '% ' + (pct >= 0 ? 'above' : 'below') + ' it.';
        if (Math.abs(pct) > 6) return h + ' The nearest accepted value is ' + best[0] + ' (' + best[2] + ' g/cm³), but your value is ' + Math.abs(pct).toFixed(0) + '% away. Check your readings, or measure a larger piece.';
        return h + ' The nearest accepted value is ' + best[0] + ', ' + best[2] + ' g/cm³ (' + Math.abs(pct).toFixed(1) + '% away), so it is probably ' + best[0] + '.';
      }).join('<br>');
    });
    b.panel('Accepted densities').innerHTML = '<div class="lbScroll"><table class="lbTable"><tr><th>Material</th><th>Density / g/cm³</th><th>Material</th><th>Density / g/cm³</th></tr>' +
      [['ethanol', '0.79', 'aluminium', '2.7'], ['cooking oil', 'about 0.92', 'granite (rock)', 'about 2.7'], ['water', '1.00', 'iron and steel', '7.9'], ['glycerol', '1.26', 'copper', '8.9'], ['glass', 'about 2.5', 'lead', '11.3']].map(function (r) { return '<tr><td>' + r.join('</td><td>') + '</td></tr>'; }).join('') + '</table></div>';
    b.questions([
      { q: 'Describe how to find the volume of a small, irregular stone.', a: 'Partly fill a measuring cylinder with water and record the volume V₁. Lower the stone gently on a thread until it is completely covered, and record the new volume V₂. The volume of the stone is V₂ − V₁. Read the bottom of the meniscus at eye level each time.', marks: 3 },
      { q: 'A student finds the volume of the stone first, then weighs it while it is still wet. How does this affect the density she calculates?', a: 'The water on the stone adds to the balance reading, so the mass is too large. The volume is unchanged, so the calculated density is too high.', marks: 2 },
      { q: 'One key has a volume of about 1 cm³. Why is its density hard to find with a 100 cm³ measuring cylinder, and how can the method be improved?', a: 'The rise in level is only about one division, so the uncertainty in reading the scale (about 0.5 cm³ for each level) is a large fraction of the volume. Use several identical keys together and find their total mass and total volume. Both are then much larger than the reading uncertainty.', marks: 3 },
      { q: 'A piece of cork floats on water. How can its volume be found by displacement?', a: 'Tie a sinker, such as a small metal mass, to the cork. Record the water level with only the sinker under water, then with the sinker and the cork both completely under water. The difference between the two readings is the volume of the cork.', marks: 3 }
    ]);
    b.onReset(function () { pickObj(cObj()); });
    pickObj('A'); b.redraw();
  }
});
})();
