/* EduVerse lab: Logic gates and truth tables (Computer Science 2210 / 0478 / 9618).
   Part A: a logic statement or a problem in words, the circuit drawn with the standard gate symbols, inputs the student
   switches, and a truth table the student completes and checks.
   Part B: the student types any logic expression; a small recursive-descent parser (no eval) turns it into a circuit and a truth table.
   A Level adds worked Boolean algebra, the half adder, the full adder and the SR flip-flop.
   The bank items are written by EduVerse in the style of Cambridge papers; they are not taken from a real paper. */
(function () {
"use strict";
var EV = window.EV, esc = EV.esc, L = window.EVLab, COL = L.COL;
var liveReset = null;

/* ---------- the six gates ---------- */
var FN = {
  NOT: function (a) { return 1 - a; },
  AND: function (a, b) { return a & b; },
  OR: function (a, b) { return a | b; },
  NAND: function (a, b) { return 1 - (a & b); },
  NOR: function (a, b) { return 1 - (a | b); },
  XOR: function (a, b) { return a ^ b; }
};
var MAXGATES = 14, WIRES = 'PQRSTUVWYZKLMN';

/* ---------- parser: text -> tree. NOT binds tightest, then AND / NAND, then XOR, then OR / NOR ---------- */
function parse(src, allowed) {
  function fail(msg) { throw { msg: msg }; }
  var s = String(src == null ? '' : src), eq = /^\s*[A-Za-z]\w*\s*=/.exec(s);
  if (eq) s = s.slice(eq[0].length);
  if (!s.trim()) fail('Type an expression first, for example (A AND B) OR NOT C.');
  var toks = [], re = /\s*(?:([A-Za-z]+)|([().+])|(\S))/g, m, count = 0;
  while ((m = re.exec(s))) {
    if (m[1]) {
      var w = m[1].toUpperCase();
      if (FN[w]) toks.push({ t: 'op', v: w });
      else if (w.length === 1 && allowed.indexOf(w) >= 0) toks.push({ t: 'in', v: w });
      else if (w.length === 1 && 'ABCD'.indexOf(w) >= 0) fail('Use only the inputs ' + allowed.split('').join(', ') + ' here. A circuit at this level has at most ' + allowed.length + ' inputs.');
      else if (/^[A-D]+$/.test(w)) fail('Write a gate between the inputs: "' + w.split('').join(' AND ') + '", not "' + w + '".');
      else fail('"' + m[1] + '" is not a gate or an input. Use NOT, AND, OR, NAND, NOR, XOR, brackets and the inputs ' + allowed.charAt(0) + ' to ' + allowed.charAt(allowed.length - 1) + '.');
    } else if (m[2]) toks.push(m[2] === '.' ? { t: 'op', v: 'AND' } : m[2] === '+' ? { t: 'op', v: 'OR' } : { t: m[2], v: m[2] });
    else fail('The character "' + m[3] + '" is not allowed. Use NOT, AND, OR, NAND, NOR, XOR, brackets and the inputs ' + allowed.charAt(0) + ' to ' + allowed.charAt(allowed.length - 1) + '.');
  }
  var i = 0;
  function peek() { return toks[i]; }
  function node(op, a, b) { if (++count > MAXGATES) fail('That expression needs more than ' + MAXGATES + ' gates, which is too many to draw clearly. Try a shorter one.'); return { op: op, a: a, b: b || null }; }
  function level(next, ops) {
    return function () {
      var a = next();
      while (peek() && peek().t === 'op' && ops.indexOf(peek().v) >= 0) { var op = toks[i++].v; if (!peek()) fail('Something is missing after ' + op + '. It needs an input or a bracket on its right.'); a = node(op, a, next()); }
      return a;
    };
  }
  function unary() {
    var t = peek();
    if (!t) fail('The expression ends too soon.');
    if (t.t === 'op' && t.v === 'NOT') { i++; if (!peek()) fail('Something is missing after NOT.'); return node('NOT', unary()); }
    if (t.t === 'in') { i++; return { op: 'IN', name: t.v }; }
    if (t.t === '(') {
      i++; if (peek() && peek().t === ')') fail('The brackets ( ) are empty. Put an expression inside them.');
      var e = orx(); if (!peek() || peek().t !== ')') fail('A bracket is opened but not closed. Add a ) to match each (.');
      i++; return e;
    }
    if (t.t === ')') fail(i ? 'Something is missing before the ).' : 'There is a ) without a ( before it.');
    if (i && toks[i - 1].t === 'op') fail('Two gates are next to each other: ' + toks[i - 1].v + ' ' + t.v + '. Put an input or a bracket between them.');
    fail(t.v + ' has nothing in front of it. Write it between two inputs or brackets, for example A ' + t.v + ' B.');
  }
  var andx = level(unary, ['AND', 'NAND']), xorx = level(andx, ['XOR']), orx = level(xorx, ['OR', 'NOR']);
  var ast = orx();
  if (i < toks.length) {
    var t = toks[i];
    if (t.t === ')') fail('There is a ) without a ( before it.');
    fail('A gate is missing before "' + t.v + '". Put AND, OR, NAND, NOR or XOR between two inputs or brackets.');
  }
  return ast;
}

/* ---------- gate geometry. x,y is the middle of the left edge; the output leaves at x + outW ---------- */
function outW(op) { return op === 'NOT' ? 28 : op === 'XOR' ? 50 : op === 'AND' || op === 'OR' ? 44 : 52; }
function back(op, d) { if (op !== 'OR' && op !== 'NOR' && op !== 'XOR') return 0; var t = (d + 18) / 36; return 24 * t * (1 - t); }
function gateShape(g, op, x, y) {
  var o = op === 'XOR' ? 6 : 0, w;
  g.beginPath();
  if (op === 'NOT') { g.moveTo(x, y - 11); g.lineTo(x + 20, y); g.lineTo(x, y + 11); g.closePath(); w = 20; }
  else if (op === 'AND' || op === 'NAND') { g.moveTo(x, y - 18); g.lineTo(x + 26, y - 18); g.arc(x + 26, y, 18, -Math.PI / 2, Math.PI / 2); g.lineTo(x, y + 18); g.closePath(); w = 44; }
  else { g.moveTo(x + o, y - 18); g.bezierCurveTo(x + o + 16, y - 18, x + o + 34, y - 12, x + o + 44, y); g.bezierCurveTo(x + o + 34, y + 12, x + o + 16, y + 18, x + o, y + 18); g.quadraticCurveTo(x + o + 12, y, x + o, y - 18); g.closePath(); w = 44 + o; }
  g.fillStyle = '#131a23'; g.fill(); g.strokeStyle = COL.ink; g.lineWidth = 1.6; g.stroke();
  if (op === 'XOR') { g.beginPath(); g.moveTo(x, y - 18); g.quadraticCurveTo(x + 12, y, x, y + 18); g.stroke(); }
  if (op === 'NOT' || op === 'NAND' || op === 'NOR') { g.beginPath(); g.arc(x + w + 4, y, 4, 0, 6.2832); g.fillStyle = '#131a23'; g.fill(); g.stroke(); }
}

/* ---------- a circuit ("net"): inputs, gates in the order they are worked out, outputs. finish() routes the wires ---------- */
function finish(net) {
  var byId = {}, inBy = {};
  net.dots = net.dots || [];
  net.inputs.forEach(function (I) { inBy[I.name] = I; if (I.rail) I.y2 = 36; });
  net.gates.forEach(function (g) { byId[g.id] = g; });
  function start(src, y0) {
    var I = inBy[src];
    if (I) { if (!I.rail) return [I.x + 9, I.y]; I.y2 = Math.max(I.y2, y0); net.dots.push({ x: I.x, y: y0, src: src, rail: I }); return [I.x, y0]; }
    return [byId[src].x + outW(byId[src].op), byId[src].y];
  }
  function route(c, end, bx) {
    var s = start(c.src, c.y0 != null ? c.y0 : end[1]);
    c.path = [s].concat(c.pts || (Math.abs(s[1] - end[1]) < 0.5 ? [] : [[bx, s[1]], [bx, end[1]]]), [end]);
  }
  net.gates.forEach(function (g) {
    g.ins.forEach(function (c, k) { var py = c.py != null ? c.py : g.op === 'NOT' ? g.y : g.y + (k ? 11 : -11); route(c, [g.x + back(g.op, py - g.y), py], c.bx || g.x - 14); });
  });
  net.outputs.forEach(function (o) { route(o, [o.x, o.y], o.x - 16); });
  net.dots = net.dots.filter(function (d) { return !d.rail || d.y < d.rail.y2 - 0.5; });
  return net;
}
/* lay a parsed expression out by depth: inputs on the left, each gate one column to the right of its deepest input */
function treeNet(ast, outName) {
  var uses = {}, gates = [], k = 0, leafY = {};
  (function walk(n) { if (n.op === 'IN') uses[n.name] = (uses[n.name] || 0) + 1; else { walk(n.a); if (n.b) walk(n.b); } })(ast);
  (function measure(n) {
    if (n.op === 'IN') { n.h = 26; n.d = 0; }
    else if (n.op === 'NOT') { measure(n.a); n.h = Math.max(n.a.h, 30); n.d = n.a.d + 1; }
    else { measure(n.a); measure(n.b); n.h = Math.max(n.a.h + n.b.h, 52); n.d = Math.max(n.a.d, n.b.d) + 1; }
  })(ast);
  var names = Object.keys(uses).sort(), rails = names.filter(function (n) { return uses[n] > 1; }), singles = names.filter(function (n) { return uses[n] === 1; });
  var top = rails.length ? 50 : 16, railX0 = singles.length ? 68 : 24, gx0 = (rails.length ? railX0 + 30 * (rails.length - 1) : 38) + 44, colW = 104;
  (function place(n, y, h) {
    if (n.op === 'IN') n.y = y + h / 2;
    else if (n.op === 'NOT') { place(n.a, y, h); n.y = n.a.y; }
    else { var extra = (h - n.a.h - n.b.h) / 2; place(n.a, y, n.a.h + extra); place(n.b, y + n.a.h + extra, n.b.h + extra); n.y = (n.a.y + n.b.y) / 2; }
  })(ast, top, ast.h);
  function label(ref) { return ref.name; }
  function build(n, isRoot) {
    if (n.op === 'IN') { leafY[n.name] = n.y; return { src: n.name, y: n.y, name: n.name }; }
    var a = build(n.a), b = n.b ? build(n.b) : null;
    var g = { id: 'g' + gates.length, op: n.op, x: gx0 + (n.d - 1) * colW, y: n.y, ins: [] };
    g.ins.push({ src: a.src, y0: a.y, py: b ? Math.max(g.y - 15, Math.min(g.y - 6, a.y)) : g.y });
    if (b) g.ins.push({ src: b.src, y0: b.y, py: Math.max(g.y + 6, Math.min(g.y + 15, b.y)) });
    g.expr = b ? label(a) + ' ' + n.op + ' ' + label(b) : 'NOT ' + label(a);
    g.name = isRoot ? '' : WIRES.charAt(k++);
    gates.push(g);
    return { src: g.id, y: n.y, name: g.name || outName };
  }
  var root = build(ast, true), last = gates[gates.length - 1];
  var ox = (last ? last.x + outW(last.op) : 38) + 46;
  var net = {
    W: ox + 46, H: top + ast.h + 14, gates: gates,
    inputs: names.map(function (n) { return uses[n] > 1 ? { name: n, label: n, rail: true, x: railX0 + 30 * rails.indexOf(n) } : { name: n, label: n, rail: false, x: 29, y: leafY[n] }; }),
    outputs: [{ name: outName, label: outName, src: root.src, x: ox, y: ast.y, y0: ast.y, expr: last ? last.expr : root.src }]
  };
  return finish(net);
}
function evalNet(net, inp, prev) {
  var v = {}, k;
  if (prev) for (k in prev) v[k] = prev[k];
  net.inputs.forEach(function (I) { v[I.name] = inp[I.name] ? 1 : 0; });
  for (var pass = 0; pass < (net.seq ? 8 : 1); pass++) {
    var changed = false;
    net.gates.forEach(function (g) { var nv = FN[g.op](v[g.ins[0].src], g.ins[1] ? v[g.ins[1].src] : 0); if (v[g.id] !== nv) { v[g.id] = nv; changed = true; } });
    if (!changed) break;
  }
  return v;
}
/* every row of the truth table: the first input is the most significant bit, as in an exam paper */
function truth(net) {
  var n = net.inputs.length, rows = [];
  for (var r = 0; r < (1 << n); r++) { var inp = {}; net.inputs.forEach(function (I, i) { inp[I.name] = (r >> (n - 1 - i)) & 1; }); rows.push(evalNet(net, inp)); }
  return rows;
}
function columns(net) {
  return {
    mids: net.gates.filter(function (g) { return g.name; }).map(function (g) { return { key: g.id, head: g.name, expr: g.name + ' = ' + g.expr }; }),
    outs: net.outputs.map(function (o) { return { key: o.src, head: o.label, bar: o.bar, expr: o.label + (o.expr ? ' = ' + o.expr : '') }; })
  };
}

/* ---------- drawing ---------- */
function text(g, s, x, y, o) {
  o = o || {}; g.save(); g.font = (o.bold ? '600 ' : '') + (o.size || 12) + 'px ' + (o.mono ? '"JetBrains Mono", monospace' : 'Inter, sans-serif'); g.fillStyle = o.color || COL.dim; g.textAlign = o.align || 'left'; g.textBaseline = 'middle'; g.fillText(s, x, y);
  if (o.bar) { var w = g.measureText(s).width, x0 = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x; g.strokeStyle = o.color || COL.dim; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x0, y - (o.size || 12) * 0.62); g.lineTo(x0 + w, y - (o.size || 12) * 0.62); g.stroke(); }
  g.restore();
}
function drawNet(cv, net, v, show) {
  var g = cv.getContext('2d'); cv.width = net.W * 2; cv.height = net.H * 2; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, net.W, net.H); g.lineJoin = 'round'; g.lineCap = 'round';
  function isIn(src) { return net.inputs.some(function (I) { return I.name === src; }); }
  function col(src) { return !show && !isIn(src) ? '#77808b' : v[src] ? COL.gold : '#4a535e'; }
  function wire(pts, src) { L.art.line(g, pts, col(src), (show || isIn(src)) && v[src] ? 2.4 : 1.7); }
  function box(x, y, val, on) { L.art.rect(g, x - 9, y - 9, 18, 18, on ? COL.gold : '#12171d', on ? COL.gold : 'rgba(255,255,255,.3)', 5); text(g, val, x, y + 0.5, { align: 'center', bold: true, mono: true, color: on ? '#1b1300' : COL.ink }); }
  net.inputs.forEach(function (I) { if (I.rail) wire([[I.x, 36], [I.x, I.y2]], I.name); });
  net.gates.forEach(function (G) { G.ins.forEach(function (c) { wire(c.path, c.src); }); });
  net.outputs.forEach(function (o) { wire(o.path, o.src); });
  net.dots.forEach(function (d) { L.art.circle(g, d.x, d.y, 3.2, col(d.src)); });
  net.gates.forEach(function (G) {
    gateShape(g, G.op, G.x, G.y);
    if (G.name) text(g, G.name + (show ? ' = ' + v[G.id] : ''), G.x + outW(G.op) + 3, G.y - 9, { size: 10, bold: true, color: show && v[G.id] ? COL.gold : COL.dim });
  });
  net.inputs.forEach(function (I) {
    if (I.rail) { text(g, I.label, I.x, 9, { align: 'center', bold: true, color: COL.ink }); box(I.x, 27, String(v[I.name]), v[I.name]); }
    else { text(g, I.label, I.x - 13, I.y, { align: 'right', bold: true, color: COL.ink }); box(I.x, I.y, String(v[I.name]), v[I.name]); }
  });
  net.outputs.forEach(function (o) { box(o.x + 9, o.y, show ? String(v[o.src]) : '?', show && v[o.src]); text(g, o.label, o.x + 23, o.y, { bold: true, color: COL.ink, bar: o.bar }); });
}
function drawLegend(cv) {
  var W = 348, H = 136, g = cv.getContext('2d'), ops = ['NOT', 'AND', 'OR', 'NAND', 'NOR', 'XOR'];
  cv.width = W * 2; cv.height = H * 2; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.lineJoin = 'round'; g.lineCap = 'round';
  ops.forEach(function (op, i) {
    var cx = 58 + (i % 3) * 116, y = 28 + Math.floor(i / 3) * 68, x = cx - outW(op) / 2;
    if (op === 'NOT') L.art.line(g, [[x - 16, y], [x, y]], COL.dim, 1.6);
    else { L.art.line(g, [[x - 16, y - 9], [x + back(op, -9), y - 9]], COL.dim, 1.6); L.art.line(g, [[x - 16, y + 9], [x + back(op, 9), y + 9]], COL.dim, 1.6); }
    L.art.line(g, [[x + outW(op), y], [x + outW(op) + 16, y]], COL.dim, 1.6);
    gateShape(g, op, x, y); text(g, op, cx, y + 30, { align: 'center', bold: true, size: 11, color: COL.ink });
  });
}

