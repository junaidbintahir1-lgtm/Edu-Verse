/* EduVerse lab: reactivity of metals.
   Part 1: equal-sized pieces of metal in the same volume and concentration of dilute hydrochloric acid. The student
   watches the rate of bubbling, times the metal, reads the thermometer and can test the gas with a lighted splint.
   Part 2: metal strips in solutions of metal salts (displacement). The student decides reaction or no reaction,
   then puts the metals in order and picks the ionic equation for one displacement. */
(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'chem-reactivity',
  title: 'Reactivity of metals',
  papers: 'Theory papers, Practical and Alternative to Practical papers',
  aim: 'Compare how fast metals react with dilute hydrochloric acid, find out which metals displace other metals from solutions of their salts, and use the results to put the metals in order of reactivity.',
  theory: 'A more reactive metal forms positive ions more easily. Metals above hydrogen in the reactivity series react with dilute acids: metal + acid → salt + hydrogen, for example Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g). A more reactive metal displaces a less reactive metal from a solution of its salt, for example Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s).',
  apparatus: ['boiling tubes in a rack and a clamp stand', 'equal-sized pieces of magnesium, aluminium, zinc, iron and copper', 'dilute hydrochloric acid, 2.0 mol/dm³', '10 cm³ measuring cylinder', 'thermometer and stop clock', 'wooden splints', 'strips of magnesium, zinc, iron and copper, cleaned with sandpaper', 'solutions of magnesium sulfate, zinc sulfate, iron(II) sulfate, copper(II) sulfate and silver nitrate'],
  method: [
    'Part 1. Choose a metal. The tube holds 10 cm³ of dilute hydrochloric acid. Note the temperature of the acid.',
    'Add the metal and start the clock. Watch how fast bubbles form. Watch for at least 180 s, unless the metal disappears sooner.',
    'Stop the clock at the moment the last piece of metal disappears. Read the thermometer. You can also test the gas with a lighted splint while the metal is still bubbling.',
    'Choose the description that fits the bubbling you saw and record the result. Repeat with a new tube for each metal.',
    'Part 2. Choose a metal strip and a solution. Put the strip into the solution and leave it for 5 minutes.',
    'Look at the surface of the metal and the colour of the solution. Decide whether a reaction has happened and record it.',
    'Test enough pairs to compare every metal with the next one. Then put the metals in order of reactivity and choose the ionic equation for one displacement.'
  ],
  safety: [
    'Wear eye protection. Dilute hydrochloric acid is an irritant and silver nitrate solution stains skin and clothes.',
    'Use the same volume and concentration of acid and equal-sized pieces of metal, so that the metal is the only thing that changes.',
    'Clean each metal strip with sandpaper first. A layer of oxide on the surface slows the reaction down.',
    'The rate of bubbling is the best guide to reactivity. The temperature rise also depends on how much metal has reacted when you take the reading.',
    'Keep flames away from the tubes except when you test a small sample of gas: hydrogen is flammable.'
  ],
  setup: function (b) {
    var C = b.col, A = b.art;
    var MET = {
      Mg: { name: 'magnesium', col: '#cfd4db' }, Al: { name: 'aluminium', col: '#b4bcc6' }, Zn: { name: 'zinc', col: '#8d98a6' },
      Fe: { name: 'iron', col: '#666e79' }, Cu: { name: 'copper', col: '#c4703c' }, Ag: { name: 'silver', col: '#d9dde2' }, H: { name: 'hydrogen' }
    };
    /* behaviour with the acid: d = delay before bubbling starts, D = time the piece then takes to react (lab seconds),
       rise = temperature rise if no heat were lost, n = most bubbles drawn, sp = how fast they move */
    var ACID = {
      Mg: { bub: 'rapid', d: 0, D: 55, rise: 13.5, n: 30, sp: 2.4 },
      Al: { bub: 'delay', d: 120, D: 115, rise: 9, n: 24, sp: 2 },
      Zn: { bub: 'steady', d: 0, D: 300, rise: 5, n: 10, sp: 1 },
      Fe: { bub: 'slow', d: 0, D: 6000, rise: 3.5, n: 3, sp: 0.4 },
      Cu: { bub: 'none', d: 0, D: 0, rise: 0, n: 0, sp: 0 }
    };
    var RANK = { rapid: 4, delay: 3, steady: 2, slow: 1, none: 0 };
    var BUBTXT = { rapid: 'very rapid bubbling', delay: 'no bubbles at first, then rapid bubbling', steady: 'a steady stream of bubbles', slow: 'a few bubbles, forming slowly', none: 'no bubbles' };
    var CLEAR = [190, 220, 255, 0.14], GREEN = [140, 215, 140, 0.4], BLUE = [50, 135, 255, 0.6];
    var SOL = {
      Mg: { name: 'magnesium sulfate', f: 'MgSO₄', col: CLEAR, cn: 'colourless' },
      Zn: { name: 'zinc sulfate', f: 'ZnSO₄', col: CLEAR, cn: 'colourless' },
      Fe: { name: 'iron(II) sulfate', f: 'FeSO₄', col: GREEN, cn: 'pale green' },
      Cu: { name: 'copper(II) sulfate', f: 'CuSO₄', col: BLUE, cn: 'blue' },
      Ag: { name: 'silver nitrate', f: 'AgNO₃', col: CLEAR, cn: 'colourless' }
    };
    var SK = ['Mg', 'Zn', 'Fe', 'Cu', 'Ag'], MK = ['Mg', 'Zn', 'Fe', 'Cu'];
    /* the displacement reactions shown. dep = colour of the solid, dn = its description, to = final colour of the solution */
    var DISP = {
      Mg: {
        Zn: { dep: '#6f7782', dn: 'grey', to: CLEAR, tn: 'colourless', obs: 'A grey solid forms on the magnesium. The solution stays colourless.' },
        Fe: { dep: '#3d424a', dn: 'dark grey', to: CLEAR, tn: 'colourless', obs: 'A dark grey solid forms on the magnesium. The pale green solution turns colourless.' },
        Cu: { dep: '#b0613a', dn: 'brown', to: CLEAR, tn: 'colourless', obs: 'A brown solid forms on the magnesium. The blue colour of the solution fades and it turns colourless. The tube becomes warm.' },
        Ag: { dep: '#aab0b8', dn: 'grey', to: CLEAR, tn: 'colourless', obs: 'A grey solid forms on the magnesium. The solution stays colourless.' }
      },
      Zn: {
        Fe: { dep: '#3d424a', dn: 'dark grey', to: CLEAR, tn: 'colourless', obs: 'A dark grey solid slowly forms on the zinc. The pale green solution slowly turns colourless.' },
        Cu: { dep: '#b0613a', dn: 'brown', to: CLEAR, tn: 'colourless', obs: 'A brown (pink-brown) solid forms on the zinc. The blue colour of the solution fades and it turns colourless.' },
        Ag: { dep: '#c3c8cf', dn: 'grey', to: CLEAR, tn: 'colourless', obs: 'A grey solid forms on the zinc. The solution stays colourless.' }
      },
      Fe: { Cu: { dep: '#b0613a', dn: 'brown', to: GREEN, tn: 'pale green', obs: 'A brown coating forms on the iron. The blue solution turns pale green.' } },
      Cu: { Ag: { dep: '#d5d9de', dn: 'silver-grey', crystals: true, to: [70, 150, 255, 0.4], tn: 'blue', obs: 'Silver-grey crystals form on the copper. The colourless solution turns blue.' } }
    };
    var SKIP = { 'Fe|Ag': 1 };                      /* left out: see the note shown to the student */
    var ORDER = ['Mg', 'Zn', 'Fe', 'H', 'Cu', 'Ag'];

    var part = 1, run = null, room = 21 + b.rand(0, 1.5), splint = null, nRows = 0, after = null;

    function r2(x) { return Math.round(x * 2) / 2; }
    function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
    function rgba(c) { return 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + c[3].toFixed(3) + ')'; }
    function mix(p, q, k) { return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k, p[3] + (q[3] - p[3]) * k]; }

    /* ---------- lab clock and controls ---------- */
    var T = b.timer({ label: 'Lab clock', speed: 10, max: 600,
      onTick: function (t, dt) { step(t, dt); },
      onEnd: function () { stopBtn.textContent = 'Restart the clock'; stopBtn.disabled = true; b.note('The clock has reached 600 s (10 minutes). Choose the description that fits what you saw and record the result.', 'gold'); }
    });
    var cPart = b.control({ id: 'part', label: 'Part of the experiment', type: 'select', value: 1, options: [[1, 'Part 1: metals with dilute acid'], [2, 'Part 2: displacement reactions']], onChange: function (v) { part = v; if (part === 2 && cMet() === 'Al') cMet.set('Mg'); layout(); fresh(); b.note(''); } });
    var cMet = b.control({ id: 'metal', label: 'Metal', type: 'select', value: 'Mg', options: [['Mg', 'Magnesium'], ['Al', 'Aluminium'], ['Zn', 'Zinc'], ['Fe', 'Iron'], ['Cu', 'Copper']], onChange: function () { fresh(); b.note(''); } });
    var cSol = b.control({ id: 'sol', label: 'Solution', type: 'select', value: 'Cu', options: SK.map(function (s) { return [s, cap(SOL[s].name)]; }), onChange: function () { fresh(); b.note(''); } });
    var cBub = b.control({ id: 'bub', label: 'The bubbling you saw', type: 'select', value: '', options: [['', 'Choose…'], ['none', 'No bubbles'], ['slow', 'A few bubbles, forming slowly'], ['steady', 'A steady stream of bubbles'], ['rapid', 'Very rapid bubbling'], ['delay', 'No bubbles at first, then rapid bubbling']] });
    var cDec = b.control({ id: 'dec', label: 'Your decision', type: 'select', value: '', options: [['', 'Choose…'], ['yes', '✓ Reaction'], ['no', '✗ No reaction']] });

    function prog(t, a) { if (!a.D) return 0; var u = Math.max(0, Math.min(1, (t - a.d) / a.D)); return 1 - Math.pow(1 - u, 1.5); }
    function rateNow() { if (!run || part !== 1 || !run.added) return 0; var a = run.a, t = T.t(); if (!a.D || t < a.d || run.p >= 1) return 0; return Math.sqrt(Math.max(0, 1 - (t - a.d) / a.D)); }
    function step(t, dt) {
      if (!run || part !== 1 || !run.added) return;
      var p = prog(t, run.a);
      run.T += run.a.rise * run.k * (p - run.p) - (run.T - run.T0) * dt / 900;
      if (p >= 1 && run.p < 1) run.tGone = run.a.d + run.a.D;
      run.p = p; if (run.T > run.peak) run.peak = run.T;
    }
    function newRun() {
      var m = cMet();
      if (part === 1) {
        var a0 = ACID[m], T0 = room + b.noise(0.25);
        run = { m: m, added: false, rec: false, p: 0, T0: T0, T: T0, peak: T0, popped: false, tGone: null, k: 1 + b.noise(0.05),
          a: { bub: a0.bub, d: a0.d * (1 + b.noise(0.06)), D: a0.D * (1 + b.noise(0.06)), rise: a0.rise, n: a0.n, sp: a0.sp } };
      } else run = { m: m, s: cSol(), added: false, rec: false, q: 0, down: 0, done: false, rx: (DISP[m] || {})[cSol()] || null };
    }
    function fresh() { T.reset(); splint = null; after = null; newRun(); cBub.set(''); cDec.set(''); ui(); }
    function layout() {
      var one = part === 1;
      cSol.el.parentNode.hidden = one; cDec.el.parentNode.hidden = one; cBub.el.parentNode.hidden = !one;
      stopBtn.hidden = !one; popBtn.hidden = !one;
      addBtn.textContent = one ? 'Add the metal and start the clock' : 'Put the metal strip into the solution';
      var al = cMet.el.querySelector('option[value="Al"]'); if (al) al.disabled = !one;
    }
    function ui() {
      addBtn.disabled = !!(run && run.added);
      stopBtn.disabled = !(run && run.added) || part !== 1 || T.t() >= 600; stopBtn.textContent = T.running() || !(run && run.added) ? 'Stop the clock' : 'Restart the clock';
      popBtn.disabled = !(run && run.added) || part !== 1;
      recBtn.disabled = !(run && run.added) || run.rec || (part === 2 && !run.done);
    }

    /* ---------- the drawing ---------- */
    var TX = 150, TY = 70, TW = 56, TH = 250, LIQ = TY + TH - (TH - 4) * 0.42, CX = TX + TW / 2;
    b.stageSize(640, 400);
    b.draw(function (g, t) {
      var m = run.m, M = MET[m], i;
      A.stand(g, 66, 30, 340, 118, 84);
      A.rect(g, TX - 5, 112, TW + 10, 12, C.dark, null, 3);
      A.label(g, part === 1 ? 'Part 1: metal + dilute hydrochloric acid' : 'Part 2: metal + solution of a metal salt', 14, 16, { color: C.ink, bold: true });
      if (part === 1) {
        var rate = rateNow(), a = run.a, s = Math.sqrt(Math.max(0, 1 - run.p)), warm = run.T - run.T0;
        A.tube(g, TX, TY, TW, TH, { level: 0.42, liquid: warm > 4 ? 'rgba(255,170,150,' + Math.min(0.3, 0.14 + warm * 0.012).toFixed(3) + ')' : rgba(CLEAR) });
        A.thermometer(g, TX + 14, 26, 276, { t: run.T, min: 0, max: 60 });
        if (!run.added) {
          A.block(g, CX - 2, 40, 30, 7, M.col);
          A.leader(g, 'piece of ' + M.name, 250, 30, CX + 30, 43, { size: 11 });
        } else if (s > 0.02) {
          A.block(g, CX + 7 - 15 * s, 306 - 3.5 * s, 30 * s, 7 * s, M.col);
        }
        if (rate > 0) A.bubbles(g, TX + 22, LIQ + 3, TW - 30, 300 - LIQ, Math.max(1, Math.round(a.n * rate)), T.t() / 10 * a.sp + 3);
        A.leader(g, '10 cm³ of dilute HCl(aq)', 250, 262, TX + TW - 3, 262, { size: 11 });
        A.leader(g, 'thermometer', 250, 92, TX + 18, 92, { size: 11 });
        if (run.added) A.leader(g, s > 0.02 ? M.name : M.name + ': all reacted', 250, 306, CX + 14, 306, { size: 11 });
        if (warm > 4) { for (i = 0; i < 3; i++) A.line(g, [[TX + TW + 10 + i * 9, 236], [TX + TW + 14 + i * 9, 226], [TX + TW + 6 + i * 9, 216], [TX + TW + 10 + i * 9, 206]], C.bad, 1.2); A.label(g, 'the tube feels warm', 250, 222, { color: C.bad, size: 11 }); }
        /* the two magnified thermometer scales */
        A.line(g, [[TX + 18, 26 + 6 + 250 * (1 - run.T / 60)], [520, 120]], C.faint, 1, [3, 4]);
        A.zoom(g, 400, 64, { value: run.T0, minor: 1, major: 10, unit: '°C', title: 'At the start', w: 100, h: 170, color: C.gold });
        A.zoom(g, 520, 64, { value: run.T, minor: 1, major: 10, unit: '°C', title: 'Now', w: 100, h: 170 });
        /* the tray of equal-sized pieces */
        A.label(g, 'equal-sized pieces of metal', 510, 276, { align: 'center', size: 11 });
        ['Mg', 'Al', 'Zn', 'Fe', 'Cu'].forEach(function (k, j) {
          var x = 400 + j * 46;
          A.block(g, x, 296, 30, 7, MET[k].col);
          A.label(g, k, x + 15, 318, { align: 'center', size: 11, color: k === m ? C.gold : C.dim, bold: k === m });
        });
        A.line(g, [[392, 308], [628, 308]], C.glass, 1.5);
        /* lighted splint test */
        if (splint) {
          var k = splint.k, sx = 330 - 100 * Math.min(1, k / 0.45), sy = 22 + 34 * Math.min(1, k / 0.45);
          A.line(g, [[sx + 70, sy - 24], [sx, sy]], C.wood, 3);
          var lit = !(splint.res === 'pop' && k > 0.5 && k < 0.62);
          if (lit) { g.save(); g.fillStyle = 'rgba(255,190,60,.95)'; g.beginPath(); g.ellipse(sx - 2, sy - 7, 4, 8, 0, 0, 6.2832); g.fill(); g.restore(); }
          A.label(g, 'lighted splint', sx + 76, sy - 26, { size: 11 });
          if (splint.res !== 'none' && k > 0.5) {
            var f = Math.min(1, (k - 0.5) / 0.12), big = splint.res === 'pop' ? 1 : 0.55;
            g.save(); g.globalAlpha = Math.max(0, 1 - (k - 0.5) / 0.45); g.strokeStyle = C.gold; g.lineWidth = 2;
            for (i = 0; i < 10; i++) { var an = i * 0.628; g.beginPath(); g.moveTo(CX + 8 * Math.cos(an), TY - 8 + 8 * Math.sin(an)); g.lineTo(CX + (10 + 20 * f * big) * Math.cos(an), TY - 8 + (10 + 20 * f * big) * Math.sin(an)); g.stroke(); }
            g.restore();
            A.label(g, splint.res === 'pop' ? 'squeaky pop!' : 'small pop', CX + 46, TY - 30, { color: C.gold, bold: true, size: 13 });
          }
        }
      } else {
        var S = SOL[run.s], rx = run.rx, col = rx ? mix(S.col, rx.to, run.q) : S.col, top = 12 + 104 * run.down, len = 190, bot = top + len;
        A.tube(g, TX, TY, TW, TH, { level: 0.42, liquid: rgba(col) });
        /* the metal strip, lowered into the solution */
        A.rect(g, CX - 7, top, 14, len, M.col, 'rgba(255,255,255,.25)', 2);
        A.rect(g, CX - 11, top - 4, 22, 10, C.dark, null, 2);
        if (rx && run.q > 0 && bot > LIQ) {
          g.save(); g.globalAlpha = Math.min(1, run.q * 1.3);
          for (i = 0; i < 46; i++) {
            var py = LIQ + 6 + (i * 53 % 100) / 100 * (bot - LIQ - 8), px = CX - 8 + (i * 29 % 17), r = (1.6 + (i % 3) * 0.9) * (0.4 + 0.6 * run.q);
            if (rx.crystals) { var dir = i % 2 ? 1 : -1, ex = (i % 2 ? CX + 7 : CX - 7); g.strokeStyle = rx.dep; g.lineWidth = 1.3; g.beginPath(); g.moveTo(ex, py); g.lineTo(ex + dir * (3 + (i % 5) * 2.2) * run.q, py - (2 + i % 4) * run.q); g.stroke(); if (i % 3 === 0) { g.fillStyle = rx.dep; g.beginPath(); g.arc(px, py, r * 0.7, 0, 6.2832); g.fill(); } }
            else { g.fillStyle = rx.dep; g.beginPath(); g.arc(px, py, r, 0, 6.2832); g.fill(); }
          }
          g.restore();
        }
        A.leader(g, 'strip of ' + M.name, 250, 86, CX + 8, Math.max(top + 30, 86), { size: 11 });
        A.leader(g, S.name + ' solution', 250, 262, TX + TW - 3, 262, { size: 11 });
        var cn = rx && run.q > 0.6 ? rx.tn : S.cn;
        A.label(g, 'colour of the solution: ' + cn, 250, 278, { size: 11, color: C.ink });
        if (run.done) {
          A.label(g, rx ? 'solid on the metal: ' + rx.dn : 'surface of the metal: no change', 250, 294, { size: 11, color: C.ink });
          A.label(g, 'after 5 minutes', CX, 344, { align: 'center', color: C.gold, bold: true });
        } else if (run.added) A.label(g, 'waiting…', CX, 344, { align: 'center' });
        /* the metal strips and the stock solutions */
        A.label(g, 'metal strips, cleaned with sandpaper', 510, 108, { align: 'center', size: 11 });
        MK.forEach(function (k, j) {
          var x = 420 + j * 50;
          A.rect(g, x, 122, 10, 62, MET[k].col, 'rgba(255,255,255,.25)', 2);
          A.label(g, k, x + 5, 198, { align: 'center', size: 11, color: k === m ? C.gold : C.dim, bold: k === m });
        });
        A.label(g, 'solutions of metal salts', 478, 246, { align: 'center', size: 11 });
        SK.forEach(function (k, j) {
          var x = 336 + j * 60, on = k === run.s;
          A.beaker(g, x, 262, 44, 56, { level: 0.72, liquid: rgba(SOL[k].col) });
          A.label(g, SOL[k].f + '\n(aq)', x + 22, 334, { align: 'center', size: 11, color: on ? C.gold : C.dim, bold: on });
        });
      }
    });

    /* ---------- the buttons ---------- */
    var addBtn = b.action('Add the metal and start the clock', function () {
      if (!run || run.added) return;
      if (part === 1) { run.added = true; ui(); T.start(); b.note('The ' + MET[run.m].name + ' is in the acid and the clock is running. Watch how fast the bubbles form. Stop the clock when the last piece of metal disappears.'); ui(); return; }
      if (SKIP[run.m + '|' + run.s]) { b.note('Iron with silver nitrate solution is not used in this lab. Choose a different pair.', 'gold'); return; }
      run.added = true; ui(); b.note('The strip is in the solution. It is left for 5 minutes.');
      var R = run;
      b.tween(3400, function (k) { if (run !== R) return; R.down = Math.min(1, k / 0.16); R.q = Math.max(0, (k - 0.16) / 0.84); }, function () {
        if (run !== R) return; R.done = true; R.q = 1; ui();
        b.note('Five minutes have passed. Look at the surface of the metal and the colour of the solution. Decide whether a reaction has happened, then record it.'); b.redraw();
      });
    }, { gold: true, id: 'add' });
    var stopBtn = b.action('Stop the clock', function () {
      if (!run || !run.added || part !== 1) return;
      if (T.running()) { T.pause(); b.note('Clock stopped at ' + T.t().toFixed(0) + ' s. Read the thermometer, choose the description that fits the bubbling you saw, then record the result.'); }
      else { T.start(); b.note('The clock is running again.'); }
      ui();
    }, { id: 'stop' });
    var popBtn = b.action('Test the gas with a lighted splint', function () {
      if (!run || !run.added || part !== 1 || splint) return;
      var a = run.a, res = 'none', msg;
      if (a.bub === 'none') msg = 'No gas is given off, so there is nothing to test. The splint keeps burning quietly.';
      else if (run.p >= 1) msg = 'The reaction is over and the gas has escaped from the open tube. Test the gas while the metal is still bubbling.';
      else if (T.t() < a.d) msg = 'No gas is being given off yet, so there is nothing to test.';
      else if (a.bub === 'slow') { res = 'faint'; msg = 'The gas is made slowly, so it is collected for longer by holding a thumb over the tube. It burns with a small squeaky pop: the gas is hydrogen.'; }
      else { res = 'pop'; msg = 'The gas burns with a squeaky pop: it is hydrogen.'; }
      var R = run; splint = { k: 0, res: res };
      b.tween(2400, function (k) { if (splint) splint.k = k; }, function () { splint = null; if (run !== R) return; if (res !== 'none') R.popped = true; b.note(msg, res === 'none' ? 'gold' : 'ok'); b.redraw(); });
    }, { id: 'pop' });
    var recBtn = b.action('Record in the table', function () {
      if (!run || !run.added || run.rec) return;
      var M = MET[run.m];
      if (part === 1) {
        if (T.running()) { b.note('Stop the clock first, so that the time and the thermometer reading belong together.', 'gold'); return; }
        var t = T.t(), a = run.a, gone = run.p >= 1, pick = cBub();
        if (!gone && t < 180) { b.note('You have watched for only ' + t.toFixed(0) + ' s. Some metals react slowly and some take time to start. Restart the clock and watch for at least 180 s.', 'bad'); return; }
        if (!pick) { b.note('Choose the description that fits the bubbling you saw, then record.', 'gold'); return; }
        if (pick !== a.bub) { b.note('That description does not match what happened in this tube. Think about how many bubbles there were and whether they started straight away. Set up a new tube and watch again if you are not sure.', 'bad'); return; }
        var obs = a.bub === 'rapid' ? 'Very rapid bubbling. The magnesium gets smaller quickly and disappears. The tube becomes warm.'
          : a.bub === 'delay' ? 'No bubbles at first. After about ' + (Math.round(a.d / 10) * 10) + ' s rapid bubbling starts and the tube becomes warm.' + (gone ? ' The aluminium disappears.' : '')
          : a.bub === 'steady' ? 'A steady stream of bubbles. The zinc slowly gets smaller' + (gone ? ' and disappears.' : '.')
          : a.bub === 'slow' ? 'A few bubbles form slowly on the iron. The iron looks almost the same size after ' + t.toFixed(0) + ' s.'
          : 'No bubbles. The copper does not change.';
        if (run.popped) obs += ' The gas burns with a squeaky pop with a lighted splint.';
        after = null;
        if (gone && t - run.tGone > Math.max(8, 0.12 * run.tGone)) after = ['You stopped the clock about ' + (t - run.tGone).toFixed(0) + ' s after the last piece of ' + M.name + ' disappeared, so your time is too long. Watch the metal closely and stop the clock at that moment.', 'bad'];
        else if (!gone && a.D && a.D < 1000) after = ['Recorded. The ' + M.name + ' had not all reacted when you stopped the clock, so there is no time for it to disappear and the temperature may not have reached its highest value.', 'gold'];
        if (run.peak - run.T > 0.7 && !after) after = ['Recorded, but the acid had already cooled from its highest temperature when you read the thermometer. Read it as soon as the reaction ends.', 'gold'];
        b.record({ part: 1, m: run.m, metal: cap(M.name), sol: 'dilute hydrochloric acid', obs: obs, T0: r2(run.T0), T1: r2(run.T), time: gone ? Math.round(t) : null, bub: a.bub, rx: a.bub === 'none' ? '✗ no reaction' : '✓ reaction', react: a.bub === 'none' ? 0 : 1 });
      } else {
        if (!run.done) return;
        var S = SOL[run.s], dec = cDec(), truth = !!run.rx;
        if (!dec) { b.note('Decide whether a reaction has happened. Choose ✓ Reaction or ✗ No reaction, then record.', 'gold'); return; }
        if ((dec === 'yes') !== truth) {
          b.note(truth ? 'Look again. ' + run.rx.obs + ' A new substance has formed, so a reaction has happened.' : 'Look again. The surface of the ' + M.name + ' is unchanged and the solution is still ' + S.cn + '. Nothing new has formed, so there is no reaction.', 'bad');
          return;
        }
        after = null;
        b.record({ part: 2, m: run.m, s: run.s, metal: cap(M.name), sol: S.name + ' solution', obs: truth ? run.rx.obs : 'No change. The ' + M.name + ' looks the same and the solution stays ' + S.cn + '.', rx: truth ? '✓ reaction' : '✗ no reaction', react: truth ? 1 : 0 });
      }
    }, { id: 'record' });
    b.action('New test tube', function () { fresh(); b.note('A clean tube is ready. Choose the metal' + (part === 2 ? ' and the solution.' : '.')); }, { id: 'new' });

    /* ---------- results ---------- */
    b.table({ columns: [
      { id: 'metal', head: 'Metal', text: true },
      { id: 'sol', head: 'Added to', text: true },
      { id: 'obs', head: 'Observation', text: true },
      { id: 'T0', head: 'Temperature at start / °C', dp: 1, read: { tol: 0.5, hint: 'Use the scale marked “At the start”. Each small division is 1 °C. Read the gold line to the nearest 0.5 °C.' } },
      { id: 'T1', head: 'Highest temperature / °C', dp: 1, read: { tol: 0.5, hint: 'Use the scale marked “Now”. Each small division is 1 °C. Read the teal line to the nearest 0.5 °C.' } },
      { id: 'dT', head: 'Temperature rise / °C', dp: 1, calc: function (r) { return r.T0 == null || r.T1 == null || r.T0 === '' || r.T1 === '' ? NaN : parseFloat(r.T1) - parseFloat(r.T0); } },
      { id: 'time', head: 'Time for the metal to disappear / s', dp: 0 },
      { id: 'rx', head: 'Reaction?', text: true }
    ], empty: 'No results yet. Add a metal to the acid, watch it, then record what you saw.' });

    function p2(rows) { return rows.filter(function (r) { return +r.part === 2 && MET[r.m] && SOL[r.s]; }); }
    function p1(rows) { return rows.filter(function (r) { return +r.part === 1 && ACID[r.m]; }); }
    /* which comparisons between neighbours in the series do the student's own rows support? */
    function evidence(rows) {
      var ev = {}, acid = {};
      p2(rows).forEach(function (r) { if (r.m === r.s) return; if (r.react) ev[r.m + '>' + r.s] = 1; else ev[r.s + '>' + r.m] = 1; });
      p1(rows).forEach(function (r) { acid[r.m] = r.bub; });
      if (acid.Mg && acid.Zn) ev['Mg>Zn'] = 1;
      if (acid.Zn && acid.Fe) ev['Zn>Fe'] = 1;
      if (acid.Fe || acid.Zn || acid.Mg) ev['Fe>H'] = 1;
      if (acid.Cu) ev['H>Cu'] = 1;
      return ev;
    }
    function missing(rows) {
      var ev = evidence(rows), out = [];
      if (!ev['Mg>Zn']) out.push('magnesium and zinc');
      if (!ev['Zn>Fe']) out.push('zinc and iron');
      if (!ev['Fe>H']) out.push('iron (or another metal) and dilute acid');
      if (!ev['H>Cu']) out.push('copper and dilute acid');
      if (!ev['Cu>Ag']) out.push('copper and silver');
      return out;
    }
    function listAnd(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }

    b.conclusion(function (rows) {
      var a1 = p1(rows), a2 = p2(rows), h = '';
      if (!a1.length && !a2.length) return '<span class="muted">Record your results for Part 1 and Part 2. The order of reactivity that your results support then appears here.</span>';
      if (a1.length) {
        var by = {}, keys = [];
        a1.forEach(function (r) { if (!by[r.m]) { by[r.m] = { m: r.m, bub: r.bub, dT: [], t: [] }; keys.push(r.m); } var d = parseFloat(r.dT), t = parseFloat(r.time); if (isFinite(d)) by[r.m].dT.push(d); if (isFinite(t) && r.time != null && r.time !== '') by[r.m].t.push(t); });
        function mean(v) { return v.reduce(function (s, x) { return s + x; }, 0) / v.length; }
        keys.sort(function (p, q) { return RANK[by[q].bub] - RANK[by[p].bub]; });
        h += '<b>Part 1, fastest first.</b> ' + keys.map(function (k) {
          var o = by[k];
          return MET[k].name + ' (' + BUBTXT[o.bub] + (o.dT.length ? ', temperature rise ' + mean(o.dT).toFixed(1) + ' °C' : '') + (o.t.length ? ', gone in ' + mean(o.t).toFixed(0) + ' s' : '') + ')';
        }).join('; ') + '.';
        var gave = keys.filter(function (k) { return by[k].bub !== 'none'; });
        if (gave.length) h += ' The metals that gave bubbles of hydrogen (' + listAnd(gave.map(function (k) { return MET[k].name; })) + ') are above hydrogen in the reactivity series.';
        if (by.Cu) h += ' Copper gave no hydrogen, so it is below hydrogen.';
        if (by.Al) h += ' Aluminium seemed unreactive at first because it is covered by a thin layer of aluminium oxide that sticks to the metal and does not react easily. Once the acid had removed this layer, the aluminium reacted quickly, as its place above zinc predicts.';
        h += '<br><br>';
      }
      if (a2.length) {
        var yes = [], no = [], seen = {};
        a2.forEach(function (r) { var k = r.m + '|' + r.s; if (seen[k] || r.m === r.s) return; seen[k] = 1; if (r.react) yes.push(MET[r.m].name + ' displaced ' + MET[r.s].name + ', so ' + MET[r.m].name + ' is more reactive than ' + MET[r.s].name); else no.push(MET[r.m].name + ' did not displace ' + MET[r.s].name + ', so ' + MET[r.m].name + ' is less reactive than ' + MET[r.s].name); });
        h += '<b>Part 2.</b> ' + (yes.length ? cap(yes.join('; ')) + '. ' : '') + (no.length ? cap(no.join('; ')) + '.' : '');
        h += '<br><br>';
      }
      var miss = missing(rows);
      if (!miss.length) h += '<b>Your results are enough to place every metal:</b> magnesium, zinc, iron, (hydrogen), copper, silver, from most to least reactive. This agrees with the reactivity series: potassium, sodium, calcium, magnesium, aluminium, (carbon), zinc, iron, (hydrogen), copper, silver, gold.';
      else h += 'To finish the order you still need a result that compares: <b>' + miss.join('</b>; <b>') + '</b>.';
      return h;
    });

    /* ---------- the displacement grid ---------- */
    var gridEl = b.panel('Part 2: displacement grid');
    function drawGrid() {
      var seen = {};
      p2(b.rows()).forEach(function (r) { seen[r.m + '|' + r.s] = r.react ? 1 : 0; });
      var h = '<div class="lbScroll"><table class="lbTable" id="lb-grid"><tr><th>Metal added</th>' + SK.map(function (s) { return '<th>' + SOL[s].f + '(aq)</th>'; }).join('') + '</tr>';
      MK.forEach(function (m) {
        h += '<tr><td>' + cap(MET[m].name) + '</td>' + SK.map(function (s) {
          var k = m + '|' + s, v = seen[k];
          return '<td data-cell="' + k + '">' + (SKIP[k] ? '<span class="muted">–</span>' : v == null ? '<span class="muted">?</span>' : v ? '<b style="color:' + C.ok + '">✓</b>' : '<b style="color:' + C.bad + '">✗</b>') + '</td>';
        }).join('') + '</tr>';
      });
      gridEl.innerHTML = h + '</table></div><p class="small muted" style="margin:0">✓ reaction &nbsp; ✗ no reaction &nbsp; ? not tested yet &nbsp; – not used in this lab. The grid fills in from your results table.</p>';
    }

    /* ---------- order of reactivity and the ionic equation ---------- */
    var ordEl = b.panel('Order of reactivity'), order = ['Cu', 'H', 'Fe', 'Mg', 'Ag', 'Zn'], ordMsg = '', eqKey = '', eqMsg = '', eqOpts = [];
    function ionic(m, s) {
      var ag = s === 'Ag', X = ag ? 'NO₃' : 'SO₄';
      var good = ag ? m + '(s) + 2Ag⁺(aq) → ' + m + '²⁺(aq) + 2Ag(s)' : m + '(s) + ' + s + '²⁺(aq) → ' + m + '²⁺(aq) + ' + s + '(s)';
      return [
        { t: good, ok: 1, why: 'Correct. Each ' + MET[m].name + ' atom loses two electrons and is oxidised: ' + m + ' → ' + m + '²⁺ + 2e⁻. ' + (ag ? 'Each silver ion gains one electron and is reduced: Ag⁺ + e⁻ → Ag.' : 'Each ' + MET[s].name + ' ion gains two electrons and is reduced: ' + s + '²⁺ + 2e⁻ → ' + s + '.') + ' The ' + (ag ? 'nitrate' : 'sulfate') + ' ions do not change. They are spectator ions, so they are left out.' },
        { t: ag ? m + '(s) + 2AgNO₃(aq) → ' + m + '(NO₃)₂(aq) + 2Ag(s)' : m + '(s) + ' + s + 'SO₄(aq) → ' + m + 'SO₄(aq) + ' + s + '(s)', why: 'This is the full chemical equation. An ionic equation shows only the particles that change, so leave out the ' + (ag ? 'nitrate' : 'sulfate') + ' ions, ' + X + (ag ? '⁻' : '²⁻') + '.' },
        { t: ag ? '2Ag(s) + ' + m + '²⁺(aq) → 2Ag⁺(aq) + ' + m + '(s)' : s + '(s) + ' + m + '²⁺(aq) → ' + s + '²⁺(aq) + ' + m + '(s)', why: 'This is the reverse reaction. ' + cap(MET[s].name) + ' is less reactive than ' + MET[m].name + ', so it cannot displace it.' },
        { t: ag ? m + '(s) + Ag⁺(aq) → ' + m + '²⁺(aq) + Ag(s)' : m + '(s) + ' + s + '²⁺(aq) → ' + m + '⁺(aq) + ' + s + '(s)', why: 'The charges do not balance: the total charge is ' + (ag ? '1+ on the left and 2+ on the right.' : '2+ on the left and 1+ on the right. ' + cap(MET[m].name) + ' forms a 2+ ion here.') }
      ];
    }
    function drawOrder() {
      var done = [], seen = {};
      p2(b.rows()).forEach(function (r) { var k = r.m + '|' + r.s; if (r.react && r.m !== r.s && !seen[k] && DISP[r.m] && DISP[r.m][r.s]) { seen[k] = 1; done.push(k); } });
      if (done.indexOf(eqKey) < 0) { eqKey = done[0] || ''; eqMsg = ''; eqOpts = []; }
      if (eqKey && !eqOpts.length) { var p = eqKey.split('|'), o = ionic(p[0], p[1]), sh = (p[0].charCodeAt(0) + p[1].charCodeAt(1)) % 4; eqOpts = o.slice(sh).concat(o.slice(0, sh)); }
      var h = '<p class="small muted" style="margin:0">Use your results to put these in order. Hydrogen is included so that you can show which metals react with dilute acids.</p><div style="display:grid;gap:6px">';
      order.forEach(function (k, i) {
        h += '<div style="display:flex;gap:8px;align-items:center"><span class="muted" style="width:5.2em;font-size:.76rem">' + (i === 0 ? 'most reactive' : i === order.length - 1 ? 'least reactive' : '') + '</span><b style="flex:1" data-pos="' + i + '">' + cap(MET[k].name) + '</b>' +
          '<button type="button" class="btn sm" data-mv="' + i + '|-1" aria-label="Move ' + MET[k].name + ' up"' + (i === 0 ? ' disabled' : '') + '>▲</button><button type="button" class="btn sm" data-mv="' + i + '|1" aria-label="Move ' + MET[k].name + ' down"' + (i === order.length - 1 ? ' disabled' : '') + '>▼</button></div>';
      });
      h += '</div><div class="lbActions"><button type="button" class="btn sm gold" id="lb-check">Check my order</button></div>' + ordMsg;
      h += '<h3 style="font-size:.98rem;font-weight:700;margin-top:6px">Ionic equation for a displacement</h3>';
      if (!eqKey) h += '<p class="small muted" style="margin:0">Record a displacement reaction in Part 2 first. You are then asked for its ionic equation.</p>';
      else {
        h += '<label class="lbCtl"><span>Reaction from your table</span><select id="lb-eqsel">' + done.map(function (k) { var p = k.split('|'); return '<option value="' + k + '"' + (k === eqKey ? ' selected' : '') + '>' + cap(MET[p[0]].name) + ' + ' + SOL[p[1]].name + ' solution</option>'; }).join('') + '</select></label>' +
          '<div style="display:grid;gap:6px">' + eqOpts.map(function (o, i) { return '<label class="lbCheck"><input type="radio" name="lb-eq" value="' + i + '"> <span class="lbMono">' + o.t + '</span></label>'; }).join('') + '</div>' +
          '<div class="lbActions"><button type="button" class="btn sm gold" id="lb-eqcheck">Check the equation</button></div>' + eqMsg;
      }
      ordEl.innerHTML = h;
    }
    ordEl.addEventListener('click', function (e) {
      var mv = e.target.closest('[data-mv]'), i, j, tmp;
      if (mv) { var p = mv.dataset.mv.split('|'); i = parseInt(p[0], 10); j = i + parseInt(p[1], 10); if (j < 0 || j >= order.length) return; tmp = order[i]; order[i] = order[j]; order[j] = tmp; ordMsg = ''; drawOrder(); return; }
      if (e.target.id === 'lb-check') {
        var rows = b.rows(), bad = null;
        for (i = 0; i < order.length - 1 && !bad; i++) if (ORDER.indexOf(order[i]) > ORDER.indexOf(order[i + 1])) bad = [order[i], order[i + 1]];
        if (bad) {
          var hy = bad.indexOf('H') >= 0, other = bad[0] === 'H' ? bad[1] : bad[0];
          ordMsg = '<div class="lbNote bad" id="lb-ordmsg">Not yet. Look again at ' + MET[bad[0]].name + ' and ' + MET[bad[1]].name + '. ' + (hy ? 'A metal above hydrogen gives bubbles of hydrogen with dilute acid. A metal below hydrogen does not. ' + (other === 'Ag' ? 'Silver was not tested with acid, so compare it with copper.' : 'Check what ' + MET[other].name + ' did in Part 1.') : 'Which of them displaced the other from a solution of its salt? Check your results for that pair.') + '</div>';
        } else {
          var miss = missing(rows);
          ordMsg = '<div class="lbNote ok" id="lb-ordmsg">Correct: magnesium, zinc, iron, hydrogen, copper, silver.' + (miss.length ? ' Your table does not yet hold the evidence for every step. Still to compare: ' + miss.join('; ') + '.' : ' Every step is supported by your own results.') + ' In the full reactivity series aluminium comes between magnesium and zinc, and carbon comes between aluminium and zinc.</div>';
        }
        drawOrder(); return;
      }
      if (e.target.id === 'lb-eqcheck') {
        var c = ordEl.querySelector('input[name="lb-eq"]:checked');
        if (!c) eqMsg = '<div class="lbNote gold" id="lb-eqmsg">Choose one of the four equations first.</div>';
        else { var o = eqOpts[parseInt(c.value, 10)]; eqMsg = '<div class="lbNote ' + (o.ok ? 'ok' : 'bad') + '" id="lb-eqmsg"><span class="lbMono">' + o.t + '</span><br>' + o.why + '</div>'; }
        var keep = c ? c.value : null; drawOrder(); if (keep != null) { var again = ordEl.querySelector('input[name="lb-eq"][value="' + keep + '"]'); if (again) again.checked = true; }
      }
    });
    ordEl.addEventListener('change', function (e) { if (e.target.id === 'lb-eqsel') { eqKey = e.target.value; eqMsg = ''; eqOpts = []; drawOrder(); } });

    b.questions([
      { q: 'In Part 1, explain why each metal must be the same size and why the acid must have the same volume and concentration in every tube.', a: 'It makes the test fair. The rate of a reaction also depends on the surface area of the solid and on the concentration of the acid. If only the metal is changed, any difference in the rate of bubbling is caused by the reactivity of the metal and by nothing else.', marks: 2 },
      { q: 'A strip of zinc is put into aqueous copper(II) sulfate. State what is seen and explain what this displacement reaction shows.', a: 'A brown (pink-brown) solid forms on the zinc and the blue colour of the solution fades. Zinc has displaced copper from the solution, so zinc is more reactive than copper: zinc forms positive ions more easily. Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s).', marks: 3 },
      { q: 'State where carbon and hydrogen come in the reactivity series, and explain why each position is useful to know.', a: 'Carbon is between aluminium and zinc. Hydrogen is between iron and copper. Metals below carbon, such as zinc and iron, can be extracted by heating their oxides with carbon, because carbon removes the oxygen. Metals above carbon, such as aluminium, must be extracted by electrolysis. Metals above hydrogen react with dilute acids to give hydrogen. Copper, silver and gold are below hydrogen and do not.', marks: 4 },
      { q: 'Aluminium is above zinc in the reactivity series, but a piece of aluminium gives no bubbles when it is first put into dilute hydrochloric acid. Explain why.', a: 'The surface of aluminium is covered by a thin layer of aluminium oxide. The layer sticks firmly to the metal and is unreactive, so it keeps the acid away from the aluminium underneath. Bubbling starts only when the layer has been removed.', marks: 2 }
    ]);

    /* a row has been added or removed, or the lab has been reset */
    b.onChange = function (rs) {
      var more = rs.length > nRows; nRows = rs.length;
      drawGrid(); drawOrder();
      if (!more || !run || !run.added) return;
      run.rec = true; ui();
      if (after) b.note(after[0], after[1]);
      else if (part === 1) b.note('Recorded. Set up a new test tube and try the next metal, or repeat this one to check your readings.', 'ok');
      else b.note('Recorded. Set up a new test tube and test another pair.', 'ok');
      after = null;
    };
    b.onReset(function () { order = ['Cu', 'H', 'Fe', 'Mg', 'Ag', 'Zn']; ordMsg = ''; eqMsg = ''; eqKey = ''; eqOpts = []; fresh(); b.note(''); });

    nRows = b.rows().length; newRun(); layout(); ui(); drawGrid(); drawOrder(); b.redraw();
  }
});
})();
