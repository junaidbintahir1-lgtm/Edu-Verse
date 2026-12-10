/* EduVerse lab: Python workspace (Computer Science 2210 / 0478 Paper 2 and 9618 Paper 4).
   Runs real Python 3 in the browser with Skulpt (MIT licence), which is kept in labs/vendor/ so nothing is fetched from another site.
   The engine is EVLab.PY: run(code, { inputs, files, limit }) gives a promise of { output, error, files }.
   Tasks are in labs/cs-python-tasks.js. */
(function () {
"use strict";
var root = typeof window !== 'undefined' ? window : globalThis;
var EV = root.EV, esc = EV.esc, L = root.EVLab;
var live = null;

L.add({
  id: 'cs-python',
  title: 'Python workspace',
  papers: { o: 'Paper 2: Algorithms, Programming and Logic', a: 'Paper 4: Practical' },
  mount: function (host, ctx) {
    var alive = true, un = null;
    host.innerHTML = '<div class="empty"><b>Loading the workspace…</b></div>';
    L.script('cs-python-tasks').then(function () { if (alive) un = build(host, ctx); }, function () { host.innerHTML = '<div class="empty"><b>The workspace could not be loaded</b><span>Check your internet connection and open the lab again.</span></div>'; });
    return function () { alive = false; if (un) un(); };
  },
  reset: function () { if (live) live.reset(); }
});

/* ================= the Python engine ================= */
var RUN_LIMIT = 5000, TEST_LIMIT = 3000, MAX_OUT = 20000, MAX_FILE = 20000, MAX_FILES = 12;
var BLOCKED = /^src\/lib\/(document|image|urllib|urllib2|httplib|webgl|processing|turtle|webbrowser|antigravity|socket)(\/|\.)/;
var patched = false, FNF = null, queue = Promise.resolve();
function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
function copy(o) { var r = {}, k; for (k in (o || {})) if (own(o, k)) r[k] = String(o[k]); return r; }

function ready() {
  if (root.Sk && root.Sk.builtinFiles) { patch(); return Promise.resolve(); }
  return L.script('vendor/skulpt.min').then(function () { return L.script('vendor/skulpt-stdlib'); }).then(function () { if (!root.Sk || !root.Sk.builtinFiles) throw new Error('load'); patch(); });
}

/* Text files live in memory only. Skulpt's own file object reads from the page, so the methods are replaced here. */
function patch() {
  if (patched) return; patched = true;
  var Sk = root.Sk, B = Sk.builtin, proto = B.file.prototype;
  FNF = Sk.abstr.buildNativeClass('FileNotFoundError', { constructor: function FileNotFoundError() { B.IOError.apply(this, arguments); }, base: B.IOError });
  function reading(f) {
    if (f.closed) throw new B.ValueError('I/O operation on closed file');
    if (f.evMode !== 'r') throw new B.IOError('File not open for reading');
  }
  function line(f) {
    var d = f.data$, p = f.pos$; if (p >= d.length) return '';
    var e = d.indexOf('\n', p); e = e < 0 ? d.length : e + 1; f.pos$ = e; return d.slice(p, e);
  }
  function put(f, s) {
    if (f.closed) throw new B.ValueError('I/O operation on closed file');
    if (f.evMode === 'r') throw new B.IOError('File not open for writing');
    if (!(s instanceof B.str)) throw new B.TypeError('write() argument must be str, not ' + Sk.abstr.typeName(s));
    var st = f.evRun, v = st.files[f.name] + s.v;
    if (v.length > MAX_FILE) throw new B.IOError('File too large: this workspace keeps at most ' + MAX_FILE + ' characters in a file');
    st.files[f.name] = v; st.wrote[f.name] = 1; return s.v.length;
  }
  proto.read = new B.func(function read(self, size) {
    if (self.fileno === 0) return B.file.$readline(self, null, '');
    reading(self);
    var d = self.data$, n = size === undefined || size === B.none.none$ ? -1 : Sk.ffi.remapToJs(size), p = self.pos$;
    var e = n < 0 ? d.length : Math.min(d.length, p + n); self.pos$ = e; return new B.str(d.slice(p, e));
  });
  proto.readline = new B.func(function readline(self) {
    if (self.fileno === 0) return B.file.$readline(self, null, '');
    reading(self); return new B.str(line(self));
  });
  proto.readlines = new B.func(function readlines(self) {
    reading(self); var a = [], s; while ((s = line(self)) !== '') a.push(new B.str(s)); return new B.list(a);
  });
  proto.tp$iter = function () {
    var f = this, it = { tp$iter: function () { return it; }, tp$iternext: function () { reading(f); var s = line(f); return s === '' ? undefined : new B.str(s); } };
    return it;
  };
  var oldWrite = proto.write;
  proto.write = new B.func(function write(self, s) {
    if (self.fileno < 10 || !self.evRun) return Sk.misceval.callsimArray(oldWrite, [self, s]);
    return new B.int_(put(self, s));
  });
  proto.writelines = new B.func(function writelines(self, seq) {
    Sk.misceval.iterFor(Sk.abstr.iter(seq), function (s) { put(self, s); }); return B.none.none$;
  });
}

function pyOpen(st) {
  var Sk = root.Sk, B = Sk.builtin;
  var fn = function open(name, mode) {
    Sk.builtin.pyCheckArgsLen('open', arguments.length, 1, 3);
    var n = Sk.ffi.remapToJs(name), m = mode === undefined ? 'r' : Sk.ffi.remapToJs(mode);
    if (typeof n !== 'string') throw new B.TypeError('open() needs the file name as a string');
    m = String(m).replace(/t/g, '');
    if (m !== 'r' && m !== 'w' && m !== 'a') throw new B.ValueError("invalid mode: '" + m + "' (this workspace supports 'r', 'w' and 'a')");
    n = n.replace(/^\.\//, '');
    if (!/^[A-Za-z0-9_][A-Za-z0-9_ .-]{0,39}$/.test(n)) throw new B.IOError("[Errno 22] Invalid file name: '" + n + "'");
    var has = own(st.files, n);
    if (m === 'r' && !has) throw new FNF("[Errno 2] No such file or directory: '" + n + "'");
    if (!has && Object.keys(st.files).length >= MAX_FILES) throw new B.IOError('Too many files: this workspace keeps at most ' + MAX_FILES + ' files');
    if (m === 'w' || !has) { st.files[n] = ''; st.wrote[n] = 1; }
    var f = Object.create(B.file.prototype);
    f.mode = new B.str(m); f.evMode = m; f.name = n; f.closed = false; f.fileno = 10; f.data$ = st.files[n]; f.pos$ = 0; f.lineList = []; f.currentLine = 0; f.evRun = st;
    return f;
  };
  fn.co_varnames = ['file', 'mode', 'buffering'];
  fn.$defaults = [new B.str('r'), new B.int_(-1)];
  return new B.func(fn);
}

function tbLines(e) { var t = (e && e.traceback) || [], a = []; for (var i = 0; i < t.length; i++) if (t[i] && t[i].lineno) a.push(t[i].lineno); return a; }
function suspLine(s) { var n = 0, g = 0; while (s && g++ < 5000) { if (s.$lineno) n = s.$lineno; s = s.child; } return n; }

/* Runs one program. Never rejects: problems come back as result.error = { type, line, msg, raw, from }. */
function exec(code, o) {
  var Sk = root.Sk; o = o || {};
  var st = { out: [], chars: 0, inputs: (o.inputs || []).map(String), used: 0, files: copy(o.files), wrote: {}, kill: null, done: false, t0: Date.now(), limit: o.limit || RUN_LIMIT, timer: 0 };
  code = String(code).replace(/\r\n?/g, '\n'); if (code.slice(-1) !== '\n') code += '\n';
  function push(k, text) { var a = st.out, z = a[a.length - 1]; if (k === 'out' && z && z.k === 'out') z.text += text; else a.push({ k: k, text: text }); }
  return new Promise(function (resolve) {
    function finish(err) {
      if (st.done) return; st.done = true; clearTimeout(st.timer);
      resolve({ output: st.out, error: err || null, files: st.files, changed: Object.keys(st.wrote), ms: Date.now() - st.t0, inputsLeft: st.inputs.length });
    }
    function killed(line) {
      var k = st.kill, secs = Math.round(st.limit / 100) / 10, at = line ? ' It was on line ' + line + ' when it was stopped.' : '';
      if (k === 'input') return { type: 'EOFError', line: line, msg: 'The program asked for more input than the Inputs box holds. ' + (st.used ? 'It used ' + (st.used === 1 ? 'the 1 value' : 'all ' + st.used + ' values') + ' and then asked again' : 'The Inputs box is empty') + (line ? ' (line ' + line + ')' : '') + '. Add another value to the Inputs box, one per line, or check that your loop stops when it should.', raw: 'EOFError: EOF when reading a line' };
      if (k === 'output') return { type: 'OutputLimit', line: line, msg: 'The program was stopped because it printed more than ' + MAX_OUT + ' characters. This usually means a loop that never ends.' + at, raw: 'Stopped by the workspace: output limit' };
      if (k === 'stop') return { type: 'Stopped', line: line, msg: 'You stopped the program.' + at, raw: 'KeyboardInterrupt' };
      return { type: 'TimeLimit', line: line, msg: 'The program was stopped because it ran for more than ' + secs + ' seconds. It is probably stuck in a loop that never ends. Check that the loop condition can become false, for example that the counter changes inside a while loop.' + at, raw: 'Stopped by the workspace: time limit of ' + secs + ' s' };
    }
    function never() { return new Promise(function () {}); }
    function handler(susp) {
      if (st.done) return never();
      if (!st.kill && Date.now() - st.t0 > st.limit) st.kill = 'time';
      if (st.kill) { finish(killed(suspLine(susp))); return never(); }
      var t = susp.data && susp.data.type;
      if (t === 'Sk.yield') {
        if (o.onTick) o.onTick(st.out);
        return new Promise(function (ok, no) { setTimeout(function () { if (st.done) return; try { ok(susp.resume()); } catch (e) { no(e); } }, 0); });
      }
      if (t === 'Sk.promise') {
        return new Promise(function (ok, no) {
          susp.data.promise.then(function (x) { if (st.done) return; susp.data.result = x; try { ok(susp.resume()); } catch (e) { no(e); } },
            function (e) { if (st.done) return; susp.data.error = e; try { ok(susp.resume()); } catch (e2) { no(e2); } });
        });
      }
      return null;
    }
    if (o.handle) o.handle.stop = function () { if (st.done) return; st.kill = 'stop'; finish(killed(0)); };
    st.timer = setTimeout(function () { if (!st.done) { st.kill = st.kill || 'time'; finish(killed(0)); } }, st.limit + 400);
    try {
      Sk.configure({
        __future__: Sk.python3, inputfunTakesPrompt: true, execLimit: st.limit + 2500, yieldLimit: 60,
        output: function (t) {
          if (st.done) return;
          st.chars += t.length;
          if (st.chars > MAX_OUT) { if (!st.kill) { st.kill = 'output'; Sk.lastYield = 0; } return; }
          push('out', t);
        },
        read: function (x) {
          var f = Sk.builtinFiles && Sk.builtinFiles.files;
          if (!f || f[x] === undefined || BLOCKED.test(x)) throw "File not found: '" + x + "'";
          return f[x];
        },
        inputfun: function (prompt) {
          prompt = prompt == null ? '' : String(prompt);
          if (prompt) push('ask', prompt);
          if (!st.inputs.length) { st.kill = st.kill || 'input'; Sk.lastYield = 0; return never(); }
          var v = st.inputs.shift(); st.used++; push('in', v); return v;
        }
      });
      Sk.builtins.open = pyOpen(st);
      Sk.builtins.FileNotFoundError = FNF;
      if (!Sk.builtins.OSError) Sk.builtins.OSError = Sk.builtin.IOError;
      Sk.misceval.asyncToPromise(function () { return Sk.importMainWithBody('<stdin>', false, code, true); }, { '*': handler })
        .then(function () { finish(st.kill ? killed(0) : null); }, function (e) { finish(st.kill ? killed(tbLines(e)[0] || 0) : explain(e, code, st.limit)); });
    } catch (e) { finish(explain(e, code, st.limit)); }
  });
}
function run(code, o) {
  var p = queue.then(function () { return ready(); }).then(function () { return exec(code, o); });
  queue = p.then(function () {}, function () {});
  return p;
}

/* ---------- reading the source, to explain syntax errors that Skulpt only calls "bad input" ---------- */
var OPEN = { '(': ')', '[': ']', '{': '}' }, CLOSE = { ')': '(', ']': '[', '}': '{' };
function scan(code) {
  var raw = code.split('\n'), lines = [], stack = [], triple = null, tripleLine = 0, badStr = 0, badClose = null, cont = false;
  for (var i = 0; i < raw.length; i++) {
    var s = raw[i], clean = '', startDepth = stack.length, startTriple = !!triple, wasCont = cont, j = 0;
    cont = false;
    while (j < s.length) {
      var c = s[j];
      if (triple) { var e = s.indexOf(triple, j); if (e < 0) { j = s.length; } else { j = e + 3; triple = null; clean += '""'; } continue; }
      if (c === '#') break;
      if (c === '"' || c === "'") {
        if (s.substr(j, 3) === c + c + c) { triple = c + c + c; tripleLine = i + 1; j += 3; continue; }
        var k = j + 1, closed = false;
        while (k < s.length) { if (s[k] === '\\') { k += 2; continue; } if (s[k] === c) { closed = true; break; } k++; }
        if (!closed) { if (!badStr) badStr = i + 1; clean += '""'; j = s.length; break; }
        clean += '""'; j = k + 1; continue;
      }
      if (OPEN[c]) stack.push({ ch: c, line: i + 1 });
      else if (CLOSE[c]) {
        var top = stack[stack.length - 1];
        if (!top || top.ch !== CLOSE[c]) { if (!badClose) badClose = { line: i + 1, ch: c, open: top || null }; if (top) stack.pop(); }
        else stack.pop();
      }
      clean += c; j++;
    }
    if (!triple && /\\\s*$/.test(clean)) { cont = true; clean = clean.replace(/\\\s*$/, ''); }
    var ind = /^[ \t]*/.exec(s)[0], w = 0;
    for (var q = 0; q < ind.length; q++) w = ind[q] === '\t' ? (Math.floor(w / 8) + 1) * 8 : w + 1;
    lines.push({ n: i + 1, clean: clean, indent: w, tabs: ind.indexOf('\t') >= 0, spaces: ind.indexOf(' ') >= 0, joined: startDepth > 0 || startTriple || wasCont, blank: !clean.trim() });
  }
  var logical = [], cur = null;
  lines.forEach(function (l) {
    if (l.joined && cur) { cur.text += ' ' + l.clean.trim(); cur.end = l.n; return; }
    if (l.blank) return;
    cur = { n: l.n, end: l.n, indent: l.indent, text: l.clean.trim(), tabs: l.tabs, spaces: l.spaces }; logical.push(cur);
  });
  return { logical: logical, open: stack, triple: triple ? tripleLine : 0, badStr: badStr, badClose: badClose };
}
function flat(t) { var d = 0, r = ''; for (var i = 0; i < t.length; i++) { var c = t[i]; if (OPEN[c]) d++; else if (CLOSE[c]) d--; else if (d === 0) r += c; } return r; }
function topColon(t) { var d = 0; for (var i = 0; i < t.length; i++) { var c = t[i]; if (OPEN[c]) d++; else if (CLOSE[c]) d--; else if (c === ':' && d === 0) return i; } return -1; }
var HEADS = /^(if|elif|else|for|while|def|class|try|except|finally|with)\b/;
var KEYWORDS = ['if', 'elif', 'else', 'for', 'while', 'def', 'class', 'try', 'except', 'finally', 'with', 'return', 'import', 'from', 'pass', 'break', 'continue', 'and', 'or', 'not', 'in', 'is', 'global', 'print', 'input'];
var PSEUDO = { OUTPUT: 'In Python, use print(...) to show a value.', INPUT: 'In Python, use a line such as Name = input("Enter a name: ").', DECLARE: 'Python does not declare variables: give the variable its first value instead.', ENDIF: 'Python has no ENDIF. A block ends where the indentation stops.', ENDWHILE: 'Python has no ENDWHILE. A block ends where the indentation stops.', NEXT: 'Python has no NEXT. The loop ends where the indentation stops.', ENDFUNCTION: 'Python has no ENDFUNCTION. The function ends where the indentation stops.', ENDPROCEDURE: 'Python has no ENDPROCEDURE. The procedure ends where the indentation stops.', REPEAT: 'Python has no REPEAT ... UNTIL loop. Use a while loop.', UNTIL: 'Python has no REPEAT ... UNTIL loop. Use a while loop.', PROCEDURE: 'In Python, a procedure starts with def, for example def ShowTotal(Total):', FUNCTION: 'In Python, a function starts with def, for example def Area(Length, Width):', THEN: 'Python does not use THEN. End the if line with a colon.', CASE: 'Python has no CASE statement here. Use if, elif and else.', ENDCASE: 'Python has no CASE statement here. Use if, elif and else.' };

function diagnose(code, errLine, skMsg) {
  var S = scan(code), lim = errLine || 1e9, i, l;
  if (S.badStr && S.badStr <= lim) return { line: S.badStr, py: 'SyntaxError: unterminated string literal', msg: 'The quote marks on line ' + S.badStr + ' do not pair up: a string is opened but never closed. Add the missing quote mark. If the text itself contains an apostrophe, put the text inside double quotes.' };
  if (S.triple) return { line: S.triple, py: 'SyntaxError: unterminated triple-quoted string literal', msg: 'The triple-quoted string that starts on line ' + S.triple + ' is never closed. Add the three closing quote marks.' };
  if (S.badClose && S.badClose.line <= lim) {
    var b = S.badClose;
    return b.open ? { line: b.line, py: "SyntaxError: closing parenthesis '" + b.ch + "' does not match opening parenthesis '" + b.open.ch + "'", msg: 'The brackets do not match on line ' + b.line + ': a ' + b.open.ch + ' ' + (b.open.line === b.line ? '' : 'opened on line ' + b.open.line + ' ') + 'is closed with a ' + b.ch + '. Each bracket must be closed by its own partner: ( ) or [ ] or { }.' }
      : { line: b.line, py: "SyntaxError: unmatched '" + b.ch + "'", msg: 'Line ' + b.line + ' has a closing bracket ' + b.ch + ' with no opening bracket to match it. Remove it, or add the missing ' + CLOSE[b.ch] + '.' };
  }
  if (S.open.length) { var o = S.open[0]; return { line: o.line, py: "SyntaxError: '" + o.ch + "' was never closed", msg: 'The bracket ' + o.ch + ' opened on line ' + o.line + ' is never closed. Add the missing ' + OPEN[o.ch] + '.' }; }
  var prev = null, stack = [0];
  for (i = 0; i < S.logical.length; i++) {
    l = S.logical[i]; if (l.n > lim) break;
    var t = l.text, opens = /:$/.test(t), head = HEADS.exec(t), first = /^[A-Za-z_]+/.exec(t), fw = first ? first[0] : '';
    /* indentation */
    if (!prev && l.indent > 0) return { line: l.n, py: 'IndentationError: unexpected indent', msg: 'Line ' + l.n + ' starts with spaces, but it is not inside a block. Move it back to the left edge.' };
    if (prev) {
      var mixed = (l.tabs && prev.spaces && !prev.tabs) || (l.spaces && !l.tabs && prev.tabs) ? ' Your program mixes tabs and spaces: use 4 spaces for each level.' : '';
      if (prev.opens && l.indent <= prev.indent) return { line: l.n, py: 'IndentationError: expected an indented block', msg: 'Line ' + l.n + ' should be indented. Line ' + prev.end + ' ends with a colon, so the lines that belong to it must be moved to the right, normally by 4 spaces.' + mixed };
      if (!prev.opens && l.indent > prev.indent) return { line: l.n, py: 'IndentationError: unexpected indent', msg: 'Line ' + l.n + ' is indented further than the line above it, but the line above does not start a block. Line it up with the line above' + (HEADS.test(prev.text) ? ', or add the missing colon to line ' + prev.end : '') + '.' + mixed };
      if (l.indent > prev.indent) stack.push(l.indent);
      else if (l.indent < prev.indent) {
        while (stack.length > 1 && stack[stack.length - 1] > l.indent) stack.pop();
        if (stack[stack.length - 1] !== l.indent) return { line: l.n, py: 'IndentationError: unindent does not match any outer indentation level', msg: 'The indentation of line ' + l.n + ' does not line up with any block above it. Give it exactly the same number of spaces as the statement it belongs with.' + mixed };
      }
    }
    /* statements */
    var assigns = /^[A-Za-z_]\w*\s*(=[^=]|\.|\[|,)/.test(t);
    if (fw && own(PSEUDO, fw) && !assigns && !/^[A-Z]+\s*\(/.test(t)) return { line: l.n, py: 'SyntaxError: invalid syntax', msg: 'Line ' + l.n + ' looks like pseudocode, not Python. ' + PSEUDO[fw] };
    if (fw && fw !== fw.toLowerCase() && KEYWORDS.indexOf(fw.toLowerCase()) >= 0 && fw.toLowerCase() !== 'print' && fw.toLowerCase() !== 'input' && !assigns) return { line: l.n, py: 'SyntaxError: invalid syntax', msg: 'Python keywords are written in small letters. On line ' + l.n + ' write ' + fw.toLowerCase() + ', not ' + fw + '.' };
    if (/^else\s+if\b/.test(t)) return { line: l.n, py: 'SyntaxError: invalid syntax', msg: 'Python writes "else if" as one word: elif. Change line ' + l.n + ' to start with elif.' };
    if (head) {
      var ci = topColon(t);
      if (ci < 0) return { line: l.end, py: "SyntaxError: expected ':'", msg: 'Line ' + l.end + ' needs a colon (:) at the end. A line that starts with ' + head[1] + ' always ends with a colon, and the lines that belong to it are indented underneath.' + (/\bthen\b/i.test(t) ? ' Python does not use THEN.' : '') };
      if (/^(if|elif|while)$/.test(head[1]) && /(^|[^=!<>:])=([^=]|$)/.test(flat(t.slice(0, ci)))) return { line: l.n, py: 'SyntaxError: invalid syntax. Maybe you meant \'==\' instead of \'=\'?', msg: 'To compare two values on line ' + l.n + ', use == (two equals signs). A single = stores a value in a variable.' };
      if (head[1] === 'for' && !/\bin\b/.test(t.slice(0, ci))) return { line: l.n, py: 'SyntaxError: invalid syntax', msg: 'A Python for loop on line ' + l.n + ' needs the word in, for example: for Count in range(1, 11):' };
      if (head[1] === 'def' && !/^def\s+[A-Za-z_]\w*\s*\(/.test(t)) return { line: l.n, py: 'SyntaxError: invalid syntax', msg: 'A function definition on line ' + l.n + ' needs a name followed by brackets, for example: def ShowTotal(Total):' };
    }
    if (/^print\s+[^\s(=.,)\]]/.test(t)) return { line: l.n, py: "SyntaxError: Missing parentheses in call to 'print'", msg: 'In Python 3, print needs brackets. On line ' + l.n + ' write print(...) with the values inside the brackets.' };
    if (/=<|=>/.test(t)) return { line: l.n, py: 'SyntaxError: invalid syntax', msg: 'On line ' + l.n + ', write the comparison with the equals sign second: <= or >=.' };
    if (/[^=!<>]=\s*$/.test(t) || /(^|[^*\/])[+\-*\/%]\s*$/.test(t) && !/^[)\]}]/.test(t)) return { line: l.end, py: 'SyntaxError: invalid syntax', msg: 'Line ' + l.end + ' stops in the middle of a calculation or an assignment. Finish the expression after the last operator.' };
    l.opens = opens; prev = l;
  }
  if (prev && prev.opens && (!errLine || errLine >= prev.end)) return { line: prev.end, py: 'IndentationError: expected an indented block', msg: 'Line ' + prev.end + ' ends with a colon, but there is no indented line under it. Add the statement that belongs inside the block (indented by 4 spaces).' };
  if (/unindent does not match/.test(skMsg)) return { line: errLine, py: 'IndentationError: unindent does not match any outer indentation level', msg: 'The indentation of line ' + errLine + ' does not line up with any block above it. Give it exactly the same number of spaces as the statement it belongs with.' };
  if (/outside function/.test(skMsg)) return { line: errLine, py: "SyntaxError: 'return' outside function", msg: 'return can only be used inside a function (a def block). Check the indentation of line ' + errLine + '.' };
  if (/outside loop|not properly in loop/.test(skMsg)) return { line: errLine, py: 'SyntaxError: ' + skMsg, msg: 'break and continue can only be used inside a for or while loop. Check the indentation of line ' + errLine + '.' };
  if (/EOF in multi-line/.test(skMsg)) return { line: errLine, py: 'SyntaxError: unexpected EOF while parsing', msg: 'The program ends in the middle of a statement. Check for a bracket or a quote mark that is never closed.' };
  return null;
}

/* ---------- plain-English messages for run-time errors ---------- */
var BUILTINS = ['print', 'input', 'int', 'float', 'str', 'len', 'range', 'round', 'True', 'False', 'None', 'list', 'open', 'max', 'min', 'sum', 'abs', 'sorted', 'bool', 'chr', 'ord', 'while', 'for', 'if', 'elif', 'else', 'def', 'return', 'and', 'or', 'not', 'in', 'break'];
function lev(a, b) {
  var m = a.length, n = b.length, d = [], i, j; if (Math.abs(m - n) > 2) return 9;
  for (i = 0; i <= m; i++) { d[i] = [i]; } for (j = 0; j <= n; j++) d[0][j] = j;
  for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1), i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] ? d[i - 2][j - 2] + 1 : 9);
  return d[m][n];
}
function names(code) { var S = scan(code), seen = {}, a = []; S.logical.forEach(function (l) { (l.text.match(/[A-Za-z_]\w*/g) || []).forEach(function (w) { if (!seen[w]) { seen[w] = 1; a.push(w); } }); }); return a; }
function nearest(name, code) {
  var best = null, bd = 9, low = name.toLowerCase();
  names(code).concat(BUILTINS).forEach(function (w) {
    if (w === name) return;
    var d = w.toLowerCase() === low ? 0.5 : lev(name, w);
    if (d < bd) { bd = d; best = w; }
  });
  if (!best) return null;
  return bd < 1 || (name.length >= 3 && bd <= (name.length >= 6 ? 2 : 1)) ? best : null;
}
function typeWord(t) { return ({ str: 'a string (text)', int: 'a whole number (int)', float: 'a decimal number (float)', list: 'a list', NoneType: 'None (no value)', bool: 'a Boolean', dict: 'a dictionary', tuple: 'a tuple' })[t] || 'a ' + t + ' value'; }
function runtimeMsg(type, m, line, code) {
  var x, n;
  if (type === 'NameError') {
    x = /name '([^']+)'/.exec(m); n = x ? x[1] : '';
    var up = n.toUpperCase(); if (own(PSEUDO, up) && n === up) return n + ' is pseudocode, not Python. ' + PSEUDO[up];
    var near = n ? nearest(n, code) : null, later = 0, re = n ? new RegExp('^\\s*(?:(?:def|class)\\s+' + n + '\\b|' + n + '\\s*=[^=]|for\\s+' + n + '\\s+in\\b)') : null;
    if (re) code.split('\n').forEach(function (s, i) { if (!later && i + 1 > line && re.test(s)) later = i + 1; });
    if (later && near && near.toLowerCase() !== n.toLowerCase()) near = null;
    return 'Python does not know the name ' + n + '. ' + (near ? 'Did you mean ' + near + '? Names must be spelt the same way every time, including capital letters.' : later ? 'It is only created on line ' + later + ', which comes after the line that uses it. Give it a value (or define the function) before it is used.' : 'Check the spelling, and check that it is given a value before this line. If it is meant to be text, put it inside quote marks.');
  }
  if (type === 'UnboundLocalError') { x = /variable '([^']+)'/.exec(m); n = x ? x[1] : 'the variable'; return 'Inside this function, ' + n + ' is used before it has been given a value. A variable that is assigned inside a function is local to that function. Pass the value in as a parameter, or write global ' + n + ' at the top of the function to use the one from the main program.'; }
  if (type === 'TypeError') {
    if ((x = /cannot concatenate '(\w+)' and '(\w+)'/.exec(m)) || (x = /can only concatenate (\w+) \(not "(\w+)"\)/.exec(m)) || (x = /unsupported operand type\(s\) for \+: '(\w+)' and '(\w+)'/.exec(m))) {
      if ((x[1] === 'str') !== (x[2] === 'str')) return 'You cannot use + between ' + typeWord(x[1]) + ' and ' + typeWord(x[2]) + '. To join them as text, convert the number with str(...). To add them as numbers, convert the text with int(...) or float(...). Remember that input() always gives a string.';
      if (x[1] === 'NoneType' || x[2] === 'NoneType') return 'One of the values being added is None, which means "no value". A function that has no return statement gives None. Check that the function returns its answer.';
      return 'You cannot use + between ' + typeWord(x[1]) + ' and ' + typeWord(x[2]) + '. Both sides must be the same kind of value.';
    }
    if ((x = /unsupported operand type\(s\) for (\S+): '(\w+)' and '(\w+)'/.exec(m))) return 'The operator ' + x[1] + ' cannot be used between ' + typeWord(x[2]) + ' and ' + typeWord(x[3]) + '.' + (x[2] === 'str' || x[3] === 'str' ? ' Convert the text to a number first with int(...) or float(...). Remember that input() always gives a string.' : x[2] === 'NoneType' || x[3] === 'NoneType' ? ' A function that has no return statement gives None.' : '');
    if ((x = /'(\S+)' not supported between instances of '(\w+)' and '(\w+)'/.exec(m))) return 'You cannot compare ' + typeWord(x[2]) + ' with ' + typeWord(x[3]) + ' using ' + x[1] + '. Convert them to the same type first, for example with int(...). Remember that input() always gives a string.';
    if ((x = /multiply sequence by non-int of type '(\w+)'/.exec(m))) return 'You cannot multiply text or a list by ' + typeWord(x[1]) + '. If the text holds a number, convert it first with int(...) or float(...).';
    if ((x = /'(\w+)' object is not callable/.exec(m))) return 'Line ' + line + ' puts brackets after ' + typeWord(x[1]) + ', as if it were a function. Check for a missing operator (write 2 * (x + 1), not 2(x + 1)), or a variable that has been given the same name as a function.';
    if (/missing \d+ required|takes \d+ positional argument|takes exactly|takes at (least|most)|takes no arguments/.test(m)) return 'The function is called with the wrong number of arguments. Count the values in the brackets of the call and compare them with the parameters in the def line.' + (/takes 0 positional arguments but 1 was/.test(m) ? ' A method inside a class needs self as its first parameter.' : '');
    if ((x = /'(\w+)' object is not iterable/.exec(m))) return 'A for loop cannot step through ' + typeWord(x[1]) + '. To count, use range(...), for example: for Index in range(10):';
    if ((x = /object of type '(\w+)' has no len\(\)/.exec(m))) return 'len() works on strings and lists, not on ' + typeWord(x[1]) + '.';
    if ((x = /'(\w+)' does not support indexing/.exec(m)) || (x = /'(\w+)' object is not subscriptable/.exec(m))) return 'Square brackets [ ] pick an item out of a list or a string, but this value is ' + typeWord(x[1]) + '.';
    if ((x = /indices must be integers(?: or slices)?, not (\w+)/.exec(m))) return 'An index inside [ ] must be a whole number, but this one is ' + typeWord(x[1]) + '.' + (x[1] === 'str' ? ' Convert it with int(...) first.' : x[1] === 'float' ? ' Use // for whole-number division, or int(...).' : '');
    if (/write\(\) argument must be str/.test(m)) return 'write() can only write text to a file. Convert a number with str(...) first, and add "\\n" if you want a new line.';
    if (/must be str|expected a? ?str|must be a string/.test(m)) return 'This needs a string (text), but it was given a different type of value. Convert it with str(...).';
    return 'A value of the wrong type is used on line ' + line + '. Check whether each value is text (str) or a number (int or float).';
  }
  if (type === 'ValueError') {
    if ((x = /invalid literal for int\(\) with base \d+: '(.*)'$/.exec(m))) return x[1] === '' ? 'int() was given empty text, so there is no number to convert. Check that a value was typed in.' : /^\s*-?\d*\.\d+\s*$/.test(x[1]) ? 'int() cannot convert the text \'' + x[1] + '\' because it has a decimal point. Use float(...) for decimal numbers.' : 'int() cannot turn the text \'' + x[1] + '\' into a whole number. It only accepts digits, such as \'42\'. Check the value that was typed in, or catch the error with try and except ValueError.';
    if ((x = /could not convert string to float: '?(.*?)'?$/.exec(m))) return 'float() cannot turn the text \'' + x[1] + '\' into a number. Check the value that was typed in, or catch the error with try and except ValueError.';
    if (/not in list/.test(m)) return 'The value you asked for is not in the list. Check with "if Value in List:" before you use remove() or index().';
    if (/closed file/.test(m)) return 'The file has already been closed. Read from it or write to it before close() is called.';
    if (/invalid mode/.test(m)) return 'The second value given to open() must be "r" to read, "w" to write a new file or "a" to add to the end of a file.';
    return 'A value is the right type but is not acceptable here. Check the value used on line ' + line + '.';
  }
  if (type === 'IndexError') return /pop/.test(m) ? 'The program tried to remove an item from an empty list. Check that the list has something in it first.' : 'The index is outside the ' + (/string/.test(m) ? 'string' : 'list') + '. Positions start at 0, so the last item is at position len(...) - 1. Check the loop limits and the value of the index on line ' + line + '.';
  if (type === 'ZeroDivisionError') return 'The program tried to divide by zero on line ' + line + '. Check the value of the divisor before dividing, for example when a count is still 0.';
  if (type === 'KeyError') return 'The dictionary has no entry with the key ' + m + '. Check the spelling of the key, or test with "if Key in Dictionary:" first.';
  if (type === 'AttributeError') {
    x = /'(\w+)' object has no attribute '([^']+)'/.exec(m);
    if (x && x[1] === 'NoneType') return 'The variable before the dot holds None (no value), so it has no ' + x[2] + '. A function that has no return statement gives None.';
    if (x && /^__/.test(x[2]) && !/__$/.test(x[2])) return 'The attribute ' + x[2] + ' is private (its name starts with two underscores), so it can only be used inside the class. Use a get method to read it from outside.';
    if (x) return (/^(str|int|float|list|dict|bool|tuple)$/.test(x[1]) ? typeWord(x[1]).replace(/^a/, 'A') : 'An object of the class ' + x[1]) + ' has no attribute or method called ' + x[2] + '. Check the spelling' + (/^(str|int|float|list|dict|bool|tuple)$/.test(x[1]) ? ' and the type of the variable.' : ', and that it is set in the constructor with self.' + x[2] + ' = ...');
    return 'The name after the dot does not exist for this value. Check the spelling.';
  }
  if (type === 'RecursionError' || /call stack size|recursion depth/.test(m)) return 'The function keeps calling itself and never stops. Check that it has a base case, and that each call moves closer to the base case.';
  if (type === 'ImportError' || type === 'ModuleNotFoundError') { x = /named '?([\w.]+)/.exec(m); return 'The module ' + (x ? x[1] : '') + ' is not available in this workspace. Standard modules such as math, random, time and datetime can be imported.'; }
  if (type === 'FileNotFoundError' || (type === 'IOError' && /No such file/.test(m))) { x = /'([^']*)'/.exec(m); return 'There is no file called ' + (x ? x[1] : 'that') + '. Check the name against the Files box (capital letters and the .txt ending matter), or open it with "w" to create it.'; }
  if (type === 'IOError' || type === 'OSError') return /not open for writing/.test(m) ? 'The file was opened for reading, so it cannot be written to. Open it with "w" to write or "a" to append.' : /not open for reading/.test(m) ? 'The file was opened for writing, so it cannot be read. Close it, then open it again with "r".' : /Invalid file name/.test(m) ? 'This workspace keeps simple text files only. Use a plain name such as data.txt, with no folders.' : 'The file could not be used: ' + m + '.';
  if (type === 'AssertionError') return 'An assert statement on line ' + line + ' was not true.';
  if (type === 'TimeLimitError') return null;
  if (type === 'NotImplementedError') return 'This feature of Python is not available in the workspace.';
  return null;
}
function explain(e, code, limit) {
  var Sk = root.Sk, type = '', m = '', lines = tbLines(e);
  if (e && e.tp$name) { type = e.tp$name; try { m = e.args && e.args.v && e.args.v.length ? String(Sk.ffi.remapToJs(e.args.v[0])) : ''; } catch (x) { m = ''; } }
  else m = String((e && e.message) || e);
  var line = lines[0] || 0, from = lines.length > 1 ? lines[lines.length - 1] : 0, r;
  if (type === 'SyntaxError' || type === 'IndentationError' || type === 'TabError') {
    r = diagnose(code, line, m);
    if (r) return { type: /^Indentation/.test(r.py) ? 'IndentationError' : 'SyntaxError', line: r.line || line, msg: r.msg, raw: r.py + (r.line ? ' (line ' + r.line + ')' : ''), std: true };
    return { type: 'SyntaxError', line: line, msg: 'Python cannot understand line ' + line + '. Check that every bracket and quote mark is closed, that if, for, while and def lines end with a colon, and that keywords are spelt correctly. The mistake is sometimes at the end of the line above.', raw: 'SyntaxError: invalid syntax (line ' + line + ')', std: true };
  }
  if (type === 'TimeLimitError') { var secs = Math.round((limit || RUN_LIMIT) / 100) / 10; return { type: 'TimeLimit', line: line, msg: 'The program was stopped because it ran for more than ' + secs + ' seconds. It is probably stuck in a loop that never ends. Check that the loop condition can become false.' + (line ? ' It was on line ' + line + ' when it was stopped.' : ''), raw: 'Stopped by the workspace: time limit' }; }
  if (!type) return { type: 'Error', line: line, msg: 'The workspace could not run this program.', raw: m };
  r = runtimeMsg(type, m, line, code);
  var raw = type + (m ? ': ' + m : '') + (line ? ' on line ' + line : '');
  if (from && from !== line && type !== 'RecursionError') r = (r || '') + ' The error happened inside a function that was called from line ' + from + '.';
  return { type: type, line: line, from: from, msg: r || 'The program stopped with ' + (/^[AEIOU]/.test(type) ? 'an ' : 'a ') + type + ' on line ' + line + '.' + (m ? ' Python reports: ' + m + '.' : ''), raw: raw };
}