/* ---------- a live circuit: canvas, one switch per input, a line that states the outputs ---------- */
function Circuit(host, opt) {
  opt = opt || {};
  host.innerHTML = '<div class="lgScroll"><canvas class="lbStage" role="img" aria-label="Logic circuit"></canvas></div><div class="lbActions" data-sw></div><p class="lgOut lbMono" data-out aria-live="polite"></p>';
  var cv = host.querySelector('canvas'), sw = host.querySelector('[data-sw]'), out = host.querySelector('[data-out]');
  var net = null, inp = {}, v = {}, show = true, api = {};
  function compute() { v = evalNet(net, inp, net.seq ? v : null); }
  function paint() {
    drawNet(cv, net, v, show);
    Array.prototype.forEach.call(sw.querySelectorAll('[data-in]'), function (b) { var n = b.getAttribute('data-in'), I = net.inputs.filter(function (x) { return x.name === n; })[0]; b.textContent = I.label + ' = ' + inp[n]; b.className = 'btn sm' + (inp[n] ? ' gold' : ''); b.setAttribute('aria-pressed', inp[n] ? 'true' : 'false'); });
    var left = net.inputs.map(function (I) { return I.label + ' = ' + inp[I.name]; }).join(', ');
    out.innerHTML = show ? esc(left) + ' &rarr; ' + net.outputs.map(function (o) { return (o.bar ? '<span class="lgBar">' + esc(o.label) + '</span>' : esc(o.label)) + ' = <b>' + v[o.src] + '</b>'; }).join(', ') + (net.say ? ' <span class="muted">(' + esc(net.say(inp, v)) + ')</span>' : '')
      : esc(left) + ' &rarr; work out the output yourself, then show the values to check.';
  }
  function changed() { compute(); paint(); if (opt.onChange) opt.onChange(inp, v); }
  api.set = function (n) {
    net = n; inp = {}; v = {}; var k;
    if (n.init) for (k in n.init) v[k] = n.init[k];
    n.inputs.forEach(function (I) { inp[I.name] = 0; });
    sw.innerHTML = '<span class="small muted">Switch an input:</span>' + n.inputs.map(function (I) { return '<button type="button" class="btn sm" data-in="' + esc(I.name) + '"></button>'; }).join('');
    cv.style.maxWidth = Math.round(n.W * 1.45) + 'px'; cv.style.minWidth = Math.round(n.W * 0.62) + 'px'; cv.style.margin = '0 auto';
    changed();
  };
  api.setInputs = function (map) { if (net.seq) return; for (var k in map) if (k in inp) inp[k] = map[k] ? 1 : 0; changed(); };
  api.show = function (on) { show = !!on; paint(); };
  api.inputs = function () { return inp; };
  api.row = function () { var r = 0; net.inputs.forEach(function (I) { r = r * 2 + inp[I.name]; }); return r; };
  sw.addEventListener('click', function (e) { var b = e.target.closest('[data-in]'); if (!b) return; var n = b.getAttribute('data-in'); inp[n] = inp[n] ? 0 : 1; changed(); });
  cv.style.cursor = 'pointer';
  cv.addEventListener('click', function (e) {
    var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * net.W, y = (e.clientY - r.top) / r.height * net.H;
    net.inputs.forEach(function (I) { var cy = I.rail ? 27 : I.y; if (Math.abs(x - I.x) < 15 && Math.abs(y - cy) < 15) { inp[I.name] = inp[I.name] ? 0 : 1; changed(); } });
  });
  return api;
}

