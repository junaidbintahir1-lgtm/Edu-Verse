/* EduVerse Labs kit: the bench every science experiment is built on.
   An experiment file calls EVLab.add({ id, title, aim, theory, apparatus, method, safety, setup(bench) }).
   The bench gives it a drawing stage, controls, a results table, graphs, a stopwatch and examiner questions,
   so every experiment looks and behaves the same. See labs/README.md for the full list of bench functions. */
(function () {
"use strict";
var EV = window.EV; if (!EV) return;
var esc = EV.esc;
var L = window.EVLab = window.EVLab || {};

/* ---------- colours used on every stage (the site is dark only) ---------- */
var COL = L.COL = {
  ink: '#eceee8', dim: '#8b939c', faint: '#5d656e', rim: 'rgba(255,255,255,.18)', bg: '#07090c',
  gold: '#f0b429', teal: '#2fe0cd', ok: '#5ee39a', bad: '#ff6b6b', blue: '#59a8ff', violet: '#b58cff', pink: '#ff8fc7',
  glass: 'rgba(200,228,255,.6)', water: 'rgba(90,170,255,.32)', metal: '#9aa4b0', dark: '#2a313b', wood: '#8a6a45', flame: '#59a8ff',
  series: ['#f0b429', '#2fe0cd', '#b58cff', '#ff8fc7', '#59a8ff', '#5ee39a']
};

/* ---------- small maths helpers ---------- */
function gauss() { var u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
function nice(max) { if (!(max > 0)) return 1; var e = Math.pow(10, Math.floor(Math.log10(max))), f = max / e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * e; }
function fmt(v, dp) { if (v == null || v === '' || (typeof v === 'number' && !isFinite(v))) return ''; return typeof v === 'number' ? v.toFixed(dp == null ? 2 : dp) : String(v); }
function sig(v, n) { if (!isFinite(v) || v === 0) return String(v); return String(parseFloat(v.toPrecision(n || 3))); }
L.fmt = fmt; L.sig = sig;
function linfit(pts, origin) {
  var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
  if (n < 2) return null;
  pts.forEach(function (p) { sx += p.x; sy += p.y; sxx += p.x * p.x; sxy += p.x * p.y; });
  var m, c;
  if (origin) { if (!sxx) return null; m = sxy / sxx; c = 0; }
  else { var d = n * sxx - sx * sx; if (Math.abs(d) < 1e-12) return null; m = (n * sxy - sx * sy) / d; c = (sy - m * sx) / n; }
  return { m: m, c: c, n: n };
}
L.linfit = linfit;

/* ---------- graph plotter (also used by the own-practical workspace) ----------
   series: [{ name, pts:[{x,y}] }]   opts: { xLabel, yLabel, fit:'linear'|'origin'|'smooth'|'none', zeroX, zeroY }
   returns one fit per series (null when there is none) */
L.plot = function (canvas, series, opts) {
  opts = opts || {};
  var W = 560, H = 300, g = canvas.getContext('2d'); canvas.width = W * 2; canvas.height = H * 2; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H);
  var m = { l: 58, r: 16, t: 14, b: 44 }, pw = W - m.l - m.r, ph = H - m.t - m.b, all = [];
  series.forEach(function (s) { s.pts.forEach(function (p) { if (isFinite(p.x) && isFinite(p.y)) all.push(p); }); });
  var xs = all.map(function (p) { return p.x; }), ys = all.map(function (p) { return p.y; });
  function range(v, zero) {
    if (!v.length) return [0, 1];
    var lo = Math.min.apply(null, v), hi = Math.max.apply(null, v);
    if (zero !== false && lo >= 0) lo = 0;
    if (hi === lo) { hi = lo + (Math.abs(lo) || 1); }
    var step = nice((hi - lo) / 5); lo = Math.floor(lo / step + 1e-9) * step; hi = Math.ceil(hi / step - 1e-9) * step; if (hi === lo) hi = lo + step;
    return [lo, hi, step];
  }
  var rx = range(xs, opts.zeroX), ry = range(ys, opts.zeroY);
  function X(v) { return m.l + (v - rx[0]) / (rx[1] - rx[0]) * pw; } function Y(v) { return m.t + ph - (v - ry[0]) / (ry[1] - ry[0]) * ph; }
  function tick(v, step) { var d = Math.max(0, -Math.floor(Math.log10(step) + 1e-9)); if (step / Math.pow(10, -d) % 1) d++; return v.toFixed(Math.min(d, 4)); }
  g.font = '11px Inter, sans-serif'; g.lineWidth = 1;
  var v, i;
  for (i = 0, v = ry[0]; v <= ry[1] + 1e-9; v += ry[2] || (ry[1] - ry[0]), i++) { g.strokeStyle = 'rgba(255,255,255,.08)'; g.beginPath(); g.moveTo(m.l, Y(v)); g.lineTo(m.l + pw, Y(v)); g.stroke(); g.fillStyle = COL.dim; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(tick(v, ry[2] || 1), m.l - 8, Y(v)); if (i > 40) break; }
  for (i = 0, v = rx[0]; v <= rx[1] + 1e-9; v += rx[2] || (rx[1] - rx[0]), i++) { g.strokeStyle = 'rgba(255,255,255,.08)'; g.beginPath(); g.moveTo(X(v), m.t); g.lineTo(X(v), m.t + ph); g.stroke(); g.fillStyle = COL.dim; g.textAlign = 'center'; g.textBaseline = 'top'; g.fillText(tick(v, rx[2] || 1), X(v), m.t + ph + 7); if (i > 40) break; }
  g.strokeStyle = COL.rim; g.strokeRect(m.l, m.t, pw, ph);
  g.fillStyle = COL.ink; g.textAlign = 'center'; g.textBaseline = 'bottom'; g.fillText(opts.xLabel || 'x', m.l + pw / 2, H - 4);
  g.save(); g.translate(14, m.t + ph / 2); g.rotate(-Math.PI / 2); g.textBaseline = 'middle'; g.fillText(opts.yLabel || 'y', 0, 0); g.restore();
  var fits = [];
  g.save(); g.beginPath(); g.rect(m.l, m.t, pw, ph); g.clip();
  series.forEach(function (s, k) {
    var col = COL.series[k % COL.series.length], pts = s.pts.filter(function (p) { return isFinite(p.x) && isFinite(p.y); }).slice().sort(function (a, b) { return a.x - b.x; }), fit = null;
    var kinds = {}; pts.forEach(function (p) { kinds[p.x.toFixed(6)] = 1; });
    if ((opts.fit === 'linear' || opts.fit === 'origin') && Object.keys(kinds).length >= (opts.fit === 'origin' ? 2 : 3)) {
      fit = linfit(pts, opts.fit === 'origin');
      if (fit) { g.strokeStyle = series.length > 1 ? col : COL.teal; g.lineWidth = 1.6; g.beginPath(); g.moveTo(X(rx[0]), Y(fit.m * rx[0] + fit.c)); g.lineTo(X(rx[1]), Y(fit.m * rx[1] + fit.c)); g.stroke(); }
    } else if (opts.fit === 'smooth' && pts.length >= 2) {
      g.strokeStyle = series.length > 1 ? col : COL.teal; g.lineWidth = 1.6; g.beginPath(); g.moveTo(X(pts[0].x), Y(pts[0].y));
      /* monotone cubic through the points (averaging repeats at the same x), so the curve never wiggles between readings */
      var u = []; pts.forEach(function (p) { var l = u[u.length - 1]; if (l && Math.abs(l.x - p.x) < 1e-9) { l.s += p.y; l.n++; l.y = l.s / l.n; } else u.push({ x: p.x, y: p.y, s: p.y, n: 1 }); });
      g.beginPath(); g.moveTo(X(u[0].x), Y(u[0].y));
      if (u.length === 2) g.lineTo(X(u[1].x), Y(u[1].y));
      else if (u.length > 2) {
        var d = [], mm = [], j;
        for (j = 0; j < u.length - 1; j++) d.push((u[j + 1].y - u[j].y) / (u[j + 1].x - u[j].x));
        mm.push(d[0]); for (j = 1; j < u.length - 1; j++) mm.push(d[j - 1] * d[j] <= 0 ? 0 : (d[j - 1] + d[j]) / 2); mm.push(d[d.length - 1]);
        for (j = 0; j < d.length; j++) { if (d[j] === 0) { mm[j] = 0; mm[j + 1] = 0; } else { var aa = mm[j] / d[j], bb = mm[j + 1] / d[j], q = aa * aa + bb * bb; if (q > 9) { var tt = 3 / Math.sqrt(q); mm[j] = tt * aa * d[j]; mm[j + 1] = tt * bb * d[j]; } } }
        for (j = 0; j < u.length - 1; j++) { var hx = (u[j + 1].x - u[j].x) / 3; g.bezierCurveTo(X(u[j].x + hx), Y(u[j].y + mm[j] * hx), X(u[j + 1].x - hx), Y(u[j + 1].y - mm[j + 1] * hx), X(u[j + 1].x), Y(u[j + 1].y)); }
      }
      g.stroke();
    }
    fits.push(fit);
    pts.forEach(function (p) { g.fillStyle = col; g.beginPath(); g.arc(X(p.x), Y(p.y), 4, 0, 6.2832); g.fill(); });
  });
  g.restore();
  if (series.length > 1) { var lx = m.l + 8, ly = m.t + 8; series.forEach(function (s, k) { g.fillStyle = COL.series[k % COL.series.length]; g.fillRect(lx, ly, 10, 10); g.fillStyle = COL.ink; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(String(s.name), lx + 15, ly + 5); ly += 16; }); }
  if (!all.length) { g.fillStyle = COL.dim; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Your points appear here as you take readings.', m.l + pw / 2, m.t + ph / 2); }
  return fits;
};

/* ---------- apparatus drawing helpers: every function takes the canvas context first ---------- */
var A = L.art = {};
A.label = function (g, text, x, y, o) { o = o || {}; g.save(); g.font = (o.bold ? '600 ' : '') + (o.size || 12) + 'px Inter, sans-serif'; g.fillStyle = o.color || COL.dim; g.textAlign = o.align || 'left'; g.textBaseline = o.base || 'middle'; String(text).split('\n').forEach(function (t, i) { g.fillText(t, x, y + i * ((o.size || 12) + 3)); }); g.restore(); };
A.line = function (g, pts, color, w, dash) { g.save(); g.strokeStyle = color || COL.ink; g.lineWidth = w || 1.4; if (dash) g.setLineDash(dash); g.beginPath(); pts.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.stroke(); g.restore(); };
A.arrow = function (g, x1, y1, x2, y2, color, w) { var a = Math.atan2(y2 - y1, x2 - x1), c = color || COL.dim; A.line(g, [[x1, y1], [x2, y2]], c, w || 1.4); g.save(); g.fillStyle = c; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - 8 * Math.cos(a - .4), y2 - 8 * Math.sin(a - .4)); g.lineTo(x2 - 8 * Math.cos(a + .4), y2 - 8 * Math.sin(a + .4)); g.closePath(); g.fill(); g.restore(); };
/* a label joined to a point on the apparatus by a thin leader line */
A.leader = function (g, text, tx, ty, px, py, o) { A.line(g, [[tx, ty], [px, py]], COL.faint, 1); A.label(g, text, tx + (tx >= px ? 4 : -4), ty, Object.assign({ align: tx >= px ? 'left' : 'right' }, o || {})); };
A.rect = function (g, x, y, w, h, fill, stroke, r) { g.save(); g.beginPath(); if (r && g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = 1.4; g.stroke(); } g.restore(); };
A.circle = function (g, x, y, r, fill, stroke) { g.save(); g.beginPath(); g.arc(x, y, r, 0, 6.2832); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = 1.4; g.stroke(); } g.restore(); };
/* glassware. x,y is the top-left corner; level is 0 to 1; liquid is a CSS colour */
A.beaker = function (g, x, y, w, h, o) { o = o || {}; if (o.level > 0) A.rect(g, x + 2, y + h - (h - 6) * Math.min(1, o.level), w - 4, (h - 6) * Math.min(1, o.level) - 1, o.liquid || COL.water); g.save(); g.strokeStyle = COL.glass; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 3, y); g.lineTo(x, y + 3); g.lineTo(x, y + h - 5); g.quadraticCurveTo(x, y + h, x + 5, y + h); g.lineTo(x + w - 5, y + h); g.quadraticCurveTo(x + w, y + h, x + w, y + h - 5); g.lineTo(x + w, y); g.stroke(); g.restore(); if (o.label) A.label(g, o.label, x + w / 2, y + h + 12, { align: 'center' }); };
A.tube = function (g, x, y, w, h, o) { o = o || {}; var r = w / 2; g.save(); if (o.level > 0) { var top = y + h - (h - 4) * Math.min(1, o.level); g.fillStyle = o.liquid || COL.water; g.beginPath(); g.moveTo(x + 2, top); g.lineTo(x + 2, y + h - r); g.arc(x + r, y + h - r, r - 2, Math.PI, 0, true); g.lineTo(x + w - 2, top); g.closePath(); g.fill(); if (o.ppt) { g.fillStyle = o.ppt; g.beginPath(); g.moveTo(x + 2, y + h - r - 6); g.lineTo(x + 2, y + h - r); g.arc(x + r, y + h - r, r - 2, Math.PI, 0, true); g.lineTo(x + w - 2, y + h - r - 6); g.closePath(); g.fill(); } } g.strokeStyle = COL.glass; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + h - r); g.arc(x + r, y + h - r, r, Math.PI, 0, true); g.lineTo(x + w, y); g.stroke(); g.restore(); if (o.label) A.label(g, o.label, x + r, y + h + 12, { align: 'center' }); };
A.flask = function (g, x, y, w, h, o) { o = o || {}; var nw = w * .28, nx = x + (w - nw) / 2, nh = h * .38; g.save(); if (o.level > 0) { var lh = (h - nh - 4) * Math.min(1, o.level), ty = y + h - 2 - lh, k = lh / (h - nh), half = (w / 2 - 3) - ((w - nw) / 2 - 3) * k; g.fillStyle = o.liquid || COL.water; g.beginPath(); g.moveTo(x + w / 2 - half, ty); g.lineTo(x + 3, y + h - 3); g.lineTo(x + w - 3, y + h - 3); g.lineTo(x + w / 2 + half, ty); g.closePath(); g.fill(); } g.strokeStyle = COL.glass; g.lineWidth = 2; g.beginPath(); g.moveTo(nx, y); g.lineTo(nx, y + nh); g.lineTo(x, y + h - 4); g.quadraticCurveTo(x, y + h, x + 5, y + h); g.lineTo(x + w - 5, y + h); g.quadraticCurveTo(x + w, y + h, x + w, y + h - 4); g.lineTo(nx + nw, y + nh); g.lineTo(nx + nw, y); g.stroke(); g.restore(); if (o.label) A.label(g, o.label, x + w / 2, y + h + 12, { align: 'center' }); };
/* measuring cylinder with a printed scale: o.max is the full-scale volume, o.value the volume in it */
A.cylinder = function (g, x, y, w, h, o) { o = o || {}; var max = o.max || 100, val = Math.max(0, Math.min(max, o.value || 0)), top = y + h - 6 - (h - 16) * val / max; if (val > 0) A.rect(g, x + 2, top, w - 4, y + h - 3 - top, o.liquid || COL.water); g.save(); g.strokeStyle = COL.glass; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + h); g.lineTo(x + w, y + h); g.lineTo(x + w, y); g.stroke(); g.lineWidth = 3; g.beginPath(); g.moveTo(x - 8, y + h + 2); g.lineTo(x + w + 8, y + h + 2); g.stroke(); g.lineWidth = 1; g.strokeStyle = COL.dim; var step = o.step || max / 10; for (var v = 0; v <= max + 1e-9; v += step) { var ty = y + h - 6 - (h - 16) * v / max; g.beginPath(); g.moveTo(x + w, ty); g.lineTo(x + w - 7, ty); g.stroke(); } g.restore(); if (o.label) A.label(g, o.label, x + w / 2, y + h + 16, { align: 'center' }); };
/* burette clamped vertically. o.reading is the scale reading in cm³ (0 at the top, 50 at the bottom) */
A.burette = function (g, x, y, h, o) { o = o || {}; var w = 14, r = Math.max(0, Math.min(50, o.reading == null ? 0 : o.reading)), top = y + 8 + (h - 30) * r / 50; A.rect(g, x + 2, top, w - 4, y + h - 20 - top, o.liquid || COL.water); g.save(); g.strokeStyle = COL.glass; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + h - 20); g.lineTo(x + w / 2 - 2, y + h - 8); g.lineTo(x + w / 2 - 2, y + h); g.moveTo(x + w, y); g.lineTo(x + w, y + h - 20); g.lineTo(x + w / 2 + 2, y + h - 8); g.lineTo(x + w / 2 + 2, y + h); g.stroke(); g.strokeStyle = COL.dim; g.lineWidth = 1; for (var v = 0; v <= 50; v += 5) { var ty = y + 8 + (h - 30) * v / 50; g.beginPath(); g.moveTo(x + w, ty); g.lineTo(x + w - (v % 10 ? 4 : 7), ty); g.stroke(); } g.fillStyle = o.open ? COL.gold : COL.metal; g.fillRect(x - 6, y + h - 16, w + 12, 5); g.restore(); };
/* a magnified view of any vertical scale, for reading practice.
   o: { value, minor (size of the smallest division), major (labelled every), unit, title, invert (numbers grow downwards, as on a burette), meniscus, color } */
