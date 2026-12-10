/* EduVerse lab: the principle of moments. A metre rule is balanced on a pivot at its 50.0 cm mark. The student hangs
   a known weight on the left and moves a second weight on the right until the rule is horizontal, then compares the
   two moments. In Part B the second weight is unknown and is found from the gradient of d1 against d2. */
(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'phys-moments',
  title: 'Principle of moments',
  papers: { o: 'Practical and Alternative to Practical papers' },
  aim: 'Test the principle of moments for a balanced metre rule, then use it to find an unknown weight.',
  theory: 'Moment of a force = force × perpendicular distance from the pivot. Principle of moments: when an object is balanced (in equilibrium), the total clockwise moment about the pivot equals the total anticlockwise moment about the same pivot. Here that means W1 × d1 = W2 × d2.',
  apparatus: ['metre rule', 'pivot (a triangular block) on a raised stand', 'weights of 1.0 N, 2.0 N, 3.0 N and 4.0 N, each on a loop of thread', 'unknown weight X on a loop of thread'],
  method: [
    'The rule balances on the pivot at the 50.0 cm mark. Its weight acts at this mark, so the weight of the rule has no moment about the pivot.',
    'Part A (known weights). Choose the weight W1 and its distance d1 to the left of the pivot. Choose the weight W2.',
    'Move W2 along the right-hand side (drag it, or use the arrow buttons) until the rule is horizontal. Read the position of its thread on the rule from the magnified view.',
    'Record the readings. The table works out d2 = position of W2 − 50.0 cm, the anticlockwise moment W1 × d1 and the clockwise moment W2 × d2.',
    'Repeat for at least three different sets of weights and distances. Compare the two moments each time.',
    'Part B (unknown X). Change to Part B to hang the unknown weight X on the right in place of W2. Keep W1 the same and balance the rule for five different values of d1, recording each time.',
    'The graph shows d1 against d2. Because W1 × d1 = X × d2, it is a straight line through the origin with gradient X ÷ W1, so X = gradient × W1. Exam papers often ask for the unknown weight from a gradient like this, because the best-fit line averages all the readings.'
  ],
  safety: ['Before adding any weights, check that the rule balances on the pivot at the 50.0 cm mark.', 'Measure each distance from the pivot, not from the end of the rule.', 'Read the scale at the centre of the thread, looking at right angles to the rule to avoid parallax error.', 'Keep both weights well away from the pivot: a 1 mm error matters more when the distance is small.', 'Keep the weights close to the bench and keep your feet clear in case a weight slips off the rule.'],
  setup: function (b) {
    var C = b.col, A = b.art, PIV = 50, X0 = 50, SC = 5.4, PX = X0 + PIV * SC, PY = 194, BY = 354, XW = 1.70, DEG = Math.PI / 180;
    var task = 'test', w1 = 2, d1 = 30, w2 = 3, p2 = 80, err = {}, off = 0, ang = 0, tgt = 0, lastT = 0, drag = false;
    /* the weights are not exactly their marked values, and a thread never sits exactly where intended */
    function mk() { [1, 2, 3, 4].forEach(function (w) { err[w] = 1 + b.noise(0.008); }); }
    function slip() { off = b.noise(0.05); }
    function W2() { return task === 'x' ? XW : w2 * err[w2]; }
    function net() { return W2() * (p2 - PIV - off) - w1 * err[w1] * d1; }   /* positive = clockwise */
    function bal() { return Math.abs(net()) <= 0.12 * W2(); }
    function name() { return task === 'x' ? 'X' : 'W2'; }
    function update() {
      var nt = net(), ok = bal();
      tgt = ok ? 0 : (nt > 0 ? 1 : -1) * Math.min(6, 0.9 + 0.15 * Math.abs(nt)) * DEG;
      rState.set(ok ? 'Balanced' : nt > 0 ? 'Tips clockwise' : 'Tips anticlockwise');
      if (ok) b.note('The rule is horizontal, so it is balanced. Read the position of ' + name() + ' on the rule and record the readings.', 'ok');
      else if (p2 >= 99 && nt < 0) b.note(name() + ' is at the end of the rule and the left-hand side is still down. ' + (task === 'x' ? 'Move W1 nearer to the pivot, or use a smaller W1.' : 'Use a larger W2, or move W1 nearer to the pivot.'), 'gold');
      else if (p2 <= 54 && nt > 0) b.note(name() + ' is as close to the pivot as it can go and the right-hand side is still down. Move W1 further from the pivot, or use a ' + (task === 'x' ? 'larger W1.' : 'smaller W2.'), 'gold');
      else b.note('');
      lastT = 0; b.animate(true);
    }
    function setP2(v) { p2 = Math.max(54, Math.min(99, Math.round(v * 10) / 10)); update(); }
    /* a magnified piece of the rule, centred on the thread at v cm */
    function hzoom(g, x, y, w, h, v, title) {
      var px = 100, k, k0 = Math.ceil((v - w / 2 / px) * 10 - 1e-6), k1 = Math.floor((v + w / 2 / px) * 10 + 1e-6), tx, big;
      A.rect(g, x, y, w, h, '#0d1117', C.rim, 8);
      g.save(); g.beginPath(); g.rect(x + 1, y + 1, w - 2, h - 2); g.clip();
      g.font = '13px "JetBrains Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'top'; g.strokeStyle = C.ink; g.fillStyle = C.ink;
      for (k = k0; k <= k1; k++) { tx = x + w / 2 + (k / 10 - v) * px; big = k % 10 === 0; g.lineWidth = big ? 1.4 : 1; g.beginPath(); g.moveTo(tx, y + 6); g.lineTo(tx, y + 6 + (big ? 28 : k % 5 === 0 ? 20 : 12)); g.stroke(); if (big && tx > x + 14 && tx < x + w - 14) g.fillText(String(k / 10), tx, y + 46); }
      g.strokeStyle = C.teal; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x + w / 2, y + 3); g.lineTo(x + w / 2, y + 40); g.stroke();
      g.restore();
      A.label(g, title, x + w / 2, y - 9, { align: 'center', size: 11 });
    }
    function dim(g, xa, xb, text) { var m = (xa + xb) / 2, y = -33; A.arrow(g, m, y, xa, y, C.dim, 1); A.arrow(g, m, y, xb, y, C.dim, 1); A.line(g, [[xa, y - 5], [xa, y + 5]], C.dim, 1); A.line(g, [[xb, y - 5], [xb, y + 5]], C.dim, 1); A.label(g, text, m, y - 10, { align: 'center', color: C.ink, size: 11 }); }

    b.stageSize(640, 386);
    var rState = b.readout('The metre rule');
    var cTask = b.control({ id: 'task', label: 'Part of the experiment', type: 'select', options: [['test', 'Part A: known weights'], ['x', 'Part B: unknown X']], value: 'test', onChange: function (v) { task = v; cW2.disable(task === 'x'); slip(); update(); } });
    var cW1 = b.control({ id: 'w1', label: 'Weight W1 (left)', type: 'select', options: [[1, '1.0 N'], [2, '2.0 N'], [3, '3.0 N'], [4, '4.0 N']], value: 2, onChange: function (v) { w1 = v; slip(); update(); } });
    var cD1 = b.control({ id: 'd1', label: 'Distance d1 of W1 from the pivot', type: 'range', min: 5, max: 40, step: 0.5, value: 30, unit: 'cm', dp: 1, onChange: function (v) { d1 = v; slip(); update(); } });
    var cW2 = b.control({ id: 'w2', label: 'Weight W2 (right)', type: 'select', options: [[1, '1.0 N'], [2, '2.0 N'], [3, '3.0 N'], [4, '4.0 N']], value: 3, onChange: function (v) { w2 = v; slip(); update(); } });

    b.draw(function (g, t) {
      var dt = lastT ? Math.min(0.05, t - lastT) : 0; lastT = t;
      ang += (tgt - ang) * Math.min(1, dt * 9);
      if (Math.abs(tgt - ang) < 0.0004) { ang = tgt; b.animate(false); }
      var ok = bal(), nt = net(), cs = Math.cos(ang), sn = Math.sin(ang), x1 = -d1 * SC, x2 = (p2 - PIV) * SC, nm = name();
      function hang(xr, h, label, sub, col) { var hx = PX + xr * cs, hy = PY + xr * sn; A.line(g, [[hx, hy], [hx, hy + 44]], C.ink, 1.2); A.block(g, hx - 17, hy + 44, 34, h, col, label); A.label(g, sub, hx, hy + 44 + h + 11, { align: 'center', size: 11, color: C.ink }); }
      /* bench, stand and pivot */
      A.line(g, [[20, BY], [620, BY]], C.faint, 1);
      A.rect(g, PX - 30, BY - 6, 60, 6, C.metal); A.rect(g, PX - 4, PY + 24, 8, BY - 30 - PY, C.metal);
      g.save(); g.fillStyle = C.gold; g.beginPath(); g.moveTo(PX, PY); g.lineTo(PX - 13, PY + 25); g.lineTo(PX + 13, PY + 25); g.closePath(); g.fill(); g.restore();
      A.leader(g, 'pivot at the 50.0 cm mark', PX + 40, BY - 16, PX + 8, PY + 20, { size: 11 });
      /* level marks at each end, to judge when the rule is horizontal */
      A.line(g, [[X0 - 34, PY - 10], [X0 - 6, PY - 10]], C.teal, 1, [3, 3]); A.line(g, [[X0 + 100 * SC + 6, PY - 10], [X0 + 100 * SC + 34, PY - 10]], C.teal, 1, [3, 3]);
      A.label(g, 'level', X0 - 20, PY - 22, { align: 'center', size: 10, color: C.teal }); A.label(g, 'level', X0 + 100 * SC + 20, PY - 22, { align: 'center', size: 10, color: C.teal });
      /* the rule turns about the pivot */
      g.save(); g.translate(PX, PY); g.rotate(ang);
      A.ruler(g, -PIV * SC, -20, 100 * SC, { max: 100, major: 10, minor: 1 });
      A.label(g, 'metre rule / cm', -PIV * SC + 2, 11, { size: 11 });
      A.line(g, [[x1, -21], [x1, 0]], C.ink, 1.4); A.line(g, [[x2, -21], [x2, 0]], C.teal, 1.6);
      dim(g, x1, 0, 'd1'); dim(g, 0, x2, 'd2');
      g.restore();
      hang(x1, 14 + 7 * w1, 'W1', w1.toFixed(1) + ' N', C.metal);
      hang(x2, task === 'x' ? 28 : 14 + 7 * w2, nm, task === 'x' ? 'unknown' : w2.toFixed(1) + ' N', task === 'x' ? C.gold : C.metal);
      A.line(g, [[PX + x2 * cs + 20 * sn, PY + x2 * sn - 20 * cs], [480, 104]], C.faint, 1, [3, 4]);
      hzoom(g, 340, 36, 280, 68, p2, 'Thread of ' + nm + ' on the rule / cm');
      A.label(g, ok ? 'Balanced: the rule is horizontal' : 'Not balanced: the ' + (nt > 0 ? 'right' : 'left') + '-hand side goes down', 20, 26, { color: ok ? C.ok : C.bad, bold: true, size: 13 });
      A.label(g, 'Drag ' + nm + ' along the rule, or use the arrow buttons.', 20, 46, { size: 11 });
      A.label(g, 'anticlockwise moment = W1 × d1', 170, BY + 17, { align: 'center', size: 11 });
      A.label(g, 'clockwise moment = ' + nm + ' × d2', 470, BY + 17, { align: 'center', size: 11 });
    });
    b.onPointer(function (x, y, kind) {
      if (kind === 'down') drag = Math.abs(x - (PX + (p2 - PIV) * SC * Math.cos(ang))) < 30 && y > PY - 30 && y < BY;
      else if (kind === 'drag' && drag) setP2((x - X0) / SC);
      else if (kind === 'up') drag = false;
    });

    b.action('← 1 cm', function () { setP2(p2 - 1); }, { id: 'l10' });
    b.action('← 1 mm', function () { setP2(p2 - 0.1); }, { id: 'l1' });
    b.action('1 mm →', function () { setP2(p2 + 0.1); }, { id: 'r1' });
    b.action('1 cm →', function () { setP2(p2 + 1); }, { id: 'r10' });
    b.action('Record the readings', function () {
      if (!bal()) { b.note('The rule is not balanced. Move ' + name() + ' until the rule is horizontal, then record. The moments are only equal when the rule is balanced.', 'bad'); return; }
      b.record({ w1: w1, d1: d1, w2: task === 'x' ? 'X' : w2, p2: p2, ser: w1.toFixed(1) + ' N' });
    }, { gold: true, id: 'record' });

    b.table({ columns: [
      { id: 'w1', head: 'W1 / N', dp: 1 }, { id: 'd1', head: 'd1 / cm', dp: 1 }, { id: 'w2', head: 'W2 / N', dp: 1 },
      { id: 'p2', head: 'W2 position / cm', dp: 1, read: { tol: 0.1, hint: 'Each small division is 1 mm (0.1 cm). In the magnified view, read the mark that the thread lies on.' } },
      { id: 'd2', head: 'd2 / cm', dp: 1, calc: function (r) { return r.p2 - PIV; } },
      { id: 'acw', head: 'W1 × d1 / N cm', dp: 1, calc: function (r) { return r.w1 * r.d1; } },
      { id: 'cw', head: 'W2 × d2 / N cm', dp: 1, calc: function (r) { return r.w2 === 'X' ? NaN : r.w2 * (r.p2 - PIV); } }
    ], empty: 'No readings yet. Balance the rule, then record the readings.' });
    b.graph({ title: 'Part B: graph of d1 against d2 for the unknown weight X', x: 'd2', y: 'd1', xLabel: 'distance d2 of X from the pivot / cm', yLabel: 'distance d1 of W1 / cm', fit: 'origin', series: 'ser', seriesLabel: 'W1 = ', filter: function (r) { return r.w2 === 'X'; } });
    b.conclusion(function (rows) {
      var ra = rows.filter(function (r) { return r.w2 !== 'X' && isFinite(r.cw) && r.cw > 0; }), rb = rows.filter(function (r) { return r.w2 === 'X'; }), h = '', by = {}, xs = [];
      if (ra.length) {
        var sum = 0, mx = 0; ra.forEach(function (r) { var p = Math.abs(r.acw - r.cw) / ((r.acw + r.cw) / 2) * 100; sum += p; if (p > mx) mx = p; });
        h = 'Part A: in your ' + ra.length + ' balanced reading' + (ra.length === 1 ? '' : 's') + ', the anticlockwise moment W1 × d1 and the clockwise moment W2 × d2 differ by <b>' + (sum / ra.length).toFixed(1) + '%</b> on average (largest difference ' + mx.toFixed(1) + '%). ' +
          (mx < 2 ? 'Within the accuracy of the readings the two moments are equal, as the principle of moments predicts.' : 'The two moments agree to within a few per cent, which supports the principle of moments. The differences come from weights that are not exactly their marked values and from reading the position of the thread, which matters most when a weight is close to the pivot.') +
          (ra.length < 3 ? ' Take at least three readings with different weights and distances before you draw a conclusion.' : '');
      } else h = '<span class="muted">Part A: balance the rule and record at least three readings. The comparison of the two moments then appears here.</span>';
      rb.forEach(function (r) { (by[r.w1] = by[r.w1] || []).push({ x: r.d2, y: r.d1 }); });
      Object.keys(by).forEach(function (w) { var kinds = {}, f; by[w].forEach(function (p) { kinds[p.x.toFixed(1)] = 1; }); if (Object.keys(kinds).length < 3) return; f = b.linfit(by[w], true); if (f) xs.push({ w: parseFloat(w), m: f.m, x: f.m * parseFloat(w) }); });
      h += '<br><br>';
      if (!xs.length) return h + '<span class="muted">Part B: with X on the right, record balance readings for at least three different distances d1 (five is better), keeping W1 the same. Your value of X then appears here.</span>';
      var mean = 0; xs.forEach(function (o) { mean += o.x / xs.length; });
      h += 'Part B: ' + xs.map(function (o) { return 'with W1 = ' + o.w.toFixed(1) + ' N the gradient of d1 against d2 is <b>' + o.m.toFixed(3) + '</b>'; }).join('; ') + '. Because W1 × d1 = X × d2, the gradient is X ÷ W1, so X = gradient × W1 = <b>' + xs.map(function (o) { return o.x.toFixed(2) + ' N'; }).join(', ') + '</b>' + (xs.length > 1 ? ' (mean <b>' + mean.toFixed(2) + ' N</b>)' : '') + '.';
      var diff = (mean - XW) / XW * 100;
      return h + ' Weighed on a balance, X is 1.70 N: your value ' + (Math.abs(diff) < 0.05 ? 'agrees with it.' : 'is ' + Math.abs(diff).toFixed(1) + '% ' + (diff > 0 ? 'above' : 'below') + ' it.');
    });
    b.questions([
      { q: 'State the principle of moments.', a: 'For an object in equilibrium (balanced), the sum of the clockwise moments about any point equals the sum of the anticlockwise moments about the same point.', marks: 2 },
      { q: 'Explain why the weight of the rule does not appear in the calculation when the pivot is at the 50.0 cm mark.', a: 'The weight of a uniform rule acts at its centre of gravity, which is at the 50.0 cm mark. The pivot is at this point, so the distance from the pivot is zero and the weight of the rule has no moment about the pivot.', marks: 2 },
      { q: 'A 2.0 N weight hangs 30.0 cm from the pivot. How far from the pivot, on the other side, must a 3.0 N weight hang to balance the rule?', a: 'Clockwise moment = anticlockwise moment, so 3.0 × d = 2.0 × 30.0 = 60 N cm. d = 60 ÷ 3.0 = 20.0 cm.', marks: 2 },
      { q: 'Suggest two reasons why the two moments are not exactly equal in a real experiment.', a: 'Any two from: it is hard to judge exactly when the rule is horizontal; the thread has thickness, so its position on the scale is uncertain by about 1 mm; the rule may not be uniform, so its centre of gravity is not exactly at the 50.0 cm mark; the weights are not exactly the values marked on them.', marks: 2 }
    ]);
    b.onReset(function () { task = 'test'; w1 = 2; d1 = 30; w2 = 3; p2 = 80; cTask.set('test'); cW1.set(2); cD1.set(30); cW2.set(3); cW2.disable(false); mk(); slip(); ang = 0; update(); });
    mk(); slip(); update();
  }
});
})();