/* ---------- preset circuits (A Level): placed by hand because they share gates or feed back ---------- */
function halfAdder() {
  return finish({ W: 250, H: 178,
    inputs: [{ name: 'A', label: 'A', rail: true, x: 24 }, { name: 'B', label: 'B', rail: true, x: 54 }],
    gates: [{ id: 'g0', op: 'XOR', x: 98, y: 72, ins: [{ src: 'A' }, { src: 'B' }], name: '', expr: 'A XOR B' }, { id: 'g1', op: 'AND', x: 98, y: 140, ins: [{ src: 'A' }, { src: 'B' }], name: '', expr: 'A AND B' }],
    outputs: [{ name: 'S', label: 'S', src: 'g0', x: 190, y: 72, expr: 'A XOR B' }, { name: 'C', label: 'C', src: 'g1', x: 190, y: 140, expr: 'A AND B' }] });
}
function fullAdder() {
  return finish({ W: 500, H: 276,
    inputs: [{ name: 'A', label: 'A', rail: true, x: 24 }, { name: 'B', label: 'B', rail: true, x: 54 }, { name: 'C', label: 'Cin', rail: true, x: 84 }],
    gates: [
      { id: 'g0', op: 'XOR', x: 124, y: 72, ins: [{ src: 'A' }, { src: 'B' }], name: 'P', expr: 'A XOR B' },
      { id: 'g1', op: 'XOR', x: 250, y: 100, ins: [{ src: 'g0', bx: 206 }, { src: 'C' }], name: '', expr: 'P XOR Cin' },
      { id: 'g2', op: 'AND', x: 124, y: 240, ins: [{ src: 'A' }, { src: 'B' }], name: 'Q', expr: 'A AND B' },
      { id: 'g3', op: 'AND', x: 250, y: 170, ins: [{ src: 'g0', bx: 206 }, { src: 'C' }], name: 'R', expr: 'P AND Cin' },
      { id: 'g4', op: 'OR', x: 360, y: 205, ins: [{ src: 'g3' }, { src: 'g2' }], name: '', expr: 'Q OR R' }
    ],
    outputs: [{ name: 'S', label: 'S', src: 'g1', x: 440, y: 100, expr: 'P XOR Cin' }, { name: 'Cout', label: 'Cout', src: 'g4', x: 440, y: 205, expr: 'Q OR R' }],
    dots: [{ x: 206, y: 89, src: 'g0' }] });
}
function flipFlop() {
  return finish({ W: 300, H: 200, seq: true, init: { g0: 0, g1: 1 },
    inputs: [{ name: 'R', label: 'R', rail: false, x: 29, y: 39 }, { name: 'S', label: 'S', rail: false, x: 29, y: 161 }],
    gates: [
      { id: 'g0', op: 'NOR', x: 130, y: 50, ins: [{ src: 'R' }, { src: 'g1', pts: [[214, 150], [214, 118], [104, 82], [104, 61]] }], name: '' },
      { id: 'g1', op: 'NOR', x: 130, y: 150, ins: [{ src: 'g0', pts: [[214, 50], [214, 82], [104, 118], [104, 139]] }, { src: 'S' }], name: '' }
    ],
    outputs: [{ name: 'Q', label: 'Q', src: 'g0', x: 244, y: 50 }, { name: 'Qn', label: 'Q', bar: true, src: 'g1', x: 244, y: 150 }],
    dots: [{ x: 214, y: 50, src: 'g0' }, { x: 214, y: 150, src: 'g1' }],
    say: function (i) { return i.S && i.R ? 'not allowed: both outputs are 0' : i.S ? 'set: Q becomes 1' : i.R ? 'reset: Q becomes 0' : 'no change: the stored bit is kept'; } });
}

