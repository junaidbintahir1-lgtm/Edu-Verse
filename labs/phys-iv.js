/* EduVerse lab: I–V characteristics. A rheostat used as a potential divider sets the p.d. across a fixed resistor,
   a filament lamp or a diode (and, at A Level, a self-heating NTC thermistor). The student reads the voltmeter and
   the ammeter at each setting, in both directions, and compares the shapes of the graphs of I against V. */
(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'phys-iv',
  title: 'I–V characteristics',
  papers: { o: 'Theory, Practical and Alternative to Practical papers', a: 'AS electricity questions and practical skills papers' },
  aim: {
    o: 'Measure the current in a fixed resistor, a filament lamp and a diode at different values of p.d., plot a graph of I against V for each one and compare the shapes of the graphs.',
    a: 'Plot the I–V characteristics of a fixed resistor, a filament lamp, a semiconductor diode and an NTC thermistor, decide which of them obey Ohm’s law and explain how the resistance of each one changes.'
  },
  theory: {
    o: 'Resistance R = V ÷ I. For an ohmic conductor at constant temperature the current is proportional to the p.d., so the graph of I against V is a straight line through the origin. A filament lamp and a diode are not ohmic: their graphs are curves.',
    a: 'R = V/I at each point on a characteristic. It is the ratio of the two readings, not the gradient of the graph. A metallic conductor at constant temperature obeys Ohm’s law (I ∝ V). The resistance of a filament rises as it gets hotter, the resistance of an NTC thermistor falls, and a diode conducts in one direction only.'
  },
  apparatus: {
    o: ['12 V d.c. supply and a 1.5 V cell', 'rheostat connected as a potential divider', 'ammeter and milliammeter', 'voltmeter', '10 Ω fixed resistor', '12 V, 24 W filament lamp', 'silicon diode with a 47 Ω protective resistor', 'connecting leads'],
    a: ['12 V d.c. supply and a 1.5 V cell', 'rheostat connected as a potential divider', 'ammeter and milliammeter', 'voltmeter', '10 Ω fixed resistor', '12 V, 24 W filament lamp', 'silicon diode with a 47 Ω protective resistor', 'NTC thermistor (4.7 kΩ at 25 °C)', 'connecting leads']
  },
  method: {
    o: [
      'The ammeter is in series with the component and the voltmeter is in parallel with it. Choose a component. The sliding contact starts at the 0 V end.',
      'Move the sliding contact to raise the p.d. in steps. At each step record the voltmeter and ammeter readings. Take at least six readings, up to the highest p.d.',
      'Return the contact to the 0 V end, reverse the supply connections and take readings again. These are the negative values of V and I.',
      'For the diode the supply is a single 1.5 V cell and a milliammeter replaces the ammeter. Move the contact 5 % at a time or less. The current changes very quickly above about 0.5 V, so you need readings close together there.',
      'Repeat for each component. Compare the shapes of the graphs of I against V and work out R = V ÷ I at a low and a high p.d.'
    ],
    a: [
      'The ammeter is in series with the component and the voltmeter is in parallel with it. Choose a component. The sliding contact starts at the 0 V end.',
      'Move the sliding contact to raise the p.d. in steps. At each step record the voltmeter and ammeter readings. Take at least six readings, up to the highest p.d.',
      'Return the contact to the 0 V end, reverse the supply connections and take readings again. These are the negative values of V and I.',
      'For the diode the supply is a single 1.5 V cell and a milliammeter replaces the ammeter. Move the contact 5 % at a time or less. The current changes very quickly above about 0.5 V, so you need readings close together there.',
      'For the thermistor, wait until the milliammeter reading is steady before you record it. The thermistor takes a few seconds to reach its new temperature.',
      'Compare the characteristics. For each component work out R = V ÷ I at a low and a high p.d. and explain any change.'
    ]
  },
  safety: [
    'Start every component with the sliding contact at the 0 V end, so the p.d. is zero when the circuit is first connected.',
    'Use the 1.5 V cell for the diode, and never connect the diode without its protective resistor. Once the diode conducts, only the resistor limits the current.',
    'The lamp and the resistor get hot at high p.d. Do not touch them.',
    'Check that both meters read zero when the p.d. is zero, so there is no zero error.',
    'Take more readings where the graph bends, so that the curve can be drawn accurately.'
  ],
  setup: function (b) {
    var C = b.col, A = b.art, AL = b.level === 'a', BG = '#07090c';
    var RTRACK = 12, RAM = 0.05, RPROT = 47, TA = 295;
    /* filament: R is proportional to T^1.2 and the power is lost by radiation with a little conduction. 6.0 Ω and 24 W at 12 V (2900 K). */
    var LR0 = 6 / Math.pow(2900 / TA, 1.2), LG = 3e-4, LK = (24 - LG * (2900 - TA)) / (Math.pow(2900, 4) - Math.pow(TA, 4));
    var NVT = 0.045, IS = 0.010 / Math.exp(0.70 / NVT);     /* silicon diode: 10 mA at 0.70 V */
    var TB = 3500, TR25 = 4700, TK = 5e-3, TTAU = 1;      /* NTC thermistor in still air: it loses 5 mW for each kelvin above the room */
    var COMPS = {
      res: { name: 'resistor', label: 'fixed resistor 10 Ω', mA: false },
      lamp: { name: 'filament lamp', label: 'filament lamp 12 V, 24 W', mA: false },
      diode: { name: 'diode', label: 'silicon diode', mA: true },
      therm: { name: 'thermistor', label: 'NTC thermistor', mA: true }
    };
    var comp = 'res', pos = 0, rev = false, thT = TA, nz = { v: 1, i: 1 }, shown = { V: 0, I: 0 }, settling = false, lastT = 0, waited = 0;

    function lampT(V) { var lo = TA, hi = 4500, T, i; for (i = 0; i < 40; i++) { T = (lo + hi) / 2; if (LK * (Math.pow(T, 4) - Math.pow(TA, 4)) + LG * (T - TA) - V * V / (LR0 * Math.pow(T / TA, 1.2)) > 0) hi = T; else lo = T; } return (lo + hi) / 2; }
    function thermR() { return TR25 * Math.exp(TB * (1 / thT - 1 / 298.15)); }
    /* current in the component, in A, when the p.d. across it is V */
    function cur(V) {
      if (comp === 'res') return V / 10;
      if (comp === 'lamp') return V ? V / (LR0 * Math.pow(lampT(Math.abs(V)) / TA, 1.2)) : 0;
      if (comp === 'diode') return IS * (Math.exp(V / NVT) - 1);
      return V / thermR();
    }
    /* the loaded potential divider: an e.m.f. of (fraction of the track) × supply e.m.f. in series with the two parts of the track in parallel */
    function emf() { return comp === 'diode' ? 1.5 : 12; }
    function truth() {
      var x = pos / 100, Vth = (rev ? -1 : 1) * emf() * x, Rth = RTRACK * x * (1 - x) + RAM + (comp === 'diode' ? RPROT : 0);
      var lo = Math.min(0, Vth), hi = Math.max(0, Vth), V, i;
      for (i = 0; i < 50; i++) { V = (lo + hi) / 2; if (V + Rth * cur(V) - Vth > 0) hi = V; else lo = V; }
      V = (lo + hi) / 2; return { V: V, I: cur(V) };
    }
    /* the voltmeter and the milliammeter read to 0.01; the ammeter reads to 0.001 A */
    function rnd(v, dp) { var k = Math.pow(10, dp); v = Math.round(v * k) / k; return v === 0 ? 0 : v; }
    function read() { var t = truth(), m = COMPS[comp].mA; shown = { V: rnd(t.V * nz.v, 2), I: rnd(t.I * (m ? 1000 : 1) * nz.i, m ? 2 : 3) }; }
    function measure() { nz = { v: 1 + b.noise(0.0015), i: 1 + b.noise(0.0025) }; read(); if (comp === 'therm') { settling = true; lastT = 0; waited = 0; b.animate(true); } }
    /* the thermistor warms up or cools down over a few seconds after the p.d. is changed */
    function advance(t) {
      var dt = lastT ? Math.min(0.1, t - lastT) : 0, tr = truth(), rise = Math.abs(tr.V * tr.I) / TK; lastT = t; waited += dt;
      thT += (TA + rise - thT) * Math.min(1, dt / TTAU); read();
      if (Math.abs(TA + rise - thT) < 0.08 || waited > 30) { settling = false; lastT = 0; b.animate(false); }
    }
    /* a number to n significant figures, written without an exponent */
    function sf(v, n) { var p = parseFloat(v.toPrecision(n)), d = n - 1 - Math.floor(Math.log10(Math.abs(p))); return p.toFixed(Math.max(0, d)); }
    function digits(v, dp) { return String(Math.round(Math.abs(v) * Math.pow(10, dp))).length; }
    /* R = V ÷ I to the number of significant figures that the two readings justify. I is in A, or in mA when mA is true. */
    function rText(V, I, mA) {
      if (!isFinite(V) || !isFinite(I) || V === 0) return '';
      if (I === 0) return 'very large';
      var R = V / I * (mA ? 1000 : 1); if (!(R > 0)) return '';
      return sf(R, Math.min(3, digits(V, 2), digits(I, mA ? 2 : 3)));
    }

    b.stageSize(640, 400);
    var cComp = b.control({ id: 'comp', label: 'Component', type: 'select', value: 'res',
      options: [['res', 'Fixed resistor (10 Ω)'], ['lamp', 'Filament lamp (12 V, 24 W)'], ['diode', 'Diode with protective resistor']].concat(AL ? [['therm', 'NTC thermistor']] : []),
      onChange: function (v) {
        comp = COMPS[v] ? v : 'res'; pos = 0; cPos.set(0); rev = false; cRev.set(false); thT = TA; settling = false; b.animate(false); measure();
        b.note(comp === 'diode' ? 'The diode is in the circuit with its 47 Ω protective resistor. The supply is now a 1.5 V cell and a milliammeter replaces the ammeter. Move the sliding contact 5 % at a time or less.'
          : comp === 'therm' ? 'The thermistor is in the circuit and a milliammeter replaces the ammeter. After each change wait until the milliammeter reading is steady, then record it.'
          : 'The ' + COMPS[comp].name + ' is in the circuit. The sliding contact is back at the 0 V end.');
      } });
    var cPos = b.control({ id: 'pos', label: 'Position of the sliding contact', type: 'range', min: 0, max: 100, step: 1, value: 0, unit: '%', onChange: function (v) { pos = v; measure(); } });
    var cRev = b.control({ id: 'rev', label: 'Reverse the supply connections', type: 'toggle', value: false, onChange: function (v) { rev = v; measure(); } });

    function gauge(g, x, y, mA) { if (!mA) { A.gauge(g, x, y, 'A'); return; } A.circle(g, x, y, 13, BG, C.ink); A.label(g, 'mA', x, y + 1, { align: 'center', color: C.ink, bold: true, size: 10 }); }
    b.draw(function (g, t) {
      if (settling) advance(t);
      var K = COMPS[comp], TX0 = 96, TX1 = 364, xs = TX0 + pos / 100 * (TX1 - TX0), w = pos > 0 ? C.teal : C.ink, cx = 330, cy = 300;
      /* supply: the long thin line of each cell is its positive terminal */
      A.line(g, [[70, 128], [70, 58], [206, 58]], w); A.line(g, [[254, 58], [390, 58], [390, 128]], w);
      g.save(); g.translate(230, 58); if (!rev) g.scale(-1, 1); A.cell(g, 0, 0, comp === 'diode' ? 1 : 3); g.restore();
      (comp === 'diode' ? [[206, 227], [233, 254]] : [[206, 213], [219, 227], [233, 241], [247, 254]]).forEach(function (s) { A.line(g, [[s[0], 58], [s[1], 58]], w); });
      A.label(g, rev ? '+' : '−', 196, 44, { align: 'center', color: C.ink, bold: true, size: 13 }); A.label(g, rev ? '−' : '+', 264, 44, { align: 'center', color: C.ink, bold: true, size: 13 });
      A.label(g, comp === 'diode' ? '1.5 V cell' : '12 V d.c. supply', 230, 24, { align: 'center', size: 11 });
      if (rev) A.label(g, 'connections reversed', 230, 84, { align: 'center', size: 11, color: C.gold });
      /* rheostat used as a potential divider */
      A.line(g, [[70, 128], [TX0, 128]], w); A.line(g, [[TX1, 128], [390, 128]], w);
      A.rect(g, TX0, 121, TX1 - TX0, 14, BG, C.ink);
      A.label(g, 'rheostat used as a potential divider', 230, 106, { align: 'center', size: 11 });
      A.label(g, '0 V end', 64, 146, { align: 'right', size: 10 });
      A.arrow(g, xs, 174, xs, 137, C.gold, 1.8);
      A.label(g, 'sliding contact', xs + 8, 160, { size: 11, color: C.gold });
      /* the output loop: ammeter, (protective resistor,) component, back to the 0 V end */
      A.line(g, [[xs, 174], [xs, 190], [467, 190]], w); gauge(g, 480, 190, K.mA);
      A.line(g, [[493, 190], [580, 190], [580, cy], [70, cy], [70, 128]], w);
      A.label(g, K.mA ? 'milliammeter' : 'ammeter', 480, 168, { align: 'center', size: 11 });
      if (comp === 'diode') { A.resistor(g, 580, 245, 44, true); A.label(g, '47 Ω protective\nresistor', 564, 238, { align: 'right', size: 11 }); }
      /* voltmeter in parallel with the component */
      A.line(g, [[250, cy], [250, 356], [317, 356]], w); A.line(g, [[343, 356], [410, 356], [410, cy]], w);
      A.circle(g, 250, cy, 2.6, w); A.circle(g, 410, cy, 2.6, w); A.gauge(g, cx, 356, 'V');
      A.label(g, 'voltmeter', 352, 376, { size: 11 });
      /* the component */
      if (comp === 'lamp') {
        var T = lampT(Math.abs(truth().V)), f = Math.max(0, Math.min(1, (T - 900) / 2000)), rgb = '255,' + Math.round(90 + 150 * f) + ',' + Math.round(40 + 170 * f * f);
        if (f > 0) { var gr = g.createRadialGradient(cx, cy, 4, cx, cy, 16 + 30 * f); gr.addColorStop(0, 'rgba(' + rgb + ',' + (0.3 + 0.55 * f).toFixed(2) + ')'); gr.addColorStop(1, 'rgba(' + rgb + ',0)'); g.save(); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, 16 + 30 * f, 0, 6.2832); g.fill(); g.restore(); }
        A.circle(g, cx, cy, 12, BG, C.ink); if (f > 0) A.circle(g, cx, cy, 12, 'rgba(' + rgb + ',' + (0.2 + 0.7 * f).toFixed(2) + ')');
        A.line(g, [[cx - 8.5, cy - 8.5], [cx + 8.5, cy + 8.5]], C.ink); A.line(g, [[cx - 8.5, cy + 8.5], [cx + 8.5, cy - 8.5]], C.ink);
        A.label(g, f <= 0 ? 'filament not glowing' : f < 0.3 ? 'filament glows dull red' : f < 0.7 ? 'filament glows orange' : 'filament glows brightly', cx, 328, { align: 'center', size: 10, color: f > 0 ? C.gold : C.dim });
      } else if (comp === 'diode') {
        g.save(); g.fillStyle = BG; g.strokeStyle = C.ink; g.lineWidth = 1.6; g.beginPath(); g.moveTo(cx + 12, cy - 11); g.lineTo(cx + 12, cy + 11); g.lineTo(cx - 10, cy); g.closePath(); g.fill(); g.stroke(); g.restore();
        A.line(g, [[cx - 10, cy - 11], [cx - 10, cy + 11]], C.ink, 2);
      } else {
        A.resistor(g, cx, cy, 56);
        if (comp === 'therm') A.line(g, [[cx - 36, cy + 16], [cx - 23, cy + 16], [cx + 21, cy - 17]], C.ink);
      }
      A.label(g, K.label, cx, 272, { align: 'center', size: 11, color: C.ink });
      A.meter(g, 430, 10, { label: K.mA ? 'MILLIAMMETER' : 'AMMETER', value: shown.I.toFixed(K.mA ? 2 : 3), unit: K.mA ? 'mA' : 'A', w: 104 });
      A.meter(g, 540, 10, { label: 'VOLTMETER', value: shown.V.toFixed(2), unit: 'V', w: 92 });
      if (settling) A.label(g, 'milliammeter reading still changing', 632, 72, { align: 'right', size: 11, color: C.gold });
    });

    b.action('Record the readings', function () {
      var K = COMPS[comp], unsteady = settling;
      b.record({ comp: K.name, k: comp, V: shown.V, I: K.mA ? null : shown.I, mA: K.mA ? shown.I : null });
      if (unsteady) { b.note('You recorded the current while it was still changing. The thermistor had not reached its steady temperature. Delete that row, wait until the milliammeter reading is steady and record it again.', 'bad'); return; }
      if (comp === 'diode' && shown.V > 0 && shown.I >= 1) {
        var low = b.rows().filter(function (r) { return r.k === 'diode' && r.V > 0.25 && r.mA < 1; }).length;
        if (low < 2) { b.note('The diode has started to conduct. Go back and take readings close together between about 0.4 V and 0.7 V, so that the bend in the curve is clear.', 'gold'); return; }
      }
      b.note('');
    }, { gold: true, id: 'record' });
    b.onReset(function () { comp = 'res'; cComp.set('res'); pos = 0; cPos.set(0); rev = false; cRev.set(false); thT = TA; settling = false; lastT = 0; b.animate(false); nz = { v: 1, i: 1 }; read(); b.note(''); });

    b.table({ columns: [
      { id: 'comp', head: 'Component', text: true },
      { id: 'V', head: 'p.d. V / V', dp: 2 },
      { id: 'I', head: 'Current I / A', dp: 3 },
      { id: 'mA', head: 'Current I / mA', dp: 2 },
      { id: 'R', head: 'Resistance R / Ω', text: true, calc: function (r) { var m = COMPS[r.k] && COMPS[r.k].mA; return rText(parseFloat(r.V), parseFloat(m ? r.mA : r.I), m); } }
    ], empty: 'No readings yet. Move the sliding contact, then record the voltmeter and ammeter readings.' });

    b.graph({ title: 'Graph of I against V: resistor and filament lamp', x: 'V', y: 'I', xLabel: 'p.d. V / V', yLabel: 'current I / A', fit: 'smooth', series: 'comp', filter: function (r) { return r.k === 'res' || r.k === 'lamp'; } });
    b.graph({ title: 'Graph of I against V: diode', x: 'V', y: 'mA', xLabel: 'p.d. V / V', yLabel: 'current I / mA', fit: 'smooth', filter: function (r) { return r.k === 'diode'; } });
    if (AL) b.graph({ title: 'Graph of I against V: thermistor', x: 'V', y: 'mA', xLabel: 'p.d. V / V', yLabel: 'current I / mA', fit: 'smooth', filter: function (r) { return r.k === 'therm'; } });

    b.conclusion(function (rows) {
      var by = { res: [], lamp: [], diode: [], therm: [] }, h = [], s;
      rows.forEach(function (r) { var K = COMPS[r.k]; if (!K) return; var V = parseFloat(r.V), I = parseFloat(K.mA ? r.mA : r.I); if (isFinite(V) && isFinite(I)) by[r.k].push({ V: V, I: I }); });
      /* readings that give a value of R, smallest p.d. first */
      function usable(list) { return list.filter(function (p) { return Math.abs(p.V) >= 0.05 && p.V * p.I > 0; }).map(function (p) { return { V: Math.abs(p.V), I: Math.abs(p.I), neg: p.V < 0 }; }).sort(function (p, q) { return p.V - q.V; }); }
      /* use the forward readings for the worked values when there are enough of them */
      function forward(list) { var f = list.filter(function (p) { return !p.neg; }); return f.length >= 4 ? f : list; }
      function twoWay(list) { return list.some(function (p) { return p.V < 0; }) && list.some(function (p) { return p.V > 0; }); }
      function ratio(p, mA) { return p.V.toFixed(2) + ' ÷ ' + (mA ? (p.I / 1000).toFixed(5) : p.I.toFixed(3)) + ' = <b>' + rText(p.V, p.I, mA) + ' Ω</b>'; }
      var REV = ' Now return the contact to the 0 V end, reverse the supply connections and take readings at negative p.d. to complete the characteristic.';

      if (by.res.length) {
        var P = usable(by.res), kinds = {}; P.forEach(function (p) { kinds[p.V.toFixed(1)] = 1; });
        if (Object.keys(kinds).length < 4) h.push('<b>Resistor.</b> Take readings at four or more different values of p.d., spread from near 0 V up to the highest p.d.');
        else {
          var f = b.linfit(by.res.map(function (p) { return { x: p.V, y: p.I }; }), true), rs = P.map(function (p) { return p.V / p.I; });
          s = '<b>Resistor.</b> Your points lie on a straight line through the origin, so the current is proportional to the p.d. The resistor is an ohmic conductor. V ÷ I is almost the same at every reading (' + Math.min.apply(null, rs).toFixed(1) + ' Ω to ' + Math.max.apply(null, rs).toFixed(1) + ' Ω). The gradient of the line is ' + f.m.toFixed(4) + (AL ? ' A V⁻¹' : ' A/V') + ', so R = 1 ÷ gradient = <b>' + (1 / f.m).toFixed(1) + ' Ω</b>. The resistor is marked 10 Ω.';
          h.push(s + (twoWay(by.res) ? ' The line carries on straight through the origin when the supply is reversed, so the resistor behaves in the same way in both directions.' : REV));
        }
      }
      if (by.lamp.length) {
        var Q = forward(usable(by.lamp)), lo = Q[0], hi = Q[Q.length - 1];
        if (Q.length < 4 || hi.V < 3 * lo.V) h.push('<b>Filament lamp.</b> Take five or more readings, spread from below 1 V up to the highest p.d., to see how the resistance changes.');
        else {
          s = '<b>Filament lamp.</b> The graph is a curve that bends towards the p.d. axis, so the current is not proportional to the p.d. The lamp is not an ohmic conductor. At ' + lo.V.toFixed(2) + ' V, R = ' + ratio(lo) + '. At ' + hi.V.toFixed(2) + ' V, R = ' + ratio(hi) + '. ';
          s += AL ? 'A larger current heats the filament. The ions of the metal lattice vibrate with greater amplitude, the conduction electrons collide with them more often and the resistance rises.' : 'A larger current makes the filament hotter, and the resistance of a metal rises as its temperature rises.';
          if (hi.V >= 11) s += ' Check: the lamp is marked 12 V, 24 W, so at 12 V the current is 24 ÷ 12 = 2.0 A and R = 12 ÷ 2.0 = 6.0 Ω, close to your value at the highest p.d.';
          if (AL) {
            var pair = null;
            [false, true].forEach(function (neg) {
              var side = Q.filter(function (p) { return p.neg === neg; }), top = side[side.length - 1], below = side.filter(function (p) { return top.V - p.V >= 0.5 && top.I - p.I >= 0.02; }), pv = below[below.length - 1];
              if (pv && pv.V >= 0.5 * top.V && (!pair || top.V > pair[1].V)) pair = [pv, top];
            });
            if (pair) s += ' Resistance is the ratio V ÷ I at a point, not 1 ÷ gradient of the curve. Between your readings at ' + pair[0].V.toFixed(2) + ' V and ' + pair[1].V.toFixed(2) + ' V, ΔV ÷ ΔI = ' + (pair[1].V - pair[0].V).toFixed(2) + ' ÷ ' + (pair[1].I - pair[0].I).toFixed(3) + ' = ' + sf((pair[1].V - pair[0].V) / (pair[1].I - pair[0].I), 2) + ' Ω, but the resistance at ' + pair[1].V.toFixed(2) + ' V is V ÷ I = ' + rText(pair[1].V, pair[1].I) + ' Ω.';
            s += ' The voltmeter reads to ±0.01 V and the ammeter to ±0.001 A, so the percentage uncertainty in R is ' + ((0.01 / lo.V + 0.001 / lo.I) * 100).toFixed(1) + '% at your lowest reading and ' + ((0.01 / hi.V + 0.001 / hi.I) * 100).toFixed(1) + '% at your highest.';
          }
          h.push(s + (twoWay(by.lamp) ? ' The curve has the same shape when the supply is reversed.' : REV));
        }
      }
      if (by.diode.length) {
        var fw = by.diode.filter(function (p) { return p.V > 0; }).sort(function (p, q) { return p.V - q.V; }), rv = by.diode.filter(function (p) { return p.V < 0; });
        var on = fw.filter(function (p) { return p.I >= 1; }), off = fw.filter(function (p) { return p.I < 1; }), a = off[off.length - 1], c = on[0], top = fw[fw.length - 1];
        s = '<b>Diode.</b> ';
        if (!fw.length) s += 'Take readings in the forward direction as well, moving the contact 5 % at a time or less.';
        else if (!on.length) s += 'So far the current is below 1 mA at every forward reading (the highest p.d. is ' + top.V.toFixed(2) + ' V). Move the contact further to find where the diode starts to conduct.';
        else if (!a || a.V > c.V) s += 'The diode is already conducting at your lowest forward reading. Take readings at smaller p.d., starting from the 0 V end.';
        else if (c.V - a.V > 0.12) s += 'The diode starts to conduct somewhere between ' + a.V.toFixed(2) + ' V and ' + c.V.toFixed(2) + ' V. Take readings closer together in this range to find the p.d. more exactly.';
        else {
          var von = a.I > 0 ? a.V + (c.V - a.V) * Math.log(1 / a.I) / Math.log(c.I / a.I) : a.V + (c.V - a.V) / c.I;
          s += 'In the forward direction the current stays below 1 mA until the p.d. reaches about <b>' + von.toFixed(2) + ' V</b>. Above this the current rises very steeply: at ' + top.V.toFixed(2) + ' V it is ' + top.I.toFixed(2) + ' mA. A silicon diode starts to conduct at about 0.6 V to 0.7 V. Once it conducts, the p.d. across it hardly changes and the 47 Ω protective resistor limits the current.';
        }
        if (rv.length) { var big = 0, far = 0; rv.forEach(function (p) { big = Math.max(big, Math.abs(p.I)); far = Math.min(far, p.V); }); s += ' With the supply reversed the current was ' + (big < 0.02 ? 'zero on the milliammeter (less than 0.01 mA)' : 'no more than ' + big.toFixed(2) + ' mA') + ' at every reading, even at ' + far.toFixed(2).replace('-', '−') + ' V. The diode has a very high resistance in the reverse direction, so it conducts in one direction only.'; }
        else s += ' Reverse the supply connections and take readings to see how the diode behaves in the reverse direction.';
        h.push(s);
      }
      if (AL && by.therm.length) {
        var Th = forward(usable(by.therm)), tl = Th[0], th = Th[Th.length - 1];
        if (Th.length < 4 || th.V < 3 * tl.V) h.push('<b>Thermistor.</b> Take five or more steady readings, spread from about 1 V up to the highest p.d.');
        else h.push('<b>Thermistor.</b> The graph curves towards the current axis: the current rises faster than the p.d. At ' + tl.V.toFixed(2) + ' V, R = ' + ratio(tl, true) + '. At ' + th.V.toFixed(2) + ' V, R = ' + ratio(th, true) + '. The current heats the thermistor. In a semiconductor a rise in temperature frees more charge carriers, so the number density of charge carriers increases and the resistance falls.' + (twoWay(by.therm) ? ' The curve has the same shape in both directions.' : REV));
      }
      return h.length ? h.join('<br><br>') : '<span class="muted">Record six or more readings for a component, then reverse the supply and record some more. What your readings show appears here.</span>';
    });

    b.questions(AL ? [
      { q: 'Explain why a potential divider is used to vary the p.d. across the component, and not a variable resistor in series with it.', a: 'The potential divider gives any p.d. from zero up to the full p.d. of the supply, so the whole characteristic can be plotted, including the part near the origin. A series variable resistor can only reduce the current to a minimum value that is not zero, because even at its maximum resistance some of the supply p.d. is still across the component.', marks: 2 },
      { q: 'A student finds the resistance of the lamp at 6 V by drawing a tangent to the I–V curve and working out 1 ÷ gradient. Explain why this is wrong and state the correct method.', a: 'Resistance is defined as the ratio V/I, not as the rate of change of V with I. Read the current at 6 V from the curve and calculate R = V ÷ I. This is 1 ÷ gradient of the straight line from the origin to the point, not of the tangent. The two are equal only for an ohmic conductor, whose graph is a straight line through the origin.', marks: 3 },
      { q: 'Explain, in terms of charge carriers, why the resistance of the filament rises with temperature but the resistance of the thermistor falls.', a: 'In the metal filament the number density of free electrons does not change. At a higher temperature the lattice ions vibrate with greater amplitude, so the electrons collide with them more often and the resistance rises. In the semiconductor thermistor a rise in temperature frees many more charge carriers. This increase in the number density of charge carriers has a greater effect than the extra lattice vibrations, so the resistance falls.', marks: 4 },
      { q: 'The diode must not carry more than 20 mA. When it conducts, the p.d. across it is about 0.7 V. Calculate the smallest protective resistor that can be used with the 1.5 V cell.', a: 'The resistor takes the rest of the supply p.d.: 1.5 − 0.7 = 0.8 V. R = V ÷ I = 0.8 ÷ 0.020 = 40 Ω. Any larger value is safe, for example the 47 Ω resistor used here, which limits the current to about 17 mA.', marks: 3 }
    ] : [
      { q: 'Why is the rheostat (variable resistor) needed in this circuit?', a: 'It changes the p.d. across the component, and so the current in it, so that several pairs of readings can be taken for the graph. Connected as a potential divider it can take the p.d. all the way down to zero.', marks: 2 },
      { q: 'Describe the I–V graph for the filament lamp and explain its shape.', a: 'It is a curve through the origin that gets less steep as the p.d. increases. As the current increases the filament gets hotter. The resistance of a metal increases as its temperature rises, so each extra volt gives a smaller increase in current.', marks: 3 },
      { q: 'Why is a resistor connected in series with the diode?', a: 'Once the p.d. across the diode reaches about 0.6 V its resistance becomes very small. Without the resistor the current would become very large and the diode would overheat and be destroyed. The resistor limits the current.', marks: 2 },
      { q: 'A diode is connected in series with a lamp and a d.c. supply, and the lamp lights. The diode is then turned round. State and explain what happens.', a: 'The lamp goes out. A diode lets current pass in one direction only. When it is reversed its resistance is very high, so there is almost no current in the circuit.', marks: 2 }
    ]);
  }
});
})();
