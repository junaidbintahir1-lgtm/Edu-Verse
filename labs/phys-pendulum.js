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
  method: ['Set the length of the pendulum. The length is measured from the point of support to the centre of the bob.', 'Pull the bob aside through a small angle (about 10°) and release it.', 'Start the stopwatch as the bob passes the centre marker. Count the oscillations and stop the stopwatch as the bob passes the marker, in the same direction, at the end of the last one.', 'Record the time and repeat for at least five different lengths.', 'Work out the period T and T², then plot T² against L.'],
  safety: ['Keep the angle of swing small, below about 10°.', 'Time at least 10 oscillations to reduce the effect of reaction time.', 'Count "0" as you start the stopwatch, not "1".', 'View the bob at eye level against the centre marker to avoid parallax error.'],
  setup: function (b) {
    var G = 9.81, TH0 = 10 * Math.PI / 180, TAU = 150, len = 0.5, swinging = false, t0 = 0, C = b.col, A = b.art;
    b.stageSize(640, 400);
    var cLen = b.control({ id: 'len', label: 'Length of pendulum', type: 'range', min: 0.2, max: 1, step: 0.05, value: 0.5, unit: 'm', onChange: function (v) { len = v; hold(); } });
    var cN = b.control({ id: 'n', label: 'Oscillations to time', type: 'select', options: [[5, '5'], [10, '10'], [20, '20']], value: 10 });
    var cHelp = b.control({ id: 'helper', label: 'Count the oscillations for me', type: 'toggle', value: false });
    function period() { return 2 * Math.PI * Math.sqrt(len / G); }
    b.draw(function (g, t) {
      var px = 330, py = 34, Lp = len * 320, dt = swinging ? t - t0 : 0;
      var th = TH0 * Math.exp(-dt / TAU) * Math.cos(Math.sqrt(G / len) * dt), bx = px + Lp * Math.sin(th), by = py + Lp * Math.cos(th);
      A.ruler(g, 110, py, 320, { vertical: true, max: 100, major: 10, minor: 1 });
      A.label(g, 'metre rule / cm', 120, py + 334, { align: 'center', size: 11 });
      A.rect(g, px - 80, py - 12, 160, 9, C.metal); A.rect(g, px - 5, py - 4, 10, 6, C.wood);
      A.line(g, [[px, py + 6], [px, py + Lp + 34]], C.teal, 1, [4, 5]);
      g.fillStyle = C.teal; g.beginPath(); g.moveTo(px, py + Lp + 22); g.lineTo(px - 6, py + Lp + 34); g.lineTo(px + 6, py + Lp + 34); g.closePath(); g.fill();
      A.label(g, 'centre marker', px + 12, py + Lp + 30, { color: C.teal });
      A.line(g, [[px, py], [bx, by]], C.ink, 1.4); A.circle(g, bx, by, 11, C.gold);
      if (!swinging) A.label(g, 'held at 10°, ready to release', bx + 18, by - 14);
      if (cHelp() && swinging && sw.running()) A.label(g, 'Oscillations since you started timing: ' + Math.floor(sw.t() / period() + 0.02), 440, 24, { color: C.ink });
    });
    var rel = b.action('Release the bob', function (bt) { if (swinging) { hold(); return; } swinging = true; t0 = performance.now() / 1000; bt.textContent = 'Catch the bob'; b.animate(true); }, { gold: true, id: 'release' });
    var rec = b.action('Record this reading', function (bt) { b.record({ L: len, N: cN(), t: sw.t() }); sw.reset(); bt.disabled = true; }, { id: 'record' });
    rec.disabled = true;
    var sw = b.stopwatch({ hint: 'Start as the bob passes the centre marker. Stop as it passes the marker again, in the same direction, at the end of your last oscillation.', onStop: function (t) { rec.disabled = !(t > 0); } });
    function hold() { swinging = false; b.animate(false); rel.textContent = 'Release the bob'; sw.reset(); rec.disabled = true; b.redraw(); }
    b.table({ columns: [
      { id: 'L', head: 'Length L / m', dp: 2 }, { id: 'N', head: 'Oscillations', dp: 0 }, { id: 't', head: 'Time t / s', dp: 2 },
      { id: 'T', head: 'Period T / s', dp: 3, calc: function (r) { return r.t / r.N; } }, { id: 'T2', head: 'T² / s²', dp: 3, calc: function (r) { return Math.pow(r.t / r.N, 2); } }
    ], empty: 'No readings yet. Release the bob, time your oscillations, then record the reading.' });
    b.graph({ title: 'Graph of T² against length', x: 'L', y: 'T2', xLabel: 'length L / m', yLabel: 'T² / s²', fit: 'linear' });
    b.conclusion(function (rows, fit) {
      if (!fit) return '<span class="muted">Record readings at three or more different lengths. The best-fit line and your value of g then appear here.</span>';
      var g = 4 * Math.PI * Math.PI / fit.m, diff = (g - G) / G * 100;
      return 'Gradient of the best-fit line = <b>' + fit.m.toFixed(2) + ' s² m⁻¹</b>, so g = 4π² ÷ gradient = <b>' + g.toFixed(2) + ' m s⁻²</b>. That is ' + Math.abs(diff).toFixed(1) + '% ' + (diff >= 0 ? 'above' : 'below') + ' the accepted 9.81 m s⁻².';
    });
    b.questions(b.level === 'a' ? [
      { q: 'Why does timing 20 oscillations give a smaller percentage uncertainty in T than timing one?', a: 'The absolute uncertainty in the timing (mostly reaction time, about 0.2 s) is the same whatever is timed. Dividing by 20 makes the uncertainty in T twenty times smaller, so the percentage uncertainty is much smaller.', marks: 2 },
      { q: 'The line does not pass exactly through the origin. Suggest a reason.', a: 'A systematic error in the length, for example measuring to the top or bottom of the bob and not to its centre, shifts every point by the same amount and gives an intercept.', marks: 2 },
      { q: 'How would you find the percentage uncertainty in g from your graph?', a: 'Draw the worst acceptable line through the error bars, find its gradient, and use (best gradient − worst gradient) ÷ best gradient × 100%. The percentage uncertainty in g equals that of the gradient.', marks: 3 }
    ] : [
      { q: 'Why time 10 oscillations instead of one?', a: 'Reaction time adds about the same error to every timing. Over 10 oscillations that error is a much smaller fraction of the reading, so the period is more accurate.', marks: 2 },
      { q: 'Why plot T² against length, not T against length?', a: 'T² is proportional to L, so the graph is a straight line through the origin. A straight line is easy to draw and its gradient, 4π²/g, gives g.', marks: 2 },
      { q: 'State two ways to make the timing more accurate.', a: 'Use a centre marker (fiducial marker) and start and stop as the bob passes it; time more oscillations; repeat each timing and take the average.', marks: 2 }
    ]);
    b.onReset(hold);
  }
});
})();