/* ---------- the question bank ---------- */
function n(x) { return '<span class="lgBar">' + x + '</span>'; }
var BANK = {
  o: [
    { id: 'o1', expr: '(A AND B) OR (NOT C)' },
    { id: 'o2', expr: '(A NAND B) AND C' },
    { id: 'o3', expr: '(A XOR B) AND (NOT C)' },
    { id: 'o4', expr: '(A NOR B) OR (B AND C)' },
    { id: 'o5', expr: '(NOT A AND B) OR (A AND NOT B)', hint: 'When your table is correct, compare the X column with the six gates. This circuit does the same job as a single XOR gate: X is 1 only when A and B are different.' },
    { id: 'o6', t: 'Burglar alarm', words: 'A burglar alarm X sounds (X = 1) when the alarm system is switched on and either the door is open or the window is open, or both are open.', key: [['A', 'the alarm system is switched on'], ['B', 'the door is open'], ['C', 'the window is open']], expr: 'A AND (B OR C)' },
    { id: 'o7', t: 'Greenhouse window', words: 'A greenhouse window opens (X = 1) if the temperature is high and it is not raining, or if the manual switch is on.', key: [['A', 'the temperature is high'], ['B', 'it is raining'], ['C', 'the manual switch is on']], expr: '(A AND NOT B) OR C' },
    { id: 'o8', t: 'Chemical process', words: 'A chemical process is monitored by three sensors. A warning light X comes on (X = 1) if:\n• either the temperature is above 80 °C and the stirrer is not running\n• or the temperature is not above 80 °C and the pressure is above 2 bar.', key: [['A', 'the temperature is above 80 °C'], ['B', 'the pressure is above 2 bar'], ['C', 'the stirrer is running']], expr: '(A AND NOT C) OR (NOT A AND B)' },
    { id: 'o9', t: 'Car warning buzzer', words: 'A warning buzzer X in a car sounds (X = 1) if the engine is on and the seat belt is not fastened, or if the engine is on and a door is open.', key: [['A', 'the engine is on'], ['B', 'the seat belt is fastened'], ['C', 'a door is open']], expr: '(A AND NOT B) OR (A AND C)' },
    { id: 'o10', expr: '(A NAND B) NOR (B XOR C)' }
  ],
  a: [
    { id: 'a1', expr: '(A AND B) OR (A AND NOT B)', simp: 'A', work: [['X = A.B + A.' + n('B'), 'the statement in Boolean algebra'], ['= A.(B + ' + n('B') + ')', 'distributive law: take out the common factor A'], ['= A.1', 'B + ' + n('B') + ' = 1'], ['= A', 'A.1 = A']] },
    { id: 'a2', expr: 'NOT (NOT A OR NOT B)', simp: 'A AND B', work: [['X = ' + n(n('A') + ' + ' + n('B')), 'the statement in Boolean algebra'], ['= ' + n(n('A')) + '.' + n(n('B')), 'De Morgan’s law: break the bar and change the + to a .'], ['= A.B', 'a double NOT cancels out']] },
    { id: 'a3', expr: 'NOT (A OR B) OR (NOT A AND B)', simp: 'NOT A', work: [['X = ' + n('A + B') + ' + ' + n('A') + '.B', 'the statement in Boolean algebra'], ['= ' + n('A') + '.' + n('B') + ' + ' + n('A') + '.B', 'De Morgan’s law on the first term'], ['= ' + n('A') + '.(' + n('B') + ' + B)', 'distributive law: take out the common factor ' + n('A')], ['= ' + n('A') + '.1 = ' + n('A'), n('B') + ' + B = 1']] },
    { id: 'a4', expr: '(A OR B) AND (A OR C)', simp: 'A OR (B AND C)', work: [['X = (A + B).(A + C)', 'the statement in Boolean algebra'], ['= A.A + A.C + A.B + B.C', 'multiply out the brackets'], ['= A + A.C + A.B + B.C', 'A.A = A'], ['= A.(1 + C + B) + B.C', 'take out the common factor A'], ['= A + B.C', '1 + anything = 1, and A.1 = A']] },
    { id: 'a5', expr: 'A OR (A AND B)', simp: 'A', work: [['X = A + A.B', 'the statement in Boolean algebra'], ['= A.(1 + B)', 'take out the common factor A'], ['= A.1 = A', '1 + B = 1. This result is called the absorption law.']] },
    { id: 'a6', expr: 'NOT (A AND B) AND (A OR B)', simp: 'A XOR B', work: [['X = ' + n('A.B') + '.(A + B)', 'the statement in Boolean algebra'], ['= (' + n('A') + ' + ' + n('B') + ').(A + B)', 'De Morgan’s law: break the bar and change the . to a +'], ['= ' + n('A') + '.A + ' + n('A') + '.B + ' + n('B') + '.A + ' + n('B') + '.B', 'multiply out the brackets'], ['= ' + n('A') + '.B + A.' + n('B'), n('A') + '.A = 0 and ' + n('B') + '.B = 0'], ['= A XOR B', 'this is the XOR function: 1 when A and B are different']] },
    { id: 'a7', expr: '(A NAND A) NAND (B NAND B)', simp: 'A OR B', work: [['A NAND A = ' + n('A.A') + ' = ' + n('A'), 'a NAND gate with both inputs joined is a NOT gate'], ['X = ' + n(n('A') + '.' + n('B')), 'the last NAND gate'], ['= ' + n(n('A')) + ' + ' + n(n('B')), 'De Morgan’s law: break the bar and change the . to a +'], ['= A + B', 'a double NOT cancels out. Three NAND gates make an OR gate.']] },
    { id: 'a8', expr: 'NOT (NOT A AND NOT B) AND C', simp: '(A OR B) AND C', work: [['X = ' + n(n('A') + '.' + n('B')) + '.C', 'the statement in Boolean algebra'], ['= (' + n(n('A')) + ' + ' + n(n('B')) + ').C', 'De Morgan’s law on the bracket'], ['= (A + B).C', 'a double NOT cancels out']] },
    { id: 'a9', t: 'Water pump', words: 'A pump X runs (X = 1) if the water level is low and the supply valve is open, or if the water level is not low and the test switch is pressed.', key: [['A', 'the water level is low'], ['B', 'the supply valve is open'], ['C', 'the test switch is pressed']], expr: '(A AND B) OR (NOT A AND C)' },
    { id: 'a10', t: 'Majority vote', words: 'Three sensors vote on whether to shut down a machine. The machine shuts down (X = 1) when at least two of the three sensors give 1.', key: [['A', 'sensor 1 detects a fault'], ['B', 'sensor 2 detects a fault'], ['C', 'sensor 3 detects a fault']], expr: '(A AND B) OR (A AND C) OR (B AND C)', simp: '(A AND B) OR (A AND C) OR (B AND C)', workTitle: 'From the truth table to this expression (worked example)', work: [['X = ' + n('A') + '.B.C + A.' + n('B') + '.C + A.B.' + n('C') + ' + A.B.C', 'sum of products: one term for each row of the truth table where X = 1'], ['= (' + n('A') + '.B.C + A.B.C) + (A.' + n('B') + '.C + A.B.C) + (A.B.' + n('C') + ' + A.B.C)', 'A.B.C may be used three times because A.B.C + A.B.C = A.B.C'], ['= B.C.(' + n('A') + ' + A) + A.C.(' + n('B') + ' + B) + A.B.(' + n('C') + ' + C)', 'take out the common factors'], ['= B.C + A.C + A.B', n('A') + ' + A = 1, and the same for B and C']] },
    { id: 'ha', t: 'Half adder', preset: halfAdder, info: 'A half adder adds two bits, A and B. It gives a sum bit S and a carry bit C.<br><span class="lbMono">S = A XOR B</span> &nbsp; <span class="lbMono">C = A AND B</span><br>It has no input for a carry from the column on its right, so it can only add the least significant bits of two numbers.' },
    { id: 'fa', t: 'Full adder', preset: fullAdder, info: 'A full adder adds three bits: A, B and the carry in (Cin) from the column on its right. It gives a sum bit S and a carry out (Cout).<br><span class="lbMono">S = (A XOR B) XOR Cin</span><br><span class="lbMono">Cout = (A AND B) OR ((A XOR B) AND Cin)</span><br>It is built from two half adders and an OR gate. P, Q and R are the wires between the gates.' },
    { id: 'sr', t: 'SR flip-flop', preset: flipFlop, info: 'An SR flip-flop stores one bit. This one is made from two NOR gates, and the output of each gate is fed back to an input of the other gate. The two outputs Q and <span class="lgBar">Q</span> are normally opposites.<br>Switch S (set) to 1 and back to 0, then R (reset) to 1 and back to 0. Watch Q stay where it was put when both inputs return to 0.' }
  ]
};
var QUESTIONS = {
  o: [
    { q: 'State the number of rows needed in the truth table for a logic circuit with three inputs. Explain your answer.', marks: 2, a: '8 rows. Each input can be 0 or 1, so three inputs have 2 × 2 × 2 = 2³ = 8 different combinations.' },
    { q: 'Describe the difference between an OR gate and an XOR gate.', marks: 2, a: 'The output of an OR gate is 1 if either input is 1 or both inputs are 1. The output of an XOR gate is 1 only if the two inputs are different. They differ when both inputs are 1: OR gives 1 and XOR gives 0.' },
    { q: 'Both inputs of a NAND gate are 1. State the output and explain it.', marks: 2, a: 'The output is 0. A NAND gate behaves like an AND gate followed by a NOT gate: AND gives 1 and the NOT changes it to 0. This is the only row where a NAND gate gives 0.' },
    { q: 'Write a logic expression for: X is 1 if A is 1 and B is 0, or if C is 1.', marks: 3, a: 'X = (A AND NOT B) OR C. One mark for A AND NOT B, one mark for OR C, one mark for the brackets in the right place.' }
  ],
  a: [
    { q: 'State De Morgan’s laws.', marks: 2, a: n('A.B') + ' = ' + n('A') + ' + ' + n('B') + ' &nbsp; and &nbsp; ' + n('A + B') + ' = ' + n('A') + '.' + n('B') + '. In words: break the bar and change the operator.' },
    { q: 'Describe the difference between a half adder and a full adder.', marks: 2, a: 'A half adder adds two bits and gives a sum and a carry. A full adder adds three bits, the two bits and a carry in from the previous column, so full adders can be joined in a chain to add binary numbers with several bits.' },
    { q: 'Explain why S = 1 and R = 1 is not allowed for an SR flip-flop made from NOR gates.', marks: 2, a: 'Both NOR gates have an input of 1, so both outputs are 0. Q and ' + n('Q') + ' should be opposites, so this state is not valid. If S and R then return to 0 at the same moment, the state the flip-flop settles in cannot be predicted.' },
    { q: 'Explain why the NAND gate is called a universal gate.', marks: 2, a: 'Any logic circuit can be built from NAND gates alone, because NOT, AND and OR can each be made from NAND gates. A circuit that uses one type of gate is cheaper and simpler to manufacture.' }
  ]
};

