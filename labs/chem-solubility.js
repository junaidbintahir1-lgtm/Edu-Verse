/* EduVerse lab: solubility curve. A weighed mass of salt and a measured volume of water are heated in a boiling tube
   until the solid dissolves. The tube then cools and the student records the temperature at which crystals first
   appear: at that temperature the solution is just saturated. More water is added and the run is repeated.
   The cooling is live, so a late reading gives a low temperature, as it does in a real lab. */
(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'chem-solubility',
  title: 'Solubility curve',
  papers: 'Practical and Alternative to Practical papers',
  aim: 'Find the temperature at which crystals first appear in solutions of a salt of different concentrations, and use the results to plot a solubility curve.',
  theory: 'The solubility of a salt is the maximum mass that dissolves in 100 g of water at a given temperature. A solution that holds this mass is saturated. When a hot solution cools, crystals first appear at the temperature at which it is just saturated, so at that temperature <b>solubility = mass of salt ÷ mass of water × 100</b>.',
  apparatus: ['boiling tube held in a clamp', 'thermometer, −10 °C to 110 °C', 'beaker of water on a tripod and gauze (the water bath)', 'Bunsen burner', 'balance reading to 0.01 g', 'burette filled with distilled water', 'beaker of cold water', 'potassium nitrate, potassium chloride and sodium chloride'],
  method: [
    'Choose the salt and the mass to weigh out. The balance shows the mass that went into the boiling tube. The tube also holds 10.0 cm³ of distilled water from the burette. 1 cm³ of water has a mass of 1 g.',
    'Heat the tube in the water bath. Stir until all the solid has dissolved and the solution is clear.',
    'Lift the tube out and let it cool. Keep stirring and watch the solution closely.',
    'At the moment the first crystals appear, record the temperature.',
    'Add 2 cm³ more water from the burette (or start a fresh tube with a different mass of salt). Heat again until the crystals dissolve, then cool and record the new temperature.',
    'Repeat until you have about six points. For each one, solubility = mass of salt ÷ mass of water × 100.',
    'Plot solubility against temperature, draw a smooth curve, and use it for the two tasks under the graph.'
  ],
  safety: [
    'Wear eye protection. Potassium nitrate is oxidising: keep it away from the flame and from anything that burns.',
    'The water bath is close to boiling. Move the tube with its clamp, not with your fingers.',
    'Stir gently. The bulb of a thermometer is thin and breaks easily.',
    'Keep stirring as the tube cools, so the whole solution is at the temperature the thermometer shows.',
    'Cool slowly near the temperature where you expect crystals. Fast cooling makes the first crystals appear late.',
    'Read the thermometer at eye level, to the nearest 0.5 °C.'
  ],
  setup: function (b) {
    var C = b.col, A = b.art, ROOM = 20, COLD = 12, VMAX = 30;
    /* solubility in g per 100 g of water at 0, 10, 20 ... 100 °C (data-book values) */
    var SALTS = {
      kno3: { name: 'potassium nitrate', f: 'KNO₃', s: [13.3, 20.9, 31.6, 45.8, 63.9, 85.5, 110, 138, 169, 202, 246], min: 4, max: 16, step: 1, def: 14 },
      kcl: { name: 'potassium chloride', f: 'KCl', s: [28.0, 31.2, 34.2, 37.2, 40.1, 42.6, 45.8, 48.5, 51.3, 53.9, 56.3], min: 3.6, max: 5.2, step: 0.2, def: 5.2 },
      nacl: { name: 'sodium chloride', f: 'NaCl', s: [35.7, 35.8, 36.0, 36.3, 36.6, 37.0, 37.3, 37.8, 38.4, 39.0, 39.8], min: 3.6, max: 3.85, step: 0.05, def: 3.8 }
    };
    var salt = 'kno3', ms = 14, vol = 10, mw = 10, md = 0, Tt = ROOM, Tb = ROOM, burner = false, pos = 'air', phase = 'new';
    var clear = false, form = 'pile', firstT = null, stale = false, frozen = null, sc = 0.5, tsatNow = 0, told = {}, nRows = 0;

    /* smooth curve through the data-book values */
    function sol(k, T) {
      var s = SALTS[k].s, x = Math.max(0, Math.min(100, T)) / 10, i = Math.min(9, Math.floor(x)), u = x - i;
      var p0 = s[Math.max(0, i - 1)], p1 = s[i], p2 = s[i + 1], p3 = s[Math.min(10, i + 2)];
      return 0.5 * (2 * p1 + (p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (3 * p1 - p0 - 3 * p2 + p3) * u * u * u);
    }
    /* temperature at which a solution of c g per 100 g of water is just saturated */
    function tsat(k, c) {
      var lo = 0, hi = 100, i, mid;
      if (c <= sol(k, 0)) return -5; if (c >= sol(k, 100)) return 105;
      for (i = 0; i < 40; i++) { mid = (lo + hi) / 2; if (sol(k, mid) < c) lo = mid; else hi = mid; }
      return (lo + hi) / 2;
    }
    function cap() { return sol(salt, Tt) * mw / 100; }
    function say(html, kind) { b.note(html, kind); }

    var T = b.timer({ label: 'Lab clock', speed: 10, onTick: function (t, dt) { step(dt); } });
    var cSalt = b.control({ id: 'salt', label: 'Salt', type: 'select', value: 'kno3', options: [['kno3', 'Potassium nitrate, KNO₃'], ['kcl', 'Potassium chloride, KCl'], ['nacl', 'Sodium chloride, NaCl']],
      onChange: function (v) { salt = v; setRange(); weigh(); say(v === 'nacl' ? 'Sodium chloride is here as a contrast. Its solubility changes very little with temperature, so a tiny change in mass moves the crystallising temperature a long way. Use the beaker of cold water for the smallest masses.' : 'A fresh tube of ' + SALTS[v].name + ' is ready. Heat it in the water bath until all the solid dissolves.'); } });
    var cMass = b.control({ id: 'mass', label: 'Mass of salt to weigh out (about)', type: 'range', min: 4, max: 16, step: 1, value: 14, unit: 'g', dp: 2, onChange: function () { weigh(); } });
    var cAdd = b.control({ id: 'addvol', label: 'Water to add each time', type: 'select', value: 2, options: [[1, '1.0 cm³'], [2, '2.0 cm³'], [5, '5.0 cm³']], onChange: function () { ui(); } });
    var cCool = b.control({ id: 'coolin', label: 'Cool the tube', type: 'select', value: 'air', options: [['air', 'in the air'], ['cold', 'in a beaker of cold water']],
      onChange: function (v) { if (phase === 'cool' && v === 'cold') say('The tube is now in cold water and cools much faster. Watch closely: with fast cooling the first crystals tend to appear late, so the reading can be a little low.', 'gold'); } });

    function setRange() { var s = SALTS[salt], el = cMass.el; el.min = s.min; el.max = s.max; el.step = s.step; cMass.set(s.def); }
    /* weigh the salt into a clean boiling tube and run in 10.0 cm³ of water */
    function weigh() {
      ms = Math.round((cMass() + b.rand(-0.03, 0.03)) * 100) / 100;
      vol = 10; mw = 10 + b.noise(0.02); Tt = ROOM; pos = 'air'; burner = false; phase = 'new';
      md = 0.6 * Math.min(ms, cap()); clear = false; form = 'pile'; firstT = null; stale = false; frozen = null; told = {};
      tsatNow = tsat(salt, ms / mw * 100);
      ui();
    }
    function ui() {
      if (!heat) return;
      heat.disabled = phase === 'heat'; cool.disabled = phase !== 'heat';
      rec.disabled = !(phase === 'cool' || phase === 'read');
      add.disabled = phase === 'read' || vol + cAdd() > VMAX + 1e-9;
      var locked = !(phase === 'new' && vol === 10); cSalt.disable(locked); cMass.disable(locked);
    }

    /* one step of the lab clock: temperatures, dissolving and crystallising */
    function step(dt) {
      var inCold = pos === 'air' && cCool() === 'cold', target;
      Tb += ((burner ? 97 : ROOM) - Tb) * (1 - Math.exp(-dt / (burner ? 110 : 1800)));
      if (pos === 'bath') Tt += (Tb - Tt) * (1 - Math.exp(-dt / 25));
      else Tt += ((inCold ? COLD : ROOM) - Tt) * (1 - Math.exp(-dt / (inCold ? 150 : 450)));
      if (clear && cap() < ms && Tt <= tsatNow - sc - (inCold ? 0.5 : 0)) { clear = false; form = 'specks'; firstT = Tt; stale = false; }
      if (!clear) {
        target = Math.min(ms, cap());
        md += (target - md) * (1 - Math.exp(-dt / (target > md ? 12 : 5)));
        if (cap() >= ms && ms - md < 0.015) { md = ms; clear = true; firstT = null; stale = false; }
      }
      if (phase === 'cool' && clear) {
        if (!inCold && Tt < 36 && !told.slow) { told.slow = 1; say('The solution is still clear. Cooling in the air is slow near room temperature. If you wish, stand the tube in the beaker of cold water (see “Cool the tube”).'); }
        if (!inCold && Tt < ROOM + 2.5 && !told.room) { told.room = 1; say('The tube is almost at room temperature and no crystals have appeared. Stand it in the beaker of cold water to cool it further.', 'gold'); }
        if (inCold && Tt < COLD + 1.5) { T.pause(); phase = 'done'; ui(); say('No crystals have appeared even at ' + Math.round(Tt) + ' °C, so this solution is not saturated at any temperature you can reach here. Start a fresh tube with more salt.', 'gold'); }
      }
    }

    function hsh(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
    b.stageSize(640, 400);
    b.draw(function (g, t) {
      var s = SALTS[salt], inBath = pos === 'bath', coldSel = cCool() === 'cold', run = T.running(), i;
      var tx = inBath ? 152 : 387, ty = inBath ? 118 : 150, tw = 36, th = 186, r = tw / 2, cx = tx + r, armY = inBath ? 150 : 182;
      var shownT = frozen != null ? frozen : Tt, hb = Math.max(0, Math.min(1, (Tb - ROOM) / 75));
      A.line(g, [[20, 393], [620, 393]], C.faint, 1);
      A.label(g, s.name.charAt(0).toUpperCase() + s.name.slice(1) + ', ' + s.f, 20, 22, { color: C.ink, bold: true, size: 13 });
      /* water bath on a tripod and gauze, with the Bunsen burner under it */
      A.line(g, [[92, 320], [80, 392]], C.metal, 3); A.line(g, [[248, 320], [260, 392]], C.metal, 3); A.line(g, [[84, 320], [256, 320]], C.metal, 3);
      A.bunsen(g, 170, 392, { on: burner, size: 0.6 });
      A.beaker(g, 100, 208, 140, 110, { level: 0.8, liquid: 'rgba(' + Math.round(90 + 60 * hb) + ',' + Math.round(170 - 10 * hb) + ',' + Math.round(255 - 50 * hb) + ',.28)' });
      if (Tb > 88) A.bubbles(g, 106, 240, 128, 72, 9, t);
      if (Tb > 55) for (i = 0; i < 3; i++) { var wx = 118 + i * 12 + (inBath ? 0 : 40), wy = 200 - ((t * 14 + i * 17) % 30); A.line(g, [[wx, wy], [wx + 3, wy - 6], [wx - 3, wy - 12], [wx, wy - 18]], 'rgba(255,255,255,' + (0.1 + 0.25 * hb) + ')', 1.2); }
      if (Tb > 55) A.label(g, Tb > 88 ? 'nearly boiling' : 'hot', 106, 308, { size: 10, color: C.gold });
      A.leader(g, 'water bath', 88, 262, 100, 262, { size: 11 });
      A.leader(g, 'tripod\nand gauze', 70, 346, 88, 330, { size: 11 });
      A.leader(g, 'Bunsen\nburner', 198, 358, 176, 366, { size: 11 });
      if (burner) A.label(g, 'lit', 170, 300, { align: 'center', size: 10, color: C.blue });
      /* beaker of cold water at the cooling position */
      if (coldSel) { A.beaker(g, 350, 284, 110, 106, { level: 0.82, liquid: 'rgba(90,170,255,.3)' }); A.leader(g, 'cold water', 474, 374, 461, 374, { size: 11 }); }
      /* clamp stand: the clamp swings between the water bath and the cooling position */
      A.stand(g, 310, 36, 356, armY, inBath ? tx + tw - 310 : tx - 310);
      A.rect(g, tx - 3, armY - 5, tw + 6, 10, C.dark, C.metal, 2);
      /* the boiling tube and what is in it */
      var lev = Math.min(0.9, (vol + 0.4 * ms) / 46), top = ty + th - (th - 4) * lev, solid = Math.max(0, ms - md);
      A.tube(g, tx, ty, tw, th, { level: lev, liquid: 'rgba(150,205,255,.3)' });
      if (!clear) {
        g.save(); g.beginPath(); g.moveTo(tx + 2, top); g.lineTo(tx + 2, ty + th - r); g.arc(tx + r, ty + th - r, r - 2, Math.PI, 0, true); g.lineTo(tx + tw - 2, top); g.closePath(); g.clip();
        if (form === 'pile') { var ph = Math.min((th - 4) * lev * 0.8, 5 + solid * 5.5); g.fillStyle = '#e4e9ee'; g.fillRect(tx, ty + th - ph, tw, ph); }
        else {
          g.fillStyle = 'rgba(255,255,255,' + Math.min(0.3, 0.07 + 0.05 * solid) + ')'; g.fillRect(tx, top, tw, ty + th - top);
          g.fillStyle = '#e4e9ee'; g.fillRect(tx, ty + th - Math.min(40, 2.5 * solid), tw, 40);
          var n = Math.round(Math.min(70, 9 + solid * 14));
          for (i = 0; i < n; i++) { var fy = (hsh(i, 2) + t * (0.04 + 0.05 * hsh(i, 3))) % 1; A.circle(g, tx + 4 + hsh(i, 1) * (tw - 8) + Math.sin(t * 3 + i) * 1.4, top + 3 + fy * (ty + th - 6 - top), 1.7, '#ffffff'); }
        }
        g.restore();
      }
      var thY = ty - 56, thH = 228, sx = run ? Math.sin(t * 5) * 5 : 0;
      A.thermometer(g, cx + sx, thY, thH, { t: shownT, min: -10, max: 110 });
      if (inBath) {
        A.leader(g, 'thermometer', 130, 84, cx - 4, 84, { size: 11 });
        A.leader(g, 'boiling tube', 130, 190, tx, 190, { size: 11 });
      } else {
        A.leader(g, 'thermometer', 436, 116, cx + 4, 116, { size: 11 });
        A.leader(g, 'boiling tube', 436, 222, tx + tw, 222, { size: 11 });
        if (phase === 'cool' && !coldSel) A.label(g, 'cooling in the air', cx, 354, { align: 'center', size: 11 });
      }
      if (!clear && form === 'pile') A.leader(g, 'solid salt', inBath ? 130 : 436, ty + th - 34, inBath ? tx + 4 : tx + tw - 4, ty + th - 8, { size: 11 });
      /* balance and burette readings */
      A.meter(g, 516, 12, { label: 'BALANCE: SALT', value: ms.toFixed(2), unit: 'g', w: 108 });
      A.label(g, 'Water in the tube (burette):', 624, 74, { align: 'right', size: 11 });
      A.label(g, vol.toFixed(1) + ' cm³ = ' + vol.toFixed(1) + ' g', 624, 90, { align: 'right', size: 12, color: C.ink, bold: true });
      /* magnified thermometer scale */
      var yT = thY + 6 + (thH - 26) * (1 - (Math.max(-10, Math.min(110, shownT)) + 10) / 120);
      A.line(g, [[cx + sx + 4, yT], [524, 264]], C.faint, 1, [3, 4]);
      A.zoom(g, 524, 176, { value: shownT, minor: 1, major: 10, unit: '°C', title: 'Thermometer', w: 100, h: 176 });
      if (frozen != null) A.label(g, 'reading taken', 574, 364, { align: 'center', size: 11, color: C.gold });
    });

    var heat = b.action('Heat the tube in the water bath', function () {
      if (phase === 'heat') return;
      pos = 'bath'; burner = true; phase = 'heat'; frozen = null; ui();
      say('The Bunsen burner is lit and the tube is in the water bath. Stir and watch the solid. When the solution is completely clear, lift the tube out.');
      T.start();
    }, { gold: true, id: 'heat' });
    var cool = b.action('Lift the tube out to cool', function () {
      if (phase !== 'heat') return;
      if (!clear) { say('Some solid has not dissolved yet. If you cool the tube now, the solution does not hold all of the salt you weighed, so the result is wrong. Keep heating and stirring until the solution is completely clear.', 'bad'); return; }
      pos = 'air'; burner = false; phase = 'cool'; sc = b.rand(0.2, 0.7); told = {}; ui();
      say('The tube is cooling. Keep stirring and watch the solution closely. Press “Record the temperature” at the moment the first crystals appear.');
    }, { id: 'cool' });
    function push() { b.record({ salt: SALTS[salt].f, k: salt, m: ms, w: vol, T: Math.round(frozen * 2) / 2 }); }
    var rec = b.action('Record the temperature', function () {
      if (phase === 'read') { push(); return; }
      if (phase !== 'cool') return;
      if (clear) { say('The solution is still clear: no crystals have appeared yet. Keep stirring and watching.', 'bad'); return; }
      if (stale) { say('You added water after these crystals formed, so this is not the first appearance of crystals for the new solution. Heat the tube until all the solid dissolves, then cool it again.', 'bad'); return; }
      T.pause(); frozen = Tt + b.noise(0.1); phase = 'read'; ui();
      say('The clock stopped when you pressed the button. Read the magnified thermometer scale and type the reading in the results table.');
      push();
    }, { id: 'record' });
    var add = b.action('Add water from the burette', function () {
      var v = cAdd();
      if (phase === 'read' || vol + v > VMAX + 1e-9) return;
      Tt = (Tt * mw + ROOM * v) / (mw + v); vol += v; mw += v + b.noise(0.02); tsatNow = tsat(salt, ms / mw * 100);
      if (!clear && form === 'specks') stale = true;
      ui();
      say('You ran in ' + v.toFixed(1) + ' cm³ of water. The tube now holds ' + vol.toFixed(1) + ' cm³ (' + vol.toFixed(1) + ' g) of water. ' + (clear ? 'The solution is more dilute, so crystals will appear at a lower temperature.' : 'Heat the tube until all the solid dissolves, then cool it again.') + (vol + v > VMAX ? ' The boiling tube is now nearly full: start a fresh tube for more readings.' : ''));
    }, { id: 'add' });
    function fresh() { T.reset(); weigh(); }
    b.action('Start a fresh tube', function () { fresh(); say('A clean boiling tube holds the salt you weighed and 10.0 cm³ of distilled water. Change the salt or the mass if you wish, then heat the tube in the water bath.'); }, { id: 'fresh' });

    /* a reading has just been added to the table (straight away, or after the student typed the thermometer reading) */
    b.onChange = function (rs) {
      var more = rs.length > nRows; nRows = rs.length; tasks();
      if (!more || phase !== 'read') return;
      var late = firstT == null ? 0 : firstT - frozen;
      phase = 'done'; ui();
      if (late > 2) say('Recorded, but late: the first crystals appeared about ' + Math.round(late) + ' °C before you took this reading, so the temperature is too low. Delete this row, heat the tube until the crystals dissolve, and cool it again.', 'gold');
      else say('Recorded. Now add more water from the burette (or start a fresh tube with a different mass of salt), heat until the crystals dissolve, and cool again. Aim for about six points spread over a wide range of temperature.', 'ok');
    };
    b.onReset(function () { Tb = ROOM; salt = 'kno3'; cSalt.set('kno3'); setRange(); cCool.set('air'); fresh(); b.note(''); });

    b.table({ columns: [
      { id: 'salt', head: 'Salt', text: true },
      { id: 'm', head: 'Mass of salt / g', dp: 2 },
      { id: 'w', head: 'Mass of water / g', dp: 1 },
      { id: 'T', head: 'Temperature at which crystals appear / °C', dp: 1, read: { tol: 0.5, hint: 'Each small division on the thermometer is 1 °C. The teal line marks the top of the thread. Read it to the nearest 0.5 °C.' } },
      { id: 'S', head: 'Solubility / g per 100 g of water', dp: 1, calc: function (r) { return r.m / r.w * 100; } }
    ], empty: 'No readings yet. Heat the tube until the solid dissolves, let it cool, and record the temperature at which crystals first appear.' });
    nRows = b.rows().length;
    weigh();
    /* the kit keeps table headings on one line; these headings are long, so let them wrap (a style added by this lab only) */
    function wrapHeads(el) {
      if (!document.getElementById('lb-wraphead')) { var st = document.createElement('style'); st.id = 'lb-wraphead'; st.textContent = '.lbTable.lbWrapHead th{white-space:normal;min-width:66px;vertical-align:bottom}'; document.head.appendChild(st); }
      var tb = el.parentNode.parentNode.querySelector('.lbTable'); if (tb) tb.classList.add('lbWrapHead');
    }

    /* the student's own curve for the salt with the most points: readings at the same temperature are averaged */
    function points(rows) {
      var by = {}, best = null, M = [];
      rows.forEach(function (r) { var x = parseFloat(r.T), y = parseFloat(r.S); if (!SALTS[r.k] || !isFinite(x) || !isFinite(y)) return; (by[r.k] = by[r.k] || []).push({ x: x, y: y }); });
      Object.keys(by).forEach(function (k) { if (!best || by[k].length > by[best].length) best = k; });
      if (!best) return null;
      by[best].sort(function (p, q) { return p.x - q.x; }).forEach(function (p) { var l = M[M.length - 1]; if (l && Math.abs(l.x - p.x) < 0.26) { l.y = (l.y * l.n + p.y) / (l.n + 1); l.n++; } else M.push({ x: p.x, y: p.y, n: 1 }); });
      return { k: best, P: M, n: by[best].length, raw: by[best] };
    }
    function det3(a, b2, c, d, e, f, g2, h, i) { return a * (e * i - f * h) - b2 * (d * i - f * g2) + c * (d * h - e * g2); }
    /* least-squares curve y = a + bx + cx² through the points: the best-fit smooth curve */
    function quad(P) {
      var n = P.length, mx = 0, s = [0, 0, 0, 0, 0], u = [0, 0, 0];
      if (n < 3) return null;
      P.forEach(function (p) { mx += p.x / n; });
      P.forEach(function (p) { var x = p.x - mx, x2 = x * x; s[0] += 1; s[1] += x; s[2] += x2; s[3] += x2 * x; s[4] += x2 * x2; u[0] += p.y; u[1] += p.y * x; u[2] += p.y * x2; });
      var D = det3(s[0], s[1], s[2], s[1], s[2], s[3], s[2], s[3], s[4]);
      if (Math.abs(D) < 1e-9) return null;
      var a = det3(u[0], s[1], s[2], u[1], s[2], s[3], u[2], s[3], s[4]) / D, bb = det3(s[0], u[0], s[2], s[1], u[1], s[3], s[2], u[2], s[4]) / D, c = det3(s[0], s[1], u[0], s[1], s[2], u[1], s[2], s[3], u[2]) / D;
      return function (t) { var x = t - mx; return a + bb * x + c * x * x; };
    }
    /* value of the student's curve at temperature t: between the straight-line and the best-fit readings */
    function est(P, t) {
      var n = P.length, i = 0, q = quad(P);
      if (t >= P[n - 1].x) i = n - 2; else while (i < n - 2 && P[i + 1].x < t) i++;
      var lin = P[i].y + (P[i + 1].y - P[i].y) * (t - P[i].x) / (P[i + 1].x - P[i].x), qv = q ? q(t) : lin;
      return { lo: Math.min(lin, qv), hi: Math.max(lin, qv), best: qv };
    }
    function r1(v) { return Math.round(v * 10) / 10; }
    function g3(v) { return r1(v).toFixed(1); }

    b.graph({ title: 'Solubility curve: solubility against temperature', x: 'T', y: 'S', xLabel: 'temperature / °C', yLabel: 'solubility / g per 100 g of water', fit: 'smooth', series: 'salt' });
    b.conclusion(function (rows) {
      var d = points(rows);
      if (!d || d.P.length < 3) return '<span class="muted">Record the temperature at which crystals appear for three or more solutions of one salt. Your solubility curve is then described here.</span>';
      var s = SALTS[d.k], P = d.P, lo = P[0], hi = P[P.length - 1], slope = (hi.y - lo.y) / (hi.x - lo.x), dev = 0;
      d.raw.forEach(function (p) { dev += (p.y - sol(d.k, p.x)) / sol(d.k, p.x) * 100 / d.raw.length; });
      var h = 'Your curve for ' + s.name + ' has <b>' + d.n + '</b> points, from ' + lo.x.toFixed(1) + ' °C to ' + hi.x.toFixed(1) + ' °C. Over this range the solubility goes from <b>' + lo.y.toFixed(1) + '</b> to <b>' + hi.y.toFixed(1) + ' g per 100 g of water</b>, so the solubility of ' + s.name + ' ' +
        (slope > 1 ? 'increases steeply as the temperature rises.' : slope > 0.12 ? 'increases steadily as the temperature rises.' : 'changes very little with temperature.');
      h += '<br>Data-book values at the same two temperatures: ' + sol(d.k, lo.x).toFixed(1) + ' and ' + sol(d.k, hi.x).toFixed(1) + ' g per 100 g of water. At the temperatures you recorded, your solubilities are on average <b>' + Math.abs(dev).toFixed(1) + '% ' + (dev >= 0 ? 'above' : 'below') + '</b> the data-book curve.';
      if (dev > 1.5) h += ' A solubility that looks too high means the temperature was read too low: crystals often appear a little below the true saturation temperature (supercooling), or the reading was taken late.';
      if (d.n < 6) h += '<br>Take about six points, spread over a wide range of temperature, before you rely on the curve.';
      return h;
    });

    /* two tasks answered from the student's own curve */
    var box = b.panel('Use your solubility curve'), cur = null, tries = [0, 0];
    function tasks() {
      var d = points(b.rows()); cur = null; tries = [0, 0];
      if (!d || d.P.length < 4) { box.innerHTML = '<p class="small muted" style="margin:0">Plot four or more points for one salt. Two tasks that use your own curve then appear here.</p>'; return; }
      var P = d.P, lo = P[0].x, hi = P[P.length - 1].x, nm = SALTS[d.k].name, h = '';
      function range() { return 'Your curve runs from ' + lo.toFixed(1) + ' °C to ' + hi.toFixed(1) + ' °C. '; }
      cur = d;
      h += '<div class="lbPend"><b>1. Use your curve to find the solubility of ' + nm + ' at 50 °C.</b>';
      h += lo <= 54 && hi >= 46 ? '<div class="f"><label>Solubility / g per 100 g of water<input type="number" step="any" id="lb-q1"></label><button type="button" class="btn sm gold" data-q="1" id="lb-q1go">Check</button></div><div class="lbNote" id="lb-q1out" hidden></div>'
        : '<span class="small muted">' + range() + 'Take a point ' + (lo > 54 ? 'below' : 'above') + ' 50 °C first, so that you do not have to extend the curve.</span>';
      h += '</div><div class="lbPend"><b>2. A saturated solution of ' + nm + ' made with 100 g of water is cooled from 70 °C to 30 °C. Use your curve to find the mass of crystals that form.</b>';
      h += lo <= 34 && hi >= 66 ? '<div class="f"><label>Mass of crystals / g<input type="number" step="any" id="lb-q2"></label><button type="button" class="btn sm gold" data-q="2" id="lb-q2go">Check</button></div><div class="lbNote" id="lb-q2out" hidden></div>'
        : '<span class="small muted">' + range() + 'Extend it to cover 30 °C to 70 °C first: ' + (lo > 34 ? 'use less salt or more water for a point near 30 °C' : '') + (lo > 34 && hi < 66 ? ', and ' : '') + (hi < 66 ? 'use more salt for a point near 70 °C' : '') + '.</span>';
      box.innerHTML = h + '</div>';
    }
    wrapHeads(box);
    box.addEventListener('click', function (e) {
      var bt = e.target.closest ? e.target.closest('button[data-q]') : null;
      if (!bt || !cur) return;
      var q = parseInt(bt.getAttribute('data-q'), 10), v = parseFloat(box.querySelector('#lb-q' + q).value), out = box.querySelector('#lb-q' + q + 'out'), P = cur.P, nm = SALTS[cur.k].name, ok, shown, hint;
      if (q === 1) {
        var e50 = est(P, 50), tol = Math.max(1, 0.04 * e50.best);
        ok = isFinite(v) && v >= e50.lo - tol && v <= e50.hi + tol;
        shown = 'Your curve gives about <b>' + g3(e50.best) + ' g per 100 g of water</b> at 50 °C. The data-book value for ' + nm + ' is ' + g3(sol(cur.k, 50)) + ' g per 100 g of water.';
        hint = 'Find 50 °C on the temperature axis, go straight up to your curve, then across to the solubility axis.';
      } else {
        var a = est(P, 70), c = est(P, 30), D = r1(a.best) - r1(c.best), tol2 = Math.max(0.5, 0.06 * Math.abs(D), 0.03 * a.best);
        ok = isFinite(v) && v >= a.lo - c.hi - tol2 && v <= a.hi - c.lo + tol2;
        shown = 'From your curve the solubility is about ' + g3(a.best) + ' g at 70 °C and ' + g3(c.best) + ' g at 30 °C, in 100 g of water. At 30 °C the water holds ' + g3(a.best) + ' − ' + g3(c.best) + ' = <b>' + g3(D) + ' g</b> less salt, and that mass forms crystals. Data book: ' + g3(sol(cur.k, 70)) + ' − ' + g3(sol(cur.k, 30)) + ' = ' + g3(r1(sol(cur.k, 70)) - r1(sol(cur.k, 30))) + ' g.';
        hint = 'Read the solubility at 70 °C and at 30 °C from your curve. The mass of crystals is the difference between the two readings.';
      }
      out.hidden = false;
      if (ok) { out.className = 'lbNote ok'; out.innerHTML = 'Correct. ' + shown; }
      else if (tries[q - 1]++ < 1) { out.className = 'lbNote bad'; out.innerHTML = (isFinite(v) ? 'That does not match your curve. ' : 'Type your answer as a number. ') + hint; }
      else { out.className = 'lbNote gold'; out.innerHTML = shown + ' Read the graph again and check that you can get this value.'; }
    });
    tasks();

    b.questions([
      { q: 'What is meant by a saturated solution?', a: 'A solution that contains the maximum mass of solute that can dissolve in that amount of solvent at that temperature. If more solute is added, it stays undissolved.', marks: 2 },
      { q: 'Why is the solution stirred all the time as it cools?', a: 'So that the whole solution is at the same temperature and the thermometer shows the temperature of the liquid in which the crystals form. Stirring also helps crystals to start forming, so the solution is less likely to cool below its saturation temperature without crystallising.', marks: 2 },
      { q: 'Why is the temperature at which crystals first appear recorded, and not the temperature at which the last of the solid dissolves on heating?', a: 'Dissolving is slow, and it is hard to judge the moment at which the last tiny crystal disappears. The tube is also being heated, so its temperature is rising quickly and unevenly, and the reading is usually too high. On slow cooling with stirring, the first crystals are easy to see in a clear solution and the temperature is the same throughout.', marks: 3 },
      { q: 'Suggest two sources of error in this experiment and the effect of each on the temperature recorded.', a: 'Supercooling: the solution can cool below its saturation temperature before crystals appear, so the temperature recorded is too low. Heat loss: the small tube loses heat quickly, so the temperature is falling fast when the crystals appear and the reading may be taken late, and the solution near the cold glass is cooler than the solution round the bulb. Also, some water evaporates during heating, so the mass of water is less than the value used in the calculation.', marks: 3 }
    ]);
    ui(); b.redraw();
  }
});
})();
