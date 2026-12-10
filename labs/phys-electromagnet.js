/* EduVerse lab: strength of an electromagnet. A coil on a core is lowered into a dish of paper clips and the clips
   it lifts are counted, three tries at each setting. The pull follows turns × current and levels off as the iron
   saturates. Soft iron lets go when the current stops; steel stays magnetised. A second view shows the field
   pattern with plotting compasses and what happens when the current is reversed. */
(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'phys-electromagnet',
  title: 'Strength of an electromagnet',
  papers: { o: 'Practical and Alternative to Practical papers' },
  aim: 'Investigate how the strength of an electromagnet depends on the current in the coil, the number of turns and the material of the core.',
  theory: 'A current in a coil of wire (a solenoid) gives a magnetic field like the field of a bar magnet. A soft iron core inside the coil becomes magnetised and makes the field much stronger. The electromagnet is stronger when the current is larger and when the coil has more turns. <b>Right-hand grip rule:</b> grip the coil with your right hand so that your fingers curl the way the conventional current flows round the turns. Your thumb then points to the N pole.',
  apparatus: ['large iron nail, steel rod and copper rod of the same size (cores)', 'about 2 m of insulated copper wire', 'low-voltage d.c. power supply', 'variable resistor (rheostat)', 'ammeter', 'switch and connecting leads', 'clamp stand', 'dish of steel paper clips, all the same size', 'plotting compasses'],
  method: [
    'Choose the core, the number of turns on the coil and the current. The variable resistor sets the current.',
    'Close the switch and check the ammeter reading.',
    'Lower the electromagnet into the dish of paper clips and lift it out. Count the clips it has lifted.',
    'Open the switch at once. Watch what happens to the clips, then record the try.',
    'Take three tries at each setting. The table works out the mean.',
    'Keep the number of turns the same and change the current. Use at least five currents.',
    'Then keep the current the same and change the number of turns. Use at least five values.',
    'Repeat one setting with the steel core, the copper core and no core, and compare.',
    'Change the view to see the field pattern with plotting compasses. Reverse the current and watch the compasses.'
  ],
  safety: [
    'Open the switch between readings. The coil gets hot, and a hot coil has a higher resistance, so the current falls.',
    'Use a low-voltage supply only and do not go above 3 A.',
    'Change one variable at a time and keep the others the same.',
    'Lower the electromagnet into the clips in the same way and to the same depth each time.',
    'Take three tries at each setting and use the mean, because the number of clips varies from try to try.'
  ],
  setup: function (b) {
    var C = b.col, A = b.art, W = 680, H = 440, NX = 440, TRAVEL = 126, WIRE = '#d99255';
    var CORE = {
      iron: { name: 'soft iron', f: 1, col: C.metal, label: 'soft iron nail (core)' },
      steel: { name: 'steel', f: 0.55, col: '#6d7f99', label: 'steel rod (core)' },
      air: { name: 'no core', f: 0.03, col: null, label: 'no core: coil on a card tube' },
      copper: { name: 'copper', f: 0.03, col: '#c0733f', label: 'copper rod (core)' }
    };
    var turns = 30, cur = 1.5, core = 'iron', on = false, rev = false, view = 'lift';
    var heat = 0, shownI = 0, rem = 0, hang = 0, pos = 0, moving = false, fall = null, sway = 0;
    var tries = [], kept = [], phase = 'idle', lastC = 0, lastK = 0, hotWarned = false, tm = 0, cvs = null;
    b.stageSize(W, H);

    function tanh(x) { var e = Math.exp(2 * x); return (e - 1) / (e + 1); }
    function effI() { return cur * (1 - 0.0025 * Math.max(0, heat - 15)); }   /* a hot coil has more resistance, so the current falls */
    /* mean number of clips an iron core lifts: proportional to turns × current at first, then levelling off as the iron saturates */
    function ironPull() { return 34 * tanh(turns * effI() / 130); }
    function measure() { shownI = effI() * (1 + b.noise(0.004)); }

    /* ---------- controls ---------- */
    var rdClips = b.readout('Clips lifted'), rdTries = b.readout('Tries at this setting');
    b.control({ id: 'view', label: 'View', type: 'select', value: 'lift', options: [['lift', 'Lifting paper clips'], ['field', 'Field pattern with plotting compasses']], onChange: function (v) { view = v; ui(); } });
    var cCore = b.control({ id: 'core', label: 'Core', type: 'select', value: 'iron', options: [['iron', 'Soft iron nail'], ['steel', 'Steel rod'], ['copper', 'Copper rod'], ['air', 'No core (air)']], onChange: function (v) { core = v; changed(true); } });
    var cTurns = b.control({ id: 'turns', label: 'Number of turns on the coil', type: 'range', min: 10, max: 60, step: 10, value: 30, onChange: function (v) { turns = v; changed(true); } });
    var cCur = b.control({ id: 'cur', label: 'Variable resistor: set the current to', type: 'range', min: 0.5, max: 3, step: 0.5, value: 1.5, unit: 'A', dp: 1, onChange: function (v) { cur = v; changed(false); } });
    var cRev = b.control({ id: 'rev', label: 'Reverse the current (swap the leads on the supply)', type: 'toggle', value: false, onChange: function (v) { rev = v; b.note('The current now flows the other way round the coil, so the N and S poles have changed ends. The electromagnet lifts just as many clips as before, because either pole attracts unmagnetised steel.' + (view === 'lift' ? ' Change the view to see the poles and the compasses.' : ''), 'gold'); } });

    function dropAll() { if (hang > 0) { fall = { from: hang, keep: 0, k: 0 }; hang = 0; b.tween(600, function (k) { if (fall) fall.k = k; }, function () { fall = null; }); } }
    /* a setting was changed: the three tries must all be at the same setting, so they start again */
    function changed(rebuild) {
      var had = tries.length > 0 || phase !== 'idle';
      tries = []; kept = []; phase = 'idle'; dropAll();
      if (rebuild && on) { on = false; b.note('The switch was opened while the electromagnet was changed.' + (had ? ' Your tries at the old setting were not complete, so start the three tries again.' : '')); }
      else if (had) b.note('You changed a setting before finishing three tries. The tries start again at the new setting.', 'gold');
      else b.note('');
      if (on) measure();
      rdClips.set('–'); ui();
    }

    var swBtn = b.action('Close the switch', function () {
      var keep = 0;
      on = !on;
      if (on) { if (phase === 'off') phase = 'idle'; measure(); tick(); b.note(''); ui(); return; }
      if (core === 'steel') {
        rem = Math.max(rem, 0.45 * CORE.steel.f * ironPull());                  /* steel keeps part of its magnetism */
        keep = Math.min(hang, Math.max(0, Math.round(0.45 * hang + b.noise(0.5))));
      }
      if (hang > keep) { fall = { from: hang, keep: keep, k: 0 }; hang = keep; b.tween(600, function (k) { if (fall) fall.k = k; }, function () { fall = null; }); }
      if (phase === 'lifted') {
        phase = 'off'; lastK = keep;
        if (core === 'steel') b.note('With the current off, the steel core still holds ' + keep + ' clip' + (keep === 1 ? '' : 's') + ': steel stays magnetised. Record this try.', 'ok');
        else if (lastC > 0) b.note('With the current off, all the clips fall' + (core === 'iron' ? ': soft iron loses its magnetism at once' : '') + '. Record this try.', 'ok');
        else b.note('No clips were lifted on this try. Record it as 0.', 'ok');
      } else b.note('');
      ui();
    }, { gold: true, id: 'switch' });
    var liftBtn = b.action('Lower into the clips and lift', function () {
      if (moving || view !== 'lift') return;
      moving = true; fall = null; ui();
      b.tween(800, function (k) { pos = k * k * (3 - 2 * k); }, function () {
        var mean = on ? CORE[core].f * ironPull() : 0, c, strong = core === 'steel' && rem > mean + 0.5;
        if (core === 'steel') mean = Math.max(mean, rem);
        c = mean < 0.05 ? 0 : Math.min(40, Math.max(0, Math.round(mean + b.noise(mean < 2 ? 0.4 : 0.9))));
        hang = c;
        b.tween(900, function (k) { pos = 1 - k * k * (3 - 2 * k); sway = 1 - k; }, function () {
          moving = false; pos = 0; sway = 0;
          if (on) {
            phase = 'lifted'; lastC = c; rdClips.set(String(c));
            b.note(strong ? 'The steel core is still magnetised from an earlier, stronger setting, so it lifts more clips than this current alone would. This is one reason steel is not used for the core.' : c ? 'Count the clips, then open the switch straight away so that the coil does not get hot.' : 'No clips were lifted. Open the switch and record the try as 0.', strong ? 'gold' : '');
          } else {
            phase = 'idle'; rdClips.set(c + ' (switch open)');
            b.note(c ? 'The switch is open, but the steel core has stayed magnetised from before. It lifts ' + c + ' clip' + (c === 1 ? '' : 's') + ' with no current. This try is not recorded.' : 'The switch is open, so there is no current in the coil and no clips are lifted. Close the switch first.', c ? 'gold' : 'bad');
          }
          ui();
        });
      });
    }, { id: 'lift' });
    var recBtn = b.action('Record this try', function () {
      if (phase !== 'off') return;
      tries.push(lastC); kept.push(lastK); phase = 'idle'; hang = 0; fall = null; rdClips.set('–');
      if (tries.length < 3) { b.note('Try ' + tries.length + ' of 3 recorded. Repeat with the same settings.'); ui(); return; }
      var sfx = core === 'iron' ? '' : ', ' + CORE[core].name, row = { core: CORE[core].name, N: turns, I: cur, c1: tries[0], c2: tries[1], c3: tries[2], k1: kept[0], k2: kept[1], k3: kept[2], gI: turns + ' turns' + sfx, gN: cur.toFixed(1) + ' A' + sfx };
      tries = []; kept = [];
      b.record(row);
      b.note('Three tries recorded and the mean worked out. Change one variable only and take the next set.', 'ok');
      ui();
    }, { id: 'record' });

    function ui() {
      swBtn.textContent = on ? 'Open the switch' : 'Close the switch';
      liftBtn.disabled = moving || view !== 'lift';
      recBtn.disabled = phase !== 'off';
      rdTries.set(tries.length ? tries.join(', ') + ' (' + tries.length + ' of 3)' : 'none yet');
    }
    function tick() {
      clearTimeout(tm);
      if (cvs && !cvs.isConnected) return;
      heat = on ? Math.min(60, heat + 0.4 * cur * cur) : Math.max(0, heat - 2);
      if (on) measure();
      if (heat > 30 && !hotWarned) { hotWarned = true; b.note('The coil is getting hot because the switch has been closed for too long. Its resistance has gone up, so the current is falling. Open the switch between readings.', 'bad'); }
      if (heat < 12) hotWarned = false;
      b.redraw();
      if (on || heat > 0) tm = setTimeout(tick, 1000);
    }

    /* ---------- drawing ---------- */
    function clip(g, x, y, a, col) {
      g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = col; g.lineWidth = 1.1; g.beginPath();
      g.moveTo(-3, 3); g.arc(0, 3, 3, Math.PI, 0); g.lineTo(3, 13); g.arc(0, 13, 3, 0, Math.PI); g.closePath();
      g.moveTo(-1.4, 6); g.lineTo(-1.4, 12); g.arc(0, 12, 1.4, Math.PI, 0, true); g.lineTo(1.4, 5);
      g.stroke(); g.restore();
    }
    function hung(g, j, tipY, t, dy, alpha) {                                  /* clip number j in the cluster under the tip */
      var s = j % 5, v = Math.floor(j / 5), a = (s - 2) * 0.26 + ((j * 7) % 5 - 2) * 0.04 + sway * 0.1 * Math.sin(9 * t + s);
      g.globalAlpha = alpha; clip(g, NX + v * 12.5 * Math.sin(a), tipY - 2 + v * 12.5 * Math.cos(a) + dy, -a, '#c9d2dc'); g.globalAlpha = 1;
    }
    function wireCol() { return on ? C.teal : C.ink; }
    function cells(g, x, y) { g.save(); g.translate(x, y); if (rev) g.scale(-1, 1); A.cell(g, 0, 0, 2); g.restore(); }
    function coilHot() { return heat > 30 ? C.bad : heat > 18 ? '#e8795c' : WIRE; }
    function drawLift(g, t) {
      var w = wireCol(), yTop = 76 + TRAVEL * pos, tipY = yTop + 170, pitch = Math.min(6, 132 / turns), c0 = yTop + 24, c1 = c0 + turns * pitch, k, y, cc = CORE[core];
      /* circuit */
      A.line(g, [[300, 66], [253, 66]], w); A.gauge(g, 240, 66, 'A'); A.line(g, [[227, 66], [177, 66]], w); A.swtch(g, 165, 66, on);
      A.line(g, [[153, 66], [100, 66]], w); cells(g, 90, 66); A.line(g, [[80, 66], [40, 66], [40, 236], [127, 236]], w);
      A.rheostat(g, 150, 236, 46); A.line(g, [[173, 236], [300, 236]], w);
      A.label(g, 'd.c. supply', 90, 42, { align: 'center', size: 11 }); A.label(g, 'switch ' + (on ? '(closed)' : '(open)'), 165, 42, { align: 'center', size: 11 });
      A.label(g, 'ammeter', 240, 42, { align: 'center', size: 11 }); A.label(g, 'variable resistor', 150, 266, { align: 'center', size: 11 });
      A.label(g, rev ? '–' : '+', 74, 80, { align: 'center', size: 12, color: C.ink }); A.label(g, rev ? '+' : '–', 107, 80, { align: 'center', size: 12, color: C.ink });
      A.meter(g, 102, 300, { label: 'AMMETER', value: on ? shownI.toFixed(2) : '0.00', unit: 'A' });
      g.save(); g.strokeStyle = w; g.lineWidth = 1.4; g.beginPath();
      g.moveTo(300, 66); g.bezierCurveTo(370, 66, 380, c0 - 4, NX - 9, c0);
      g.moveTo(300, 236); g.bezierCurveTo(360, 236, 380, c1 + 26, NX - 9, c1 + 2); g.stroke(); g.restore();
      /* bench, dish and the pile of clips */
      A.line(g, [[330, 424], [660, 424]], C.faint, 1);
      for (k = 0; k < 46; k++) clip(g, 366 + (k * 53) % 148, 391 + (k * 29) % 12, k * 1.7, C.dim);
      A.line(g, [[348, 384], [357, 418], [523, 418], [532, 384]], C.glass, 2);
      A.label(g, 'dish of\npaper clips', 338, 396, { align: 'right', size: 11 });
      /* clamp stand */
      A.stand(g, 606, 28, 396, yTop + 10, -(606 - NX - 8));
      A.label(g, 'clamp stand', 606, 16, { align: 'center', size: 11 });
      /* core */
      if (cc.col) {
        A.rect(g, NX - 8, yTop, 16, 5, cc.col); A.rect(g, NX - 4.5, yTop + 5, 9, 157, cc.col);
        g.save(); g.fillStyle = cc.col; g.beginPath(); g.moveTo(NX - 4.5, yTop + 162); g.lineTo(NX + 4.5, yTop + 162); g.lineTo(NX, tipY); g.closePath(); g.fill(); g.restore();
      } else A.rect(g, NX - 5, yTop, 10, 170, 'rgba(255,255,255,.04)', C.faint);
      A.rect(g, NX - 11, yTop + 4, 22, 12, C.dark, C.metal, 2);
      /* coil */
      g.save(); g.strokeStyle = coilHot(); g.lineWidth = Math.min(2, pitch * 0.55); g.beginPath();
      for (k = 0; k < turns; k++) { y = c0 + k * pitch; g.moveTo(NX - 9, y + pitch * 0.7); g.lineTo(NX + 9, y); }
      g.stroke(); g.restore();
      A.label(g, cc.label, NX + 18, yTop + 46, { size: 11 });
      A.label(g, 'coil: ' + turns + ' turns of\ninsulated copper wire', NX + 18, yTop + 64, { size: 11 });
      if (heat > 18) A.label(g, heat > 30 ? 'The coil is hot' : 'The coil is warm', NX + 18, yTop + 100, { size: 11, color: heat > 30 ? C.bad : C.gold });
      /* clips on the electromagnet, and clips falling off */
      for (k = 0; k < hang; k++) hung(g, k, tipY, t, 0, 1);
      if (fall) for (k = fall.keep; k < fall.from; k++) hung(g, k, tipY, t, fall.k * fall.k * (400 - tipY - 12 * Math.floor(k / 5)), 1 - 0.5 * fall.k);
    }

    /* field pattern: the two ends of the coil act as poles. Lines are traced from the left pole to the middle and mirrored. */
    var FX = 340, FY = 200, FL = 100, fieldLines = null;
    function fieldAt(x, y) {
      var ax = x - (FX - FL), ay = y - FY, bx = x - (FX + FL), by = y - FY, ra = Math.pow(ax * ax + ay * ay, 1.5) + 1, rb = Math.pow(bx * bx + by * by, 1.5) + 1;
      return [ax / ra - bx / rb, ay / ra - by / rb];                           /* points away from the left pole and towards the right pole */
    }
    function trace() {
      var out = [], angs = [22, 45, 72, 100], i, s, a, x, y, f, n, pts, k;
      for (i = 0; i < angs.length; i++) for (s = -1; s <= 1; s += 2) {
        a = (180 - angs[i]) * Math.PI / 180; x = FX - FL + 14 * Math.cos(a); y = FY + s * 14 * Math.sin(a); pts = [[x, y]];
        for (k = 0; k < 900 && x < FX && x > 6 && y > 6 && y < H - 6; k++) { f = fieldAt(x, y); n = Math.sqrt(f[0] * f[0] + f[1] * f[1]) || 1; x += 2 * f[0] / n; y += 2 * f[1] / n; pts.push([x, y]); }
        out.push({ pts: pts, closed: x >= FX });
      }
      return out;
    }
    function compass(g, x, y, f) {
      var n = Math.sqrt(f[0] * f[0] + f[1] * f[1]) || 1, ux = f[0] / n, uy = f[1] / n;
      A.circle(g, x, y, 14, '#0d1117', C.glass);
      g.save(); g.fillStyle = C.bad; g.beginPath(); g.moveTo(x + ux * 11, y + uy * 11); g.lineTo(x - uy * 3.4, y + ux * 3.4); g.lineTo(x + uy * 3.4, y - ux * 3.4); g.closePath(); g.fill();
      g.fillStyle = C.metal; g.beginPath(); g.moveTo(x - ux * 11, y - uy * 11); g.lineTo(x - uy * 3.4, y + ux * 3.4); g.lineTo(x + uy * 3.4, y - ux * 3.4); g.closePath(); g.fill(); g.restore();
      A.circle(g, x, y, 1.6, C.ink);
    }
    function drawField(g) {
      var w = wireCol(), cc = CORE[core], dir = rev ? -1 : 1, pitch = 170 / turns, k, x, i, p, q, m, f, col;
      var strength = Math.min(1, CORE[core].f * ironPull() / 30 + 0.25), spots = [[118, FY], [562, FY], [340, 96], [340, 304], [206, 112], [474, 112], [206, 288], [474, 288]];
      if (!fieldLines) fieldLines = trace();
      /* field lines, drawn only while the current flows */
      if (on) {
        col = 'rgba(89,168,255,' + (0.3 + 0.6 * strength).toFixed(2) + ')';
        fieldLines.forEach(function (ln) {
          var mir = ln.pts.map(function (pt) { return [2 * FX - pt[0], pt[1]]; }), mid = ln.pts.length - 1, at = ln.closed ? mid : Math.floor(ln.pts.length * 0.55);
          A.line(g, ln.pts, col, 1.2); A.line(g, mir, col, 1.2);
          p = ln.pts[Math.max(0, at - 3)]; q = ln.pts[at];
          if (ln.closed) { if (dir > 0) A.arrow(g, p[0], p[1], q[0] + 4, q[1], col, 1.2); else A.arrow(g, 2 * FX - p[0], p[1], 2 * FX - q[0] - 4, q[1], col, 1.2); }
          else {
            if (dir > 0) { A.arrow(g, p[0], p[1], q[0], q[1], col, 1.2); A.arrow(g, 2 * FX - q[0], q[1], 2 * FX - p[0], p[1], col, 1.2); }
            else { A.arrow(g, q[0], q[1], p[0], p[1], col, 1.2); A.arrow(g, 2 * FX - p[0], p[1], 2 * FX - q[0], q[1], col, 1.2); }
          }
        });
        A.line(g, [[10, FY], [FX - FL - 14, FY]], col, 1.2); A.line(g, [[FX + FL + 14, FY], [W - 10, FY]], col, 1.2);
        if (dir > 0) { A.arrow(g, 190, FY, 176, FY, col, 1.2); A.arrow(g, 504, FY, 490, FY, col, 1.2); }
        else { A.arrow(g, 176, FY, 190, FY, col, 1.2); A.arrow(g, 490, FY, 504, FY, col, 1.2); }
      }
      /* circuit along the bottom */
      A.line(g, [[255, FY + 22], [250, FY + 40], [250, 408], [256, 408]], w); A.gauge(g, 269, 408, 'A'); A.line(g, [[282, 408], [290, 408]], w); A.rheostat(g, 313, 408, 46);
      A.line(g, [[336, 408], [346, 408]], w); cells(g, 356, 408); A.line(g, [[366, 408], [381, 408]], w); A.swtch(g, 393, 408, on); A.line(g, [[405, 408], [430, 408], [430, FY + 40], [425, FY + 22]], w);
      A.label(g, rev ? '–' : '+', 343, 392, { align: 'center', size: 12, color: C.ink }); A.label(g, rev ? '+' : '–', 369, 392, { align: 'center', size: 12, color: C.ink });
      if (on) { if (dir > 0) { A.arrow(g, 250, 330, 250, 300, w); A.arrow(g, 430, 300, 430, 330, w); } else { A.arrow(g, 250, 300, 250, 330, w); A.arrow(g, 430, 330, 430, 300, w); } A.label(g, 'current', 244, 315, { align: 'right', size: 10, color: C.teal }); }
      A.label(g, 'switch ' + (on ? '(closed)' : '(open)'), 440, 426, { size: 10 });
      /* core and coil */
      if (cc.col) A.rect(g, FX - FL, FY - 9, 2 * FL, 18, cc.col, null, 2); else A.rect(g, FX - FL, FY - 9, 2 * FL, 18, 'rgba(255,255,255,.04)', C.faint, 2);
      g.save(); g.strokeStyle = coilHot(); g.lineWidth = Math.min(2.2, pitch * 0.5); g.beginPath();
      for (k = 0; k < turns; k++) { x = FX - 85 + k * pitch; g.moveTo(x, FY + 22); g.lineTo(x + pitch * 0.45, FY - 22); }
      g.stroke(); g.restore();
      if (on) for (i = 1; i <= 3; i++) { x = FX - 85 + Math.round(turns * i / 4) * pitch + pitch * 0.22; if (dir > 0) A.arrow(g, x, FY + 6, x, FY - 8, C.ink, 1.6); else A.arrow(g, x, FY - 6, x, FY + 8, C.ink, 1.6); }
      A.label(g, cc.label + ', ' + turns + ' turns', FX, FY - 36, { align: 'center', size: 11 });
      if (on) {
        A.label(g, dir > 0 ? 'N' : 'S', FX - FL - 2, FY - 22, { align: 'right', size: 18, bold: true, color: dir > 0 ? C.bad : C.blue });
        A.label(g, dir > 0 ? 'S' : 'N', FX + FL + 2, FY - 22, { align: 'left', size: 18, bold: true, color: dir > 0 ? C.blue : C.bad });
      }
      /* plotting compasses */
      spots.forEach(function (s) { f = on ? fieldAt(s[0], s[1]) : [0, -1]; compass(g, s[0], s[1], on ? [f[0] * dir, f[1] * dir] : f); });
      A.leader(g, 'plotting compass', 548, 70, 484, 104, { size: 11 });
      A.meter(g, 572, 14, { label: 'AMMETER', value: on ? shownI.toFixed(2) : '0.00', unit: 'A' });
      A.label(g, on ? 'The red end of each needle points along the field line.\nOutside the coil the field runs from the N pole to the S pole.' : 'The switch is open. With no current there is no field from the coil,\nso every compass points north (up the page).', 14, 20, { size: 11, color: on ? C.ink : C.gold });
      if (on) A.label(g, 'White arrows on the coil: current in the front of the turns', 14, 426, { size: 10 });
    }
    b.draw(function (g, t) { cvs = g.canvas; if (view === 'field') drawField(g); else drawLift(g, t); });

    /* ---------- results ---------- */
    function num(v) { v = parseFloat(v); return isFinite(v) ? v : null; }
    function mean3(a, c, d) { a = num(a); c = num(c); d = num(d); return a == null || c == null || d == null ? NaN : (a + c + d) / 3; }
    b.table({ columns: [
      { id: 'core', head: 'Core', text: true }, { id: 'N', head: 'Turns', dp: 0 }, { id: 'I', head: 'Current / A', dp: 1 },
      { id: 'c1', head: 'Try 1', dp: 0 }, { id: 'c2', head: 'Try 2', dp: 0 }, { id: 'c3', head: 'Try 3', dp: 0 },
      { id: 'mean', head: 'Mean', dp: 1, calc: function (r) { return mean3(r.c1, r.c2, r.c3); } },
      { id: 'kept', head: 'Kept when off', dp: 1, calc: function (r) { return mean3(r.k1, r.k2, r.k3); } }
    ], title: 'Results table: number of paper clips lifted', empty: 'No readings yet. Close the switch, lift the clips, count them, open the switch and record the try. Three tries make one row.' });
    /* each graph shows the sets of readings in which that variable was really changed (two or more values) */
    function sweep(group, xcol) {
      return function (r) {
        var seen = {}, any = false, k;
        b.rows().forEach(function (q) { (seen[q[group]] = seen[q[group]] || {})[q[xcol]] = 1; });
        for (k in seen) if (Object.keys(seen[k]).length >= 2) any = true;
        return !any || Object.keys(seen[r[group]] || {}).length >= 2;
      };
    }
    b.graph({ title: 'Mean number of clips against current', x: 'I', y: 'mean', xLabel: 'current / A', yLabel: 'mean number of clips lifted', fit: 'smooth', series: 'gI', filter: sweep('gI', 'I') });
    b.graph({ title: 'Mean number of clips against number of turns', x: 'N', y: 'mean', xLabel: 'number of turns', yLabel: 'mean number of clips lifted', fit: 'smooth', series: 'gN', filter: sweep('gN', 'N') });
    /* the largest set of rows that share one value of `group` and differ in `xcol`, in order of xcol */
    function best(rows, group, xcol) {
      var sets = {}, pick = null, k;
      rows.forEach(function (r) { if (num(r.mean) == null) return; (sets[r[group]] = sets[r[group]] || {})[num(r[xcol])] = r; });
      for (k in sets) if (Object.keys(sets[k]).length >= 2 && (!pick || Object.keys(sets[k]).length > Object.keys(sets[pick]).length)) pick = k;
      if (!pick) return null;
      return { name: pick, rows: Object.keys(sets[pick]).map(parseFloat).sort(function (a, c) { return a - c; }).map(function (x) { return sets[pick][x]; }) };
    }
    function trend(set, xcol, unit, word) {
      var a = set.rows[0], z = set.rows[set.rows.length - 1], up = z.mean > a.mean, steady = true, i;
      for (i = 1; i < set.rows.length; i++) if (set.rows[i].mean < set.rows[i - 1].mean - 1) steady = false;
      return 'With ' + EV.esc(set.name) + ', the mean number of clips went from <b>' + a.mean.toFixed(1) + '</b> at ' + num(a[xcol]) + unit + ' to <b>' + z.mean.toFixed(1) + '</b> at ' + num(z[xcol]) + unit + '. ' +
        (up ? word + (steady ? '' : ' One of your points does not follow the trend: repeat that reading.') : 'This does not show the expected increase: check and repeat these readings.');
    }
    b.conclusion(function (rows) {
      var h = [], sI = best(rows, 'gI', 'I'), sN = best(rows, 'gN', 'N'), by = {}, k, parts, cores, iron = null, steel = null;
      if (!rows.length) return '<span class="muted">Record three tries at each setting. Your conclusion builds here as you change the current, the number of turns and the core.</span>';
      h.push(sI ? '<strong>Current.</strong> ' + trend(sI, 'I', ' A', 'A larger current makes the electromagnet stronger.') : '<span class="muted"><strong>Current.</strong> Keep the turns and the core the same and record two or more different currents.</span>');
      h.push(sN ? '<strong>Turns.</strong> ' + trend(sN, 'N', ' turns', 'More turns on the coil make the electromagnet stronger.') : '<span class="muted"><strong>Turns.</strong> Keep the current and the core the same and record two or more different numbers of turns.</span>');
      if (sI && sI.rows.length >= 4 || sN && sN.rows.length >= 4) h.push('If your line curves and flattens at the highest values, the core is close to being fully magnetised, so a further increase adds little.');
      /* cores compared at the same turns and current */
      rows.forEach(function (r) { if (num(r.mean) == null) return; k = num(r.N) + ' turns and ' + num(r.I).toFixed(1) + ' A'; (by[k] = by[k] || {})[r.core] = r; if (r.core === 'soft iron' && num(r.kept) != null) iron = r; if (r.core === 'steel' && num(r.kept) != null) steel = r; });
      cores = null; for (k in by) if (Object.keys(by[k]).length >= 2 && (!cores || Object.keys(by[k]).length > Object.keys(by[cores]).length)) cores = k;
      if (cores) {
        parts = Object.keys(by[cores]).map(function (c) { return EV.esc(c) + ' <b>' + by[cores][c].mean.toFixed(1) + '</b>'; });
        h.push('<strong>Core.</strong> At ' + cores + ' the mean number of clips was: ' + parts.join(', ') + '. A soft iron core gives the strongest electromagnet. Copper is not a magnetic material, so a copper core is no better than no core.');
      } else h.push('<span class="muted"><strong>Core.</strong> Repeat one setting with a different core to compare the cores.</span>');
      if (iron && steel) h.push('After the switch was opened, the soft iron core kept <b>' + iron.kept.toFixed(1) + '</b> clips and the steel core kept <b>' + steel.kept.toFixed(1) + '</b>. Soft iron is a temporary magnet: it loses its magnetism when the current stops, so the electromagnet can be switched off. Steel stays magnetised, so it is used for permanent magnets, not for electromagnet cores.');
      return h.join('<br><br>');
    });
    b.questions([
      { q: 'Why is soft iron, and not steel, used for the core of an electromagnet?', a: 'Soft iron is easy to magnetise and loses its magnetism as soon as the current is switched off, so the electromagnet can be turned on and off. Steel keeps its magnetism (it becomes a permanent magnet), so it would not let go of the load when the current stops.', marks: 2 },
      { q: 'Explain why the coil gets hot, and why the switch should be opened between readings.', a: 'The wire has resistance, so the current transfers energy to the wire by heating. A hot wire has a higher resistance, so the current falls and the readings are no longer for the current that was set. The hot coil could also burn you or damage the insulation.', marks: 3 },
      { q: 'A student investigates how the current affects the strength. State how to make this a fair test.', a: 'Change only the current. Keep the number of turns, the core, the size and type of paper clips and the way the electromagnet is lowered into the clips the same. Repeat each reading and take the mean.', marks: 2 },
      { q: 'Counting paper clips is not a precise way to measure the strength of an electromagnet. Explain why, and suggest a better method.', a: 'The count can only change by a whole clip, and it depends on how the clips happen to lie and hang from each other, so repeats differ. A better method is to measure the force needed to pull a piece of iron off the electromagnet with a newton meter, or to hold the electromagnet a fixed distance above a piece of iron on a balance and record the change in the balance reading.', marks: 3 }
    ]);
    b.onReset(function () {
      clearTimeout(tm); on = false; rev = false; view = 'lift'; turns = 30; cur = 1.5; core = 'iron'; heat = 0; rem = 0; hang = 0; pos = 0; fall = null; sway = 0; hotWarned = false;
      tries = []; kept = []; phase = 'idle';
      cCore.set('iron'); cTurns.set(30); cCur.set(1.5); cRev.set(false); document.getElementById('lb-view').value = 'lift';
      rdClips.set('–'); b.note(''); ui();
    });
    rdClips.set('–'); ui();
  }
});
})();