L.add({
  id: 'cs-logic',
  title: 'Logic gates and truth tables',
  papers: { o: 'Paper 2: Boolean logic', a: 'Paper 1: logic circuits · Paper 3: Boolean algebra' },
  aim: { o: 'To turn a logic statement or a problem in words into a logic circuit, and to complete the truth table for the circuit.', a: 'To draw logic circuits, complete their truth tables, simplify logic expressions with Boolean algebra, and trace a half adder, a full adder and an SR flip-flop.' },
  theory: { o: 'A logic gate takes one or two binary inputs and gives one binary output. A truth table lists the output for every combination of inputs: a circuit with <b>n</b> inputs has <b>2<sup>n</sup></b> rows.', a: 'A truth table with <b>n</b> inputs has <b>2<sup>n</sup></b> rows. In Boolean algebra A.B means A AND B, A + B means A OR B and a bar means NOT. De Morgan’s laws: <span class="lbMono">' + n('A.B') + ' = ' + n('A') + ' + ' + n('B') + '</span> and <span class="lbMono">' + n('A + B') + ' = ' + n('A') + '.' + n('B') + '</span>.' },
  apparatus: ['NOT: the output is the opposite of the input', 'AND: the output is 1 only if both inputs are 1', 'OR: the output is 1 if either input is 1, or both are', 'NAND: the output is 0 only if both inputs are 1 (AND followed by NOT)', 'NOR: the output is 1 only if both inputs are 0 (OR followed by NOT)', 'XOR: the output is 1 only if the two inputs are different'],
  method: {
    o: ['Part A: choose a question and read the logic statement. Each NOT, AND, OR, NAND, NOR or XOR in the statement is one gate in the circuit. The brackets show which gates come first.', 'Switch the inputs A, B and C between 0 and 1. A lit wire carries 1. Follow the values through each gate to X.', 'Complete the truth table. List the rows in binary order, 000 to 111, and type 0 or 1 for X in each row.', 'Press Check. For a row that is wrong, set the inputs to that row and follow the wires again.', 'Tick the harder mode to fill in the intermediate columns P, Q and R as well. This is how to work on paper.', 'Part B: type your own logic expression, draw its circuit and read its truth table.'],
    a: ['Part A: choose a question and read the logic statement. Each NOT, AND, OR, NAND, NOR or XOR in the statement is one gate in the circuit. The brackets show which gates come first.', 'Switch the inputs between 0 and 1. A lit wire carries 1. Follow the values through each gate to the output.', 'Complete the truth table and press Check. Use the harder mode to fill in the intermediate columns as well.', 'Open the worked example to see the expression simplified one law at a time. Check that the simplified circuit has the same truth table.', 'Choose the half adder and the full adder. Complete the sum and carry columns, then check them by adding the bits in binary.', 'Choose the SR flip-flop. Set it, reset it, and see that it keeps its state when S and R are both 0.', 'Part B: type your own logic expression, draw its circuit and read its truth table.']
  },
  safety: ['Write the input columns in binary counting order so that no combination is missed.', 'Work out one gate at a time and write an intermediate column for each gate. Most errors come from doing two gates in your head.', 'NAND and NOR are the opposites of AND and OR. Look for the small circle on the output of the symbol.', 'In a logic statement, do the brackets first. If there are no brackets, NOT is done before AND, and AND before OR.'],
  mount: function (host, ctx) { var un = build(host, ctx); return function () { liveReset = null; if (un) un(); }; },
  reset: function () { if (liveReset) liveReset(); }
});

