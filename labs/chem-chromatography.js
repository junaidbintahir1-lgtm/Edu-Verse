/* EduVerse lab: paper chromatography. The student draws the baseline, spots the samples, chooses the solvent and its
   depth, runs the chromatogram, then measures each spot and the solvent front with a ruler and works out Rf values.
   The Rf values below belong to this simulation's paper and solvents only: Rf always depends on the solvent and the paper. */
(function () {
"use strict";
var L = window.EVLab;

/* each dye: colour name, colour on the paper, Rf in each solvent (0 = insoluble, stays on the baseline) */
var DYES = {
  Y: { name: 'yellow', col: '#e0b400', rf: { water: 0.62, ethanol: 0.20 } },
  R: { name: 'red', col: '#d22b3c', rf: { water: 0.38, ethanol: 0.33 } },
  B: { name: 'blue', col: '#1f6fd6', rf: { water: 0.81, ethanol: 0.56 } },
  O: { name: 'orange', col: '#ee7a12', rf: { water: 0.50, ethanol: 0.27 } },
  V: { name: 'violet', col: '#8a3fc0', rf: { water: 0.22, ethanol: 0.72 } },
  N: { name: 'dark blue', col: '#1b2a6b', rf: { water: 0, ethanol: 0.45 } },
  P: { name: 'pink', col: '#d0409a', rf: { water: 0, ethanol: 0.86 } }
};
var SAMPLES = [
  { id: 'ink', name: 'Black ink', code: 'Ink', colName: 'black', col: '#151515', dyes: ['V', 'Y', 'B'] },
  { id: 'grn', name: 'Green food colouring', code: 'Grn', colName: 'green', col: '#1d8a3c', dyes: ['Y', 'B'] },
  { id: 'brn', name: 'Brown food colouring', code: 'Brn', colName: 'brown', col: '#6a3d1c', dyes: ['R', 'Y', 'B'] },
  { id: 'mkr', name: 'Black permanent marker ink', code: 'Mkr', colName: 'black', col: '#101014', dyes: ['N', 'P'] },
  { id: 'y', name: 'Yellow dye E102', code: 'Y', colName: 'yellow', col: DYES.Y.col, dyes: ['Y'], known: true },
  { id: 'r', name: 'Red dye E129', code: 'R', colName: 'red', col: DYES.R.col, dyes: ['R'], known: true },
  { id: 'b', name: 'Blue dye E133', code: 'B', colName: 'blue', col: DYES.B.col, dyes: ['B'], known: true },
  { id: 'o', name: 'Orange dye E110', code: 'O', colName: 'orange', col: DYES.O.col, dyes: ['O'], known: true }
];
function sample(id) { return SAMPLES.filter(function (s) { return s.id === id; })[0]; }
/* k: how fast the solvent soaks up the paper (height² = k × time, in cm² per second) */
var SOLV = { water: { k: 0.111, liquid: 'rgba(90,170,255,.32)' }, ethanol: { k: 0.085, liquid: 'rgba(200,230,255,.22)' } };

L.add({
  id: 'chem-chromatography',
  title: 'Paper chromatography',
  papers: 'Practical and Alternative to Practical papers',
  aim: 'Separate the dyes in inks and food colourings by paper chromatography, measure the Rf value of each spot, and use the Rf values to identify the dyes in a mixture.',
  theory: 'The solvent moves up the paper and carries the dyes with it. A dye that is more soluble in the solvent travels further, so a mixture separates into spots. <b>R<sub>f</sub> = distance moved by the substance ÷ distance moved by the solvent front</b>, both measured from the baseline. In the same solvent, on the same paper, a substance always has the same R<sub>f</sub> value.',
  apparatus: ['chromatography paper', 'pencil and ruler', 'beaker with a lid', 'wooden splint and paper clip to hold the paper', 'capillary tubes for spotting', 'solvents: water and ethanol', 'black ink, food colourings and four known dyes'],
  method: [
    'Draw the baseline across the paper in pencil, 2.0 cm from the bottom.',
    'Spot the samples on the baseline, one at a time. Put the known dyes on the same paper as the mixtures you want to identify.',
    'Choose the solvent and its depth in the beaker. The solvent level must be below the baseline. Put a lid on the beaker.',
    'Lower the paper into the solvent and watch the solvent front rise.',
    'Take the paper out before the solvent front reaches the top, and mark the solvent front in pencil straight away.',
    'For each spot, read the ruler at the centre of the spot and at the solvent front. Both distances are measured from the baseline. Record them.',
    'Calculate Rf for each spot and compare the spots from each mixture with the known dyes.'
  ],
  safety: [
    'Ethanol is flammable. Keep it away from naked flames and keep the lid on the beaker.',
    'Keep each spot small. Let it dry before adding more of the sample to the same spot.',
    'Measure to the centre of each spot, and measure every distance from the baseline, not from the bottom of the paper.',
    'Mark the solvent front as soon as the paper comes out. The solvent dries quickly and the front then cannot be seen.',
    'Handle the paper by its edges so that it stays clean.'
  ],
  setup: function (b) {
    var C = b.col, A = b.art, S = 26, PW = 187, PH = 338, XIN = 72, XOUT = 404, YB = 404, BASE = 2, TOP = 12.3, MAXL = 6;
    var LX = [0.85, 1.95, 3.05, 4.15, 5.25, 6.35], YBASE = YB - BASE * S, PENCIL = '#77736a', st;
    function fresh() { return { phase: 'setup', base: '', lanes: [], slide: 0, wash: 0, spoilt: '', F: 0, abs: 0, spots: [], solvent: 'water', depth: 1, lid: false }; }
    st = fresh();
    function r1(v) { return Math.round(v * 10) / 10; }
    function dist(c) { return Math.max(0, Math.min(c.rf * c.f, 0.97) * st.F); }
    b.stageSize(640, 436);

    var cPen = b.control({ id: 'pen', label: 'Draw the baseline with', type: 'select', options: [['pencil', 'A pencil'], ['pen', 'A blue ink pen']], value: 'pencil' });
    var cSam = b.control({ id: 'sample', label: 'Sample to spot', type: 'select', options: SAMPLES.map(function (s) { return [s.id, s.name]; }), value: 'ink' });
    var cSolv = b.control({ id: 'solvent', label: 'Solvent', type: 'select', options: [['water', 'Water'], ['ethanol', 'Ethanol']], value: 'water' });
    var cDepth = b.control({ id: 'depth', label: 'Depth of solvent in the beaker', type: 'range', min: 0.5, max: 3, step: 0.5, value: 1, unit: 'cm', dp: 1 });
    var cLid = b.control({ id: 'lid', label: 'Put a lid on the beaker', type: 'toggle', value: false });
    var cSel = b.control({ id: 'spotsel', label: 'Spot to measure', type: 'select', options: [['', 'Run a chromatogram first']], value: '' });

    /* ---------- drawing ---------- */
    function spot(g, x, y, rx, ry, col, a, outer) { if (a <= 0.01) return; g.save(); g.globalAlpha = outer * Math.min(1, a); g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 6.2832); g.fill(); g.restore(); }
    function paper(g, x, alpha) {
      if (alpha <= 0.01) return;
      var F = st.F, yf, i;
      g.save(); g.globalAlpha = alpha;
      A.rect(g, x, YB - PH, PW, PH, '#f2eedf');
      if (st.phase === 'run' && st.abs > 0) {
        yf = YB - st.abs * S; A.rect(g, x, yf, PW, YB - yf, 'rgba(96,128,160,.24)');
        g.strokeStyle = 'rgba(70,100,140,.7)'; g.lineWidth = 1.2; g.beginPath();
        for (i = 0; i <= PW; i += 6) { var wy = yf + (st.lid ? 0 : 3 * Math.sin(i / 17 + st.abs)); if (i) g.lineTo(x + i, wy); else g.moveTo(x, wy); }
        g.stroke();
      }
      if (st.base === 'pen') {
        var sm = Math.min(1, F / 1.5), hgt = 0.8 * F * S;
        if (hgt > 1) { var gr = g.createLinearGradient(0, YBASE, 0, YBASE - hgt); gr.addColorStop(0, 'rgba(34,51,170,.18)'); gr.addColorStop(0.75, 'rgba(34,51,170,.5)'); gr.addColorStop(1, 'rgba(34,51,170,0)'); g.fillStyle = gr; g.fillRect(x + 8, YBASE - hgt, PW - 16, hgt); }
        A.line(g, [[x + 8, YBASE], [x + PW - 8, YBASE]], 'rgba(34,51,170,' + (1 - 0.75 * sm) + ')', 1.8);
      } else if (st.base) A.line(g, [[x + 8, YBASE], [x + PW - 8, YBASE]], PENCIL, 1.5);
      st.lanes.forEach(function (ln, n) {
        var cx = x + LX[n] * S, k = Math.min(1, F / 1.2), still = false;
        A.label(g, ln.s.code, cx, YBASE + 13, { align: 'center', size: 9, color: '#5f5a50' });
        if (st.spoilt === 'wash') { spot(g, cx, YBASE + 10 * st.wash, 5.5 + 5 * st.wash, 5.5 + 9 * st.wash, ln.s.col, 1 - st.wash, alpha); return; }
        if (!ln.comps || F <= 0) { spot(g, cx, YBASE, 5.5, 5.5, ln.s.col, 1, alpha); return; }
        ln.comps.forEach(function (c) { if (c.rf <= 0) { still = true; return; } spot(g, cx, YBASE - dist(c) * S, 6, 6 + 3 * c.rf * Math.min(1, F / 8), DYES[c.dye].col, ln.comps.length > 1 ? 0.3 + 0.7 * k : 1, alpha); });
        if (still) spot(g, cx, YBASE, 5.5, 5.5, ln.s.col, 1, alpha); else if (ln.comps.length > 1) spot(g, cx, YBASE, 5.5, 5.5, ln.s.col, 1 - k, alpha);
      });
      if (st.phase === 'done') { yf = YBASE - F * S; A.line(g, [[x + 6, yf], [x + PW - 6, yf]], PENCIL, 1.5); }
      g.restore();
    }
    function ruler(g, x) {
      var top = YBASE - 11 * S - 8, bot = YBASE + 12, i;
      A.rect(g, x, top, 28, bot - top, 'rgba(240,200,120,.16)', C.wood);
      g.save(); g.strokeStyle = C.ink; g.fillStyle = C.ink; g.lineWidth = 1; g.font = '9px Inter, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
      for (i = 0; i <= 110; i++) { var y = YBASE - i * S / 10, len = i % 10 === 0 ? 9 : i % 5 === 0 ? 6 : 3.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + len, y); g.stroke(); if (i % 10 === 0) g.fillText(String(i / 10), x + 12, y); }
      g.restore();
    }
    function legend(g, x, y, title) {
      if (!st.lanes.length) return;
      A.label(g, title, x, y, { color: C.ink, size: 11 });
      st.lanes.forEach(function (ln, n) { A.label(g, ln.s.code, x, y + 17 + n * 15, { color: C.gold, size: 11 }); A.label(g, ln.s.name, x + 30, y + 17 + n * 15, { size: 11 }); });
    }
    b.draw(function (g) {
      var solv = st.phase === 'setup' ? cSolv() : st.solvent, depth = st.phase === 'setup' ? cDepth() : st.depth, lid = st.phase === 'setup' ? cLid() : st.lid;
      if (st.phase === 'done') {
        paper(g, XIN, 1);
        A.label(g, 'chromatogram, left to dry', XIN + PW / 2, 46, { align: 'center', size: 11 });
        if (st.spoilt) { A.label(g, 'This chromatogram cannot be used.', 300, 150, { color: C.bad, size: 13 }); A.label(g, 'Start a new sheet of paper.', 300, 172, { size: 12 }); legend(g, 300, 220, 'Spots, left to right'); return; }
        var yf = YBASE - st.F * S, s = st.spots[cSel()];
        ruler(g, XIN + PW + 6);
        A.label(g, 'ruler / cm', XIN + PW + 8, YBASE + 26, { size: 11 });
        A.label(g, 'solvent\nfront', XIN - 6, yf - 6, { align: 'right', size: 10 });
        A.label(g, 'baseline', XIN - 6, YBASE, { align: 'right', size: 10 });
        A.line(g, [[XIN + PW - 6, yf], [XIN + PW + 6, yf]], C.teal, 1.2, [3, 3]);
        if (s) {
          var ln = st.lanes[s.lane], cx = XIN + LX[s.lane] * S, cy = YBASE - s.d * S;
          A.circle(g, cx, cy, 11, null, C.gold); A.line(g, [[cx + 11, cy], [XIN + PW + 6, cy]], C.gold, 1.2, [3, 3]);
          A.zoom(g, 386, 78, { value: s.d, minor: 0.1, major: 1, unit: 'cm', title: 'Spot centre', color: C.gold, w: 116, h: 200 });
          A.zoom(g, 512, 78, { value: st.F, minor: 0.1, major: 1, unit: 'cm', title: 'Solvent front', w: 116, h: 200 });
          A.label(g, 'The ruler, magnified. Its zero is on the baseline.', 507, 46, { align: 'center', size: 11 });
          A.label(g, 'Measuring: ' + ln.s.name + ', spot ' + s.n, 507, 294, { align: 'center', size: 11, color: C.gold });
        }
        legend(g, 386, 318, 'Spots, left to right');
        return;
      }
      /* the beaker, with the paper inside it once it has been lowered */
      paper(g, XIN, st.slide);
      A.beaker(g, 50, 62, 232, 348, { level: (depth * S + 4) / 342, liquid: SOLV[solv].liquid, label: 'beaker with ' + solv + ', ' + depth.toFixed(1) + ' cm deep' });
      if (st.wash > 0) A.rect(g, 52, YB - depth * S, 228, depth * S + 3, 'rgba(70,45,90,' + (0.45 * st.wash).toFixed(3) + ')');
      if (st.slide > 0.5) { A.rect(g, 38, 66, 256, 5, C.wood, null, 2); A.rect(g, XIN + PW / 2 - 7, 62, 14, 14, null, C.metal, 2); }
      if (lid) A.rect(g, 42, 52, 248, 6, 'rgba(200,228,255,.35)', C.glass, 3);
      if (st.phase === 'setup') {
        paper(g, XOUT, 1);
        A.label(g, 'chromatography paper', XOUT + PW / 2, 52, { align: 'center', size: 11 });
        if (lid) A.leader(g, 'lid', 312, 40, 284, 54, { size: 11 });
        if (st.base) { A.line(g, [[XOUT - 10, YB], [XOUT - 10, YBASE]], C.dim, 1); A.line(g, [[XOUT - 14, YB], [XOUT - 6, YB]], C.dim, 1); A.line(g, [[XOUT - 14, YBASE], [XOUT - 6, YBASE]], C.dim, 1); A.label(g, '2.0 cm', XOUT - 16, (YB + YBASE) / 2, { align: 'right', size: 10 }); A.label(g, 'baseline', XOUT - 16, YBASE - 12, { align: 'right', size: 10 }); }
        else A.label(g, 'no baseline yet', XOUT + PW / 2, YBASE, { align: 'center', size: 11, color: '#8a857a' });
        return;
      }
      var yFront = YB - st.abs * S;
      if (lid) A.leader(g, 'lid', 312, 40, 284, 54, { size: 11 }); else A.label(g, 'no lid', 312, 40, { size: 11, color: C.gold });
      A.leader(g, 'splint and clip', 312, 84, 294, 69, { size: 11 });
      A.leader(g, 'paper', 312, 120, XIN + PW, 120, { size: 11 });
      if (st.abs > 0 && yFront < YBASE - 18) A.leader(g, 'solvent front', 312, yFront, XIN + PW, yFront, { size: 11, color: C.teal });
      A.leader(g, 'baseline', 312, YBASE, XIN + PW, YBASE, { size: 11 });
      legend(g, 420, 150, 'Spots, left to right');
    });

    /* ---------- the steps ---------- */
    function fillSel() { cSel.el.innerHTML = st.spots.length ? st.spots.map(function (s, i) { return '<option value="' + i + '">' + s.opt + '</option>'; }).join('') : '<option value="">Run a chromatogram first</option>'; }
    function sync() {
      var s = st.phase === 'setup', noSpot = !s || !st.base || st.lanes.length >= MAXL, noRead = st.phase !== 'done' || !!st.spoilt || !st.spots.length;
      cPen.disable(!s || !!st.base); bBase.disabled = !s || !!st.base;
      cSam.disable(noSpot); bSpot.disabled = noSpot;
      cSolv.disable(!s); cDepth.disable(!s); cLid.disable(!s);
      bRun.disabled = !s || !st.base || !st.lanes.length; bStop.disabled = st.phase !== 'run';
      cSel.disable(noRead); bRec.disabled = noRead;
    }
    var bBase = b.action('Draw the baseline', function () {
      st.base = cPen();
      b.note(st.base === 'pencil' ? 'Baseline drawn in pencil, 2.0 cm from the bottom of the paper. Pencil is used because it is insoluble in the solvent, so the line stays where it is. Now spot your samples on the line.' : 'Baseline drawn in blue ink, 2.0 cm from the bottom of the paper. Now spot your samples on the line.', st.base === 'pencil' ? 'ok' : '');
      sync();
    }, { gold: true, id: 'base' });
    var bSpot = b.action('Spot the sample on the baseline', function () {
      var s = sample(cSam());
      if (st.lanes.some(function (ln) { return ln.s === s; })) { b.note(s.name + ' is already on this paper. Choose a different sample.', 'gold'); return; }
      st.lanes.push({ s: s, comps: null });
      b.note('Spot ' + st.lanes.length + ' of up to ' + MAXL + ': ' + s.name + ', labelled “' + s.code + '” in pencil under the baseline. A small, concentrated spot gives the clearest separation.' + (st.lanes.length >= MAXL ? ' The baseline is now full.' : ''));
      sync();
    }, { id: 'spot' });
    var T = b.timer({ label: 'Time', speed: 60, max: 3600, onTick: function (t) {
      if (st.phase !== 'run') return;
      var k = SOLV[st.solvent].k * (st.lid ? 1 : st.solvent === 'ethanol' ? 0.55 : 0.8);
      st.abs = Math.min(TOP, st.depth + Math.sqrt(k * t)); st.F = Math.max(0, st.abs - BASE);
      if (st.base === 'pen' && !st.spoilt && st.F > 0.6) { st.spoilt = 'pen'; b.note('The ink in the baseline is soluble in the solvent. It is moving up the paper and mixing with your spots. A pencil line would not move, because pencil is insoluble in the solvent. Take the paper out and start again with a pencil baseline.', 'bad'); }
      if (st.abs >= TOP) { T.pause(); if (!st.spoilt) { st.spoilt = 'top'; b.note('The solvent front has reached the top of the paper. You can no longer mark how far the solvent moved, so Rf values cannot be calculated. Take the paper out earlier next time.', 'bad'); } }
    } });
    var bRun = b.action('Lower the paper into the solvent', function () {
      var me = st, sd;
      st.phase = 'run'; st.solvent = cSolv(); st.depth = cDepth(); st.lid = cLid();
      sd = st.lid ? 0.008 : st.solvent === 'ethanol' ? 0.045 : 0.03;
      st.lanes.forEach(function (ln) { ln.comps = ln.s.dyes.map(function (d) { return { dye: d, rf: DYES[d].rf[me.solvent], f: 1 + b.noise(sd) }; }).sort(function (p, q) { return p.rf - q.rf; }); });
      b.note('');
      /* the kit drops a tween started inside another tween's callback, so the next step runs on the next tick */
      b.tween(700, function (k) { if (st === me) me.slide = k; }, function () { setTimeout(function () {
        if (st !== me) return;
        if (me.depth >= BASE) {
          me.spoilt = 'wash'; b.tween(3000, function (k) { if (st === me) me.wash = k; });
          b.note('The solvent level is ' + (me.depth > BASE ? 'above' : 'level with') + ' the baseline, so the spots are dissolving straight into the solvent in the beaker and washing off the paper. The baseline must be above the solvent level. Take the paper out and start again with less solvent.', 'bad');
        } else if (!me.lid) b.note('There is no lid on the beaker. Solvent evaporates from the paper as it rises, so the front moves slowly and unevenly and the Rf values will be less reliable.' + (me.solvent === 'ethanol' ? ' Ethanol vapour is also flammable.' : ''), 'gold');
        else b.note('The solvent is soaking up the paper. Take the paper out before the solvent front reaches the top.');
        T.start(); b.redraw();
      }, 0); });
      sync();
    }, { id: 'run' });
    var bStop = b.action('Take the paper out and mark the solvent front', function () {
      if (st.slide < 1) return;
      if (!st.spoilt && st.F <= 0.3) { b.note('The solvent has not moved past the baseline yet. Wait for it to carry the dyes up the paper.', 'gold'); return; }
      T.pause(); st.phase = 'done'; st.spots = [];
      if (!st.spoilt) st.lanes.forEach(function (ln, lane) {
        var list = [], rest = ln.comps.filter(function (c) { return c.rf <= 0; }).length;
        if (rest) list.push({ d: 0, colName: ln.s.colName });
        ln.comps.forEach(function (c) { if (c.rf > 0) list.push({ d: dist(c), colName: DYES[c.dye].name }); });
        list.forEach(function (p, i) { st.spots.push({ lane: lane, sid: ln.s.id, n: i + 1, of: list.length, d: p.d, colName: p.colName, label: ln.s.name + ', spot ' + (i + 1) + ' (' + p.colName + '), in ' + st.solvent, opt: ln.s.name + ': spot ' + (i + 1) + (list.length > 1 ? (i ? i === list.length - 1 ? ' (highest)' : '' : ' (lowest)') : '') }); });
      });
      fillSel();
      if (st.spoilt === 'wash') b.note('The spots washed off into the solvent, so there is nothing to measure. Start a new sheet of paper and keep the solvent level below the baseline.', 'bad');
      else if (st.spoilt === 'pen') b.note('The ink baseline has run up the paper and covered the spots, so this chromatogram cannot be used. Start a new sheet of paper and draw the baseline in pencil.', 'bad');
      else if (st.spoilt === 'top') b.note('The solvent ran off the top of the paper, so the distance moved by the solvent is not known. Start a new sheet of paper and stop the run earlier.', 'bad');
      else if (st.F < 4) b.note('Solvent front marked in pencil. It moved only ' + st.F.toFixed(1) + ' cm, so the spots have hardly separated and the short distances give a large percentage error. Let the solvent rise further next time.', 'gold');
      else b.note('Solvent front marked in pencil straight away, before the solvent dries. Choose each spot in turn, read the ruler at the centre of the spot and at the solvent front, and record the readings.', 'ok');
      sync();
    }, { id: 'stop' });
    var bRec = b.action('Record this spot', function () {
      var s = st.spots[cSel()]; if (!s) return;
      b.record({ spot: s.label, solvent: st.solvent, ds: r1(s.d), df: r1(st.F), sid: s.sid, n: s.n, of: s.of, colour: s.colName });
    }, { gold: true, id: 'record' });
    function newPaper() { st = fresh(); T.reset(); fillSel(); b.note(''); sync(); }
    b.action('Start a new sheet of paper', newPaper, { id: 'new' });
    b.onReset(newPaper);

    /* ---------- results ---------- */
    b.table({ columns: [
      { id: 'spot', head: 'Spot', text: true },
      { id: 'ds', head: 'Spot moved / cm', dp: 1, read: { tol: 0.1, hint: 'Read the ruler at the centre of the spot, to the nearest 0.1 cm. Each small division is 0.1 cm.' } },
      { id: 'df', head: 'Solvent moved / cm', dp: 1, read: { tol: 0.1, hint: 'Read the ruler at the pencil mark for the solvent front, to the nearest 0.1 cm.' } },
      { id: 'rf', head: 'Rf', dp: 2, calc: function (r) { return r.ds / r.df; } }
    ], empty: 'No readings yet. Run a chromatogram, then choose a spot and record its distance and the distance moved by the solvent.' });
    function joinAnd(list) { return list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1]; }
    b.conclusion(function (rows) {
      var by = {}, order = [], html = [];
      rows.forEach(function (r) {
        if (!sample(r.sid) || !isFinite(r.rf)) return;
        if (!by[r.solvent]) { by[r.solvent] = {}; order.push(r.solvent); }
        var g = by[r.solvent][r.sid] = by[r.solvent][r.sid] || { of: r.of || 1, spots: {} }, p = g.spots[r.n] = g.spots[r.n] || { sum: 0, cnt: 0, colour: r.colour };
        p.sum += r.rf; p.cnt++;
      });
      if (!order.length) return '<span class="muted">Record the spots from a mixture and from the known dyes run in the same solvent. The dyes in the mixture are then worked out here from your R<sub>f</sub> values.</span>';
      order.forEach(function (sv) {
        var grp = by[sv], known = [], lines = [];
        SAMPLES.forEach(function (s) { if (s.known && grp[s.id] && grp[s.id].spots[1]) known.push({ s: s, rf: grp[s.id].spots[1].sum / grp[s.id].spots[1].cnt }); });
        SAMPLES.forEach(function (s) {
          var g = grp[s.id]; if (!g) return;
          var ns = Object.keys(g.spots).map(Number).sort(function (p, q) { return p - q; }), found = [], extra = 0, parts = [], h = '<strong>' + s.name + '</strong>: ';
          if (s.known) { lines.push(h + 'one spot, R<sub>f</sub> = <b>' + (g.spots[1].sum / g.spots[1].cnt).toFixed(2) + '</b>. A single spot is the result expected for a pure substance.'); return; }
          ns.forEach(function (n) {
            var p = g.spots[n], rf = p.sum / p.cnt, same = known.filter(function (k) { return k.s.colName === p.colour; })[0], txt = 'The ' + p.colour + ' spot (R<sub>f</sub> <b>' + rf.toFixed(2) + '</b>) ';
            if (rf < 0.03) parts.push('The ' + p.colour + ' spot stayed on the baseline (R<sub>f</sub> <b>0.00</b>), so this ink is insoluble in ' + sv + '. A different solvent is needed to separate it.');
            else if (same && Math.abs(same.rf - rf) <= 0.05) { parts.push(txt + 'matches ' + same.s.name + ' (R<sub>f</sub> ' + same.rf.toFixed(2) + ').'); found.push(same.s.name); }
            else if (same) { parts.push(txt + 'is the same colour as ' + same.s.name + ', but the R<sub>f</sub> values differ (' + rf.toFixed(2) + ' and ' + same.rf.toFixed(2) + '), so the match is not reliable. Check your readings, and use a lid so that the solvent does not evaporate from the paper.'); extra++; }
            else { parts.push(txt + (known.length ? 'matches none of the known dyes you have measured.' : 'cannot be identified yet.')); extra++; }
          });
          if (g.of > 1) h += g.of + ' spots, so it is a mixture of at least ' + g.of + ' dyes. ';
          h += parts.join(' ');
          if (ns.length < g.of) h += ' You have measured ' + ns.length + ' of its ' + g.of + ' spots. Measure the others too.';
          else if (found.length) h += ' It contains <strong>' + joinAnd(found) + '</strong>' + (extra ? ', with ' + (extra === 1 ? 'one other dye' : extra + ' other dyes') + ' not yet identified' : '') + '.';
          lines.push(h);
        });
        if (!known.length) lines.push('<span class="muted">Now measure the known dyes run in ' + sv + '. A spot is identified when its colour and its R<sub>f</sub> value both match a known dye.</span>');
        html.push('<strong>In ' + sv + '</strong><br>' + lines.join('<br>'));
      });
      return html.join('<br><br>') + '<br><br><span class="muted">Compare R<sub>f</sub> values only within the same solvent. A dye has a different R<sub>f</sub> value in each solvent.</span>';
    });
    b.questions([
      { q: 'Why is the baseline drawn in pencil and not in ink?', a: 'Pencil (graphite) is insoluble in the solvent, so the line does not move. Ink is a mixture of soluble dyes. It would dissolve, move up the paper with the solvent and mix with the spots.', marks: 2 },
      { q: 'Why must the baseline be above the level of the solvent at the start?', a: 'If the spots are below the solvent level, the dyes dissolve into the solvent in the beaker and wash off the paper. They are then not carried up the paper, so no chromatogram is formed.', marks: 2 },
      { q: 'Why is a lid put on the beaker?', a: 'The lid stops the solvent evaporating, so the air in the beaker stays saturated with solvent vapour. The solvent then rises evenly up the paper and does not dry out before it reaches the top. With a flammable solvent such as ethanol the lid also keeps the vapour in.', marks: 2 },
      { q: 'Amino acids are colourless. How can their spots be seen on a chromatogram, and how are they then identified?', a: 'Dry the paper and spray it with a locating agent. The locating agent reacts with the colourless substances to give coloured spots. Measure the Rf value of each spot and compare it with the Rf values of known amino acids run in the same solvent.', marks: 3 }
    ]);
    sync();
  }
});
})();
