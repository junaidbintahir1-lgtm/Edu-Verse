/* EduVerse lab: electrolysis (O Level / IGCSE).
   Part 1: choose the electrolyte and electrodes, predict the products, switch on and record what forms at each electrode.
   Part 2: aqueous copper(II) sulfate with copper electrodes. The cathode is weighed before and after a timed run,
   and the mass of copper deposited is plotted against time or current.
   The bench has one results table, used for Part 1. Part 2 keeps its own small table and graph in a panel
   (drawn with EVLab.plot) and saves its readings beside the bench rows. */
(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'chem-electrolysis',
  title: 'Electrolysis',
  papers: 'Theory papers, Practical and Alternative to Practical papers',
  aim: 'Find what forms at each electrode when different electrolytes are electrolysed, write the half-equations, and investigate how the mass of copper deposited on a copper cathode depends on the time and the current.',
  theory: 'An electrolyte conducts because its ions are free to move, when it is molten or in solution. Positive ions (cations) move to the cathode (−) and gain electrons: reduction. Negative ions (anions) move to the anode (+) and lose electrons: oxidation. In aqueous solution water also gives H⁺ and OH⁻ ions, so hydrogen forms at the cathode unless the metal is less reactive than hydrogen, for example Cu²⁺(aq) + 2e⁻ → Cu(s).',
  apparatus: ['low-voltage d.c. power supply, switch, lamp and ammeter', 'electrolysis cell with carbon (graphite) or platinum electrodes', 'two small test-tubes to collect gases over the electrodes', 'crucible, pipeclay triangle, tripod and Bunsen burner (for lead(II) bromide, in a fume cupboard)', 'beaker and two copper electrodes', 'balance reading to 0.001 g', 'stop-clock', 'distilled water and propanone for washing and drying the cathode'],
  method: ['Choose the electrolyte and the electrodes. Lead(II) bromide must be heated until it melts.', 'Predict the product at the cathode and at the anode.', 'Switch on. Watch each electrode, the gas tubes and the colour of the electrolyte.', 'Switch off and record the result. Compare the products with your prediction and read the half-equations.', 'Part 2: choose aqueous copper(II) sulfate with copper electrodes. Weigh the cathode, switch on for a measured time, then switch off and weigh the cathode again.', 'Repeat for at least five different times at the same current. Then try a different current.'],
  safety: ['Electrolyse lead(II) bromide only in a fume cupboard: bromine is toxic and lead compounds are harmful. The crucible stays hot for a long time.', 'Chlorine is toxic: collect only a small volume and keep the room well ventilated.', 'Hydrogen is flammable: keep flames away from the gas tubes.', 'Wear eye protection. Dilute sulfuric acid is an irritant.', 'Use low-voltage d.c. only, and switch off before you touch the electrodes.', 'For Part 2 use a small current so that the copper sticks to the cathode. Wash the cathode with distilled water, then propanone, and let it dry before weighing. Do not rub the deposit.'],
  setup: function (b) {
    var C = b.col, A = b.art, FAR = 96500, VM = 24000, AR = 63.5, TUBE = 25, MKEY = 'chem-electrolysis:' + b.level + ':mass';
    var PROD = { H2: 'hydrogen', O2: 'oxygen', Cl2: 'chlorine', Br2: 'bromine', Cu: 'copper', Pb: 'lead', Na: 'sodium', SO2: 'sulfur dioxide', Cu2: 'copper(II) ions (the electrode dissolves)' };
    var ROD = { carbon: ['carbon (inert)', 'carbon', '#465160'], platinum: ['platinum (inert)', 'platinum', '#cfd6de'], copper: ['copper', 'copper', '#c2733a'] };
    /* what the syllabus states for each cell. ec / ea = electrons transferred for each molecule of gas */
    var RES = {
      pbbr2: { c: 'Pb', a: 'Br2', lyte: 'molten lead(II) bromide', cObs: 'silvery-grey molten metal collects under the cathode', aObs: 'bubbles of red-brown gas',
        cEq: 'Pb²⁺(l) + 2e⁻ → Pb(l)', aEq: '2Br⁻(l) → Br₂(g) + 2e⁻', why: 'Molten lead(II) bromide contains only lead ions, Pb²⁺, and bromide ions, Br⁻. The positive lead ions move to the cathode and gain electrons. The negative bromide ions move to the anode and lose electrons.' },
      nacl: { c: 'H2', a: 'Cl2', ec: 2, ea: 2, lyte: 'concentrated aqueous sodium chloride (stays colourless)', cObs: 'bubbles of colourless gas', aObs: 'bubbles of pale yellow-green gas',
        cEq: '2H⁺(aq) + 2e⁻ → H₂(g)', aEq: '2Cl⁻(aq) → Cl₂(g) + 2e⁻', why: 'The solution contains Na⁺ and Cl⁻ ions from the salt, and H⁺ and OH⁻ ions from water. Sodium is more reactive than hydrogen, so hydrogen ions are discharged at the cathode. The solution is concentrated, so chloride ions are discharged at the anode, not hydroxide ions. The two equations need the same number of electrons, so the volumes should be equal. A little less chlorine is collected because chlorine is slightly soluble in water.' },
      h2so4: { c: 'H2', a: 'O2', ec: 2, ea: 4, lyte: 'dilute sulfuric acid (stays colourless)', cObs: 'bubbles of colourless gas', aObs: 'bubbles of colourless gas',
        cEq: '2H⁺(aq) + 2e⁻ → H₂(g)', aEq: '4OH⁻(aq) → O₂(g) + 2H₂O(l) + 4e⁻', why: 'The solution contains H⁺ and SO₄²⁻ ions from the acid, and H⁺ and OH⁻ ions from water. Hydrogen ions are discharged at the cathode. Sulfate ions are not discharged: hydroxide ions give oxygen at the anode. Four electrons give two molecules of hydrogen but only one molecule of oxygen, so the volume of hydrogen is twice the volume of oxygen.' },
      cuso4: { c: 'Cu', a: 'O2', ea: 4, lyte: 'aqueous copper(II) sulfate (the blue colour fades)', cObs: 'pink-brown solid coats the cathode; no gas', aObs: 'bubbles of colourless gas',
        cEq: 'Cu²⁺(aq) + 2e⁻ → Cu(s)', aEq: '4OH⁻(aq) → O₂(g) + 2H₂O(l) + 4e⁻', why: 'The solution contains Cu²⁺ and SO₄²⁻ ions from the salt, and H⁺ and OH⁻ ions from water. Copper is less reactive than hydrogen, so copper(II) ions are discharged at the cathode. Sulfate ions are not discharged: hydroxide ions give oxygen at the anode. The blue colour fades because copper(II) ions are removed from the solution and are not replaced.' },
      cucu: { c: 'Cu', a: 'Cu2', lyte: 'aqueous copper(II) sulfate (the blue colour does not change)', cObs: 'pink-brown solid coats the cathode, which gets thicker; no gas', aObs: 'the anode gets thinner and loses mass; no gas',
        cEq: 'Cu²⁺(aq) + 2e⁻ → Cu(s)', aEq: 'Cu(s) → Cu²⁺(aq) + 2e⁻', why: 'A copper anode is not inert. Copper atoms in the anode lose electrons and go into solution as copper(II) ions, so the anode loses mass. At the cathode the same number of copper(II) ions gain electrons and form copper, so the cathode gains the same mass. The concentration of copper(II) ions stays the same, so the blue colour does not change.' }
    };
    var lyte = 'h2so4', rods = 'carbon', I = 0.5, closed = false, heat = false, melt = 0, Q = 0, Qw = 0, vc = 0, va = 0, dep = 0, mTrue = 12.5, mBefore = null, shownMass = null, weighing = false,
      recorded = false, pred = null, eff = { c: 1, a: 1 }, lossK = 0.3, shownI = 0, autoStop = 0, tRun = 0, lastT = 0, wasOn = false;
    function key() { return lyte === 'cuso4' && rods === 'copper' ? 'cucu' : lyte; }
    function conducts() { return lyte !== 'pbbr2' || melt > 0.97; }
    function flowing() { return closed && conducts(); }
    function part2() { return key() === 'cucu'; }
    function fmtMass(m) { return m.toFixed(3); }

    /* ---------- stage ---------- */
    b.stageSize(640, 400);
    function rod(g, x, y, w, h, col) { A.rect(g, x - w / 2, y, w, h, col, 'rgba(255,255,255,.28)', 2); }
    function gasTube(g, x, v, liq, gasCol, right, on, n, t) {
      var ty = 92, tb = 328, tw = 40, tx = x - tw / 2, gy = ty + 4 + Math.min(TUBE, v) * 6, ys = 265.4, k;
      g.save(); g.beginPath(); g.moveTo(tx + 2, tb); g.lineTo(tx + 2, ty + 20); g.arc(x, ty + 20, tw / 2 - 2, Math.PI, 0); g.lineTo(tx + tw - 2, tb); g.closePath(); g.clip();
      if (gasCol && v > 0.05) { g.fillStyle = gasCol; g.fillRect(tx, ty, tw, gy - ty); }
      g.fillStyle = liq; g.fillRect(tx, gy, tw, ys - gy); g.restore();
      if (on && n) A.bubbles(g, x - 9, gy + 3, 18, 286 - gy, n, t);
      g.save(); g.strokeStyle = C.glass; g.lineWidth = 2; g.beginPath(); g.moveTo(tx, tb); g.lineTo(tx, ty + 20); g.arc(x, ty + 20, tw / 2, Math.PI, 0); g.lineTo(tx + tw, tb); g.stroke();
      g.strokeStyle = C.dim; g.lineWidth = 1; g.fillStyle = C.dim; g.font = '9px Inter, sans-serif'; g.textBaseline = 'middle'; g.textAlign = right ? 'left' : 'right';
      for (k = 5; k <= TUBE; k += 5) { var yy = ty + 4 + k * 6, ex = right ? tx + tw : tx; g.beginPath(); g.moveTo(ex, yy); g.lineTo(ex + (right ? -8 : 8), yy); g.stroke(); g.fillText(String(k), ex + (right ? 5 : -5), yy); }
      g.restore();
      A.label(g, 'cm³', right ? tx + tw + 5 : tx - 5, ty + 14, { size: 9, align: right ? 'left' : 'right' });
    }
    b.draw(function (g, t) {
      if (flowing()) { if (lastT) advance(Math.min(0.1, Math.max(0, t - lastT)) * 60); lastT = t; } else lastT = 0;
      var R = RES[key()], on = flowing(), w = on ? C.teal : C.ink, yT = 44, xL = 120, xR = 500, xa = 265, xc = 375, rc = ROD[rods][2], seen = Q > 30, kind = lyte === 'pbbr2' ? 'molten' : rods === 'copper' ? 'plates' : 'tubes';
      var blue = lyte === 'cuso4' ? 0.62 * (rods === 'copper' ? 1 : 1 - Math.min(0.72, Q / 520)) : 0, liq = lyte === 'cuso4' ? 'rgba(56,146,240,' + blue.toFixed(3) + ')' : 'rgba(150,200,245,.3)';
      /* circuit */
      A.line(g, [[xL, yT], [222, yT]], w); A.cell(g, 240, yT, 2); A.line(g, [[258, yT], [298, yT]], w); A.swtch(g, 310, yT, closed); A.line(g, [[322, yT], [367, yT]], w);
      A.gauge(g, 380, yT, 'A'); A.line(g, [[393, yT], [428, yT]], w); A.lamp(g, 440, yT, on); A.line(g, [[452, yT], [xR, yT]], w);
      A.label(g, 'd.c. supply', 240, 18, { align: 'center', size: 11 }); A.label(g, '+', 218, 30, { align: 'center', color: C.ink, bold: true, size: 13 }); A.label(g, '−', 262, 30, { align: 'center', color: C.ink, bold: true, size: 13 });
      A.label(g, 'switch ' + (closed ? '(on)' : '(off)'), 310, 18, { align: 'center', size: 11 }); A.label(g, 'ammeter', 380, 18, { align: 'center', size: 11 }); A.label(g, on ? 'lamp lit' : 'lamp', 440, 18, { align: 'center', size: 11, color: on ? C.gold : C.dim });
      A.meter(g, 536, 22, { label: 'AMMETER', value: shownI.toFixed(2), unit: 'A' });
      var an = ROD[rods][1] + ' anode (+)', ca = ROD[rods][1] + ' cathode (−)';
      if (kind === 'tubes') {
        A.line(g, [[xL, yT], [xL, 376], [xa, 376], [xa, 360]], w); A.line(g, [[xR, yT], [xR, 376], [xc, 376], [xc, 360]], w);
        A.beaker(g, 205, 250, 230, 100, { level: 0.9, liquid: liq });
        var d = dep > 0.004 ? Math.min(4, 1 + dep * 12) : 0;
        if (d) A.rect(g, xc - 5 - d, 288 - d, 10 + 2 * d, 62 + d, '#d0805a', null, 2);
        rod(g, xa, 288, 10, 74, rc); rod(g, xc, 288, 10, 74, rc);
        gasTube(g, xa, va, liq, R.a === 'Cl2' ? 'rgba(196,226,96,.4)' : null, false, on, R.ea ? (R.a === 'O2' ? 5 : 8) : 0, t);
        gasTube(g, xc, vc, liq, null, true, on, R.ec ? 9 : 0, t);
        A.label(g, an, xa - 12, 364, { align: 'right', size: 11, color: C.ink }); A.label(g, ca, xc + 12, 364, { size: 11, color: C.ink });
        A.label(g, 'gas: ' + va.toFixed(1) + ' cm³', xa - 46, 112, { align: 'right', color: C.teal }); A.label(g, 'gas: ' + vc.toFixed(1) + ' cm³', xc + 46, 112, { color: C.teal });
        if (seen) {
          A.label(g, R.ea ? (R.a === 'Cl2' ? 'pale yellow-green gas' : 'colourless gas') : 'no gas', xa - 46, 128, { align: 'right', size: 11 });
          A.label(g, R.ec ? 'colourless gas' : 'no gas', xc + 46, 128, { size: 11 });
          if (d) A.leader(g, 'pink-brown solid', xc + 68, 318, xc + 8, 318, { size: 11 });
          if (lyte === 'cuso4') A.label(g, 'blue colour\nfading', 320, 300, { align: 'center', size: 11 });
        }
        A.label(g, R.lyte.replace(/ \(.*/, ''), 320, 390, { align: 'center', size: 11 });
      } else if (kind === 'plates') {
        A.line(g, [[xL, yT], [xL, 84], [xa, 84], [xa, 118]], w); A.line(g, [[xR, yT], [xR, 84], [xc, 84], [xc, 118]], w);
        A.beaker(g, 205, 200, 230, 150, { level: 0.86, liquid: liq });
        var grow = Math.min(11, dep * 20), ok = part2();
        rod(g, xa, 118, 18 - (ok ? grow : 0), 212, rc);
        if (!weighing) { if (ok && grow > 0.3) A.rect(g, xc - 7 - grow / 2, 228, 14 + grow, 104, '#dc8a62', null, 2); rod(g, xc, 118, 14, 212, rc); }
        else { A.circle(g, xc, 118, 4, C.metal); A.label(g, 'cathode removed', xc + 10, 132, { size: 11 }); }
        A.label(g, an, xa - 16, 150, { align: 'right', size: 11, color: C.ink }); if (!weighing) A.label(g, ca, xc + 16, 150, { size: 11, color: C.ink });
        if (seen && ok) { A.label(g, 'getting thinner', xa - 16, 166, { align: 'right', size: 11 }); if (!weighing) A.label(g, 'pink-brown solid forming', xc + 16, 166, { size: 11 }); A.label(g, 'blue colour unchanged', 320, 366, { align: 'center', size: 11 }); }
        A.label(g, RES[lyte].lyte.replace(/ \(.*/, ''), 320, 386, { align: 'center', size: 11 });
        if (weighing || shownMass != null) {
          A.rect(g, 546, 332, 84, 14, C.metal, null, 3); A.line(g, [[552, 328], [624, 328]], C.ink, 2.4);
          if (weighing) { A.rect(g, 588 - 7 - grow / 2, 262, 14 + grow, 66, '#dc8a62', null, 2); rod(g, 588, 196, 14, 132, rc); }
          A.meter(g, 536, 110, { label: 'BALANCE', value: shownMass == null ? '' : fmtMass(shownMass), unit: 'g' });
          A.label(g, weighing ? 'cathode: washed, dried' : 'last reading', 588, 362, { align: 'center', size: 10 });
        }
      } else {
        A.line(g, [[xL, yT], [xL, 84], [295, 84], [295, 118]], w); A.line(g, [[xR, yT], [xR, 84], [345, 84], [345, 118]], w);
        A.label(g, 'in a fume cupboard', 20, 386, { size: 11 });
        A.line(g, [[252, 302], [388, 302]], C.metal, 3); A.line(g, [[262, 302], [246, 392]], C.metal, 2.4); A.line(g, [[378, 302], [394, 392]], C.metal, 2.4);
        A.bunsen(g, 320, 392, { on: heat, size: 1.8 + 0.08 * Math.sin(t * 12) });
        var cx = 268, cy = 226, cw = 104, ch = 74, top = cy + ch - (ch - 6) * 0.62;
        var sl = 14 * (top - cy) / ch;
        g.save(); g.beginPath(); g.moveTo(cx - 4 + sl, top); g.lineTo(cx + 10, cy + ch - 2); g.lineTo(cx + cw - 10, cy + ch - 2); g.lineTo(cx + cw + 4 - sl, top); g.closePath();
        g.fillStyle = 'rgba(236,238,240,' + (0.85 - 0.6 * melt).toFixed(3) + ')'; g.fill(); if (melt > 0.02) { g.fillStyle = 'rgba(226,196,150,' + (0.35 * melt).toFixed(3) + ')'; g.fill(); } g.restore();
        if (Q > 2) { A.circle(g, 354, cy + ch - 10, Math.min(8, 2 + Math.sqrt(Q) / 4), '#b9c2cc', '#e8edf2'); }
        rod(g, 295, 118, 10, 166, rc); rod(g, 345, 118, 10, 166, rc);
        if (Q > 2) { var hz = Math.min(0.5, Q / 240); for (var i = 0; i < 7; i++) { var ph = on ? (i * 0.31 + t * 0.35) % 1 : (i * 0.31) % 1; A.circle(g, 283 - ((i * 29) % 26) + 6, top - 6 - ph * 78, 5 + (i % 3) * 3, 'rgba(160,72,30,' + (hz * (1 - ph * 0.8)).toFixed(3) + ')'); } if (on) A.bubbles(g, 285, top + 2, 20, 32, 5, t); }
        g.save(); g.strokeStyle = '#d9dee5'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 6, cy); g.lineTo(cx + 8, cy + ch); g.lineTo(cx + cw - 8, cy + ch); g.lineTo(cx + cw + 6, cy); g.stroke(); g.restore();
        A.label(g, an, 283, 150, { align: 'right', size: 11, color: C.ink }); A.label(g, ca, 357, 150, { size: 11, color: C.ink });
        A.leader(g, melt > 0.97 ? 'molten lead(II) bromide' : melt > 0.03 ? 'lead(II) bromide melting' : 'solid lead(II) bromide (white)', 418, 258, 364, 268, { size: 11 });
        A.leader(g, 'crucible', 418, 290, 370, 292, { size: 11 }); if (heat) A.label(g, 'strong heat', 404, 382, { size: 11 });
        if (seen) { A.label(g, 'red-brown gas', 262, 196, { align: 'right', size: 11 }); A.leader(g, 'silvery liquid metal', 418, 318, 350, 296, { size: 11 }); }
      }
    });

    /* ---------- controls ---------- */
    b.control({ id: 'lyte', label: 'Electrolyte', type: 'select', value: lyte, options: [['pbbr2', 'molten lead(II) bromide'], ['nacl', 'concentrated aqueous sodium chloride'], ['h2so4', 'dilute sulfuric acid'], ['cuso4', 'aqueous copper(II) sulfate']], onChange: function (v) { lyte = v; fresh(); b.note(''); } });
    b.control({ id: 'rods', label: 'Electrodes', type: 'select', value: rods, options: [['carbon', 'carbon (graphite): inert'], ['platinum', 'platinum: inert'], ['copper', 'copper']], onChange: function (v) { rods = v; fresh(); b.note(v === 'copper' && lyte !== 'cuso4' ? 'In this lab copper electrodes are used only with aqueous copper(II) sulfate. Choose inert electrodes for this electrolyte.' : '', 'gold'); } });
    var popts = [['', 'choose…']].concat(['H2', 'O2', 'Cl2', 'Br2', 'Cu', 'Pb', 'Na', 'SO2', 'Cu2'].map(function (k) { return [k, PROD[k]]; }));
    var pc = b.control({ id: 'pc', label: 'I predict at the cathode (−)', type: 'select', value: '', options: popts });
    var pa = b.control({ id: 'pa', label: 'I predict at the anode (+)', type: 'select', value: '', options: popts });
    var cI = b.control({ id: 'cur', label: 'Current', type: 'range', min: 0.1, max: 1, step: 0.05, value: 0.5, unit: 'A', dp: 2, onChange: function (v) { I = v; } });
    var cRun = b.control({ id: 'run', label: 'Switch off after', type: 'select', value: 0, options: [[0, 'I will switch off myself'], [5, '5 min'], [10, '10 min'], [15, '15 min'], [20, '20 min'], [25, '25 min'], [30, '30 min']] });
    var cHeat = b.control({ id: 'heat', label: 'Heat the crucible with the Bunsen burner', type: 'toggle', value: false, onChange: function (v) {
      heat = v; var m0 = melt, m1 = v ? 1 : 0;
      b.tween(2600, function (k) { if (heat !== v) return; melt = m0 + (m1 - m0) * k; sync(); }, function () { if (heat === v && v && lyte === 'pbbr2' && !closed) b.note('The lead(II) bromide has melted. Its ions are now free to move.', 'ok'); });
    } });
    /* the lab clock: 1 s of real time is 1 min in the lab. It runs only while a current flows, and it stops exactly at the chosen time. */
    var clock = b.readout('Lab clock (1 s = 1 min)');
    function showClock() { var sec = Math.round(tRun); clock.set(Math.floor(sec / 60) + ' min ' + (sec % 60 < 10 ? '0' : '') + (sec % 60) + ' s'); }
    function advance(dt) {
      var R = RES[key()], end = Math.min(1800, autoStop || 1800), last = tRun + dt >= end - 1e-6;
      if (last) dt = Math.max(0, end - tRun);
      var q = I * dt, stick = I > 0.7 ? 1 - (I - 0.7) * lossK : 1;
      tRun += dt; Q += q; Qw += q;
      if (R.ec) vc = Q / (R.ec * FAR) * VM * eff.c;
      if (R.ea) va = Q / (R.ea * FAR) * VM * eff.a;
      if (R.c === 'Cu') { var dm = q / (2 * FAR) * AR * stick; dep += dm; mTrue += dm; }
      showClock();
      if (Math.max(vc, va) >= TUBE) { vc = Math.min(vc, TUBE); va = Math.min(va, TUBE); stop('A gas tube is full, so the supply has been switched off. Record the result.'); }
      else if (last) stop(autoStop && autoStop < 1800 ? 'Time is up: the supply has been switched off after ' + (autoStop / 60).toFixed(0) + ' min.' : 'The lab clock has reached 30 min, so the supply has been switched off.');
    }
    function stop(msg) { closed = false; sync(); if (msg) b.note(msg + (part2() && mBefore != null ? ' Now weigh the cathode.' : ''), 'gold'); }
    /* keeps the clock, the ammeter and the buttons in step with the state */
    function sync() {
      var on = flowing();
      if (on && !wasOn) shownI = I * (1 + b.noise(0.004));
      if (!on) shownI = 0;
      wasOn = on; b.animate(on); showClock();
      swBtn.textContent = closed ? 'Switch off' : 'Switch on';
      cI.disable(closed || Qw > 0); cRun.disable(closed); cHeat.disable(lyte !== 'pbbr2'); pc.disable(!!pred); pa.disable(!!pred);
      recBtn.disabled = closed || recorded || Q <= 0; weighBtn.disabled = !part2() || closed;
      weighBtn.textContent = mBefore == null ? 'Weigh the cathode' : 'Wash, dry and weigh the cathode';
    }
    function fresh() {
      closed = false; Q = 0; Qw = 0; vc = 0; va = 0; dep = 0; mBefore = null; shownMass = null; weighing = false; recorded = false; pred = null;
      mTrue = 11.6 + b.rand(0, 1.6); eff = { c: b.rand(0.975, 1), a: RES[key()].a === 'Cl2' ? b.rand(0.84, 0.92) : b.rand(0.95, 0.99) }; lossK = b.rand(0.25, 0.5);
      if (lyte !== 'pbbr2' && heat) { heat = false; melt = 0; cHeat.set(false); }
      tRun = 0; sync();
    }
    var swBtn = b.action('Switch on', function () {
      if (closed) { closed = false; sync(); b.note(part2() && mBefore != null ? 'Switched off after ' + (tRun / 60).toFixed(1) + ' min. Now wash, dry and weigh the cathode.' : Q > 0 ? 'Switched off. Record the result, or switch on again to run for longer.' : ''); return; }
      if (rods === 'copper' && lyte !== 'cuso4') { b.note('In this lab copper electrodes are used only with aqueous copper(II) sulfate. Choose inert electrodes for this electrolyte.', 'gold'); return; }
      if (!pred && (!pc() || !pa())) { b.note('Predict the product at each electrode before you switch on.', 'gold'); return; }
      if (cRun() && tRun >= cRun() * 60 - 0.001) { b.note('The clock has already passed ' + cRun() + ' min. Choose a longer time, or weigh the cathode to start a new timed run.', 'gold'); return; }
      if (!pred) pred = { c: pc(), a: pa() };
      weighing = false; closed = true; autoStop = cRun() * 60; b.note('');
      if (!conducts()) b.note('The lamp does not light and the ammeter reads zero. Solid lead(II) bromide does not conduct: its ions are held in a lattice and cannot move. Heat it until it melts.', 'bad');
      else if (part2() && mBefore == null) b.note('You have not weighed the cathode, so the mass of copper deposited in this run cannot be found. For Part 2, switch off and weigh the cathode first.', 'gold');
      else if (part2() && I > 0.7) b.note('With a large current the copper forms a loose deposit. Some of it falls off when the cathode is washed, so the mass gained is too low. In this cell keep the current at 0.70 A or less.', 'bad');
      sync();
    }, { gold: true, id: 'switch' });
    var recBtn = b.action('Record the result', function () {
      var R = RES[key()];
      if (Q < 40) { b.note('Too little has formed to be sure what the products are. Switch on again and run for longer.', 'gold'); return; }
      var okC = pred.c === R.c, okA = pred.a === R.a;
      b.record({ lyte: R.lyte, rods: ROD[rods][0], cath: cap(PROD[R.c]) + ': ' + R.cObs + (R.ec ? ', ' + vc.toFixed(1) + ' cm³ collected' : ''), an: (R.a === 'Cu2' ? 'Copper(II) ions go into solution' : cap(PROD[R.a])) + ': ' + R.aObs + (R.ea ? ', ' + va.toFixed(1) + ' cm³ collected' : ''), pred: 'cathode ' + (okC ? '✓' : '✗') + ', anode ' + (okA ? '✓' : '✗'), _e: key() });
      recorded = true; showEq(key()); sync();
      b.note(okC && okA ? 'Both predictions were correct. The half-equations are shown below the apparatus.' : 'Check your prediction. ' + (okC ? '' : 'At the cathode you predicted ' + PROD[pred.c] + ', but ' + PROD[R.c] + ' forms. ') + (okA ? '' : 'At the anode you predicted ' + PROD[pred.a] + ', but ' + (R.a === 'Cu2' ? 'the copper anode dissolves to form copper(II) ions' : PROD[R.a] + ' forms') + '. ') + 'Read the explanation below the apparatus.', okC && okA ? 'ok' : 'bad');
    }, { id: 'record' });
    function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
    var weighBtn = b.action('Weigh the cathode', function () {
      var m = Math.round((mTrue + b.noise(0.0012)) * 1000) / 1000;
      weighing = true; shownMass = m;
      if (mBefore == null || Qw <= 0) { mBefore = m; Qw = 0; tRun = 0; sync(); b.note('Mass of the clean, dry cathode = ' + fmtMass(m) + ' g. Switch on to put it back and start the timed run.', 'ok'); return; }
      var tMin = Math.round(tRun / 6) / 10, iAv = Math.round(Qw / tRun * 100) / 100;
      mass.push({ I: iAv, t: tMin, m1: mBefore, m2: m }); saveMass(); drawMass();
      b.note('Mass of the cathode after ' + tMin.toFixed(1) + ' min = ' + fmtMass(m) + ' g, a gain of ' + fmtMass(m - mBefore) + ' g. This reading is in the Part 2 table. The clock is back at zero and this mass is the starting mass for the next run.', 'ok');
      mBefore = m; Qw = 0; tRun = 0; sync();
    }, { id: 'weigh' });
    b.action('Set up fresh apparatus', function () { fresh(); b.note('Fresh electrolyte and clean electrodes. You can change your prediction.'); }, { id: 'fresh' });

    /* ---------- half-equations for the last recorded run ---------- */
    var eqBox = b.panel('Half-equations', 'left');
    function showEq(k) {
      var R = RES[k];
      eqBox.innerHTML = R ? '<p class="small" style="margin:0"><b>' + R.lyte.replace(/ \(.*/, '') + (k === 'cucu' ? ', copper electrodes' : k === 'cuso4' ? ', inert electrodes' : '') + '</b></p>' +
        '<p class="small" style="margin:0">At the cathode (−), reduction: <b class="lbMono">' + R.cEq + '</b></p><p class="small" style="margin:0">At the anode (+), oxidation: <b class="lbMono">' + R.aEq + '</b></p><p class="small muted" style="margin:0">' + R.why + '</p>'
        : '<p class="small muted" style="margin:0">Record the result of a run. The half-equation at each electrode, and the reason for each product, then appear here.</p>';
    }

    /* ---------- Part 1 table ---------- */
    b.table({ title: 'Part 1: products at the electrodes', columns: [
      { id: 'lyte', head: 'Electrolyte', text: true }, { id: 'rods', head: 'Electrodes', text: true }, { id: 'cath', head: 'At the cathode (−)', text: true }, { id: 'an', head: 'At the anode (+)', text: true }, { id: 'pred', head: 'My prediction' }
    ], empty: 'No results yet. Predict the products, switch on, then switch off and record the result.' });

    /* ---------- Part 2: mass of copper deposited (own table and graph) ---------- */
    var mass = [];
    try { mass = (JSON.parse(localStorage.getItem('ev_lab_v1') || '{}').rows || {})[MKEY] || []; } catch (e) { mass = []; }
    function saveMass() { try { var s = JSON.parse(localStorage.getItem('ev_lab_v1') || '{}'); s.rows = s.rows || {}; s.rows[MKEY] = mass.slice(0, 100); localStorage.setItem('ev_lab_v1', JSON.stringify(s)); } catch (e) {} }
    var p2 = b.panel('Part 2: mass of copper deposited', 'right');
    p2.innerHTML = '<p class="small muted" style="margin:0">Aqueous copper(II) sulfate with copper electrodes. Weigh the cathode, pass a steady current for a measured time, then wash, dry and weigh it again.</p>' +
      '<div class="lbScroll"><table class="lbTable" id="lb-mtable"></table></div>' +
      '<div class="lbControls"><label class="lbCtl"><span>Plot the mass against</span><select id="lb-mx"><option value="t">time (one line for each current)</option><option value="I">current (one line for each time)</option></select></label></div>' +
      '<canvas class="lbGraph" id="lb-mgraph" aria-label="Graph of mass of copper deposited"></canvas><p class="lbResult" id="lb-mresult"></p>' +
      '<div class="lbActions"><button type="button" class="btn sm" id="lb-mclear">Clear the Part 2 readings</button></div>';
    var mT = p2.querySelector('#lb-mtable'), mX = p2.querySelector('#lb-mx'), mG = p2.querySelector('#lb-mgraph'), mR = p2.querySelector('#lb-mresult');
    function drawMass() {
      var h = '<tr><th>Current I / A</th><th>Time t / min</th><th>Mass of cathode before / g</th><th>Mass of cathode after / g</th><th>Mass of copper deposited / g</th><th></th></tr>';
      mass.forEach(function (r, i) { h += '<tr><td>' + r.I.toFixed(2) + '</td><td>' + r.t.toFixed(1) + '</td><td>' + fmtMass(r.m1) + '</td><td>' + fmtMass(r.m2) + '</td><td>' + fmtMass(r.m2 - r.m1) + '</td><td><button type="button" class="x" data-mdel="' + i + '" aria-label="Delete this row" title="Delete this row">✕</button></td></tr>'; });
      if (!mass.length) h += '<tr><td colspan="6" class="muted" style="white-space:normal">No readings yet. Choose aqueous copper(II) sulfate and copper electrodes, then weigh the cathode before and after a timed run.</td></tr>';
      mT.innerHTML = h;
      var byT = mX.value === 't', names = [], by = {};
      mass.forEach(function (r) { var s = byT ? 'I = ' + r.I.toFixed(2) + ' A' : 't = ' + r.t.toFixed(1) + ' min'; if (!by[s]) { by[s] = { name: s, pts: [], k: byT ? r.I : r.t }; names.push(s); } by[s].pts.push({ x: byT ? r.t : r.I, y: r.m2 - r.m1 }); });
      var series = names.length ? names.map(function (n) { return by[n]; }) : [{ name: '', pts: [] }];
      var fits = L.plot(mG, series, { xLabel: byT ? 'time t / min' : 'current I / A', yLabel: 'mass of copper deposited / g', fit: 'origin' }), out = [];
      series.forEach(function (s, i) {
        var f = fits[i]; if (!f) return;
        var exp = byT ? s.k * 60 / (2 * FAR) * AR : s.k * 60 / (2 * FAR) * AR, diff = (f.m - exp) / exp * 100;
        out.push('For ' + s.name + ' the gradient is <b>' + b.sig(f.m, 3) + (byT ? ' g/min' : ' g/A') + '</b>. The value worked out from the charge that flowed is ' + b.sig(exp, 3) + (byT ? ' g/min' : ' g/A') + ', so your result is ' + Math.abs(diff).toFixed(1) + '% ' + (diff >= 0 ? 'above' : 'below') + ' it.');
      });
      mR.innerHTML = out.length ? 'The best-fit line is straight and passes through the origin, so the mass of copper deposited is directly proportional to the ' + (byT ? 'time' : 'current') + '. ' + out.join(' ') + (out.length > 1 && byT ? ' A larger current gives a steeper line: more charge flows each minute, so more copper(II) ions are discharged.' : '') :
        '<span class="muted">Take readings at two or more different ' + (byT ? 'times with the same current' : 'currents with the same time') + '. The best-fit line and its gradient then appear here.</span>';
    }
    mX.addEventListener('change', drawMass);
    mT.addEventListener('click', function (e) { var x = e.target.closest('[data-mdel]'); if (x) { mass.splice(parseInt(x.getAttribute('data-mdel'), 10), 1); saveMass(); drawMass(); } });
    p2.querySelector('#lb-mclear').addEventListener('click', function () { mass = []; saveMass(); drawMass(); });

    b.questions([
      { q: 'Solid lead(II) bromide does not conduct electricity but molten lead(II) bromide does. Explain why.', a: 'In the solid the ions are held in fixed positions in the lattice and cannot move. When the solid melts the ions are free to move to the electrodes and carry the current.', marks: 2 },
      { q: 'In the electrolysis of dilute sulfuric acid, the volume of hydrogen is twice the volume of oxygen. Use the half-equations to explain this.', a: 'Cathode: 2H⁺ + 2e⁻ → H₂. Anode: 4OH⁻ → O₂ + 2H₂O + 4e⁻. The same number of electrons passes through both electrodes. Four electrons form two molecules of hydrogen but only one molecule of oxygen, so twice as many moles, and twice the volume, of hydrogen are formed.', marks: 3 },
      { q: 'Aqueous copper(II) sulfate is electrolysed with carbon electrodes and then with copper electrodes. Explain why the blue colour fades in the first experiment but not in the second.', a: 'With carbon electrodes copper(II) ions are discharged at the cathode and are not replaced, so their concentration falls and the colour fades. With copper electrodes the anode dissolves, Cu → Cu²⁺ + 2e⁻, and replaces the copper(II) ions as fast as they are removed at the cathode, so the concentration stays the same.', marks: 3 },
      { q: 'State two things you would do to measure the mass of copper deposited on the cathode accurately.', a: 'Any two: wash the cathode with distilled water and then propanone and let it dry before weighing; do not rub or scrape the deposit; use a small current so that the copper sticks to the cathode; keep the current constant with a variable resistor; use a balance that reads to 0.01 g or better.', marks: 2 }
    ]);

    /* ---------- start and reset ---------- */
    (function restore() { var rs = b.rows(), last = rs[rs.length - 1]; showEq(last && RES[last._e] ? last._e : null); })();
    fresh(); drawMass();
    b.onReset(function () { mass = []; saveMass(); drawMass(); pc.set(''); pa.set(''); showEq(null); fresh(); b.note(''); });
    b.redraw();
  }
});
})();