function build(host, ctx) {
  var lv = ctx.level === 'a' ? 'a' : 'o', allowed = lv === 'a' ? 'ABCD' : 'ABC', bank = BANK[lv], cur = null, net = null, tt = null, cols = null, netB = null;
  var KEY = 'ev_lab_logic:' + lv, st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { st = {}; }
  st.ans = st.ans || {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  var DEFAULT = lv === 'a' ? '(A NAND B) OR (C XOR D)' : '(A NAND B) OR (B XOR C)';
  function title(it, i) { return (i + 1) + '. ' + (it.t ? it.t + (it.preset ? ' (preset circuit)' : ' (in words)') : 'X = ' + it.expr); }

  host.innerHTML = '<style>' +
    '.lgWrap{display:grid;gap:14px}.lgScroll{overflow-x:auto}.lgOut{margin:0;font-size:.86rem}' +
    '.lbTable input.lgIn{width:44px;min-width:0;text-align:center;font-family:var(--mono);padding:4px 2px}.lbTable input.lgIn.ok{border-color:var(--ok)}.lbTable input.lgIn.no{border-color:var(--bad)}' +
    '.lgTT td,.lgTT th{text-align:center;font-family:var(--mono)}.lgTT tr.cur td{background:rgba(240,180,41,.1)}.lgTT td.in{cursor:pointer;color:var(--dim)}.lgTT td.out{font-weight:600}.lgTT td.one{color:var(--gold)}' +
    '.lgTT .mk{display:inline-block;width:14px;font-size:.8rem}.lgTT .mk.ok{color:var(--ok)}.lgTT .mk.no{color:var(--bad)}' +
    '.lgBar{display:inline-block;border-top:1.5px solid currentColor;line-height:1.1;padding-top:1px;margin-top:2px}' +
    '.lgStmt{font:500 1rem/1.5 var(--mono);margin:0;padding:9px 12px;border-radius:10px;background:var(--deck2);overflow-wrap:anywhere}' +
    '.lgWork{display:grid;gap:6px;margin:10px 0 0;padding:0;list-style:none}.lgWork li{display:grid;gap:1px}.lgWork b{font:500 .95rem/1.6 var(--mono)}.lgWork span{font-size:.8rem;color:var(--dim)}' +
    '.lgKey{margin:0;padding-left:18px;font-size:.88rem;display:grid;gap:2px}' +
    '</style><div class="lgWrap">' +
    '<div class="lbBench"><div class="lbCol">' +
      '<div class="lbBox"><h3><span>Part A: From statement to circuit</span><span class="pill" id="lgTag"></span></h3>' +
        '<label class="lbCtl"><span>Choose a question</span><select id="lgItem">' + bank.map(function (it, i) { return '<option value="' + it.id + '">' + esc(title(it, i)) + '</option>'; }).join('') + '</select></label>' +
        '<div id="lgQ" style="display:grid;gap:8px"></div></div>' +
      '<div class="lbBox"><h3><span>The logic circuit</span><label class="lbCheck"><input type="checkbox" id="lgShow" checked> Show the values on the wires</label></h3><div id="lgCirA" style="display:grid;gap:10px"></div>' +
        '<p class="small muted" style="margin:0">A lit wire carries 1 and a dark wire carries 0. You can also tap an input on the drawing to switch it.</p></div>' +
    '</div><div class="lbCol">' +
      '<div class="lbBox"><h3><span id="lgTTh">Truth table</span><label class="lbCheck" id="lgHardL"><input type="checkbox" id="lgHard"> Harder: fill in the intermediate columns too</label></h3>' +
        '<p class="small muted" style="margin:0" id="lgTip"></p><div class="lbScroll" style="max-height:none"><table class="lbTable lgTT" id="lgTT"></table></div>' +
        '<div class="lbActions" id="lgBtns"><button type="button" class="btn gold sm" id="lgCheck">Check</button><button type="button" class="btn sm" id="lgClear">Clear my answers</button></div><div class="lbNote" id="lgMsg" hidden aria-live="polite"></div></div>' +
      '<div class="lbBox"><h3><span>The gate symbols</span></h3><canvas class="lbStage" id="lgLegend" role="img" aria-label="The symbols for the NOT, AND, OR, NAND, NOR and XOR gates" style="max-width:480px;margin:0 auto"></canvas></div>' +
    '</div></div>' +
    '<div class="lbBench"><div class="lbCol">' +
      '<div class="lbBox"><h3><span>Part B: Your own expression</span></h3>' +
        '<label class="lbCtl"><span>Logic expression</span><input class="lbIn lbMono" id="lgExpr" type="text" spellcheck="false" autocapitalize="characters" autocomplete="off" maxlength="160"></label>' +
        '<p class="small muted" style="margin:0">Use NOT, AND, OR, NAND, NOR, XOR and brackets with the inputs ' + (lv === 'a' ? 'A to D' : 'A, B and C') + '. Without brackets, NOT is done first, then AND and NAND, then XOR, then OR and NOR.' + (lv === 'a' ? ' You may also type <code>.</code> for AND and <code>+</code> for OR.' : '') + '</p>' +
        '<div class="lbActions"><button type="button" class="btn gold sm" id="lgDraw">Draw the circuit</button></div><div class="lbNote bad" id="lgErr" hidden aria-live="polite"></div>' +
        '<div id="lgCirB" style="display:grid;gap:10px"></div></div>' +
    '</div><div class="lbCol">' +
      '<div class="lbBox"><h3><span>Truth table for your expression</span></h3><div class="lbScroll" style="max-height:none"><table class="lbTable lgTT" id="lgTB"></table></div><p class="small muted" style="margin:0" id="lgTBn"></p></div>' +
      '<div class="lbBox"><h3><span>Questions examiners ask</span></h3>' + QUESTIONS[lv].map(function (x) { return '<details class="lbQ"><summary>' + esc(x.q) + ' <span class="pill">' + x.marks + ' marks</span></summary><p>' + (lv === 'a' ? x.a : esc(x.a)) + '</p></details>'; }).join('') + '</div>' +
    '</div></div></div>';
  function q(id) { return host.querySelector('#' + id); }
  drawLegend(q('lgLegend'));

  function markRow(table, r) { Array.prototype.forEach.call(table.rows, function (tr) { tr.classList.toggle('cur', tr.getAttribute('data-r') === String(r)); }); }
  var cirA = Circuit(q('lgCirA'), { onChange: function () { if (net) markRow(q('lgTT'), cirA.row()); } });
  var cirB = Circuit(q('lgCirB'), { onChange: function () { if (netB) markRow(q('lgTB'), cirB.row()); } });

  /* ----- Part A ----- */
  function headCell(c) { return '<th title="' + esc(c.expr || '') + '">' + (c.bar ? '<span class="lgBar">' + esc(c.head) + '</span>' : esc(c.head)) + '</th>'; }
  function fill() { return (st.hard ? cols.mids : []).concat(cols.outs); }
  function drawTable() {
    var T = q('lgTT'), ans = st.ans[cur.id] || {}, h;
    if (net.seq) {
      h = '<tr><th>S</th><th>R</th><th>Q</th><th><span class="lgBar">Q</span></th><th style="text-align:left">What it does</th></tr>' +
        [[0, 0, 'no change', 'no change', 'Keeps the stored bit'], [0, 1, '0', '1', 'Reset: stores 0'], [1, 0, '1', '0', 'Set: stores 1'], [1, 1, '0', '0', 'Not allowed']].map(function (r) { return '<tr data-r="' + (r[1] * 2 + r[0]) + '"><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td style="text-align:left;font-family:var(--body);white-space:normal">' + r[4] + '</td></tr>'; }).join('');
      T.innerHTML = h; markRow(T, cirA.row()); return;
    }
    h = '<tr>' + net.inputs.map(function (I) { return '<th>' + esc(I.label) + '</th>'; }).join('') + fill().map(headCell).join('') + '</tr>';
    tt.forEach(function (row, r) {
      h += '<tr data-r="' + r + '">' + net.inputs.map(function (I) { return '<td class="in">' + row[I.name] + '</td>'; }).join('') +
        fill().map(function (c) { var k = r + '|' + c.key; return '<td><input class="lgIn" maxlength="1" inputmode="numeric" autocomplete="off" data-k="' + k + '" value="' + esc(ans[k] == null ? '' : ans[k]) + '" aria-label="' + esc(c.head) + ' in row ' + (r + 1) + '"><span class="mk"></span></td>'; }).join('') + '</tr>';
    });
    T.innerHTML = h; markRow(T, cirA.row());
  }
  function load(id) {
    cur = bank.filter(function (it) { return it.id === id; })[0] || bank[0];
    q('lgItem').value = cur.id; st.item = cur.id; save();
    net = cur.preset ? cur.preset() : treeNet(parse(cur.expr, allowed), 'X');
    tt = net.seq ? null : truth(net); cols = columns(net);
    q('lgTag').textContent = cur.preset ? 'Preset circuit' : cur.words ? 'Problem in words' : 'Logic statement';
    var h = '';
    if (cur.preset) h = '<p style="margin:0;font-size:.92rem">' + cur.info + '</p>';
    else if (cur.words) h = '<p style="margin:0;font-size:.92rem;white-space:pre-wrap">' + esc(cur.words) + '</p><ul class="lgKey">' + cur.key.map(function (k) { return '<li><b>' + k[0] + ' = 1</b> when ' + esc(k[1]) + '</li>'; }).join('') + '</ul><details class="lbQ"><summary>Show the logic statement</summary><p class="lbMono" style="color:var(--ivory)">X = ' + esc(cur.expr) + '</p></details>';
    else h = '<p style="margin:0;font-size:.92rem">A logic circuit is described by this logic statement.</p><p class="lgStmt">X = ' + esc(cur.expr) + '</p>';
    if (!cur.preset) h += '<p class="small muted" style="margin:0">The circuit is drawn below. Switch the inputs, follow the wires, then complete the truth table.</p>';
    if (cur.hint) h += '<details class="lbQ"><summary>What do you notice about this circuit?</summary><p>' + esc(cur.hint) + '</p></details>';
    if (cur.work) {
      h += '<details class="lbQ"><summary>' + esc(cur.workTitle || 'Simplify this expression (worked example)') + '</summary><ol class="lgWork">' + cur.work.map(function (w) { return '<li><b>' + w[0] + '</b><span>' + w[1] + '</span></li>'; }).join('') + '</ol>' +
        (cur.simp !== cur.expr ? '<p>Simplified statement: <span class="lbMono" style="color:var(--ivory)">X = ' + esc(cur.simp) + '</span>. It has the same truth table and needs fewer gates.</p><div class="lbActions" style="margin-top:8px"><button type="button" class="btn sm" id="lgSimp">Draw the simplified circuit in Part B</button></div>' : '<p>This is the simplest sum of products for the circuit.</p>') + '</details>';
    }
    q('lgQ').innerHTML = h;
    var sb = q('lgSimp'); if (sb) sb.addEventListener('click', function () { q('lgExpr').value = cur.simp; drawOwn(); q('lgExpr').scrollIntoView({ block: 'center' }); });
    q('lgTTh').textContent = net.seq ? 'State table' : 'Truth table';
    q('lgHardL').hidden = !!net.seq || !cols.mids.length; q('lgBtns').hidden = !!net.seq;
    q('lgTip').textContent = net.seq ? 'The row for the inputs you have set is highlighted. With S = 0 and R = 0 the outputs depend on what was stored before.' : 'Type 0 or 1 in every box, then press Check. Tap an input value in a row to set the circuit to that row.';
    q('lgMsg').hidden = true;
    cirA.set(net); cirA.show(q('lgShow').checked); drawTable();
  }
  function check() {
    var right = 0, wrong = 0, empty = 0, ins = q('lgTT').querySelectorAll('.lgIn');
    Array.prototype.forEach.call(ins, function (el) {
      var p = el.getAttribute('data-k').split('|'), want = tt[parseInt(p[0], 10)][p[1]], val = el.value.trim(), mk = el.nextSibling;
      el.classList.remove('ok', 'no'); mk.className = 'mk'; mk.textContent = '';
      if (val === '') { empty++; return; }
      if (val === String(want)) { right++; el.classList.add('ok'); mk.classList.add('ok'); mk.textContent = '✓'; }
      else { wrong++; el.classList.add('no'); mk.classList.add('no'); mk.textContent = '✗'; }
    });
    var m = q('lgMsg'), total = ins.length; m.hidden = false;
    if (right === total) { m.className = 'lbNote ok'; m.textContent = 'All ' + total + ' entries are correct.' + (!st.hard && cols.mids.length ? ' Now try the harder mode with the intermediate columns.' : ''); }
    else if (!wrong) { m.className = 'lbNote gold'; m.textContent = right + ' correct so far, ' + empty + ' still empty. A truth table needs every row filled in.'; }
    else { m.className = 'lbNote bad'; m.textContent = right + ' of ' + total + ' correct, ' + wrong + ' wrong' + (empty ? ', ' + empty + ' empty' : '') + '. For a row marked ✗, tap its input values to set the circuit to that row and follow the wires one gate at a time.'; }
  }
  q('lgItem').addEventListener('change', function () { load(this.value); });
  q('lgShow').addEventListener('change', function () { cirA.show(this.checked); });
  q('lgHard').checked = !!st.hard;
  q('lgHard').addEventListener('change', function () { st.hard = this.checked; save(); q('lgMsg').hidden = true; drawTable(); });
  q('lgTT').addEventListener('input', function (e) {
    var el = e.target; if (!el.classList || !el.classList.contains('lgIn')) return;
    el.value = el.value.replace(/[^01]/g, ''); el.classList.remove('ok', 'no'); el.nextSibling.textContent = '';
    st.ans[cur.id] = st.ans[cur.id] || {}; st.ans[cur.id][el.getAttribute('data-k')] = el.value; save();
    if (el.value && document.activeElement === el) { var all = Array.prototype.slice.call(q('lgTT').querySelectorAll('.lgIn')), nx = all[all.indexOf(el) + 1]; if (nx) nx.focus(); }
  });
  function rowClick(table, cir, getNet) {
    table.addEventListener('click', function (e) {
      var td = e.target.closest('td.in'); if (!td) return; var nt = getNet(), r = parseInt(td.parentNode.getAttribute('data-r'), 10), n = nt.inputs.length, map = {};
      nt.inputs.forEach(function (I, i) { map[I.name] = (r >> (n - 1 - i)) & 1; }); cir.setInputs(map);
    });
  }
  rowClick(q('lgTT'), cirA, function () { return net; });
  q('lgCheck').addEventListener('click', check);
  q('lgClear').addEventListener('click', function () { delete st.ans[cur.id]; save(); q('lgMsg').hidden = true; drawTable(); });

  /* ----- Part B ----- */
  function drawOwn() {
    var ex = q('lgExpr').value, err = q('lgErr'), ast;
    st.expr = ex; save();
    try { ast = parse(ex, allowed); } catch (e) { if (!e || !e.msg) throw e; err.hidden = false; err.textContent = e.msg; return false; }
    err.hidden = true; netB = treeNet(ast, 'X');
    var c = columns(netB), rows = truth(netB), all = c.mids.concat(c.outs);
    q('lgTB').innerHTML = '<tr>' + netB.inputs.map(function (I) { return '<th>' + esc(I.label) + '</th>'; }).join('') + all.map(headCell).join('') + '</tr>' +
      rows.map(function (row, r) { return '<tr data-r="' + r + '">' + netB.inputs.map(function (I) { return '<td class="in">' + row[I.name] + '</td>'; }).join('') + all.map(function (x, i) { return '<td class="' + (i >= c.mids.length ? 'out' : '') + (row[x.key] ? ' one' : '') + '" data-c="' + esc(x.head) + '">' + row[x.key] + '</td>'; }).join('') + '</tr>'; }).join('');
    var ones = rows.filter(function (r) { return r[c.outs[0].key]; }).length;
    q('lgTBn').innerHTML = (c.mids.length ? c.mids.map(function (m) { return '<span class="lbMono">' + esc(m.expr) + '</span>'; }).join(' &nbsp; ') + ' &nbsp; <span class="lbMono">' + esc(c.outs[0].expr) + '</span><br>' : '') +
      netB.gates.length + ' gate' + (netB.gates.length === 1 ? '' : 's') + ', ' + rows.length + ' rows. X is 1 in ' + ones + ' of them.';
    cirB.set(netB);
    return true;
  }
  rowClick(q('lgTB'), cirB, function () { return netB; });
  q('lgDraw').addEventListener('click', drawOwn);
  q('lgExpr').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); drawOwn(); } });
  q('lgExpr').addEventListener('input', function () { q('lgErr').hidden = true; });

  liveReset = function () { st = { ans: {}, hard: false }; save(); q('lgHard').checked = false; q('lgShow').checked = true; q('lgExpr').value = DEFAULT; drawOwn(); load(bank[0].id); };
  q('lgExpr').value = typeof st.expr === 'string' && st.expr.trim() ? st.expr : DEFAULT;
  if (!drawOwn()) { netB = treeNet(parse(DEFAULT, allowed), 'X'); cirB.set(netB); }
  load(bank.some(function (it) { return it.id === st.item; }) ? st.item : bank[0].id);
  return null;
}
})();
