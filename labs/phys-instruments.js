/* EduVerse lab: reading a micrometer screw gauge and vernier calipers. A drill: the lab closes the instrument on a random
   object, the student reads the scales and types the size, and the lab checks it and explains the reading step by step.
   Some instruments have a zero error that must be corrected. A Level adds a finer vernier and percentage uncertainty. */
(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'phys-instruments',
  title: 'Micrometer and vernier calipers',
  papers: { o: 'Theory, Practical and Alternative to Practical papers', a: 'Paper 3: Advanced Practical Skills, and measurement questions in the theory papers' },
  aim: { o: 'Learn to read a micrometer screw gauge and vernier calipers, and to correct a reading for zero error.', a: 'Read a micrometer screw gauge and vernier calipers quickly and correctly, correct for zero error, and state the percentage uncertainty in a reading.' },
  theory: { o: 'Micrometer reading = sleeve reading (to 0.5 mm) + thimble division × 0.01 mm. Vernier reading = main scale reading (in mm) + number of the vernier line that lines up × 0.1 mm. Corrected reading = scale reading − zero error.', a: 'Micrometer reading = sleeve reading (to 0.5 mm) + thimble division × 0.01 mm. Vernier reading = main scale reading + number of the vernier line that lines up × the smallest reading of the vernier. Corrected reading = scale reading − zero error. Percentage uncertainty = (absolute uncertainty ÷ reading) × 100%.' },
  apparatus: { o: ['micrometer screw gauge, 0 to 25 mm, reading to 0.01 mm', 'vernier calipers reading to 0.1 mm', 'small objects: wire, ball bearing, card, glass rod, coin, test tube, marble, wooden block'], a: ['micrometer screw gauge, 0 to 25 mm, reading to 0.01 mm', 'vernier calipers reading to 0.1 mm, and a second pair reading to 0.05 mm', 'small objects: wire, ball bearing, card, glass rod, coin, test tube, marble, wooden block'] },
  method: { o: ['Choose the instrument and press "New object".', 'Press "Check the zero". The instrument closes with nothing in it. If it does not read zero, note the zero error and its sign: positive if the reading is above zero, negative if it is below zero.', 'Press "Close on the object". Read the main scale first (the sleeve of the micrometer, or the main scale of the calipers). Point at the magnified scale for a closer look.', 'Then read the fine scale: the thimble division on the datum line, or the vernier line that lines up exactly with a main-scale line.', 'Add the two parts, then subtract the zero error.', 'Type the corrected reading in mm and press "Check my reading". Read the explanation, then take a new object.'], a: ['Choose the instrument and press "New object".', 'Press "Check the zero". The instrument closes with nothing in it. If it does not read zero, note the zero error and its sign.', 'Press "Close on the object". Read the main scale first, then the thimble or the vernier. Point at the magnified scale for a closer look.', 'Add the two parts, then subtract the zero error.', 'Type the corrected reading in mm and press "Check my reading". Work out the percentage uncertainty, taking the absolute uncertainty as one smallest division.', 'Press "Same object, another place" three or more times to see how much the size varies, then use the mean.'] },
  safety: ['Check for a zero error every time before you measure. Wipe the faces of the jaws first: dirt gives a false zero.', 'A positive zero error is subtracted from the reading. A negative zero error is added.', 'Close a micrometer with the ratchet and stop when it clicks. Tightening by the thimble squashes the object and strains the screw.', 'Look at the scale at right angles to avoid parallax error.', 'Write every reading to the precision of the instrument, for example 7.40 mm on a micrometer, even when the last digit is 0.', 'Measure the diameter of a wire or rod at several places, and in two directions at right angles, then take the mean.'],
  setup: function (b) {
    var C = b.col, A = b.art, esc = window.EV.esc, lvA = b.level === 'a', Z = '​';
    /* name, what is measured, smallest and largest size in mm, round (1) or flat (0) */
    var MIC = [['copper wire', 'diameter', 0.25, 1.6, 1], ['steel ball bearing', 'diameter', 3, 12, 1], ['sheet of card', 'thickness', 0.25, 1.2, 0], ['glass rod', 'diameter', 4, 9, 1], ['coin', 'thickness', 1.3, 3.2, 0], ['nylon fishing line', 'diameter', 0.2, 0.9, 1], ['microscope slide', 'thickness', 0.9, 1.3, 0]];
    var VER = [['test tube', 'external diameter', 12, 25, 1], ['metal cylinder', 'diameter', 15, 38, 1], ['wooden block', 'width', 18, 40, 0], ['glass marble', 'diameter', 12, 20, 1], ['coin', 'diameter', 17, 30, 1], ['steel bolt', 'length', 20, 40, 0], ['rubber bung', 'height', 18, 32, 0]];
    var q = null, view = 'obj', seen = false, done = false, lens = null, inp, fbEl, taskEl, chk;
    function mm(u) { return (u / q.per).toFixed(q.dp); }
    function sgn(u) { return u === 0 ? '0' : (u > 0 ? '+' : '−') + mm(Math.abs(u)); }
    function instName() { return q.mic ? 'micrometer' : 'vernier, ' + (q.per === 10 ? '0.1' : '0.05') + ' mm'; }
    function edgy(u) { var t = ((u % 50) + 50) % 50; return t < 5 || t > 45; }

    b.stageSize(640, 400);
    var cInst = b.control({ id: 'inst', label: 'Instrument', type: 'select', value: 'mic', options: [['mic', 'Micrometer screw gauge'], ['ver', 'Vernier calipers']], onChange: function () { gen(false); } });
    var cVern = lvA ? b.control({ id: 'vern', label: 'Vernier scale', type: 'select', value: 10, options: [[10, '10 divisions, reads to 0.1 mm'], [20, '20 divisions, reads to 0.05 mm']], onChange: function () { gen(false); } }) : null;
    var cZero = b.control({ id: 'zmode', label: 'Zero errors', type: 'select', value: 'some', options: [['some', 'sometimes, as in a real laboratory'], ['always', 'every time'], ['never', 'never']], onChange: function () { gen(false); } });

    /* a new question. same = the same object and instrument, measured at another place */
    function gen(same) {
      var mic, per, o, n, zn = 0, t = 0, list;
      if (same && q) {
        mic = q.mic; per = q.per; o = q.o; zn = q.zn;
        do { n = q.base + Math.round(b.rand(-2.49, 2.49)); } while ((n < 5 || (mic && edgy(n + zn))) && ++t < 60);
        q = { mic: mic, per: per, lc: 1 / per, dp: per === 10 ? 1 : 2, o: o, n: n, zn: zn, base: q.base, place: q.place + 1, oid: q.oid };
      } else {
        mic = cInst() === 'mic'; per = mic ? 100 : cVern && cVern() === 20 ? 20 : 10; list = mic ? MIC : VER;
        do { o = list[Math.floor(Math.random() * list.length)]; } while (q && q.o === o && ++t < 5);
        if (cZero() === 'always' || (cZero() === 'some' && Math.random() < 0.45)) zn = (Math.random() < 0.5 ? -1 : 1) * (2 + Math.floor(Math.random() * (mic ? 4 : per === 20 ? 5 : 3)));
        t = 0; do { n = Math.round(b.rand(o[2], o[3]) * per); } while (mic && edgy(n + zn) && ++t < 60);
        q = { mic: mic, per: per, lc: 1 / per, dp: per === 10 ? 1 : 2, o: o, n: n, zn: zn, base: n, place: 1, oid: Date.now().toString(36) };
      }
      view = 'obj'; seen = false; done = false; lens = null;
      if (cVern) cVern.el.parentNode.style.display = cInst() === 'mic' ? 'none' : '';
      if (inp) {
        inp.value = ''; inp.disabled = false; chk.disabled = false; fbEl.hidden = true; fbEl.innerHTML = '';
        taskEl.innerHTML = 'Find the <b>' + q.o[1] + '</b> of the <b>' + q.o[0] + '</b>' + (q.place > 1 ? ' at place ' + q.place : '') + ' with the ' + (q.mic ? 'micrometer screw gauge' : 'vernier calipers') + '. Check the zero first.';
      }
      if (bZero) { bZero.textContent = 'Check the zero'; if (bAgain) bAgain.disabled = true; }
      b.note(''); b.redraw();
    }
    /* the reading explained step by step */
    function steps() {
      var per = q.per, zn = q.zn, u = q.n + zn, s = [], j, m;
      function vl(k) { return 'vernier line ' + k + (per === 10 ? '' : ' (counting the zero line as 0)'); }
      if (q.mic) {
        s.push(zn > 0 ? 'Zero check: with the jaws closed, thimble division ' + zn + ' is on the datum line. The zero error is +' + mm(zn) + ' mm.' : zn < 0 ? 'Zero check: with the jaws closed, thimble division ' + (50 + zn) + ' is on the datum line. That is ' + (-zn) + ' divisions before the zero, so the zero error is −' + mm(-zn) + ' mm.' : 'Zero check: with the jaws closed, the thimble zero is on the datum line. There is no zero error.');
        m = Math.floor(u / 50); j = u % 50;
        s.push('Sleeve: the last mark showing is ' + (m / 2).toFixed(1) + ' mm' + (m % 2 ? ' (the ' + (m - 1) / 2 + ' mm mark above the line, then one half-millimetre mark below it).' : m ? '.' : ' (only the zero mark).'));
        s.push('Thimble: division ' + j + ' is on the datum line. ' + j + ' × 0.01 = ' + (j / 100).toFixed(2) + ' mm.');
        s.push('Scale reading = ' + (m / 2).toFixed(2) + ' + ' + (j / 100).toFixed(2) + ' = ' + mm(u) + ' mm.');
      } else {
        s.push(zn > 0 ? 'Zero check: with the jaws closed, the vernier zero is to the right of the main-scale zero and ' + vl(zn) + ' lines up with a main-scale line. The zero error is +' + mm(zn) + ' mm.' : zn < 0 ? 'Zero check: with the jaws closed, the vernier zero is to the left of the main-scale zero and ' + vl(per + zn) + ' lines up. Zero error = −(1 − ' + mm(per + zn) + ') = −' + mm(-zn) + ' mm.' : 'Zero check: with the jaws closed, the two zero lines meet exactly. There is no zero error.');
        m = Math.floor(u / per); j = u % per;
        s.push(j ? 'Main scale: the last line before the vernier zero is ' + m + ' mm.' : 'Main scale: the vernier zero is exactly on the ' + m + ' mm line.');
        s.push('Vernier: ' + vl(j) + ' lines up with a main-scale line. ' + j + ' × ' + q.lc + ' = ' + mm(j) + ' mm.');
        s.push('Scale reading = ' + m + ' + ' + mm(j) + ' = ' + mm(u) + ' mm.');
      }
      if (zn) s.push('Corrected reading = scale reading − zero error = ' + mm(u) + ' − (' + sgn(zn) + ') = ' + mm(q.n) + ' mm.');
      if (lvA) s.push('Percentage uncertainty = (' + q.lc + ' ÷ ' + mm(q.n) + ') × 100 = ' + b.sig(100 / q.n, 2) + '%, taking the absolute uncertainty as one smallest division.');
      return s;
    }
    function check() {
      if (done || !q) return;
      var raw = String(inp.value).trim(), v = parseFloat(raw), per = q.per, tol = q.lc + 1e-6, tru = q.n / per, sc = (q.n + q.zn) / per, why = '', tips = [], ok;
      if (!isFinite(v)) { fbEl.hidden = false; fbEl.className = 'lbNote'; fbEl.textContent = 'Type your reading in mm first.'; return; }
      ok = Math.abs(v - tru) <= tol;
      if (!ok) {
        if (q.zn && Math.abs(v - sc) <= tol) why = 'You have given the scale reading. This instrument has a zero error, and you must subtract it.';
        else if (q.zn && Math.abs(v - (sc + q.zn / per)) <= tol) why = 'You corrected for the zero error the wrong way round. A positive zero error is subtracted. A negative zero error is added.';
        else if (q.mic && (Math.abs(Math.abs(v - tru) - 0.5) <= tol || Math.abs(Math.abs(v - sc) - 0.5) <= tol)) why = 'Your answer is about 0.5 mm out. Look again at the half-millimetre marks below the datum line.';
        else if (!q.mic && Math.abs(Math.abs(v - tru) - 1) <= tol) why = 'Your answer is 1 mm out. Use the last main-scale line before the zero of the vernier.';
        else if (Math.abs(v * 10 - tru) <= tol * 10) why = 'Check your unit. The answer is wanted in mm, not cm.';
      }
      b.record({ inst: instName(), obj: q.o[0] + ', ' + q.o[1] + (q.place > 1 ? ' (place ' + q.place + ')' : ''), ze: sgn(q.zn) + Z, yours: raw + Z, tru: mm(q.n) + Z, ok: ok ? 'yes' : 'no', pu: b.sig(100 / q.n, 2) + Z, y: v, t: tru, lc: q.lc, hasZ: q.zn ? 1 : 0, oid: q.oid, name: q.o[0], dim: q.o[1] });
      done = true; inp.disabled = true; chk.disabled = true; if (bAgain) bAgain.disabled = false;
      fbEl.hidden = false; fbEl.className = 'lbNote ' + (ok ? 'ok' : 'bad');
      fbEl.innerHTML = '<b>' + (ok ? 'Correct.' : 'Not correct.') + '</b> ' + (ok ? 'The ' + q.o[1] + ' is ' + mm(q.n) + ' mm.' : why) + '<ol style="margin:8px 0 0;padding-left:20px;display:grid;gap:4px;color:var(--ivory)">' + steps().map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol>';
      if (!seen) tips.push('You did not check for a zero error before you measured. Always close the instrument with nothing in it first.');
      if ((raw.split('.')[1] || '').length !== q.dp) tips.push('Write a ' + (q.mic ? 'micrometer' : 'vernier') + ' reading to ' + (q.dp === 1 ? 'one decimal place' : 'two decimal places') + ' in mm, for example ' + mm(q.n) + ', even when the last digit is 0.');
      b.note(tips.join(' '), 'gold'); b.redraw();
    }

    /* ---------- drawing ---------- */
    function ln(g, x1, y1, x2, y2, col, w) { A.line(g, [[x1, y1], [x2, y2]], col || C.ink, w || 1); }
    function micView(g, gap) {
      var s = 4, xa = 196, y = 92, g0 = gap * s, xs = xa + 80, tx = xs + 22 + g0;
      g.save(); g.strokeStyle = '#3a4350'; g.lineWidth = 14; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); g.moveTo(xa - 10, y); g.lineTo(xa - 26, y); g.lineTo(xa - 26, y + 58); g.lineTo(xs + 6, y + 58); g.lineTo(xs + 6, y + 14); g.stroke(); g.restore();
      A.rect(g, xa - 8, y - 5, 8, 10, C.metal); A.rect(g, xa + g0, y - 4, xs - xa - g0 + 2, 8, C.metal);
      A.rect(g, xs, y - 9, 80, 18, '#2a313b', C.rim); A.rect(g, tx, y - 14, 86, 28, '#3a4350', C.rim, 3); A.rect(g, tx + 86, y - 8, 16, 16, '#2a313b', C.rim, 2);
      if (gap) { if (q.o[4]) A.circle(g, xa + g0 / 2, y, Math.max(1.3, g0 / 2), C.gold); else A.rect(g, xa, y - 17, Math.max(1.6, g0), 34, C.gold); A.leader(g, q.o[0], xa - 14, y - 46, xa + g0 / 2, y - Math.max(4, q.o[4] ? g0 / 2 : 17) - 2, { color: C.gold, size: 11 }); }
      A.leader(g, 'anvil', xa - 44, y - 16, xa - 5, y - 3, { size: 11 }); A.leader(g, 'frame', xa - 52, y + 40, xa - 30, y + 40, { size: 11 });
      A.leader(g, 'spindle', xa + 30, y + 30, xa + g0 + 8, y + 4, { size: 11 }); A.leader(g, 'sleeve', xs + 34, y + 40, xs + 16, y + 9, { size: 11 });
      A.leader(g, 'thimble', tx + 56, y - 36, tx + 44, y - 14, { size: 11 }); A.leader(g, 'ratchet', tx + 116, y + 30, tx + 96, y + 8, { size: 11 });
    }
    function micScale(g, u) {
      var S = 28, X0 = 140, DY = 284, R = 108, r = u / 100, edge = X0 + r * S, idx = ((u % 50) + 50) % 50, last = Math.floor(u / 50), k, x, y, d, big, col;
      A.rect(g, 16, DY - 32, Math.max(2, edge - 14), 64, '#141a22'); ln(g, 16, DY - 32, edge, DY - 32, C.rim); ln(g, 16, DY + 32, edge, DY + 32, C.rim);
      ln(g, 26, DY, edge, DY, C.ink, 1.3);
      for (k = 0; k <= 50 && k / 2 <= r + 1e-6; k++) {
        x = X0 + k / 2 * S; col = done && k === last ? C.teal : C.ink;
        if (k % 2) ln(g, x, DY, x, DY + 10, col, done && k === last ? 2 : 1);
        else { big = k % 10 === 0; ln(g, x, DY, x, DY - (big ? 16 : 10), col, done && k === last ? 2 : big ? 1.4 : 1); if (big) A.label(g, k / 2, x, DY - 24, { align: 'center', color: C.ink, size: 10 }); }
      }
      g.save(); g.beginPath(); g.moveTo(edge, DY - 82); g.lineTo(edge + 26, DY - 100); g.lineTo(660, DY - 100); g.lineTo(660, DY + 100); g.lineTo(edge + 26, DY + 100); g.lineTo(edge, DY + 82); g.closePath(); g.fillStyle = '#1e2630'; g.fill(); g.strokeStyle = C.rim; g.lineWidth = 1; g.stroke(); g.restore();
      ln(g, edge + 26, DY - 100, edge + 26, DY + 100, 'rgba(255,255,255,.09)');
      for (x = edge + 84; x < 624; x += 7) ln(g, x, DY - 97, x, DY + 97, 'rgba(255,255,255,.06)');
      for (k = -6; k <= 6; k++) {
        d = idx + k; y = DY - R * Math.sin(k * 2 * Math.PI / 50); big = d % 5 === 0; col = done && !k ? C.gold : C.ink;
        ln(g, edge + 1, y, edge + (big ? 20 : 12), y, col, done && !k ? 2 : big ? 1.4 : 1);
        if (big) A.label(g, ((d % 50) + 50) % 50, edge + 30, y, { color: col, size: 10 });
      }
      A.label(g, 'datum line', 26, DY + 14, { size: 10 }); A.label(g, 'sleeve / mm', 26, DY - 18, { size: 10 }); A.label(g, 'thimble', edge + 60, DY - 88, { size: 10 });
    }
    function verView(g, gap) {
      var s = 2.6, x0 = 150, y = 66, g0 = gap * s, xj = x0 + 12 + g0, i;
      if (gap) { if (q.o[4]) A.circle(g, x0 + 12 + g0 / 2, y + 46, g0 / 2, C.gold); else A.rect(g, x0 + 12, y + 24, g0, 44, C.gold); }
      A.rect(g, x0 + 6, y - 20, 6, 22, '#3a4350', C.rim); A.rect(g, xj, y - 20, 6, 16, '#3a4350', C.rim);
      A.rect(g, x0, y, 400, 16, '#2a313b', C.rim); for (i = 0; i <= 140; i += 10) ln(g, x0 + 12 + i * s, y, x0 + 12 + i * s, y + 6, C.dim);
      A.rect(g, x0, y + 16, 12, 56, '#3a4350', C.rim); A.rect(g, xj, y + 16, 12, 56, '#3a4350', C.rim); A.rect(g, xj, y - 6, 70, 28, '#3a4350', C.rim, 3);
      A.leader(g, 'fixed jaw', x0 - 22, y + 50, x0 + 2, y + 50, { size: 11 }); A.leader(g, 'sliding jaw', xj + 40, y + 60, xj + 12, y + 50, { size: 11 });
      A.leader(g, 'vernier scale', xj + 62, y - 30, xj + 50, y - 6, { size: 11 }); A.label(g, 'main scale', x0 + 400, y + 30, { align: 'right', size: 11 });
      if (gap) A.label(g, q.o[0], x0 - 22, y + 24, { align: 'right', color: C.gold, size: 11 });
    }
    function verScale(g, u) {
      var per = q.per, S = per === 10 ? 20 : 28, V0 = per === 10 ? 104 : 64, BY = 276, r = u / per, dv = (per - 1) / per, hit = ((u % per) + per) % per, last = Math.floor(u / per), pair = (u + hit * (per - 1)) / per, m, j, x, big, col;
      function X(v) { return V0 + (v - r) * S; }
      x = Math.max(16, X(-2.5)); A.rect(g, x, BY - 64, 660 - x, 64, '#141a22', C.rim);
      for (m = 0; m <= 160; m++) {
        x = X(m); if (x < 18) continue; if (x > 622) break; big = m % 10 === 0; col = done && m === pair ? C.gold : done && m === last ? C.teal : C.ink;
        ln(g, x, BY, x, BY - (big ? 24 : m % 5 === 0 ? 17 : 11), col, col !== C.ink ? 2 : big ? 1.4 : 1); if (big && x > 30) A.label(g, m, x, BY - 34, { align: 'center', color: C.ink, size: 11 });
      }
      A.label(g, 'main scale / mm', 612, BY - 54, { align: 'right', size: 10 });
      A.rect(g, V0 - 20, BY, per * dv * S + 40, 64, '#1f2732', C.rim);
      for (j = 0; j <= per; j++) {
        x = V0 + j * dv * S; big = per === 10 ? j % 5 === 0 : j % 2 === 0; col = done && j === hit ? C.gold : C.ink;
        ln(g, x, BY, x, BY + (big ? 18 : 11), col, col !== C.ink ? 2 : big ? 1.4 : 1); if (per === 10 || j % 2 === 0) A.label(g, per === 10 ? j : j / 2, x, BY + 28, { align: 'center', color: col, size: 10 });
      }
      A.label(g, 'vernier scale' + (per === 20 ? ': 20 divisions, each numbered division is 0.1 mm' : ': 10 divisions'), V0 - 12, BY + 50, { size: 10 });
    }
    b.draw(function (g) {
      if (!q) return;
      var zero = view === 'zero', u = zero ? q.zn : q.n + q.zn, gap = zero ? 0 : q.n / q.per;
      A.label(g, zero ? 'Closed with nothing between the jaws (zero check)' : 'Closed on the ' + q.o[0], 20, 18, { color: C.ink, bold: true });
      A.label(g, 'reads to ' + q.lc + ' mm', 620, 18, { align: 'right', size: 11 });
      if (q.mic) micView(g, gap); else verView(g, gap);
      A.label(g, 'The scale, magnified. Point at it or touch it for a closer look.', 20, 170, { size: 11 });
      A.rect(g, 16, 180, 608, 208, '#0b0f14', C.rim, 10);
      g.save(); g.beginPath(); g.rect(17, 181, 606, 206); g.clip(); if (q.mic) micScale(g, u); else verScale(g, u); g.restore();
      if (lens) {
        var k = 2.5, lw = 300, lh = 136, lx = Math.max(8, Math.min(632 - lw, lens.x - lw / 2)), ly = 27;
        A.rect(g, lens.x - lw / k / 2, lens.y - lh / k / 2, lw / k, lh / k, null, C.gold, 3);
        A.rect(g, lx, ly, lw, lh, '#0b0f14', C.gold, 10);
        g.save(); g.beginPath(); g.rect(lx + 1, ly + 1, lw - 2, lh - 2); g.clip(); g.translate(lx + lw / 2 - lens.x * k, ly + lh / 2 - lens.y * k); g.scale(k, k); if (q.mic) micScale(g, u); else verScale(g, u); g.restore();
        A.label(g, '× 2.5', lx + 10, ly + 13, { color: C.gold, size: 11, bold: true });
      }
    });
    /* a magnifying glass that follows the pointer over the scale */
    b.onPointer(function (x, y, kind) { if (kind === 'up') return; lens = x > 16 && x < 624 && y > 176 && y < 392 ? { x: Math.max(76, Math.min(564, x)), y: q && !q.mic ? 282 : Math.max(208, Math.min(360, y)) } : null; b.redraw(); });
    var cv = document.querySelector('.lbStage');
    if (cv) { cv.style.touchAction = 'pan-y'; cv.style.cursor = 'zoom-in'; cv.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { lens = null; b.redraw(); } }); }

    var bNew = b.action('New object', function () { gen(false); }, { gold: true, id: 'new' });
    var bZero = b.action('Check the zero', function (bt) { view = view === 'zero' ? 'obj' : 'zero'; if (view === 'zero') seen = true; bt.textContent = view === 'zero' ? 'Close on the object' : 'Check the zero'; }, { id: 'zero' });
    var bAgain = lvA ? b.action('Same object, another place', function () { gen(true); b.note('A real object is never perfectly uniform, and a wire or rod is never perfectly round. Measure it at several places, and a wire in two directions at right angles, then use the mean.', 'gold'); }, { id: 'again' }) : null;

    var P = b.panel('Your reading');
    P.innerHTML = '<p id="lb-task" style="margin:0;font-size:.9rem"></p><label class="lbCtl"><span>Size of the object, corrected for any zero error / mm</span><input class="lbIn" id="lb-ans" type="number" step="any" inputmode="decimal" autocomplete="off"></label><div class="lbActions"><button type="button" class="btn sm gold" id="lb-check">Check my reading</button></div><div class="lbNote" id="lb-fb" hidden></div>';
    taskEl = P.querySelector('#lb-task'); inp = P.querySelector('#lb-ans'); chk = P.querySelector('#lb-check'); fbEl = P.querySelector('#lb-fb');
    chk.addEventListener('click', check); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });

    b.table({ title: 'Record of attempts', columns: [{ id: 'inst', head: 'Instrument' }, { id: 'obj', head: 'Object', text: true }, { id: 'ze', head: 'Zero error / mm' }, { id: 'yours', head: 'Your reading / mm' }, { id: 'tru', head: 'True reading / mm' }, { id: 'ok', head: 'Correct?' }].concat(lvA ? [{ id: 'pu', head: 'Percentage uncertainty / %' }] : []), empty: 'No attempts yet. Read the instrument, type your reading and press "Check my reading".' });
    b.conclusion(function (rows) {
      if (!rows.length) return '<span class="muted">Your score appears here after your first attempt. Aim for ten correct readings in a row.</span>';
      function tally(f) { var rs = rows.filter(f); return rs.length ? rs.filter(function (r) { return r.ok === 'yes'; }).length + ' out of ' + rs.length : ''; }
      var run = 0, i, h, m = tally(function (r) { return String(r.inst).indexOf('micro') === 0; }), v = tally(function (r) { return String(r.inst).indexOf('vern') === 0; }), z = tally(function (r) { return r.hasZ; }), ids = [], by = {};
      for (i = rows.length - 1; i >= 0 && rows[i].ok === 'yes'; i--) run++;
      h = 'Score: <b>' + tally(function () { return true; }) + '</b> correct. Correct in a row: <b>' + run + '</b>.' + (m ? ' Micrometer: ' + m + '.' : '') + (v ? ' Vernier calipers: ' + v + '.' : '') + (z ? ' Readings with a zero error: ' + z + '.' : '');
      if (lvA) {
        rows.forEach(function (r) { if (r.ok !== 'yes' || !r.oid || !isFinite(r.y)) return; if (!by[r.oid]) { by[r.oid] = []; ids.push(r.oid); } by[r.oid].push(r); });
        ids.forEach(function (id) {
          var rs = by[id], ys = rs.map(function (r) { return parseFloat(r.y); }), mean, unc, dp = rs[0].lc > 0.06 ? 1 : 2;
          if (rs.length < 3) return;
          mean = ys.reduce(function (a, c) { return a + c; }, 0) / ys.length; unc = Math.max(rs[0].lc, (Math.max.apply(null, ys) - Math.min.apply(null, ys)) / 2);
          h += '<br><b>' + esc(rs[0].name) + '</b>, ' + rs.length + ' correct readings at different places: mean ' + esc(rs[0].dim) + ' = <b>' + mean.toFixed(dp) + ' mm</b>. Uncertainty = half the range of the readings, or one smallest division if that is larger = ±' + unc.toFixed(dp) + ' mm, which is ' + b.sig(unc / mean * 100, 2) + '%.';
        });
      }
      return h;
    });
    b.questions(lvA ? [
      { q: 'The diameter of a wire is measured with a micrometer as 0.38 mm, with an uncertainty of ±0.01 mm. Calculate the percentage uncertainty in the diameter and in the cross-sectional area.', a: 'Percentage uncertainty in d = (0.01 ÷ 0.38) × 100 = 2.6%. The area is πd²/4, so its percentage uncertainty is 2 × 2.6% = 5.3%.', marks: 3 },
      { q: 'Why is the diameter of a wire measured at several places along its length, and in two directions at right angles?', a: 'The wire may not be uniform along its length and may not be perfectly round. Taking several readings and using the mean reduces the effect of these variations and of random errors, and shows how much the diameter varies.', marks: 2 },
      { q: 'A zero error is a systematic error. Explain why repeating the readings and taking a mean does not remove it, and state how it is dealt with.', a: 'A systematic error shifts every reading by the same amount in the same direction, so the mean is shifted by that amount too. Find the zero error with the instrument closed and subtract it from every reading (a negative zero error is therefore added).', marks: 3 },
      { q: 'A sheet of aluminium foil is about 0.02 mm thick. Explain why one reading with a micrometer is unsatisfactory and suggest a better method.', a: 'The uncertainty of ±0.01 mm is about 50% of the thickness. Fold the foil to make many layers, for example 32, measure the total thickness and divide by the number of layers. The percentage uncertainty is then much smaller.', marks: 3 }
    ] : [
      { q: 'With its jaws closed a micrometer reads 0.04 mm. It reads 2.57 mm when closed on a wire. What is the diameter of the wire?', a: 'The zero error is +0.04 mm. Diameter = 2.57 − 0.04 = 2.53 mm.', marks: 2 },
      { q: 'Why is a micrometer, not a ruler, used to measure the diameter of a thin wire?', a: 'A ruler can only be read to about 1 mm, which is as large as the diameter itself, so the reading would be very inaccurate. A micrometer reads to 0.01 mm, so the diameter can be measured precisely.', marks: 2 },
      { q: 'When vernier calipers reading to 0.1 mm are closed, the vernier zero is to the left of the main-scale zero and vernier line 8 lines up with a main-scale line. The calipers then read 31.4 mm on a rod. Find the zero error and the diameter of the rod.', a: 'Zero error = −(1.0 − 0.8) = −0.2 mm. Diameter = 31.4 − (−0.2) = 31.6 mm.', marks: 3 },
      { q: 'What is the ratchet on a micrometer for?', a: 'It slips, with a click, when the jaws grip the object, so the same small force is used every time. This stops the user over-tightening, which would squash the object and could damage the screw thread.', marks: 2 }
    ]);
    b.onReset(function () { gen(false); });
    gen(false);
  }
});
})();
