/* EduVerse A Level Physics lab: phys-string */
(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'phys-string',
  title: 'Stationary waves on a string',
  papers: { a: 'Paper 3: Advanced Practical Skills' },
  aim: 'Find resonance modes of a stretched string and use frequency, tension and mass per unit length to find wave speed.',
  theory: { a: 'For a string fixed at both ends, fn = nv/(2L), with v = √(T/μ). The fundamental frequency is proportional to √T.' },
  apparatus: ['vibration generator and signal generator', 'string of length 1.20 m and mass per unit length 0.80 g/m', 'pulley and hanging masses', 'metre rule and clamps'],
  method: ['Set the tension. Drag the signal-generator dial until the loops have maximum amplitude.', 'Record the mode number n and frequency for at least three modes.', 'Change tension and measure the fundamental again. Plot f against n or f² against T.'],
  safety: ['Keep the string away from faces, especially near the pulley.', 'Secure the vibration generator and pulley before adding masses.', 'Use small amplitudes so the string does not strike nearby apparatus.'],
  setup: function (b) {
    b.level = 'a';
    var C = b.col, A = b.art;

function makeScene(b, o) {
  var C = b.col, A = b.art, cache = {}, staticCanvas = null, S = { value: o.control.value, display: o.control.value, hover: false, dragging: false, motion: 0, time: 0 };
  function linear(g, key, x0, y0, x1, y1, stops) {
    if (!cache[key]) { var z = g.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < stops.length; i++) z.addColorStop(stops[i][0], stops[i][1]); cache[key] = z; }
    return cache[key];
  }
  function shadow(g, cx, cy, rx, ry, alpha) {
    var z = g.createRadialGradient(cx, cy, 1, cx, cy, rx); z.addColorStop(0, 'rgba(0,0,0,' + (alpha || .35) + ')'); z.addColorStop(1, 'rgba(0,0,0,0)');
    g.save(); g.translate(cx, cy); g.scale(1, ry / rx); g.fillStyle = z; g.beginPath(); g.arc(0, 0, rx, 0, Math.PI * 2); g.fill(); g.restore();
  }
  function box(g, x, y, w, h, d) {
    A.rect(g, x + d, y + d, w, h, '#172029', 'rgba(0,0,0,.4)', 7);
    g.fillStyle = linear(g, 'boxtop', x, y, x + w, y + d, [[0, '#71808c'], [.5, '#4d5b66'], [1, '#29353f']]);
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x + w + d, y + d); g.lineTo(x + d, y + d); g.closePath(); g.fill();
    A.rect(g, x, y, w, h, linear(g, 'boxface', x, 0, x + w, 0, [[0, '#65747f'], [.3, '#43515c'], [.8, '#2a353e'], [1, '#1e2830']]), 'rgba(255,255,255,.18)', 7);
    A.line(g, [[x + 6, y + 2], [x + w - 7, y + 2]], 'rgba(255,255,255,.3)', 1);
  }
  function cyl(g, x, y, w, h, key) {
    var z = linear(g, key || 'metal', x, 0, x + w, 0, [[0, '#2a343c'], [.18, '#e1e8ec'], [.38, '#98a6b0'], [.7, '#56636d'], [1, '#242d34']]);
    A.rect(g, x, y, w, h, z, 'rgba(255,255,255,.15)', Math.min(3, w / 2));
    g.fillStyle = z; g.beginPath(); g.ellipse(x + w / 2, y + 2, w / 2, 2.3, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#303a42'; g.beginPath(); g.ellipse(x + w / 2, y + h, w / 2, 2.1, 0, 0, Math.PI * 2); g.fill();
  }
  function sphere(g, x, y, r, key) {
    var z = g.createRadialGradient(x - r * .35, y - r * .4, 1, x, y, r * 1.15);
    z.addColorStop(0, '#fff2c2'); z.addColorStop(.2, key === 'silver' ? '#e7edf0' : '#e7bd5c'); z.addColorStop(.58, key === 'silver' ? '#98a5ae' : '#a47625'); z.addColorStop(1, '#251c10');
    A.circle(g, x, y, r, z, 'rgba(255,255,255,.25)');
  }
  function meter(g, x, y, w, label, value, unit) {
    box(g, x, y, w, 62, 8); A.rect(g, x + 10, y + 12, w - 20, 32, '#06110f', '#53615b', 5);
    A.label(g, label, x + w / 2, y + 7, { align: 'center', size: 10, color: C.dim });
    g.save(); g.font = '600 16px "JetBrains Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = C.teal; g.shadowBlur = 7; g.fillStyle = '#65f7df'; g.fillText(String(value) + (unit ? ' ' + unit : ''), x + w / 2, y + 28); g.restore();
    g.fillStyle = 'rgba(255,255,255,.05)'; g.beginPath(); g.moveTo(x + 13, y + 14); g.lineTo(x + w * .55, y + 14); g.lineTo(x + w * .3, y + 31); g.lineTo(x + 13, y + 38); g.closePath(); g.fill();
  }
  function wire(g, pts, colour, width) {
    g.save(); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = (width || 5) + 2; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); g.bezierCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1], pts[3][0], pts[3][1]); g.stroke();
    g.strokeStyle = colour; g.lineWidth = width || 5; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); g.bezierCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1], pts[3][0], pts[3][1]); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 1; g.beginPath(); g.moveTo(pts[0][0], pts[0][1] - 1); g.bezierCurveTo(pts[1][0], pts[1][1] - 1, pts[2][0], pts[2][1] - 1, pts[3][0], pts[3][1] - 1); g.stroke(); g.restore();
  }
  function buildStatic() {
    staticCanvas = document.createElement('canvas'); staticCanvas.width = 1280; staticCanvas.height = 920;
    var g = staticCanvas.getContext('2d'); g.setTransform(2, 0, 0, 2, 0, 0); g.lineJoin = 'round'; g.lineCap = 'round';
    g.fillStyle = linear(g, 'wall', 0, 0, 640, 460, [[0, '#26323d'], [.4, '#151e27'], [1, '#080d13']]); g.fillRect(0, 0, 640, 460);
    var glow = g.createRadialGradient(85, 30, 8, 85, 30, 410); glow.addColorStop(0, 'rgba(190,215,230,.12)'); glow.addColorStop(1, 'rgba(190,215,230,0)'); g.fillStyle = glow; g.fillRect(0, 0, 640, 380);
    var v = g.createRadialGradient(320, 210, 170, 320, 210, 460); v.addColorStop(.45, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.42)'); g.fillStyle = v; g.fillRect(0, 0, 640, 460);
    g.fillStyle = linear(g, 'bench', 0, 320, 0, 460, [[0, '#4b3d31'], [.45, '#342b24'], [1, '#1d1916']]);
    g.beginPath(); g.moveTo(65, 326); g.lineTo(575, 326); g.lineTo(640, 414); g.lineTo(640, 460); g.lineTo(0, 460); g.lineTo(0, 414); g.closePath(); g.fill();
    A.line(g, [[65, 326], [575, 326]], 'rgba(255,225,185,.24)', 1.4);
    var i; for (i = 0; i < 10; i++) A.line(g, [[82 + i * 52, 328], [-80 + i * 89, 460]], 'rgba(225,190,145,.05)', 1);
    g.fillStyle = linear(g, 'edge', 0, 419, 0, 460, [[0, '#30261f'], [.2, '#1e1814'], [1, '#100d0b']]); g.fillRect(0, 419, 640, 41);
    A.line(g, [[0, 420], [640, 420]], 'rgba(235,195,145,.16)', 2);
  }
  function area() { return typeof o.drag === 'function' ? o.drag(S) : o.drag; }
  S.set = function (v, direct) {
    var step = o.control.step || 1;
    S.value = Math.max(o.control.min, Math.min(o.control.max, Math.round(v / step) * step));
    S.control.set(S.value); var from = S.display, id = ++S.motion;
    if (direct) S.display = S.value; else b.tween(170, function (k) { if (id === S.motion) S.display = from + (S.value - from) * k; });
    if (o.changed) o.changed(S);
  };
  S.control = b.control({ id: o.control.id, label: o.control.label, type: o.control.type || 'range', min: o.control.min, max: o.control.max, step: o.control.step, value: o.control.value, unit: o.control.unit, dp: o.control.dp, options: o.control.options, onChange: function (v) { S.set(v, false); } });
  S.reset = function () { S.dragging = false; S.hover = false; S.time = 0; S.motion++; S.set(o.control.value, true); b.note(''); };
  b.stageSize(640, 460);
  b.draw(function (g, t) {
    if (!staticCanvas) buildStatic(); g.drawImage(staticCanvas, 0, 0, 640, 460);
    S.time = t;
    var drawFn = o.draw || o.control.draw;
    if (drawFn) drawFn(g, t, S, { A: A, C: C, box: box, cyl: cyl, sphere: sphere, meter: meter, shadow: shadow, wire: wire, linear: linear });
    var d = area();
    if (S.hover || S.dragging) { g.save(); g.shadowColor = C.gold; g.shadowBlur = 16; A.rect(g, d.x - 5, d.y - 5, d.w + 10, d.h + 10, 'rgba(240,180,41,.06)', C.gold, 9); g.restore(); }
    if (g.canvas) g.canvas.style.cursor = S.dragging ? 'grabbing' : S.hover ? 'pointer' : 'default';
  });
  b.onPointer(function (x, y, kind) {
    var d = area(), inside = x >= d.x - 12 && x <= d.x + d.w + 12 && y >= d.y - 12 && y <= d.y + d.h + 12;
    if (kind === 'move') { S.hover = inside; return; }
    if (kind === 'down') { if (!inside) return; S.dragging = true; S.hover = true; }
    if (!S.dragging) return;
    var f = o.axis === 'y' ? (y - d.y) / d.h : (x - d.x) / d.w;
    S.set(o.control.min + Math.max(0, Math.min(1, f)) * (o.control.max - o.control.min), true);
    if (kind === 'up') { S.dragging = false; b.note(o.note || 'The apparatus and its control are set to the same value.', 'ok'); }
  });
  b.onReset(function () { S.reset(); if (o.reset) o.reset(S); });
  return S;
}
function analysis(b, o) {
  function fitAt(fit) { return o.fitIndex == null ? fit : fit && fit[o.fitIndex]; }
  b.conclusion(function (rows, fit) { return o.result(rows, fitAt(fit)); }, { hide: true });
  b.work({ intro: o.intro || 'Use your own table and best-fit line, then check each step.', items: [
    { id: 'grad', q: o.gradQ || 'Gradient of your best-fit line', unit: o.gradUnit || '', dp: o.gradDp == null ? 3 : o.gradDp, tol: .06, need: 'Take enough readings to draw the line first.', answer: function (rows, fit) { fit = fitAt(fit); return o.gradient ? o.gradient(rows, fit) : fit && fit.m; }, how: o.gradHow || 'Choose two points far apart on the line and divide the change in y by the change in x.' },
    { id: 'final', q: o.finalQ || 'Final quantity from your readings', unit: o.finalUnit || '', dp: o.finalDp == null ? 3 : o.finalDp, tol: .06, need: 'Complete your readings and gradient first.', answer: function (rows, fit) { return o.final(rows, fitAt(fit)); }, how: o.finalHow || 'Substitute your own gradient into the equation given in the theory.' },
    { id: 'unc', q: o.uncQ || 'Percentage uncertainty in one reading', unit: '%', dp: 1, tol: .08, abs: .2, need: 'Take at least one reading first.', answer: function (rows) { return o.uncertainty ? o.uncertainty(rows) : null; }, how: o.uncHow || 'Percentage uncertainty = absolute uncertainty ÷ reading × 100.' }
  ] });
  var wrong1 = { t: 'Human error.', ok: 0, why: 'Too vague: name the exact action that caused uncertainty.' }, wrong2 = { t: 'Be more careful.', ok: 0, why: 'Too vague: name a method or piece of apparatus.' };
  var wrong3 = { t: 'The results were not accurate.', ok: 0, why: 'Too vague: say which measurement was uncertain and why.' };
  b.evaluate({ parts: [
    { head: 'Tick the limitations an examiner would accept', options: o.limitations.concat([wrong1, wrong3, { t: 'The calculator rounds the answers.', ok: 0, why: 'This is not a limitation of the experiment.' }]) },
    { head: 'Tick the improvements an examiner would accept', options: o.improvements.concat([wrong2, { t: 'Use better equipment.', ok: 0, why: 'Too vague: name the instrument and say what it improves.' }, { t: 'Use a computer.', ok: 0, why: 'Too vague: say what is measured or logged, and how that helps.' }]) }
  ] });
  b.questions(o.questions);
}


    var T = 4, S = makeScene(b, { control: { id: 'frequency', label: 'Signal-generator frequency', type: 'range', min: 30, max: 200, step: 1, value: 52, unit: 'Hz', dp: 0 },
      drag: { x: 58, y: 90, w: 160, h: 90 }, note: 'The dial and frequency control are synchronised.',
      draw: function (g, t, S, H) {
        var f1 = Math.sqrt(T / .0008) / 2.4, n = Math.max(1, Math.round(S.display / f1), 1), amp = 1 / (1 + Math.pow((S.display - n * f1) / (.04 * f1), 2));
        H.box(g, 44, 94, 170, 72, 10); H.meter(g, 66, 112, 126, 'FREQUENCY', S.value.toFixed(0), 'Hz');
        H.cyl(g, 480, 94, 16, 190, 'pulley'); H.cyl(g, 245, 155, 245, 5, 'string');
        H.sphere(g, 510, 355, 20, 'silver'); H.box(g, 492, 335, 38, 35, 7);
        A.line(g, [[490, 163], [510, 330]], C.dim, 2);
        var x0 = 244, x1 = 488, xx, yy;
        for (var k = 0; k < 2; k++) {
          g.save(); g.strokeStyle = k ? 'rgba(47,224,205,.45)' : C.teal; g.lineWidth = 1.5 + amp * 2; g.beginPath();
          for (xx = x0; xx <= x1; xx += 2) { yy = 158 + (k ? -1 : 1) * 24 * amp * Math.sin(n * Math.PI * (xx - x0) / (x1 - x0)); if (xx === x0) g.moveTo(xx, yy); else g.lineTo(xx, yy); } g.stroke(); g.restore();
        }
        for (var i = 0; i <= n; i++) { xx = x0 + (x1 - x0) * i / n; A.circle(g, xx, 158, 3, C.gold); }
        A.leader(g, 'String', 280, 114, 300, 157, { size: 12, color: C.ink });
        A.leader(g, 'Pulley', 532, 130, 491, 119, { size: 12, color: C.ink });
        A.leader(g, 'Hanging mass', 555, 370, 520, 355, { size: 12, color: C.ink });
        A.leader(g, n + ' loop' + (n === 1 ? '' : 's'), 330, 223, 365, 181, { size: 12, color: C.teal });
      } });
    var cT = b.control({ id: 'tension', label: 'Tension in the string', type: 'select', value: 4, options: [[2, '2 N'], [4, '4 N'], [6, '6 N'], [8, '8 N']], onChange: function (v) { T = v; } });
    function fundamental() { return Math.sqrt(T / .0008) / 2.4; }
    b.action('Record this resonance', function () {
      var f1 = fundamental(), n = Math.max(1, Math.round(S.value / f1)), expected = n * f1, sharp = Math.abs(S.value - expected) / expected < .12;
      b.record({ T: T, f: S.value * (1 + b.noise(.002)), n: n, sharp: sharp ? 'resonance' : 'off resonance', f2: S.value * S.value });
      b.note(sharp ? 'Resonance recorded with a large, clear amplitude.' : 'This is off resonance. Adjust the dial until the amplitude peaks before using the row.', sharp ? 'ok' : 'bad');
    }, { gold: true, id: 'record' });
    b.table({ columns: [{ id: 'T', head: 'Tension T / N', dp: 1 }, { id: 'f', head: 'Frequency f / Hz', dp: 1 }, { id: 'n', head: 'Loops n', dp: 0 }, { id: 'sharp', head: 'Observation', text: true }, { id: 'f2', head: 'f² / Hz²', dp: 0 }], empty: 'No resonances yet. Adjust the frequency until the loops are largest and record.' });
    b.graph({ title: 'Frequency against mode number', x: 'n', y: 'f', xLabel: 'mode number n', yLabel: 'frequency f / Hz', fit: 'origin', filter: function (r) { return r.sharp === 'resonance'; } });
    b.graph({ title: 'Fundamental frequency squared against tension', x: 'T', y: 'f2', xLabel: 'tension T / N', yLabel: 'f² / Hz²', fit: 'origin', filter: function (r) { return r.n === 1 && r.sharp === 'resonance'; } });
    analysis(b, { fitIndex: 0, gradient: function (rows, fit) { return fit && fit.m; }, final: function (rows, fit) { return fit ? 2 * 1.2 * fit.m : null; }, uncQ: 'Percentage uncertainty in the first frequency in your table, taking its uncertainty as ±0.5 Hz', uncertainty: function (rows) { return rows.length ? .5 / rows[0].f * 100 : null; }, gradUnit: 'Hz', finalQ: 'Wave speed from your graph', finalUnit: 'm s⁻¹', finalDp: 1,
      finalHow: 'For the fundamental wavelength, λ = 2L = 2.40 m. Use v = fλ, or use f against n where gradient = v/(2L).',
      result: function (rows, fit) { if (!fit) return 'Record at least two clear resonances to find the gradient.'; var v = 2.4 * fit.m, expected = Math.sqrt(T / .0008); return 'Gradient = <b>' + fit.m.toFixed(1) + ' Hz</b>, so v = 2L × gradient = <b>' + v.toFixed(1) + ' m s⁻¹</b>. From √(T/μ), the accepted value is ' + expected.toFixed(1) + ' m s⁻¹ (' + Math.abs((v - expected) / expected * 100).toFixed(1) + '% difference).'; },
      limitations: [{ t: 'It is difficult to judge the exact frequency of maximum amplitude.', ok: 1, why: 'The resonance peak has finite width.' }, { t: 'The string and pulley are not perfectly ideal.', ok: 1, why: 'Friction and string stiffness change the effective wave speed.' }, { t: 'The mass per unit length is uncertain.', ok: 1, why: 'It affects the calculated wave speed directly.' }],
      improvements: [{ t: 'Approach each resonance from above and below and take the middle frequency.', ok: 1, why: 'This reduces judgement error at the peak.' }, { t: 'Measure the mass and length of the string accurately.', ok: 1, why: 'It improves μ and the accepted comparison.' }, { t: 'Use several modes rather than only the fundamental.', ok: 1, why: 'A line through more points reduces random error.' }],
      questions: [{ q: 'At a fixed tension, why does f against n pass through the origin?', a: 'For fixed ends λn = 2L/n, so fn = nv/(2L). The gradient is v/(2L), and n = 0 has no physical standing-wave mode but the fitted line passes through the origin.', marks: 2 }, { q: 'What happens to the fundamental frequency when tension is doubled?', a: 'Frequency is proportional to the square root of tension, so it increases by a factor of √2, about 1.41.', marks: 2 }, { q: 'How does increasing mass per unit length affect wave speed?', a: 'For a given tension, v = √(T/μ), so a larger μ gives a smaller wave speed.', marks: 1 }] });

    b.onReset(function () { T = 4; cT.set(4); });

  }
});
})();