A.zoom = function (g, x, y, o) {
  var w = o.w || 96, h = o.h || 168, minor = o.minor || 0.1, major = o.major || minor * 10, span = minor * (o.divs || 24), v0 = o.value;
  A.rect(g, x, y, w, h, '#0d1117', COL.rim, 8);
  g.save(); g.beginPath(); g.rect(x + 1, y + 1, w - 2, h - 2); g.clip();
  var px = (h - 16) / span, first = Math.ceil((v0 - span / 2) / minor - 1e-6), last = Math.floor((v0 + span / 2) / minor + 1e-6);
  g.font = '10px "JetBrains Mono", monospace'; g.textBaseline = 'middle'; g.textAlign = 'left';
  for (var k = first; k <= last; k++) {
    var v = k * minor, d = (v - v0) * px, ty = y + h / 2 + (o.invert ? d : -d), n = Math.round(v / minor), perMajor = Math.round(major / minor), isMajor = n % perMajor === 0, isMid = n % Math.max(1, Math.round(perMajor / 2)) === 0;
    g.strokeStyle = COL.ink; g.lineWidth = isMajor ? 1.4 : 1; g.beginPath(); g.moveTo(x + 8, ty); g.lineTo(x + 8 + (isMajor ? 26 : isMid ? 18 : 11), ty); g.stroke();
    if (isMajor) { g.fillStyle = COL.ink; g.fillText(String(parseFloat(v.toFixed(6))), x + 40, ty); }
  }
  g.strokeStyle = o.color || COL.teal; g.lineWidth = 1.6; g.beginPath();
  if (o.meniscus) { g.moveTo(x + 4, y + h / 2 - 5); g.quadraticCurveTo(x + w / 2, y + h / 2 + 5, x + w - 4, y + h / 2 - 5); } else { g.moveTo(x + 4, y + h / 2); g.lineTo(x + w - 4, y + h / 2); }
  g.stroke(); g.restore();
  A.label(g, (o.title || 'Scale') + (o.unit ? ' / ' + o.unit : ''), x + w / 2, y - 9, { align: 'center', size: 11 });
};
A.thermometer = function (g, x, y, h, o) { o = o || {}; var mn = o.min == null ? -10 : o.min, mx = o.max == null ? 110 : o.max, t = Math.max(mn, Math.min(mx, o.t == null ? 20 : o.t)), top = y + 6 + (h - 26) * (1 - (t - mn) / (mx - mn)); A.rect(g, x - 3, y, 6, h - 12, 'rgba(255,255,255,.06)', COL.glass, 3); A.rect(g, x - 1.5, top, 3, y + h - 14 - top, o.color || COL.bad); A.circle(g, x, y + h - 8, 7, o.color || COL.bad, COL.glass); };
A.stand = function (g, x, y, h, armY, armLen) { g.save(); g.fillStyle = COL.metal; g.fillRect(x - 34, y + h - 6, 68, 6); g.fillRect(x - 2.5, y, 5, h - 6); if (armLen) { g.fillRect(armLen > 0 ? x : x + armLen, armY - 2.5, Math.abs(armLen), 5); g.fillStyle = COL.dark; g.fillRect(x - 6, armY - 7, 12, 14); } g.restore(); };
A.bunsen = function (g, x, y, o) { o = o || {}; g.save(); g.fillStyle = COL.metal; g.fillRect(x - 5, y - 46, 10, 46); g.fillRect(x - 18, y - 5, 36, 5); if (o.on) { var f = o.size || 1; g.fillStyle = 'rgba(89,168,255,.75)'; g.beginPath(); g.moveTo(x - 8 * f, y - 46); g.quadraticCurveTo(x, y - 46 - 44 * f, x + 8 * f, y - 46); g.closePath(); g.fill(); g.fillStyle = 'rgba(190,230,255,.9)'; g.beginPath(); g.moveTo(x - 4 * f, y - 46); g.quadraticCurveTo(x, y - 46 - 20 * f, x + 4 * f, y - 46); g.closePath(); g.fill(); } g.restore(); };
A.block = function (g, x, y, w, h, color, label) { A.rect(g, x, y, w, h, color || COL.metal, 'rgba(255,255,255,.25)', 3); if (label) A.label(g, label, x + w / 2, y + h / 2, { align: 'center', color: '#0b0e12', bold: true, size: 11 }); };
/* a digital meter box, e.g. an ammeter or a balance */
A.meter = function (g, x, y, o) { o = o || {}; var w = o.w || 96, h = 46; A.rect(g, x, y, w, h, '#0d1117', COL.rim, 8); A.label(g, o.label || '', x + w / 2, y + 11, { align: 'center', size: 10 }); g.save(); g.font = '600 17px "JetBrains Mono", monospace'; g.fillStyle = o.color || COL.teal; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(o.value == null ? '' : o.value) + (o.unit ? ' ' + o.unit : ''), x + w / 2, y + 30); g.restore(); };
/* circuit symbols. x,y is the centre of the symbol; wires are drawn with A.line */
A.cell = function (g, x, y, n) { n = n || 1; g.save(); g.strokeStyle = COL.ink; for (var i = 0; i < n; i++) { var cx = x + (i - (n - 1) / 2) * 14; g.lineWidth = 1.6; g.beginPath(); g.moveTo(cx - 3, y - 12); g.lineTo(cx - 3, y + 12); g.stroke(); g.lineWidth = 3.4; g.beginPath(); g.moveTo(cx + 3, y - 6); g.lineTo(cx + 3, y + 6); g.stroke(); } g.restore(); return n * 7 + 3; };
A.resistor = function (g, x, y, w, vertical) { w = w || 46; if (vertical) A.rect(g, x - 8, y - w / 2, 16, w, '#07090c', COL.ink); else A.rect(g, x - w / 2, y - 8, w, 16, '#07090c', COL.ink); };
A.rheostat = function (g, x, y, w) { A.resistor(g, x, y, w); A.arrow(g, x - 16, y + 18, x + 14, y - 16, COL.ink); };
A.lamp = function (g, x, y, lit) { A.circle(g, x, y, 12, lit ? 'rgba(240,180,41,.35)' : '#07090c', COL.ink); A.line(g, [[x - 8.5, y - 8.5], [x + 8.5, y + 8.5]], COL.ink); A.line(g, [[x - 8.5, y + 8.5], [x + 8.5, y - 8.5]], COL.ink); };
A.gauge = function (g, x, y, letter) { A.circle(g, x, y, 13, '#07090c', COL.ink); A.label(g, letter, x, y + 1, { align: 'center', color: COL.ink, bold: true, size: 13 }); };
A.swtch = function (g, x, y, closed) { A.circle(g, x - 12, y, 2.5, COL.ink); A.circle(g, x + 12, y, 2.5, COL.ink); A.line(g, [[x - 12, y], closed ? [x + 12, y] : [x + 9, y - 11]], COL.ink, 1.6); };
/* mechanics */
A.spring = function (g, x, y1, y2, coils, w) { coils = coils || 10; w = w || 12; g.save(); g.strokeStyle = COL.metal; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y1); var n = coils * 2, seg = (y2 - y1 - 12) / n; g.lineTo(x, y1 + 6); for (var i = 0; i < n; i++) g.lineTo(x + (i % 2 ? -w : w), y1 + 6 + seg * (i + .5)); g.lineTo(x, y2 - 6); g.lineTo(x, y2); g.stroke(); g.restore(); };
A.mass = function (g, x, y, w, h, label) { A.rect(g, x - w / 2, y, w, h, COL.metal, 'rgba(255,255,255,.3)', 3); if (label) A.label(g, label, x, y + h / 2, { align: 'center', color: '#0b0e12', bold: true, size: 11 }); };
/* a ruler: o = { vertical, max, major, minor, unit, flip (numbers on the other side) }; len is its length in pixels */
A.ruler = function (g, x, y, len, o) { o = o || {}; var max = o.max || 100, minor = o.minor || max / 50, major = o.major || max / 10, th = 20; g.save(); g.fillStyle = 'rgba(240,200,120,.16)'; g.strokeStyle = COL.wood; g.lineWidth = 1; if (o.vertical) { g.fillRect(x, y, th, len); g.strokeRect(x, y, th, len); } else { g.fillRect(x, y, len, th); g.strokeRect(x, y, len, th); } g.strokeStyle = COL.ink; g.fillStyle = COL.ink; g.font = '9px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; var n = Math.round(max / minor), pm = Math.round(major / minor); for (var i = 0; i <= n; i++) { var p = len * i / n, big = i % pm === 0, tl = big ? 8 : i % Math.max(1, Math.round(pm / 2)) === 0 ? 6 : 3; g.beginPath(); if (o.vertical) { g.moveTo(x, y + p); g.lineTo(x + tl, y + p); } else { g.moveTo(x + p, y); g.lineTo(x + p, y + tl); } g.stroke(); if (big) { var txt = String(parseFloat((i * minor).toFixed(6))); if (o.vertical) g.fillText(txt, x + 14, y + p); else g.fillText(txt, x + p, y + 14); } } g.restore(); };
A.bubbles = function (g, x, y, w, h, n, t) { g.save(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1; for (var i = 0; i < n; i++) { var ph = (i * 0.618 + (t || 0) * (0.25 + (i % 5) * 0.06)) % 1, bx = x + ((i * 37) % 100) / 100 * w, by = y + h - ph * h; g.beginPath(); g.arc(bx, by, 1.5 + (i % 3), 0, 6.2832); g.stroke(); } g.restore(); };
A.drop = function (g, x, y, color) { g.save(); g.fillStyle = color || COL.water; g.beginPath(); g.moveTo(x, y - 6); g.quadraticCurveTo(x + 5, y + 2, x, y + 5); g.quadraticCurveTo(x - 5, y + 2, x, y - 6); g.fill(); g.restore(); };

/* ---------- the bench ---------- */
L.Bench = function (def, host, ctx) {
  var b = { level: ctx.level, col: COL, art: A, fmt: fmt, sig: sig, linfit: linfit }, key = def.id + ':' + ctx.level;
  var cols = [], rows = [], graphs = [], concl = null, conclEl = null, conclHide = false, conclShown = false, conclBtn = null, lastFit = null, drawFn = null, raf = 0, anim = false, tweens = [], timers = [], sw = null, dead = false, resetFns = [], manual = false, pending = null, tableEl = null, tableBox = null, tableOpts = {};
  host.innerHTML = '<div class="lbBench sci"><div class="lbCol"></div><div class="lbCol"></div></div>';
  var left = host.firstChild.children[0], right = host.firstChild.children[1];
  var stageBox = null, canvas = null, SW = 640, SH = 400, ctlEl = null, actEl = null, readEl = null, noteEl = null;
  function box(parent, title, cls) { var d = document.createElement('div'); d.className = 'lbBox' + (cls ? ' ' + cls : ''); if (title) d.innerHTML = '<h3><span>' + esc(title) + '</span></h3>'; parent.appendChild(d); return d; }
  function ensureStage() {
    if (stageBox) return;
    stageBox = box(left, ''); left.insertBefore(stageBox, left.firstChild);
    stageBox.innerHTML = '<canvas class="lbStage" aria-label="' + esc(def.title) + ' apparatus"></canvas><div class="lbReads" hidden></div><div class="lbControls" hidden></div><div class="lbActions" hidden></div><div class="lbNote" hidden></div>';
    canvas = stageBox.children[0]; readEl = stageBox.children[1]; ctlEl = stageBox.children[2]; actEl = stageBox.children[3]; noteEl = stageBox.children[4];
    canvas.width = SW * 2; canvas.height = SH * 2;
  }
  function saved() { try { return (JSON.parse(localStorage.getItem('ev_lab_v1') || '{}').rows || {})[key] || []; } catch (e) { return []; } }
  function persist() { try { var s = JSON.parse(localStorage.getItem('ev_lab_v1') || '{}'); s.rows = s.rows || {}; s.rows[key] = rows.slice(0, 200); localStorage.setItem('ev_lab_v1', JSON.stringify(s)); } catch (e) {} }

  /* size of the drawing stage in its own units (default 640 x 400). Call before draw(). */
  b.stageSize = function (w, h) { SW = w || 640; SH = h || 400; if (canvas) { canvas.width = SW * 2; canvas.height = SH * 2; } return b; };
  b.W = function () { return SW; }; b.H = function () { return SH; };
  /* draw(fn): fn(g, t) paints the apparatus; t is seconds since the lab opened. Called on redraw() and on every frame while animating. */
  b.draw = function (fn) { drawFn = fn; ensureStage(); b.redraw(); return b; };
  function paint(now) { if (!drawFn || !canvas || dead) return; var g = canvas.getContext('2d'); g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, SW, SH); g.lineJoin = 'round'; g.lineCap = 'round'; try { drawFn(g, (now || performance.now()) / 1000); } catch (e) { if (window.console) console.error(e); } }
  var last = 0;
  function loop(now) {
    raf = 0; if (dead) return;
    var dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now;
    timers.forEach(function (T) { if (T.on) { T.t += dt * T.speed; if (T.max && T.t >= T.max) { T.t = T.max; T.on = false; T.paint(); if (T.end) T.end(); } T.paint(); if (T.tick) T.tick(T.t, dt * T.speed); } });
    tweens = tweens.filter(function (w) { var k = Math.min(1, (now - w.t0) / w.ms); try { w.step(k); } catch (e) {} if (k >= 1) { if (w.done) w.done(); return false; } return true; });
    if (sw && sw.on) sw.paint(now);
    paint(now);
    if (busy()) raf = requestAnimationFrame(loop); else last = 0;
  }
  function busy() { return anim || tweens.length || (sw && sw.on) || timers.some(function (T) { return T.on; }); }
  function kick() { if (!raf && !dead) raf = requestAnimationFrame(loop); }
  b.redraw = function () { if (busy()) kick(); else paint(); };
  /* animate(true) repaints every frame (for moving apparatus); animate(false) stops */
  b.animate = function (on) { anim = !!on; if (anim) kick(); };
  /* tween(ms, step(k from 0 to 1), done) for a short one-off animation */
  b.tween = function (ms, step, done) { tweens.push({ t0: performance.now(), ms: ms, step: step, done: done }); kick(); };
  b.noise = function (sd) { return gauss() * (sd || 1); };
  b.rand = function (lo, hi) { return lo + Math.random() * (hi - lo); };

  /* control({ id, label, type:'range'|'select'|'toggle', min, max, step, value, unit, dp, options:[[value,label]], onChange })
     returns a function that gives the current value; it also has .set(v) and .disable(bool) */
  b.control = function (o) {
    ensureStage(); ctlEl.hidden = false;
    var w = document.createElement('label'), get, el, out;
    if (o.type === 'toggle') { w.className = 'lbCheck'; w.innerHTML = '<input type="checkbox"' + (o.value ? ' checked' : '') + '> ' + esc(o.label); el = w.firstChild; get = function () { return el.checked; }; get.set = function (v) { el.checked = !!v; }; }
    else if (o.type === 'select') { w.className = 'lbCtl'; w.innerHTML = '<span>' + esc(o.label) + '</span><select>' + o.options.map(function (p) { p = Array.isArray(p) ? p : [p, p]; return '<option value="' + esc(p[0]) + '"' + (String(p[0]) === String(o.value) ? ' selected' : '') + '>' + esc(p[1]) + '</option>'; }).join('') + '</select>'; el = w.lastChild; get = function () { var v = el.value; return v !== '' && !isNaN(v) ? parseFloat(v) : v; }; get.set = function (v) { el.value = v; }; }
    else { var dp = o.dp != null ? o.dp : (String(o.step || 1).split('.')[1] || '').length; w.className = 'lbCtl'; w.innerHTML = '<span>' + esc(o.label) + ': <output></output></span><input type="range" min="' + o.min + '" max="' + o.max + '" step="' + (o.step || 1) + '" value="' + o.value + '">'; el = w.lastChild; out = w.querySelector('output'); var show = function () { out.textContent = parseFloat(el.value).toFixed(dp) + (o.unit ? ' ' + o.unit : ''); }; show(); get = function () { return parseFloat(el.value); }; get.set = function (v) { el.value = v; show(); }; el.addEventListener('input', show); }
    if (o.id) el.id = 'lb-' + o.id;
    el.addEventListener(o.type === 'range' || !o.type ? 'input' : 'change', function () { if (o.onChange) o.onChange(get()); b.redraw(); });
    get.disable = function (d) { el.disabled = !!d; }; get.el = el;
    ctlEl.appendChild(w); return get;
  };
  /* action(label, fn, { gold:true }) adds a button under the stage; returns the button element */
  b.action = function (label, fn, o) { ensureStage(); actEl.hidden = false; var bt = document.createElement('button'); bt.type = 'button'; bt.className = 'btn sm' + (o && o.gold ? ' gold' : ''); bt.textContent = label; if (o && o.id) bt.id = 'lb-' + o.id; bt.addEventListener('click', function () { fn(bt); b.redraw(); }); actEl.appendChild(bt); return bt; };
  /* readout(label) adds a digital display; returns { set(text) } */
  b.readout = function (label) { ensureStage(); readEl.hidden = false; var d = document.createElement('div'); d.className = 'lbRead'; d.innerHTML = '<small>' + esc(label) + '</small><b>–</b>'; readEl.appendChild(d); return { set: function (v) { d.lastChild.textContent = v; } }; };
  /* note(html, kind) shows one message under the stage; kind is 'ok', 'bad', 'gold' or nothing. note('') hides it. The html is trusted: only pass text written in the experiment file. */
  b.note = function (html, kind) { ensureStage(); noteEl.hidden = !html; noteEl.className = 'lbNote' + (kind ? ' ' + kind : ''); noteEl.innerHTML = html || ''; };
  /* timer({ label, speed, max, onTick(t, dt), onEnd }) is a lab clock that can run faster than real time.
     returns { start(), pause(), reset(), t(), running() } */
  b.timer = function (o) {
    o = o || {}; var rd = b.readout((o.label || 'Time') + (o.speed && o.speed !== 1 ? ' (×' + o.speed + ' speed)' : ''));
    var T = { t: 0, on: false, speed: o.speed || 1, max: o.max || 0, tick: o.onTick, end: o.onEnd, paint: function () { rd.set(T.t.toFixed(T.t < 100 && T.speed <= 2 ? 1 : 0) + ' s'); } };
    T.paint(); timers.push(T);
    return { start: function () { if (T.max && T.t >= T.max) return; T.on = true; kick(); }, pause: function () { T.on = false; }, reset: function () { T.on = false; T.t = 0; T.paint(); b.redraw(); }, t: function () { return T.t; }, running: function () { return T.on; } };
  };
  /* stopwatch({ onStop(seconds) }) adds a real-time stopwatch the student starts and stops; returns { t(), running(), reset() } */
  b.stopwatch = function (o) {
    o = o || {}; var bx = box(left, 'Stopwatch');
    bx.innerHTML = '<h3><span>Stopwatch</span><span class="lbWatch">0.00 s</span></h3><div class="lbActions"><button type="button" class="btn sm gold" id="lb-sw">Start timing</button><button type="button" class="btn sm" id="lb-swreset">Reset</button></div>' + (o.hint ? '<p class="small muted" style="margin:0">' + esc(o.hint) + '</p>' : '');
    var disp = bx.querySelector('.lbWatch'), go = bx.querySelector('#lb-sw');
    sw = { on: false, t: 0, t0: 0, paint: function (now) { sw.t = (now - sw.t0) / 1000; disp.textContent = sw.t.toFixed(2) + ' s'; } };
    go.addEventListener('click', function () { if (!sw.on) { sw.on = true; sw.t0 = performance.now(); go.textContent = 'Stop timing'; kick(); } else { sw.on = false; sw.t = (performance.now() - sw.t0) / 1000; disp.textContent = sw.t.toFixed(2) + ' s'; go.textContent = 'Start timing'; if (o.onStop) o.onStop(sw.t); } });
    bx.querySelector('#lb-swreset').addEventListener('click', function () { api.reset(); });
    var api = { t: function () { return sw.t; }, running: function () { return sw.on; }, reset: function () { sw.on = false; sw.t = 0; disp.textContent = '0.00 s'; go.textContent = 'Start timing'; } };
    return api;
  };

  /* table({ columns:[{ id, head, dp, text, edit, calc(row), read:{ tol, hint } }], title, max })
     - a plain column shows a number the experiment records;  text:true shows words
     - calc(row) works the value out from the other columns
     - edit:true lets the student type the cell (for example an inference)
     - read:{tol,hint} marks a reading the student can choose to take from the scale themselves */
  b.table = function (o) {
    cols = o.columns; tableOpts = o; tableBox = box(right, o.title || 'Results table');
    var canRead = cols.some(function (c) { return c.read; });
    tableBox.innerHTML = '<h3><span>' + esc(o.title || 'Results table') + '</span>' + (canRead ? '<label class="lbCheck"><input type="checkbox" id="lb-manual"> I will read the scales myself</label>' : '') + '</h3><div class="lbPend" hidden></div><div class="lbScroll"><table class="lbTable"></table></div><div class="lbActions"><button type="button" class="btn sm" id="lb-copy">Copy the table</button><button type="button" class="btn sm" id="lb-clear">Clear all readings</button></div>';
    tableEl = tableBox.querySelector('table');
    if (canRead) tableBox.querySelector('#lb-manual').addEventListener('change', function () { manual = this.checked; });
    tableBox.querySelector('#lb-clear').addEventListener('click', function () { rows = []; changed(); });
    tableBox.querySelector('#lb-copy').addEventListener('click', function () { var t = cols.map(function (c) { return c.head; }).join('\t') + '\n' + b.rows().map(function (r) { return cols.map(function (c) { return cell(c, r); }).join('\t'); }).join('\n'); try { navigator.clipboard.writeText(t).then(function () { EV.toast('Table copied'); }, function () { EV.toast('Copy is not available in this browser'); }); } catch (e) { EV.toast('Copy is not available in this browser'); } });
    tableEl.addEventListener('click', function (e) { var x = e.target.closest('[data-del]'); if (x) { rows.splice(parseInt(x.dataset.del, 10), 1); changed(); } });
    tableEl.addEventListener('change', function (e) { var i = e.target.closest('[data-edit]'); if (i) { var p = i.dataset.edit.split('|'); rows[parseInt(p[0], 10)][p[1]] = i.value; persist(); refresh(); } });
    rows = saved(); renderTable(); return b;
  };
  function cell(c, r) { var v = r[c.id]; return c.text || c.edit ? (v == null ? '' : String(v)) : fmt(typeof v === 'string' && v !== '' && !isNaN(v) ? parseFloat(v) : v, c.dp); }
  function computed(r) { var o = {}; for (var k in r) o[k] = r[k]; cols.forEach(function (c) { if (c.calc) { try { o[c.id] = c.calc(o); } catch (e) { o[c.id] = NaN; } } }); return o; }
  /* rows() gives every row with its calculated columns filled in */
  b.rows = function () { return rows.map(computed); };
  function renderTable() {
    if (!tableEl) return;
    var h = '<tr>' + cols.map(function (c) { return '<th>' + esc(c.head) + '</th>'; }).join('') + '<th></th></tr>';
    rows.forEach(function (raw, i) {
      var r = computed(raw);
      h += '<tr>' + cols.map(function (c) { return c.edit ? '<td class="t"><input data-edit="' + i + '|' + esc(c.id) + '" value="' + esc(raw[c.id] == null ? '' : raw[c.id]) + '" placeholder="' + esc(c.placeholder || 'type here') + '"></td>' : '<td' + (c.text ? ' class="t"' : '') + '>' + esc(cell(c, r)) + (raw._flag && raw._flag[c.id] ? ' <span class="flag" title="Your reading was outside the tolerance">⚠</span>' : '') + '</td>'; }).join('') + '<td><button type="button" class="x" data-del="' + i + '" aria-label="Delete this row" title="Delete this row">✕</button></td></tr>';
    });
    if (!rows.length) h += '<tr><td colspan="' + (cols.length + 1) + '" class="muted" style="white-space:normal">' + esc(tableOpts.empty || 'No readings yet. Set up the apparatus on the left and take your first reading.') + '</td></tr>';
    tableEl.innerHTML = h;
  }
  function refresh() {
    var rs = b.rows(), fits = [];
    graphs.forEach(function (G) {
      var names = [], by = {};
      rs.forEach(function (r) { if (G.o.filter && !G.o.filter(r)) return; var x = typeof G.o.x === 'function' ? G.o.x(r) : parseFloat(r[G.o.x]), y = typeof G.o.y === 'function' ? G.o.y(r) : parseFloat(r[G.o.y]); if (!isFinite(x) || !isFinite(y)) return; var s = G.o.series ? String(r[G.o.series]) : ''; if (!by[s]) { by[s] = []; names.push(s); } by[s].push({ x: x, y: y }); });
      if (!names.length) names = [''], by[''] = [];
      var f = L.plot(G.canvas, names.map(function (n) { return { name: (G.o.seriesLabel || '') + n, pts: by[n] }; }), G.o);
      G.fits = f; fits.push(f.length === 1 ? f[0] : f);
    });
    lastFit = fits.length === 1 ? fits[0] : fits;
    if (concl && conclEl) { var html = '', veil = false; try { html = concl(rs, lastFit) || ''; } catch (e) { html = ''; } veil = conclHide && !conclShown && !!html && !!lastFit && lastFit.length == null; conclEl.innerHTML = html; conclEl.hidden = !html || veil; if (conclBtn) conclBtn.hidden = !veil; }
  }
  function changed() { persist(); renderTable(); refresh(); if (b.onChange) try { b.onChange(b.rows()); } catch (e) {} }
  /* record(row) adds one row. In "I will read the scales myself" mode the student types the columns marked read:{} and the lab checks them. */
  b.record = function (row) {
    var rd = cols.filter(function (c) { return c.read && row[c.id] != null; });
    if (tableOpts.max && rows.length >= tableOpts.max) { EV.toast('The table is full. Delete a row to add another.'); return false; }
    if (!manual || !rd.length) { rows.push(row); changed(); return true; }
    pending = { row: row, cols: rd, tries: 0 }; drawPending(''); return true;
  };
  function drawPending(msg) {
    var p = tableBox.querySelector('.lbPend'); p.hidden = !pending; if (!pending) { p.innerHTML = ''; return; }
    p.innerHTML = '<b>Read the scale and type your reading</b><div class="f">' + pending.cols.map(function (c) { return '<label>' + esc(c.head) + '<input type="number" step="any" data-r="' + esc(c.id) + '"></label>'; }).join('') + '<button type="button" class="btn sm gold" id="lb-pend">Record</button><button type="button" class="btn sm" id="lb-pendx">Cancel</button></div>' + (msg ? '<div class="lbNote bad">' + msg + '</div>' : '');
    p.querySelector('#lb-pendx').addEventListener('click', function () { pending = null; drawPending(''); });
    p.querySelector('#lb-pend').addEventListener('click', function () {
      var bad = [], row = Object.assign({}, pending.row), flag = {};
      pending.cols.forEach(function (c) { var v = parseFloat(p.querySelector('[data-r="' + c.id + '"]').value), tr = pending.row[c.id]; if (!isFinite(v) || Math.abs(v - tr) > (c.read.tol || 0) + 1e-9) bad.push(c); else row[c.id] = v; });
      if (bad.length && pending.tries < 1) { pending.tries++; drawPending(bad.map(function (c) { return esc(c.head) + ': not quite. ' + esc(c.read.hint || 'Look at the scale again and read to the nearest division.'); }).join('<br>')); return; }
      bad.forEach(function (c) { flag[c.id] = 1; });
      if (bad.length) { row._flag = flag; EV.toast('Recorded with the true reading: ' + bad.map(function (c) { return c.head + ' = ' + fmt(pending.row[c.id], c.dp); }).join(', ')); }
      pending = null; drawPending(''); rows.push(row); changed();
    });
    var f = p.querySelector('input'); if (f) f.focus();
  }
  b.clear = function () { rows = []; changed(); };
  /* graph({ title, x, y, xLabel, yLabel, fit:'linear'|'origin'|'smooth'|'none', series, seriesLabel, zeroX, zeroY, filter(row) })
     x and y are column ids or functions of a row. More than one graph is allowed. */
  b.graph = function (o) { var bx = box(right, o.title || 'Graph'); bx.innerHTML = '<h3><span>' + esc(o.title || 'Graph') + '</span></h3><canvas class="lbGraph" aria-label="' + esc(o.title || 'Graph') + '"></canvas>'; graphs.push({ o: o, canvas: bx.querySelector('canvas') }); refresh(); return b; };
  /* conclusion(fn): fn(rows, fit) returns the html shown under the last graph. fit is { m, c, n } or null (an array when there are several graphs or series). */
  /* conclusion(fn, { hide: true }) keeps the worked result behind a "Show the worked result" button, so the student tries first (use with b.work) */
  b.conclusion = function (fn, opt) { concl = fn; var bx = graphs.length ? graphs[graphs.length - 1].canvas.parentNode : (tableBox || box(right, 'Result')); conclEl = document.createElement('p'); conclEl.className = 'lbResult'; bx.appendChild(conclEl);
    if (opt && opt.hide) { conclHide = true; conclBtn = document.createElement('button'); conclBtn.type = 'button'; conclBtn.className = 'btn sm'; conclBtn.id = 'lb-showres'; conclBtn.textContent = 'Show the worked result'; conclBtn.hidden = true; conclBtn.style.justifySelf = 'start'; bx.appendChild(conclBtn); conclBtn.addEventListener('click', function () { conclShown = true; refresh(); }); }
    refresh(); return b; };
  /* work({ title, intro, items:[{ id, q, unit, tol, abs, dp, answer(rows, fit), how }] }): "work it out yourself" boxes.
     The student types a value; it is checked against answer(rows, fit) within tol (a fraction, default 0.05) or abs. After two wrong tries the value and the method (how) are shown. */
  b.work = function (o) {
    var bx = box(right, o.title || 'Work it out yourself'); if (o.intro) bx.innerHTML += '<p class="small muted" style="margin:0">' + esc(o.intro) + '</p>';
    o.items.forEach(function (it, i) {
      var d = document.createElement('div'); d.className = 'lbWork'; var tries = 0;
      d.innerHTML = '<label for="lb-w-' + esc(it.id || i) + '">' + esc(it.q) + '</label><div class="f"><input type="number" step="any" id="lb-w-' + esc(it.id || i) + '"><span class="u">' + esc(it.unit || '') + '</span><button type="button" class="btn sm gold">Check</button></div><div class="lbNote" hidden></div>';
      var inp = d.querySelector('input'), out = d.querySelector('.lbNote');
      function say(m, k) { out.hidden = false; out.className = 'lbNote' + (k ? ' ' + k : ''); out.textContent = m; }
      d.querySelector('button').addEventListener('click', function () {
        var want = null, v = parseFloat(inp.value); try { want = it.answer(b.rows(), lastFit && lastFit.length == null ? lastFit : null); } catch (e) { want = null; }
        if (want == null || !isFinite(want)) { say(it.need || 'Take your readings first, then come back to this.'); return; }
        if (!isFinite(v)) { say('Type your value first.'); return; }
        var ok = Math.abs(v - want) <= Math.max(Math.abs(want) * (it.tol == null ? 0.05 : it.tol), it.abs || 0);
        if (ok) { say('Correct. The value from your readings is ' + fmt(want, it.dp) + (it.unit ? ' ' + it.unit : '') + '.', 'ok'); return; }
        tries++; if (tries < 2) say('Not quite. ' + (it.how || 'Check your working and try once more.'), 'bad'); else say('The value from your readings is ' + fmt(want, it.dp) + (it.unit ? ' ' + it.unit : '') + '. ' + (it.how || ''), 'gold');
      });
      bx.appendChild(d);
    });
    return b;
  };
  /* evaluate({ title, parts:[{ head, pick, options:[{ t, ok, why }] }] }): the student ticks the statements an examiner would accept, then checks them */
  b.evaluate = function (o) {
    var bx = box(right, o.title || 'Evaluate the experiment');
    o.parts.forEach(function (pt, pi) {
      /* a fixed shuffle, so the accepted statements are not always listed first */
      function hsh(t) { var h = 7, i; for (i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) % 9973; return h; }
      pt = { head: pt.head, options: pt.options.slice().sort(function (x, y) { return hsh(x.t) - hsh(y.t); }) };
      var d = document.createElement('div'); d.className = 'lbEval';
      d.innerHTML = '<b>' + esc(pt.head) + '</b>' + pt.options.map(function (x, i) { return '<label class="lbCheck"><input type="checkbox" data-i="' + i + '"><span>' + esc(x.t) + '</span></label><div class="why" hidden></div>'; }).join('') + '<div class="lbActions"><button type="button" class="btn sm gold" id="lb-ev-' + pi + '">Check my choices</button></div><div class="lbNote" hidden></div>';
      d.querySelector('button').addEventListener('click', function () {
        var right = 0, total = 0, whys = d.querySelectorAll('.why');
        [].forEach.call(d.querySelectorAll('input'), function (c, i) { var x = pt.options[i]; if (x.ok) total++; var good = !!x.ok === c.checked; if (x.ok && c.checked) right++; whys[i].hidden = false; whys[i].className = 'why ' + (x.ok ? 'ok' : 'bad'); whys[i].textContent = (x.ok ? 'Accepted. ' : 'Not accepted. ') + (x.why || ''); });
        var wrong = [].filter.call(d.querySelectorAll('input'), function (c, i) { return c.checked && !pt.options[i].ok; }).length, n = d.querySelector('.lbNote');
        n.hidden = false; n.className = 'lbNote ' + (right === total && !wrong ? 'ok' : 'gold'); n.textContent = 'You found ' + right + ' of the ' + total + ' an examiner would accept' + (wrong ? ', and ticked ' + wrong + ' that would not score.' : '.');
      });
      bx.appendChild(d);
    });
    return b;
  };
  /* update(i, patch) changes columns of row i (for example to add a repeat reading) */
  b.update = function (i, patch) { if (!rows[i]) return false; for (var k in patch) rows[i][k] = patch[k]; changed(); return true; };
  /* raw() gives the rows as recorded, without calculated columns */
  b.raw = function () { return rows.slice(); };
  /* questions([{ q, a, marks }]) adds the examiner questions with answers the student can reveal */
  b.questions = function (list) { var bx = box(right, 'Questions examiners ask'); bx.innerHTML += list.map(function (x) { return '<details class="lbQ"><summary>' + esc(x.q) + (x.marks ? ' <span class="pill">' + x.marks + ' mark' + (x.marks === 1 ? '' : 's') + '</span>' : '') + '</summary><p>' + esc(x.a) + '</p></details>'; }).join(''); return b; };
  /* panel(title, side) gives an empty box to fill with your own html; side is 'left' or 'right' (default right) */
  b.panel = function (title, side) { var bx = box(side === 'left' ? left : right, title); var d = document.createElement('div'); d.style.display = 'grid'; d.style.gap = '10px'; bx.appendChild(d); return d; };
  /* onPointer(fn): fn(x, y, kind) gets pointer positions on the stage in stage units; kind is 'down', 'drag', 'move' or 'up'. For dragging apparatus. */
  b.onPointer = function (fn) {
    ensureStage(); var down = false; canvas.style.touchAction = 'none'; canvas.style.cursor = 'pointer';
    function pos(e) { var r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * SW, y: (e.clientY - r.top) / r.height * SH }; }
    canvas.addEventListener('pointerdown', function (e) { down = true; try { canvas.setPointerCapture(e.pointerId); } catch (x) {} var p = pos(e); fn(p.x, p.y, 'down'); b.redraw(); });
    canvas.addEventListener('pointermove', function (e) { var p = pos(e); fn(p.x, p.y, down ? 'drag' : 'move'); if (down) b.redraw(); });
    canvas.addEventListener('pointerup', function (e) { if (!down) return; down = false; var p = pos(e); fn(p.x, p.y, 'up'); b.redraw(); });
    canvas.addEventListener('pointercancel', function () { down = false; });
  };
  b.onReset = function (fn) { resetFns.push(fn); };
  b.reset = function () { rows = []; pending = null; if (tableBox) drawPending(''); timers.forEach(function (T) { T.on = false; T.t = 0; T.paint(); }); if (sw) { sw.on = false; sw.t = 0; } resetFns.forEach(function (f) { try { f(); } catch (e) {} }); changed(); b.redraw(); };
  b.destroy = function () { dead = true; if (raf) cancelAnimationFrame(raf); raf = 0; timers = []; tweens = []; };
  b.toast = function (m) { EV.toast(m); };
  return b;
};
})();
