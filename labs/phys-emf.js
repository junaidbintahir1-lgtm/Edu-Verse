/* EduVerse lab: e.m.f. and internal resistance of a cell (A Level).
   The student sets a variable resistor, closes the switch, records the terminal p.d. and the current, and opens
   the switch again. V = E − Ir, so the V–I line gives E (intercept) and r (−gradient).
   A cell left on load polarises and runs down, so readings drift if the switch stays closed. */
(function () {
"use strict";
var L = window.EVLab;
/* E in V and r in Ω: each cell is given its own values inside these ranges. Rmax is the full resistance of the variable resistor used with it. */
var CELLS = {
  fresh: { name: 'new 1.5 V cell', E: [1.53, 1.60], r: [0.45, 0.60], Rmax: 15, rl: '0 to 15 Ω' },
  used: { name: 'used 1.5 V cell', E: [1.36, 1.45], r: [1.8, 2.3], Rmax: 15, rl: '0 to 15 Ω' },
  lemon: { name: 'lemon cell', E: [0.88, 0.98], r: [1600, 2200], Rmax: 10000, rl: '0 to 10 kΩ', mA: true }
};
L.add({
  id: 'phys-emf',
  title: 'E.m.f. and internal resistance of a cell',
  papers: 'Paper 3: Advanced Practical Skills',
  aim: 'Measure the terminal p.d. of a cell for different currents, and use a graph of V against I to find the e.m.f. and the internal resistance of the cell.',
  theory: 'The e.m.f. E of a cell is shared between the external circuit and the internal resistance r of the cell: E = V + Ir. So <b>V = E − Ir</b>. A graph of terminal p.d. V against current I is a straight line with intercept E on the V-axis and gradient −r. The p.d. Ir across the internal resistance is called the lost volts.',
  apparatus: ['cell: a new 1.5 V cell, a used 1.5 V cell or a lemon cell (copper and zinc strips in a lemon)', 'switch', 'digital ammeter', 'variable resistor (rheostat)', 'digital voltmeter of very high resistance, connected across the terminals of the cell', 'connecting leads'],
  method: ['Choose the cell. It is connected in series with the switch, the ammeter and the variable resistor. The voltmeter is across the terminals of the cell.', 'With the switch open, record the voltmeter reading. The current is zero.', 'Set the variable resistor to its largest resistance. Close the switch, record V and I straight away, then open the switch.', 'Reduce the resistance, close the switch, record V and I, and open the switch again.', 'Take at least six pairs of readings, spread over as wide a range of current as you can.', 'Plot V against I and draw the best-fit straight line. The intercept on the V-axis is E and the gradient is −r.', 'Repeat with another cell and compare the internal resistances.'],
  safety: ['Open the switch between readings. A cell that supplies current for a long time runs down: its e.m.f. falls and its internal resistance rises.', 'Do not set the variable resistor to zero with a 1.5 V cell. This short-circuits the cell and it gets hot.', 'Take the two readings as soon as the switch is closed.', 'Use a voltmeter of very high resistance so that it takes a negligible current from the cell.', 'Spread the readings over a wide range of current. Points bunched together give an unreliable gradient.'],
  setup: function (b) {
    var C = b.col, A = b.art, par = {}, ck = 'fresh', pos = 100, closed = false, held = 0, lastT = 0, lastS = 0, warn = '', shown = { V: 0, I: 0 };
    function make(k) { par[k] = { E: b.rand(CELLS[k].E[0], CELLS[k].E[1]), r: b.rand(CELLS[k].r[0], CELLS[k].r[1]), pol: 0, dep: 0 }; }
    Object.keys(CELLS).forEach(make);
    /* pol is the temporary fall in e.m.f. while the cell is on load (it recovers); dep is the permanent run-down */
    function truth() {
      var c = CELLS[ck], p = par[ck], E = p.E * (1 - p.dep) - p.pol, r = p.r * (1 + 2 * p.dep), R = c.Rmax * pos / 100 + (c.mA ? 0 : 0.03);
      if (!closed) return { V: E, I: 0, f: 0 };
      var I = E / (r + R); return { V: E - I * r, I: I, f: I * p.r / p.E };
    }
    function sample() {
      var c = CELLS[ck], tr = truth(), I = closed ? tr.I * (1 + b.noise(0.003)) : 0;
      shown.V = Math.max(0, Math.round((tr.V + b.noise(0.0015)) * 1000) / 1000);
      shown.I = c.mA ? Math.round(I * 1e6) / 1e6 : Math.round(I * 1000) / 1000;
      lastS = performance.now() / 1000;
    }
    function setWarn(w) {
      if (w === warn) return; warn = w;
      if (w === 'short') b.note('The variable resistor is at zero, so the cell is almost short-circuited. A large current flows, the cell gets hot and runs down quickly. Open the switch and put some resistance in the circuit.', 'bad');
      else if (w === 'long') b.note('The switch has been closed for a while. The cell is running down, so the voltmeter reading is drifting lower. Open the switch between readings.', 'bad');
    }
    function step(t) {
      var dt = lastT ? Math.min(0.25, Math.max(0, t - lastT)) : 0, p = par[ck]; lastT = t;
      if (closed) {
        var f = truth().f;
        p.pol += (0.15 * p.E * f - p.pol) / 25 * dt; p.dep = Math.min(0.3, p.dep + 0.0004 * f * dt); held += dt;
        if (pos === 0 && !CELLS[ck].mA) setWarn('short'); else if (held > 8) setWarn('long');
      } else {
        p.pol *= Math.exp(-dt / 12);
        if (p.pol < 0.0004) { p.pol = 0; lastT = 0; b.animate(false); }
      }
      if (t - lastS > 0.5) sample();
    }
    sample();

    b.stageSize(640, 360);
    b.control({ id: 'cell', label: 'Cell', type: 'select', options: [['fresh', 'New 1.5 V cell'], ['used', 'Used 1.5 V cell'], ['lemon', 'Lemon cell (copper and zinc in a lemon)']], value: 'fresh', onChange: function (v) {
      par[ck].pol = 0; ck = CELLS[v] ? v : 'fresh'; openSw(); sample();
      b.note(CELLS[ck].mA ? 'A lemon cell gives a very small current, so the ammeter is now on its mA range and the variable resistor is a 10 kΩ one. The table converts the current to amperes: 0.250 mA = 0.000250 A.' : '', 'gold');
    } });
    b.control({ id: 'res', label: 'Variable resistor: resistance in the circuit', type: 'range', min: 0, max: 100, step: 1, value: 100, unit: '% of maximum', onChange: function (v) { pos = v; sample(); } });

    b.draw(function (g, t) {
      step(t);
      var c = CELLS[ck], w = closed ? C.teal : C.ink, x0 = 120, x1 = 560, yT = 124, yB = 268;
      /* voltmeter across the terminals of the cell */
      A.line(g, [[210, yT], [210, 62], [317, 62]], C.ink); A.gauge(g, 330, 62, 'V'); A.line(g, [[343, 62], [450, 62], [450, yT]], C.ink);
      A.meter(g, 462, 22, { label: 'VOLTMETER', value: shown.V.toFixed(3), unit: 'V' });
      /* the cell: an e.m.f. E in series with its internal resistance r */
      g.save(); g.setLineDash([5, 4]); A.rect(g, 240, 96, 180, 58, null, C.dim, 6); g.restore();
      A.line(g, [[x0, yT], [277, yT]], w); A.cell(g, 280, yT, 1); A.line(g, [[283, yT], [340, yT]], w); A.resistor(g, 362, yT, 44); A.line(g, [[384, yT], [x1, yT]], w);
      A.circle(g, 210, yT, 2.5, w); A.circle(g, 450, yT, 2.5, w);
      A.label(g, '+', 266, 108, { align: 'center', color: C.ink, size: 11 }); A.label(g, '−', 294, 108, { align: 'center', color: C.ink, size: 11 });
      A.label(g, 'E', 280, 145, { align: 'center', color: C.gold, bold: true }); A.label(g, 'r', 362, 143, { align: 'center', color: C.gold, bold: true });
      A.label(g, c.name + ': e.m.f. E, internal resistance r', 330, 168, { align: 'center', size: 11 });
      /* external circuit: switch, ammeter and variable resistor in series */
      A.line(g, [[x0, yT], [x0, yB], [208, yB]], w); A.swtch(g, 220, yB, closed); A.line(g, [[232, yB], [317, yB]], w); A.gauge(g, 330, yB, 'A');
      A.line(g, [[343, yB], [432, yB]], w); A.rheostat(g, 460, yB, 56); A.line(g, [[488, yB], [x1, yB], [x1, yT]], w);
      A.label(g, 'switch (' + (closed ? 'closed' : 'open') + ')', 220, 246, { align: 'center', size: 11 });
      A.meter(g, 282, 292, { label: 'AMMETER', value: c.mA ? (shown.I * 1000).toFixed(3) : shown.I.toFixed(3), unit: c.mA ? 'mA' : 'A' });
      A.label(g, 'variable resistor, ' + c.rl, 472, 298, { align: 'center', size: 11 });
      A.rect(g, 422, 314, 100, 6, C.dark, C.rim, 3); A.rect(g, 422, 314, pos, 6, C.metal, null, 3); A.circle(g, 422 + pos, 317, 5, C.gold);
      A.label(g, '0', 414, 317, { align: 'right', size: 10 }); A.label(g, 'max', 530, 317, { size: 10 });
      A.label(g, pos + '% of its resistance in the circuit', 472, 336, { align: 'center', size: 11 });
      if (closed) { A.arrow(g, x0 + 12, 180, x0 + 12, 212, C.teal); A.label(g, 'I', x0 + 21, 196, { color: C.teal, bold: true }); }
      /* a picture of the cell in use */
      if (c.mA) {
        g.save(); g.fillStyle = '#e3cf4a'; g.beginPath(); g.ellipse(56, 196, 32, 23, 0, 0, 6.2832); g.fill(); g.restore();
        A.rect(g, 42, 158, 6, 42, '#c8834f'); A.rect(g, 64, 158, 6, 42, C.metal);
        A.label(g, 'Cu', 45, 149, { align: 'center', size: 10 }); A.label(g, 'Zn', 67, 149, { align: 'center', size: 10 });
      } else {
        A.rect(g, 50, 152, 12, 7, C.metal, null, 2); A.rect(g, 38, 158, 36, 62, ck === 'used' ? '#7b6a3a' : C.gold, 'rgba(255,255,255,.3)', 4);
        A.label(g, '1.5 V', 56, 189, { align: 'center', color: '#0b0e12', bold: true, size: 11 });
      }
      A.label(g, c.name, 56, 236, { align: 'center', size: 11 });
    });

    var swBtn = b.action('Close the switch', function () {
      if (closed) { openSw(); sample(); return; }
      closed = true; held = 0; swBtn.textContent = 'Open the switch'; sample(); b.note(''); warn = ''; b.animate(true);
    }, { gold: true, id: 'switch' });
    function openSw() { closed = false; held = 0; swBtn.textContent = 'Close the switch'; warn = ''; b.note(''); if (par[ck].pol > 0) b.animate(true); }
    b.action('Record V and I', function () {
      var c = CELLS[ck], p = par[ck];
      b.record({ cell: c.name, k: ck, V: shown.V, I: c.mA ? shown.I.toFixed(6) : shown.I.toFixed(3), e0: p.E, r0: p.r });
      if (!closed) b.note('Open-circuit reading recorded. No current flows, so there are no lost volts and the voltmeter reads the e.m.f. Now close the switch to take readings on load.', 'ok');
      else if (!warn) b.note('Reading recorded. Open the switch, change the variable resistor, then close the switch for the next reading.', 'ok');
    }, { id: 'record' });

    b.table({ columns: [
      { id: 'cell', head: 'Cell', text: true },
      { id: 'V', head: 'Terminal p.d. V / V', dp: 3 },
      { id: 'I', head: 'Current I / A', text: true }
    ], max: 120, empty: 'No readings yet. Record the voltmeter reading with the switch open, then close the switch and record V and I.' });
    /* readings restored from an earlier visit keep the cell they were taken with */
    b.rows().forEach(function (r) { if (par[r.k] && r.e0 > 0 && r.r0 > 0) { par[r.k].E = r.e0; par[r.k].r = r.r0; } });
    sample();

    b.graph({ title: 'Graph of terminal p.d. against current', x: function (r) { return parseFloat(r.I); }, y: 'V', xLabel: 'current I / A', yLabel: 'terminal p.d. V / V', fit: 'linear', series: 'cell', filter: function (r) { return r.k !== 'lemon'; } });
    b.graph({ title: 'Lemon cell: terminal p.d. against current', x: function (r) { return parseFloat(r.I) * 1000; }, y: 'V', xLabel: 'current I / mA', yLabel: 'terminal p.d. V / V', fit: 'linear', filter: function (r) { return r.k === 'lemon'; } });

    function neg(v) { return b.sig(v, 3).replace('-', '−'); }
    function power(P) { return P < 0.01 ? b.sig(P * 1000, 2) + ' mW' : b.sig(P, 2) + ' W'; }
    b.conclusion(function (rows) {
      var out = [];
      Object.keys(CELLS).forEach(function (k) {
        var c = CELLS[k], p = par[k], kinds = {}, pts = [], name = c.name.charAt(0).toUpperCase() + c.name.slice(1);
        rows.forEach(function (r) { var x = parseFloat(r.I), y = parseFloat(r.V); if (r.k === k && isFinite(x) && isFinite(y)) { pts.push({ x: x, y: y }); kinds[x.toFixed(6)] = 1; } });
        if (!pts.length) return;
        if (Object.keys(kinds).length < 3) { out.push('<strong>' + name + '.</strong> <span class="muted">Record readings at three or more different currents to get a best-fit line.</span>'); return; }
        var f = b.linfit(pts);
        if (!f || !(f.m < 0) || !(f.c > 0)) { out.push('<strong>' + name + '.</strong> <span class="muted">Your points do not give a line that slopes downwards. Take more readings over a wider range of current.</span>'); return; }
        var E = f.c, r = -f.m, xs = pts.map(function (q) { return q.x; }), lo = Math.min.apply(null, xs), hi = Math.max.apply(null, xs);
        var h = '<strong>' + name + '.</strong> The best-fit line meets the V-axis at ' + f.c.toFixed(3) + ' V, so E = <b>' + E.toFixed(2) + ' V</b>. ' +
          (c.mA ? 'Gradient = ' + neg(f.m / 1000) + ' V mA⁻¹ = ' + neg(f.m) + ' V A⁻¹, so r = −gradient = <b>' + b.sig(r, 2) + ' Ω</b> (' + b.sig(r / 1000, 2) + ' kΩ).' : 'Gradient = ' + neg(f.m) + ' V A⁻¹, so r = −gradient = <b>' + b.sig(r, 2) + ' Ω</b>.') +
          ' From your values, the largest power this cell can deliver to a load is E² ÷ 4r = ' + power(E * E / (4 * r)) + ', when the load resistance equals r.';
        if (hi > 0 && (hi - lo) / hi < 0.5) h += ' Your currents cover a small range. Spread the readings more widely for a more reliable gradient.';
        h += ' <span class="muted">For comparison, this cell was set up with E = ' + p.E.toFixed(2) + ' V and r = ' + b.sig(p.r, 2) + ' Ω.' + (p.dep > 0.02 ? ' It has run down since then, so its e.m.f. is now lower and its internal resistance higher.' : '') + '</span>';
        out.push(h);
      });
      if (!out.length) return '<span class="muted">Record V and I for at least three different settings of the variable resistor. The e.m.f. and the internal resistance from your own line appear here.</span>';
      return out.join('<br>');
    });

    b.questions([
      { q: 'Explain what is meant by lost volts, and why the voltmeter reading falls as the current increases.', a: 'The cell has internal resistance r. When there is a current I, energy is transferred to thermal energy inside the cell, and the p.d. across the internal resistance is Ir: the lost volts. The terminal p.d. is V = E − Ir. E and r are constant, so as I increases the lost volts increase and V decreases.', marks: 3 },
      { q: 'Why is the switch opened between readings?', a: 'A cell that supplies current for a long time runs down and warms up: its e.m.f. falls and its internal resistance increases. E and r would then change during the experiment and the points would not lie on one straight line.', marks: 2 },
      { q: 'A cell of e.m.f. 1.5 V and internal resistance 0.50 Ω is connected to a variable resistor R. State the value of R for which the power in R is a maximum, and calculate this power.', a: 'Maximum power is transferred when R = r = 0.50 Ω. Then I = E ÷ (R + r) = 1.5 ÷ 1.0 = 1.5 A, and P = I²R = 1.5² × 0.50 = 1.1 W. (This equals E² ÷ 4r. Half of the power is then dissipated inside the cell.)', marks: 3 },
      { q: 'The best-fit line has gradient −0.52 V A⁻¹ and the worst acceptable line has gradient −0.56 V A⁻¹. Describe how the worst acceptable line is drawn, and give r with its absolute and percentage uncertainty.', a: 'The worst acceptable line is the steepest or the shallowest straight line that still passes through all the error bars. r = 0.52 Ω. Absolute uncertainty = 0.56 − 0.52 = 0.04 Ω, so r = 0.52 ± 0.04 Ω. Percentage uncertainty = 0.04 ÷ 0.52 × 100 = 8%. The uncertainty in E is found in the same way from the two intercepts.', marks: 4 }
    ]);
    b.onReset(function () { Object.keys(CELLS).forEach(make); closed = false; held = 0; warn = ''; swBtn.textContent = 'Close the switch'; b.animate(false); lastT = 0; b.note(''); sample(); });
  }
});
})();