/* ---------- checking the output against the expected values ---------- */
function outText(r) { var s = ''; r.output.forEach(function (o) { if (o.k === 'out') s += o.text; }); return s; }
function screenText(r) { var s = ''; r.output.forEach(function (o) { s += o.k === 'in' ? o.text + '\n' : o.text; }); return s; }
function findFrom(text, want, pos) {
  if (/^-?\d+(\.\d+)?$/.test(want)) {
    var re = /\d+(?:\.\d+)?/g, m, target = parseFloat(want); re.lastIndex = pos;
    while ((m = re.exec(text))) {
      var i = m.index, v = parseFloat(m[0]), before = i > 0 ? text[i - 1] : '';
      if (before === '-' && (i < 2 || !/[\w)\]]/.test(text[i - 2]))) { v = -v; before = i > 1 ? text[i - 2] : ''; }
      if (/[A-Za-z_]/.test(before)) continue;
      if (Math.abs(v - target) < 1e-9) return re.lastIndex;
    }
    return -1;
  }
  var k = text.toLowerCase().indexOf(want.toLowerCase(), pos); return k < 0 ? -1 : k + want.length;
}
function missing(text, list) { var pos = 0; for (var i = 0; i < list.length; i++) { var e = findFrom(text, String(list[i]), pos); if (e < 0) return i; pos = e; } return -1; }
function matches(result, expect) { return missing(outText(result), expect || []) < 0; }

