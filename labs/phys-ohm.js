/* EduVerse lab: resistance of a wire. V–I readings at a chosen length, then resistance against length.
   A Level adds the resistivity from the gradient of R against L. */
(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'phys-ohm',
  title: 'Resistance of a wire',
  papers: { o: 'Practical and Alternative to Practical papers', a: 'Paper 3: Advanced Practical Skills' },
  aim: { o: 'Find the resistance of a length of wire from readings of p.d. and current, and investigate how the resistance depends on the length.', a: 'Investigate how the resistance of a constantan wire depends on its length, and use the gradient of R against L to find the resistivity of constantan.' },
  theory: { o: 'Resistance R = V ÷ I. For a wire at constant temperature, V is proportional to I, and the resistance is proportional to the length.', a: 'R = ρL/A, so a graph of R against L is a straight line through the origin with gradient ρ/A. The area A = πd²/4 comes from the diameter, measured with a micrometer.' },
  apparatus: ['constantan wire taped to a metre rule', 'd.c. power supply', 'ammeter and voltmeter', 'two crocodile clips and connecting leads', 'switch', 'micrometer screw gauge (A Level)'],
  method: ['Connect the ammeter in series with the wire and the voltmeter in parallel with it.', 'Set the length of wire between the crocodile clips.', 'Close the switch, read the ammeter and voltmeter, then open the switch again.', 'For one length, take readings at five or more supply settings and plot V against I.', 'Then keep the supply the same and take readings for at least six lengths. Plot R against L.'],
  safety: ['Open the switch between readings so the wire does not heat up: a hot wire has a higher resistance.', 'Keep the current small (below about 1 A) for the same reason.', 'Make sure the crocodile clips grip the wire firmly: a loose contact adds resistance.', 'Do not touch the wire while the current is on. It can get hot.'],
  setup: function (b) {
    var C = b.col, A = b.art, RHO = 4.9e-7, D = 0.00038, AREA = Math.PI * D * D / 4, RINT = 0.6;
    var len = 0.5, emf = 2, closed = false, heat = 0, shown = { V: 0, I: 0 };
    function truth() { var Rw = RHO * len / AREA * (1 + 0.00002 * heat), I = emf / (Rw + RINT); return { I: I, V: I * Rw, R: Rw }; }
    function measure() { var t = truth(); shown = { V: Math.max(0, t.V * (1 + b.noise(0.006))), I: Math.max(0, t.I * (1 + b.noise(0.006))) }; }
    b.stageSize(640, 360);
    b.control({ id: 'len', label: 'Length of wire between the clips', type: 'range', min: 0.1, max: 1, step: 0.05, value: 0.5, unit: 'm', onChange: function (v) { len = v; if (closed) measure(); } });
    b.control({ id: 'emf', label: 'Power supply setting', type: 'range', min: 1, max: 6, step: 0.5, value: 2, unit: 'V', dp: 1, onChange: function (v) { emf = v; if (closed) measure(); } });
    b.draw(function (g) {
      var x0 = 90, x1 = 550, yTop = 70, yWire = 250, clip = x0 + (x1 - x0) * len;
      A.ruler(g, x0, yWire + 8, x1 - x0, { max: 100, major: 10, minor: 1 });
      A.label(g, 'metre rule / cm', (x0 + x1) / 2, yWire + 44, { align: 'center', size: 11 });
      A.line(g, [[x0, yWire], [x1, yWire]], C.metal, 2.4);
      A.label(g, 'constantan wire', x1 + 6, yWire, { size: 11 });
      A.circle(g, x0, yWire, 5, C.gold); A.circle(g, clip, yWire, 5, C.gold);
      A.label(g, 'crocodile clips', clip, yWire - 16, { align: 'center', color: C.gold, size: 11 });
      var w = closed ? C.teal : C.ink;
      A.line(g, [[x0, yWire], [x0, yTop], [170, yTop]], w); A.cell(g, 190, yTop, 2); A.line(g, [[210, yTop], [268, yTop]], w);
      A.swtch(g, 280, yTop, closed); A.line(g, [[292, yTop], [377, yTop]], w); A.gauge(g, 390, yTop, 'A'); A.line(g, [[403, yTop], [clip > 420 ? clip : 420, yTop], [clip > 420 ? clip : 420, yTop + 40], [clip, yTop + 40], [clip, yWire]], w);
      A.line(g, [[x0, yWire - 60], [x0 + 20, yWire - 60]], w); A.line(g, [[x0, yWire], [x0, yWire - 60]], w);
      var vx = (x0 + clip) / 2; A.line(g, [[x0 + 20, yWire - 60], [vx - 13, yWire - 60]], w); A.gauge(g, vx, yWire - 60, 'V'); A.line(g, [[vx + 13, yWire - 60], [clip, yWire - 60], [clip, yWire - 40]], w);
      A.label(g, 'power supply', 190, yTop - 24, { align: 'center', size: 11 }); A.label(g, 'switch ' + (closed ? '(closed)' : '(open)'), 280, yTop - 20, { align: 'center', size: 11 });
      A.meter(g, 440, 14, { label: 'AMMETER', value: closed ? shown.I.toFixed(2) : '0.00', unit: 'A' });
      A.meter(g, 540, 14, { label: 'VOLTMETER', value: closed ? shown.V.toFixed(2) : '0.00', unit: 'V', w: 90 });
      if (heat > 25) A.label(g, 'The wire is getting warm', 320, 330, { align: 'center', color: C.bad });
    });
    var swBtn = b.action('Close the switch', function (bt) { closed = !closed; bt.textContent = closed ? 'Open the switch' : 'Close the switch'; if (closed) { measure(); tick(); } rec.disabled = !closed; }, { gold: true, id: 'switch' });
    var rec = b.action('Record the readings', function () { b.record({ L: len, V: shown.V, I: shown.I }); }, { id: 'record' });
    rec.disabled = true;
    var timer = 0;
    function tick() { clearTimeout(timer); if (!closed) { heat = Math.max(0, heat - 2); if (heat > 0) timer = setTimeout(tick, 1000); b.redraw(); return; } heat = Math.min(60, heat + truth().I * 1.5); if (heat > 25) b.note('The switch has been closed for a while and the wire is warming up. Its resistance is rising. Open the switch between readings.', 'bad'); else b.note(''); b.redraw(); timer = setTimeout(tick, 1000); }
    b.onReset(function () { closed = false; heat = 0; clearTimeout(timer); swBtn.textContent = 'Close the switch'; rec.disabled = true; b.note(''); });
    b.table({ columns: [
      { id: 'L', head: 'Length L / m', dp: 2 }, { id: 'V', head: 'p.d. V / V', dp: 2 }, { id: 'I', head: 'Current I / A', dp: 2 },
      { id: 'R', head: 'Resistance R / Ω', dp: 2, calc: function (r) { return r.V / r.I; } }
    ], empty: 'No readings yet. Close the switch, then record the ammeter and voltmeter readings.' });
    b.graph({ title: 'Graph of V against I (one line for each length)', x: 'I', y: 'V', xLabel: 'current I / A', yLabel: 'p.d. V / V', fit: 'origin', series: 'L', seriesLabel: 'L = ' });
    b.graph({ title: 'Graph of resistance against length', x: 'L', y: 'R', xLabel: 'length L / m', yLabel: 'resistance R / Ω', fit: 'origin' });
    b.conclusion(function (rows, fits) {
      var f = fits[1];
      if (!f) return '<span class="muted">Record readings at two or more different lengths to see how resistance depends on length.</span>';
      var h = 'Gradient of R against L = <b>' + f.m.toFixed(2) + ' Ω m⁻¹</b>. The line passes through the origin, so the resistance is proportional to the length.';
      if (b.level === 'a') { var rho = f.m * AREA; h += ' With diameter d = 0.38 mm, A = πd²/4 = ' + (AREA * 1e6).toFixed(3) + ' mm², so ρ = gradient × A = <b>' + (rho * 1e7).toFixed(2) + ' × 10⁻⁷ Ω m</b> (accepted value for constantan: about 4.9 × 10⁻⁷ Ω m).'; }
      return h;
    });
    b.questions(b.level === 'a' ? [
      { q: 'Why is the diameter measured at several places along the wire and in two directions at right angles?', a: 'The wire may not be uniform or perfectly round. Averaging several readings gives a better value of d, which matters because the area depends on d², so the percentage uncertainty in d is doubled.', marks: 2 },
      { q: 'Which measurement contributes most to the percentage uncertainty in ρ?', a: 'The diameter. It is very small, so the micrometer precision of 0.01 mm is a large percentage of it, and that percentage is doubled when d is squared.', marks: 2 },
      { q: 'Why should the current be kept small?', a: 'A large current heats the wire. Resistivity changes with temperature, so the resistance would change during the experiment.', marks: 1 }
    ] : [
      { q: 'Why is the switch opened between readings?', a: 'To stop the wire heating up. The resistance of a metal wire increases when its temperature rises, so the readings would no longer be for a wire at constant temperature.', marks: 2 },
      { q: 'How is the voltmeter connected, and why?', a: 'In parallel with the wire, because it measures the potential difference across the wire. The ammeter is in series, because it measures the current through the wire.', marks: 2 },
      { q: 'What does a straight line through the origin on the R against L graph show?', a: 'The resistance is directly proportional to the length: doubling the length doubles the resistance.', marks: 1 }
    ]);
  }
});
})();
