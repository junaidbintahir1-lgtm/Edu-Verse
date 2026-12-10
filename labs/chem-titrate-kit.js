/* EduVerse labs: the titration bench shared by chem-titration.js and chem-redox.js (it is a helper, not a lab).
   It draws the burette, the conical flask on a white tile and a magnified burette scale, runs the tap, keeps one
   table row for each titration and marks the concordant titres. Each lab passes in its own chemistry (cfg.model),
   its controls and its wording. Load it with EVLab.script('chem-titrate-kit'), then call EVLab.titration(bench, host, cfg).

   How one titration is stored: recording the initial reading adds an open row { k, run, g, init }. Recording the
   final reading adds the finished row { k, run, g, i0, fin, ov } and the open row is then removed, so in
   "I will read the scales myself" mode the student is asked for each reading at the moment it is taken. */
(function () {
"use strict";
var L = window.EVLab; if (!L) return;

function css(c) { return 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + (+c[3]).toFixed(3) + ')'; }
function mix(a, c, k) { k = Math.max(0, Math.min(1, k)); return [a[0] + (c[0] - a[0]) * k, a[1] + (c[1] - a[1]) * k, a[2] + (c[2] - a[2]) * k, a[3] + (c[3] - a[3]) * k]; }
function r2(v) { return Math.round(v * 100 + 1e-7) / 100; }
function r05(v) { return Math.round(v * 20) / 20; }
/* v to n significant figures, keeping trailing zeros (0.0940, not 0.094) */
function sf(v, n) { if (!isFinite(v) || v === 0) return '0'; var e = Math.floor(Math.log10(Math.abs(v))); return v.toFixed(Math.max(0, (n || 3) - 1 - e)); }
/* v in standard form, e.g. 2.35 × 10⁻³ */
function sci(v, n) {
  if (!isFinite(v) || v === 0) return '0';
  var e = Math.floor(Math.log10(Math.abs(v))), m = (v / Math.pow(10, e)).toFixed((n || 3) - 1);
  if (parseFloat(m) >= 10) { e++; m = (v / Math.pow(10, e)).toFixed((n || 3) - 1); }
  return m + ' × 10' + String(e).replace(/[-0-9]/g, function (ch) { return ch === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.charAt(+ch); });
}
L.titrateTools = { css: css, mix: mix, r2: r2, sf: sf, sci: sci, CLEAR: [200, 228, 255, 0.14] };

L.titration = function (b, host, cfg) {
  var C = b.col, A = b.art, TXT = cfg.text, OV = 0.10, RATE = 0.35, CLEAR = L.titrateTools.CLEAR;
  /* stage geometry: burette, flask, magnified scale */
  var BX = 228, BY = 16, BH = 236, TX = BX + 7, TY = BY + BH, FX = 180, FY = 274, FW = 110, FH = 112, NH = FH * 0.38;
  var ZX = 452, ZY = 54, ZW = 150, ZH = 300, ZD = 16, ZPX = (ZH - 16) / (ZD * 0.1);
  var bur = { filled: false, level: 50, filling: false }, fl = null, curK = null, liveK = null, epoch = 0;
  var pend = false, busy = false, hold = false, heldPtr = false, streams = 0, drops = [], tool = null, lastT = 0, lastName = null, inUse = false, obs = null;

  function freshFlask() { fl = { alk: false, pv: 0, vol: 0, steps: {}, added: 0, mixed: 0, flash: 0, done: false, spoiled: '', model: null }; }
  freshFlask();
  function mdl() { if (!fl.model) fl.model = cfg.model(fl); return fl.model; }
  function look() { return fl.alk ? mdl().look(fl.mixed) : { rgba: null, name: 'empty', reached: false }; }
  function locked() { return busy || pend; }
  function wake() { b.animate(true); }
  /* a tween that stops quietly if the lab was reset while it was running */
  function tw(ms, step, done) { var ep = epoch; b.tween(ms, function (k) { if (ep === epoch) step(Math.max(0, Math.min(1, k))); }, function () { if (ep === epoch && done) done(); }); }

  /* ---------- rows ---------- */
  function initOf(r) { return r.init != null ? r.init : r.i0; }
  function titre(r) { var i = parseFloat(initOf(r)), f = parseFloat(r.fin); return isFinite(i) && isFinite(f) ? r2(f - i) : NaN; }
  function usable(r) { return r.fin != null && r.run !== 'Rough' && !(r.ov > OV) && isFinite(titre(r)); }
  /* the largest set of usable titres that lie within 0.10 cm³ of each other (two or more) */
  function concordant(rows, g) {
    var u = rows.filter(function (r) { return r.g === g && usable(r); }).map(function (r) { return { k: r.k, t: titre(r) }; }).sort(function (p, q) { return p.t - q.t; }), best = [], i, j, s;
    for (i = 0; i < u.length; i++) {
      for (j = i; j + 1 < u.length && u[j + 1].t - u[i].t <= 0.1 + 1e-9; j++) { /* extend the window */ }
      s = u.slice(i, j + 1);
      if (s.length >= 2 && (s.length > best.length || (s.length === best.length && s[s.length - 1].t - s[0].t < best[best.length - 1].t - best[0].t - 1e-9))) best = s;
    }
    return best;
  }
  function useText(r) {
    if (inUse) return '';
    if (r.fin == null) return 'In progress';
    if (r.run === 'Rough') return 'Rough: not used';
    if (r.ov > OV) return 'Overshot: not usable';
    var set; inUse = true; try { set = concordant(b.rows(), r.g); } finally { inUse = false; }
    return set.some(function (x) { return x.k === r.k; }) ? '✓ Concordant' : 'Not concordant';
  }
  function nextLabel(g) {
    var rs = b.rows().filter(function (r) { return r.g === g; }), n = 0;
    if (!rs.some(function (r) { return r.run === 'Rough'; })) return 'Rough';
    rs.forEach(function (r) { var v = parseInt(r.run, 10); if (v > n) n = v; });
    return String(n + 1);
  }
  function openRow() { return b.rows().filter(function (r) { return r.k === curK && r.fin == null; })[0] || null; }
  function del(i) { var x = host.querySelector('.lbTable [data-del="' + i + '"]'); if (x) { x.click(); return true; } return false; }
  /* keep the bench in step with the table: called after every change to the rows */
  function sync() {
    var rows = b.rows(), i, open = null, was = curK;
    for (i = 0; i < rows.length; i++) if (rows[i].fin == null) {
      var k = rows[i].k, finished = rows.some(function (r) { return r.fin != null && r.k === k; });
      if ((k !== liveK || finished) && del(i)) return;
      open = rows[i];
    }
    curK = open && open.k === liveK ? open.k : null;
    if (was != null && curK == null) {
      var doneRow = rows.filter(function (r) { return r.k === was && r.fin != null; })[0];
      if (doneRow) { fl.done = true; var res = cfg.result({ rough: doneRow.run === 'Rough', ov: doneRow.ov, name: look().name }); b.note(res[0], res[1]); }
      else if (fl.added > 0 && !fl.done) { fl.spoiled = fl.spoiled || 'gone'; b.note(TXT.gone, 'bad'); }
      liveK = null;
    }
    update();
  }

  /* ---------- stage, readouts and controls ---------- */
  b.stageSize(640, 420);
  var rdRun = b.readout('Titration'), rdCol = b.readout('Colour in the flask');
  var api = {
    flask: function () { return fl; },
    /* the titrant was changed: the burette must be rinsed and filled again */
    emptyBurette: function () { bur.filled = false; bur.level = 50; fl.model = null; update(); },
    remodel: function () { fl.model = null; lastName = null; update(); },
    update: function () { update(); }
  };
  if (cfg.controls) cfg.controls(api);
  var cSwirl = b.control({ id: 'swirl', label: TXT.swirlLabel, type: 'toggle', value: true, onChange: function (v) { if (v) { b.note(''); wake(); } else b.note(TXT.swirlOff, 'gold'); } });

  /* ---------- actions ---------- */
  var bFill = b.action(TXT.fillBtn, function () {
    if (locked() || curK != null) return;
    var from = bur.filled ? bur.level : 50, target = Math.random() < 0.12 ? 0 : b.rand(0.05, 1.9);
    busy = true; bur.filling = true; bur.filled = true; bur.level = from; update();
    tw(1100, function (k) { bur.level = from + (target - from) * k * (2 - k); }, function () { bur.level = target; bur.filling = false; busy = false; b.note(TXT.filled, 'ok'); update(); });
  }, { id: 'fill' });
  var bPip = b.action(TXT.pipBtn, function () {
    if (locked() || fl.alk) return;
    busy = true; tool = { kind: 'pipette', k: 0 }; fl.alk = true; fl.pv = 25 + b.noise(0.015); fl.model = null; update();
    tw(1300, function (k) { tool.k = k; fl.vol = fl.pv * Math.min(1, k / 0.85); }, function () { tool = null; busy = false; fl.vol = fl.pv; b.note(TXT.pipetted, 'ok'); update(); });
  }, { id: 'pipette' });
  var stepBtns = (cfg.steps || []).map(function (s) {
    var bt = b.action(s.label, function () {
      if (locked() || fl.steps[s.id]) return;
      if (!fl.alk) { b.note(TXT.needPip, 'bad'); return; }
      busy = true; tool = { kind: s.tool, k: 0, rgba: s.rgba() }; var v0 = fl.vol; update();
      tw(s.ms || 1000, function (k) { tool.k = k; fl.vol = v0 + (s.vol || 0) * k; }, function () { tool = null; busy = false; fl.steps[s.id] = true; fl.vol = v0 + (s.vol || 0); if (s.done) s.done(fl); fl.model = null; lastName = null; b.note(typeof s.note === 'function' ? s.note(fl) : s.note, 'ok'); update(); });
    }, { id: s.id + 'step' });
    return { id: s.id, bt: bt, need: s.need };
  });
  var bInit = b.action('Record the initial reading', function () {
    if (locked() || curK != null) return;
    if (!bur.filled) { b.note(TXT.needFill, 'bad'); return; }
    var g = cfg.group(), est = 0;
    b.rows().forEach(function (r) { if (r.g === g && r.fin != null && titre(r) > est) est = titre(r); });
    if (50 - bur.level < (est ? est + 1 : 10)) { b.note(TXT.notEnough(est), 'bad'); return; }
    var row = cfg.rowExtra(); liveK = Date.now(); row.k = liveK; row.g = g; row.run = nextLabel(g); row.init = r05(bur.level);
    b.note(''); b.record(row);
  }, { gold: true, id: 'init' });

  function ready(say) {
    var msg = '';
    if (pend || busy) return false;
    if (curK == null) msg = TXT.needInit;
    else if (fl.spoiled || fl.done) msg = TXT.washFirst;
    else if (!fl.alk) msg = TXT.needPip;
    else stepBtns.forEach(function (s) { if (!msg && s.need && !fl.steps[s.id]) msg = s.need; });
    if (msg && say) b.note(msg, 'bad');
    return !msg;
  }
  function deliver(v) {
    if (!(v > 0) || !fl.alk || fl.spoiled || fl.done) return;
    var room = 50 - bur.level;
    if (v >= room) {
      fl.added += Math.max(0, room); bur.level = 50; hold = false; fl.spoiled = 'empty';
      b.note(cfg.ranOut(fl, mdl()), 'bad'); update();
    } else { bur.level += v; fl.added += v; }
    fl.flash = 1; wake();
  }
  function run(amount, ms) {
    if (!ready(true)) return;
    var done = 0; streams++; b.note(''); wake();
    tw(ms, function (k) { var want = amount * k; deliver(want - done); done = want; }, function () { streams--; });
  }
  var bRun5 = b.action('Run in 5 cm³', function () { run(5 + b.noise(0.04), 800); }, { id: 'run5' });
  var bRun1 = b.action('Run in 1 cm³', function () { run(1 + b.noise(0.015), 380); }, { id: 'run1' });
  var bHold = b.action('Slow stream (hold down)', function () { if (heldPtr) { heldPtr = false; return; } run(0.25 + b.noise(0.01), 450); }, { id: 'hold' });
  var bDrop = b.action('One drop', function () {
    if (!ready(true)) return;
    var d = { k: 0 }; drops.push(d); b.note(''); wake();
    tw(200, function (k) { d.k = k; }, function () { drops.splice(drops.indexOf(d), 1); deliver(0.05 * (1 + b.noise(0.04))); });
  }, { id: 'drop' });
  function release() { if (hold) { hold = false; b.redraw(); } setTimeout(function () { heldPtr = false; }, 60); }
  bHold.style.touchAction = 'none'; bHold.style.userSelect = 'none'; bHold.style.webkitUserSelect = 'none';
  bHold.addEventListener('pointerdown', function (e) { if (e.button || !ready(true)) return; heldPtr = true; hold = true; b.note(''); wake(); try { bHold.setPointerCapture(e.pointerId); } catch (x) {} });
  ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'].forEach(function (ev) { bHold.addEventListener(ev, release); });
  bHold.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  var taps = [bRun5, bRun1, bHold, bDrop];

  var bFin = b.action('Record the final reading', function () {
    if (locked() || curK == null) return;
    if (streams > 0 || hold || drops.length) { b.note(TXT.tapOpen, 'gold'); return; }
    if (fl.spoiled) { b.note(TXT.washFirst, 'bad'); return; }
    if (!fl.alk || !(fl.added > 0)) { b.note(TXT.nothingYet, 'bad'); return; }
    if (fl.added - fl.mixed > 0.004) { if (!cSwirl()) { b.note(TXT.unmixed, 'gold'); return; } fl.mixed = fl.added; }
    var lk = look(), open = openRow();
    if (!lk.reached) { b.note(TXT.notYet(lk.name), 'bad'); return; }
    if (!open) return;
    var row = cfg.rowExtra(); row.k = curK; row.g = open.g; row.run = open.run; row.i0 = parseFloat(open.init); row.fin = r05(bur.level); row.ov = r2(fl.added - mdl().vEnd);
    if (open._flag && open._flag.init) row._flag = { init: 1 };
    b.record(row);
  }, { gold: true, id: 'final' });
  var bWash = b.action('Empty and rinse the flask', function () {
    if (locked() || streams > 0 || hold || drops.length) return;
    var open = curK != null;
    freshFlask(); lastName = null;
    if (open) { liveK = null; sync(); }
    b.note(open ? TXT.abandoned : TXT.washed, open ? 'gold' : 'ok'); update();
  }, { id: 'wash' });

  function show(el, on) { el.hidden = !on; }
  function update() {
    var runOn = curK != null, lock = locked(), stop = fl.done || !!fl.spoiled, o = runOn ? openRow() : null, lab = o ? o.run : nextLabel(cfg.group());
    show(bFill, !runOn); bFill.disabled = lock;
    show(bPip, !fl.alk); bPip.disabled = lock;
    stepBtns.forEach(function (s) { show(s.bt, fl.alk && !fl.steps[s.id] && !(fl.added > 0) && !stop); s.bt.disabled = lock; });
    show(bInit, !runOn && !stop); bInit.disabled = lock;
    taps.forEach(function (t) { show(t, runOn && !stop); t.disabled = lock; });
    show(bFin, runOn && !stop); bFin.disabled = lock;
    show(bWash, fl.alk); bWash.disabled = lock; bWash.classList.toggle('gold', stop);
    rdRun.set(lab === 'Rough' ? 'Rough' : 'Accurate ' + lab);
    if (cfg.lock) cfg.lock({ running: runOn, busy: lock, fl: fl });
    paintName(); b.redraw();
  }
  function paintName() { var n = look().name; if (n !== lastName) { lastName = n; rdCol.set(n); } }

  /* ---------- the model clock: mixing, the fading patch where the titrant lands, the held tap ---------- */
  function step(t) {
    var dt = lastT ? Math.min(0.1, Math.max(0, t - lastT)) : 0; lastT = t;
    if (hold) { if (ready(false)) deliver(RATE * dt); else hold = false; }
    var d = fl.added - fl.mixed, sw = cSwirl();
    if (d > 0) { fl.mixed += d * (1 - Math.exp(-dt / (sw ? 0.22 : 7))); if (fl.added - fl.mixed < 0.003) fl.mixed = fl.added; }
    if (fl.flash > 0) {
      var near = fl.alk ? mdl().vEnd - fl.added : 9, k = Math.max(0, Math.min(1, 1 - near / 2.5));
      fl.flash = Math.max(0, fl.flash - dt / (sw ? 0.22 + 1.3 * k * k : 6));
    }
    if (fl.alk && !fl.spoiled) { var lk = look(); if (lk.spoil) { fl.spoiled = 'model'; hold = false; b.note(lk.spoil, 'bad'); update(); } }
    paintName();
    if (!(hold || streams > 0 || drops.length || tool || bur.filling || fl.added > fl.mixed || fl.flash > 0)) { lastT = 0; b.animate(false); }
  }

  /* ---------- drawing ---------- */
  function shape(g) { g.beginPath(); g.rect(-2, -72, 4, 72); g.ellipse(0, -97, 8, 27, 0, 0, 6.2832); g.rect(-2, -192, 4, 70); }
  /* a 25.0 cm³ pipette with its tip at x,y; fill is 0 to 1 */
  function pipette(g, x, y, ang, fill, liq) {
    g.save(); g.translate(x, y); g.rotate(ang);
    if (fill > 0) { g.save(); shape(g); g.clip(); g.fillStyle = liq; g.fillRect(-10, -160 * fill, 20, 160 * fill); g.restore(); }
    g.strokeStyle = C.glass; g.lineWidth = 1.4; shape(g); g.stroke();
    g.strokeStyle = C.dim; g.lineWidth = 1; g.beginPath(); g.moveTo(-4, -160); g.lineTo(4, -160); g.stroke();
    g.restore();
  }
  function drawTool(g, ly) {
    var k = tool.k, i;
    if (tool.kind === 'pipette') {
      pipette(g, 224, FY + 12, -0.42, Math.max(0, 1 - k / 0.85), css(mix(cfg.sample().rgba, [150, 200, 255, 0.5], 0.5)));
      A.label(g, '25.0 cm³ pipette', 150, 96, { align: 'right', size: 11 });
    } else if (tool.kind === 'dropper') {
      g.save(); g.translate(225, FY - 6); g.rotate(-0.5);
      g.fillStyle = css(tool.rgba); g.fillRect(-2, -30, 4, 30);
      g.strokeStyle = C.glass; g.lineWidth = 1.4; g.strokeRect(-2.5, -36, 5, 36);
      g.fillStyle = C.metal; g.beginPath(); g.ellipse(0, -47, 6, 11, 0, 0, 6.2832); g.fill(); g.restore();
      for (i = 0; i < 3; i++) { var p = (k - 0.12 - i * 0.27) / 0.24; if (p > 0 && p < 1) A.drop(g, 225, FY + (ly - FY) * p * p, css(tool.rgba)); }
    } else {
      /* a measuring cylinder being tipped into the flask */
      g.save(); g.translate(222, FY - 4); g.rotate(-1.15);
      g.fillStyle = css(tool.rgba); g.fillRect(-8, -64, 16, 64 * Math.max(0.05, 1 - k) * 0.7);
      g.strokeStyle = C.glass; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-9, 0); g.lineTo(-9, -66); g.lineTo(9, -66); g.lineTo(9, 0); g.stroke(); g.restore();
      if (k > 0.05 && k < 0.95) A.line(g, [[223, FY - 3], [226, ly]], css(tool.rgba), 2);
      A.label(g, 'measuring cylinder', 150, 214, { align: 'right', size: 11 });
    }
  }
  function draw(g, t) {
    step(t);
    var tt = cfg.titrant(), smp = cfg.sample(), bot = cfg.bottle(), lk = look();
    var lev = fl.alk ? Math.min(0.9, 0.08 + 0.0068 * fl.vol) : 0, ly = FY + FH - 2 - (FH - NH - 4) * lev;
    var wob = fl.added - fl.mixed > 0.003 && cSwirl() ? Math.sin(t * 17) * 2.2 : 0, liq = css(tt.rgba), cy = ZY + ZH / 2;
    A.line(g, [[8, 392], [632, 392]], C.faint, 1);
    /* on the bench: the solution to be analysed, the pipette, the indicator or acid bottle */
    A.beaker(g, 58, 314, 62, 78, { level: 0.6, liquid: css(smp.rgba) });
    A.label(g, smp.label, 90, 284, { align: 'center', size: 11 });
    if (!tool || tool.kind !== 'pipette') { pipette(g, 20, 388, 0, 0); A.label(g, '25.0 cm³\npipette', 32, 214, { size: 11 }); }
    A.rect(g, 412, 352, 26, 40, css(bot.rgba), C.glass, 4); A.rect(g, 420, 342, 10, 10, C.dark, C.glass, 2);
    A.label(g, bot.label, 446, 364, { size: 11 });
    /* stand, burette, white tile */
    A.stand(g, 160, 10, 382, 74, 76); A.rect(g, BX - 5, 67, 24, 14, C.dark, null, 3);
    A.burette(g, BX, BY, BH, { reading: bur.filled ? bur.level : 50, liquid: bur.filled ? liq : 'rgba(0,0,0,0)', open: hold || streams > 0 });
    A.label(g, '0', BX - 5, BY + 8, { align: 'right', size: 9 }); A.label(g, '50', BX - 5, BY + BH - 22, { align: 'right', size: 9 });
    if (bur.filling) { g.save(); g.strokeStyle = C.glass; g.lineWidth = 1.6; g.beginPath(); g.moveTo(BX - 9, BY - 14); g.lineTo(BX + 5, BY - 2); g.lineTo(BX + 5, BY + 6); g.moveTo(BX + 23, BY - 14); g.lineTo(BX + 9, BY - 2); g.lineTo(BX + 9, BY + 6); g.stroke(); g.restore(); A.line(g, [[TX, BY - 8], [TX, BY + 8 + (BH - 30) * bur.level / 50]], tt.stream, 2); }
    A.rect(g, 168, 386, 134, 6, '#e6e9ee', null, 2);
    /* the conical flask, the patch of colour where the titrant lands, the stream or the falling drop */
    A.flask(g, FX + wob, FY, FW, FH, { level: lev, liquid: css(lk.rgba || CLEAR) });
    var land = fl.alk && fl.flash > 0.02 ? mdl().land(fl.mixed) : null;
    if (land) {
      g.save(); g.beginPath(); g.ellipse(TX + wob, ly + 3 + 4 * fl.flash, 5 + 12 * fl.flash, 2 + 4 * fl.flash, 0, 0, 6.2832); g.globalAlpha = Math.min(1, fl.flash * 1.3);
      if (land.clear) { g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.fill(); g.globalCompositeOperation = 'source-over'; g.fillStyle = css(CLEAR); g.fill(); }
      else { g.fillStyle = css(land); g.fill(); }
      g.restore();
    }
    if (hold || streams > 0) A.line(g, [[TX, TY + 1], [TX, fl.alk ? ly : FY + FH - 4]], tt.stream, 1.8);
    drops.forEach(function (d) { A.drop(g, TX, TY + 6 + ((fl.alk ? ly : FY + FH - 4) - TY - 8) * d.k * d.k, tt.stream); });
    if (tool) drawTool(g, ly);
    /* the magnified burette scale */
    if (bur.filled) {
      A.zoom(g, ZX, ZY, { value: bur.level, minor: 0.1, major: 1, unit: 'cm³', title: 'Burette scale', invert: true, meniscus: true, w: ZW, h: ZH, divs: ZD, color: tt.dark ? 'rgba(0,0,0,0)' : null });
      var y0 = cy + (-0.07 - bur.level) * ZPX, y50 = cy + (50.07 - bur.level) * ZPX;
      g.save(); g.beginPath(); g.rect(ZX + 1, ZY + 1, ZW - 2, ZH - 2); g.clip();
      if (y0 > ZY) A.rect(g, ZX + 1, ZY + 1, ZW - 2, y0 - ZY - 1, '#0d1117');
      if (y50 < ZY + ZH) A.rect(g, ZX + 1, y50, ZW - 2, ZY + ZH - y50, '#0d1117');
      g.beginPath();
      if (tt.dark) { g.rect(ZX + 1, cy, ZW - 2, ZH); g.fillStyle = css([tt.rgba[0], tt.rgba[1], tt.rgba[2], 0.6]); g.fill(); A.line(g, [[ZX + 3, cy], [ZX + ZW - 3, cy]], '#e3bcff', 1.8); }
      else { g.moveTo(ZX + 4, cy - 5); g.quadraticCurveTo(ZX + ZW / 2, cy + 5, ZX + ZW - 4, cy - 5); g.lineTo(ZX + ZW - 4, ZY + ZH); g.lineTo(ZX + 4, ZY + ZH); g.closePath(); g.fillStyle = 'rgba(120,180,255,.13)'; g.fill(); }
      g.restore();
      A.arrow(g, ZX + ZW + 32, cy, ZX + ZW + 6, cy, C.gold); A.label(g, 'eye\nlevel', ZX + ZW + 9, cy - 28, { size: 10, color: C.gold });
      A.label(g, cfg.zoomNote, ZX + ZW / 2, ZY - 25, { align: 'center', size: 11, color: tt.dark ? '#e3bcff' : C.teal });
    } else {
      A.rect(g, ZX, ZY, ZW, ZH, '#0d1117', C.rim, 8);
      A.label(g, 'Burette scale / cm³', ZX + ZW / 2, ZY - 9, { align: 'center', size: 11 });
      A.label(g, 'The burette\nis empty', ZX + ZW / 2, cy - 8, { align: 'center' });
    }
    /* labels */
    A.leader(g, bur.filled ? 'burette:\n' + tt.label : 'burette\n(empty)', 274, 40, BX + 15, 40);
    A.leader(g, 'tap', 274, BY + BH - 13, BX + 21, BY + BH - 13);
    A.leader(g, 'conical flask', 302, 324, FX + FW / 2 + 22, 324);
    A.label(g, cfg.flaskLines(fl).join('\n'), 306, 342, { size: 11 });
    A.leader(g, 'white tile', 314, 408, 298, 391);
  }

  /* ---------- table, conclusion, questions ---------- */
  if (cfg.before) cfg.before();
  b.table({ columns: [{ id: 'run', head: 'Titration', dp: 0 }].concat(cfg.columns || [], [
    { id: 'fin', head: 'Final reading / cm³', dp: 2, read: { tol: 0.05, hint: cfg.hint } },
    { id: 'init', head: 'Initial reading / cm³', dp: 2, read: { tol: 0.05, hint: cfg.hint }, calc: initOf },
    { id: 'titre', head: 'Titre / cm³', dp: 2, calc: titre },
    { id: 'use', head: 'Use in the mean?', calc: useText }
  ]), title: 'Titration results', empty: TXT.empty });
  b.conclusion(function (rows) {
    var g = cfg.group(), mine = rows.filter(function (r) { return r.g === g && r.fin != null; }), set = concordant(rows, g), who = cfg.groupName ? cfg.groupName() : '';
    function muted(s) { return '<span class="muted">' + (who ? '<b>' + who + '.</b> ' : '') + s + '</span>'; }
    if (!mine.length) return muted('Your mean titre and the full calculation appear here when two accurate titres agree within 0.10 cm³. Start with a rough titration.');
    if (set.length < 2) {
      var acc = mine.filter(usable).length;
      return muted(acc ? (acc === 1 ? 'One usable accurate titre so far. You need two that agree within 0.10 cm³, so repeat the titration.' : 'Your ' + acc + ' accurate titres are more than 0.10 cm³ apart, so they are not concordant. Repeat the titration until two agree.') : 'No usable accurate titre yet. Carry out accurate titrations until two titres agree within 0.10 cm³.');
    }
    var ts = set.map(function (x) { return x.t; }), mean = r2(ts.reduce(function (s, v) { return s + v; }, 0) / ts.length);
    return cfg.conclude({ titres: ts, mean: mean, rows: mine, list: ts.map(function (v) { return v.toFixed(2); }).join(', ') });
  });
  b.questions(cfg.questions);
  if (cfg.restore) cfg.restore(b.rows());

  var pendEl = host.querySelector('.lbPend');
  if (pendEl && window.MutationObserver) { obs = new MutationObserver(function () { var p = !pendEl.hidden; if (p !== pend) { pend = p; update(); } }); obs.observe(pendEl, { attributes: true, attributeFilter: ['hidden'] }); }
  b.onChange = sync;
  b.onReset(function () {
    epoch++; liveK = null; curK = null; hold = false; busy = false; tool = null; streams = 0; drops = []; lastName = null;
    bur = { filled: false, level: 50, filling: false }; freshFlask(); cSwirl.set(true);
    if (cfg.reset) cfg.reset();
    b.note(TXT.start, 'gold');
  });
  b.draw(draw);
  b.note(TXT.start, 'gold');
  sync();
  return { destroy: function () { epoch++; hold = false; if (obs) obs.disconnect(); } };
};
})();