L.PY = { ready: ready, run: run, matches: matches, missing: missing, outText: outText, explain: explain, diagnose: diagnose, limits: { run: RUN_LIMIT, test: TEST_LIMIT } };

/* ================= the workspace ================= */
function build(host, ctx) {
  var P = L.PY, alive = true;
  var TASKS = L.PY_TASKS.filter(function (t) { return t.lv.indexOf(ctx.level) >= 0; });
  var cur = TASKS[0], errLine = 0, files = {}, curFile = '', busy = false, handle = null, stopAll = false, token = 0;
  function sk(k) { return 'ev_lab_py:' + k; }
  function save(k, v) { try { localStorage.setItem(sk(k), v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(sk(k)); } catch (e) { return null; } }

  host.innerHTML = '<div class="lbBench"><div class="lbCol">' +
    '<div class="lbBox"><h3><span>Task</span><span class="row" style="gap:6px"><span class="pill" id="pyTag"></span><span class="pill gold" id="pyMarks" hidden></span></span></h3><label class="lbCtl"><span>Choose a task</span><select id="pyTask"></select></label><p id="pyQ" style="white-space:pre-wrap;margin:0;font-size:.92rem"></p><div id="pyLock" hidden></div></div>' +
    '<div class="lbBox"><h3><span>Your program</span><span class="row" style="gap:6px"><span class="pill teal">Python 3</span><button class="btn sm" id="pyReset" type="button">Start this task again</button></span></h3>' +
    '<div class="lbEd"><pre class="lbGut" id="pyGut" aria-hidden="true"></pre><textarea class="lbCode" id="pyCode" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Python editor"></textarea></div>' +
    '<p class="small muted" style="margin:0">Tab inserts 4 spaces. Enter keeps the indent. Ctrl + Enter runs the program.</p>' +
    '<div class="lbActions"><button class="btn gold sm" id="pyRun" type="button">▶ Run</button><button class="btn sm" id="pyStop" type="button" disabled>■ Stop</button><button class="btn sm" id="pyCheck" type="button">Check my answer</button><span class="small muted" id="pyState" aria-live="polite"></span></div><div class="lbNote bad" id="pyErr" hidden></div></div>' +
    '<details class="lbQ" id="pyModel" hidden><summary>Show a model answer</summary><pre class="lbPre" id="pyModelCode" style="margin:10px 0"></pre><button class="btn sm" id="pyUse" type="button">Load it into the editor</button><p id="pyTip"></p></details>' +
    '</div><div class="lbCol">' +
    '<div class="lbBox"><h3><span>Inputs</span></h3><p class="small muted" style="margin:0">Values for input(), one per line. The program takes them in order.</p><textarea class="lbNotes lbMono" id="pyIn" rows="5" spellcheck="false" autocapitalize="off" aria-label="Inputs for the program" style="min-height:0"></textarea></div>' +
    '<div class="lbBox"><h3><span>Output</span><span class="small muted" id="pyTime"></span></h3><div class="lbCon" id="pyCon" aria-live="polite"></div></div>' +
    '<div class="lbBox" id="pyTestBox" hidden><h3><span>Test results</span><span class="pill" id="pySum"></span></h3><div id="pyTests" style="display:grid;gap:8px"></div></div>' +
    '<div class="lbBox"><h3><span>Files</span><span class="row" style="gap:6px"><button class="btn sm" id="pyNew" type="button">New file</button><button class="btn sm" id="pyRestore" type="button" hidden>Restore the task’s files</button></span></h3>' +
    '<p class="small muted" id="pyFileHelp" style="margin:0"></p>' +
    '<div class="lbActions" id="pyAdd" hidden><input class="lbIn lbMono" id="pyName" maxlength="40" placeholder="results.txt" aria-label="Name of the new file" style="flex:1;min-width:140px;width:auto"><button class="btn sm gold" id="pyAddGo" type="button">Add the file</button></div>' +
    '<div id="pyFileArea" hidden style="display:grid;gap:10px"><div class="lbActions"><label class="lbCtl" style="flex:1;min-width:150px"><span>File</span><select id="pyFile" class="lbMono"></select></label><button class="btn sm" id="pyDel" type="button">Delete this file</button></div><textarea class="lbNotes lbMono" id="pyFileText" rows="6" spellcheck="false" autocapitalize="off" aria-label="Contents of the file" style="min-height:0;white-space:pre;overflow:auto"></textarea></div>' +
    '<div class="lbNote" id="pyFileNote" hidden></div></div>' +
    '</div></div>';
  function q(id) { return host.querySelector('#' + id); }
  var ed = q('pyCode'), gut = q('pyGut'), inp = q('pyIn'), con = q('pyCon');

  function gutter() { var n = ed.value.split('\n').length, h = ''; for (var i = 1; i <= n; i++) h += '<span' + (i === errLine ? ' class="err"' : '') + '>' + i + '</span>'; gut.innerHTML = h; gut.scrollTop = ed.scrollTop; }
  function locked(t) { return !t.free && !ctx.hasPass; }
  function inputsList(text) { var v = text.replace(/\r/g, ''); if (!v.trim()) return []; var a = v.split('\n'); if (a[a.length - 1] === '') a.pop(); return a; }

  /* ----- files ----- */
  function saveFiles() { save('files:' + cur.id, JSON.stringify(files)); }
  function sameAsTask() { var a = cur.files || {}, k; for (k in a) if (own(a, k) && files[k] !== a[k]) return false; for (k in files) if (own(files, k) && !own(a, k)) return false; return true; }
  function showFiles(pick) {
    var names = Object.keys(files).sort();
    if (pick && own(files, pick)) curFile = pick; if (!own(files, curFile)) curFile = names[0] || '';
    q('pyFileArea').hidden = !names.length;
    q('pyFile').innerHTML = names.map(function (n) { return '<option value="' + esc(n) + '"' + (n === curFile ? ' selected' : '') + '>' + esc(n) + '</option>'; }).join('');
    q('pyFileText').value = curFile ? files[curFile] : '';
    q('pyFileHelp').textContent = names.length ? 'Text files your program can use, for example open("' + curFile + '"). You can edit them here. They are kept on this device only.' : 'This task has no files. A program can make one with open("results.txt", "w"), or press New file.';
    q('pyRestore').hidden = sameAsTask();
  }
  function fileNote(html) { var n = q('pyFileNote'); n.hidden = !html; n.innerHTML = html || ''; }

  /* ----- output ----- */
  function conHTML(out) {
    var h = '', sol = true;
    out.forEach(function (o) {
      if (o.k === 'in') { h += '<span class="in">' + (sol ? '› ' : '') + esc(o.text) + '</span>\n'; sol = true; }
      else { h += esc(o.text); if (o.text) sol = o.text.slice(-1) === '\n'; }
    });
    return h;
  }
  function showOut(r) {
    var h = conHTML(r.output), e = r.error;
    if (!r.output.length) h = '<span class="none">' + (e ? 'The program stopped before it printed anything. See the message under the editor.' : 'The program ran without errors, but it did not print anything.') + '</span>';
    else if (e) h += (/\n$/.test(h) ? '' : '\n') + '<span class="none">' + (e.type === 'Stopped' ? 'Stopped.' : 'The program stopped here' + (e.line ? ', on line ' + e.line : '') + '. See the message under the editor.') + '</span>';
    con.innerHTML = h; con.scrollTop = con.scrollHeight;
    q('pyTime').textContent = e ? '' : 'Finished in ' + (r.ms < 1000 ? r.ms + ' ms' : (r.ms / 1000).toFixed(1) + ' s');
  }
  function showErr(e) {
    errLine = e ? e.line || 0 : 0; gutter(); var b = q('pyErr'); b.hidden = !e;
    if (e) {
      b.innerHTML = (e.line ? '<b>Line ' + e.line + ':</b> ' : '') + esc(e.msg) + (e.raw ? '<div class="lbMono" style="margin-top:6px;font-size:.78rem;opacity:.85;word-break:break-word">' + (e.std ? 'Python reports this as: ' : 'Python says: ') + esc(e.raw) + '</div>' : '');
      if (e.line) ed.scrollTop = Math.max(0, (e.line - 4) * 20.8);
    }
  }
  function setBusy(on, text) {
    busy = on; q('pyRun').disabled = q('pyCheck').disabled = on || locked(cur); q('pyStop').disabled = !on; q('pyState').textContent = on ? text || 'Running…' : '';
  }
  function engineDown() { setBusy(false); showErr({ line: 0, msg: 'The Python engine could not be loaded. Check your internet connection, then press Run again.', raw: '' }); }

  function runNow() {
    if (busy || locked(cur)) return Promise.resolve(null);
    var my = ++token;
    handle = {}; stopAll = false; setBusy(true); showErr(null); q('pyTime').textContent = ''; fileNote('');
    con.innerHTML = '<span class="none">Running…</span>';
    return P.run(ed.value, { inputs: inputsList(inp.value), files: files, limit: RUN_LIMIT, handle: handle, onTick: function (out) { if (alive && my === token && out.length) { con.innerHTML = conHTML(out); con.scrollTop = con.scrollHeight; } } }).then(function (r) {
      if (!alive || my !== token) return r;
      setBusy(false); showOut(r); showErr(r.error);
      if (r.changed.length) {
        files = r.files; saveFiles(); showFiles(r.changed[r.changed.length - 1]);
        fileNote('Your program wrote to ' + r.changed.map(function (n) { return '<code>' + esc(n) + '</code>'; }).join(', ') + '. The new contents are shown above.');
      }
      return r;
    }, function () { if (alive && my === token) engineDown(); return null; });
  }
  function testHTML(t, r, miss, fmiss) {
    var ok = !r.error && miss < 0 && fmiss < 0, got = P.outText(r).replace(/\s+$/, ''), h;
    if (got.length > 700) got = got.slice(0, 700) + '\n…';
    h = '<div class="lbTest ' + (ok ? 'pass' : 'fail') + '"><div><b>' + (ok ? 'Passed' : 'Not yet') + ':</b> ' + esc(t.name) + '</div>' +
      '<div class="muted">' + (t.inputs.length ? 'Inputs: <code>' + esc(t.inputs.join(', ')) + '</code>' : 'No inputs') + '</div>';
    if (t.expect && t.expect.length) h += '<div>Expected the output to include <code>' + t.expect.map(esc).join('</code> then <code>') + '</code>.' + (!r.error && miss >= 0 ? ' <span class="muted">Not found: <code>' + esc(t.expect[miss]) + '</code>' + (miss ? ' after <code>' + esc(t.expect[miss - 1]) + '</code>' : '') + '.</span>' : '') + '</div>';
    if (t.file) h += '<div>Expected the file <code>' + esc(t.file.name) + '</code> to include <code>' + t.file.expect.map(esc).join('</code> then <code>') + '</code>.' + (!r.error && fmiss >= 0 ? ' <span class="muted">' + (own(r.files, t.file.name) ? 'Not found: <code>' + esc(t.file.expect[fmiss]) + '</code>. The file holds: <code>' + esc(r.files[t.file.name].slice(0, 300).replace(/\n/g, ' ⏎ ')) + '</code>' : 'Your program did not create this file.') + '</span>' : '') + '</div>';
    h += '<div class="muted">Your output:</div>' + (got ? '<pre class="lbPre" style="max-height:132px;overflow:auto;padding:6px 8px;border:1px solid var(--rim);border-radius:8px;white-space:pre-wrap;word-break:break-word">' + esc(got) + '</pre>' : '<div class="muted"><i>nothing was printed</i></div>');
    if (r.error) h += '<div class="muted">It stopped with an error' + (r.error.line ? ' on line ' + r.error.line : '') + ': ' + esc(r.error.msg) + '</div>';
    return h + '</div>';
  }
  function checkNow() {
    if (busy || locked(cur) || !cur.tests) return Promise.resolve(null);
    var code = ed.value, pass = 0, h = '', i = 0, tests = cur.tests, need = [], my = ++token;
    (cur.needs || []).forEach(function (n) { if (!new RegExp(n[0]).test(code)) need.push(n[1]); });
    stopAll = false; setBusy(true, 'Testing…'); showErr(null); fileNote('');
    function next() {
      if (!alive || my !== token) return null;
      if (i >= tests.length || stopAll) return done();
      var t = tests[i++]; handle = {}; q('pyState').textContent = 'Running test ' + i + ' of ' + tests.length + '…';
      return P.run(code, { inputs: t.inputs, files: t.files || cur.files || {}, limit: TEST_LIMIT, handle: handle }).then(function (r) {
        var miss = P.missing(P.outText(r), t.expect || []), fmiss = t.file ? (own(r.files, t.file.name) ? P.missing(r.files[t.file.name], t.file.expect) : 0) : -1;
        if (!r.error && miss < 0 && fmiss < 0) pass++;
        h += testHTML(t, r, miss, fmiss); return next();
      });
    }
    function done() {
      var all = pass === tests.length && !need.length && !stopAll;
      if (need.length) h = '<div class="lbTest fail"><div><b>Not yet:</b> the question asks for ' + need.map(esc).join(', and ') + '.</div><div class="muted">Examiners give marks for using the structure the question asks for, not only for the right output.</div></div>' + h;
      if (stopAll) h += '<div class="lbTest fail"><div><b>Stopped.</b> The remaining tests were not run.</div></div>';
      q('pyTests').innerHTML = h; q('pyTestBox').hidden = false;
      var s = q('pySum'); s.textContent = pass + ' of ' + tests.length + ' passed'; s.className = 'pill ' + (all ? 'ok' : 'gold');
      setBusy(false);
      var res = { pass: pass, total: tests.length, needs: need, all: all };
      return stopAll ? res : runNow().then(function () { return res; });
    }
    return Promise.resolve(next()).then(null, function () { if (alive && my === token) engineDown(); return null; });
  }

  function load(id, fresh) {
    token++; if (handle && handle.stop) { stopAll = true; handle.stop(); }
    cur = TASKS.filter(function (t) { return t.id === id; })[0] || TASKS[0];
    q('pyTask').value = cur.id; q('pyTag').textContent = cur.tag; q('pyMarks').hidden = !cur.marks; q('pyMarks').textContent = cur.marks ? cur.marks + ' marks' : '';
    q('pyQ').textContent = cur.q; var lk = q('pyLock'); lk.hidden = !locked(cur);
    lk.innerHTML = locked(cur) ? '<div class="lbNote gold">🔒 You can read this task. Running and checking it needs a Lab Pass. <a href="#store-labs">See the Lab Pass</a></div>' : '';
    var d = fresh ? null : read('code:' + cur.id), f = null;
    ed.value = d != null ? d : cur.code; ed.scrollTop = 0;
    var si = fresh ? null : read('in:' + cur.id); inp.value = si != null ? si : cur.inputs || '';
    if (!fresh) { try { f = JSON.parse(read('files:' + cur.id) || 'null'); } catch (e) { f = null; } }
    files = copy(f && typeof f === 'object' ? f : cur.files); curFile = ''; showFiles(); fileNote(''); q('pyAdd').hidden = true;
    q('pyCheck').hidden = !cur.tests; q('pyModel').hidden = !cur.model || locked(cur); q('pyModel').open = false;
    if (cur.model) { q('pyModelCode').textContent = cur.model; q('pyTip').textContent = cur.tip || ''; }
    busy = false; setBusy(false);
    q('pyTestBox').hidden = true; errLine = 0; q('pyErr').hidden = true; q('pyTime').textContent = ''; gutter(); save('task:' + ctx.level, cur.id);
    con.innerHTML = '<span class="none">' + (locked(cur) ? 'Running this task needs a Lab Pass.' : 'Press Run to see the output here.') + '</span>';
  }
  function insert(text) { var a = ed.selectionStart, b = ed.selectionEnd; ed.value = ed.value.slice(0, a) + text + ed.value.slice(b); ed.selectionStart = ed.selectionEnd = a + text.length; changed(); }
  function changed() { if (errLine) { errLine = 0; q('pyErr').hidden = true; } gutter(); save('code:' + cur.id, ed.value); }
  ed.addEventListener('input', changed);
  ed.addEventListener('scroll', function () { gut.scrollTop = ed.scrollTop; });
  ed.addEventListener('keydown', function (e) {
    var a = ed.selectionStart, b = ed.selectionEnd, ls, before;
    if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); insert('    '); }
    else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); runNow(); }
    else if (e.key === 'Enter' && !e.shiftKey && !e.altKey) {
      ls = ed.value.lastIndexOf('\n', a - 1) + 1; before = ed.value.slice(ls, a);
      var ind = /^[ \t]*/.exec(before)[0];
      if (/:\s*(#.*)?$/.test(before)) ind += '    ';
      e.preventDefault(); insert('\n' + ind);
    }
    else if (e.key === 'Backspace' && a === b && !e.ctrlKey && !e.metaKey && !e.altKey) {
      ls = ed.value.lastIndexOf('\n', a - 1) + 1; before = ed.value.slice(ls, a);
      if (before.length && /^ +$/.test(before)) { var cut = before.length % 4 || 4; e.preventDefault(); ed.value = ed.value.slice(0, a - cut) + ed.value.slice(a); ed.selectionStart = ed.selectionEnd = a - cut; changed(); }
    }
  });
  inp.addEventListener('input', function () { save('in:' + cur.id, inp.value); });
  q('pyRun').addEventListener('click', function () { runNow(); });
  q('pyCheck').addEventListener('click', function () { checkNow(); });
  q('pyStop').addEventListener('click', function () { stopAll = true; if (handle && handle.stop) handle.stop(); });
  function startAgain() { load(cur.id, true); save('code:' + cur.id, ed.value); save('in:' + cur.id, inp.value); saveFiles(); }
  q('pyReset').addEventListener('click', startAgain);
  q('pyUse').addEventListener('click', function () { ed.value = cur.model; changed(); checkNow(); });
  q('pyTask').innerHTML = TASKS.map(function (t) { return '<option value="' + esc(t.id) + '">' + esc(t.title) + (locked(t) ? ' 🔒' : '') + '</option>'; }).join('');
  q('pyTask').addEventListener('change', function () { load(this.value); });
  q('pyFile').addEventListener('change', function () { curFile = this.value; showFiles(); });
  q('pyFileText').addEventListener('input', function () { if (!curFile) return; files[curFile] = this.value.replace(/\r/g, '').slice(0, MAX_FILE); saveFiles(); q('pyRestore').hidden = sameAsTask(); });
  q('pyNew').addEventListener('click', function () { var a = q('pyAdd'); a.hidden = !a.hidden; if (!a.hidden) q('pyName').focus(); });
  function addFile() {
    var n = q('pyName').value.trim();
    if (!/^[A-Za-z0-9_][A-Za-z0-9_ .-]{0,39}$/.test(n)) { fileNote('Give the file a simple name such as <code>results.txt</code>: letters, digits, dots, dashes and underscores only.'); return; }
    if (own(files, n)) { fileNote('There is already a file with that name.'); showFiles(n); return; }
    if (Object.keys(files).length >= MAX_FILES) { fileNote('The workspace keeps at most ' + MAX_FILES + ' files. Delete one first.'); return; }
    files[n] = ''; saveFiles(); q('pyName').value = ''; q('pyAdd').hidden = true; fileNote(''); showFiles(n); q('pyFileText').focus();
  }
  q('pyAddGo').addEventListener('click', addFile);
  q('pyName').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); addFile(); } });
  q('pyDel').addEventListener('click', function () { if (!curFile) return; delete files[curFile]; saveFiles(); fileNote(''); showFiles(); });
  q('pyRestore').addEventListener('click', function () { files = copy(cur.files); saveFiles(); fileNote(''); showFiles(); });

  var want = read('task:' + ctx.level);
  load(TASKS.some(function (t) { return t.id === want; }) ? want : TASKS[0].id);
  P.ready().then(function () { if (alive && cur.id === 'free' && !busy) runNow(); }, function () {});
  live = { reset: startAgain, run: runNow, check: checkNow, load: load };
  return function () { alive = false; stopAll = true; if (handle && handle.stop) handle.stop(); if (live && live.run === runNow) live = null; };
}
})();
