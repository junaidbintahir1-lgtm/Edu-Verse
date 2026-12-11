/* EduVerse A Level Physics lab: phys-momentum */
(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'phys-momentum',
  title: 'Momentum in collisions',
  papers: { a: 'Paper 3: Advanced Practical Skills' },
  aim: 'Measure glider speeds before and after a collision on an air track and test conservation of momentum and kinetic energy.',
  theory: { a: 'For a two-body collision, total momentum before equals total momentum after. Kinetic energy is conserved only for an elastic collision.' },
  apparatus: ['air track and two gliders with cards', 'adjustable glider masses from 0.20 to 0.60 kg', 'two light gates and timers', 'magnets for elastic collisions and Velcro for sticky collisions'],
  method: ['Choose masses and collision type. Set a launch speed and record the first glider speed before impact.', 'Record glider speeds after impact.', 'Compare total momentum before and after, and calculate kinetic energy lost.'],
  safety: ['Secure the air track and use a soft stop at the end.', 'Do not push the glider beyond the safe launcher setting.', 'Check that each card passes cleanly through its light gate.'],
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


    var m1 = .3, m2 = .3, sticky = false, S = makeScene(b, { control: { id: 'launch', label: 'Initial glider speed', type: 'range', min: .2, max: 1.5, step: .05, value: .8, unit: 'm s⁻¹', dp: 2 },
      drag: { x: 55, y: 235, w: 175, h: 85 }, note: 'The launcher and speed control are synchronised.',
      draw: function (g, t, S, H) {
        H.box(g, 80, 312, 465, 42, 10); H.cyl(g, 105, 301, 400, 9, 'track');
        var x1 = 170 + 90 * S.display / 1.5, x2 = 390;
        H.box(g, x1, 259, 68, 43, 8); H.box(g, x2, 259, 68, 43, 8);
        H.cyl(g, x1 + 28, 225, 7, 34, 'card'); H.cyl(g, x2 + 28, 225, 7, 34, 'card');
        H.box(g, 280, 228, 12, 64, 5); H.box(g, 448, 228, 12, 64, 5);
        A.leader(g, 'Glider 1', x1 + 5, 211, x1 + 28, 259, { size: 12, color: C.gold }); A.leader(g, 'Glider 2', x2 + 5, 211, x2 + 28, 259, { size: 12, color: C.ink });
        A.leader(g, 'Light gates', 280, 191, 288, 237, { size: 12, color: C.teal }); A.leader(g, 'Air track', 235, 394, 295, 328, { size: 12, color: C.ink });
      } });
    var cM1 = b.control({ id: 'mass1', label: 'Mass of glider 1', type: 'select', value: .3, options: [[.2, '0.20 kg'], [.3, '0.30 kg'], [.4, '0.40 kg'], [.6, '0.60 kg']], onChange: function (v) { m1 = v; } });
    var cM2 = b.control({ id: 'mass2', label: 'Mass of glider 2', type: 'select', value: .3, options: [[.2, '0.20 kg'], [.3, '0.30 kg'], [.4, '0.40 kg'], [.6, '0.60 kg']], onChange: function (v) { m2 = v; } });
    var cType = b.control({ id: 'collision', label: 'Collision type', type: 'select', value: 'elastic', options: [['elastic', 'Elastic: magnets'], ['sticky', 'Sticky: Velcro']], onChange: function (v) { sticky = v === 'sticky'; } });
    b.action('Record collision speeds', function () {
      var u = S.value * (1 + b.noise(.004)), v1, v2;
      if (sticky) { v1 = v2 = m1 * u / (m1 + m2); } else { v1 = (m1 - m2) / (m1 + m2) * u; v2 = 2 * m1 / (m1 + m2) * u; }
      v1 *= 1 + b.noise(.006); v2 *= 1 + b.noise(.006);
      var pb = m1 * u, pa = m1 * v1 + m2 * v2, kb = .5 * m1 * u * u, ka = .5 * m1 * v1 * v1 + .5 * m2 * v2 * v2;
      b.record({ type: sticky ? 'sticky' : 'elastic', u: u, v1: v1, v2: v2, m1: m1, m2: m2, pb: pb, pa: pa, kb: kb, ka: ka });
      b.note('Speeds recorded. Compare total momentum and kinetic energy before and after.', 'ok');
    }, { gold: true, id: 'record' });
    b.table({ columns: [{ id: 'type', head: 'Collision', text: true }, { id: 'u', head: 'Initial u / m s⁻¹', dp: 2 }, { id: 'v1', head: 'Final v1 / m s⁻¹', dp: 2 }, { id: 'v2', head: 'Final v2 / m s⁻¹', dp: 2 }, { id: 'pb', head: 'Momentum before / kg m s⁻¹', dp: 3 }, { id: 'pa', head: 'Momentum after / kg m s⁻¹', dp: 3 }, { id: 'kb', head: 'KE before / J', dp: 3 }, { id: 'ka', head: 'KE after / J', dp: 3 }, { id: 'lost', head: 'KE lost / J', dp: 3, calc: function (r) { return r.kb - r.ka; } }], empty: 'No collisions yet. Set masses and launch speed, then record before and after.' });
    b.graph({ title: 'Momentum after against momentum before', x: 'pb', y: 'pa', xLabel: 'momentum before / kg m s⁻¹', yLabel: 'momentum after / kg m s⁻¹', fit: 'origin' });
    analysis(b, { gradient: function (rows, fit) { return fit && fit.m; }, final: function (rows) { if (!rows.length) return null; var r = rows[rows.length - 1]; return r.pb ? r.pa / r.pb : null; }, uncQ: 'Percentage uncertainty in the first momentum before the collision in your table, taking its uncertainty as ±0.005 kg m s⁻¹', uncertainty: function (rows) { return rows.length && rows[0].pb ? .005 / rows[0].pb * 100 : null; }, gradUnit: '', finalQ: 'Momentum ratio after ÷ before', finalUnit: '', finalDp: 3,
      finalHow: 'Total momentum is conserved, so the ratio should be close to 1.000. Then compare KE before with KE after.',
      result: function (rows) { if (!rows.length) return 'Record a collision to compare momentum and energy.'; var r = rows[rows.length - 1], ratio = r.pa / r.pb, lost = r.kb - r.ka; return 'Momentum after ÷ before = <b>' + ratio.toFixed(3) + '</b>, so momentum is conserved within experimental uncertainty. Kinetic energy lost = <b>' + lost.toFixed(3) + ' J</b>. For an elastic collision the expected loss is approximately zero; a sticky collision loses kinetic energy.'; },
      limitations: [{ t: 'The air track may not be perfectly level.', ok: 1, why: 'A component of weight changes glider speeds.' }, { t: 'Light-gate timing measures average speed over a finite card width.', ok: 1, why: 'The instantaneous collision speed is approximate.' }, { t: 'Contact forces and friction are not zero.', ok: 1, why: 'Momentum and kinetic energy can be lost to the surroundings.' }],
      improvements: [{ t: 'Level the air track before recording speeds.', ok: 1, why: 'It removes acceleration caused by the slope.' }, { t: 'Use narrow cards and precise light-gate timers.', ok: 1, why: 'It improves speed measurements.' }, { t: 'Repeat each collision and average the momenta.', ok: 1, why: 'It reduces random measurement error.' }],
      questions: [{ q: 'Why is momentum conserved even when kinetic energy is lost?', a: 'Total momentum is conserved when the external resultant force is negligible. Energy can be transferred to thermal energy, sound and deformation without changing total momentum.', marks: 2 }, { q: 'For a sticky collision, what is the final speed in terms of m1, m2 and u?', a: 'The gliders move together, so v = m1u ÷ (m1 + m2), using conservation of momentum.', marks: 2 }, { q: 'Why does an elastic collision conserve kinetic energy but a sticky one not?', a: 'An elastic collision stores no lasting energy in deformation or thermal energy. A sticky collision dissipates some of the initial kinetic energy.', marks: 2 }] });

    b.onReset(function () { m1 = .3; m2 = .3; sticky = false; cM1.set(.3); cM2.set(.3); cType.set('elastic'); });

  }
});
})();
