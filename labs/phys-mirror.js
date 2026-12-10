/* EduVerse lab: reflection in a plane mirror (top view of a sheet of paper).
   Part 1: a ray box sends a thin ray to the mirror; the student reads the angle of reflection on a protractor.
   Part 2: the image of an object pin is found with sighting pins. The student lines the pins up with the image,
   the two sight lines are extended behind the mirror and the distances are measured with a ruler.
   Both parts share one results table: a row from Part 1 fills i and r, a row from Part 2 fills the distances. */
(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'phys-mirror',
  title: 'Reflection in a plane mirror',
  papers: { o: 'Practical and Alternative to Practical papers' },
  aim: 'Show that the angle of reflection equals the angle of incidence for a plane mirror, and find where the image formed by the mirror is.',
  theory: 'The normal is a line drawn at 90° to the mirror at the point where the ray meets it. Both angles are measured from the normal, not from the mirror. <b>Law of reflection: angle of incidence i = angle of reflection r.</b> The image in a plane mirror is virtual and is as far behind the mirror as the object is in front.',
  apparatus: ['plane mirror in a holder', 'ray box with a single narrow slit', 'sheet of plain paper on a soft board', 'protractor', 'four optical pins and one object pin', '30 cm ruler and a sharp pencil'],
  method: [
    'Part 1. The mirror stands with its silvered back on a pencil line. The dashed line is the normal at the point of incidence P.',
    'Set the angle of incidence with the slider, or drag the ray box. The ray box sends a thin ray to P.',
    'Read the angle of reflection where the reflected ray crosses the protractor scale. Record i and r.',
    'Repeat for at least five angles of incidence spread between 10° and 80°. Look at the graph of r against i.',
    'Part 2. Choose "Find the image with pins". An object pin O stands in front of the mirror.',
    'Look into the mirror from one side. Place the near pin, then move the far pin until it hides the near pin and the image of O. Draw the sight line.',
    'Choose the second sight line and repeat from the other side of the object.',
    'Extend both lines behind the mirror. They cross at the image I. Measure the distance of O and of I from the mirror, and the angle between the line OI and the mirror. Record the measurements.',
    'Move the object pin and repeat.'
  ],
  safety: [
    'Use a thin ray and mark the middle of it. Draw lines with a sharp pencil.',
    'Put the silvered back of the mirror exactly on the line and do not let the mirror move.',
    'Place the two sighting pins as far apart as you can, and push them in upright.',
    'Look at the bases of the pins when you line them up with the image.',
    'Handle the glass mirror with care. A ray box lamp gets hot: do not touch it and let it cool before you put it away.'
  ],
  setup: function (b) {
    var C = b.col, A = b.art, RAD = Math.PI / 180, W = 680, H = 440, mode = 'rays';
    b.stageSize(W, H);

    /* ---------- Part 1: the ray box ---------- */
    var PX = 320, PY = 72, PR = 200, inc = 30, rShown = 30;
    /* the reflected ray is drawn within a degree of the true direction: the mirror is never placed perfectly */
    function newRay() { rShown = inc + Math.max(-1, Math.min(1, b.noise(0.45))); }
    function at(deg, rad, side) { return [PX + side * rad * Math.sin(deg * RAD), PY + rad * Math.cos(deg * RAD)]; }

    /* ---------- Part 2: pins. Distances are in cm on the paper: x along the mirror, y in front of it ---------- */
    var MY = 176, SC = 20, OX = 14, Y1 = 2.5, Y2 = 11.5, MX1 = 1, MX2 = 23;
    var obj = { x: 11.5, u: 5 }, lines = [], cur = 0, ext = false, img = null, logged = false, nPins = 0, nRays = 0;
    function X(x) { return OX + SC * x; }
    function Y(y) { return MY + SC * y; }
    function freshLines() { lines = [{ p1: obj.x - 3, p2: obj.x - 3, d: null }, { p1: obj.x + 3, p2: obj.x + 3, d: null }]; cur = 0; ext = false; img = null; logged = false; }
    function newObject() { obj = { x: 10 + 0.5 * Math.floor(b.rand(0, 7)), u: Math.round(b.rand(3.5, 6.5) * 10) / 10 }; freshLines(); }
    /* what the eye sees from behind the far pin of line k: directions in degrees, positive to the right */
    function sight(k) {
      var l = lines[k], f1 = Math.atan2(l.p1 - l.p2, Y2 - Y1) / RAD, fI = Math.atan2(obj.x - l.p2, Y2 + obj.u) / RAD, fO = Math.atan2(obj.x - l.p2, Y2 - obj.u) / RAD;
      var want = obj.x + (l.p1 - obj.x) * (Y2 + obj.u) / (Y1 + obj.u), blocked = Math.abs(fO - fI) < 0.35;
      return { f1: f1, fI: fI, fO: fO, blocked: blocked, ok: !blocked && Math.abs(l.p2 - want) <= 0.075 };
    }
    function moved() { lines[cur].d = null; ext = false; img = null; logged = false; }

    /* ---------- controls ---------- */
    var rdView = b.readout('Image of O, seen from behind the far pin');
    var cPart = b.control({ id: 'part', label: 'Part of the experiment', type: 'select', value: 'rays', options: [['rays', 'Part 1: angles with a ray box'], ['pins', 'Part 2: find the image with pins']], onChange: function (v) { mode = v; b.note(''); ui(); } });
    var cInc = b.control({ id: 'inc', label: 'Angle of incidence i', type: 'range', min: 10, max: 80, step: 5, value: 30, unit: '°', onChange: function (v) { inc = v; newRay(); b.note(''); } });
    var cLine = b.control({ id: 'line', label: 'Sight line', type: 'select', value: 0, options: [[0, 'First sight line (pins P1 and P2)'], [1, 'Second sight line (pins P3 and P4)']], onChange: function (v) { cur = v ? 1 : 0; ui(); } });
    var cNear = b.control({ id: 'near', label: 'Pin near the mirror', type: 'range', min: 2, max: 21, step: 0.5, value: 8.5, unit: 'cm', onChange: function (v) { lines[cur].p1 = v; moved(); ui(); } });
    var cFar = b.control({ id: 'far', label: 'Pin near your eye', type: 'range', min: 0.5, max: 23, step: 0.1, value: 8.5, unit: 'cm', onChange: function (v) { lines[cur].p2 = v; moved(); ui(); } });

    var recBtn = b.action('Record i and r', function () { b.record({ i: inc, r: Math.round(rShown) }); }, { gold: true, id: 'record' });
    var sightBtn = b.action('Draw the sight line', function () {
      var s = sight(cur), l = lines[cur], ax, bx;
      if (s.blocked) { b.note('From here the object pin is in the way of its own image. Move both pins to one side of the object.', 'bad'); return; }
      if (!s.ok) { b.note('The pins are not in line with the image yet. Look at the view from behind the far pin and move that pin until it hides the near pin and the image of O.', 'bad'); return; }
      ax = l.p1 + b.noise(0.02); bx = l.p2 + b.noise(0.02);                    /* a pin hole is never exactly at the centre of the pin */
      l.d = { ax: ax, bx: bx, s: (bx - ax) / (Y2 - Y1), mx: ax - (bx - ax) * Y1 / (Y2 - Y1) };
      ext = false; img = null; logged = false;
      if (lines[0].d && lines[1].d) b.note('Both sight lines are drawn. Take the mirror away and extend the lines behind it.', 'ok');
      else { cur = cur ? 0 : 1; b.note('That sight line is drawn through the two pin holes. Now look from the other side of the object and line up the other pair of pins.', 'ok'); }
      ui();
    }, { gold: true, id: 'sight' });
    var extBtn = b.action('Extend both lines behind the mirror', function () {
      var a = lines[0].d, c = lines[1].d, y, x, v, between;
      if (!a || !c) return;
      between = Math.abs(Math.atan(a.s) - Math.atan(c.s)) / RAD;
      if (between < 8) { b.note('Your two sight lines are almost parallel, so they do not give a clear crossing point. Move one pair of pins and view the image from a very different direction.', 'bad'); return; }
      y = (c.mx - a.mx) / (a.s - c.s); x = a.mx + a.s * y; v = -y;
      img = { x: x, v: v, ang: 90 - Math.atan((x - obj.x) / (obj.u + v)) / RAD, n: obj.x + (x - obj.x) * obj.u / (obj.u + v) };
      ext = true;
      b.note(between < 30 ? 'The lines cross at the image I, but they meet at a small angle, so the crossing point is uncertain. Sight lines from well separated directions give a better result. Measure the distances, then try again.' : 'The dashed lines cross at the image I. Use the ruler to measure the distance of O and of I from the mirror, and the protractor to measure the angle at N. Then record the measurements.', between < 30 ? 'gold' : 'ok');
      ui();
    }, { id: 'extend' });
    var measBtn = b.action('Record the measurements', function () { if (ext && img) b.record({ u: obj.u, v: Math.round(img.v * 10) / 10, ang: Math.round(img.ang) }); }, { id: 'measure' });
    var objBtn = b.action('Move the object pin', function () { newObject(); b.note('The object pin is in a new place. Find its image again.'); ui(); }, { id: 'newobj' });

    function show(el, on) { el.style.display = on ? '' : 'none'; }
    function ui() {
      var pins = mode === 'pins', s = sight(cur);
      show(cInc.el.parentNode.parentNode.parentNode.querySelector('.lbReads'), pins);
      rdView.set(ext ? 'lines extended' : s.blocked ? 'object pin in the way' : s.ok ? 'in line' : 'image to the ' + (s.fI < s.f1 ? 'left' : 'right'));
      show(cInc.el.parentNode, !pins); show(recBtn, !pins);
      show(cLine.el.parentNode, pins); show(cNear.el.parentNode, pins); show(cFar.el.parentNode, pins);
      show(sightBtn, pins); show(extBtn, pins); show(measBtn, pins); show(objBtn, pins);
      cLine.set(cur); cNear.set(lines[cur].p1); cFar.set(lines[cur].p2);
      extBtn.disabled = !(lines[0].d && lines[1].d) || ext;
      measBtn.disabled = !ext || logged;
    }

    /* ---------- drawing ---------- */
    function mirror(g, x1, x2, y) {
      var x; g.save(); g.strokeStyle = C.dim; g.lineWidth = 1; g.beginPath();
      for (x = x1 + 3; x < x2 - 4; x += 9) { g.moveTo(x, y - 1); g.lineTo(x + 6, y - 8); }
      g.stroke(); g.restore();
      A.rect(g, x1, y, x2 - x1, 5, 'rgba(200,228,255,.16)');
      A.line(g, [[x1, y], [x2, y]], C.ink, 2.2);
    }
    function alongRay(g, text, p, q, rad) {                                   /* a label written beside a ray */
      var a = Math.atan2(q[1] - p[1], q[0] - p[0]);
      g.save(); g.translate(p[0] + rad * Math.cos(a), p[1] + rad * Math.sin(a)); g.rotate(a);
      A.label(g, text, 0, -9, { align: 'center', size: 11, color: C.gold }); g.restore();
    }
    function drawRays(g) {
      var d, p, q, len, box = at(inc, 250, -1), boxC = at(inc, 273, -1), end = at(rShown, 282, 1), a;
      A.rect(g, 8, 8, W - 16, H - 16, 'rgba(255,255,255,.025)', C.rim, 6);
      A.label(g, 'top view of the sheet of paper', 18, H - 20, { size: 10, color: C.faint });
      /* protractor: 0° on the normal, 90° along the mirror on each side */
      g.save();
      g.beginPath(); g.moveTo(PX - PR, PY); g.arc(PX, PY, PR, Math.PI, 0, true); g.closePath();
      g.fillStyle = 'rgba(89,168,255,.07)'; g.fill(); g.strokeStyle = 'rgba(89,168,255,.55)'; g.lineWidth = 1; g.stroke();
      g.strokeStyle = C.ink; g.beginPath();
      for (d = -90; d <= 90; d++) { len = d % 10 === 0 ? 13 : d % 5 === 0 ? 9 : 5; p = at(d, PR, 1); q = at(d, PR - len, 1); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); }
      g.stroke();
      g.fillStyle = C.ink; g.font = '9px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (d = -90; d <= 90; d += 10) { p = at(d, PR - 23, 1); g.fillText(String(Math.abs(d)), p[0], p[1] + (Math.abs(d) === 90 ? 9 : 0)); }
      g.restore();
      A.label(g, 'protractor', PX + 8, PY + PR - 44, { size: 10, color: C.blue });
      mirror(g, 96, 544, PY);
      A.label(g, 'plane mirror: its silvered back is on the pencil line', 544, PY - 40, { align: 'right', size: 11 });
      A.label(g, 'P', PX, PY - 20, { align: 'center', color: C.ink, bold: true });
      A.line(g, [[PX, PY], [PX, PY + PR + 46]], C.teal, 1.2, [6, 5]);
      A.label(g, 'normal', PX, PY + PR + 58, { align: 'center', color: C.teal, size: 11 });
      /* incident ray and ray box */
      A.line(g, [box, [PX, PY]], C.gold, 2);
      p = at(inc, 168, -1); q = at(inc, 150, -1); A.arrow(g, p[0], p[1], q[0], q[1], C.gold, 2);
      a = Math.atan2(PY - boxC[1], PX - boxC[0]);
      g.save(); g.translate(boxC[0], boxC[1]); g.rotate(a); A.rect(g, -23, -13, 46, 26, C.dark, C.metal, 4); A.rect(g, 19, -2, 4, 4, C.gold); g.restore();
      A.label(g, 'ray box', boxC[0], boxC[1] + 28, { align: 'center', size: 11 });
      alongRay(g, 'incident ray', box, [PX, PY], 132);
      /* reflected ray */
      A.line(g, [[PX, PY], end], C.gold, 2);
      p = at(rShown, 150, 1); q = at(rShown, 168, 1); A.arrow(g, p[0], p[1], q[0], q[1], C.gold, 2);
      alongRay(g, 'reflected ray', [PX, PY], end, 118);
      /* the two angles */
      g.save(); g.strokeStyle = C.ink; g.lineWidth = 1;
      g.beginPath(); g.arc(PX, PY, 40, Math.PI / 2, Math.PI / 2 + inc * RAD); g.stroke();
      g.beginPath(); g.arc(PX, PY, 46, Math.PI / 2 - rShown * RAD, Math.PI / 2); g.stroke(); g.restore();
      p = at(inc / 2, 54, -1); A.label(g, 'i', p[0], p[1], { align: 'center', color: C.ink, bold: true, size: 13 });
      p = at(rShown / 2, 60, 1); A.label(g, 'r', p[0], p[1], { align: 'center', color: C.ink, bold: true, size: 13 });
      A.circle(g, PX, PY, 3, C.ink);
      A.label(g, 'reflected ray on\nthe protractor scale', 668, 200, { align: 'right', size: 10 });
      A.zoom(g, 572, 246, { value: rShown, minor: 1, major: 10, unit: '°', title: 'Protractor', divs: 20, color: C.gold });
    }

    function pin(g, x, y, col, name, dx) {
      A.circle(g, x, y, 4.5, col, 'rgba(255,255,255,.5)');
      A.label(g, name, x + (dx || 9), y - 9, { color: col, bold: true, size: 11, align: dx < 0 ? 'right' : 'left' });
    }
    function rule(g, x, y0, dir, cm) {                                         /* a ruler with its zero on the mirror line, marked in mm */
      var i, y, len = cm * SC;
      g.save(); g.fillStyle = 'rgba(240,200,120,.16)'; g.strokeStyle = C.wood; g.lineWidth = 1;
      g.fillRect(x, dir > 0 ? y0 : y0 - len, 22, len); g.strokeRect(x, dir > 0 ? y0 : y0 - len, 22, len);
      g.strokeStyle = C.ink; g.fillStyle = C.ink; g.font = '9px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.beginPath();
      for (i = 0; i <= cm * 10; i++) { y = y0 + dir * i * SC / 10; g.moveTo(x, y); g.lineTo(x + (i % 10 === 0 ? 8 : i % 5 === 0 ? 6 : 3), y); }
      g.stroke();
      for (i = 1; i <= cm; i++) g.fillText(String(i), x + 15, y0 + dir * i * SC);
      g.restore();
    }
    function eyeView(g, s, name) {
      var bx = 496, by = 36, bw = 176, bh = 158, cx = bx + bw / 2, mid = (s.f1 + s.fI) / 2;
      var K = Math.min(16, 64 / Math.max(0.01, Math.abs(s.f1 - s.fI) / 2));   /* the view zooms in as the pins come into line */
      function off(f) { return (f - mid) * K; }
      function stick(o, top, bot, w, col, head) { if (Math.abs(o) > bw / 2 - 6) return; A.line(g, [[cx + o, by + top], [cx + o, by + bot]], col, w); A.circle(g, cx + o, by + top, head, col); }
      A.label(g, 'View from behind pin ' + name, cx, by - 12, { align: 'center', size: 11 });
      A.rect(g, bx, by, bw, bh, '#0d1117', C.rim, 8);
      A.rect(g, bx + 8, by + 10, bw - 16, 62, 'rgba(200,228,255,.12)', C.glass, 3);
      A.label(g, 'mirror', bx + 14, by + 20, { size: 9 });
      g.save(); g.beginPath(); g.rect(bx + 1, by + 1, bw - 2, bh - 2); g.clip();
      if (!s.blocked) stick(off(s.fI), 30, 66, 2.4, 'rgba(240,180,41,.6)', 3);
      stick(off(s.f1), 56, 100, 3, C.teal, 4);                                /* the near pin is the furthest real pin from the eye */
      stick(off(s.fO), 84, 130, 3.6, C.gold, 4.5);
      stick(0, 112, bh, 5, C.ink, 5.5);
      g.restore();
      A.label(g, s.blocked ? 'The object pin hides its own image.\nView from further to one side.' : s.ok ? 'The far pin hides the near pin\nand the image: they are in line.' : 'The image of O is to the ' + (s.fI < s.f1 ? 'left' : 'right') + ' of the\nnear pin. Move the far pin.', cx, by + bh + 14, { align: 'center', size: 11, color: s.blocked ? C.bad : s.ok ? C.ok : C.gold });
      A.label(g, 'pale pin in the mirror: image of O', bx, by + bh + 58, { size: 10, color: 'rgba(240,180,41,.8)' });
      A.label(g, 'green pin: near pin', bx, by + bh + 73, { size: 10, color: C.teal });
      A.label(g, 'white pin: far pin, next to your eye', bx, by + bh + 88, { size: 10, color: C.ink });
      A.label(g, 'gold pin: the object pin O itself', bx, by + bh + 103, { size: 10, color: C.gold });
      A.label(g, 'Sight line 1: ' + (lines[0].d ? 'drawn' : 'not drawn yet'), bx, by + bh + 132, { size: 11, color: lines[0].d ? C.ok : C.dim });
      A.label(g, 'Sight line 2: ' + (lines[1].d ? 'drawn' : 'not drawn yet'), bx, by + bh + 148, { size: 11, color: lines[1].d ? C.ok : C.dim });
    }
    function drawPins(g) {
      var k, l, d, col, s = sight(cur), ox = X(obj.x), oy = Y(obj.u), ex, ey, n, rx, ix, iy, nx;
      A.rect(g, 8, 8, 478, H - 16, 'rgba(255,255,255,.025)', C.rim, 6);
      A.label(g, 'top view of the sheet of paper', 18, H - 18, { size: 10, color: C.faint });
      A.line(g, [[X(0.3), Y(Y1)], [X(23.2), Y(Y1)]], C.faint, 1, [2, 6]);
      A.line(g, [[X(0.3), Y(Y2)], [X(23.2), Y(Y2)]], C.faint, 1, [2, 6]);
      if (!ext) { mirror(g, X(MX1), X(MX2), MY); A.label(g, 'plane mirror, silvered\nback on the line', X(MX2), MY - 32, { align: 'right', size: 11 }); }
      else { A.line(g, [[X(MX1), MY], [X(MX2), MY]], C.ink, 1.4); A.label(g, 'line where the back\nof the mirror stood', X(MX2), MY - 32, { align: 'right', size: 11 }); }
      A.label(g, 'in front of the mirror', X(MX2), MY + 16, { align: 'right', size: 10, color: C.faint });
      /* sight lines that have been drawn, with the ray from O that is reflected along each one */
      for (k = 0; k < 2; k++) {
        d = lines[k].d; if (!d) continue;
        A.line(g, [[ox, oy], [X(d.mx), MY]], 'rgba(240,180,41,.5)', 1.1);
        A.line(g, [[X(d.mx), MY], [X(d.bx + d.s * 0.6), Y(Y2 + 0.6)]], C.teal, 1.6);
        A.arrow(g, X(d.mx + d.s * 6), Y(6), X(d.mx + d.s * 6.6), Y(6.6), C.teal, 1.6);
      }
      if (ext && img) {
        ix = X(img.x); iy = Y(-img.v); nx = X(img.n);
        for (k = 0; k < 2; k++) { d = lines[k].d; A.line(g, [[X(d.mx), MY], [X(d.mx + d.s * (-img.v - 0.7)), Y(-img.v - 0.7)]], C.teal, 1.2, [5, 5]); }
        A.line(g, [[ox, oy], [ix, iy]], C.violet, 1.2, [2, 4]);
        A.line(g, [[ix - 5, iy - 5], [ix + 5, iy + 5]], C.ink, 1.6); A.line(g, [[ix - 5, iy + 5], [ix + 5, iy - 5]], C.ink, 1.6);
        A.label(g, 'I (image)', ix - 10, iy - 2, { align: 'right', color: C.ink, bold: true, size: 11 });
        A.circle(g, nx, MY, 2.5, C.violet); A.label(g, 'N', nx - 7, MY - 11, { align: 'right', color: C.violet, bold: true, size: 11 });
        g.save(); g.strokeStyle = C.violet; g.lineWidth = 1; g.beginPath(); g.arc(nx, MY, 16, Math.atan2(oy - MY, ox - nx), Math.PI); g.stroke(); g.restore();
        rx = Math.max(ox, ix) + 12;
        rule(g, rx, MY, 1, 8); rule(g, rx, MY, -1, 8);
        A.line(g, [[ox + 6, oy], [rx, oy]], C.gold, 1); A.line(g, [[ix + 6, iy], [rx, iy]], C.teal, 1);
        A.label(g, 'ruler / cm', rx + 26, MY + 150, { size: 10 });
      }
      /* the pins */
      for (k = 0; k < 2; k++) {
        l = lines[k]; col = k === cur && !ext ? C.teal : C.dim;
        pin(g, X(l.p1), Y(Y1), col, k ? 'P3' : 'P1', k ? 9 : -9);
        pin(g, X(l.p2), Y(Y2), k === cur && !ext ? C.ink : C.dim, k ? 'P4' : 'P2', k ? 9 : -9);
      }
      A.circle(g, ox, oy, 5.5, C.gold, 'rgba(255,255,255,.6)');
      A.label(g, 'O (object pin)', ox + (ext ? -10 : 10), oy + 12, { color: C.gold, bold: true, size: 11, align: ext ? 'right' : 'left' });
      if (!ext) {
        l = lines[cur]; n = Math.sqrt(Math.pow(l.p2 - l.p1, 2) + Math.pow(Y2 - Y1, 2));
        ex = X(l.p2) + (l.p2 - l.p1) / n * 15; ey = Y(Y2) + (Y2 - Y1) / n * 15;
        A.circle(g, ex, ey, 5, '#07090c', C.ink); A.circle(g, ex, ey, 2, C.ink);
        A.label(g, 'eye', ex + 9, ey + 2, { size: 10 });
        eyeView(g, s, cur ? 'P4' : 'P2');
      } else if (img) {
        A.label(g, 'Ruler: distance from the mirror', 584, 22, { align: 'center', size: 11 });
        A.zoom(g, 498, 52, { value: obj.u, minor: 0.1, major: 1, unit: 'cm', title: 'Object O', w: 82, h: 150, divs: 20, color: C.gold, invert: true });
        A.zoom(g, 590, 52, { value: img.v, minor: 0.1, major: 1, unit: 'cm', title: 'Image I', w: 82, h: 150, divs: 20, color: C.teal });
        A.label(g, 'Protractor at N: angle between\nthe line OI and the mirror', 584, 226, { align: 'center', size: 11 });
        A.zoom(g, 536, 268, { value: img.ang, minor: 1, major: 10, unit: '°', title: 'Protractor', w: 96, h: 150, divs: 20, color: C.violet });
      }
    }
    b.draw(function (g) { if (mode === 'pins') drawPins(g); else drawRays(g); });

    /* dragging: the ray box in Part 1, the two pins of the chosen sight line in Part 2 */
    var grab = null;
    b.onPointer(function (x, y, kind) {
      var a, v, l;
      if (kind === 'up') { grab = null; return; }
      if (kind === 'move') return;
      if (mode === 'rays') {
        if (kind === 'down') grab = x < PX && y > PY ? 'box' : null;
        if (grab !== 'box' || y <= PY) return;
        a = Math.max(10, Math.min(80, Math.round(Math.atan2(PX - x, y - PY) / RAD / 5) * 5));
        if (a !== inc) { inc = a; cInc.set(a); newRay(); b.note(''); }
        return;
      }
      if (ext) return;
      l = lines[cur];
      if (kind === 'down') {
        grab = null;
        if (Math.abs(y - Y(Y1)) < 26 && Math.abs(x - X(l.p1)) < 40) grab = 'p1';
        else if (Math.abs(y - Y(Y2)) < 30 && Math.abs(x - X(l.p2)) < 40) grab = 'p2';
      }
      if (!grab) return;
      v = (x - OX) / SC;
      if (grab === 'p1') { v = Math.max(2, Math.min(21, Math.round(v * 2) / 2)); if (v !== l.p1) { l.p1 = v; moved(); ui(); } }
      else { v = Math.max(0.5, Math.min(23, Math.round(v * 10) / 10)); if (v !== l.p2) { l.p2 = v; moved(); ui(); } }
    });

    /* ---------- results ---------- */
    function num(v) { v = parseFloat(v); return isFinite(v) ? v : null; }
    function part1(rows) { return rows.filter(function (r) { return num(r.i) != null && num(r.r) != null; }); }
    function part2(rows) { return rows.filter(function (r) { return num(r.u) != null && num(r.v) != null; }); }
    b.table({ columns: [
      { id: 'i', head: 'i / °', dp: 0 },
      { id: 'r', head: 'r / °', dp: 0, read: { tol: 1, hint: 'Read the protractor where the middle of the reflected ray crosses the scale. Each small division is 1°.' } },
      { id: 'u', head: 'Object distance / cm', dp: 1, read: { tol: 0.1, hint: 'Read the ruler to the nearest millimetre: each small division is 0.1 cm.' } },
      { id: 'v', head: 'Image distance / cm', dp: 1, read: { tol: 0.1, hint: 'Read the ruler to the nearest millimetre: each small division is 0.1 cm.' } },
      { id: 'ang', head: 'Angle of OI to mirror / °', dp: 0, read: { tol: 1, hint: 'Read the protractor to the nearest degree.' } }
    ], title: 'Results table', empty: 'No readings yet. Part 1: set the angle of incidence i, then record i and the angle of reflection r. Part 2: find the image with pins and record the distances from the mirror.' });
    b.graph({ title: 'Graph of angle of reflection against angle of incidence', x: 'i', y: 'r', xLabel: 'angle of incidence i / °', yLabel: 'angle of reflection r / °', fit: 'origin' });
    b.conclusion(function (rows, fit) {
      var a = part1(rows), c = part2(rows), h = '', kinds = {}, worst = 0, dmax = 0, angs = [], last;
      a.forEach(function (r) { kinds[num(r.i)] = 1; worst = Math.max(worst, Math.abs(num(r.i) - num(r.r))); });
      if (!a.length && !c.length) return '<span class="muted">Record i and r for five or more angles of incidence. The best-fit line and your conclusion then appear here.</span>';
      if (fit) {
        h += '<strong>Part 1.</strong> The points lie on a straight line through the origin with gradient <b>' + fit.m.toFixed(2) + '</b> (expected 1.00). The largest difference between i and r in your readings is <b>' + worst.toFixed(0) + '°</b>' + (worst <= 1 ? ', which is no more than the 1° you can read on a protractor' : '') + '. So the angle of reflection equals the angle of incidence: this is the law of reflection.';
        if (Object.keys(kinds).length < 5) h += ' Take readings at five or more different angles to be sure of the line.';
      } else h += '<span class="muted"><strong>Part 1.</strong> Record i and r at two or more different angles to see the best-fit line.</span>';
      if (c.length) {
        c.forEach(function (r) { dmax = Math.max(dmax, Math.abs(num(r.u) - num(r.v))); if (num(r.ang) != null) angs.push(num(r.ang)); });
        last = c[c.length - 1];
        h += '<br><br><strong>Part 2.</strong> ' + (c.length === 1 ? 'Object distance = <b>' + num(last.u).toFixed(1) + ' cm</b> and image distance = <b>' + num(last.v).toFixed(1) + ' cm</b>: they differ by ' + dmax.toFixed(1) + ' cm.' : 'In your ' + c.length + ' sets of measurements the image distance was within <b>' + dmax.toFixed(1) + ' cm</b> of the object distance each time (the latest: ' + num(last.u).toFixed(1) + ' cm and ' + num(last.v).toFixed(1) + ' cm).');
        h += dmax <= 0.3 ? ' Within the accuracy of the pin method, the image is as far behind the mirror as the object is in front.' : ' The image should be as far behind the mirror as the object is in front. A difference of more than about 0.3 cm suggests the pins were not lined up well: repeat with the sight lines further apart.';
        if (angs.length) h += ' The line joining O and I met the mirror at <b>' + angs.map(function (x) { return x.toFixed(0) + '°'; }).join(', ') + '</b>: it is at right angles to the mirror.';
        h += '<br><br>The image in a plane mirror is <strong>virtual</strong> (the rays only appear to come from it, so it cannot be put on a screen), <strong>upright</strong>, the <strong>same size</strong> as the object, <strong>laterally inverted</strong> (left and right are swapped) and <strong>as far behind the mirror as the object is in front</strong>.';
      } else h += '<br><br><span class="muted"><strong>Part 2.</strong> Find the image with pins and record the distances to complete the conclusion.</span>';
      return h;
    });
    b.questions([
      { q: 'Why is the silvered back of the mirror, not the front of the glass, placed on the pencil line?', a: 'The light is reflected at the silvered surface at the back of the glass. Angles and distances must be measured from the reflecting surface. If the front of the glass were on the line, every distance would be wrong by the thickness of the glass.', marks: 2 },
      { q: 'Why should the ray from the ray box be thin, and the lines be drawn with a sharp pencil?', a: 'A wide ray or a thick line has no clear middle, so the angle cannot be measured to the nearest degree. With a thin ray you can mark its centre with two small crosses far apart and join them with a ruler, which gives a more accurate angle.', marks: 2 },
      { q: 'Thick pins are used to find the image. Suggest why the results are less accurate, and one other precaution with the pins.', a: 'A thick pin still seems to be in line over a range of directions, so the direction of the sight line is uncertain and the lines cross at the wrong place. Use thin pins, put them in upright, keep the two pins at least 5 cm apart and line up the bases of the pins.', marks: 3 },
      { q: 'Explain why the image in a plane mirror is described as virtual.', a: 'The reflected rays do not pass through the image. They only appear to come from a point behind the mirror, so the image cannot be formed on a screen.', marks: 2 }
    ]);

    /* notes that follow the table: they also work when readings are restored from an earlier visit */
    b.onChange = function (rows) {
      var a = part1(rows), n2 = part2(rows).length, kinds = {}, lo = 90, hi = 0, n, last, more = a.length > nRays;
      if (n2 > nPins && ext) { logged = true; b.note('Measurements recorded. Compare the two distances, then move the object pin and repeat.', 'ok'); }
      nPins = n2; nRays = a.length; ui();
      if (!more) return;
      a.forEach(function (r) { var i = num(r.i); kinds[i] = (kinds[i] || 0) + 1; lo = Math.min(lo, i); hi = Math.max(hi, i); });
      n = Object.keys(kinds).length; last = a[a.length - 1];
      if (kinds[num(last.i)] > 1 && n < 5) b.note('You already have a reading at i = ' + num(last.i) + '°. A repeat is a good check, but you also need at least five different angles.', 'gold');
      else if (n >= 5 && hi - lo < 40) b.note('You have five angles, but they are close together. Spread the angles of incidence over a wide range, for example 15° to 75°.', 'gold');
      else if (n >= 5) b.note('You have readings at ' + n + ' different angles. Look at the graph, then go on to Part 2.', 'ok');
      else b.note('Reading recorded. Change the angle of incidence and take the next reading (' + n + ' of 5 angles so far).');
    };
    b.onReset(function () { mode = 'rays'; cPart.set('rays'); inc = 30; cInc.set(30); newRay(); newObject(); nPins = 0; nRays = 0; grab = null; b.note(''); ui(); });

    newRay(); newObject(); nPins = part2(b.rows()).length; nRays = part1(b.rows()).length; ui();
  }
});
})();
