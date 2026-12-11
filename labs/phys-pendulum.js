/* EduVerse lab: the simple pendulum and g. The student times the swings with a real stopwatch,
   so reaction-time error is part of the result, as in a real lab. */
(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'phys-pendulum',
  title: 'Simple pendulum and g',
  papers: { o: 'Practical and Alternative to Practical papers', a: 'Paper 3: Advanced Practical Skills' },
  aim: 'Find how the period of a simple pendulum depends on its length, and use the results to find the acceleration of free fall, g.',
  theory: { o: 'For small swings the period T depends only on the length L: T = 2π√(L/g). Squaring gives T² = (4π²/g) × L, so a graph of T² against L is a straight line through the origin.', a: 'For small angles T = 2π√(L/g), so T² = (4π²/g)L. A graph of T² against L is a straight line through the origin with gradient 4π²/g. The percentage uncertainty in T falls as more oscillations are timed.' },
  apparatus: ['pendulum bob on a thread', 'clamp stand with two small wooden blocks to grip the thread', 'metre rule', 'stopwatch', 'a marker at the centre of the swing (fiducial marker)'],
  method: ['Set the length of the pendulum. The length is measured from the point of support to the centre of the bob.', 'Pull the bob aside through a small angle (about 10°) and release it.', 'Start the stopwatch as the bob passes the centre marker. Count the oscillations and stop the stopwatch as it passes the marker, in the same direction, at the end of the last one.', 'Record the time and repeat for at least five different lengths.', 'Work out the period T and T², then plot T² against L.'],
  safety: ['Keep the angle of swing small, below about 10°.', 'Time at least 10 oscillations to reduce the effect of reaction time.', 'Count "0" as you start the stopwatch, not "1".', 'View the bob at eye level against the centre marker to avoid parallax error.'],
  setup: function (b) {
    b.level = 'a';
    var G = 9.81, TH0 = 10 * Math.PI / 180, TAU = 150, len = 0.5, swinging = false, t0 = 0, C = b.col, A = b.art;
    var px = 330, py = 48, drawLen = len, angle0 = TH0, dragTheta = TH0;
    var draggingBob = false, draggingSpool = false, hoverBob = false, hoverSpool = false, hoverWatch = false;
    var lengthMotion = 0, cache = {}, staticCanvas = null;
    var cLen, cN, cHelp, rel, rec, sw;

    function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
    function period() { return 2 * Math.PI * Math.sqrt(len / G); }
    function linear(g, key, x0, y0, x1, y1, stops) {
      if (!cache[key]) {
        var gradient = g.createLinearGradient(x0, y0, x1, y1), i;
        for (i = 0; i < stops.length; i++) gradient.addColorStop(stops[i][0], stops[i][1]);
        cache[key] = gradient;
      }
      return cache[key];
    }
    function softShadow(g, cx, cy, rx, ry, opacity) {
      var shade = g.createRadialGradient(cx, cy, 1, cx, cy, rx);
      shade.addColorStop(0, 'rgba(0,0,0,' + (opacity || .36) + ')');
      shade.addColorStop(1, 'rgba(0,0,0,0)');
      g.save(); g.translate(cx, cy); g.scale(1, ry / rx); g.fillStyle = shade;
      g.beginPath(); g.arc(0, 0, rx, 0, Math.PI * 2); g.fill(); g.restore();
    }
    function boxFace(g, x, y, w, h, depth, base) {
      A.rect(g, x + depth, y + depth, w, h, base || '#1a232b', 'rgba(0,0,0,.45)', 8);
      g.fillStyle = linear(g, 'box-front', 0, 0, 0, 130, [[0, '#4d5b66'], [.45, '#2c3842'], [1, '#1a232b']]);
      g.beginPath(); g.moveTo(x + depth, y + depth); g.lineTo(x + w + depth, y + depth); g.lineTo(x + w + depth, y + h + depth); g.lineTo(x + depth, y + h + depth); g.closePath(); g.fill();
      g.fillStyle = linear(g, 'box-top', 0, 0, 160, 70, [[0, '#82909a'], [.45, '#53616c'], [1, '#2b3740']]);
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x + w + depth, y + depth); g.lineTo(x + depth, y + depth); g.closePath(); g.fill();
      A.rect(g, x, y, w, h, linear(g, 'box-face', x, 0, x + w, 0, [[0, '#65737e'], [.25, '#43515c'], [.8, '#2b3640'], [1, '#202a32']]), 'rgba(255,255,255,.18)', 8);
      A.line(g, [[x + 7, y + 2], [x + w - 8, y + 2]], 'rgba(255,255,255,.34)', 1.2);
    }
    function cylinder(g, x, y, w, h, key) {
      var fill = linear(g, key, x, 0, x + w, 0, [[0, '#303a43'], [.18, '#e0e7eb'], [.36, '#9ba8b2'], [.68, '#5a6771'], [1, '#252e35']]);
      A.rect(g, x, y, w, h, fill, 'rgba(255,255,255,.14)', Math.min(w / 2, 3));
      g.fillStyle = fill; g.beginPath(); g.ellipse(x + w / 2, y + 2, w / 2, 2.4, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#303a42'; g.beginPath(); g.ellipse(x + w / 2, y + h, w / 2, 2.2, 0, 0, Math.PI * 2); g.fill();
    }

    function drawBackground(g) {
      g.fillStyle = linear(g, 'wall', 0, 0, 640, 460, [[0, '#26323d'], [.38, '#151e27'], [1, '#080d13']]);
      g.fillRect(0, 0, 640, 460);
      var glow = g.createRadialGradient(90, 30, 8, 90, 30, 420);
      glow.addColorStop(0, 'rgba(190,215,230,.12)'); glow.addColorStop(1, 'rgba(190,215,230,0)');
      g.fillStyle = glow; g.fillRect(0, 0, 640, 380);
      if (!cache.vignette) {
        var v = g.createRadialGradient(320, 210, 170, 320, 210, 460);
        v.addColorStop(.45, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.42)'); cache.vignette = v;
      }
      g.fillStyle = cache.vignette; g.fillRect(0, 0, 640, 460);
      A.line(g, [[0, 294], [640, 294]], 'rgba(255,255,255,.035)', 1);
    }
    function drawBench(g, bob) {
      g.fillStyle = linear(g, 'bench-top', 0, 320, 0, 460, [[0, '#4b3d31'], [.42, '#342b24'], [1, '#1d1916']]);
      g.beginPath(); g.moveTo(65, 326); g.lineTo(575, 326); g.lineTo(640, 414); g.lineTo(640, 460); g.lineTo(0, 460); g.lineTo(0, 414); g.closePath(); g.fill();
      A.line(g, [[65, 326], [575, 326]], 'rgba(255,225,185,.24)', 1.4);
      var i;
      for (i = 0; i < 10; i++) A.line(g, [[82 + i * 52, 328], [-80 + i * 89, 460]], 'rgba(225,190,145,.055)', 1);
      for (i = 0; i < 3; i++) A.line(g, [[18, 358 + i * 29], [622, 358 + i * 29]], 'rgba(20,14,10,.13)', 1);
      g.fillStyle = linear(g, 'bench-edge', 0, 419, 0, 460, [[0, '#30261f'], [.16, '#1e1814'], [1, '#100d0b']]);
      g.fillRect(0, 419, 640, 41);
      A.line(g, [[0, 420], [640, 420]], 'rgba(235,195,145,.16)', 2);
      if (bob) {
        g.fillStyle = 'rgba(240,180,41,.035)'; g.beginPath(); g.ellipse(bob.x + 8, 404, 34, 9, 0, 0, Math.PI * 2); g.fill();
      }
    }
    function drawStand(g) {
      softShadow(g, 207, 392, 94, 15, .44);
      boxFace(g, 139, 356, 132, 23, 10, '#172028');
      cylinder(g, 194, 56, 15, 305, 'stand-metal');
      cylinder(g, 196, 43, 225, 12, 'arm-metal');
      g.fillStyle = linear(g, 'arm-top', 196, 0, 421, 0, [[0, '#3d4851'], [.25, '#e2e8eb'], [.55, '#8d9aa4'], [1, '#303a42']]);
      g.beginPath(); g.ellipse(421, 49, 6, 6, 0, 0, Math.PI * 2); g.fill();
      A.rect(g, 185, 102, 32, 33, '#202a32', 'rgba(255,255,255,.2)', 5);
      A.circle(g, 220, 118, 9, '#5c6871', 'rgba(255,255,255,.25)');
      A.leader(g, 'Clamp stand', 95, 83, 193, 116, { size: 12, color: C.ink });
    }
    function drawRuler(g) {
      var x = 93, y = 48, h = 310;
      softShadow(g, 113, 383, 44, 10, .27);
      g.fillStyle = linear(g, 'wood', x, 0, x + 30, 0, [[0, '#715036'], [.25, '#c49a62'], [.55, '#a47847'], [1, '#60432e']]);
      A.rect(g, x, y, 30, h, cache.wood, 'rgba(255,220,170,.22)', 3);
      A.line(g, [[x + 6, y + 5], [x + 4, y + h - 8]], 'rgba(76,44,23,.24)', 1);
      A.line(g, [[x + 23, y + 16], [x + 21, y + h - 14]], 'rgba(255,225,180,.18)', 1);
      var i, yy, major;
      for (i = 0; i <= 100; i++) {
        yy = y + h * i / 100; major = i % 10 === 0;
        A.line(g, [[x + 30, yy], [x + 30 - (major ? 14 : i % 5 === 0 ? 10 : 6), yy]], major ? '#ece2cf' : '#c9bda9', major ? 1.2 : .7);
        if (major) A.label(g, String(i), x + 10, yy + 1, { align: 'center', size: 9, color: '#f2e8d7' });
      }
      A.leader(g, 'Metre rule', 82, 190, 91, 211, { size: 12, color: C.ink });
    }
    function bobAt(t, offset) {
      var Lp = drawLen * 310, dt = swinging ? Math.max(0, t - t0 - (offset || 0)) : 0;
      var th = draggingBob ? dragTheta : angle0 * Math.exp(-dt / TAU) * Math.cos(Math.sqrt(G / len) * dt);
      return { x: px + Lp * Math.sin(th), y: py + Lp * Math.cos(th), theta: th, Lp: Lp };
    }
    function drawSpool(g) {
      var x = 397, y = 48;
      if (hoverSpool || draggingSpool) {
        g.save(); g.shadowColor = C.gold; g.shadowBlur = 15; A.circle(g, x, y, 29, 'rgba(240,180,41,.08)', C.gold); g.restore();
      }
      A.rect(g, 310, 36, 25, 24, '#5f4630', 'rgba(255,220,175,.25)', 3);
      A.rect(g, 335, 36, 25, 24, '#8a6540', 'rgba(255,220,175,.25)', 3);
      A.line(g, [[313, 39], [332, 39]], 'rgba(255,220,175,.24)', 1);
      cylinder(g, 381, 34, 32, 28, 'spool-metal');
      A.circle(g, x, y, draggingSpool ? 18 : 16, '#65747f', hoverSpool || draggingSpool ? C.gold : '#c4cfd6');
      A.circle(g, x - 5, y - 5, 5, 'rgba(255,255,255,.35)');
      A.line(g, [[x, y], [x + 11 * Math.cos(drawLen * 5), y + 11 * Math.sin(drawLen * 5)]], '#202a31', 3);
      A.leader(g, 'Length spool', 473, 76, 413, 54, { size: 12, color: hoverSpool || draggingSpool ? C.gold : C.ink });
    }
    function drawMarker(g, bob) {
      var y = py + bob.Lp;
      A.line(g, [[px, py + 10], [px, y + 37]], 'rgba(47,224,205,.35)', 1, [4, 6]);
      g.fillStyle = C.teal; g.beginPath(); g.moveTo(px, y + 24); g.lineTo(px - 7, y + 38); g.lineTo(px + 7, y + 38); g.closePath(); g.fill();
      A.leader(g, 'Centre marker', 412, y + 39, px + 5, y + 33, { size: 12, color: C.teal });
    }
    function drawBob(g, bob) {
      var lift = draggingBob ? 7 : 0, x = bob.x, y = bob.y - lift;
      A.line(g, [[px, py], [x, y]], 'rgba(0,0,0,.5)', 3.2);
      A.line(g, [[px - .5, py], [x - .5, y]], '#d7cbb4', 1.3);
      if (hoverBob || draggingBob) {
        g.save(); g.shadowColor = C.gold; g.shadowBlur = 18; A.circle(g, x, y, 28, 'rgba(240,180,41,.07)', C.gold); g.restore();
      }
      var sphere = g.createRadialGradient(x - 8, y - 10, 2, x, y, 26);
      sphere.addColorStop(0, '#fff4c9'); sphere.addColorStop(.16, '#e9c768'); sphere.addColorStop(.48, '#b18327'); sphere.addColorStop(.82, '#5e4217'); sphere.addColorStop(1, '#2a1e0e');
      A.circle(g, x, y, 22, sphere, 'rgba(255,225,150,.34)');
      A.circle(g, x - 8, y - 10, 3.3, 'rgba(255,255,255,.72)');
      if (hoverBob || draggingBob) {
        if (y > 260) A.leader(g, 'Pendulum bob', x - 42, y - 31, x - 18, y - 13, { size: 12, color: C.gold });
        else A.leader(g, 'Pendulum bob', x + 42, y - 31, x + 18, y - 13, { size: 12, color: C.gold });
      }
    }
    function drawWatch(g) {
      var x = 456, y = 278, w = 155, h = 109;
      softShadow(g, 535, 405, 96, 13, .4);
      boxFace(g, x, y, w, h, 11, '#141d25');
      if (hoverWatch) A.rect(g, x - 5, y - 5, w + 10, h + 10, null, C.gold, 10);
      A.rect(g, x + 15, y + 17, 125, 48, '#59656e', 'rgba(255,255,255,.28)', 7);
      A.rect(g, x + 20, y + 22, 115, 38, '#06110f', '#1d2c2a', 5);
      g.fillStyle = 'rgba(255,255,255,.055)'; g.beginPath(); g.moveTo(x + 23, y + 24); g.lineTo(x + 91, y + 24); g.lineTo(x + 58, y + 43); g.lineTo(x + 23, y + 51); g.closePath(); g.fill();
      var value = sw ? sw.t() : 0;
      g.save(); g.font = '600 23px "JetBrains Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.shadowColor = '#2fe0cd'; g.shadowBlur = 8; g.fillStyle = '#65f7df'; g.fillText(value.toFixed(2) + ' s', x + 77, y + 40);
      if (cHelp && cHelp() && swinging && sw && sw.running()) {
        g.font = '10px Inter, sans-serif'; g.shadowBlur = 0; g.fillStyle = '#9fb9b2'; g.fillText('N = ' + Math.floor(sw.t() / period() + 0.02), x + 77, y + 55);
      }
      g.restore();
      A.rect(g, x + 17, y + 76, 70, 24, sw && sw.running() ? '#9c403c' : '#34785f', 'rgba(255,255,255,.25)', 5);
      A.rect(g, x + 94, y + 76, 45, 24, '#3d4852', 'rgba(255,255,255,.2)', 5);
      A.label(g, sw && sw.running() ? 'STOP' : 'START', x + 52, y + 88, { align: 'center', size: 11, bold: true, color: '#f3f5ef' });
      A.label(g, 'RESET', x + 116, y + 88, { align: 'center', size: 9, color: '#dbe2e5' });
      A.leader(g, 'Stopwatch', 546, 250, 543, 278, { size: 12, color: hoverWatch ? C.gold : C.ink });
    }
    function setCursor(g) {
      if (!g.canvas) return;
      g.canvas.style.cursor = draggingBob || draggingSpool ? 'grabbing' : hoverBob || hoverSpool || hoverWatch ? 'pointer' : 'default';
    }
    function buildStatic() {
      staticCanvas = document.createElement('canvas');
      staticCanvas.width = 1280; staticCanvas.height = 920;
      var g = staticCanvas.getContext('2d');
      g.setTransform(2, 0, 0, 2, 0, 0); g.lineJoin = 'round'; g.lineCap = 'round';
      drawBackground(g); drawBench(g, null); drawRuler(g); drawStand(g);
    }

    b.stageSize(640, 460);
    b.draw(function (g, t) {
      var bob = bobAt(t, 0), i, trail;
      if (!staticCanvas) buildStatic();
      g.drawImage(staticCanvas, 0, 0, 640, 460);
      g.fillStyle = 'rgba(240,180,41,.035)'; g.beginPath(); g.ellipse(bob.x + 8, 404, 34, 9, 0, 0, Math.PI * 2); g.fill();
      softShadow(g, bob.x + 13, 393, draggingBob ? 43 : 31, draggingBob ? 12 : 8, draggingBob ? .45 : .27);
      if (swinging) {
        for (i = 3; i >= 1; i--) {
          trail = bobAt(t, i * .045);
          A.circle(g, trail.x, trail.y, 17, 'rgba(240,180,41,' + (.025 * (4 - i)) + ')');
        }
      }
      drawMarker(g, bob); drawSpool(g); drawBob(g, bob); drawWatch(g); setCursor(g);
    });

    function hold() {
      swinging = false; b.animate(false);
      if (rel) rel.textContent = 'Release the bob';
      if (sw) sw.reset();
      if (rec) rec.disabled = true;
      b.redraw();
    }
    function releaseBob() {
      if (swinging) { hold(); return; }
      swinging = true; t0 = performance.now() / 1000; rel.textContent = 'Catch the bob'; b.animate(true);
      b.note('Released at ' + Math.round(Math.abs(angle0) * 180 / Math.PI) + '°: start timing as the bob crosses the centre marker.', 'ok');
    }
    function setLength(v, direct) {
      len = clamp(Math.round(v / .05) * .05, .2, 1);
      cLen.set(len); angle0 = TH0; hold();
      var from = drawLen, id = ++lengthMotion;
      if (direct) drawLen = len;
      else b.tween(190, function (k) { if (id === lengthMotion) drawLen = from + (len - from) * k; });
    }
    function clickWatch(id) {
      var el = document.getElementById(id);
      if (el) el.click();
    }

    cLen = b.control({ id: 'len', label: 'Length of pendulum', type: 'range', min: 0.2, max: 1, step: 0.05, value: 0.5, unit: 'm', onChange: function (v) { setLength(v, false); } });
    cN = b.control({ id: 'n', label: 'Oscillations to time', type: 'select', options: [[5, '5'], [10, '10'], [20, '20']], value: 10 });
    cHelp = b.control({ id: 'helper', label: 'Count the oscillations for me', type: 'toggle', value: false });
    rel = b.action('Release the bob', function () { if (swinging) hold(); else releaseBob(); }, { gold: true, id: 'release' });
    rec = b.action('Record this reading', function (bt) {
      var raw = b.raw(), i, done = false, N = cN();
      for (i = raw.length - 1; i >= 0; i--) if (raw[i].t1 != null && raw[i].t2 == null && Math.abs(raw[i].L - len) < 1e-6 && raw[i].N === N) { b.update(i, { t2: sw.t() }); done = true; break; }
      if (done) b.note('Repeat recorded: the table now uses the mean of your two timings.', 'ok');
      else { b.record({ L: len, N: N, t1: sw.t() }); b.note('First timing recorded. Release the bob and time it again at this length for a repeat.'); }
      sw.reset(); bt.disabled = true;
    }, { id: 'record' });
    rec.disabled = true;
    sw = b.stopwatch({ hint: 'Start as the bob passes the centre marker. Stop as it passes the marker again, in the same direction, at the end of your last oscillation.', onStop: function (t) { rec.disabled = !(t > 0); } });
    document.getElementById('lb-swreset').addEventListener('click', function () { rec.disabled = true; });

    function inWatch(x, y) { return x >= 438 && x <= 630 && y >= 260 && y <= 416; }
    b.onPointer(function (x, y, kind) {
      var bob = bobAt(performance.now() / 1000, 0);
      var bobInside = Math.sqrt(Math.pow(x - bob.x, 2) + Math.pow(y - bob.y, 2)) <= 48;
      var spoolInside = x >= 360 && x <= 438 && y >= 15 && y <= 100;
      var watchInside = inWatch(x, y);
      if (kind === 'move') {
        hoverBob = bobInside; hoverSpool = spoolInside; hoverWatch = watchInside;
        return;
      }
      if (kind === 'down') {
        if (watchInside && !draggingBob && !draggingSpool) {
          if (y >= 335 && x <= 553) { clickWatch('lb-sw'); b.note('Count “0” as you start, and stop after your chosen oscillations.'); }
          else if (y >= 335) { clickWatch('lb-swreset'); b.note('Stopwatch reset; record a fresh timing.'); }
          return;
        }
        if (bobInside) {
          hold(); draggingBob = true; hoverBob = true; dragTheta = Math.atan2(x - px, Math.max(20, y - py));
          b.animate(true); return;
        }
        if (spoolInside) { draggingSpool = true; hoverSpool = true; setLength(1 - (y - 20) / 100 * .8, true); b.animate(true); return; }
      }
      if (kind === 'drag') {
        if (draggingBob) dragTheta = clamp(Math.atan2(x - px, Math.max(20, y - py)), -TH0, TH0);
        if (draggingSpool) setLength(1 - (y - 20) / 100 * .8, true);
        return;
      }
      if (kind === 'up') {
        if (draggingBob) { draggingBob = false; angle0 = dragTheta; releaseBob(); }
        if (draggingSpool) { draggingSpool = false; b.animate(false); b.note('Length set to ' + len.toFixed(2) + ' m; keep the swing angle below 10°.', 'ok'); }
      }
    });

    b.table({ columns: [
      { id: 'L', head: 'Length L / m', dp: 2 }, { id: 'N', head: 'Oscillations', dp: 0 }, { id: 't1', head: 'Time 1 / s', dp: 2, calc: function (r) { return r.t1 != null ? r.t1 : r.t; } }, { id: 't2', head: 'Time 2 / s', dp: 2 },
      { id: 't', head: 'Mean t / s', dp: 2, calc: function (r) { return r.t2 != null ? (r.t1 + r.t2) / 2 : r.t1; } },
      { id: 'T', head: 'Period T / s', dp: 3, calc: function (r) { return r.t / r.N; } }, { id: 'T2', head: 'T² / s²', dp: 3, calc: function (r) { return Math.pow(r.t / r.N, 2); } }
    ], empty: 'No readings yet. Release the bob, time your oscillations, then record the reading. Time each length twice.' });
    b.graph({ title: 'Graph of T² against length', x: 'L', y: 'T2', xLabel: 'length L / m', yLabel: 'T² / s²', fit: 'linear' });
    b.conclusion(function (rows, fit) {
      if (!fit) return '<span class="muted">Record readings at three or more different lengths. The best-fit line and your value of g then appear here.</span>';
      var g = 4 * Math.PI * Math.PI / fit.m, diff = (g - G) / G * 100;
      return 'Gradient of the best-fit line = <b>' + fit.m.toFixed(2) + ' s² m⁻¹</b>, so g = 4π² ÷ gradient = <b>' + g.toFixed(2) + ' m s⁻²</b>. That is ' + Math.abs(diff).toFixed(1) + '% ' + (diff >= 0 ? 'above' : 'below') + ' the accepted 9.81 m s⁻².';
    }, { hide: true });
    b.work({ intro: 'Do these on paper from your own table and graph, as you would in the exam, then check.', items: [
      { id: 'grad', q: 'Gradient of your best-fit line (use two points far apart on the line)', unit: 's² m⁻¹', dp: 2, tol: 0.05, need: 'Record readings at three or more lengths first.', answer: function (rows, fit) { return fit ? fit.m : null; }, how: 'Gradient = change in T² ÷ change in L, read from two points on the line that are more than half its length apart.' },
      { id: 'g', q: 'Your value of g', unit: 'm s⁻²', dp: 2, tol: 0.05, need: 'Record readings at three or more lengths first.', answer: function (rows, fit) { return fit ? 4 * Math.PI * Math.PI / fit.m : null; }, how: 'The gradient equals 4π² ÷ g, so g = 4π² ÷ gradient.' },
      { id: 'unc', q: 'Percentage uncertainty in the first time in your table, taking the uncertainty in a timing as ±0.2 s', unit: '%', dp: 1, tol: 0.06, abs: 0.1, answer: function (rows) { return rows.length && rows[0].t > 0 ? 0.2 / rows[0].t * 100 : null; }, how: 'Percentage uncertainty = (0.2 ÷ t) × 100.' }
    ] });
    b.evaluate({ parts: [
      { head: 'Tick the limitations an examiner would accept', options: [
        { t: 'It is hard to judge the exact moment the bob passes the centre marker.', ok: 1, why: 'This is the main source of uncertainty in the time.' },
        { t: 'Human error.', ok: 0, why: 'Too vague: say what was hard to do and why.' },
        { t: 'It is hard to measure the length to the centre of the bob.', ok: 1, why: 'The centre of the bob cannot be reached with the rule, so L is uncertain.' },
        { t: 'The stopwatch only reads to 0.01 s.', ok: 0, why: 'The precision of the stopwatch is tiny compared with reaction time.' },
        { t: 'Two timings at each length are not enough to spot an anomalous one.', ok: 1, why: 'More repeats are needed to identify and reject anomalies.' },
        { t: 'The bob is too heavy.', ok: 0, why: 'The period does not depend on the mass of the bob.' }
      ] },
      { head: 'Tick the improvements an examiner would accept', options: [
        { t: 'Use a fiducial marker at the centre and view it at eye level.', ok: 1, why: 'It gives a clear point at which to start and stop.' },
        { t: 'Be more careful.', ok: 0, why: 'Too vague: name a method or a piece of apparatus.' },
        { t: 'Time more oscillations for each length.', ok: 1, why: 'The same reaction-time uncertainty becomes a smaller percentage.' },
        { t: 'Use a light gate at the centre connected to a timer or data logger.', ok: 1, why: 'It removes reaction time.' },
        { t: 'Release the bob from a larger angle so it is easier to see.', ok: 0, why: 'T = 2π√(L/g) only holds for small angles.' },
        { t: 'Hold a set square against the rule to find the level of the centre of the bob.', ok: 1, why: 'It makes the length measurement more certain.' }
      ] }
    ] });
    b.questions(b.level === 'a' ? [
      { q: 'Why does timing 20 oscillations give a smaller percentage uncertainty in T than timing one?', a: 'The absolute uncertainty in the timing (mostly reaction time, about 0.2 s) is the same whatever is timed. Dividing by 20 makes the uncertainty in T twenty times smaller, so the percentage uncertainty is much smaller.', marks: 2 },
      { q: 'The line does not pass exactly through the origin. Suggest a reason.', a: 'A systematic error in the length, for example measuring to the top or bottom of the bob and not to its centre, shifts every point by the same amount and gives an intercept.', marks: 2 },
      { q: 'How would you find the percentage uncertainty in g from your graph?', a: 'Draw the worst acceptable line through the error bars, find its gradient, and use (best gradient − worst gradient) ÷ best gradient × 100%. The percentage uncertainty in g equals that of the gradient.', marks: 3 }
    ] : [
      { q: 'Why time 10 oscillations instead of one?', a: 'Reaction time adds about the same error to every timing. Over 10 oscillations that error is a much smaller fraction of the reading, so the period is more accurate.', marks: 2 },
      { q: 'Why plot T² against length, not T against length?', a: 'T² is proportional to L, so the graph is a straight line through the origin. A straight line is easy to draw and its gradient, 4π²/g, gives g.', marks: 2 },
      { q: 'State two ways to make the timing more accurate.', a: 'Use a centre marker (fiducial marker) and start and stop as the bob passes it; time more oscillations; repeat each timing and take the average.', marks: 2 }
    ]);
    b.onReset(function () { draggingBob = false; draggingSpool = false; hoverBob = false; hoverSpool = false; angle0 = TH0; drawLen = len; hold(); });
  }
});
})();
