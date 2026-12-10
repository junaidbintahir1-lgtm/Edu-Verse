/* EduVerse Pseudocode engine: runs Cambridge-style pseudocode (2210 / 0478 / 9618) in the browser.
   PSEUDO.run(source, inputs[, opts]) -> { output:[{k:'out'|'in',text,line}], trace:[...], error:{line,msg}|null, steps } */
(function (root) {
  'use strict';
  var KW = ('DECLARE CONSTANT INPUT OUTPUT IF THEN ELSE ENDIF CASE OF OTHERWISE ENDCASE FOR TO STEP NEXT WHILE DO ENDWHILE ' +
    'REPEAT UNTIL PROCEDURE ENDPROCEDURE FUNCTION RETURNS ENDFUNCTION RETURN CALL ARRAY BYREF BYVAL AND OR NOT DIV MOD TRUE FALSE ' +
    'INTEGER REAL STRING CHAR BOOLEAN DATE OPENFILE READFILE WRITEFILE CLOSEFILE PRINT READ').split(' ');
  var KWSET = {}; KW.forEach(function (k) { KWSET[k] = 1; });
  var STARTERS = { DECLARE: 1, CONSTANT: 1, INPUT: 1, OUTPUT: 1, IF: 1, CASE: 1, FOR: 1, WHILE: 1, REPEAT: 1, PROCEDURE: 1, FUNCTION: 1, RETURN: 1, CALL: 1, PRINT: 1, READ: 1 };

  function PErr(line, msg) { this.line = line; this.msg = msg; }

  /* ---------- lexer: one token list per source line ---------- */
  function lex(src) {
    var out = [];
    src.replace(/\r/g, '').replace(/[“”]/g, '"').replace(/[‘’]/g, "'").split('\n').forEach(function (text, idx) {
      var n = idx + 1, t = [], i = 0, c, m;
      while (i < text.length) {
        c = text[i];
        if (c === ' ' || c === '\t' || c === ' ') { i++; continue; }
        if (c === '/' && text[i + 1] === '/') break;
        if (c === '"' || c === "'") {
          var j = text.indexOf(c, i + 1);
          if (j < 0) throw new PErr(n, 'This text is missing its closing quote mark (' + c + ').');
          t.push({ k: 'str', v: text.slice(i + 1, j) }); i = j + 1; continue;
        }
        m = /^\d+(\.\d+)?/.exec(text.slice(i));
        if (m) { t.push({ k: 'num', v: parseFloat(m[0]) }); i += m[0].length; continue; }
        m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(text.slice(i));
        if (m) { t.push(KWSET[m[0]] ? { k: 'kw', v: m[0] } : { k: 'id', v: m[0] }); i += m[0].length; continue; }
        if (c === '←') { t.push({ k: 'op', v: 'ASSIGN' }); i++; continue; }
        var two = text.slice(i, i + 2);
        if (two === '<-') { t.push({ k: 'op', v: 'ASSIGN', raw: '<-' }); i += 2; continue; }
        if (two === '<>' || two === '<=' || two === '>=') { t.push({ k: 'op', v: two }); i += 2; continue; }
        if (c === '≠') { t.push({ k: 'op', v: '<>' }); i++; continue; }
        if (c === '≤') { t.push({ k: 'op', v: '<=' }); i++; continue; }
        if (c === '≥') { t.push({ k: 'op', v: '>=' }); i++; continue; }
        if ('=<>+-*/^&()[],:'.indexOf(c) >= 0) { t.push({ k: 'op', v: c }); i++; continue; }
        throw new PErr(n, 'I don\'t recognise the character "' + c + '" here.');
      }
      if (t.length) out.push({ n: n, t: t });
    });
    /* put THEN / ELSE / ENDIF on lines of their own so one-line IFs also work */
    var res = [];
    out.forEach(function (ln) {
      if (ln.t[0].k === 'kw' && ln.t[0].v === 'CASE') { res.push(ln); return; }
      var cur = [];
      ln.t.forEach(function (tk, i) {
        var isK = tk.k === 'kw';
        if (isK && (tk.v === 'ELSE' || tk.v === 'ENDIF') && cur.length) { res.push({ n: ln.n, t: cur }); cur = []; }
        cur.push(tk);
        if (isK && (tk.v === 'THEN' || tk.v === 'ELSE') && i < ln.t.length - 1) { res.push({ n: ln.n, t: cur }); cur = []; }
      });
      if (cur.length) res.push({ n: ln.n, t: cur });
    });
    return res;
  }

  /* ---------- parser ---------- */
  function parse(src) {
    var L = lex(src), p = 0;
    function show(tk) { return tk.k === 'str' ? '"' + tk.v + '"' : tk.v === 'ASSIGN' ? '←' : String(tk.v); }

    function Cur(ln) {
      var ts = ln.t, c = 0, line = ln.n;
      var o = {
        line: line,
        peek: function (d) { return ts[c + (d || 0)]; },
        next: function () { return ts[c++]; },
        end: function () { return c >= ts.length; },
        isOp: function (v) { var t = ts[c]; return !!t && t.k === 'op' && t.v === v; },
        isKw: function (v) { var t = ts[c]; return !!t && t.k === 'kw' && t.v === v; },
        eatOp: function (v) { if (o.isOp(v)) { c++; return true; } return false; },
        eatKw: function (v) { if (o.isKw(v)) { c++; return true; } return false; },
        needOp: function (v, why) { if (!o.eatOp(v)) throw new PErr(line, why || ('I expected ' + (v === 'ASSIGN' ? '←' : '"' + v + '"') + (ts[c] ? ' but found ' + show(ts[c]) : ' at the end of this line') + '.')); },
        needKw: function (v, why) { if (!o.eatKw(v)) throw new PErr(line, why || ('I expected ' + v + (ts[c] ? ' but found ' + show(ts[c]) : ' at the end of this line') + '.')); },
        ident: function (what) { var t = ts[c]; if (!t || t.k !== 'id') throw new PErr(line, 'I expected ' + (what || 'a name') + (t ? ' but found ' + show(t) : ' at the end of this line') + '.'); c++; return t.v; },
        done: function () { if (c < ts.length) throw new PErr(line, 'I didn\'t expect ' + show(ts[c]) + ' here. Check this line for a missing operator or a spelling mistake.'); },
        rest: function () { var r = ts.slice(c); c = ts.length; return r; }
      };
      return o;
    }

    /* expressions */
    function expr(q) { return orE(q); }
    function orE(q) { var a = andE(q); while (q.eatKw('OR')) a = { t: 'bin', op: 'OR', a: a, b: andE(q), line: q.line }; return a; }
    function andE(q) { var a = notE(q); while (q.eatKw('AND')) a = { t: 'bin', op: 'AND', a: a, b: notE(q), line: q.line }; return a; }
    function notE(q) { if (q.eatKw('NOT')) return { t: 'un', op: 'NOT', a: notE(q), line: q.line }; return cmpE(q); }
    function cmpE(q) {
      var a = addE(q), t = q.peek();
      if (t && t.k === 'op' && (t.v === '=' || t.v === '<>' || t.v === '<' || t.v === '>' || t.v === '<=' || t.v === '>=')) { q.next(); return { t: 'bin', op: t.v, a: a, b: addE(q), line: q.line }; }
      if (t && t.k === 'op' && t.v === 'ASSIGN' && t.raw === '<-') { q.next(); return { t: 'bin', op: '<', a: a, b: { t: 'un', op: '-', a: addE(q), line: q.line }, line: q.line }; }
      return a;
    }
    function addE(q) {
      var a = mulE(q), t;
      while ((t = q.peek()) && t.k === 'op' && (t.v === '+' || t.v === '-' || t.v === '&')) { q.next(); a = { t: 'bin', op: t.v, a: a, b: mulE(q), line: q.line }; }
      return a;
    }
    function mulE(q) {
      var a = unE(q), t;
      while ((t = q.peek()) && ((t.k === 'op' && (t.v === '*' || t.v === '/')) || (t.k === 'kw' && (t.v === 'DIV' || t.v === 'MOD')))) { q.next(); a = { t: 'bin', op: t.v, a: a, b: unE(q), line: q.line }; }
      return a;
    }
    function unE(q) { if (q.eatOp('-')) return { t: 'un', op: '-', a: unE(q), line: q.line }; if (q.eatOp('+')) return unE(q); return powE(q); }
    function powE(q) { var a = prim(q); if (q.eatOp('^')) return { t: 'bin', op: '^', a: a, b: unE(q), line: q.line }; return a; }
    function args(q, close) {
      var a = [];
      if (q.eatOp(close)) return a;
      do { a.push(expr(q)); } while (q.eatOp(','));
      q.needOp(close, 'A bracket was opened but never closed: I expected "' + close + '".');
      return a;
    }
    function prim(q) {
      var t = q.peek();
      if (!t) throw new PErr(q.line, 'This line stops too early: a value or a name is missing at the end.');
      if (t.k === 'num') { q.next(); return { t: 'num', v: t.v }; }
      if (t.k === 'str') { q.next(); return { t: 'str', v: t.v }; }
      if (t.k === 'kw' && (t.v === 'TRUE' || t.v === 'FALSE')) { q.next(); return { t: 'bool', v: t.v === 'TRUE' }; }
      if (t.k === 'kw' && (t.v === 'DIV' || t.v === 'MOD')) {
        q.next(); q.needOp('(', t.v + ' as a function needs brackets: ' + t.v + '(a, b).');
        var ar = args(q, ')'); if (ar.length !== 2) throw new PErr(q.line, t.v + ' needs two values: ' + t.v + '(a, b).');
        return { t: 'bin', op: t.v, a: ar[0], b: ar[1], line: q.line };
      }
      if (t.k === 'op' && t.v === '(') { q.next(); var e = expr(q); q.needOp(')', 'A bracket "(" was opened but never closed.'); return e; }
      if (t.k === 'id') {
        q.next();
        if (q.eatOp('(')) return { t: 'call', name: t.v, args: args(q, ')'), line: q.line };
        if (q.eatOp('[')) return { t: 'idx', name: t.v, idx: args(q, ']'), line: q.line };
        return { t: 'var', name: t.v, line: q.line };
      }
      throw new PErr(q.line, 'I didn\'t expect ' + show(t) + ' here. A value or a name should come next.');
    }

    function typeOf(q) {
      if (q.eatKw('ARRAY')) {
        q.needOp('[', 'An array needs its bounds, like ARRAY[1:10] OF INTEGER.');
        var dims = [];
        do { var lo = expr(q); q.needOp(':', 'Array bounds are written low:high, like [1:10].'); dims.push([lo, expr(q)]); } while (q.eatOp(','));
        q.needOp(']'); q.needKw('OF', 'After the array bounds write OF and the data type, like ARRAY[1:10] OF INTEGER.');
        return { arr: true, dims: dims, etype: typeName(q) };
      }
      return { arr: false, type: typeName(q) };
    }
    function typeName(q) {
      var t = q.next();
      if (!t || (t.k !== 'kw' && t.k !== 'id')) throw new PErr(q.line, 'I expected a data type here: INTEGER, REAL, STRING, CHAR or BOOLEAN.');
      if (t.k === 'id' && KWSET[t.v.toUpperCase()]) throw new PErr(q.line, 'Data types are written in capitals: ' + t.v.toUpperCase() + ', not ' + t.v + '.');
      return t.v;
    }
    function params(q) {
      var ps = [], mode = 'BYVAL';
      if (!q.eatOp('(')) return ps;
      if (q.eatOp(')')) return ps;
      do {
        if (q.eatKw('BYREF')) mode = 'BYREF'; else if (q.eatKw('BYVAL')) mode = 'BYVAL';
        var names = [q.ident('a parameter name')];
        while (q.isOp(',') && q.peek(1) && q.peek(1).k === 'id' && q.peek(2) && q.peek(2).k === 'op' && (q.peek(2).v === ',' || q.peek(2).v === ':')) { q.next(); names.push(q.ident()); }
        q.needOp(':', 'Each parameter needs a data type, like (Mark : INTEGER).');
        var ty = typeOf(q);
        names.forEach(function (nm) { ps.push({ name: nm, mode: mode, ty: ty }); });
      } while (q.eatOp(','));
      q.needOp(')', 'The parameter list is missing its closing bracket ")".');
      return ps;
    }
    function target(q) {
      var name = q.ident('a variable name');
      if (q.eatOp('[')) return { t: 'idx', name: name, idx: args(q, ']'), line: q.line };
      return { t: 'var', name: name, line: q.line };
    }

    function block(stops, opener) {
      var out = [];
      while (p < L.length) {
        var f = L[p].t[0];
        if (f.k === 'kw' && stops.indexOf(f.v) >= 0) return out;
        out.push(stmt());
      }
      if (opener) throw new PErr(opener.line, 'This ' + opener.what + ' is never closed. Add ' + opener.need + ' after its last line.');
      return out;
    }
    var CLOSERS = { ENDIF: 'IF', ELSE: 'IF', THEN: 'IF', ENDCASE: 'CASE OF', OTHERWISE: 'CASE OF', NEXT: 'FOR', ENDWHILE: 'WHILE', UNTIL: 'REPEAT', ENDPROCEDURE: 'PROCEDURE', ENDFUNCTION: 'FUNCTION' };

    function stmt() {
      var ln = L[p++], q = Cur(ln), f = q.peek(), s;
      if (f.k === 'id') {
        var up = f.v.toUpperCase(), nx = q.peek(1);
        if (KWSET[up] && f.v !== up && !(nx && nx.k === 'op' && (nx.v === 'ASSIGN' || nx.v === '['))) throw new PErr(ln.n, 'Keywords are written in capitals: write ' + up + ', not ' + f.v + '.');
        var tg = target(q);
        if (q.isOp('=')) throw new PErr(ln.n, 'To store a value use ← (you can type <-). The = sign is only for comparing.');
        if (tg.t === 'var' && (q.end() || q.isOp('('))) throw new PErr(ln.n, 'To run a procedure write CALL ' + tg.name + (q.isOp('(') ? '(...)' : '') + '. To store a value use ←.');
        q.needOp('ASSIGN', 'I expected ← after ' + tg.name + ' (you can type <-).');
        s = { t: 'assign', target: tg, e: expr(q), line: ln.n }; q.done(); return s;
      }
      if (f.k !== 'kw') throw new PErr(ln.n, 'A line can\'t start with ' + show(f) + '. Start with a keyword such as OUTPUT, or a variable name.');
      q.next();
      switch (f.v) {
        case 'DECLARE': {
          var names = [q.ident('a variable name after DECLARE')];
          while (q.eatOp(',')) names.push(q.ident('a variable name'));
          q.needOp(':', 'DECLARE needs a colon and a data type, like DECLARE Total : INTEGER.');
          s = { t: 'declare', names: names, ty: typeOf(q), line: ln.n }; q.done(); return s;
        }
        case 'CONSTANT': {
          var cn = q.ident('a name for the constant');
          if (!q.eatOp('=') && !q.eatOp('ASSIGN')) throw new PErr(ln.n, 'A constant is written like CONSTANT Pi = 3.142.');
          s = { t: 'constant', name: cn, e: expr(q), line: ln.n }; q.done(); return s;
        }
        case 'INPUT': case 'READ': {
          if (q.end()) throw new PErr(ln.n, 'INPUT needs a variable to store the value in, like INPUT Mark.');
          s = { t: 'input', target: target(q), line: ln.n }; q.done(); return s;
        }
        case 'OUTPUT': case 'PRINT': {
          if (q.end()) throw new PErr(ln.n, 'OUTPUT needs something to show, like OUTPUT "Hello" or OUTPUT Total.');
          var items = [expr(q)]; while (q.eatOp(',')) items.push(expr(q));
          s = { t: 'output', items: items, line: ln.n }; q.done(); return s;
        }
        case 'IF': {
          var cond = expr(q);
          if (!q.eatKw('THEN')) {
            q.done();
            if (p < L.length && L[p].t[0].k === 'kw' && L[p].t[0].v === 'THEN' && L[p].t.length === 1) p++;
            else throw new PErr(ln.n, 'IF needs THEN after its condition.');
          } else q.done();
          var th = block(['ELSE', 'ENDIF'], { line: ln.n, what: 'IF', need: 'ENDIF' }), el = [];
          if (L[p].t[0].v === 'ELSE') { p++; el = block(['ENDIF'], { line: ln.n, what: 'IF', need: 'ENDIF' }); }
          p++;
          return { t: 'if', cond: cond, th: th, el: el, line: ln.n };
        }
        case 'CASE': {
          q.needKw('OF', 'A CASE statement starts with CASE OF and a variable, like CASE OF Grade.');
          var subject = expr(q); q.done();
          var clauses = [], other = null, curB = null;
          while (true) {
            if (p >= L.length) throw new PErr(ln.n, 'This CASE OF is never closed. Add ENDCASE after its last line.');
            var cl = L[p], c0 = cl.t[0];
            if (c0.k === 'kw' && c0.v === 'ENDCASE') { p++; break; }
            if (c0.k === 'kw' && c0.v === 'OTHERWISE') {
              var restO = cl.t.slice(1); if (restO.length && restO[0].k === 'op' && restO[0].v === ':') restO = restO.slice(1);
              p++; other = []; curB = other;
              if (restO.length) { L.splice(p, 0, { n: cl.n, t: restO }); curB.push(stmt()); }
              continue;
            }
            var depth = 0, colon = -1;
            if (!(c0.k === 'kw' && STARTERS[c0.v])) {
              for (var i = 0; i < cl.t.length; i++) {
                var tk = cl.t[i];
                if (tk.k === 'op' && (tk.v === '(' || tk.v === '[')) depth++;
                else if (tk.k === 'op' && (tk.v === ')' || tk.v === ']')) depth--;
                else if (tk.k === 'op' && tk.v === 'ASSIGN') break;
                else if (tk.k === 'op' && tk.v === ':' && depth === 0) { colon = i; break; }
              }
            }
            if (colon > 0) {
              var lq = Cur({ n: cl.n, t: cl.t.slice(0, colon) }), vals = [];
              do { var lo = expr(lq); vals.push(lq.eatKw('TO') ? { lo: lo, hi: expr(lq) } : { lo: lo }); } while (lq.eatOp(','));
              lq.done();
              var body = []; clauses.push({ vals: vals, body: body, line: cl.n }); curB = body;
              var restC = cl.t.slice(colon + 1); p++;
              if (restC.length) { L.splice(p, 0, { n: cl.n, t: restC }); curB.push(stmt()); }
              continue;
            }
            if (!curB) throw new PErr(cl.n, 'Inside CASE OF, each choice is written as a value, a colon, then a statement, like 1 : OUTPUT "One".');
            curB.push(stmt());
          }
          return { t: 'case', subject: subject, clauses: clauses, other: other, line: ln.n };
        }
        case 'FOR': {
          var v = q.ident('a loop counter name after FOR');
          q.needOp('ASSIGN', 'A FOR loop is written like FOR Count ← 1 TO 10.');
          var from = expr(q); q.needKw('TO', 'A FOR loop needs TO and an end value, like FOR Count ← 1 TO 10.');
          var to = expr(q), step = null; if (q.eatKw('STEP')) step = expr(q); q.done();
          var fb = block(['NEXT'], { line: ln.n, what: 'FOR loop', need: 'NEXT ' + v });
          var nq = Cur(L[p++]); nq.next();
          if (!nq.end()) { var nv = nq.ident('the loop counter name'); if (nv !== v) throw new PErr(nq.line, 'This NEXT says ' + nv + ' but the loop it closes counts with ' + v + '.'); nq.done(); }
          return { t: 'for', v: v, from: from, to: to, step: step, body: fb, line: ln.n };
        }
        case 'WHILE': {
          var wc = expr(q); q.eatKw('DO'); q.done();
          var wb = block(['ENDWHILE'], { line: ln.n, what: 'WHILE loop', need: 'ENDWHILE' }); p++;
          return { t: 'while', cond: wc, body: wb, line: ln.n };
        }
        case 'REPEAT': {
          q.done();
          var rb = block(['UNTIL'], { line: ln.n, what: 'REPEAT loop', need: 'UNTIL and a condition' });
          var uq = Cur(L[p++]); uq.next();
          if (uq.end()) throw new PErr(uq.line, 'UNTIL needs a condition, like UNTIL Mark >= 0.');
          var uc = expr(uq); uq.done();
          return { t: 'repeat', cond: uc, body: rb, line: ln.n, uline: uq.line };
        }
        case 'PROCEDURE': case 'FUNCTION': {
          var isF = f.v === 'FUNCTION', nm = q.ident('a name for the ' + f.v.toLowerCase()), ps = params(q), rt = null;
          if (isF) { q.needKw('RETURNS', 'A function must say what it gives back, like FUNCTION Area(W : REAL) RETURNS REAL.'); rt = typeName(q); }
          q.done();
          var endK = isF ? 'ENDFUNCTION' : 'ENDPROCEDURE';
          var pb = block([endK], { line: ln.n, what: f.v, need: endK }); p++;
          return { t: 'def', isF: isF, name: nm, params: ps, body: pb, rtype: rt, line: ln.n };
        }
        case 'CALL': {
          var pn = q.ident('the procedure name after CALL'), ca = [];
          if (q.eatOp('(')) ca = args(q, ')');
          q.done(); return { t: 'call', name: pn, args: ca, line: ln.n };
        }
        case 'RETURN': {
          s = { t: 'return', e: q.end() ? null : expr(q), line: ln.n }; q.done(); return s;
        }
        case 'OPENFILE': case 'READFILE': case 'WRITEFILE': case 'CLOSEFILE':
          throw new PErr(ln.n, 'File handling (' + f.v + ') is not part of this prototype yet.');
        default:
          if (CLOSERS[f.v]) throw new PErr(ln.n, f.v + ' has no matching ' + CLOSERS[f.v] + ' above it. Check that every block is opened and closed once.');
          throw new PErr(ln.n, 'A line can\'t start with ' + f.v + '.');
      }
    }
    return block([], null);
  }

  /* ---------- interpreter ---------- */
  function fmt(v) {
    if (typeof v === 'number') return Number.isInteger(v) ? String(v) : String(parseFloat(v.toPrecision(12)));
    if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';
    if (v && v.isArr) return '[array]';
    return String(v);
  }
  function kind(v) { return typeof v === 'number' ? 'a number' : typeof v === 'string' ? 'text' : typeof v === 'boolean' ? 'TRUE/FALSE' : v && v.isArr ? 'a whole array' : 'nothing'; }

  function run(src, inputs, opts) {
    opts = opts || {};
    var out = [], trace = [], steps = 0, MAX = opts.maxSteps || 200000, inPos = 0, depth = 0;
    var rnd = opts.random || Math.random;
    inputs = (inputs || []).slice();
    var globals = Object.create(null), frame = globals, defs = Object.create(null);
    function RetSig(v) { this.v = v; }

    function find(name) { return frame[name] || globals[name] || null; }
    function okType(type, v, line, name) {
      if (!type) return;
      var need = (type === 'INTEGER' || type === 'REAL') ? 'number' : (type === 'STRING' || type === 'CHAR') ? 'string' : type === 'BOOLEAN' ? 'boolean' : null;
      if (need && typeof v !== need) throw new PErr(line, name + ' was declared as ' + type + ', but this line tries to store ' + kind(v) + ' in it.');
      if (type === 'CHAR' && v.length !== 1) throw new PErr(line, name + ' is a CHAR, so it holds exactly one character, not "' + v + '".');
    }
    function index(node, cell) {
      var a = cell && cell.v;
      if (!a || !a.isArr) throw new PErr(node.line, node.name + ' is not an array, so it can\'t be used with [ ]. Declare it with ARRAY[low:high] OF type.');
      if (node.idx.length !== a.dims.length) throw new PErr(node.line, node.name + ' needs ' + a.dims.length + ' index value' + (a.dims.length > 1 ? 's' : '') + ', but this line gives ' + node.idx.length + '.');
      var ks = node.idx.map(function (e, i) {
        var k = ev(e);
        if (typeof k !== 'number' || !Number.isInteger(k)) throw new PErr(node.line, 'An array index must be a whole number, but this one is ' + fmt(k) + '.');
        if (k < a.dims[i][0] || k > a.dims[i][1]) throw new PErr(node.line, 'Index ' + k + ' is outside the bounds of ' + node.name + ', which runs from ' + a.dims[i][0] + ' to ' + a.dims[i][1] + '.');
        return k;
      });
      return { a: a, key: ks.join(','), label: node.name + '[' + ks.join(',') + ']' };
    }
    function store(tg, v, line) {
      if (v && v.isArr) throw new PErr(line, 'A whole array can\'t be stored in one step here. Copy it one element at a time with a loop.');
      if (tg.t === 'var') {
        var cell = find(tg.name);
        if (!cell) cell = frame[tg.name] = { v: undefined, type: null };
        if (cell.isConst) throw new PErr(line, tg.name + ' is a CONSTANT, so its value can\'t be changed.');
        if (cell.v && cell.v.isArr) throw new PErr(line, tg.name + ' is an array. Say which element, like ' + tg.name + '[1].');
        okType(cell.type, v, line, tg.name);
        cell.v = v; trace.push({ line: line, name: tg.name, value: fmt(v) });
      } else {
        var ix = index(tg, find(tg.name));
        okType(ix.a.etype, v, line, ix.label);
        ix.a.data[ix.key] = v; trace.push({ line: line, name: ix.label, value: fmt(v) });
      }
    }
    function num(v, line, what) { if (typeof v !== 'number') throw new PErr(line, what + ' needs numbers, but it was given ' + kind(v) + (typeof v === 'string' ? ' ("' + v + '")' : '') + '.'); return v; }
    function str(v, line, what) { if (typeof v !== 'string') throw new PErr(line, what + ' needs text (a STRING), but it was given ' + kind(v) + '.'); return v; }
    function int(v, line, what) { num(v, line, what); if (!Number.isInteger(v)) throw new PErr(line, what + ' needs a whole number, but it was given ' + fmt(v) + '.'); return v; }

    var BI = {
      LENGTH: function (a, l) { return str(a[0], l, 'LENGTH').length; },
      LCASE: function (a, l) { return str(a[0], l, 'LCASE').toLowerCase(); },
      UCASE: function (a, l) { return str(a[0], l, 'UCASE').toUpperCase(); },
      TO_LOWER: function (a, l) { return str(a[0], l, 'TO_LOWER').toLowerCase(); },
      TO_UPPER: function (a, l) { return str(a[0], l, 'TO_UPPER').toUpperCase(); },
      SUBSTRING: function (a, l) { var s = str(a[0], l, 'SUBSTRING'), st = int(a[1], l, 'SUBSTRING'), n = int(a[2], l, 'SUBSTRING'); if (st < 1 || st + n - 1 > s.length || n < 0) throw new PErr(l, 'SUBSTRING asked for ' + n + ' character(s) starting at position ' + st + ', but "' + s + '" only has ' + s.length + '. Positions start at 1.'); return s.substr(st - 1, n); },
      MID: function (a, l) { return BI.SUBSTRING(a, l); },
      LEFT: function (a, l) { var s = str(a[0], l, 'LEFT'), n = int(a[1], l, 'LEFT'); if (n < 0 || n > s.length) throw new PErr(l, 'LEFT asked for ' + n + ' character(s), but "' + s + '" has ' + s.length + '.'); return s.slice(0, n); },
      RIGHT: function (a, l) { var s = str(a[0], l, 'RIGHT'), n = int(a[1], l, 'RIGHT'); if (n < 0 || n > s.length) throw new PErr(l, 'RIGHT asked for ' + n + ' character(s), but "' + s + '" has ' + s.length + '.'); return n ? s.slice(-n) : ''; },
      ROUND: function (a, l) { var x = num(a[0], l, 'ROUND'), d = a.length > 1 ? int(a[1], l, 'ROUND') : 0, m = Math.pow(10, d); return Math.round((x + Number.EPSILON) * m) / m; },
      INT: function (a, l) { return Math.trunc(num(a[0], l, 'INT')); },
      RANDOM: function () { return rnd(); },
      RAND: function (a, l) { return rnd() * num(a[0], l, 'RAND'); },
      NUM_TO_STR: function (a, l) { return fmt(num(a[0], l, 'NUM_TO_STR')); },
      STR_TO_NUM: function (a, l) { var s = str(a[0], l, 'STR_TO_NUM'); if (!/^\s*-?\d+(\.\d+)?\s*$/.test(s)) throw new PErr(l, 'STR_TO_NUM can\'t turn "' + s + '" into a number.'); return parseFloat(s); },
      IS_NUM: function (a, l) { return /^\s*-?\d+(\.\d+)?\s*$/.test(str(a[0], l, 'IS_NUM')); },
      ASC: function (a, l) { var s = str(a[0], l, 'ASC'); if (!s.length) throw new PErr(l, 'ASC needs one character, but it was given empty text.'); return s.charCodeAt(0); },
      CHR: function (a, l) { return String.fromCharCode(int(a[0], l, 'CHR')); }
    };
    var ARITY = { LENGTH: [1], LCASE: [1], UCASE: [1], TO_LOWER: [1], TO_UPPER: [1], SUBSTRING: [3], MID: [3], LEFT: [2], RIGHT: [2], ROUND: [1, 2], INT: [1], RANDOM: [0], RAND: [1], NUM_TO_STR: [1], STR_TO_NUM: [1], IS_NUM: [1], ASC: [1], CHR: [1] };

    function callDef(d, argNodes, line) {
      if (argNodes.length !== d.params.length) throw new PErr(line, d.name + ' takes ' + d.params.length + ' value' + (d.params.length === 1 ? '' : 's') + ', but this line gives ' + argNodes.length + '.');
      var nf = Object.create(null);
      d.params.forEach(function (pm, i) {
        var an = argNodes[i];
        if (pm.mode === 'BYREF' && an.t === 'var') {
          var c = find(an.name); if (!c) throw new PErr(line, an.name + ' has no value yet, so it can\'t be passed BYREF.');
          nf[pm.name] = c; return;
        }
        var v = ev(an);
        if (v && v.isArr && pm.mode !== 'BYREF') v = { isArr: true, dims: v.dims, etype: v.etype, data: Object.assign({}, v.data) };
        if (!(v && v.isArr)) okType(pm.ty.arr ? null : pm.ty.type, v, line, 'Parameter ' + pm.name);
        nf[pm.name] = { v: v, type: pm.ty.arr ? null : pm.ty.type };
      });
      if (++depth > 400) throw new PErr(line, d.name + ' keeps calling itself and never stops. Check the condition that should end the recursion.');
      var saved = frame, ret; frame = nf;
      try { execB(d.body); } catch (e) { if (e instanceof RetSig) ret = e; else { frame = saved; depth--; throw e; } }
      frame = saved; depth--;
      return ret;
    }

    function ev(n) {
      switch (n.t) {
        case 'num': case 'str': case 'bool': return n.v;
        case 'var': {
          var c = find(n.name);
          if (!c) {
            if (defs[n.name]) return callFn(n.name, [], n.line);
            var up = n.name.toUpperCase();
            throw new PErr(n.line, KWSET[up] && up !== n.name ? 'Keywords are written in capitals: write ' + up + ', not ' + n.name + '.' : n.name + ' is used here but has not been given a value yet. Check the spelling and the capital letters.');
          }
          if (c.v === undefined) throw new PErr(n.line, n.name + ' was declared but has no value yet. Give it a value before using it.');
          return c.v;
        }
        case 'idx': {
          var cell = find(n.name);
          if (!cell) throw new PErr(n.line, n.name + ' is used here but has not been declared. Arrays need DECLARE ' + n.name + ' : ARRAY[low:high] OF type.');
          var ix = index(n, cell), v = ix.a.data[ix.key];
          if (v === undefined) throw new PErr(n.line, ix.label + ' has no value yet. Store something in it before reading it.');
          return v;
        }
        case 'un': {
          var a = ev(n.a);
          if (n.op === '-') return -num(a, n.line, 'The minus sign');
          if (typeof a !== 'boolean') throw new PErr(n.line, 'NOT needs a TRUE/FALSE value, but it was given ' + kind(a) + '.');
          return !a;
        }
        case 'bin': return bin(n);
        case 'call': return callFn(n.name, n.args, n.line);
      }
    }
    function callFn(name, argNodes, line) {
      var d = defs[name];
      if (d) {
        if (!d.isF) throw new PErr(line, name + ' is a PROCEDURE, so it gives no value back. Run it with CALL ' + name + '.');
        var r = callDef(d, argNodes, line);
        if (!r || r.v === undefined) throw new PErr(d.line, 'The function ' + name + ' finished without a RETURN value.');
        return r.v;
      }
      if (BI[name]) {
        var ar = ARITY[name];
        if (ar.indexOf(argNodes.length) < 0) throw new PErr(line, name + ' takes ' + ar.join(' or ') + ' value' + (ar[ar.length - 1] === 1 ? '' : 's') + ', but this line gives ' + argNodes.length + '.');
        return BI[name](argNodes.map(ev), line);
      }
      var up = name.toUpperCase();
      throw new PErr(line, BI[up] || defs[up] ? 'There is no function called ' + name + '. Did you mean ' + up + '?' : 'There is no function called ' + name + '. Check the spelling, or define it with FUNCTION.');
    }
    function bin(n) {
      var op = n.op, a, b;
      if (op === 'AND' || op === 'OR') {
        a = ev(n.a); if (typeof a !== 'boolean') throw new PErr(n.line, op + ' joins two conditions, but the left side is ' + kind(a) + '.');
        if (op === 'AND' && !a) return false; if (op === 'OR' && a) return true;
        b = ev(n.b); if (typeof b !== 'boolean') throw new PErr(n.line, op + ' joins two conditions, but the right side is ' + kind(b) + '.');
        return b;
      }
      a = ev(n.a); b = ev(n.b);
      switch (op) {
        case '+':
          if (typeof a === 'string' || typeof b === 'string') throw new PErr(n.line, 'You can\'t add text with +. To join text use &, or list the items in OUTPUT with commas.');
          return num(a, n.line, 'Adding') + num(b, n.line, 'Adding');
        case '-': return num(a, n.line, 'Subtracting') - num(b, n.line, 'Subtracting');
        case '*': return num(a, n.line, 'Multiplying') * num(b, n.line, 'Multiplying');
        case '/': num(a, n.line, 'Dividing'); if (num(b, n.line, 'Dividing') === 0) throw new PErr(n.line, 'This line divides by zero.'); return a / b;
        case '^': return Math.pow(num(a, n.line, 'A power'), num(b, n.line, 'A power'));
        case 'DIV': num(a, n.line, 'DIV'); if (num(b, n.line, 'DIV') === 0) throw new PErr(n.line, 'This line uses DIV with zero.'); return Math.trunc(a / b);
        case 'MOD': num(a, n.line, 'MOD'); if (num(b, n.line, 'MOD') === 0) throw new PErr(n.line, 'This line uses MOD with zero.'); return a - b * Math.trunc(a / b);
        case '&':
          if ((a && a.isArr) || (b && b.isArr)) throw new PErr(n.line, 'A whole array can\'t be joined with &.');
          return fmt(a) + fmt(b);
      }
      if (typeof a !== typeof b || (a && a.isArr)) throw new PErr(n.line, 'This compares ' + kind(a) + ' with ' + kind(b) + '. Both sides of ' + op + ' must be the same type.');
      switch (op) {
        case '=': return a === b; case '<>': return a !== b;
        case '<': return a < b; case '>': return a > b; case '<=': return a <= b; case '>=': return a >= b;
      }
    }
    function cond(e, line, what) { var v = ev(e); if (typeof v !== 'boolean') throw new PErr(line, 'The condition after ' + what + ' must be TRUE or FALSE, but it works out as ' + kind(v) + '.'); return v; }

    function execB(b) { for (var i = 0; i < b.length; i++) exec(b[i]); }
    function exec(s) {
      if (++steps > MAX) throw new PErr(s.line, 'Stopped after ' + MAX.toLocaleString('en') + ' steps. This looks like a loop that never ends: check that its condition can change.');
      switch (s.t) {
        case 'declare':
          s.names.forEach(function (nm) {
            if (s.ty.arr) {
              var dims = s.ty.dims.map(function (d) { return [int(ev(d[0]), s.line, 'An array bound'), int(ev(d[1]), s.line, 'An array bound')]; });
              dims.forEach(function (d) { if (d[1] < d[0]) throw new PErr(s.line, 'The upper bound of ' + nm + ' (' + d[1] + ') is below its lower bound (' + d[0] + ').'); });
              frame[nm] = { v: { isArr: true, dims: dims, etype: s.ty.etype, data: {} }, type: null };
            } else frame[nm] = { v: undefined, type: s.ty.type };
          });
          return;
        case 'constant': { var cv = ev(s.e); frame[s.name] = { v: cv, type: null, isConst: true }; trace.push({ line: s.line, name: s.name, value: fmt(cv) }); return; }
        case 'assign': store(s.target, ev(s.e), s.line); return;
        case 'input': {
          if (inPos >= inputs.length) throw new PErr(s.line, 'The program is waiting for an input here, but the Inputs box has run out of values. Add one value per line.');
          var raw = String(inputs[inPos++]), tg = s.target, c = find(tg.name), ty = null, v;
          if (c) ty = c.v && c.v.isArr ? c.v.etype : c.type;
          var isN = /^\s*-?\d+(\.\d+)?\s*$/.test(raw);
          if (ty === 'INTEGER' || ty === 'REAL') {
            if (!isN) throw new PErr(s.line, tg.name + ' is ' + ty + ', but the input was "' + raw + '", which is not a number.');
            v = parseFloat(raw);
          } else if (ty === 'BOOLEAN') v = /^\s*true\s*$/i.test(raw);
          else if (ty === 'STRING' || ty === 'CHAR') v = raw;
          else v = isN ? parseFloat(raw) : raw;
          out.push({ k: 'in', text: raw, line: s.line });
          store(tg, v, s.line); return;
        }
        case 'output': {
          var text = s.items.map(function (e) { var v = ev(e); if (v && v.isArr) throw new PErr(s.line, 'A whole array can\'t be output in one go. Output its elements one at a time with a loop.'); return fmt(v); }).join('');
          out.push({ k: 'out', text: text, line: s.line }); trace.push({ line: s.line, out: text }); return;
        }
        case 'if': execB(cond(s.cond, s.line, 'IF') ? s.th : s.el); return;
        case 'case': {
          var sv = ev(s.subject);
          for (var i = 0; i < s.clauses.length; i++) {
            var cl = s.clauses[i], hit = cl.vals.some(function (r) { var lo = ev(r.lo); return r.hi ? (sv >= lo && sv <= ev(r.hi)) : sv === lo; });
            if (hit) { execB(cl.body); return; }
          }
          if (s.other) execB(s.other); return;
        }
        case 'for': {
          var from = num(ev(s.from), s.line, 'The start of a FOR loop'), to = num(ev(s.to), s.line, 'The end of a FOR loop'), st = s.step ? num(ev(s.step), s.line, 'STEP') : 1;
          if (st === 0) throw new PErr(s.line, 'STEP 0 would make this loop run for ever.');
          var tgt = { t: 'var', name: s.v, line: s.line };
          for (var k = from; st > 0 ? k <= to : k >= to; k += st) {
            store(tgt, k, s.line); execB(s.body);
            if (++steps > MAX) throw new PErr(s.line, 'Stopped after ' + MAX.toLocaleString('en') + ' steps. This loop runs too many times.');
          }
          return;
        }
        case 'while': while (cond(s.cond, s.line, 'WHILE')) { execB(s.body); if (++steps > MAX) throw new PErr(s.line, 'Stopped after ' + MAX.toLocaleString('en') + ' steps. This WHILE loop never ends: check that its condition can become FALSE.'); } return;
        case 'repeat': do { execB(s.body); if (++steps > MAX) throw new PErr(s.uline, 'Stopped after ' + MAX.toLocaleString('en') + ' steps. This REPEAT loop never ends: check that its UNTIL condition can become TRUE.'); } while (!cond(s.cond, s.uline, 'UNTIL')); return;
        case 'def': return;
        case 'call': {
          var d = defs[s.name];
          if (!d) throw new PErr(s.line, 'There is no procedure called ' + s.name + '. Check the spelling, or define it with PROCEDURE.');
          callDef(d, s.args, s.line); return;
        }
        case 'return': throw new RetSig(s.e ? ev(s.e) : undefined);
      }
    }

    var err = null;
    try {
      var prog = parse(src);
      (function hoist(b) { b.forEach(function (s) { if (s.t === 'def') { if (defs[s.name]) throw new PErr(s.line, 'The name ' + s.name + ' is defined twice.'); defs[s.name] = s; } }); })(prog);
      execB(prog);
    } catch (e) {
      if (e instanceof PErr) err = { line: e.line, msg: e.msg };
      else if (e instanceof RetSig) err = { line: 0, msg: 'RETURN can only be used inside a FUNCTION or PROCEDURE.' };
      else if (e instanceof RangeError) err = { line: 0, msg: 'The program nests too deeply to run. Check for a procedure that calls itself without stopping.' };
      else throw e;
    }
    return { output: out, trace: trace, error: err, steps: steps, inputsUsed: inPos };
  }

  /* Does the output contain the expected values, in order? Numbers are matched as whole numbers. */
  function matches(result, expect) {
    var text = result.output.filter(function (o) { return o.k === 'out'; }).map(function (o) { return o.text; }).join('\n').toLowerCase(), pos = 0;
    for (var i = 0; i < expect.length; i++) {
      var want = String(expect[i]).toLowerCase();
      if (/^-?\d+(\.\d+)?$/.test(want)) {
        var re = /-?\d+(\.\d+)?/g, m, hit = -1; re.lastIndex = pos;
        while ((m = re.exec(text))) { if (Math.abs(parseFloat(m[0]) - parseFloat(want)) < 1e-9) { hit = m.index + m[0].length; break; } }
        if (hit < 0) return false; pos = hit;
      } else { var at = text.indexOf(want, pos); if (at < 0) return false; pos = at + want.length; }
    }
    return true;
  }

  root.PSEUDO = { run: run, matches: matches, fmt: fmt };
})(typeof window !== 'undefined' ? window : globalThis);
