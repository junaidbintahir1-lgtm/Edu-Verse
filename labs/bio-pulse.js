/* EduVerse lab: exercise and pulse rate. A drawn volunteer rests, does step-ups and recovers. The pulse beats in real
   time at the current heart rate and the student counts the beats against the clock, as in a real lesson.
   Model: the heart rate rises towards a level set by the intensity and falls back exponentially, with a recovery
   time constant that depends on fitness and on the oxygen debt. A partner counts the breaths in the same time. */
(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'bio-pulse',
  title: 'Exercise and pulse rate',
  papers: { o: 'Practical and Alternative to Practical papers' },
  aim: 'Measure the pulse rate of a volunteer at rest, immediately after exercise and during recovery. Find how the intensity of the exercise and the fitness of the person change the increase in pulse rate and the recovery time.',
  theory: 'Each beat of the heart sends a wave of pressure along the arteries, so the pulse rate is the same as the heart rate. Pulse rate in beats per minute = beats counted × 60 ÷ counting time in seconds, so a 15 s count is multiplied by 4. During exercise the muscles respire faster. The heart beats faster to bring them more oxygen and glucose and to carry away more carbon dioxide.',
  apparatus: ['a volunteer in good health', 'a firm, low step or bench (about 25 cm high)', 'a chair', 'stopwatch or stop clock', 'a partner to count the breaths'],
  method: [
    'Choose the volunteer, the intensity of the step-ups and the time of exercise. These stay fixed for the whole run.',
    'With the volunteer sitting at rest, press “Start a 15 s count”. Tap the stage (or press “Count one beat”) once for every beat of the pulse until the time is up. Your partner counts the breaths.',
    'Record the reading. The table multiplies your count by 4 to give the pulse rate in beats per minute. Take three resting readings so that a mean can be found.',
    'Press “Start the exercise”. The clock runs fast while the volunteer does the step-ups.',
    'As soon as the exercise ends, count the pulse and record it. The clock then moves on to the next whole minute. Count and record every minute until the pulse rate is back to the resting value.',
    'Start a new run. Change one variable only (the volunteer, the intensity or the time of exercise) and compare the curves.'
  ],
  safety: [
    'Do not use a volunteer who has a heart condition, asthma or any other medical condition, or who feels unwell. Stop at once if the volunteer feels dizzy or has chest pain.',
    'Use a firm step that cannot slip, on a dry floor, with space around it.',
    'Find the pulse with two fingers, not the thumb. The thumb has a pulse of its own.',
    'Let the volunteer sit still for a few minutes before the resting readings.',
    'Start counting as soon as the exercise stops. The pulse rate falls quickly, so any delay gives a reading that is too low.',
    'When you compare two people, use the same step, the same stepping rate and the same time of exercise.'
  ],
  setup: function (b) {
    var C = b.col, A = b.art, SKIN = '#e2b991', BACK = 4;       /* BACK: "back to rest" means within 4 beats per minute of the resting mean */
    /* resting rates, the level reached in gentle, moderate and vigorous step-ups, and the recovery time constant in minutes */
    var WHO = {
      student: { name: 'untrained student', opt: 'Student, age 15, does little sport', rest: 74, br: 15, ex: [104, 134, 164], bx: [21, 29, 39], tau: 1.7, shirt: C.blue, hair: '#5b4636' },
      athlete: { name: 'trained athlete', opt: 'Athlete, age 15, trains every day', rest: 58, br: 12, ex: [84, 108, 138], bx: [17, 24, 33], tau: 0.9, shirt: C.gold, hair: '#30353d' },
      adult: { name: 'older adult', opt: 'Adult, age 60, does little exercise', rest: 76, br: 16, ex: [102, 124, 144], bx: [22, 30, 38], tau: 2.3, shirt: C.violet, hair: '#c9ced6' }
    };
    var INT = { gentle: { i: 0, name: 'gentle', steps: 15, debt: 0 }, moderate: { i: 1, name: 'moderate', steps: 22, debt: 0.12 }, vigorous: { i: 2, name: 'vigorous', steps: 30, debt: 0.4 } };
    var TAU_ON = 0.7, FF = 20, FFEX = 12;
    var run = null, phase = 'ready', speed = 0, clk = 0, target = 0, hr = 70, br = 14, hrPh = 0, brPh = 0, lastT = 0, lastBeat = -9, beats = [], tapT = -9;
    var cnt = { w: 15, left: 0, n: 0, truth: 0, breaths: 0, t0: 0, auto: false, ok: false };
    var bCount = null, bBeat = null, bRec = null, bEx = null;

    function plan() { if (run && !run.started) newRun(); }
    var cWho = b.control({ id: 'who', label: 'Volunteer', type: 'select', value: 'student', options: [['student', WHO.student.opt], ['athlete', WHO.athlete.opt], ['adult', WHO.adult.opt]], onChange: plan });
    var cInt = b.control({ id: 'inten', label: 'Intensity of the step-ups', type: 'select', value: 'moderate', options: [['gentle', 'Gentle: 15 step-ups per minute'], ['moderate', 'Moderate: 22 step-ups per minute'], ['vigorous', 'Vigorous: 30 step-ups per minute']], onChange: plan });
    var cDur = b.control({ id: 'dur', label: 'Time of exercise', type: 'select', value: 2, options: [[1, '1 minute'], [2, '2 minutes'], [3, '3 minutes']], onChange: plan });
    var cWin = b.control({ id: 'win', label: 'Count the pulse for', type: 'select', value: 15, options: [[15, '15 s (then multiply by 4)'], [30, '30 s (then multiply by 2)']], onChange: function () { ui(); } });
    var cAuto = b.control({ id: 'auto', label: 'Count the beats for me', type: 'toggle', value: false });

    b.table({ columns: [
      { id: 'run', head: 'Run: volunteer, step-ups, time', text: true },
      { id: 'stage', head: 'Stage', text: true },
      { id: 't', head: 'Time / min', dp: 2 },
      { id: 'beats', head: 'Beats counted', dp: 0 },
      { id: 'pulse', head: 'Pulse rate / beats per minute', dp: 0, calc: function (r) { return r.beats * 60 / r.w; } },
      { id: 'breaths', head: 'Breaths counted', dp: 0 },
      { id: 'brate', head: 'Breathing rate / breaths per minute', dp: 0, calc: function (r) { return r.breaths * 60 / r.w; } }
    ], empty: 'No readings yet. With the volunteer at rest, start a count, count the beats and record the reading.' });

    function newRun() {
      var n = 0, who = cWho(), it = INT[cInt()], dur = cDur(), w = WHO[who];
      b.rows().forEach(function (r) { if (+r.n > n) n = +r.n; });
      run = { n: n + 1, who: who, inten: cInt(), dur: dur, started: false, stage: 'rest', E: null,
        label: (n + 1) + ': ' + w.name + ', ' + it.name + ', ' + dur + ' min',
        rest: w.rest + b.noise(1.2), brRest: w.br + b.noise(0.4),
        peak: w.ex[it.i] * (1 + b.noise(0.015)), brPeak: w.bx[it.i] * (1 + b.noise(0.03)),
        tau: w.tau * (1 + it.debt * (0.6 + 0.2 * dur)) * (1 + b.noise(0.05)),
        p1: b.rand(0, 6.28), p2: b.rand(0, 6.28) };
      hr = run.rest; br = run.brRest; clk = 0; target = 0; phase = 'ready'; speed = 0; cnt.ok = false; cnt.n = 0; cnt.breaths = 0;
      ui();
    }
    function restRows() { return b.rows().filter(function (r) { return +r.n === run.n && r.st === 'rest' && isFinite(r.pulse); }); }
    function mean(a) { var s = 0; a.forEach(function (v) { s += v; }); return a.length ? s / a.length : null; }
    function restMean() { return mean(restRows().map(function (r) { return r.pulse; })); }
    function idle() { return phase === 'ready' || phase === 'counted'; }
    function ui() {
      if (!bCount) return;
      bCount.disabled = !idle(); bCount.textContent = 'Start a ' + cWin() + ' s count';
      bBeat.disabled = !(phase === 'count' && !cnt.auto);
      bRec.disabled = !(phase === 'counted' && cnt.ok);
      bEx.disabled = !(idle() && run.stage === 'rest');
      cWho.disable(run.started); cInt.disable(run.started); cDur.disable(run.started);
      cWin.disable(phase === 'count'); cAuto.disable(phase === 'count');
    }
    newRun();

    /* ----- the clock, the heart and the lungs: called once for every frame ----- */
    function advance(dt, tNow) {
      if (phase === 'count') dt = Math.min(dt, Math.max(cnt.left, 0.001));
      var lab = dt * speed / 60;
      if (phase === 'ff' || phase === 'ex') lab = Math.min(lab, target - clk);
      if (lab > 0) {
        var ex = phase === 'ex';
        clk += lab;
        hr += ((ex ? run.peak : run.rest) - hr) * (1 - Math.exp(-lab / (ex ? TAU_ON : run.tau)));
        br += ((ex ? run.brPeak : run.brRest) - br) * (1 - Math.exp(-lab / (ex ? TAU_ON : run.tau * 0.8)));
      }
      var now = hr + 1.0 * Math.sin(tNow * 0.7 + run.p1) + 0.6 * Math.sin(tNow * 0.27 + run.p2);
      var p = hrPh + now / 60 * dt, q = brPh + br / 60 * dt;
      if (Math.floor(p) > Math.floor(hrPh)) { lastBeat = tNow; beats.push(tNow); if (beats.length > 24) beats.shift(); if (phase === 'count') { cnt.truth++; if (cnt.auto) cnt.n = cnt.truth; } }
      if (Math.floor(q) > Math.floor(brPh) && phase === 'count') cnt.breaths++;
      hrPh = p % 1000; brPh = q % 1000;
      if (phase === 'count') { cnt.left -= dt; if (cnt.left <= 1e-6) endCount(); }
      else if ((phase === 'ff' || phase === 'ex') && clk >= target - 1e-9) arrive();
    }
    function startCount() {
      if (!idle()) return;
      run.started = true;
      cnt = { w: cWin(), left: cWin(), n: 0, truth: 0, breaths: 0, t0: Math.round(clk * 100) / 100, auto: cAuto(), ok: false };
      phase = 'count'; speed = 1; ui();
      b.note(cnt.auto ? 'The lab is counting the beats for ' + cnt.w + ' s. Watch the pulse and count with it.' : 'Counting for ' + cnt.w + ' s. Tap the stage, or press “Count one beat”, once for every beat of the pulse.');
    }
    function endCount() {
      var tol = Math.max(2, Math.round(cnt.truth * 0.1)), m = 60 / cnt.w;
      phase = 'counted'; speed = 0; cnt.left = 0;
      if (Math.abs(cnt.n - cnt.truth) > tol) {
        cnt.ok = false;
        b.note('You counted ' + cnt.n + ' beats, but the pulse made ' + cnt.truth + ' beats in that time. A count this far out must be repeated. Start another count, or tick “Count the beats for me”.', 'bad');
      } else {
        cnt.ok = true;
        b.note('Time is up. You counted <b>' + cnt.n + '</b> beats in ' + cnt.w + ' s and your partner counted <b>' + cnt.breaths + '</b> breaths. Record the reading: ' + cnt.n + ' × ' + m + ' = ' + (cnt.n * m) + ' beats per minute.', 'gold');
      }
      ui();
    }
    function tap() { if (phase === 'count' && !cnt.auto) { cnt.n++; tapT = performance.now() / 1000; } }
    function record() {
      if (phase !== 'counted' || !cnt.ok) return;
      var st = run.stage === 'rest' ? 'rest' : 'rec', pulse = cnt.n * 60 / cnt.w, te = st === 'rec' ? Math.round((cnt.t0 - run.E) * 100) / 100 : null;
      if (b.record({ run: run.label, n: run.n, who: run.who, inten: run.inten, dur: run.dur, st: st, stage: st === 'rest' ? 'at rest' : 'after exercise', t: cnt.t0, te: te, w: cnt.w, beats: cnt.n, breaths: cnt.breaths }) === false) return;
      cnt.ok = false;
      if (st === 'rest') {
        var k = restRows().length;
        b.note(k < 3 ? 'Resting reading ' + k + ' is recorded. Take ' + (3 - k) + ' more so that you can use the mean.' : 'You have ' + k + ' resting readings. Their mean is ' + restMean().toFixed(1) + ' beats per minute. Now start the exercise.', k < 3 ? '' : 'ok');
      } else {
        var m = restMean();
        if (m != null && pulse - m <= BACK) b.note('The pulse rate (' + pulse + ') is back to within ' + BACK + ' beats per minute of the resting mean (' + m.toFixed(1) + '). The volunteer has recovered. Take one more reading to check, or start a new run and change one variable only.', 'ok');
        else b.note('Recorded: ' + pulse + ' beats per minute' + (m != null ? ', still above the resting mean of ' + m.toFixed(1) : '') + '. The clock is moving on to the next whole minute. Count again then.');
      }
      target = Math.floor(clk + 1e-6) + 1; phase = 'ff'; speed = FF; ui();
    }
    function startExercise() {
      if (!idle() || run.stage !== 'rest') return;
      var k = restRows().length, it = INT[run.inten];
      if (!k) { b.note('Take the resting readings first. Without them you cannot find the increase in pulse rate or the recovery time.', 'bad'); return; }
      run.started = true; run.stage = 'ex'; cnt.ok = false;
      clk = Math.max(3, Math.ceil(clk - 1e-6)); target = clk + run.dur; phase = 'ex'; speed = FFEX; ui();
      b.note((k < 3 ? 'You took only ' + k + ' resting reading' + (k === 1 ? '' : 's') + '. A mean of three is more reliable. ' : '') + 'The volunteer is doing ' + it.name + ' step-ups for ' + run.dur + ' min and the clock is running fast. Be ready to count as soon as the exercise ends.', k < 3 ? 'bad' : '');
    }
    function arrive() {
      clk = target; speed = 0;
      if (phase === 'ex') { run.stage = 'rec'; run.E = target; b.note('The exercise is over and the volunteer sits down. Start your count at once: the pulse rate falls quickly.', 'gold'); }
      phase = 'ready'; ui();
    }

    /* ----- drawing ----- */
    function ss(a, c, x) { var k = Math.max(0, Math.min(1, (x - a) / (c - a))); return k * k * (3 - 2 * k); }
    function knee(h, f) {
      var l1 = 52, l2 = 54, dx = f[0] - h[0], dy = f[1] - h[1], d = Math.max(8, Math.min(Math.sqrt(dx * dx + dy * dy), l1 + l2 - 0.5)), th = Math.atan2(dy, dx);
      var a = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
      return [h[0] + l1 * Math.cos(th - a), h[1] + l1 * Math.sin(th - a)];
    }
    function heart(g, x, y, s, col) {
      g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.moveTo(0, 0.95);
      g.bezierCurveTo(-1.5, -0.05, -0.75, -1.15, 0, -0.4); g.bezierCurveTo(0.75, -1.15, 1.5, -0.05, 0, 0.95); g.fill(); g.restore();
    }
    function person(g, w, t, flash) {
      var chest = (1 - Math.cos(brPh * 6.2832)) / 2, ex = run.stage === 'ex', hip, sh, fa, fb, ea, wa, eb, wb;
      if (!ex) { hip = [118, 232]; sh = [112, 156]; fa = [174, 294]; fb = [160, 294]; ea = [126, 198]; wa = [164, 220]; eb = [120, 200]; wb = [150, 224]; }
      else {
        var p = (t * INT[run.inten].steps / 60) % 1, up = ss(0.1, 0.45, p) - ss(0.55, 0.9, p), la = ss(0, 0.2, p) - ss(0.55, 0.75, p), lb = ss(0.2, 0.45, p) - ss(0.75, 0.95, p), sw = Math.sin(p * 6.2832);
        hip = [204 + 58 * up, 192 - 32 * up]; sh = [hip[0] + 8, hip[1] - 76];
        fa = [214 + 62 * la, 294 - 32 * la - 10 * Math.sin(Math.PI * la)]; fb = [194 + 58 * lb, 294 - 32 * lb - 10 * Math.sin(Math.PI * lb)];
        ea = [sh[0] + 2 - 10 * sw, sh[1] + 38]; wa = [ea[0] + 24 + 6 * sw, ea[1] + 24]; eb = [sh[0] + 2 + 10 * sw, sh[1] + 38]; wb = [eb[0] + 24 - 6 * sw, eb[1] + 24];
      }
      var ka = knee(hip, fa), kb = knee(hip, fb), hd = [sh[0] + 3, sh[1] - 28];
      g.save(); g.globalAlpha = 0.5;
      A.line(g, [sh, eb, wb], SKIN, 8); A.line(g, [hip, kb, fb], '#5a6675', 11); A.line(g, [[fb[0] - 2, fb[1]], [fb[0] + 13, fb[1]]], C.metal, 7);
      g.restore();
      A.line(g, [hip, sh], w.shirt, 27 + 3 * chest);
      A.line(g, [hip, ka, fa], '#5a6675', 12); A.line(g, [[fa[0] - 2, fa[1]], [fa[0] + 14, fa[1]]], C.metal, 7);
      A.line(g, [sh, ea], w.shirt, 10); A.line(g, [ea, wa], SKIN, 8); A.circle(g, wa[0] + 5, wa[1] + 1, 5, SKIN);
      A.line(g, [[sh[0] + 1, sh[1] - 8], [hd[0], hd[1] + 12]], SKIN, 9);
      A.circle(g, hd[0], hd[1], 16, SKIN);
      g.save(); g.fillStyle = w.hair; g.beginPath(); g.arc(hd[0] - 1, hd[1] - 1, 17, Math.PI * 0.95, Math.PI * 1.9); g.closePath(); g.fill(); g.restore();
      A.circle(g, hd[0] + 8, hd[1] - 1, 1.6, '#1c2026');
      if (!ex) {
        A.circle(g, wa[0] - 2, wa[1], 8 + 5 * flash, null, C.gold);
        A.leader(g, 'pulse felt at the wrist', 208, 186, wa[0] + 4, wa[1] - 8, { size: 11, color: C.gold });
      }
    }
    b.stageSize(640, 386);
    b.draw(function (g, t) {
      var dt = lastT ? Math.max(0, Math.min(0.25, t - lastT)) : 0; lastT = t;
      advance(dt, t);
      var w = WHO[run.who], it = INT[run.inten], flash = Math.exp(-(t - lastBeat) / 0.09), i;
      /* the volunteer, the chair and the step */
      A.line(g, [[10, 300], [334, 300]], C.faint, 1.4);
      A.line(g, [[90, 244], [90, 300]], C.wood, 4); A.line(g, [[146, 244], [146, 300]], C.wood, 4); A.line(g, [[90, 244], [84, 168]], C.wood, 4);
      A.rect(g, 84, 242, 68, 7, C.wood, null, 2);
      A.rect(g, 238, 268, 84, 32, 'rgba(138,106,69,.55)', C.wood, 3);
      A.label(g, 'step', 280, 312, { align: 'center', size: 11 }); A.label(g, 'chair', 118, 312, { align: 'center', size: 11 });
      person(g, w, t, flash);
      A.label(g, 'Run ' + run.n + ': ' + w.name, 14, 20, { color: C.ink, bold: true, size: 13 });
      A.label(g, run.stage === 'rest' ? 'Sitting at rest' : run.stage === 'ex' ? 'Doing ' + it.name + ' step-ups for ' + run.dur + ' min' : 'Sitting down, recovering after exercise', 14, 39, { color: run.stage === 'ex' ? C.gold : C.dim });
      var rr = restRows(), rm = mean(rr.map(function (r) { return r.pulse; }));
      A.label(g, rm == null ? 'Resting mean: no readings yet' : 'Resting mean: ' + rm.toFixed(1) + ' beats per minute (' + rr.length + ' reading' + (rr.length === 1 ? '' : 's') + ')', 14, 57, { size: 11 });
      /* the pulse and the breathing, shown large so that they can be counted */
      A.rect(g, 346, 12, 282, 300, '#0d1117', C.rim, 12);
      A.circle(g, 420, 88, 44, 'rgba(255,107,107,' + (0.05 + 0.13 * flash).toFixed(3) + ')');
      heart(g, 420, 88, 26 * (1 + 0.24 * flash), C.bad);
      A.label(g, 'PULSE', 420, 146, { align: 'center', size: 11, bold: true, color: C.ink });
      A.label(g, 'one beat of the heart', 420, 161, { align: 'center', size: 10 });
      var chest = (1 - Math.cos(brPh * 6.2832)) / 2;
      A.circle(g, 554, 88, 20 + 14 * chest, 'rgba(89,168,255,.14)', C.blue); A.circle(g, 554, 88, 34, null, C.faint);
      A.label(g, 'BREATHING', 554, 146, { align: 'center', size: 11, bold: true, color: C.ink });
      A.label(g, 'one breath in and out', 554, 161, { align: 'center', size: 10 });
      A.rect(g, 358, 178, 258, 62, '#07090c', C.rim, 8);
      g.save(); g.beginPath(); g.rect(359, 179, 256, 60); g.clip();
      var pts = [[358, 218]];
      for (i = 0; i < beats.length; i++) { var x = 612 - (t - beats[i]) * 62; if (x < 340) continue; pts.push([x - 6, 218], [x - 2, 190], [x + 2, 228], [x + 6, 218]); }
      pts.push([616, 218]); A.line(g, pts, C.bad, 1.6); g.restore();
      A.label(g, 'pulse at the wrist, last 4 s', 364, 188, { size: 10 });
      if (t - tapT < 0.14) A.circle(g, 603, 28, 7, C.teal);
      var msg = phase === 'count' ? (cnt.auto ? 'The lab is counting the beats' : 'Tap the stage once for every beat') : phase === 'ex' ? 'Exercising: the pulse cannot be counted yet' : phase === 'ff' ? 'Waiting for the next whole minute' : phase === 'counted' ? (cnt.ok ? 'Time is up: record the reading' : 'Count again') : run.stage === 'rec' ? 'Start the count now' : 'Start a count when you are ready';
      A.label(g, msg, 487, 262, { align: 'center', color: phase === 'count' ? C.teal : C.ink, bold: true });
      A.label(g, phase === 'ex' || phase === 'ff' ? 'The clock is running fast' : phase === 'count' ? 'The clock is running in real time' : 'The clock is paused', 487, 284, { align: 'center', size: 11 });
      /* clock and counters */
      var s = Math.round(clk * 60), mm = Math.floor(s / 60), sec = s % 60, shown = phase === 'count' || phase === 'counted';
      A.meter(g, 12, 328, { label: 'LAB CLOCK / min:s', value: mm + ':' + (sec < 10 ? '0' : '') + sec, w: 146, color: C.ink });
      A.meter(g, 168, 328, { label: 'COUNT TIME LEFT', value: (phase === 'count' ? cnt.left : phase === 'counted' ? 0 : cWin()).toFixed(1), unit: 's', w: 146, color: phase === 'count' ? C.gold : C.dim });
      A.meter(g, 324, 328, { label: 'BEATS COUNTED', value: shown ? cnt.n : '–', w: 146 });
      A.meter(g, 480, 328, { label: 'BREATHS (PARTNER)', value: shown ? cnt.breaths : '–', w: 148, color: C.blue });
    });
    b.onPointer(function (x, y, kind) { if (kind === 'down') tap(); });

    bCount = b.action('Start a 15 s count', startCount, { gold: true, id: 'count' });
    bBeat = b.action('Count one beat', tap, { id: 'beat' });
    bRec = b.action('Record this reading', record, { id: 'record' });
    bEx = b.action('Start the exercise', startExercise, { id: 'exercise' });
    b.action('New run: let the volunteer rest', function () {
      var unfinished = run.started && (run.stage !== 'rec' || !(function () { var m = restMean(), last = b.rows().filter(function (r) { return +r.n === run.n && r.st === 'rec'; }).pop(); return m != null && last && last.pulse - m <= BACK; })());
      newRun();
      b.note((unfinished ? 'The last run was stopped before the pulse rate was back to the resting value, so its recovery time is not known. ' : '') + 'The volunteer has rested fully and the clock is back at 0. Choose the volunteer, the intensity and the time for Run ' + run.n + ', and change one variable only.', unfinished ? 'bad' : '');
    }, { id: 'new' });
    b.onChange = function () { ui(); };
    b.onReset(function () { newRun(); b.note(''); });
    ui(); b.animate(true);

    /* ----- analysis: one entry for each run ----- */
    function analyse(rows) {
      var by = {}, list = [];
      rows.forEach(function (r) {
        var p = parseFloat(r.pulse), q = parseFloat(r.brate);
        if (!isFinite(p) || !WHO[r.who] || !INT[r.inten]) return;
        var R = by[r.n]; if (!R) { R = by[r.n] = { n: +r.n, who: r.who, inten: r.inten, dur: +r.dur, rest: [], brRest: [], rec: [] }; list.push(R); }
        if (r.st === 'rest') { R.rest.push(p); if (isFinite(q)) R.brRest.push(q); } else if (isFinite(parseFloat(r.te))) R.rec.push({ te: parseFloat(r.te), p: p, q: q });
      });
      list.forEach(function (R) {
        var i;
        R.rec.sort(function (x, y) { return x.te - y.te; });
        R.mean = mean(R.rest); R.brMean = mean(R.brRest);
        R.first = R.rec.length && R.rec[0].te <= 0.3 ? R.rec[0] : null;
        R.rise = R.mean != null && R.first ? R.first.p - R.mean : null;
        R.back = null;
        if (R.mean != null) for (i = 0; i < R.rec.length; i++) if (R.rec[i].p - R.mean <= BACK) { R.back = R.rec[i].te; break; }
        R.last = R.rec[R.rec.length - 1] || null;
      });
      return list;
    }
    function mins(v) { return parseFloat(v.toFixed(2)) + ' min'; }

    b.graph({ title: 'Graph of pulse rate against time', x: 't', y: 'pulse', xLabel: 'time / min', yLabel: 'pulse rate / beats per minute', fit: 'smooth', series: 'run', seriesLabel: 'Run ', zeroY: false });
    b.graph({ title: 'Graph of breathing rate against time', x: 't', y: 'brate', xLabel: 'time / min', yLabel: 'breathing rate / breaths per minute', fit: 'smooth', series: 'run', seriesLabel: 'Run ', zeroY: false });

    b.conclusion(function (rows) {
      var Rs = analyse(rows), h = '', lines = [], i, j;
      if (!Rs.length) return '<span class="muted">Take three resting readings, then exercise the volunteer and record the pulse rate every minute until it is back to the resting value. The increase in pulse rate and the recovery time then appear here.</span>';
      Rs.forEach(function (R) {
        var w = WHO[R.who], it = INT[R.inten];
        h += '<b>Run ' + R.n + '</b> (' + w.name + ', ' + it.name + ' step-ups for ' + R.dur + ' min): ';
        if (R.mean == null) { h += 'there are no resting readings, so the increase and the recovery time cannot be found.<br>'; return; }
        h += 'resting readings ' + R.rest.map(function (v) { return v.toFixed(0); }).join(', ') + ', so the resting mean is <b>' + R.mean.toFixed(1) + ' beats per minute</b>' + (R.rest.length < 3 ? ' (take three readings for a reliable mean)' : '') + '. ';
        if (!R.rec.length) { h += 'Now exercise the volunteer and count the pulse as soon as the exercise ends.<br>'; return; }
        if (R.first) h += 'Immediately after exercise the pulse rate was ' + R.first.p.toFixed(0) + ', an increase of ' + R.first.p.toFixed(0) + ' − ' + R.mean.toFixed(1) + ' = <b>' + R.rise.toFixed(1) + ' beats per minute</b> (' + (R.rise / R.mean * 100).toFixed(0) + '% above the resting mean). ';
        else h += 'There is no reading immediately after the exercise (the first was ' + mins(R.rec[0].te) + ' later), so the full increase is not known. ';
        if (R.back != null) h += R.back <= 0.3 ? 'The pulse rate was already within ' + BACK + ' beats per minute of the resting mean at the first reading. ' : 'The pulse rate was back to within ' + BACK + ' beats per minute of the resting mean at the reading ' + mins(R.back) + ' after the exercise, so the recovery time is about <b>' + mins(R.back) + '</b>. ';
        else h += 'At the last reading (' + mins(R.last.te) + ' after the exercise) the pulse rate was ' + R.last.p.toFixed(0) + ', still above the resting value. Keep taking readings to find the recovery time. ';
        if (R.brMean != null && R.first && isFinite(R.first.q)) h += 'The breathing rate rose from ' + R.brMean.toFixed(0) + ' to ' + R.first.q.toFixed(0) + ' breaths per minute.';
        h += '<br>';
      });
      /* fair comparisons: two runs that differ in one variable only */
      for (i = 0; i < Rs.length && lines.length < 5; i++) for (j = i + 1; j < Rs.length && lines.length < 5; j++) {
        var P = Rs[i], Q = Rs[j], dw = P.who !== Q.who, di = P.inten !== Q.inten, dd = P.dur !== Q.dur, s;
        if (dw + di + dd !== 1 || P.rise == null || Q.rise == null) continue;
        var nameP = dw ? 'the ' + WHO[P.who].name : di ? 'the ' + INT[P.inten].name + ' exercise' : 'the ' + P.dur + ' min of exercise', nameQ = dw ? 'the ' + WHO[Q.who].name : di ? 'the ' + INT[Q.inten].name + ' exercise' : 'the ' + Q.dur + ' min of exercise';
        s = 'Runs ' + P.n + ' and ' + Q.n + ' differ only in the ' + (dw ? 'volunteer' : di ? 'intensity of the exercise' : 'time of exercise') + '. ';
        if (dw) s += 'Resting means: ' + P.mean.toFixed(1) + ' for ' + nameP + ' and ' + Q.mean.toFixed(1) + ' for ' + nameQ + '. ';
        s += Math.abs(P.rise - Q.rise) < 3 ? 'The increase in pulse rate was about the same (' + P.rise.toFixed(1) + ' and ' + Q.rise.toFixed(1) + ' beats per minute). '
          : 'The increase was larger for ' + (P.rise > Q.rise ? nameP : nameQ) + ' (' + Math.max(P.rise, Q.rise).toFixed(1) + ' against ' + Math.min(P.rise, Q.rise).toFixed(1) + ' beats per minute). ';
        if (P.back != null && Q.back != null) s += P.back === Q.back ? 'Both took about ' + mins(P.back) + ' to recover.' : 'Recovery was faster for ' + (P.back < Q.back ? nameP : nameQ) + ' (about ' + mins(Math.min(P.back, Q.back)) + ' against ' + mins(Math.max(P.back, Q.back)) + ').';
        else s += 'Finish both runs to compare the recovery times.';
        if (dw && P.back != null && Q.back != null && P.back !== Q.back) s += ' A fitter person has a stronger heart that pumps more blood with each beat, so the pulse rate rises less and returns to the resting value sooner.';
        lines.push(s);
      }
      if (lines.length) h += '<br><b>What the comparison shows.</b> ' + lines.join('<br>') + '<br>';
      else if (Rs.some(function (R) { return R.rise != null; })) h += '<br>' + (Rs.length > 1 ? 'None of your finished runs differ in one variable only, so they cannot be compared fairly. Do a run that changes one variable and keeps the other two the same.' : 'Now start a new run. Change one variable only, then compare the two curves.') + '<br>';
      if (Rs.some(function (R) { return R.rise != null; })) {
        h += '<br><b>Explanation.</b> During exercise the muscles contract more often and need more energy, so they respire faster. The heart beats faster and breathing gets faster and deeper. Blood then brings oxygen and glucose to the muscles more quickly for aerobic respiration and carries the extra carbon dioxide away to the lungs. ';
        h += 'After the exercise the pulse rate and the breathing rate do not fall at once. In vigorous exercise the muscles also respire anaerobically and make lactic acid, which builds up as an oxygen debt. The heart keeps beating fast to carry the lactic acid to the liver, and breathing stays fast to supply the extra oxygen needed to break it down. The harder the exercise, the larger the oxygen debt and the longer the recovery time.';
      }
      return h;
    });

    b.questions([
      { q: 'Why is the resting pulse rate measured three times and a mean calculated?', a: 'The pulse rate at rest varies a little from one count to the next, and a single count may be miscounted. Repeats show any anomalous reading, and the mean is a more reliable resting value to compare with the readings after exercise.', marks: 2 },
      { q: 'Explain why the pulse is counted for 15 s and multiplied by 4, instead of being counted for a full minute.', a: 'After exercise the pulse rate falls quickly. In a full minute it would change a lot during the count, so the reading would be an average that is too low, and readings could not be taken every minute. A 15 s count is quick but still long enough to count a reasonable number of beats. The disadvantage is that a miscount of one beat becomes an error of 4 beats per minute.', marks: 3 },
      { q: 'A student compares the pulse rates of two people after exercise. State three variables that should be kept the same.', a: 'Any three from: the type of exercise (same step height and stepping rate); the time of exercise; the age and sex of the two people; the time rested before the test; the same counting method and counting time; the same room temperature; no meal, caffeine drink or other exercise shortly before the test.', marks: 3 },
      { q: 'Explain why a person who trains regularly recovers faster after the same exercise.', a: 'Training makes the heart muscle stronger, so more blood is pumped with each beat. Oxygen is delivered to the muscles faster, so less anaerobic respiration takes place and less lactic acid is made. The oxygen debt is smaller and is paid back more quickly, so the pulse rate returns to its resting value sooner.', marks: 3 },
      { q: 'State one safety precaution for this investigation and give the reason for it.', a: 'Do not use a volunteer who has a heart or breathing condition (or who feels unwell), because vigorous exercise could harm them. Other points: stop if the volunteer feels dizzy or has chest pain; use a firm step that cannot slip, so that the volunteer does not fall.', marks: 2 },
      { q: 'Describe and explain the shape of the graph of pulse rate against time after the exercise ends.', a: 'The pulse rate falls quickly at first and then more slowly, and levels off at the resting value. At first there is a large oxygen debt, with a lot of lactic acid to remove and carbon dioxide to carry away. As these are removed, less blood flow is needed, so the pulse rate falls more and more slowly until it reaches the resting rate.', marks: 3 }
    ]);
  }
});
})();
