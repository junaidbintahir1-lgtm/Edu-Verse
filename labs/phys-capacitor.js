/* EduVerse lab: discharging a capacitor through a resistor. The student charges the capacitor, moves the
   two-way switch and records the p.d. against the lab clock. ln V against t gives the time constant RC.
   Each component has a hidden tolerance (fixed until "Start again"), so the measured RC differs a little from nominal. */
(function () {
"use strict";
var L = window.EVLab, EV = window.EV;
L.add({
  id: 'phys-capacitor',
  title: 'Discharging a capacitor',
  papers: 'A2 practical skills: Paper 5 (Cambridge) · Unit 6 (Edexcel)',
  aim: 'Record how the p.d. across a capacitor falls as it discharges through a resistor, and use a graph of ln V against t to find the time constant RC and the capacitance.',
  theory: 'When a capacitor C discharges through a resistor R, the p.d. across it falls exponentially: V = V₀e<sup>−t/RC</sup>. Taking logs gives ln V = ln V₀ − t/RC, so a graph of ln V against t is a straight line with gradient −1/RC. The time constant τ = RC is the time for V to fall to 1/e (about 37%) of its starting value.',
  apparatus: ['9 V d.c. supply', 'electrolytic capacitors: 470 µF, 1000 µF and 2200 µF (tolerance ±10%)', 'resistors: 10 kΩ, 22 kΩ and 47 kΩ (tolerance ±1%)', 'two-way switch', 'digital voltmeter of very high resistance (10 MΩ)', 'stop clock', 'connecting leads'],
  method: ['Choose the capacitor and the resistor. Work out the nominal time constant RC so that you know roughly how long the discharge will take.', 'Move the two-way switch to A. The capacitor charges to the supply p.d. almost at once. Record this reading at t = 0.', 'Move the switch to B. The capacitor now discharges through the resistor and the lab clock starts.', 'Record the p.d. at regular times until it has fallen to about one tenth of its starting value. Take at least eight readings. You can pause the lab to give yourself time.', 'Plot V against t and ln V against t. The gradient of the ln V graph is −1/RC.', 'Recharge and repeat, then change the resistor or the capacitor and compare the time constants.'],
  safety: ['Connect an electrolytic capacitor the right way round, with its + lead to the positive side of the supply. Its voltage rating must be greater than the supply p.d. A reversed or overloaded capacitor can burst.', 'Use a voltmeter with a very high resistance, so that almost no charge leaks through the voltmeter.', 'Choose R and C so that RC is about 20 s or more. The p.d. then changes slowly enough to read.', 'Read the voltmeter and the clock at the same instant.', 'Stop taking readings when the p.d. is very small: the 0.01 V resolution is then a large percentage of the reading.'],
  setup: function (b) {
    var C = b.col, A = b.art, V0 = 9, RV = 1e7, CAPS = [470, 1000, 2200], RES = [10, 22, 47];
    var seed = newSeed(), Cn = 1000, Rk = 22, pos = 'B', started = false, charging = false, v = 0, vStart = 0, tau = 22, shownV = 0, tickN = -1, lastRec = -1, phase = 0, rate = 0, lastT = 0, gen = 0;
    function newSeed() { return 1 + Math.floor(b.rand(0, 99998)); }
    function h(i) { var x = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453; return x - Math.floor(x); }
    /* the true values: capacitor within ±8% of its label, resistor within ±1%, supply within ±1.5%, voltmeter in parallel with R */
    function trueTau() { var Ct = Cn * 1e-6 * (1 + (h(CAPS.indexOf(Cn) + 1) - 0.5) * 0.16), Rt = Rk * 1e3 * (1 + (h(RES.indexOf(Rk) + 11) - 0.5) * 0.02); return Ct * Rt * RV / (Rt + RV); }
    function supply() { return V0 * (1 + (h(30) - 0.5) * 0.03); }
    function sample(x) { return Math.max(0, Math.round((x * (1 + b.noise(0.001)) + b.noise(0.003)) * 100) / 100); }
    function show(x) { shownV = x; rV.set(x.toFixed(2) + ' V'); }
    function setName() { return Cn + ' µF, ' + Rk + ' kΩ'; }
    function minus(s) { return String(s).replace('-', '−'); }
    /* a value to n significant figures, keeping trailing zeros (22.0, 950) */
    function sf(x, n) { if (!isFinite(x) || x === 0) return String(x); var d = n - 1 - Math.floor(Math.log(Math.abs(x)) / Math.LN10 + 1e-9); return d > 0 ? x.toFixed(d) : String(Math.round(x / Math.pow(10, -d)) * Math.pow(10, -d)); }
    b.stageSize(640, 340);
    var cC = b.control({ id: 'cap', label: 'Capacitor C', type: 'select', options: CAPS.map(function (x) { return [x, x + ' µF']; }), value: 1000, onChange: function (x) { Cn = x; advise(); } });
    var cR = b.control({ id: 'res', label: 'Resistor R', type: 'select', options: RES.map(function (x) { return [x, x + ' kΩ']; }), value: 22, onChange: function (x) { Rk = x; advise(); } });
    function advise() { var rc = Cn * Rk / 1000; if (rc < 12) b.note('With these components the time constant is only about ' + sf(rc, 2) + ' s. The p.d. will fall too quickly for you to take enough readings. Choose a larger R or C.', 'gold'); else b.note('Nominal time constant RC = ' + Cn + ' × 10⁻⁶ F × ' + Rk + ' × 10³ Ω = ' + sf(rc, 3) + ' s.'); }
    var T = b.timer({ label: 'Lab clock', speed: 8, max: 900, onTick: function (t) {
      v = vStart * Math.exp(-t / tau); var n = Math.round(t);
      if (n !== tickN) { tickN = n; show(sample(vStart * Math.exp(-n / tau))); }
    }, onEnd: function () { b.note('The clock has stopped at 900 s. Move the switch to A to recharge the capacitor.'); sync(); } });
    var rV = b.readout('Voltmeter'); rV.set('0.00 V');

    function along(g, path, ph, col) {
      var segs = [], len = 0, i, d;
      for (i = 1; i < path.length; i++) { d = Math.sqrt(Math.pow(path[i][0] - path[i - 1][0], 2) + Math.pow(path[i][1] - path[i - 1][1], 2)); segs.push(d); len += d; }
      for (var s = ((ph % 24) + 24) % 24; s < len; s += 24) { var r = s; for (i = 0; i < segs.length - 1 && r > segs[i]; i++) r -= segs[i]; var k = r / segs[i]; A.circle(g, path[i][0] + (path[i + 1][0] - path[i][0]) * k, path[i][1] + (path[i + 1][1] - path[i][1]) * k, 2.6, C.blue); }
    }
    b.draw(function (g, t) {
      var yT = 86, yB = 292, xL = 70, xR = 570, xc = 300, dt = lastT ? Math.min(0.1, Math.max(0, t - lastT)) : 0, dis = pos === 'B' && started, n, i;
      lastT = t;
      if (charging) phase += dt * 260 * rate; else if (dis && T.running()) phase += dt * 150 * (v / V0) * (10 / Rk);
      /* wires */
      A.line(g, [[140, yT], [xL, yT], [xL, yB], [xR, yB], [xR, yT], [480, yT]]); A.line(g, [[160, yT], [262, yT]]); A.line(g, [[338, yT], [420, yT]]);
      A.line(g, [[xc, 128], [xc, 204]]); A.line(g, [[xc, 218], [xc, yB]]);
      A.line(g, [[xc, 156], [385, 156], [385, 198]]); A.line(g, [[385, 224], [385, 266], [xc, 266]]);
      /* moving charge: the dots are electrons */
      if (charging) { along(g, [[136, yT], [xL, yT], [xL, yB], [xc, yB], [xc, 218]], phase); along(g, [[xc, 204], [xc, 128], [262, yT], [164, yT]], phase); }
      else if (dis && v > 0.02) along(g, [[xc, 218], [xc, yB], [xR, yB], [xR, yT], [338, yT], [xc, 128], [xc, 204]], phase);
      /* supply (drawn with its positive terminal on the right) */
      g.save(); g.translate(150, yT); g.scale(-1, 1); A.cell(g, 0, 0, 2); g.restore();
      A.label(g, 'd.c. supply, 9 V', 150, yT - 34, { align: 'center', size: 11 }); A.label(g, '+', 168, yT - 15, { align: 'center', color: C.pink, bold: true }); A.label(g, '−', 132, yT - 15, { align: 'center', color: C.blue, bold: true });
      /* two-way switch */
      A.circle(g, 262, yT, 3, C.ink); A.circle(g, 338, yT, 3, C.ink); A.circle(g, xc, 128, 3, C.ink);
      A.line(g, [[xc, 128], pos === 'A' ? [262, yT] : [338, yT]], C.gold, 2.2);
      A.label(g, 'A', 262, yT - 15, { align: 'center', color: pos === 'A' ? C.gold : C.dim, bold: true }); A.label(g, 'B', 338, yT - 15, { align: 'center', color: pos === 'B' ? C.gold : C.dim, bold: true });
      A.label(g, 'two-way switch', xc, yT - 34, { align: 'center', size: 11 });
      /* resistor, capacitor, voltmeter */
      A.resistor(g, 450, yT, 60); A.label(g, 'resistor R = ' + Rk + ' kΩ', 450, yT - 22, { align: 'center', size: 11 });
      A.line(g, [[282, 204], [318, 204]], C.ink, 2.4); A.line(g, [[282, 218], [318, 218]], C.ink, 2.4);
      A.label(g, 'capacitor\nC = ' + Cn + ' µF', 268, 204, { align: 'right', size: 11 });
      n = Math.round(4 * Math.min(1, v / V0));
      for (i = 0; i < n; i++) { var sx = [306, 294, 314, 286][i]; A.label(g, '+', sx, 195, { align: 'center', color: C.pink, bold: true, size: 11 }); A.label(g, '−', sx, 227, { align: 'center', color: C.blue, bold: true, size: 11 }); }
      A.gauge(g, 385, 211, 'V');
      A.meter(g, 414, 188, { label: 'VOLTMETER', value: shownV.toFixed(2), unit: 'V', w: 104 });
      /* direction of the current and of the electrons */
      if (charging) { A.arrow(g, 190, 100, 236, 100, C.gold); A.label(g, 'current I', 213, 114, { align: 'center', color: C.gold, size: 11 }); A.arrow(g, 130, 306, 180, 306, C.blue); A.label(g, 'electrons', 186, 306, { color: C.blue, size: 11 }); }
      else if (dis && v > 0.02) { A.arrow(g, 356, 100, 402, 100, C.gold); A.label(g, 'current I', 379, 114, { align: 'center', color: C.gold, size: 11 }); A.arrow(g, 420, 306, 470, 306, C.blue); A.label(g, 'electrons', 476, 306, { color: C.blue, size: 11 }); }
      A.label(g, charging ? 'Switch at A: the capacitor is charging from the supply.' : pos === 'A' ? 'Switch at A: the capacitor is charged to the supply p.d.' : !started ? 'Switch at B: the capacitor is not charged.' : v > 0.02 ? 'Switch at B: the capacitor is discharging through R' + (T.running() ? '.' : ' (paused).') : 'Switch at B: the capacitor has discharged.', 320, 326, { align: 'center', color: C.ink });
    });

    var swBtn = b.action('Move the switch to A (charge)', function () {
      if (charging) return;
      if (pos === 'B') {
        var from = v, to = supply(), my = ++gen; T.reset(); pos = 'A'; started = false; charging = true; lastRec = -1; tau = trueTau();
        b.tween(800, function (k) { if (my !== gen) return; rate = 1 - k; v = from + (to - from) * (1 - Math.pow(1 - k, 3)); show(Math.round(v * 100) / 100); }, function () { if (my !== gen) return; charging = false; v = to; show(sample(v)); sync(); b.redraw(); });
        advise();
      } else {
        pos = 'B'; started = true; vStart = v; tau = trueTau(); tickN = 0; show(sample(v)); T.reset(); T.start();
        if (Cn * Rk / 1000 >= 12) b.note('The clock is running. Record the p.d. at regular times.');
      }
      sync();
    }, { gold: true, id: 'switch' });
    var rec = b.action('Record reading', function () {
      if (charging || (pos === 'B' && !started)) return;
      var t = pos === 'A' ? 0 : Math.round(T.t());
      if (shownV <= 0) { b.note('The voltmeter reads 0.00 V. A reading of zero cannot be used, because ln 0 does not exist. Recharge the capacitor.', 'bad'); return; }
      if (t === lastRec) { b.note('You have already recorded the reading at t = ' + t + ' s. ' + (pos === 'A' ? 'Move the switch to B to start the discharge.' : 'Let the clock run on before you record again.'), 'gold'); return; }
      lastRec = t;
      b.record({ set: setName(), t: t, V: shownV, C: Cn, R: Rk, s: seed });
      if (shownV < 0.3) b.note('The p.d. is now very small. The voltmeter reads to 0.01 V, which is a large percentage of this reading, so ln V is not reliable here. Readings taken earlier in the discharge are better.', 'gold');
      else if (pos === 'A') b.note('Reading at t = 0 recorded. Now move the switch to B.', 'ok');
    }, { id: 'record' });
    var pause = b.action('Pause', function () {
      if (pos !== 'B' || !started) return;
      if (T.running()) { T.pause(); b.note('The lab is paused: the clock and the discharge have both stopped. Record the reading, then press Resume.'); } else { T.start(); b.note('The clock is running. Record the p.d. at regular times.'); }
      sync();
    }, { id: 'pause' });
    function sync() {
      var dis = pos === 'B' && started;
      swBtn.textContent = pos === 'A' ? 'Move the switch to B (discharge)' : 'Move the switch to A (charge)';
      swBtn.disabled = charging; rec.disabled = charging || (pos === 'B' && !started); pause.disabled = !dis || T.t() >= 900;
      pause.textContent = dis && !T.running() && T.t() < 900 ? 'Resume' : 'Pause';
      cC.disable(dis || charging); cR.disable(dis || charging);
    }

    b.table({ columns: [
      { id: 'set', head: 'Capacitor, resistor', text: true },
      { id: 't', head: 'Time t / s', dp: 0 }, { id: 'V', head: 'p.d. V / V', dp: 2 },
      { id: 'lnV', head: 'ln (V / V)', dp: 3, calc: function (r) { return r.V > 0 ? Math.log(r.V) : NaN; } }
    ], empty: 'No readings yet. Move the switch to A to charge the capacitor, record the p.d. at t = 0, then move the switch to B and record the p.d. as it falls.' });
    b.graph({ title: 'Graph of V against t', x: 't', y: 'V', xLabel: 'time t / s', yLabel: 'p.d. V / V', fit: 'smooth', series: 'set' });
    b.graph({ title: 'Graph of ln V against t', x: 't', y: 'lnV', xLabel: 'time t / s', yLabel: 'ln (V / V)', fit: 'linear', series: 'set' });
    b.conclusion(function (rows) {
      var names = [], by = {}, out = [];
      rows.forEach(function (r) { if (!isFinite(r.lnV) || !isFinite(r.t)) return; var k = String(r.set); if (!by[k]) { by[k] = { pts: [], ts: {}, C: +r.C, R: +r.R }; names.push(k); } by[k].pts.push({ x: +r.t, y: r.lnV }); by[k].ts[r.t] = 1; });
      names.forEach(function (k) {
        var s = by[k], f = Object.keys(s.ts).length >= 3 ? b.linfit(s.pts) : null;
        if (!f || !(s.C > 0) || !(s.R > 0)) return;
        if (!(f.m < 0)) { out.push('<b>' + EV.esc(k) + '</b>: the gradient is not negative, so these readings do not show a discharge. Delete them and take the readings again.'); return; }
        var tc = -1 / f.m, rc = s.C * s.R / 1000, diff = (tc - rc) / rc * 100, cap = tc / (s.R * 1e3) * 1e6;
        out.push('<b>' + EV.esc(k) + '</b> (' + s.pts.length + ' readings): gradient of ln V against t = <b>' + minus(f.m.toPrecision(3)) + ' s⁻¹</b>, so the time constant RC = −1 ÷ gradient = <b>' + sf(tc, 3) + ' s</b>. ' +
          'The nominal value is ' + s.C + ' × 10⁻⁶ F × ' + s.R + ' × 10³ Ω = ' + sf(rc, 3) + ' s. Your value is ' + Math.abs(diff).toFixed(1) + '% ' + (diff >= 0 ? 'above' : 'below') + ' it, ' + (Math.abs(diff) <= 11 ? 'which is inside the tolerance of the components (capacitor ±10%, resistor ±1%).' : 'which is outside the tolerance of the components. Check your readings.') +
          ' Taking R = ' + s.R + ' kΩ as known, C = RC ÷ R = <b>' + sf(cap, 3) + ' µF</b>. The intercept is ln V₀ = ' + minus(f.c.toFixed(2)) + ', so V₀ = ' + Math.exp(f.c).toFixed(1) + ' V. Time for the p.d. to halve: t½ = RC ln 2 = <b>' + sf(tc * Math.LN2, 3) + ' s</b>. Check this on your graph of V against t.' +
          (s.pts.length < 6 ? ' <span class="muted">Take at least six readings, spread over the discharge, for a reliable line.</span>' : ''));
      });
      if (!out.length) return '<span class="muted">Record the p.d. at three or more different times during one discharge. The best-fit line and your time constant then appear here.</span>';
      return out.join('<br><br>');
    });
    b.questions([
      { q: 'Explain why a graph of ln V against t is a straight line, and how the time constant is found from it.', a: 'V = V₀e^(−t/RC). Taking natural logs gives ln V = ln V₀ − t/RC. This has the form y = mx + c with y = ln V and x = t, so the graph is a straight line with gradient −1/RC and intercept ln V₀. The time constant RC = −1 ÷ gradient.', marks: 3 },
      { q: 'Why must the voltmeter have a very high resistance?', a: 'The voltmeter is in parallel with the capacitor, so the capacitor also discharges through the voltmeter. The total resistance of the discharge path is then less than R and the p.d. falls faster than expected. If the resistance of the voltmeter is much greater than R, almost all the charge flows through R and the effect is negligible.', marks: 2 },
      { q: 'The readings taken when V is very small lie further from the best-fit line. Suggest why.', a: 'The voltmeter reads to 0.01 V. At 0.10 V this is 10% of the reading, so the percentage uncertainty in V, and the uncertainty in ln V, is large. Near the start (about 9 V) the same 0.01 V is only about 0.1%.', marks: 2 },
      { q: 'A capacitor discharges with a time constant of 22 s. Calculate the time for the p.d. to fall from 9.0 V to 1.0 V.', a: 'V = V₀e^(−t/RC), so t = RC ln(V₀/V) = 22 × ln(9.0 ÷ 1.0) = 22 × 2.20 = 48 s.', marks: 2 }
    ]);

    /* readings restored from the device: keep the same hidden component values so new readings fit the old line */
    var old = b.rows(), lastRow = old[old.length - 1];
    if (lastRow) { if (lastRow.s > 0) seed = lastRow.s; if (CAPS.indexOf(+lastRow.C) >= 0) { Cn = +lastRow.C; cC.set(Cn); } if (RES.indexOf(+lastRow.R) >= 0) { Rk = +lastRow.R; cR.set(Rk); } }
    tau = trueTau(); sync(); advise();
    b.onReset(function () { gen++; seed = newSeed(); pos = 'B'; started = false; charging = false; v = 0; vStart = 0; tickN = -1; lastRec = -1; show(0); tau = trueTau(); sync(); advise(); });
  }
});
})();
