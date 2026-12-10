/* EduVerse lab: reaction time by the ruler-drop test. A metre rule is released after a random delay and falls in real
   time (d = ½gt², g = 9.8 m/s², drawn at 2 pixels per cm). The student catches it with a click, a tap or the space bar,
   reads the distance fallen on the rule and the table converts it to a reaction time with t = √(2d ÷ g).
   A metre rule is used because reactions through a screen are a little slower than with a real rule. */
(function () {
"use strict";
var L = window.EVLab, actx = null;
/* one audio context for the page: it can only start after the student has pressed something */
function audio() { if (actx) return actx; var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; try { actx = new AC(); } catch (e) { actx = null; } return actx; }
function unlock() { var a = audio(), p = null; if (a && a.state !== 'running' && a.resume) { try { p = a.resume(); if (p && p.catch) p.catch(function () {}); } catch (e) { p = null; } } return p; }
function beep() {
  var a = audio(); if (!a || a.state !== 'running') return false;
  try {
    var o = a.createOscillator(), v = a.createGain(), t = a.currentTime;
    o.type = 'sine'; o.frequency.value = 880; v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(0.4, t + 0.008); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
    o.connect(v); v.connect(a.destination); o.start(t); o.stop(t + 0.22); return true;
  } catch (e) { return false; }
}
/* the delay, in ms, between starting the beep and hearing it, where the browser can tell us */
function latency() { var l = actx ? (actx.outputLatency || 0) + (actx.baseLatency || 0) : 0; return isFinite(l) && l > 0 ? Math.min(l, 0.3) * 1000 : 0; }

L.add({
  id: 'bio-reaction',
  title: 'Reaction time',
  papers: { o: 'Practical and Alternative to Practical papers' },
  aim: 'Measure your reaction time with the ruler-drop test, see whether it improves with practice, and investigate how the hand used, the type of stimulus or a distraction changes it.',
  theory: 'The rule falls freely from rest, so the distance it falls is d = ½gt². Rearranging gives the reaction time t = √(2d ÷ g), with d in metres and g = 9.8 m/s². Catching the rule is a voluntary action: impulses pass from a receptor along a sensory neurone to the brain, through relay neurones, and along a motor neurone to the muscles of the hand.',
  apparatus: ['metre rule', 'a partner to release the rule', 'a table to rest your arm on', 'a conversion table (distance to reaction time) or a calculator', 'for the sound test: a screen to hide the rule and a sound made as the rule is released (here, a beep)'],
  method: [
    'Choose the test condition. Start with the standard test: use the hand you write with and watch the rule.',
    'Press “Get ready”. Your partner holds the metre rule so that the 0 cm mark is level with the top of your finger and thumb, and lets go after a random delay of 1 to 4 s.',
    'Catch the rule as soon as it starts to fall: click or tap the stage, or press the space bar.',
    'Read the distance fallen on the magnified scale at the catch line and record it. The table converts the distance into your reaction time.',
    'Take 10 tries. A false start or a miss does not count.',
    'Change one thing only (the hand, the stimulus or a distraction), take 10 more tries and compare the means and the ranges.'
  ],
  safety: [
    'Start every try in the same way: arm resting on the table, finger and thumb the same distance apart, 0 cm mark level with the top of the finger.',
    'Do not guess when the rule will fall. A catch made before you could have reacted does not count.',
    'Use the same device and the same way of catching (mouse, touch screen or space bar) for every try, because each adds its own small delay.',
    'For the sound test, check the volume first with “Test the beep”. Wireless speakers and earphones add a delay.',
    'Do the test when you are rested, and take a short break if your results start to get worse.'
  ],
  setup: function (b) {
    var C = b.col, A = b.art, SKIN = '#e2b991', G = 980 /* cm/s² */, LEN = 100, S = 2, END = 7 /* blank end of the rule, in pixels */, RX = 170, HY = 236, TRIES = 10;
    var COND = {
      base: { label: 'Standard test', opt: 'Standard: writing hand, by sight' },
      other: { label: 'Other hand', opt: 'Other hand, by sight' },
      sound: { label: 'Sound stimulus', opt: 'Sound: listen for a beep' },
      distract: { label: 'With a distraction', opt: 'Distraction: do a sum as you wait' }
    }, ORDER = ['base', 'other', 'sound', 'distract'];
    var NOSOUND = 'This browser cannot play the beep, so the sound test cannot be done here. Use one of the other conditions.';
    var BLOCKED = 'The beep could not be played because the browser is blocking sound. Press “Test the beep”, check that the sound is on, then try again, or choose another condition.';
    var phase = 'idle', trial = null, timer = 0, saved = false, tEnd = 0, tDown = 0, nRows = 0, inCalc = false, bReady = null, bCatch = null, bRec = null;

    var cCond = b.control({ id: 'cond', label: 'Test condition', type: 'select', value: 'base', options: ORDER.map(function (c) { return [c, COND[c].opt]; }),
      onChange: function () { if (phase === 'armed' || phase === 'falling' || phase === 'answer') return; phase = 'idle'; trial = null; saved = false; b.note(hintFor(cCond())); ui(); } });

    function hintFor(c) {
      return c === 'other' ? 'Use the hand you do not write with for every try in this set, and keep everything else the same.'
        : c === 'sound' ? 'A screen will hide the rule. You will hear a beep at the moment the rule is released. Press “Test the beep” first to check the sound.'
        : c === 'distract' ? 'A sum will appear when you press “Get ready”. Work it out in your head while you wait for the rule, and catch the rule as usual. You will be asked for the answer.'
        : 'Use the hand you write with and watch the rule.';
    }
    function mine(c) { return b.rows().filter(function (r) { return r.cond === c; }); }
    function runMean(r) {
      if (inCalc) return NaN;
      var s = 0, n = 0; inCalc = true;
      try { b.rows().forEach(function (x) { if (x.cond === r.cond && +x.k <= +r.k && isFinite(x.t)) { s += x.t; n++; } }); } finally { inCalc = false; }
      return n ? s / n : NaN;
    }
    b.table({ columns: [
      { id: 'cl', head: 'Condition', text: true },
      { id: 'k', head: 'Try', dp: 0 },
      { id: 'd', head: 'Distance fallen d / cm', dp: 1, read: { tol: 0.1, hint: 'The numbers on the rule are centimetres and each small division is 0.1 cm. Read the scale at the teal catch line.' } },
      { id: 't', head: 'Reaction time t / s', dp: 3, calc: function (r) { return Math.sqrt(2 * parseFloat(r.d) / G); } },
      { id: 'rm', head: 'Running mean of t / s', dp: 3, calc: runMean }
    ], empty: 'No catches yet. Press “Get ready”, catch the rule when it falls, then record the distance.' });
    nRows = b.rows().length;

    function ui() {
      if (!bRec) return;
      var busy = phase === 'armed' || phase === 'falling' || phase === 'answer';
      bReady.disabled = busy; bCatch.disabled = !(phase === 'armed' || phase === 'falling'); bRec.disabled = !(phase === 'caught' && trial && !saved);
      cCond.disable(busy);
    }
    function makeSum() {
      var x = Math.floor(b.rand(13, 49)), y = Math.floor(b.rand(13, 49)), z = Math.floor(b.rand(6, 29)), ans = x + y + z;
      var opts = [ans, ans + (Math.random() < 0.5 ? 10 : -10), ans + (Math.random() < 0.5 ? 2 : -2)].sort(function () { return Math.random() - 0.5; });
      return { text: x + ' + ' + y + ' + ' + z, ans: ans, opts: opts };
    }
    function arm(bt) {
      var c = cCond();
      if (phase === 'armed' || phase === 'falling' || phase === 'answer' || performance.now() - tEnd < 400) return;
      if (mine(c).length >= TRIES) { b.note('You already have ' + TRIES + ' tries for this condition. Choose another condition to compare with it, or delete rows from the table to repeat them.', 'gold'); return; }
      if (c === 'sound') { if (!audio()) { b.note(NOSOUND, 'bad'); return; } unlock(); }
      trial = { cond: c, d: 0, t0: 0, sum: c === 'distract' ? makeSum() : null };
      phase = 'armed'; saved = false;
      clearTimeout(timer); timer = setTimeout(release, b.rand(1000, 4000));
      if (bt && bt.blur) bt.blur();
      b.note(c === 'sound' ? 'The rule is hidden behind the screen. Listen for the beep and catch the rule at once.' : c === 'distract' ? 'Work out the sum in your head. Catch the rule as soon as it falls.' : 'Watch the rule. Catch it as soon as it starts to fall' + (c === 'other' ? ', using the hand you do not write with.' : '.'));
      ui();
    }
    function release() {
      timer = 0;
      if (!bReady.isConnected || phase !== 'armed') return;
      var late = 0;
      if (trial.cond === 'sound') {
        if (!beep()) { phase = 'idle'; trial = null; b.note(BLOCKED, 'bad'); ui(); b.redraw(); return; }
        late = latency();
      }
      trial.t0 = performance.now() + late; phase = 'falling'; b.animate(true);
    }
    function stop(ph, msg) { phase = ph; tEnd = performance.now(); b.animate(false); b.note(msg, 'bad'); ui(); }
    function act() {
      var now = performance.now();
      if (phase === 'armed') { clearTimeout(timer); timer = 0; stop('false', '<b>False start.</b> You closed your hand before the rule was released, so this try does not count. The delay is random so that you cannot guess the moment. Press “Get ready” to try again.'); return; }
      if (phase !== 'falling') return;
      var tt = (now - trial.t0) / 1000, d = tt > 0 ? 0.5 * G * tt * tt : 0;
      if (tt < 0.1) { trial.d = Math.round(d * 10) / 10; stop('false', '<b>Too early.</b> You caught the rule less than 0.10 s after it was released. Nobody can react that quickly, so this was a guess and it does not count. Press “Get ready” to try again.'); return; }
      if (d > LEN) { miss(); return; }
      trial.d = Math.round(d * 10) / 10; tEnd = now; b.animate(false);
      if (trial.sum) { phase = 'answer'; b.note('Caught. Now tap the answer to your sum (or press 1, 2 or 3).', 'gold'); }
      else { phase = 'caught'; b.note('Caught. Read the distance fallen on the magnified scale at the catch line, then record it.', 'ok'); }
      ui();
    }
    function miss() { trial.d = LEN + 12; stop('missed', '<b>Missed.</b> The whole metre rule fell past your hand, which takes 0.45 s. This try does not count. Press “Get ready” to try again.'); }
    function answer(i) {
      if (phase !== 'answer' || performance.now() - tEnd < 350) return;
      if (trial.sum.opts[i] === trial.sum.ans) { phase = 'caught'; b.note('Correct: ' + trial.sum.text + ' = ' + trial.sum.ans + '. Now read the distance fallen at the catch line and record it.', 'ok'); ui(); }
      else stop('false', 'That is not the answer: ' + trial.sum.text + ' = ' + trial.sum.ans + '. This try does not count, because the distraction only works if you really do the sum. Press “Get ready” to try again.');
    }

    /* ----- drawing ----- */
    function pad(g, x, y, w) { A.rect(g, x, y, w, 13, SKIN, 'rgba(0,0,0,.25)', 6); }
    function hand(g, y, open, behind) {
      if (behind) { A.rect(g, RX - 46, y + 8, 92, 30, '#c99f78', null, 12); return; }
      pad(g, RX - 15 - 30 - open, y, 30); pad(g, RX + 15 + open, y, 30);
    }
    b.stageSize(640, 452);
    b.draw(function (g, t) {
      var cond = trial ? trial.cond : cCond(), d = trial ? trial.d : 0, i;
      if (phase === 'falling') { var tt = Math.max(0, t * 1000 - trial.t0) / 1000; d = 0.5 * G * tt * tt; if (d > LEN + 12) { miss(); d = trial.d; } }
      var held = phase === 'idle' || phase === 'armed' || (phase === 'false' && d === 0), closed = phase === 'caught' || phase === 'answer' || phase === 'false';
      var bot = HY + d * S, top = bot - LEN * S, hide = cond === 'sound' && (phase === 'armed' || phase === 'falling');
      /* table, the two hands (parts behind the rule) and the rule */
      A.rect(g, 0, HY + 46, RX - 58, 9, C.wood, null, 2); A.label(g, 'arm rests on the table', 8, HY + 68, { size: 11 });
      A.line(g, [[RX - 40, HY + 26], [26, HY + 34]], '#c99f78', 22);
      A.line(g, [[RX - 30, 40], [RX - 96, 6]], '#c99f78', 20);
      hand(g, 30, 0, true); hand(g, HY, 0, true);
      A.rect(g, RX - 15, top - END, 30, LEN * S + 2 * END, '#4a3d29', C.wood, 2);
      g.save(); g.beginPath(); g.rect(RX - 15, top - END, 30, LEN * S + 2 * END); g.clip(); g.strokeStyle = C.ink; g.fillStyle = C.ink; g.lineWidth = 1; g.font = '9px Inter, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
      for (i = 0; i <= LEN; i += 5) { var ty = bot - i * S; g.beginPath(); g.moveTo(RX + 15, ty); g.lineTo(RX + 15 - (i % 10 ? 5 : 9), ty); g.stroke(); if (i % 10 === 0) g.fillText(String(i), RX - 12, ty); }
      g.restore();
      hand(g, 38, held ? 0 : 9); hand(g, HY, closed ? 0 : 8);
      A.leader(g, 'partner holds the\nmetre rule / cm', 226, 30, RX + 46, 46, { size: 11 });
      A.leader(g, 'your finger\nand thumb', 204, HY + 50, RX + 40, HY + 14, { size: 11 });
      /* catch line and the magnified scale */
      A.line(g, [[RX - 54, HY], [282, HY]], C.teal, 1, [4, 4]);
      A.label(g, 'catch line', 224, HY - 10, { size: 11, color: C.teal });
      A.zoom(g, 282, HY - 92, { value: d, minor: 0.1, major: 1, unit: 'cm', title: 'Rule at the catch line', w: 108, h: 184 });
      var pc = (184 - 16) / 2.4, z0 = HY + d * pc + 2, z1 = HY - (LEN - d) * pc - 2;
      if (z0 < HY + 91) A.rect(g, 283, Math.max(z0, HY - 91), 106, HY + 91 - Math.max(z0, HY - 91), '#0d1117');
      if (z1 > HY - 91) A.rect(g, 283, HY - 91, 106, Math.min(z1, HY + 91) - (HY - 91), '#0d1117');
      if (hide) {
        A.rect(g, 6, 6, 392, 440, '#141a22', C.rim, 10);
        A.label(g, 'SCREEN', 202, 190, { align: 'center', color: C.ink, bold: true, size: 15 });
        A.label(g, 'The rule is hidden.\nListen for the beep, then catch.', 202, 216, { align: 'center' });
      }
      /* the panel on the right: what to do now */
      var n = mine(cCond()).length, col = C.dim, big = 'Press “Get ready”';
      if (phase === 'armed') { big = 'Wait for it…'; col = C.gold; } else if (phase === 'falling') { if (hide || t * 1000 < trial.t0) { big = 'Wait for it…'; col = C.gold; } else { big = 'CATCH!'; col = C.teal; } }
      else if (phase === 'caught') { big = saved ? 'Recorded' : 'Caught'; col = C.ok; } else if (phase === 'answer') { big = 'Caught'; col = C.ok; } else if (phase === 'false') { big = 'Does not count'; col = C.bad; } else if (phase === 'missed') { big = 'Missed'; col = C.bad; }
      A.label(g, COND[cCond()].label, 412, 28, { color: C.ink, bold: true, size: 14 });
      A.label(g, 'Tries recorded: ' + n + ' of ' + TRIES, 412, 48);
      A.rect(g, 408, 66, 220, 58, '#0d1117', C.rim, 10);
      A.label(g, big, 518, 96, { align: 'center', color: col, bold: true, size: 20 });
      A.label(g, 'Stimulus: ' + (cCond() === 'sound' ? 'the beep (rule hidden)' : 'seeing the rule start to fall'), 412, 144, { size: 11 });
      if (trial && trial.sum && phase !== 'idle') {
        A.label(g, 'Work out in your head:', 412, 180);
        A.label(g, trial.sum.text, 518, 212, { align: 'center', color: C.gold, bold: true, size: 24 });
        if (phase === 'answer') {
          A.label(g, 'Tap the answer:', 412, 250);
          for (i = 0; i < 3; i++) { A.rect(g, 408 + i * 74, 264, 66, 44, '#141a22', C.teal, 9); A.label(g, trial.sum.opts[i], 441 + i * 74, 287, { align: 'center', color: C.ink, bold: true, size: 17 }); }
        }
      } else if (cCond() === 'distract') A.label(g, 'A sum appears here when you get ready.', 412, 180, { size: 11 });
      A.label(g, 'To catch: click or tap this picture,\nor press the space bar.', 412, 400, { size: 11 });
    });
    b.onPointer(function (x, y, kind) {
      if (kind !== 'down') return;
      if (phase === 'answer') { for (var i = 0; i < 3; i++) if (x >= 408 + i * 74 && x <= 474 + i * 74 && y >= 264 && y <= 308) answer(i); return; }
      act();
    });

    bReady = b.action('Get ready', arm, { gold: true, id: 'ready' });
    bCatch = b.action('Catch the rule', function () { if (performance.now() - tDown > 700) act(); }, { id: 'catch' });
    bCatch.addEventListener('pointerdown', function () { if (bCatch.disabled) return; tDown = performance.now(); act(); b.redraw(); });
    bRec = b.action('Record this catch', function () {
      if (phase !== 'caught' || !trial || saved) return;
      var k = 0; mine(trial.cond).forEach(function (r) { if (+r.k > k) k = +r.k; });
      b.record({ cond: trial.cond, cl: COND[trial.cond].label, k: k + 1, d: trial.d });
    }, { id: 'record' });
    b.action('Test the beep', function () {
      var a = audio(), done = false;
      if (!a) { b.note(NOSOUND, 'bad'); return; }
      function go() { if (done || !bReady.isConnected) return; done = true; if (beep()) b.note('You should have heard a short beep. If you did not, turn the volume up. Wireless speakers and earphones add a delay, so use the speaker of the device or wired earphones if you can.', 'ok'); else b.note(BLOCKED, 'bad'); }
      var p = unlock(); if (p && p.then) { p.then(go, go); setTimeout(go, 800); } else go();
    }, { id: 'beep' });

    /* space bar to catch; 1, 2, 3 to answer the sum. The listeners remove themselves when the lab is closed. */
    function isSpace(e) { return e.code === 'Space' || e.key === ' ' || e.key === 'Spacebar'; }
    function onKey(e) {
      if (!bReady.isConnected) { document.removeEventListener('keydown', onKey); document.removeEventListener('keyup', onKeyUp); clearTimeout(timer); return; }
      if (phase === 'answer' && /^[123]$/.test(e.key)) { answer(parseInt(e.key, 10) - 1); b.redraw(); return; }
      if (!isSpace(e)) return;
      if (phase === 'armed' || phase === 'falling') { e.preventDefault(); if (!e.repeat) { act(); b.redraw(); } }
      else if (performance.now() - tEnd < 600) e.preventDefault();
    }
    function onKeyUp(e) { if (isSpace(e) && performance.now() - tEnd < 600) e.preventDefault(); }
    document.addEventListener('keydown', onKey); document.addEventListener('keyup', onKeyUp);

    b.onChange = function (rs) {
      var more = rs.length > nRows; nRows = rs.length;
      if (more && phase === 'caught' && trial && !saved) {
        saved = true;
        var k = mine(trial.cond).length;
        b.note(k < TRIES ? 'Try ' + k + ' of ' + TRIES + ' is recorded. Press “Get ready” for the next try.' : 'You have ' + TRIES + ' tries for “' + COND[trial.cond].label + '”. Look at the mean and the range. Then choose another condition and take ' + TRIES + ' more tries to compare.', k < TRIES ? '' : 'ok');
      }
      ui();
    };
    b.onReset(function () { clearTimeout(timer); timer = 0; phase = 'idle'; trial = null; saved = false; nRows = 0; b.animate(false); b.note(''); ui(); });
    ui();

    /* ----- analysis ----- */
    function avg(a) { var s = 0; a.forEach(function (v) { s += v; }); return s / a.length; }
    function stats(rows) {
      var by = {};
      rows.forEach(function (r) { var t = parseFloat(r.t); if (!COND[r.cond] || !(t > 0)) return; (by[r.cond] = by[r.cond] || []).push({ k: +r.k, t: t, d: parseFloat(r.d) }); });
      return ORDER.filter(function (c) { return by[c]; }).map(function (c) {
        var a = by[c].sort(function (x, y) { return x.k - y.k; }), ts = a.map(function (x) { return x.t; });
        return { c: c, n: a.length, mean: avg(ts), lo: Math.min.apply(null, ts), hi: Math.max.apply(null, ts), dMean: avg(a.map(function (x) { return x.d; })), first: a.length >= 6 ? avg(ts.slice(0, 3)) : null, last: a.length >= 6 ? avg(ts.slice(-3)) : null };
      });
    }
    b.graph({ title: 'Graph of reaction time against try number', x: 'k', y: 't', xLabel: 'try number', yLabel: 'reaction time t / s', fit: 'linear', series: 'cl', zeroY: false });
    b.conclusion(function (rows) {
      var St = stats(rows), h = '', base = null, cmp = [];
      if (!St.length) return '<span class="muted">Catch the rule and record the distance. Your mean reaction time, the range and the effect of practice appear here as the table fills.</span>';
      St.forEach(function (s) {
        if (s.c === 'base') base = s;
        h += '<b>' + COND[s.c].label + '</b>: ' + s.n + (s.n === 1 ? ' try' : ' tries') + ', mean distance ' + s.dMean.toFixed(1) + ' cm, mean reaction time <b>' + s.mean.toFixed(3) + ' s</b>' + (s.n > 1 ? ', range ' + s.lo.toFixed(3) + ' s to ' + s.hi.toFixed(3) + ' s' : '') + '.';
        if (s.n < TRIES) h += ' Take ' + (TRIES - s.n) + ' more ' + (TRIES - s.n === 1 ? 'try' : 'tries') + ' for a reliable mean.';
        if (s.first != null) {
          var gain = s.first - s.last;
          h += ' First three tries: mean ' + s.first.toFixed(3) + ' s. Last three: ' + s.last.toFixed(3) + ' s. ' + (gain > 0.01 ? 'You became faster with practice.' : gain < -0.01 ? 'You became slower towards the end, which can happen when concentration is lost.' : 'Practice made little difference in this set.');
        }
        h += '<br>';
      });
      St.forEach(function (s) {
        if (s.c === 'base' || !base) return;
        if (s.n < 5 || base.n < 5) { cmp.push('Take at least 5 tries (10 is better) of both “' + COND[s.c].label + '” and the standard test before you compare them.'); return; }
        var diff = s.mean - base.mean, apart = s.lo > base.hi || base.lo > s.hi, x = COND[s.c].label + ' against the standard test: mean ' + s.mean.toFixed(3) + ' s against ' + base.mean.toFixed(3) + ' s. ';
        x += Math.abs(diff) < 0.005 ? 'There is no real difference between the means. ' : 'Your reaction time was ' + Math.abs(diff).toFixed(3) + ' s ' + (diff > 0 ? 'longer' : 'shorter') + ' in this condition. ';
        x += apart ? 'The two ranges do not overlap, so the difference is clear.' : 'The two ranges overlap, so the difference is small compared with the spread of your results. More tries are needed to be sure of it.';
        x += s.c === 'sound' ? ' Reactions to sound are usually slightly faster than reactions to sight, but the speakers of a computer or phone add a small delay that can hide this.'
          : s.c === 'distract' ? ' When the brain is also working on another task it takes longer to decide to respond, so the reaction time increases. This is why a distraction such as a mobile phone is dangerous for a driver.'
          : ' Only the hand was changed, so any difference is caused by the hand used.';
        cmp.push(x);
      });
      if (!base && St.length) cmp.push('Take 10 tries of the standard test as well, so that there is a control to compare with.');
      if (cmp.length) h += '<br><b>Comparison.</b> ' + cmp.join('<br>') + '<br>';
      else if (base && base.n >= TRIES) h += '<br>Now choose another condition, change that one thing only, and take 10 more tries to compare.<br>';
      h += '<br>A typical result with a real rule is about 0.2 s. Times measured through a screen are a little longer, because the mouse, touch screen or keyboard and the display each add a small delay.';
      return h;
    });

    /* ----- the pathway and the conversion table ----- */
    var path = b.panel('The pathway for this response'), chips = [
      ['Stimulus', 'the rule starts to fall (or the beep sounds)'], ['Receptor', 'light-sensitive cells in the retina of the eye (or sound-sensitive cells in the ear)'], ['Sensory neurone', 'carries impulses to the brain'],
      ['Relay neurones in the brain', 'the decision to catch is made here'], ['Motor neurone', 'carries impulses from the central nervous system to the hand'], ['Effector', 'muscles of the finger and thumb contract'], ['Response', 'the rule is caught']];
    path.innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:stretch">' + chips.map(function (c, i) {
      return '<div style="flex:1 1 130px;min-width:0;border:1px solid var(--rim);border-radius:10px;padding:7px 9px;font-size:.8rem"><b style="display:block;color:var(--teal)">' + (i + 1) + '. ' + c[0] + '</b><span class="muted">' + c[1] + '</span></div>';
    }).join('') + '</div><p class="small muted" style="margin:0">This is a voluntary action, not a reflex: the brain decides to catch the rule. The reaction time is the time taken for the impulses to travel along this pathway, including the time to cross each synapse between the neurones.</p>';

    var conv = b.panel('Conversion table: distance fallen to reaction time'), cells = '', dd;
    for (dd = 5; dd <= 50; dd += 5) cells += '<tr><td>' + dd + '</td><td>' + Math.sqrt(2 * dd / G).toFixed(2) + '</td><td>' + (dd + 50) + '</td><td>' + Math.sqrt(2 * (dd + 50) / G).toFixed(2) + '</td></tr>';
    conv.innerHTML = '<div class="lbScroll" style="max-height:none"><table class="lbTable"><tr><th>Distance d / cm</th><th>Time t / s</th><th>Distance d / cm</th><th>Time t / s</th></tr>' + cells + '</table></div>' +
      '<p class="small muted" style="margin:0">t = √(2d ÷ g), with d in metres and g = 9.8 m/s². Example: d = 30.0 cm = 0.300 m, so t = √(2 × 0.300 ÷ 9.8) = 0.247 s. The table is not a straight-line scale: doubling the distance does not double the time.</p>';

    b.questions([
      { q: 'Why is the test repeated ten times and a mean calculated?', a: 'Reaction time varies from one try to the next. Repeats let you spot anomalous results, such as a guess or a lapse in concentration, and leave them out. The mean of many tries is a more reliable value than a single reading.', marks: 2 },
      { q: 'Why does the partner release the rule after a random delay, without any warning?', a: 'So that the catcher cannot predict the moment of release. If the delay were always the same, or the partner gave a signal, the catcher could anticipate and start to close the hand early. The result would then not be a true reaction time.', marks: 2 },
      { q: 'State three variables that must be kept the same when two conditions are compared.', a: 'Any three from: the same person; the same hand (unless the hand is the variable being changed); the same starting position, with the 0 cm mark level with the top of the finger and the same gap between finger and thumb; the arm resting on the table; the same rule, dropped in the same way; the same lighting and noise level; the same number of practice tries; the same time of day, so the person is equally alert.', marks: 3 },
      { q: 'Explain why a computer timer gives a more accurate reaction time than the falling rule.', a: 'The computer measures the time directly, to about a thousandth of a second, and starts timing at the exact moment the stimulus appears. With the rule, the distance is hard to read exactly because the finger is wide and may cover the scale, the rule may not start level with the finger or fall vertically, and the partner may give clues before letting go. The time is also calculated from the distance, so any error in the distance becomes an error in the time.', marks: 3 },
      { q: 'Suggest three factors that increase (slow) a person’s reaction time.', a: 'Any three from: tiredness; alcohol and some other drugs; distraction, such as using a mobile phone; old age; illness; lack of practice. Each slows the passing of impulses along the pathway or delays the decision in the brain.', marks: 3 },
      { q: 'A student catches the rule after it has fallen 19.6 cm. Calculate the reaction time. (g = 9.8 m/s²)', a: 'd = 19.6 cm = 0.196 m. t = √(2d ÷ g) = √(2 × 0.196 ÷ 9.8) = √0.040 = 0.20 s.', marks: 2 }
    ]);
  }
});
})();
