/* EduVerse lab: Pseudocode lab (Computer Science 2210 / 0478 / 9618).
   An editor that runs Cambridge-style pseudocode (labs/pseudo.js), checks it against test data and draws the trace table.
   Tasks are in labs/cs-tasks.js. In "own question" mode (ctx.own) there is no task list: the question sits in the paper pane. */
(function () {
"use strict";
var EV = window.EV, esc = EV.esc, L = window.EVLab;

L.add({
  id: 'cs-pseudocode',
  title: 'Pseudocode lab',
  papers: { o: 'Paper 2: Algorithms, Programming and Logic', a: 'Paper 2: Fundamental Problem-solving and Programming Skills' },
  mount: function (host, ctx) {
    var alive = true;
    host.innerHTML = '<div class="empty"><b>Loading the editor…</b></div>';
    Promise.all([L.script('pseudo'), L.script('cs-tasks')]).then(function () { if (alive) build(host, ctx); }, function () { host.innerHTML = '<div class="empty"><b>The editor could not be loaded</b><span>Check your internet connection and open the lab again.</span></div>'; });
    return function () { alive = false; };
  }
});

function build(host, ctx) {
  var P = window.PSEUDO, own = !!ctx.own;
  var TASKS = own ? [{ id: 'own-' + ctx.level, title: 'Your own question', tag: ctx.course, q: '', inputs: '', code: '// Write your answer here\n', tests: null, model: null }]
    : L.CS_TASKS.filter(function (t) { return t.lv.indexOf(ctx.level) >= 0; });
  var cur = TASKS[0], errLine = 0;
  function sk(k) { return 'ev_lab_cs:' + k; }
  function save(k, v) { try { localStorage.setItem(sk(k), v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(sk(k)); } catch (e) { return null; } }

  host.innerHTML = '<div class="lbBench"><div class="lbCol">' +
    (own ? '' : '<div class="lbBox"><h3><span>Task</span><span class="row" style="gap:6px"><span class="pill" id="pcTag"></span><span class="pill gold" id="pcMarks" hidden></span></span></h3><label class="lbCtl"><span>Choose a task</span><select id="pcTask"></select></label><p id="pcQ" style="white-space:pre-wrap;margin:0;font-size:.92rem"></p><div id="pcLock" hidden></div></div>') +
    '<div class="lbBox"><h3><span>Your answer</span><span class="row" style="gap:6px"><button class="btn sm" id="pcArrow" type="button" title="Insert the assignment arrow">Insert ←</button><button class="btn sm" id="pcReset" type="button">Start again</button></span></h3>' +
    '<div class="lbEd"><pre class="lbGut" id="pcGut" aria-hidden="true"></pre><textarea class="lbCode" id="pcCode" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Pseudocode editor"></textarea></div>' +
    '<p class="small muted" style="margin:0">Typing <code>&lt;-</code> turns into ← automatically. Keywords go in capitals. Ctrl + Enter runs the code.</p>' +
    '<div class="lbActions"><button class="btn gold sm" id="pcRun" type="button">▶ Run</button><button class="btn sm" id="pcCheck" type="button">Check my answer</button></div><div class="lbNote bad" id="pcErr" hidden></div></div>' +
    '<details class="lbQ" id="pcModel" hidden><summary>Show a model answer</summary><pre class="lbPre" id="pcModelCode" style="margin:10px 0"></pre><button class="btn sm" id="pcUse" type="button">Load it into the editor</button><p id="pcTip"></p></details>' +
    '</div><div class="lbCol">' +
    '<div class="lbBox"><h3><span>Inputs</span></h3><p class="small muted" style="margin:0">Test data for INPUT statements, one value per line.</p><textarea class="lbNotes lbMono" id="pcIn" rows="5" spellcheck="false" style="min-height:0"></textarea></div>' +
    '<div class="lbBox"><h3><span>Output</span></h3><div class="lbCon" id="pcCon" aria-live="polite"></div></div>' +
    '<div class="lbBox" id="pcTestBox" hidden><h3><span>Test results</span><span class="pill" id="pcSum"></span></h3><div id="pcTests" style="display:grid;gap:8px"></div></div>' +
    '<div class="lbBox"><h3><span>Trace table</span><span class="small muted" id="pcTraceN"></span></h3><div class="lbScroll"><table class="lbTable lbMono" id="pcTrace"></table></div></div>' +
    '</div></div>';
  function q(id) { return host.querySelector('#' + id); }
  var ed = q('pcCode'), gut = q('pcGut'), inp = q('pcIn');

  function gutter() { var n = ed.value.split('\n').length, h = ''; for (var i = 1; i <= n; i++) h += '<span' + (i === errLine ? ' class="err"' : '') + '>' + i + '</span>'; gut.innerHTML = h; gut.scrollTop = ed.scrollTop; }
  function locked(t) { return !own && !t.free && !ctx.hasPass; }
  function load(id, fresh) {
    cur = TASKS.filter(function (t) { return t.id === id; })[0] || TASKS[0];
    if (!own) {
      q('pcTask').value = cur.id; q('pcTag').textContent = cur.tag; q('pcMarks').hidden = !cur.marks; q('pcMarks').textContent = cur.marks ? cur.marks + ' marks' : '';
      q('pcQ').textContent = cur.q; var lk = q('pcLock'); lk.hidden = !locked(cur);
      lk.innerHTML = locked(cur) ? '<div class="lbNote gold">🔒 You can read this task. Running and checking it needs a Lab Pass. <a href="#store-labs">See the Lab Pass</a></div>' : '';
    }
    var d = fresh ? null : read('code:' + cur.id);
    ed.value = d != null ? d : cur.code; inp.value = (fresh ? null : read('in:' + cur.id)) || cur.inputs;
    q('pcCheck').hidden = !cur.tests; q('pcModel').hidden = !cur.model || locked(cur); q('pcModel').open = false;
    if (cur.model) { q('pcModelCode').textContent = cur.model; q('pcTip').textContent = cur.tip || ''; }
    q('pcRun').disabled = q('pcCheck').disabled = locked(cur);
    q('pcTestBox').hidden = true; errLine = 0; q('pcErr').hidden = true; gutter(); save('task:' + ctx.level, cur.id);
    if (cur.id === 'free') runNow(); else { q('pcCon').innerHTML = '<span class="none">Press Run to see the output here.</span>'; trace([]); }
  }
  function inputsList(text) { var v = text.replace(/\r/g, ''); if (!v.trim()) return []; var a = v.split('\n'); if (a[a.length - 1] === '') a.pop(); return a; }
  function trace(tr) {
    var cols = [], seen = {}, hasOut = false, T = q('pcTrace');
    tr.forEach(function (e) { if (e.name && !seen[e.name]) { seen[e.name] = 1; cols.push(e.name); } if (e.out != null) hasOut = true; });
    if (!tr.length) { T.innerHTML = '<tr><td class="muted" style="white-space:normal;font-family:var(--body)">The table fills in when a program stores a value or outputs something.</td></tr>'; q('pcTraceN').textContent = ''; return; }
    var h = '<tr><th>Line</th>' + cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + (hasOut ? '<th>OUTPUT</th>' : '') + '</tr>';
    tr.slice(0, 250).forEach(function (e) { h += '<tr><td>' + e.line + '</td>' + cols.map(function (c) { return '<td>' + (e.name === c ? esc(e.value) : '') + '</td>'; }).join('') + (hasOut ? '<td>' + (e.out != null ? esc(e.out) : '') + '</td>' : '') + '</tr>'; });
    T.innerHTML = h; q('pcTraceN').textContent = tr.length > 250 ? 'First 250 of ' + tr.length + ' steps' : tr.length + ' step' + (tr.length === 1 ? '' : 's');
  }
  function showErr(e) { errLine = e ? e.line : 0; gutter(); var b = q('pcErr'); b.hidden = !e; if (e) { b.innerHTML = (e.line ? '<b>Line ' + e.line + ':</b> ' : '') + esc(e.msg); if (e.line) ed.scrollTop = Math.max(0, (e.line - 4) * 20.8); } }
  function runNow() {
    if (locked(cur)) return null;
    var r = P.run(ed.value, inputsList(inp.value)), h = '';
    r.output.forEach(function (o) { h += o.k === 'in' ? '<div class="in">› ' + esc(o.text) + '</div>' : '<div>' + (esc(o.text) || '&nbsp;') + '</div>'; });
    if (!r.output.length) h = '<span class="none">' + (r.error ? 'The program stopped before any output. See the message under the editor.' : 'The program ran without errors, but it did not OUTPUT anything.') + '</span>';
    q('pcCon').innerHTML = h; trace(r.trace); showErr(r.error); return r;
  }
  function checkNow() {
    if (locked(cur) || !cur.tests) return;
    var pass = 0, h = '';
    cur.tests.forEach(function (t) {
      var r = P.run(ed.value, t.inputs), ok = !r.error && P.matches(r, t.expect); if (ok) pass++;
      var got = r.output.filter(function (o) { return o.k === 'out'; }).map(function (o) { return o.text; }).join(' / ') || 'nothing';
      h += '<div class="lbTest ' + (ok ? 'pass' : 'fail') + '"><div><b>' + (ok ? 'Passed' : 'Not yet') + ':</b> ' + esc(t.name) + '</div><div class="muted">Inputs: <code>' + esc(t.inputs.join(', ')) + '</code></div>' +
        (ok ? '' : '<div>Expected the output to include <code>' + t.expect.map(esc).join('</code> then <code>') + '</code>.</div><div class="muted">' + (r.error ? 'It stopped with an error' + (r.error.line ? ' on line ' + r.error.line : '') + ': ' + esc(r.error.msg) : 'Your output: <code>' + esc(got) + '</code>') + '</div>') + '</div>';
    });
    q('pcTests').innerHTML = h; q('pcTestBox').hidden = false;
    var s = q('pcSum'); s.textContent = pass + ' of ' + cur.tests.length + ' passed'; s.className = 'pill ' + (pass === cur.tests.length ? 'ok' : 'gold');
    runNow();
  }
  function insert(text) { var a = ed.selectionStart, b = ed.selectionEnd; ed.value = ed.value.slice(0, a) + text + ed.value.slice(b); ed.selectionStart = ed.selectionEnd = a + text.length; changed(); }
  function changed() { if (errLine) { errLine = 0; q('pcErr').hidden = true; } gutter(); save('code:' + cur.id, ed.value); }
  ed.addEventListener('input', function () { var p = ed.selectionStart, v = ed.value; if (v.indexOf('<-') >= 0) { var n = (v.slice(0, p).match(/<-/g) || []).length; ed.value = v.replace(/<-/g, '←'); ed.selectionStart = ed.selectionEnd = p - n; } changed(); });
  ed.addEventListener('scroll', function () { gut.scrollTop = ed.scrollTop; });
  ed.addEventListener('keydown', function (e) {
    if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); insert('    '); }
    else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); runNow(); }
    else if (e.key === 'Enter') { var ls = ed.value.lastIndexOf('\n', ed.selectionStart - 1) + 1, ind = /^[ \t]*/.exec(ed.value.slice(ls, ed.selectionStart))[0]; e.preventDefault(); insert('\n' + ind); }
  });
  inp.addEventListener('input', function () { save('in:' + cur.id, inp.value); });
  q('pcRun').addEventListener('click', runNow);
  q('pcCheck').addEventListener('click', checkNow);
  q('pcArrow').addEventListener('click', function () { ed.focus(); insert('← '); });
  q('pcReset').addEventListener('click', function () { load(cur.id, true); save('code:' + cur.id, ed.value); save('in:' + cur.id, inp.value); });
  q('pcUse').addEventListener('click', function () { ed.value = cur.model; changed(); checkNow(); });
  if (!own) {
    q('pcTask').innerHTML = TASKS.map(function (t) { return '<option value="' + esc(t.id) + '">' + esc(t.title) + (locked(t) ? ' 🔒' : '') + '</option>'; }).join('');
    q('pcTask').addEventListener('change', function () { load(this.value); });
  }
  var want = read('task:' + ctx.level);
  load(TASKS.some(function (t) { return t.id === want; }) ? want : TASKS[0].id);
}
})();
