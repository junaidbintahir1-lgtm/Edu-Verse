/* EduVerse lab: Trace table drills (Computer Science 2210 / 0478 / 9618).
   The student dry-runs a short algorithm by hand and fills in an empty trace table. "Check my table" compares every box with the
   real run of the code in the pseudocode engine (labs/pseudo.js). The algorithms are in labs/cs-trace-data.js.

   Layout of the expected table (the usual exam style, one row per loop pass):
   - a new row starts each time a loop starts a pass, or when the box that is needed already holds a value in the current row;
   - when a FOR loop is directly inside another loop, the outer counter shares the row of the inner loop's first pass;
   - whatever happens after a loop goes on the row of its last pass while the boxes it needs are empty.
   Marking is lenient about unchanged values: a box may be left blank or may repeat the value above it. */
(function () {
"use strict";
var EV = window.EV, esc = EV.esc, L = window.EVLab;
var resetNow = null;

/* ---------- the expected table, built from the engine's trace ---------- */
function expected(d, P) {
  var pre = d.pre || [], off = pre.length, code = d.code;
  var run = P.run(pre.concat(code).join('\n'), d.inputs || []);
  if (run.error) return { error: run.error };

  /* which loops enclose each line of the code the student sees */
  var loopsAt = [], stack = [], forVar = {}, top = [];
  code.forEach(function (text, i) {
    var n = i + 1, m = /^\s*(FOR|WHILE|REPEAT|NEXT|ENDWHILE|UNTIL)\b\s*([A-Za-z_]\w*)?/.exec(text), k = m && m[1];
    if (k === 'FOR' || k === 'WHILE' || k === 'REPEAT') { if (!stack.length) top.push(n); stack.push(n); if (k === 'FOR') forVar[n] = m[2]; }
    loopsAt[n] = stack.slice();
    if (k === 'NEXT' || k === 'ENDWHILE' || k === 'UNTIL') stack.pop();
  });

  var given = [], main = [];
  run.trace.forEach(function (e) {
    if (e.line <= off) { if (e.name != null) given.push({ name: e.name, value: e.value }); }
    else main.push({ line: e.line - off, name: e.name, value: e.value, out: e.out });
  });

  /* columns: variables in the order they first get a value; an array that changes gets one column per element */
  function base(n) { return n.replace(/\[.*$/, ''); }
  function idx(n) { var m = /\[(.*)\]$/.exec(n); return m ? m[1].split(',').map(Number) : []; }
  var cols = [], seen = {};
  function add(n) { if (!seen[n]) { seen[n] = 1; cols.push(n); } }
  main.forEach(function (e) {
    if (e.name == null || seen[e.name]) return;
    var b = base(e.name);
    if (b === e.name) { add(e.name); return; }
    var all = [], got = {};
    given.concat(main).forEach(function (x) { if (x.name != null && x.name !== base(x.name) && base(x.name) === b && !got[x.name]) { got[x.name] = 1; all.push(x.name); } });
    all.sort(function (p, q) { var a = idx(p), c = idx(q); for (var i = 0; i < a.length; i++) if (a[i] !== c[i]) return a[i] - c[i]; return 0; });
    all.forEach(add);
  });

  var rows = [], cur = null, prev = null, pass = {}, seenLoop = false;
  function label(S) {
    if (!S.length) return seenLoop ? 'End' : 'Start';
    var nums = S.map(function (h) { return pass[h]; }).join('.');
    return top.length > 1 ? 'Loop ' + (top.indexOf(S[0]) + 1) + ', pass ' + nums : 'Pass ' + nums;
  }
  function newRow(text, startLoop, more) { cur = { label: text + (more ? ' (more)' : ''), base: text, cells: {}, out: null, hdrOnly: true, startLoop: startLoop || 0, state: {} }; rows.push(cur); }

  var gcells = given.filter(function (g) { return seen[g.name]; });
  if (gcells.length) { newRow('Start', 0); cur.hdrOnly = false; gcells.forEach(function (g) { cur.cells[g.name] = { v: g.value, given: true }; }); }

  main.forEach(function (e) {
    var S = loopsAt[e.line] || [], Pv = prev ? (loopsAt[prev.line] || []) : [], d0 = 0, k;
    while (d0 < S.length && d0 < Pv.length && S[d0] === Pv[d0]) d0++;
    var again = !!prev && d0 > 0 && e.line <= prev.line, enter = S.length > d0, passStart = again || enter;
    if (again) pass[S[d0 - 1]]++;
    for (k = d0; k < S.length; k++) pass[S[k]] = 1;
    var isOut = e.name == null;
    var full = !!cur && (isOut ? cur.out !== null : cur.cells[e.name] !== undefined);
    /* the first pass of an inner loop may share the row that an outer FOR counter has just started */
    var join = !!cur && passStart && !again && cur.hdrOnly && cur.startLoop && S.indexOf(cur.startLoop) >= 0 && S.indexOf(cur.startLoop) < d0;
    if (!cur || full || (passStart && !join)) {
      var text = label(S), more = !!cur && !passStart && text === cur.base;
      newRow(text, more ? cur.startLoop : passStart ? S[S.length - 1] : 0, more);
    } else if (join) { cur.label = cur.base = label(S); cur.startLoop = S[S.length - 1]; }
    if (isOut) { cur.out = { v: e.out, line: e.line }; cur.hdrOnly = false; }
    else { cur.cells[e.name] = { v: e.value, line: e.line }; if (forVar[e.line] !== e.name) cur.hdrOnly = false; }
    if (S.length) seenLoop = true;
    prev = e;
  });

  /* the value each variable holds at the end of each row (used to accept values that are copied down) */
  var state = {};
  rows.forEach(function (row) { cols.forEach(function (c) { if (row.cells[c]) state[c] = row.cells[c].v; if (state[c] !== undefined) row.state[c] = state[c]; }); });
  return { cols: cols, rows: rows, given: given, nested: rows.some(function (r) { return /\d\.\d/.test(r.label); }) };
}

/* how a typed value is compared: quotes are optional, 5.0 equals 5, TRUE may be typed in any case */
function norm(s) {
  s = String(s == null ? '' : s).replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/−/g, '-').trim();
  if (s.length >= 2 && ((s[0] === '"' && s[s.length - 1] === '"') || (s[0] === "'" && s[s.length - 1] === "'"))) s = s.slice(1, -1);
  s = s.replace(/\s+/g, ' ');
  if (/^[+-]?(0|[1-9]\d*)(\.\d+)?$/.test(s)) return String(parseFloat(s));
  if (/^(true|false)$/i.test(s)) return s.toUpperCase();
  return s;
}

/* Marks a filled-in table. vals[r][c] are the typed strings (c = cols.length is OUTPUT); skip(r) is true for rows shown as hints.
   Returns { cells: [[status]], counted, correct, first } where status is '', 'ok' or 'bad'. */
function mark(T, vals, skip) {
  var n = T.cols.length, res = { cells: [], counted: 0, correct: 0, first: null };
  T.rows.forEach(function (row, r) {
    var line = []; res.cells.push(line);
    for (var c = 0; c <= n; c++) {
      var raw = String((vals[r] && vals[r][c]) || '').trim(), st = '', kind = '', exp;
      if (c < n) {
        var name = T.cols[c], now = row.state[name], before = r ? T.rows[r - 1].state[name] : undefined; exp = row.cells[name];
        if ((exp && exp.given) || (skip && skip(r))) { line.push(''); continue; }
        if (raw === '') { if (exp) { if (exp.v === '' || (before !== undefined && norm(before) === norm(exp.v))) st = 'ok'; else { st = 'bad'; kind = 'missing'; } } }
        else if (now !== undefined && norm(raw) === norm(now)) st = 'ok';
        else { st = 'bad'; kind = exp ? 'wrong' : now === undefined ? 'novalue' : 'nochange'; }
      } else {
        exp = row.out;
        if (skip && skip(r)) { line.push(''); continue; }
        if (raw === '') { if (exp && exp.v !== '') { st = 'bad'; kind = 'missing'; } else if (exp) st = 'ok'; }
        else if (exp && norm(raw).toLowerCase() === norm(exp.v).toLowerCase()) st = 'ok';
        else { st = 'bad'; kind = exp ? 'wrong' : 'noout'; }
      }
      if (st) { res.counted++; if (st === 'ok') res.correct++; else if (!res.first) res.first = { r: r, c: c, kind: kind, line: exp ? exp.line : 0 }; }
      line.push(st);
    }
  });
  return res;
}

L.add({
  id: 'cs-trace',
  title: 'Trace table drills',
  papers: { o: 'Paper 2: Algorithms, Programming and Logic', a: 'Paper 2: Fundamental Problem-solving and Programming Skills' },
  aim: 'To practise dry-running an algorithm: follow the pseudocode one line at a time with the data given, and record every change in a trace table.',
  theory: 'A <b>trace table</b> has one column for each variable and one column for the output. Reading down a column shows every value that the variable takes, in order. Examiners use trace tables to test whether you can follow code exactly as a computer would.',
  method: [
    'Choose an algorithm. Read the pseudocode and the data for this run.',
    'Work through the code one line at a time. Each time a line gives a variable a value, write the new value in that variable\'s column.',
    'Use the row labelled Start for the lines that run before the loop begins. Then move down to a new row each time a loop starts a pass. The label on each row tells you which pass it is for.',
    'After the last pass, stay on the same row for anything that happens after the loop. Move down a row only if the box you need is already full.',
    'Write each output in the OUTPUT column on the row where it happens, exactly as it would appear on the screen.',
    'If a variable does not change in a pass, leave its box blank or copy the value down from above. Both are marked as correct.',
    'Press "Check my table". Correct boxes turn green; wrong or missing boxes turn red. Use "Show me row" if you are stuck on one row.'
  ],
  safety: [
    'Do not guess what the algorithm is meant to do. Carry out each line exactly as it is written.',
    'Use the input values in order: each INPUT statement takes the next value.',
    'Use the newest value of each variable. A value changed earlier in the same pass is the one the next line uses.',
    'A WHILE loop tests its condition before each pass. A REPEAT loop tests its condition after each pass.'
  ],
  expected: expected, mark: mark, norm: norm,
  reset: function () { if (resetNow) resetNow(); },
  mount: function (host, ctx) {
    var alive = true;
    host.innerHTML = '<div class="empty"><b>Loading the algorithms…</b></div>';
    Promise.all([L.script('pseudo'), L.script('cs-trace-data')]).then(function () { if (alive) build(host, ctx); }, function () { host.innerHTML = '<div class="empty"><b>The drills could not be loaded</b><span>Check your internet connection and open the lab again.</span></div>'; });
    return function () { alive = false; resetNow = null; };
  }
});

var CSS = '#trGrid td{padding:4px 5px}#trGrid th{white-space:nowrap}' +
  '#trGrid .trLab{font:500 .74rem var(--body);color:var(--dim);white-space:nowrap;padding:4px 10px 4px 9px}#trGrid .trLab b{font:600 .8rem var(--mono);color:var(--ivory);margin-right:5px}' +
  '#trGrid .trLab i{font-style:normal;font-weight:700;margin-left:6px}#trGrid .trLab i.ok{color:var(--ok)}#trGrid .trLab i.bad{color:var(--bad)}' +
  '#trGrid tr.act .trLab b{color:var(--gold)}#trGrid tr.act .trLab{color:var(--ivory)}' +
  '#trGrid .trIn{font:500 13px var(--mono);font-variant-ligatures:none;padding:6px 7px;min-width:52px}#trGrid .trIn:focus{outline:2px solid var(--gold);outline-offset:1px}' +
  '#trGrid .trIn.ok{border-color:var(--ok);background:var(--oksoft)}#trGrid .trIn.bad{border-color:var(--bad);background:var(--badsoft);box-shadow:0 0 0 1px var(--bad)}' +
  '#trGrid .trIn.hint{border-color:var(--goldline);background:var(--goldsoft);color:var(--gold)}#trGrid .trIn.given{border-style:dashed;color:var(--dim)}' +
  '.trCode b{font-weight:500;color:var(--gold)}.trCode i{font-style:normal;color:var(--teal)}.trCode u{text-decoration:none;color:var(--dim)}' +
  '.trData{display:grid;gap:10px;font-size:.88rem}.trData p{margin:0}.trData .lbTable{width:auto}.trData .lbScroll{max-width:100%;width:max-content}' +
  '.trChips{display:flex;flex-wrap:wrap;gap:6px}.trChips span{font:500 13px var(--mono);background:var(--deck2);border:1px solid var(--rim);border-radius:8px;padding:4px 9px;white-space:pre}.trChips small{color:var(--dim);margin-right:6px;font:600 .68rem var(--body)}';

function paint(line) {
  var KW = /^(DECLARE|CONSTANT|INPUT|OUTPUT|IF|THEN|ELSE|ENDIF|CASE|OF|OTHERWISE|ENDCASE|FOR|TO|STEP|NEXT|WHILE|DO|ENDWHILE|REPEAT|UNTIL|AND|OR|NOT|DIV|MOD|TRUE|FALSE|ARRAY|INTEGER|REAL|STRING|CHAR|BOOLEAN)$/;
  return line.split(/("[^"]*"|'[^']*'|\/\/.*$|[A-Za-z_]\w*)/).map(function (p) {
    if (!p) return '';
    if (p[0] === '"' || p[0] === "'") return '<i>' + esc(p) + '</i>';
    if (p.slice(0, 2) === '//') return '<u>' + esc(p) + '</u>';
    return KW.test(p) ? '<b>' + p + '</b>' : esc(p);
  }).join('');
}
function shown(v) { return v === '' ? '""' : v; }
function quoted(v) { return /^-?\d+(\.\d+)?$/.test(v) || v === 'TRUE' || v === 'FALSE' ? v : '"' + v + '"'; }

function build(host, ctx) {
  var P = window.PSEUDO, lv = ctx.level;
  var BANK = (L.CS_TRACES || []).filter(function (d) { return d.lv.indexOf(lv) >= 0; });
  var cur = null, T = null, vals = [], hints = {}, active = 0, res = null;
  function sk(k) { return 'ev_lab_cs:trace:' + k; }
  function save(k, v) { try { localStorage.setItem(sk(k), v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(sk(k)); } catch (e) { return null; } }
  var best = {}; try { best = JSON.parse(read('best') || '{}') || {}; } catch (e) { best = {}; }

  host.innerHTML = '<style>' + CSS + '</style><div class="lbBench"><div class="lbCol">' +
    '<div class="lbBox"><h3><span>Algorithm</span><span class="row" style="gap:6px"><span class="pill" id="trTopic"></span><span class="pill" id="trDone"></span></span></h3>' +
    '<label class="lbCtl"><span>Choose an algorithm</span><select id="trPick"></select></label>' +
    '<div class="lbEd" style="height:auto"><pre class="lbGut" id="trGut" aria-hidden="true"></pre><pre class="lbCode trCode" id="trCode" style="margin:0;height:auto" tabindex="0" aria-label="Pseudocode to trace, read only"></pre></div></div>' +
    '<div class="lbBox"><h3><span>Data for this run</span></h3><div class="trData" id="trData"></div></div>' +
    '<details class="lbQ" id="trAsk"><summary id="trAskQ"></summary><p id="trAskA"></p></details>' +
    '</div><div class="lbCol">' +
    '<div class="lbBox"><h3><span>Trace table</span><span class="pill" id="trScore" hidden></span></h3>' +
    '<p class="small muted" style="margin:0" id="trRule"></p>' +
    '<div class="lbScroll" style="max-height:none"><table class="lbTable lbMono" id="trGrid"></table></div>' +
    '<div class="lbActions"><button class="btn gold sm" id="trCheck" type="button">Check my table</button><button class="btn sm" id="trHint" type="button">Show me row 1</button><button class="btn sm" id="trReveal" type="button">Show the full table</button><button class="btn sm" id="trClear" type="button">Clear my answers</button></div>' +
    '<div class="lbNote" id="trMsg" role="status" hidden></div><div class="lbNote gold" id="trTip" hidden></div></div>' +
    '<details class="lbQ"><summary>How the rows work</summary>' +
    '<p>Each row shows what changed during one pass of a loop. The row labelled <b>Start</b> is for the lines that run before the loop begins. <b>Pass 1</b>, <b>Pass 2</b> and so on are the passes of the loop.</p>' +
    '<p>With one loop inside another, <b>Pass 2.3</b> means the third pass of the inner loop during the second pass of the outer loop. A row labelled just <b>Pass 2</b> is for the lines of the outer loop that run before the inner loop starts.</p>' +
    '<p>After the last pass, stay on that row for whatever happens after the loop. If the box you need is already full, the value goes on the next row, which is labelled <b>End</b> or <b>(more)</b>.</p>' +
    '<p>Write a value only when a line gives the variable a value. A box for a value that has not changed can be left blank or can repeat the value above it. Quote marks round text are optional. An empty string is written as "".</p></details>' +
    '</div></div>';
  function q(id) { return host.querySelector('#' + id); }
  var grid = q('trGrid'), pick = q('trPick');
  if (!BANK.length) { host.innerHTML = '<div class="empty"><b>No drills for this level yet</b></div>'; return; }

  function isDone(id) { return best[id] === 100; }
  function options() {
    var v = pick.value;
    pick.innerHTML = BANK.map(function (d, i) { return '<option value="' + esc(d.id) + '">' + (i + 1) + '. ' + esc(d.title) + (isDone(d.id) ? ' ✓' : '') + '</option>'; }).join('');
    if (v) pick.value = v;
    var n = BANK.filter(function (d) { return isDone(d.id); }).length, p = q('trDone');
    p.textContent = n + ' of ' + BANK.length + ' done'; p.className = 'pill' + (n === BANK.length ? ' ok' : '');
  }
  function persist() { save('t:' + cur.id, JSON.stringify({ v: vals, h: Object.keys(hints).map(Number) })); }
  function inputAt(r, c) { return grid.querySelector('input[data-r="' + r + '"][data-c="' + c + '"]'); }
  function allHinted() { return T.rows.every(function (x, r) { return hints[r]; }); }
  function setActive(r) {
    active = Math.max(0, Math.min(T.rows.length - 1, r));
    Array.prototype.forEach.call(grid.querySelectorAll('tr[data-row]'), function (tr) { tr.classList.toggle('act', +tr.getAttribute('data-row') === active); });
    var b = q('trHint'); b.textContent = 'Show me row ' + (active + 1); b.disabled = !!hints[active];
    q('trReveal').disabled = allHinted();
  }
  function firstOpen() { for (var r = 0; r < T.rows.length; r++) if (!hints[r]) return r; return 0; }

  function dataBox() {
    var h = '', arrays = {}, order = [], scal = [];
    if (cur.inputs && cur.inputs.length) h += '<p>The values that are input, in order:</p><div class="trChips">' + cur.inputs.map(function (v, i) { return '<span><small>' + (i + 1) + '</small>' + esc(v) + '</span>'; }).join('') + '</div>';
    else h += '<p>This algorithm has no INPUT statements.</p>';
    T.given.forEach(function (g) {
      var m = /^(\w+)\[(\d+)(?:,(\d+))?\]$/.exec(g.name);
      if (!m) { scal.push(g); return; }
      if (!arrays[m[1]]) { arrays[m[1]] = { two: m[3] != null, cells: {}, r: [], c: [] }; order.push(m[1]); }
      var a = arrays[m[1]], i = +m[2], j = m[3] != null ? +m[3] : 0;
      a.cells[i + ',' + j] = g.value; if (a.r.indexOf(i) < 0) a.r.push(i); if (a.c.indexOf(j) < 0) a.c.push(j);
    });
    scal.forEach(function (g) { h += '<p><code>' + esc(g.name) + '</code> already holds the value <code>' + esc(quoted(g.value)) + '</code>.</p>'; });
    order.forEach(function (nm) {
      var a = arrays[nm], t = '';
      a.r.sort(function (x, y) { return x - y; }); a.c.sort(function (x, y) { return x - y; });
      if (a.two) {
        h += '<p>The 2D array <code>' + esc(nm) + '[' + a.r[0] + ':' + a.r[a.r.length - 1] + ', ' + a.c[0] + ':' + a.c[a.c.length - 1] + ']</code> already holds these values. The first index is the row.</p>';
        t = '<tr><th></th>' + a.c.map(function (j) { return '<th>Column ' + j + '</th>'; }).join('') + '</tr>' + a.r.map(function (i) { return '<tr><th>Row ' + i + '</th>' + a.c.map(function (j) { return '<td>' + esc(quoted(a.cells[i + ',' + j])) + '</td>'; }).join('') + '</tr>'; }).join('');
      } else {
        h += '<p>The array <code>' + esc(nm) + '[' + a.r[0] + ':' + a.r[a.r.length - 1] + ']</code> already holds these values:</p>';
        t = '<tr><th>Index</th>' + a.r.map(function (i) { return '<th>' + i + '</th>'; }).join('') + '</tr><tr><th>Value</th>' + a.r.map(function (i) { return '<td>' + esc(quoted(a.cells[i + ',0'])) + '</td>'; }).join('') + '</tr>';
      }
      h += '<div class="lbScroll"><table class="lbTable lbMono">' + t + '</table></div>';
    });
    q('trData').innerHTML = h;
  }

  function draw() {
    var n = T.cols.length, w = [], h, c;
    for (c = 0; c <= n; c++) w.push(c < n ? T.cols[c].length : 6);
    T.rows.forEach(function (row) { T.cols.forEach(function (nm, i) { if (row.cells[nm]) w[i] = Math.max(w[i], shown(row.cells[nm].v).length); }); if (row.out) w[n] = Math.max(w[n], row.out.v.length); });
    h = '<tr><th>Row</th>' + T.cols.map(function (nm) { return '<th>' + esc(nm) + '</th>'; }).join('') + '<th>OUTPUT</th></tr>';
    T.rows.forEach(function (row, r) {
      h += '<tr data-row="' + r + '"><td class="trLab"><b>' + (r + 1) + '</b>' + esc(row.label) + '<i></i></td>';
      for (c = 0; c <= n; c++) {
        var nm = c < n ? T.cols[c] : 'OUTPUT', cell = c < n ? row.cells[nm] : null, wd = 'style="min-width:calc(' + Math.min(30, Math.max(4, w[c] + 1)) + 'ch + 16px)"';
        if (cell && cell.given) h += '<td><input class="trIn given" readonly tabindex="-1" value="' + esc(shown(cell.v)) + '" aria-label="Row ' + (r + 1) + ', ' + esc(nm) + ', given" ' + wd + '></td>';
        else h += '<td><input class="trIn" type="text" data-r="' + r + '" data-c="' + c + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Row ' + (r + 1) + ' (' + esc(row.label) + '), ' + esc(nm) + '" ' + wd + '></td>';
      }
      h += '</tr>';
    });
    grid.innerHTML = h;
    T.rows.forEach(function (row, r) { for (c = 0; c <= n; c++) { var el = inputAt(r, c); if (el) { el.value = (vals[r] && vals[r][c]) || ''; if (hints[r]) { el.readOnly = true; el.classList.add('hint'); } } } });
  }
  function clearMarks() {
    res = null;
    Array.prototype.forEach.call(grid.querySelectorAll('.trIn'), function (el) { el.classList.remove('ok', 'bad'); el.removeAttribute('aria-invalid'); });
    Array.prototype.forEach.call(grid.querySelectorAll('.trLab i'), function (el) { el.textContent = ''; el.className = ''; });
    q('trScore').hidden = true; q('trMsg').hidden = true; q('trTip').hidden = true;
  }
  function fresh() { vals = T.rows.map(function () { var a = []; for (var c = 0; c <= T.cols.length; c++) a.push(''); return a; }); hints = {}; }

  function load(id) {
    cur = BANK.filter(function (d) { return d.id === id; })[0] || BANK[0];
    pick.value = cur.id; save('pick:' + lv, cur.id);
    q('trTopic').textContent = cur.topic;
    q('trGut').innerHTML = cur.code.map(function (x, i) { return '<span>' + (i + 1) + '</span>'; }).join('');
    q('trCode').innerHTML = cur.code.map(paint).join('\n');
    q('trAsk').open = false; q('trAskQ').textContent = 'Exam question: ' + cur.ask; q('trAskA').textContent = cur.answer;
    T = expected(cur, P);
    if (T.error) { grid.innerHTML = ''; q('trData').innerHTML = ''; var m = q('trMsg'); m.hidden = false; m.className = 'lbNote bad'; m.textContent = 'This algorithm could not be run. Please choose another one.'; T = { cols: [], rows: [], given: [] }; return; }
    fresh();
    try {
      var s = JSON.parse(read('t:' + cur.id) || 'null');
      if (s && s.v && s.v.length === T.rows.length && s.v[0].length === T.cols.length + 1) { vals = s.v.map(function (a) { return a.map(String); }); (s.h || []).forEach(function (r) { if (r < T.rows.length) hints[r] = 1; }); }
    } catch (e) {}
    q('trRule').innerHTML = 'Dry-run the code and fill in the boxes. ' + (T.rows.length > 1 ? 'Each row is one pass of a loop: the label shows which. ' : '') + (T.nested ? 'Pass 2.3 means the third pass of the inner loop during the second pass of the outer loop. ' : '') +
      'Leave a box blank if the value does not change.' + (T.rows[0] && T.rows.some(function (r) { return Object.keys(r.cells).some(function (k) { return r.cells[k].given; }); }) ? ' The boxes with a dashed edge are given.' : '');
    dataBox(); draw(); clearMarks(); setActive(firstOpen());
  }

  function check() {
    res = mark(T, vals, function (r) { return !!hints[r]; });
    var n = T.cols.length, typed = 0;
    T.rows.forEach(function (row, r) {
      var badN = 0, any = false;
      for (var c = 0; c <= n; c++) {
        var el = inputAt(r, c), st = res.cells[r][c]; if (!el) continue;
        if (!hints[r] && el.value.trim()) typed++;
        el.classList.toggle('ok', st === 'ok' && el.value.trim() !== ''); el.classList.toggle('bad', st === 'bad');
        if (st === 'bad') { el.setAttribute('aria-invalid', 'true'); badN++; } else el.removeAttribute('aria-invalid');
        if (st) any = true;
      }
      var tag = grid.querySelector('tr[data-row="' + r + '"] .trLab i');
      tag.textContent = hints[r] ? '' : badN ? '✗ ' + badN : any ? '✓' : ''; tag.className = badN ? 'bad' : 'ok';
    });
    var msg = q('trMsg'), pill = q('trScore'), hn = Object.keys(hints).length, pct = res.counted ? Math.round(100 * res.correct / res.counted) : 0;
    msg.hidden = false;
    if (allHinted()) { msg.className = 'lbNote'; msg.textContent = 'The whole table is on show, so there is nothing to mark. Press "Clear my answers" to try it yourself.'; pill.hidden = true; return; }
    if (!typed) { msg.className = 'lbNote gold'; msg.textContent = 'The table is still empty. Dry-run the code and type the values into the boxes, then check again.'; pill.hidden = true; return; }
    pill.hidden = false; pill.textContent = res.correct + ' of ' + res.counted + ' · ' + pct + '%'; pill.className = 'pill ' + (pct === 100 ? 'ok' : 'gold');
    if (pct === 100) {
      msg.className = 'lbNote ok';
      msg.innerHTML = '<b>Score: ' + res.correct + ' of ' + res.counted + ' (100%).</b> Every box is correct.' + (hn ? ' ' + hn + ' row' + (hn === 1 ? ' was' : 's were') + ' shown to you and not marked. Try another algorithm without help.' : ' Now try the exam question under the code.');
      if ((best[cur.id] || 0) < 100) { best[cur.id] = 100; save('best', JSON.stringify(best)); options(); }
    } else {
      var f = res.first, row = T.rows[f.r], nm = f.c < n ? T.cols[f.c] : 'OUTPUT', where = 'Row ' + (f.r + 1) + ' (' + row.label + '), ' + nm + ': ', why;
      if (f.kind === 'missing') why = f.c < n ? 'this box is empty, but line ' + f.line + ' gives ' + nm + ' a new value in this row.' : 'this box is empty, but line ' + f.line + ' outputs something in this row.';
      else if (f.kind === 'wrong') why = f.c < n ? 'work out line ' + f.line + ' again, using the newest value of each variable.' : 'check what line ' + f.line + ' outputs. Write it exactly as it would appear on the screen.';
      else if (f.kind === 'nochange') why = 'no line changes ' + nm + ' in this row. Leave the box blank or copy down the value above.';
      else if (f.kind === 'novalue') why = nm + ' has not been given a value yet at this point. Leave the box blank.';
      else why = 'nothing is output in this row. Leave the box blank.';
      msg.className = 'lbNote ' + (pct >= 50 ? 'gold' : 'bad');
      msg.innerHTML = '<b>Score: ' + res.correct + ' of ' + res.counted + ' (' + pct + '%).</b> Red boxes are wrong or missing. First one to fix: ' + esc(where + why);
      if ((best[cur.id] || 0) < pct) { best[cur.id] = pct; save('best', JSON.stringify(best)); }
    }
    var tip = q('trTip'); tip.hidden = !cur.tip; tip.textContent = cur.tip ? 'Examiner tip: ' + cur.tip : '';
  }

  function showRow(r) {
    var n = T.cols.length, row = T.rows[r];
    for (var c = 0; c <= n; c++) {
      var el = inputAt(r, c); if (!el) continue;
      var e = c < n ? row.cells[T.cols[c]] : row.out;
      vals[r][c] = e ? shown(e.v) : ''; el.value = vals[r][c]; el.readOnly = true; el.classList.remove('ok', 'bad'); el.classList.add('hint'); el.removeAttribute('aria-invalid');
    }
    hints[r] = 1;
    var tag = grid.querySelector('tr[data-row="' + r + '"] .trLab i'); tag.textContent = ''; tag.className = '';
  }

  grid.addEventListener('input', function (e) {
    var el = e.target; if (!el.hasAttribute || !el.hasAttribute('data-r')) return;
    var r = +el.getAttribute('data-r'), c = +el.getAttribute('data-c');
    vals[r][c] = el.value; el.classList.remove('ok', 'bad'); el.removeAttribute('aria-invalid'); persist();
  });
  grid.addEventListener('focusin', function (e) { var el = e.target; if (el.hasAttribute && el.hasAttribute('data-r')) setActive(+el.getAttribute('data-r')); });
  grid.addEventListener('keydown', function (e) {
    var el = e.target; if (!el.hasAttribute || !el.hasAttribute('data-r')) return;
    var dir = e.key === 'ArrowDown' || e.key === 'Enter' ? 1 : e.key === 'ArrowUp' ? -1 : 0; if (!dir) return;
    var nx = inputAt(+el.getAttribute('data-r') + dir, +el.getAttribute('data-c'));
    if (nx) { e.preventDefault(); nx.focus(); nx.select(); }
  });
  pick.addEventListener('change', function () { load(this.value); });
  q('trCheck').addEventListener('click', check);
  q('trHint').addEventListener('click', function () {
    if (hints[active]) return;
    var r = active; showRow(r); persist();
    var msg = q('trMsg'); msg.hidden = false; msg.className = 'lbNote gold';
    msg.textContent = 'Row ' + (r + 1) + ' (' + T.rows[r].label + ') is filled in for you and will not be marked. Read it against the code, then carry on with the next row.';
    var nx = r; for (var i = r + 1; i < T.rows.length; i++) if (!hints[i]) { nx = i; break; }
    setActive(nx); var el = nx !== r && grid.querySelector('input[data-r="' + nx + '"]:not([readonly])'); if (el) el.focus();
  });
  q('trReveal').addEventListener('click', function () {
    clearMarks(); T.rows.forEach(function (x, r) { showRow(r); }); persist(); setActive(0);
    var msg = q('trMsg'); msg.hidden = false; msg.className = 'lbNote gold';
    msg.textContent = 'This is the full trace table. Follow each row against the code, then press "Clear my answers" and try it again without help.';
    var tip = q('trTip'); tip.hidden = !cur.tip; tip.textContent = cur.tip ? 'Examiner tip: ' + cur.tip : '';
  });
  function wipe() { fresh(); persist(); draw(); clearMarks(); setActive(0); }
  q('trClear').addEventListener('click', wipe);
  resetNow = wipe;

  options();
  var want = read('pick:' + lv);
  load(BANK.some(function (d) { return d.id === want; }) ? want : BANK[0].id);
}
})();
