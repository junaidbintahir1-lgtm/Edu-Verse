/* EduVerse lab: SQL query lab (Computer Science 2210 / 0478 / 9618).
   A small SQL engine written for this lab (no eval, no library) that runs on tables held in memory, with sample
   databases, exam-style tasks and a check that compares the student's result with the model answer's result.
   IGCSE / O Level: SELECT, FROM (one table), WHERE, ORDER BY, SUM, COUNT.
   A Level 9618: also INNER JOIN, GROUP BY, AVG, INSERT INTO, UPDATE, DELETE FROM, CREATE DATABASE / TABLE, ALTER TABLE ADD.
   The engine is exposed as EVLab.SQL so that it can be tested from the console. */
(function () {
"use strict";
var EV = window.EV, esc = EV.esc, L = window.EVLab;

/* =====================================================================================
   1. The SQL engine
   ===================================================================================== */
function SqlError(msg, pos, len) { this.msg = msg; this.pos = pos; this.len = len || 1; }
function fail(msg, at) {
  var pos = -1, len = 1;
  if (typeof at === 'number') pos = at; else if (at && at.p != null) { pos = at.p; len = Math.max(1, at.q - at.p); }
  throw new SqlError(msg, pos, len);
}
function words(s) { var o = {}; s.split(' ').forEach(function (k) { o[k] = 1; }); return o; }
var KW = words('SELECT FROM WHERE ORDER BY GROUP INNER JOIN ON AND OR NOT LIKE BETWEEN ASC DESC AS INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE DATABASE ALTER ADD PRIMARY KEY FOREIGN REFERENCES TRUE FALSE NULL COUNT SUM AVG IN DISTINCT HAVING IS LEFT RIGHT OUTER FULL CROSS DROP');
var CLAUSE = words('FROM WHERE GROUP ORDER INNER JOIN ON SET VALUES HAVING LEFT RIGHT FULL CROSS');
var TYPES = words('CHARACTER VARCHAR BOOLEAN INTEGER REAL DATE TIME');
function U(s) { return String(s).toUpperCase(); }
function isInt(v) { return typeof v === 'number' && isFinite(v) && Math.floor(v) === v; }
function cat(type) { return type === 'INTEGER' || type === 'REAL' ? 'num' : type === 'BOOLEAN' ? 'bool' : type === 'DATE' ? 'date' : type === 'TIME' ? 'time' : 'text'; }
function typeLabel(f) { return f.type + (f.len ? '(' + f.len + ')' : ''); }
function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }

/* nearest name within two edits, for "Did you mean ...?" */
function closest(name, list) {
  var a = U(name), best = null, bd = 3;
  list.forEach(function (c) {
    var b = U(c), m = a.length, n = b.length, i, j, prev = [], cur;
    if (Math.abs(m - n) > 2) return;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) { cur = [i]; for (j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1)); prev = cur; }
    if (prev[n] < bd && prev[n] < Math.max(m, n) / 2) { bd = prev[n]; best = c; }
  });
  return best;
}
function normDate(s) {
  var m = /^\s*(\d{4})-(\d{1,2})-(\d{1,2})\s*$/.exec(s), y, mo, d;
  if (m) { y = +m[1]; mo = +m[2]; d = +m[3]; }
  else if ((m = /^\s*(\d{1,2})\/(\d{1,2})\/(\d{4})\s*$/.exec(s))) { d = +m[1]; mo = +m[2]; y = +m[3]; }
  else return null;
  var dim = [31, (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (mo < 1 || mo > 12 || d < 1 || d > dim[mo - 1]) return null;
  return y + '-' + (mo < 10 ? '0' : '') + mo + '-' + (d < 10 ? '0' : '') + d;
}
function normTime(s) {
  var m = /^\s*(\d{1,2}):(\d{2})(?::(\d{2}))?\s*$/.exec(s);
  if (!m || +m[1] > 23 || +m[2] > 59 || (m[3] && +m[3] > 59)) return null;
  return (m[1].length < 2 ? '0' : '') + m[1] + ':' + m[2] + (m[3] && m[3] !== '00' ? ':' + m[3] : '');
}

/* ---------- 1a. tokens ---------- */
function lex(src) {
  var s = src.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"'), i = 0, n = s.length, out = [], c, m, j, rest;
  while (i < n) {
    c = s.charAt(i);
    if (/\s/.test(c)) { i++; continue; }
    if (c === '-' && s.charAt(i + 1) === '-') { j = s.indexOf('\n', i); i = j < 0 ? n : j; continue; }
    if (c === '/' && s.charAt(i + 1) === '*') { j = s.indexOf('*/', i + 2); i = j < 0 ? n : j + 2; continue; }
    rest = s.slice(i, i + 200);
    if ((m = /^_{2,}|^\.{3,}|^\u2026/.exec(rest))) fail('There is still a blank here. Replace it with your answer.', { p: i, q: i + m[0].length });
    if ((m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(rest))) { out.push({ t: 'word', v: m[0], u: m[0].toUpperCase(), p: i, q: i + m[0].length }); i += m[0].length; continue; }
    if ((m = /^\d+(\.\d+)?/.exec(rest))) {
      j = i + m[0].length;
      var tail = /^[A-Za-z_][A-Za-z0-9_]*/.exec(s.slice(j, j + 100));
      if (tail) fail(m[0] + tail[0] + ' is not a number. If it is a text value, put it in quotes: \'' + m[0] + tail[0] + '\'.', { p: i, q: j + tail[0].length });
      out.push({ t: 'num', v: parseFloat(m[0]), raw: m[0], p: i, q: j }); i = j; continue;
    }
    if (c === "'" || c === '"') {
      var v = ''; j = i + 1;
      for (;;) {
        var d = s.charAt(j);
        if (j >= n || d === '\n') fail('This text value has no closing quote. A text value starts and ends with the same quote mark.', { p: i, q: i + 1 });
        if (d === c) { if (s.charAt(j + 1) === c) { v += c; j += 2; continue; } break; }
        v += d; j++;
      }
      out.push({ t: 'str', v: v, p: i, q: j + 1 }); i = j + 1; continue;
    }
    if (c === '#') {
      j = s.indexOf('#', i + 1);
      if (j < 0 || s.slice(i, j).indexOf('\n') >= 0) fail('A date written with # needs a # at both ends, for example #14/03/2025#.', { p: i, q: i + 1 });
      out.push({ t: 'str', v: s.slice(i + 1, j), p: i, q: j + 1 }); i = j + 1; continue;
    }
    var two = s.substr(i, 2);
    if (two === '<>' || two === '<=' || two === '>=') { out.push({ t: 'sym', v: two, p: i, q: i + 2 }); i += 2; continue; }
    if (two === '!=') fail('!= is not used in Cambridge SQL. Write <> for "not equal to".', { p: i, q: i + 2 });
    if (two === '==') fail('Use a single = to compare two values in SQL.', { p: i, q: i + 2 });
    if (two === '=>') fail('=> is not an operator. Write >= for "greater than or equal to".', { p: i, q: i + 2 });
    if (two === '=<') fail('=< is not an operator. Write <= for "less than or equal to".', { p: i, q: i + 2 });
    if ('(),;*=<>.+-/'.indexOf(c) >= 0) { out.push({ t: 'sym', v: c, p: i, q: i + 1 }); i++; continue; }
    if (c === '\u2265' || c === '\u2264' || c === '\u2260') fail('Type ' + (c === '\u2265' ? '>=' : c === '\u2264' ? '<=' : '<>') + ' instead of ' + c + '.', { p: i, q: i + 1 });
    fail('The character ' + c + ' cannot be used here.', { p: i, q: i + 1 });
  }
  return out;
}

/* ---------- 1b. parser: tokens to a list of statements ---------- */
function parse(src, level) {
  var T = lex(src), i = 0, O = level === 'o', cond = 0;
  var lastQ = T.length ? T[T.length - 1].q : 0, END = { t: 'end', v: '', u: '', p: lastQ, q: lastQ + 1 };
  var FUNCS = O ? 'SUM and COUNT' : 'COUNT, SUM and AVG';
  var ORDER = 'SELECT, FROM, ' + (O ? '' : 'INNER JOIN, ') + 'WHERE, ' + (O ? '' : 'GROUP BY, ') + 'ORDER BY';
  function peek(k) { return T[i + (k || 0)] || END; }
  function next() { return T[i++] || END; }
  function isKw(k, off) { var t = peek(off); return t.t === 'word' && t.u === k; }
  function isSym(s, off) { var t = peek(off); return t.t === 'sym' && t.v === s; }
  function eatKw(k) { if (isKw(k)) { i++; return true; } return false; }
  function eatSym(s) { if (isSym(s)) { i++; return true; } return false; }
  function found(t) { return t.t === 'end' ? 'the script ends here' : 'found ' + (t.t === 'word' ? (KW[t.u] ? 'the keyword ' + t.u : 'the word ' + t.v) : t.t === 'str' ? 'the text value \'' + t.v + '\'' : t.t === 'num' ? 'the number ' + t.raw : t.v); }
  function stop() { var t = peek(); return t.t === 'end' || (t.t === 'sym' && (t.v === ';' || t.v === ')' || t.v === ',')) || (t.t === 'word' && CLAUSE[t.u]); }
  function ident(what) {
    var t = peek();
    if (t.t === 'word' && !KW[t.u]) { i++; return t; }
    if (t.t === 'word') fail('Expected ' + what + ' here, but ' + t.u + ' is an SQL keyword.', t);
    if (t.t === 'str') fail('Expected ' + what + ' here. The names of tables and fields are written without quotes.', t);
    fail('Expected ' + what + ' here, but ' + found(t) + '.', t);
  }
  function close(open, what) { if (!eatSym(')')) fail('A closing bracket ) is missing' + (what ? ' ' + what : '') + '.', peek().t === 'end' ? open : peek()); }

  /* expressions and conditions */
  function expr() { return orE(); }
  function orE() {
    var a = andE(), t;
    while (isKw('OR')) { t = next(); if (stop()) fail('OR needs another condition after it.', t); var b = andE(); a = { k: 'or', a: a, b: b, p: a.p, q: b.q }; }
    return a;
  }
  function andE() {
    var a = notE(), t;
    while (isKw('AND')) { t = next(); if (stop()) fail('AND needs another condition after it.', t); var b = notE(); a = { k: 'and', a: a, b: b, p: a.p, q: b.q }; }
    return a;
  }
  function notE() {
    if (isKw('NOT')) { var t = next(); if (stop()) fail('NOT needs a condition after it.', t); var a = notE(); return { k: 'not', a: a, p: t.p, q: a.q }; }
    return cmpE();
  }
  function val(e) { if (e.k === 'col') e.val = true; return e; }
  function cmpE() {
    var a = addE(), t = peek(), b, neg = false;
    if (t.t === 'sym' && /^(=|<>|<|>|<=|>=)$/.test(t.v)) {
      i++;
      if (stop()) fail('Expected a value or a field after ' + t.v + ', but ' + found(peek()) + '.', peek().t === 'end' ? t : peek());
      b = val(addE());
      return { k: 'cmp', op: t.v, a: a, b: b, p: a.p, q: b.q };
    }
    if (isKw('NOT') && (isKw('LIKE', 1) || isKw('BETWEEN', 1) || isKw('IN', 1))) { i++; neg = true; t = peek(); }
    if (isKw('LIKE')) { i++; if (stop()) fail('LIKE needs a pattern in quotes after it, for example LIKE \'S%\'.', t); b = val(addE()); return { k: 'like', a: a, pat: b, neg: neg, p: a.p, q: b.q }; }
    if (isKw('BETWEEN')) {
      i++; if (stop()) fail('BETWEEN needs two values joined by AND, for example BETWEEN 50 AND 70.', t);
      var lo = val(addE());
      if (!eatKw('AND')) fail('BETWEEN needs two values joined by AND, for example BETWEEN 50 AND 70.', peek().t === 'end' ? t : peek());
      if (stop()) fail('BETWEEN needs a second value after AND.', t);
      var hi = val(addE());
      return { k: 'between', a: a, lo: lo, hi: hi, neg: neg, p: a.p, q: hi.q };
    }
    if (isKw('IN')) {
      i++; var op = peek(), list = [];
      if (!eatSym('(')) fail('IN needs a list of values in brackets, for example IN (\'10A\', \'10B\').', op);
      do { if (stop()) fail('Expected a value in the list.', peek()); list.push(val(addE())); } while (eatSym(','));
      close(op, 'at the end of the IN list');
      return { k: 'in', a: a, list: list, neg: neg, p: a.p, q: T[i - 1].q };
    }
    if (isKw('IS')) {
      i++; neg = eatKw('NOT');
      if (!eatKw('NULL')) fail('IS must be followed by NULL or NOT NULL.', peek());
      return { k: 'isnull', a: a, neg: neg, p: a.p, q: T[i - 1].q };
    }
    if (cond && (t.t === 'str' || t.t === 'num')) fail('Expected a comparison operator (=, <>, <, >, <= or >=) before this value.', t);
    return a;
  }
  function addE() {
    var a = mulE(), t;
    while (isSym('+') || isSym('-')) { t = next(); if (stop()) fail('Expected a value after ' + t.v + '.', t); var b = mulE(); a = { k: 'bin', op: t.v, a: a, b: b, p: a.p, q: b.q }; }
    return a;
  }
  function mulE() {
    var a = unary(), t;
    while (isSym('*') || isSym('/')) { t = next(); if (stop()) fail('Expected a value after ' + t.v + '.', t); var b = unary(); a = { k: 'bin', op: t.v, a: a, b: b, p: a.p, q: b.q }; }
    return a;
  }
  function unary() {
    if (isSym('-')) { var t = next(), a = unary(); return a.k === 'num' ? { k: 'num', v: -a.v, raw: '-' + a.raw, p: t.p, q: a.q } : { k: 'neg', a: a, p: t.p, q: a.q }; }
    if (isSym('+')) i++;
    return primary();
  }
  function primary() {
    var t = peek(), e;
    if (t.t === 'num') { i++; return { k: 'num', v: t.v, raw: t.raw, p: t.p, q: t.q }; }
    if (t.t === 'str') { i++; return { k: 'str', v: t.v, p: t.p, q: t.q }; }
    if (isSym('(')) { i++; if (isSym(')')) fail('These brackets are empty.', t); e = expr(); close(t); e = { k: 'par', a: e, p: t.p, q: T[i - 1].q }; return e; }
    if (t.t === 'word') {
      if (t.u === 'TRUE' || t.u === 'FALSE') { i++; return { k: 'bool', v: t.u === 'TRUE', p: t.p, q: t.q }; }
      if (t.u === 'NULL') { i++; return { k: 'null', p: t.p, q: t.q }; }
      if (t.u === 'COUNT' || t.u === 'SUM' || t.u === 'AVG') {
        if (O && t.u === 'AVG') fail('AVG is an A Level function. At IGCSE / O Level the functions are SUM and COUNT.', t);
        i++;
        var op = peek(), node = { k: 'agg', fn: t.u, p: t.p };
        if (!eatSym('(')) fail(t.u + ' needs brackets after it with a field name inside: ' + t.u + '(FieldName)' + (t.u === 'COUNT' ? ' or COUNT(*).' : '.'), t);
        if (isSym('*')) { if (t.u !== 'COUNT') fail(t.u + '(*) is not allowed. ' + t.u + ' needs one number field inside its brackets.', peek()); i++; node.star = true; }
        else {
          if (isSym(')')) fail(t.u + ' needs a field name inside its brackets' + (t.u === 'COUNT' ? ', or * to count every record.' : '.'), peek());
          if (eatKw('DISTINCT')) node.distinct = true;
          node.arg = expr();
        }
        close(op, 'after ' + t.u + '(');
        node.q = T[i - 1].q; return node;
      }
      if (KW[t.u]) fail('Expected a field name or a value here, but ' + found(t) + '.', t);
      i++;
      if (isSym('(')) fail(t.v + ' is not a function this lab can run. The functions are ' + FUNCS + '.', t);
      if (isSym('.')) {
        i++; var f = peek();
        if (isSym('*')) { i++; return { k: 'tstar', table: t.v, p: t.p, q: f.q }; }
        f = ident('a field name after ' + t.v + '.');
        return { k: 'col', table: t.v, name: f.v, p: t.p, q: f.q };
      }
      return { k: 'col', name: t.v, p: t.p, q: t.q };
    }
    if (t.t === 'end') fail('The script stops too early. Expected a field name or a value here.', t);
    fail('Expected a field name or a value here, but ' + found(t) + '.', t);
  }
  function condition(kw, example) {
    if (stop()) fail(kw.u + ' needs a condition after it, for example ' + kw.u + ' ' + example + '.', kw);
    cond++; var e = expr(); cond--; return e;
  }

  /* SELECT */
  function tableRef(after) {
    var t = ident('a table name' + (after ? ' after ' + after : '')), r = { tok: t, alias: null };
    if (eatKw('AS')) r.alias = ident('a short name for the table after AS');
    else if (peek().t === 'word' && !KW[peek().u]) r.alias = next();
    return r;
  }
  function select() {
    var st = { kind: 'select', items: [], from: [], where: null, group: null, order: null }, t, e;
    next(); st.distinct = eatKw('DISTINCT');
    if (isKw('FROM')) fail('SELECT needs at least one field name before FROM (or * for every field).', peek());
    for (;;) {
      t = peek();
      if (isSym('*')) { i++; st.items.push({ star: true, p: t.p, q: t.q }); }
      else {
        if (t.t === 'end') fail('SELECT needs the names of the fields to display (or * for every field).', t);
        e = expr();
        if (e.k === 'tstar') st.items.push({ star: true, table: e.table, p: e.p, q: e.q });
        else { var it = { e: e, alias: null, p: e.p, q: e.q }; if (eatKw('AS')) it.alias = ident('a heading for the column after AS'); st.items.push(it); }
      }
      if (isSym(',')) { t = next(); if (isKw('FROM')) fail('There is a comma before FROM with no field after it. Remove the comma or add a field.', t); if (peek().t === 'end') fail('There is a comma here with no field after it.', t); continue; }
      break;
    }
    t = peek();
    if (!isKw('FROM')) {
      if (t.t === 'end') fail('FROM is missing. After the list of fields, write FROM and the name of the table.', t);
      if (t.t === 'word' && !KW[t.u]) fail('Expected a comma or FROM here, but ' + found(t) + '. Separate field names with commas, and write FROM before the table name.', t);
      fail('Expected FROM here, but ' + found(t) + '. After the list of fields, write FROM and the name of the table.', t);
    }
    next();
    st.from.push(tableRef('FROM'));
    for (;;) {
      t = peek();
      if (isSym(',')) { if (O) fail('At IGCSE / O Level a query uses one table only.', t); i++; st.from.push(tableRef()); }
      else if (isKw('INNER') || isKw('JOIN')) {
        if (O) fail('INNER JOIN is an A Level topic. At IGCSE / O Level a query uses one table only.', t);
        i++; if (t.u === 'INNER' && !eatKw('JOIN')) fail('INNER must be followed by JOIN.', peek().t === 'end' ? t : peek());
        var r = tableRef('INNER JOIN'), on = peek();
        if (!eatKw('ON')) fail('INNER JOIN needs ON and the two fields that link the tables, for example ON Student.ClassID = Class.ClassID.', on.t === 'end' ? r.tok : on);
        r.on = condition(on, 'Student.ClassID = Class.ClassID'); st.from.push(r);
      }
      else if (t.t === 'word' && /^(LEFT|RIGHT|FULL|OUTER|CROSS)$/.test(t.u)) fail('Only INNER JOIN is in the syllabus, so this lab does not run ' + t.u + ' joins.', t);
      else break;
    }
    if (isKw('WHERE')) { t = next(); st.where = condition(t, O ? 'Price > 10' : 'Price > 10'); }
    if (isKw('GROUP')) {
      t = next(); if (O) fail('GROUP BY is an A Level topic. It is not used at IGCSE / O Level.', t);
      if (!eatKw('BY')) fail('GROUP must be followed by BY.', t);
      if (stop()) fail('GROUP BY needs a field name after it.', t);
      st.group = []; do { st.group.push(expr()); } while (eatSym(','));
    }
    if (isKw('HAVING')) fail('HAVING is not in the syllabus, so this lab does not run it.', peek());
    if (isKw('ORDER')) {
      t = next(); if (!eatKw('BY')) fail('ORDER must be followed by BY.', t);
      if (stop()) fail('ORDER BY needs a field name after it.', t);
      st.order = [];
      do {
        if (stop()) fail('Expected a field name after the comma in ORDER BY.', peek());
        var o = { e: expr(), desc: false };
        if (eatKw('DESC')) o.desc = true; else if (!eatKw('ASC') && peek().t === 'word' && !KW[peek().u]) fail('After the field in ORDER BY write ASC or DESC, or nothing at all (ASC is the default). ' + peek().v + ' is not one of them.', peek());
        st.order.push(o);
      } while (eatSym(','));
    }
    return st;
  }

  /* INSERT, UPDATE, DELETE */
  function insert() {
    var st = { kind: 'insert', cols: null, rows: [] }, t = next(), op;
    if (!eatKw('INTO')) fail('INSERT must be followed by INTO, then the table name.', peek().t === 'end' ? t : peek());
    st.table = ident('a table name after INSERT INTO');
    if (isSym('(')) { op = next(); st.cols = []; do { st.cols.push(ident('a field name')); } while (eatSym(',')); close(op, 'after the list of fields'); }
    t = peek();
    if (!eatKw('VALUES')) fail('Expected VALUES and then the values in brackets, but ' + found(t) + '.', t);
    do {
      op = peek();
      if (!eatSym('(')) fail('The values go inside brackets, for example VALUES (12, \'text\', TRUE).', op);
      var row = { vals: [], p: op.p };
      if (isSym(')')) fail('The brackets after VALUES are empty.', op);
      do { if (stop()) fail('Expected a value here, but ' + found(peek()) + '.', peek()); row.vals.push(val(addE())); } while (eatSym(','));
      close(op, 'after the list of values'); row.q = T[i - 1].q; st.rows.push(row);
    } while (eatSym(','));
    return st;
  }
  function update() {
    var st = { kind: 'update', sets: [], where: null }, t = next();
    st.table = ident('a table name after UPDATE'); t = peek();
    if (!eatKw('SET')) fail('UPDATE needs SET after the table name, for example UPDATE Product SET Price = 3 WHERE ProductID = \'P101\'.', t);
    do {
      var f = ident('a field name'); t = peek();
      if (!eatSym('=')) fail('Expected = after the field name ' + f.v + ', then its new value.', t);
      if (stop()) fail('Expected the new value for ' + f.v + ' after =.', t);
      st.sets.push({ f: f, e: val(addE()) });
    } while (eatSym(','));
    if (isKw('AND')) fail('Separate the fields in SET with commas, not AND.', peek());
    if (isKw('WHERE')) { t = next(); st.where = condition(t, 'ProductID = \'P101\''); }
    return st;
  }
  function del() {
    var st = { kind: 'delete', where: null }, t = next();
    if (isSym('*')) fail('DELETE removes whole records, so it has no * and no field names. Write DELETE FROM and the table name.', peek());
    if (!eatKw('FROM')) fail('DELETE must be followed by FROM, then the table name. DELETE removes whole records, so no field names are listed.', peek().t === 'end' ? t : peek());
    st.table = ident('a table name after DELETE FROM');
    if (isKw('WHERE')) { t = next(); st.where = condition(t, 'Returned = TRUE'); }
    return st;
  }

  /* CREATE, ALTER */
  function dtype(fname) {
    var t = peek(), len = null;
    if (t.t !== 'word' || KW[t.u]) fail('The field ' + fname + ' needs a data type after its name, for example ' + fname + ' INTEGER.', t.t === 'end' ? T[i - 1] : t);
    i++; var u = t.u === 'INT' ? 'INTEGER' : t.u === 'CHAR' ? 'CHARACTER' : t.u;
    if (!TYPES[u]) fail(t.v + ' is not one of the data types in the syllabus. Use CHARACTER, VARCHAR(n), BOOLEAN, INTEGER, REAL, DATE or TIME.', t);
    if (isSym('(')) {
      if (u !== 'VARCHAR' && u !== 'CHARACTER') fail(u + ' does not take a length in brackets.', peek());
      var op = next(), n = peek();
      if (n.t !== 'num' || !isInt(n.v) || n.v < 1) fail('The length in brackets must be a whole number, for example VARCHAR(20).', n);
      i++; len = n.v; close(op, 'after the length');
    } else if (u === 'VARCHAR') fail('VARCHAR needs a maximum length in brackets, for example VARCHAR(20).', t);
    return { type: u, len: len };
  }
  function nameList(what) {
    var op = peek(), a = [];
    if (!eatSym('(')) fail(what + ' needs a field name in brackets, for example ' + what + ' (StudentID).', op);
    do { a.push(ident('a field name')); } while (eatSym(','));
    close(op, 'after the field name'); return a;
  }
  function refs(tok) {
    var r = { table: ident('the name of the table after REFERENCES'), field: null }, op;
    if (isSym('(')) { op = next(); r.field = ident('the primary key field of ' + r.table.v); close(op, 'after the field name'); }
    return r;
  }
  function tableItem(def) {      /* one item inside CREATE TABLE ( ... ) or after ALTER TABLE ... ADD */
    var t = peek();
    if (isKw('PRIMARY')) {
      i++; if (!eatKw('KEY')) fail('PRIMARY must be followed by KEY.', t);
      if (def.pk) fail('PRIMARY KEY is given twice. A table has one primary key.', t);
      def.pk = nameList('PRIMARY KEY'); def.pkTok = t; return;
    }
    if (isKw('FOREIGN')) {
      i++; if (!eatKw('KEY')) fail('FOREIGN must be followed by KEY.', t);
      var fs = nameList('FOREIGN KEY'), r = peek();
      if (!eatKw('REFERENCES')) fail('FOREIGN KEY (' + fs[0].v + ') must be followed by REFERENCES and the table it links to, for example REFERENCES Student(StudentID).', r.t === 'end' ? t : r);
      r = refs(); def.fks.push({ f: fs[0], table: r.table, field: r.field }); return;
    }
    if (t.t === 'word' && t.u === 'COLUMN') { i++; t = peek(); }
    var f = ident('a field name'), ty = dtype(f.v), fd = { name: f.v, type: ty.type, len: ty.len, tok: f };
    for (;;) {
      t = peek();
      if (isKw('NOT')) { i++; if (!eatKw('NULL')) fail('NOT must be followed by NULL here.', t); fd.notNull = true; }
      else if (isKw('PRIMARY')) { i++; if (!eatKw('KEY')) fail('PRIMARY must be followed by KEY.', t); if (def.pk) fail('PRIMARY KEY is given twice. A table has one primary key.', t); def.pk = [f]; def.pkTok = t; }
      else if (isKw('REFERENCES')) { i++; var rr = refs(); def.fks.push({ f: f, table: rr.table, field: rr.field }); }
      else break;
    }
    def.fields.push(fd);
  }
  function create() {
    var t = next(), st;
    if (eatKw('DATABASE')) return { kind: 'createdb', name: ident('a name for the database') };
    if (!eatKw('TABLE')) fail('CREATE must be followed by TABLE or DATABASE.', peek().t === 'end' ? t : peek());
    st = { kind: 'create', table: ident('a name for the table'), fields: [], pk: null, fks: [] };
    var op = peek();
    if (!eatSym('(')) fail('After the table name, list the fields inside brackets: CREATE TABLE ' + st.table.v + ' (FieldName DATATYPE, ...).', op);
    if (isSym(')')) fail('A table needs at least one field.', peek());
    for (;;) {
      tableItem(st);
      if (isSym(',')) { t = next(); if (isSym(')')) fail('There is a comma before ) with no field after it.', t); continue; }
      if (eatSym(')')) break;
      t = peek();
      fail(t.t === 'end' ? 'A closing bracket ) is missing at the end of CREATE TABLE.' : 'Expected a comma or a closing bracket ) here, but ' + found(t) + '. The fields in CREATE TABLE are separated by commas.', t.t === 'end' ? op : t);
    }
    return st;
  }
  function alter() {
    var t = next(), st;
    if (!eatKw('TABLE')) fail('ALTER must be followed by TABLE.', peek().t === 'end' ? t : peek());
    st = { kind: 'alter', table: ident('a table name after ALTER TABLE'), fields: [], pk: null, fks: [] };
    t = peek();
    if (!eatKw('ADD')) fail(t.t === 'word' && /^(DROP|MODIFY|RENAME|CHANGE)$/.test(t.u) ? 'Only ALTER TABLE ... ADD is in the syllabus, so this lab does not run ' + t.u + '.' : 'Expected ADD after the table name, but ' + found(t) + '.', t);
    if (stop()) fail('ADD needs a field name and its data type, for example ADD Email VARCHAR(50).', t);
    tableItem(st);
    return st;
  }

  function statement() {
    var t = peek(), st;
    if (t.t !== 'word') fail('A script starts with a command word such as SELECT, but ' + found(t) + '.', t);
    if (t.u === 'SELECT') st = select();
    else if (/^(INSERT|UPDATE|DELETE|CREATE|ALTER)$/.test(t.u)) {
      if (O) fail(t.u + ' is an A Level command. At IGCSE / O Level every script starts with SELECT.', t);
      st = t.u === 'INSERT' ? insert() : t.u === 'UPDATE' ? update() : t.u === 'DELETE' ? del() : t.u === 'CREATE' ? create() : alter();
    }
    else if (t.u === 'DROP' || t.u === 'TRUNCATE') fail(t.u + ' is not in the syllabus, so this lab does not run it.', t);
    else {
      var g = closest(t.v, O ? ['SELECT'] : ['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'CREATE', 'ALTER']);
      fail(t.v + ' is not an SQL command.' + (g ? ' Did you mean ' + g + '?' : ' A script starts with ' + (O ? 'SELECT.' : 'SELECT, INSERT INTO, UPDATE, DELETE FROM, CREATE or ALTER.')), t);
    }
    st.p = t.p; st.q = T[i - 1].q;
    t = peek();
    if (t.t !== 'end' && !isSym(';')) {
      if (st.kind === 'select' && t.t === 'word' && /^(SELECT|FROM|WHERE|GROUP|ORDER|INNER|JOIN|ON)$/.test(t.u)) fail(t.u === 'SELECT' ? 'A new SELECT starts here. Put a semicolon ; at the end of the first script.' : t.u + ' is in the wrong place, or is written twice. The parts of a query go in this order: ' + ORDER + '.', t);
      if (st.kind === 'select' && isSym(',')) fail('A comma cannot be used here. Join two conditions with AND or OR.', t);
      if (st.kind === 'select' && isSym(')')) fail('This closing bracket ) has no opening bracket to match it.', t);
      if (t.t === 'word' && /^(WHERE|SET|VALUES|FROM|INTO)$/.test(t.u)) fail(t.u + ' is in the wrong place, or is written twice.', t);
      fail('Expected the end of the script here, but ' + found(t) + '.' + (cond0(st) && t.t === 'word' && !KW[t.u] ? ' If this is part of a text value, put the whole value in quotes.' : ''), t);
    }
    return st;
  }
  function cond0(st) { return !!st.where && !st.order && !st.group; }
  var out = [];
  while (peek().t !== 'end') { if (eatSym(';')) continue; out.push(statement()); }
  return out;
}

/* ---------- 1c. binding (names and types) and evaluation ---------- */
function fieldIdx(t, name) { var u = U(name), k; for (k = 0; k < t.fields.length; k++) if (U(t.fields[k].name) === u) return k; return -1; }
function getTable(db, tok) {
  var t = db.tables[U(tok.v)];
  if (!t) { var names = db.order.map(function (k) { return db.tables[k].name; }), g = closest(tok.v, names); fail('There is no table called ' + tok.v + ' in this database.' + (g ? ' Did you mean ' + g + '?' : '') + ' The tables are: ' + names.join(', ') + '.', tok); }
  return t;
}
function isLit(e) { return e.k === 'num' || e.k === 'str' || e.k === 'bool'; }
function inner(e) { while (e.k === 'par') e = e.a; return e; }
function label(e) { e = inner(e); return e.k === 'col' ? e.f.name : 'This value'; }

function bind(e, B, agg) {
  var ta, tb, s, k;
  switch (e.k) {
    case 'num': return (e.ty = 'num');
    case 'str': return (e.ty = 'text');
    case 'bool': return (e.ty = 'bool');
    case 'null': return (e.ty = 'null');
    case 'par': return (e.ty = bind(e.a, B, agg));
    case 'tstar': fail(e.table + '.* can only be used in the list of fields after SELECT.', e); break;
    case 'col':
      if (!B.src.length) fail(e.name + ' is not a value SQL understands. If it is a text value, put it in quotes: \'' + e.name + '\'.', e);
      var hits = [];
      if (e.table) {
        s = -1; for (k = 0; k < B.src.length; k++) if (U(B.src[k].alias) === U(e.table) || U(B.src[k].t.name) === U(e.table)) { s = k; break; }
        if (s < 0) fail('The table ' + e.table + ' is not in this query. The table' + (B.src.length > 1 ? 's are ' : ' is ') + B.src.map(function (x) { return x.t.name; }).join(', ') + '.', e);
        k = fieldIdx(B.src[s].t, e.name); if (k >= 0) hits.push([s, k]);
      } else for (s = 0; s < B.src.length; s++) { k = fieldIdx(B.src[s].t, e.name); if (k >= 0) hits.push([s, k]); }
      if (!hits.length) {
        var names = [], pool = e.table ? [B.src[s]] : B.src;
        pool.forEach(function (x) { x.t.fields.forEach(function (f) { names.push(f.name); }); });
        var g = closest(e.name, names), m = 'There is no field called ' + e.name + ' in ' + (pool.length === 1 ? 'the table ' + pool[0].t.name : 'these tables') + '.';
        if (g) m += ' Did you mean ' + g + '?';
        if (e.val && !e.table) m += ' If ' + e.name + ' is a text value, put it in quotes: \'' + e.name + '\'.';
        else if (!g && pool.length === 1) m += ' Its fields are: ' + names.join(', ') + '.';
        fail(m, e);
      }
      if (hits.length > 1) fail(e.name + ' is a field in more than one table. Write the table name first: ' + hits.map(function (h) { return B.src[h[0]].t.name + '.' + e.name; }).join(' or ') + '.', e);
      e.si = hits[0][0]; e.fi = hits[0][1]; e.f = B.src[e.si].t.fields[e.fi];
      return (e.ty = cat(e.f.type));
    case 'agg':
      if (!agg) fail(e.fn + ' cannot be used here. ' + (B.inAgg ? 'One function cannot go inside another.' : 'It belongs in the list of fields after SELECT' + (B.O ? '.' : ' (or in ORDER BY).')), e);
      if (e.star) return (e.ty = 'num');
      B.inAgg = true; ta = bind(e.arg, B, false); B.inAgg = false;
      if (e.fn !== 'COUNT' && ta !== 'num') fail(e.fn + ' needs a number field. ' + (inner(e.arg).k === 'col' ? inner(e.arg).f.name + ' holds ' + (ta === 'text' ? 'text' : ta === 'bool' ? 'Boolean values' : ta + 's') + ' (' + typeLabel(inner(e.arg).f) + ').' : 'This is not a number.'), e.arg);
      return (e.ty = 'num');
    case 'neg':
      if (bind(e.a, B, agg) !== 'num') fail('A minus sign can only go in front of a number.', e);
      return (e.ty = 'num');
    case 'bin':
      ta = bind(e.a, B, agg); tb = bind(e.b, B, agg);
      if (ta !== 'num' || tb !== 'num') fail('Arithmetic (' + e.op + ') only works on numbers. ' + label(ta !== 'num' ? e.a : e.b) + ' is not a number.', ta !== 'num' ? e.a : e.b);
      return (e.ty = 'num');
    case 'cmp':
      ta = bind(e.a, B, agg); tb = bind(e.b, B, agg); unify(e.a, e.b, ta, tb, e, B);
      return (e.ty = 'bool');
    case 'like':
      ta = bind(e.a, B, agg); tb = bind(e.pat, B, agg);
      if (ta !== 'text') fail('LIKE compares text. ' + label(e.a) + ' does not hold text.', e.a);
      if (tb !== 'text') fail('LIKE needs a pattern in quotes, for example LIKE \'S%\'.', e.pat);
      if (inner(e.pat).k === 'str' && /[*?]/.test(inner(e.pat).v) && inner(e.pat).v.indexOf('%') < 0) B.warn.push('In this lab the wildcard for LIKE is % (any characters), not * or ?.');
      return (e.ty = 'bool');
    case 'between':
      ta = bind(e.a, B, agg); unify(e.a, e.lo, ta, bind(e.lo, B, agg), e, B); unify(e.a, e.hi, ta, bind(e.hi, B, agg), e, B);
      return (e.ty = 'bool');
    case 'in':
      ta = bind(e.a, B, agg); e.list.forEach(function (x) { unify(e.a, x, ta, bind(x, B, agg), e, B); });
      return (e.ty = 'bool');
    case 'isnull': bind(e.a, B, agg); return (e.ty = 'bool');
    case 'and': case 'or':
      ta = bind(e.a, B, agg); tb = bind(e.b, B, agg);
      if (ta !== 'bool' || tb !== 'bool') fail(U(e.k) + ' joins two conditions. Each side must be a full comparison, for example Price > 10 ' + U(e.k) + ' Stock < 5.', ta !== 'bool' ? e.a : e.b);
      return (e.ty = 'bool');
    case 'not':
      if (bind(e.a, B, agg) !== 'bool') fail('NOT must be followed by a condition, for example NOT Price > 10.', e.a);
      return (e.ty = 'bool');
  }
  fail('This part of the script could not be understood.', e);
}
/* make a value written in the script match the type of the field it is compared with */
function unify(a, b, ta, tb, e, B) {
  if (ta === tb) return;
  if (ta === 'null' || tb === 'null') fail('To test for an empty value write IS NULL, not = NULL.', e);
  var ia = inner(a), ib = inner(b), lit = isLit(ib) ? ib : isLit(ia) ? ia : null, other = lit === ib ? a : b, to = lit === ib ? ta : tb, nm = label(other), d;
  if (!lit) fail(label(a) + ' and ' + label(b).replace('This', 'this') + ' hold different types of data, so they cannot be compared.', e);
  if (to === 'date' && lit.k === 'str') { d = normDate(lit.v); if (!d) fail('\'' + lit.v + '\' is not a date this lab can read. Write a date in quotes as \'YYYY-MM-DD\', for example \'2025-03-14\'.', lit); lit.v = d; return; }
  if (to === 'time' && lit.k === 'str') { d = normTime(lit.v); if (!d) fail('\'' + lit.v + '\' is not a time this lab can read. Write a time in quotes as \'HH:MM\', for example \'15:30\'.', lit); lit.v = d; return; }
  if (to === 'num' && lit.k === 'str') {
    if (/^\s*-?\d+(\.\d+)?\s*$/.test(lit.v)) { lit.v = parseFloat(lit.v); lit.k = 'num'; B.warn.push(nm + ' holds numbers, so the value does not need quotes: write ' + lit.v + '.'); return; }
    fail(nm + ' holds numbers, but \'' + lit.v + '\' is text. Compare it with a number, without quotes.', lit);
  }
  if (to === 'text' && lit.k === 'num') fail(nm + ' holds text, so the value needs quotes: \'' + lit.raw + '\'.', lit);
  if (to === 'bool' && lit.k === 'str' && /^(true|false|yes|no)$/i.test(lit.v)) { lit.v = /^(true|yes)$/i.test(lit.v); lit.k = 'bool'; B.warn.push(nm + ' is a Boolean field. Write TRUE or FALSE without quotes.'); return; }
  if (to === 'bool') fail(nm + ' is a Boolean field. Compare it with TRUE or FALSE, without quotes.', lit);
  if (lit.k === 'bool') fail(nm + ' is not a Boolean field, so it cannot be compared with ' + (lit.v ? 'TRUE' : 'FALSE') + '.', lit);
  if (to === 'date' || to === 'time') fail(nm + ' holds a ' + to + '. Write the value in quotes, for example ' + (to === 'date' ? '\'2025-03-14\'' : '\'15:30\'') + '.', lit);
  fail('These two values are different types of data, so they cannot be compared.', e);
}
function cmpVal(a, b) {
  if (a === b) return 0;
  if (a === null) return -1; if (b === null) return 1;
  if (typeof a === 'string' && typeof b === 'string') { var x = a.toLowerCase(), y = b.toLowerCase(); return x < y ? -1 : x > y ? 1 : a < b ? -1 : 1; }
  return a < b ? -1 : a > b ? 1 : 0;
}
function tidy(x) { return Math.round(x * 1e9) / 1e9; }
function ev(e, env, R) {
  var a, b, r;
  switch (e.k) {
    case 'num': case 'str': case 'bool': return e.v;
    case 'null': return null;
    case 'par': return ev(e.a, env, R);
    case 'col': return env.rows[e.si][e.fi];
    case 'neg': a = ev(e.a, env, R); return a === null ? null : -a;
    case 'bin':
      a = ev(e.a, env, R); b = ev(e.b, env, R); if (a === null || b === null) return null;
      if (e.op === '/' && b === 0) fail('This divides by zero.', e);
      return tidy(e.op === '+' ? a + b : e.op === '-' ? a - b : e.op === '*' ? a * b : a / b);
    case 'agg':
      var g = env.group || [], vals = [];
      if (e.star) return g.length;
      g.forEach(function (c) { var v = ev(e.arg, { rows: c }, R); if (v !== null) vals.push(v); });
      if (e.distinct) vals = vals.filter(function (v, k) { return vals.indexOf(v) === k; });
      if (e.fn === 'COUNT') return vals.length;
      if (!vals.length) return null;
      r = vals.reduce(function (x, y) { return x + y; }, 0);
      return tidy(e.fn === 'SUM' ? r : r / vals.length);
    case 'cmp':
      a = ev(e.a, env, R); b = ev(e.b, env, R); if (a === null || b === null) return false;
      if (R && typeof a === 'string' && typeof b === 'string' && a !== b && a.toLowerCase() === b.toLowerCase()) R.caseHint = [a, b];
      r = cmpVal(a, b);
      return e.op === '=' ? a === b : e.op === '<>' ? a !== b : e.op === '<' ? r < 0 : e.op === '>' ? r > 0 : e.op === '<=' ? r <= 0 : r >= 0;
    case 'like':
      a = ev(e.a, env, R); b = ev(e.pat, env, R); if (a === null || b === null) return false;
      r = new RegExp('^' + b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '[\\s\\S]*').replace(/_/g, '[\\s\\S]') + '$', 'i').test(a);
      return e.neg ? !r : r;
    case 'between':
      a = ev(e.a, env, R); var lo = ev(e.lo, env, R), hi = ev(e.hi, env, R); if (a === null || lo === null || hi === null) return false;
      r = cmpVal(a, lo) >= 0 && cmpVal(a, hi) <= 0; return e.neg ? !r : r;
    case 'in':
      a = ev(e.a, env, R); if (a === null) return false;
      r = e.list.some(function (x) { return ev(x, env, R) === a; }); return e.neg ? !r : r;
    case 'isnull': r = ev(e.a, env, R) === null; return e.neg ? !r : r;
    case 'and': return ev(e.a, env, R) === true && ev(e.b, env, R) === true;
    case 'or': return ev(e.a, env, R) === true || ev(e.b, env, R) === true;
    case 'not': return ev(e.a, env, R) !== true;
  }
  return null;
}
function hasAgg(e) { if (!e || typeof e !== 'object') return false; if (e.k === 'agg') return true; return hasAgg(e.a) || hasAgg(e.b) || hasAgg(e.lo) || hasAgg(e.hi) || hasAgg(e.pat) || (e.list ? e.list.some(hasAgg) : false); }
/* the first field used outside COUNT / SUM / AVG that is not a GROUP BY field */
function bare(e, G) {
  if (!e || typeof e !== 'object' || e.k === 'agg') return null;
  if (e.k === 'col') return G.some(function (g) { return g.si === e.si && g.fi === e.fi; }) ? null : e;
  var r = bare(e.a, G) || bare(e.b, G) || bare(e.lo, G) || bare(e.hi, G) || bare(e.pat, G), k;
  if (!r && e.list) for (k = 0; k < e.list.length && !r; k++) r = bare(e.list[k], G);
  return r;
}
function numType(e) {
  e = inner(e);
  if (e.k === 'col') return e.f.type;
  if (e.k === 'agg') return e.fn === 'COUNT' ? 'INTEGER' : e.fn === 'AVG' ? 'REAL' : numType(e.arg);
  if (e.k === 'num') return isInt(e.v) ? 'INTEGER' : 'REAL';
  if (e.k === 'neg') return numType(e.a);
  if (e.k === 'bin') { if (e.op === '/') return 'NUM'; var x = numType(e.a), y = numType(e.b); return x === 'REAL' || y === 'REAL' ? 'REAL' : x === 'NUM' || y === 'NUM' ? 'NUM' : 'INTEGER'; }
  return 'NUM';
}

/* ---------- 1d. running each kind of statement ---------- */
function execSelect(st, db, R, src) {
  var S = [], B = { src: S, warn: R.warn, O: R.O }, combos, k;
  st.from.forEach(function (f, n) {
    var t = getTable(db, f.tok), al = f.alias ? f.alias.v : t.name;
    S.forEach(function (s) { if (U(s.alias) === U(al)) fail('The table ' + al + ' is in this query twice. Each table is named once.', f.tok); });
    S.push({ alias: al, t: t });
    if (f.on && bind(f.on, B, false) !== 'bool') fail('ON needs a condition that links the two tables, for example ON Student.ClassID = Class.ClassID.', f.on);
    if (!n) combos = t.rows.map(function (r) { return [r]; });
    else {
      var nx = [];
      combos.forEach(function (c) {
        t.rows.forEach(function (r) { var cand = c.concat([r]); if (!f.on || ev(f.on, { rows: cand }, R) === true) nx.push(cand); });
        if (nx.length > 50000) fail('This query pairs up more than 50 000 rows. Link the tables with INNER JOIN ... ON.', f.tok);
      });
      combos = nx;
    }
  });
  if (st.where) {
    if (bind(st.where, B, false) !== 'bool') fail('A WHERE condition must be a comparison, for example ' + S[0].t.fields[0].name + ' = ' + (cat(S[0].t.fields[0].type) === 'num' ? '5' : '\'A1\'') + '.', st.where);
    combos = combos.filter(function (c) { return ev(st.where, { rows: c }, R) === true; });
  } else if (S.length > 1 && st.from.some(function (f, n) { return n && !f.on; })) R.warn.push('These tables are not linked, so every record of one table is paired with every record of the other. Link them in WHERE or with INNER JOIN ... ON.');
  var items = [];
  st.items.forEach(function (it) {
    if (it.star) {
      var any = false;
      S.forEach(function (s, si) {
        if (it.table && U(it.table) !== U(s.alias) && U(it.table) !== U(s.t.name)) return;
        any = true; s.t.fields.forEach(function (f, fi) { items.push({ e: { k: 'col', name: f.name, si: si, fi: fi, f: f, ty: cat(f.type), p: it.p, q: it.q }, alias: null }); });
      });
      if (!any) fail('The table ' + it.table + ' is not in this query.', it);
    } else { bind(it.e, B, true); items.push({ e: it.e, alias: it.alias ? it.alias.v : null }); }
  });
  var order = st.order || [];
  order.forEach(function (o) {
    var c = inner(o.e); o.idx = null;
    if (c.k === 'col' && !c.table) for (k = 0; k < items.length; k++) if (items[k].alias && U(items[k].alias) === U(c.name)) o.idx = k;
    if (o.idx === null) bind(o.e, B, true);
  });
  var grouped = !!st.group || items.some(function (it) { return hasAgg(it.e); }) || order.some(function (o) { return o.idx === null && hasAgg(o.e); });
  var out;
  if (grouped) {
    var G = [];
    (st.group || []).forEach(function (g) { B.inAgg = false; bind(g, B, false); if (inner(g).k === 'col') G.push(inner(g)); });
    var check = function (e, isOrder) {
      var c = bare(e, G); if (!c) return;
      if (st.group) fail(c.f.name + ' is ' + (isOrder ? 'used in ORDER BY' : 'displayed') + ' but it is not in GROUP BY. Every field in the SELECT list must be in GROUP BY or inside ' + 'COUNT, SUM or AVG.', c);
      fail(c.f.name + ' cannot be ' + (isOrder ? 'used in ORDER BY' : 'displayed') + ' in the same query as ' + (R.O ? 'SUM or COUNT' : 'COUNT, SUM or AVG') + '. That query gives one row for the whole table.' + (R.O ? ' Remove ' + c.f.name + '.' : ' To get one row for each ' + c.f.name + ', add GROUP BY ' + c.f.name + '.'), c);
    };
    items.forEach(function (it) { check(it.e, false); });
    order.forEach(function (o) { if (o.idx === null) check(o.e, true); });
    var groups;
    if (st.group) {
      var map = {}, keys = [];
      combos.forEach(function (c) { var key = JSON.stringify(st.group.map(function (g) { return ev(g, { rows: c }, R); })); if (!map[key]) { map[key] = []; keys.push(key); } map[key].push(c); });
      groups = keys.map(function (key) { return map[key]; });
    } else groups = [combos];
    var blank = S.map(function (s) { return s.t.fields.map(function () { return null; }); });
    out = groups.map(function (g) { var env = { rows: g[0] || blank, group: g }; return { env: env, v: items.map(function (it) { return ev(it.e, env, R); }) }; });
  } else out = combos.map(function (c) { var env = { rows: c }; return { env: env, v: items.map(function (it) { return ev(it.e, env, R); }) }; });
  if (order.length) {
    out.forEach(function (r, n) { r.n = n; r.key = order.map(function (o) { return o.idx !== null ? r.v[o.idx] : ev(o.e, r.env, R); }); });
    out.sort(function (x, y) { for (var j = 0; j < order.length; j++) { var c = cmpVal(x.key[j], y.key[j]); if (c) return order[j].desc ? -c : c; } return x.n - y.n; });
  }
  if (st.distinct) { var seen = {}; out = out.filter(function (r) { var key = JSON.stringify(r.v); if (seen[key]) return false; seen[key] = 1; return true; }); }
  var cols = items.map(function (it) {
    var e = inner(it.e), ty = it.e.ty;
    return { name: it.alias || (e.k === 'col' ? e.f.name : src.slice(it.e.p, it.e.q).replace(/\s+/g, ' ')), col: e.k === 'col' ? e : null,
      type: ty === 'num' ? numType(e) : ty === 'bool' ? 'BOOLEAN' : ty === 'date' ? 'DATE' : ty === 'time' ? 'TIME' : 'VARCHAR' };
  });
  cols.forEach(function (c, n) { if (c.col && !items[n].alias && cols.some(function (d, m) { return m !== n && U(d.name) === U(c.name); })) c.full = S[c.col.si].t.name + '.' + c.name; });
  cols = cols.map(function (c) { return { name: c.full || c.name, type: c.type }; });
  return { kind: 'rows', cols: cols, rows: out.map(function (r) { return r.v; }), ordered: !!order.length, keys: order.length ? out.map(function (r) { return JSON.stringify(r.key); }) : null };
}

/* check one value against the data type of the field it is going into */
function fit(v, f, at) {
  if (v === null) return null;
  var c = cat(f.type), d;
  if (c === 'num') {
    if (typeof v !== 'number') fail(f.name + ' is ' + (f.type === 'INTEGER' ? 'an INTEGER' : 'a REAL') + ' field, so it needs a number without quotes.', at);
    if (f.type === 'INTEGER' && !isInt(v)) fail(f.name + ' is an INTEGER field, so it cannot store ' + v + '. Use a whole number.', at);
    return v;
  }
  if (c === 'text') {
    if (typeof v !== 'string') fail(f.name + ' is a text field (' + typeLabel(f) + '), so the value needs quotes' + (typeof v === 'number' ? ': \'' + v + '\'' : '') + '.', at);
    var max = f.type === 'CHARACTER' ? (f.len || 1) : f.len;
    if (max && v.length > max) fail('\'' + v + '\' has ' + v.length + ' characters, but ' + f.name + ' is ' + (f.type === 'CHARACTER' && !f.len ? 'a CHARACTER field, which stores one character.' : typeLabel(f) + '.'), at);
    return v;
  }
  if (c === 'bool') { if (typeof v !== 'boolean') fail(f.name + ' is a BOOLEAN field. Use TRUE or FALSE, without quotes.', at); return v; }
  if (c === 'date') { d = typeof v === 'string' ? normDate(v) : null; if (!d) fail(f.name + ' is a DATE field. Write the date in quotes as \'YYYY-MM-DD\', for example \'2025-03-14\'.', at); return d; }
  d = typeof v === 'string' ? normTime(v) : null; if (!d) fail(f.name + ' is a TIME field. Write the time in quotes as \'HH:MM\', for example \'15:30\'.', at); return d;
}
function show(v) { return v === null ? 'NULL' : typeof v === 'string' ? '\'' + v + '\'' : typeof v === 'boolean' ? (v ? 'TRUE' : 'FALSE') : String(v); }
function checkKeys(t, at) {
  if (!t.pk.length) return;
  var idx = t.pk.map(function (n) { return fieldIdx(t, n); }), seen = {};
  t.rows.forEach(function (row) {
    idx.forEach(function (k) { if (row[k] === null) fail('The primary key ' + t.fields[k].name + ' cannot be left empty. Every record needs its own value.', at); });
    var key = JSON.stringify(idx.map(function (k) { return row[k]; }));
    if (seen[key]) fail('Two records in ' + t.name + ' would have the same primary key (' + idx.map(function (k) { return t.fields[k].name + ' = ' + show(row[k]); }).join(', ') + '). A primary key must be different for every record.', at);
    seen[key] = 1;
  });
}
function checkRefs(db, target, at, verb) {
  db.order.forEach(function (key) {
    var t = db.tables[key];
    t.fks.forEach(function (fk) {
      var rt = db.tables[U(fk.refTable)]; if (!rt) return;
      var ri = fieldIdx(rt, fk.refField), fi = fieldIdx(t, fk.field), have = {};
      rt.rows.forEach(function (r) { have[JSON.stringify(r[ri])] = 1; });
      var bad = t.rows.filter(function (r) { return r[fi] !== null && !have[JSON.stringify(r[fi])]; });
      if (!bad.length) return;
      if (t === target) fail('There is no record in ' + rt.name + ' with ' + fk.refField + ' = ' + show(bad[0][fi]) + '. ' + fk.field + ' is a foreign key, so its value must match a primary key in ' + rt.name + '.', at);
      fail(plural(bad.length, 'record') + ' in ' + t.name + ' still use' + (bad.length === 1 ? 's' : '') + ' ' + fk.field + ' = ' + show(bad[0][fi]) + ' as a foreign key, so that record in ' + rt.name + ' cannot be ' + verb + '. Change or delete the records in ' + t.name + ' first.', at);
    });
  });
}
function noField(name, t) { var g = closest(name, t.fields.map(function (f) { return f.name; })); return 'There is no field called ' + name + ' in the table ' + t.name + '.' + (g ? ' Did you mean ' + g + '?' : ' Its fields are: ' + t.fields.map(function (f) { return f.name; }).join(', ') + '.'); }

function execInsert(st, db, R) {
  var t = getTable(db, st.table), idx, added = [];
  if (st.cols) {
    idx = st.cols.map(function (c) { var k = fieldIdx(t, c.v); if (k < 0) fail(noField(c.v, t), c); return k; });
    idx.forEach(function (k, n) { if (idx.indexOf(k) !== n) fail('The field ' + t.fields[k].name + ' is listed twice.', st.cols[n]); });
  } else idx = t.fields.map(function (f, k) { return k; });
  st.rows.forEach(function (r) {
    if (r.vals.length !== idx.length) fail((st.cols ? 'You listed ' + plural(idx.length, 'field') + ' but gave ' + plural(r.vals.length, 'value') + '. Each field needs one value.' : 'The table ' + t.name + ' has ' + plural(idx.length, 'field') + ', but you gave ' + plural(r.vals.length, 'value') + '. Give one value for every field in the order of the table, or list the fields you are filling in.'), r);
    var row = t.fields.map(function () { return null; });
    r.vals.forEach(function (e, j) { bind(e, { src: [], warn: R.warn }, false); row[idx[j]] = fit(ev(e, { rows: [] }, R), t.fields[idx[j]], e); });
    t.rows.push(row); added.push(t.rows.length - 1);
    checkKeys(t, r); checkRefs(db, t, r, 'changed');
  });
  return { kind: 'table', table: t.name, marks: added, msg: plural(added.length, 'record') + ' added to ' + t.name + '.' };
}
function execUpdate(st, db, R) {
  var t = getTable(db, st.table), B = { src: [{ alias: t.name, t: t }], warn: R.warn }, changed = [];
  st.sets.forEach(function (s) {
    s.fi = fieldIdx(t, s.f.v); if (s.fi < 0) fail(noField(s.f.v, t), s.f);
    bind(s.e, B, false); if (isLit(inner(s.e))) fit(inner(s.e).v, t.fields[s.fi], s.e);
  });
  if (st.where && bind(st.where, B, false) !== 'bool') fail('A WHERE condition must be a comparison, for example ' + t.fields[0].name + ' = 5.', st.where);
  t.rows.forEach(function (row, ri) {
    if (st.where && ev(st.where, { rows: [row] }, R) !== true) return;
    var nv = st.sets.map(function (s) { return fit(ev(s.e, { rows: [row] }, R), t.fields[s.fi], s.e); });
    st.sets.forEach(function (s, j) { row[s.fi] = nv[j]; }); changed.push(ri);
  });
  checkKeys(t, st.sets[0].e); checkRefs(db, t, st, 'changed');
  return { kind: 'table', table: t.name, marks: changed, msg: !changed.length ? 'No record in ' + t.name + ' matched the WHERE condition, so nothing was changed.' : plural(changed.length, 'record') + ' changed in ' + t.name + '.' + (st.where ? '' : ' There is no WHERE, so every record was changed.') };
}
function execDelete(st, db, R) {
  var t = getTable(db, st.table), B = { src: [{ alias: t.name, t: t }], warn: R.warn }, before = t.rows.length;
  if (st.where && bind(st.where, B, false) !== 'bool') fail('A WHERE condition must be a comparison, for example ' + t.fields[0].name + ' = 5.', st.where);
  t.rows = t.rows.filter(function (row) { return st.where ? ev(st.where, { rows: [row] }, R) !== true : false; });
  checkRefs(db, null, st, 'deleted');
  var n = before - t.rows.length;
  return { kind: 'table', table: t.name, marks: [], msg: !n ? 'No record in ' + t.name + ' matched the WHERE condition, so nothing was deleted.' : plural(n, 'record') + ' deleted from ' + t.name + '.' + (st.where ? '' : ' There is no WHERE, so every record was deleted.') };
}
/* add the fields and keys described by a CREATE TABLE or ALTER TABLE ADD statement to table t */
function applyDef(st, db, t) {
  st.fields.forEach(function (f) {
    if (fieldIdx(t, f.name) >= 0) fail('The table ' + t.name + ' already has a field called ' + f.name + '.', f.tok);
    t.fields.push({ name: f.name, type: f.type, len: f.len }); t.rows.forEach(function (r) { r.push(null); });
  });
  if (st.pk) {
    if (t.pk.length) fail(t.name + ' already has a primary key (' + t.pk.join(', ') + '). A table has one primary key.', st.pkTok);
    t.pk = st.pk.map(function (p) { var k = fieldIdx(t, p.v); if (k < 0) fail('PRIMARY KEY names the field ' + p.v + ', but ' + t.name + ' has no field called ' + p.v + '.', p); return t.fields[k].name; });
    checkKeys(t, st.pkTok);
  }
  st.fks.forEach(function (fk) {
    var k = fieldIdx(t, fk.f.v); if (k < 0) fail('FOREIGN KEY names the field ' + fk.f.v + ', but ' + t.name + ' has no field called ' + fk.f.v + '. Define the field first.', fk.f);
    var rt = U(fk.table.v) === U(t.name) ? t : getTable(db, fk.table), rf = fk.field ? fk.field.v : rt.pk[0];
    if (!rf) fail(rt.name + ' has no primary key for the foreign key to link to.', fk.table);
    var rk = fieldIdx(rt, rf); if (rk < 0) fail(noField(rf, rt), fk.field);
    if (rt.pk.length !== 1 || U(rt.pk[0]) !== U(rf)) fail(rt.fields[rk].name + ' is not the primary key of ' + rt.name + (rt.pk.length ? ' (its primary key is ' + rt.pk.join(', ') + ')' : '') + '. A foreign key links to the primary key of the other table.', fk.field || fk.table);
    if (cat(t.fields[k].type) !== cat(rt.fields[rk].type)) fail(t.fields[k].name + ' is ' + typeLabel(t.fields[k]) + ' here, but ' + rt.fields[rk].name + ' is ' + typeLabel(rt.fields[rk]) + ' in ' + rt.name + '. A foreign key has the same data type as the primary key it links to.', fk.f);
    if (t.fks.some(function (x) { return U(x.field) === U(fk.f.v); })) fail(t.fields[k].name + ' is already a foreign key.', fk.f);
    t.fks.push({ field: t.fields[k].name, refTable: rt.name, refField: rt.fields[rk].name });
  });
}
function execCreate(st, db) {
  if (db.tables[U(st.table.v)]) fail('A table called ' + db.tables[U(st.table.v)].name + ' already exists in this database.', st.table);
  var t = { name: st.table.v, fields: [], pk: [], fks: [], rows: [] };
  applyDef(st, db, t);
  db.tables[U(t.name)] = t; db.order.push(U(t.name));
  return { kind: 'schema', table: t.name, msg: 'Table ' + t.name + ' created with ' + plural(t.fields.length, 'field') + '. It has no records yet.' + (t.pk.length ? '' : ' It has no primary key.') };
}
function execAlter(st, db) {
  var t = getTable(db, st.table); applyDef(st, db, t); checkRefs(db, t, st, 'changed');
  return { kind: 'schema', table: t.name, msg: 'Table ' + t.name + ' changed.' + (st.fields.length ? ' The new field ' + st.fields[0].name + ' is empty (NULL) in every existing record.' : '') };
}
function exec(st, db, R, src) {
  switch (st.kind) {
    case 'select': return execSelect(st, db, R, src);
    case 'insert': return execInsert(st, db, R);
    case 'update': return execUpdate(st, db, R);
    case 'delete': return execDelete(st, db, R);
    case 'create': return execCreate(st, db);
    case 'alter': return execAlter(st, db);
    case 'createdb': db.created = (db.created || []).concat([st.name.v]); return { kind: 'msg', msg: 'Database ' + st.name.v + ' created. A new database is empty until tables are added with CREATE TABLE. This lab keeps working in the sample database.' };
  }
}
function clone(db) { return JSON.parse(JSON.stringify(db)); }
/* run a whole script on a copy of db. Nothing is changed unless every statement works. */
function run(src, db, level) {
  var R = { warn: [], caseHint: null, O: level === 'o' }, out = { ok: false, results: [], warn: R.warn };
  try {
    var sts = parse(src, level);
    if (!sts.length) fail('There is no SQL here yet. Type a script first.', 0);
    var work = clone(db);
    sts.forEach(function (st) { out.results.push(exec(st, work, R, src)); });
    out.ok = true; out.db = work; out.last = out.results[out.results.length - 1]; out.caseHint = R.caseHint;
  } catch (e) {
    var crash = !(e instanceof SqlError);
    if (crash) { out.crash = String(e && e.message); e = new SqlError('This script could not be run. Check it for missing words or symbols.', -1); }
    var pos = Math.max(0, Math.min(e.pos, src.length)), before = src.slice(0, pos), line = before.split('\n').length, col = pos - before.lastIndexOf('\n');
    out.error = { msg: e.msg, pos: e.pos, len: e.len, line: e.pos < 0 ? 0 : line, col: e.pos < 0 ? 0 : col, text: e.pos < 0 ? '' : src.split('\n')[line - 1] || '' };
  }
  return out;
}

/* ---------- 1e. comparing two results ---------- */
function cell(v) { return v === null ? 'N' : typeof v === 'number' ? '#' + Math.round(v * 1e6) / 1e6 : typeof v === 'boolean' ? (v ? 'T' : 'F') : 'S' + v; }
function perms(n) { if (n > 5) return [range(n)]; var out = []; (function go(a, rest) { if (!rest.length) { out.push(a); return; } rest.forEach(function (x, k) { go(a.concat([x]), rest.slice(0, k).concat(rest.slice(k + 1))); }); })([], range(n)); return out; }
function range(n) { var a = [], k; for (k = 0; k < n; k++) a.push(k); return a; }
function compareResults(S, M, ordered) {
  if (S.cols.length !== M.cols.length) return { ok: false, why: 'cols' };
  if (S.rows.length !== M.rows.length) return { ok: false, why: 'rows' };
  var SEP = '\u0001', SEP2 = '\u0002', n = M.cols.length, id = range(n), same = false;
  function key(r, p) { return p.map(function (j) { return cell(r[j]); }).join(SEP); }
  var mk = M.rows.map(function (r) { return key(r, id); }), sorted = mk.slice().sort().join(SEP2), want = (M.keys || mk).join(SEP2), ps = perms(n), k;
  for (k = 0; k < ps.length; k++) {
    var sk = S.rows.map(function (r) { return key(r, ps[k]); });
    if (sk.slice().sort().join(SEP2) !== sorted) continue;
    same = true; if (!ordered) return { ok: true };
    var q = {}; mk.forEach(function (x, j) { (q[x] = q[x] || []).push(M.keys ? M.keys[j] : x); });
    if (sk.map(function (x) { return q[x].shift(); }).join(SEP2) === want) return { ok: true };
  }
  return { ok: false, why: same ? 'order' : 'values' };
}
function compareTables(a, b) {     /* same records, in any order */
  if (!a || !b) return false;
  var ka = a.rows.map(function (r) { return r.map(cell).join('\u0001'); }).sort(), kb = b.rows.map(function (r) { return r.map(cell).join('\u0001'); }).sort();
  return a.fields.length === b.fields.length && ka.join('\u0002') === kb.join('\u0002');
}
function compareSchema(a, b) {     /* returns a list of differences in plain English (empty when the same) */
  var out = [];
  if (!a) return ['The table has not been created.'];
  b.fields.forEach(function (f) {
    var k = fieldIdx(a, f.name);
    if (k < 0) { out.push('The field ' + f.name + ' is missing.'); return; }
    if (typeLabel(a.fields[k]) !== typeLabel(f)) out.push('The field ' + f.name + ' should be ' + typeLabel(f) + ', but yours is ' + typeLabel(a.fields[k]) + '.');
  });
  a.fields.forEach(function (f) { if (fieldIdx(b, f.name) < 0) out.push('The field ' + f.name + ' is not asked for.'); });
  var pa = a.pk.map(U).sort().join(','), pb = b.pk.map(U).sort().join(',');
  if (pa !== pb) out.push(pa ? 'The primary key should be ' + b.pk.join(', ') + ', but yours is ' + a.pk.join(', ') + '.' : 'The primary key (' + b.pk.join(', ') + ') has not been set.');
  function fkKey(x) { return U(x.field + '>' + x.refTable + '.' + x.refField); }
  var fa = a.fks.map(fkKey);
  b.fks.forEach(function (x) { if (fa.indexOf(fkKey(x)) < 0) out.push('The foreign key ' + x.field + ' that links to ' + x.refTable + '(' + x.refField + ') is missing or wrong.'); });
  if (a.fks.length > b.fks.length) out.push('There is a foreign key that is not asked for.');
  return out;
}
/* the same database with the values of the non-key fields moved between records: used as second, hidden test data */
function variant(db) {
  var v = clone(db);
  v.order.forEach(function (key) {
    var t = v.tables[key], n = t.rows.length, keep = {};
    t.pk.forEach(function (p) { keep[U(p)] = 1; }); t.fks.forEach(function (f) { keep[U(f.field)] = 1; });
    t.fields.forEach(function (f, j) {
      if (keep[U(f.name)] || n < 2) return;
      var colv = t.rows.map(function (r) { return r[j]; }), sh = 1 + (j * 2) % (n - 1);
      t.rows.forEach(function (r, k) { r[j] = colv[(k + sh) % n]; });
    });
  });
  return v;
}
function fmtReal(v) { var r = Math.round(v * 1e4) / 1e4, s = r.toFixed(4).replace(/0+$/, ''); return (s.split('.')[1] || '').length < 2 ? r.toFixed(2) : s; }
function fmt(v, type) { return v === null ? 'NULL' : typeof v === 'boolean' ? (v ? 'TRUE' : 'FALSE') : typeof v === 'number' ? (type === 'REAL' || !isInt(v) ? fmtReal(v) : String(v)) : String(v); }

/* =====================================================================================
   2. Sample databases
   ===================================================================================== */
function makeDb(spec) {
  var db = { name: spec.name, tables: {}, order: [], created: [] };
  spec.tables.forEach(function (t) {
    var fields = t.fields.map(function (f) { var m = /^(\w+)\s+([A-Z]+)(?:\((\d+)\))?$/.exec(f); return { name: m[1], type: m[2], len: m[3] ? +m[3] : null }; });
    db.tables[U(t.name)] = { name: t.name, fields: fields, pk: t.pk.slice(), fks: (t.fks || []).map(function (x) { return { field: x[0], refTable: x[1], refField: x[2] }; }), rows: t.rows.map(function (r) { return r.slice(); }) };
    db.order.push(U(t.name));
  });
  return db;
}
var Y = true, N = false;
var DBS = {
  school: { name: 'School', about: 'A school keeps its students, classes and teachers in this database.', tables: [
    { name: 'Student', pk: ['StudentID'], fks: [['ClassID', 'Class', 'ClassID']],
      fields: ['StudentID INTEGER', 'FirstName VARCHAR(20)', 'LastName VARCHAR(20)', 'ClassID VARCHAR(3)', 'DateOfBirth DATE', 'Gender CHARACTER', 'ExamMark INTEGER', 'FeesPaid BOOLEAN'],
      rows: [
        [1001, 'Aisha', 'Khan', '10B', '2010-03-14', 'F', 78, Y], [1002, 'Daniel', 'Mensah', '10A', '2010-07-02', 'M', 64, Y],
        [1003, 'Priya', 'Sharma', '10B', '2010-01-25', 'F', 91, Y], [1004, 'Omar', 'Farouk', '11A', '2009-11-30', 'M', 55, N],
        [1005, 'Chen', 'Li', '10A', '2010-05-19', 'M', 82, Y], [1006, 'Fatima', 'Noor', '11B', '2009-04-08', 'F', 73, Y],
        [1007, 'Lucas', 'Silva', '10B', '2010-09-11', 'M', 47, N], [1008, 'Zainab', 'Hussain', '11A', '2009-02-17', 'F', 88, Y],
        [1009, 'Ethan', 'Clarke', '10B', '2010-06-06', 'M', 69, Y], [1010, 'Mei', 'Tanaka', '11B', '2009-08-23', 'F', 95, Y],
        [1011, 'Ravi', 'Patel', '10A', '2010-12-01', 'M', 38, N], [1012, 'Sara', 'Ali', '10B', '2010-04-27', 'F', 84, Y],
        [1013, 'Tomas', 'Garcia', '11A', '2009-06-15', 'M', 71, Y], [1014, 'Hannah', 'Osei', '10A', '2010-02-09', 'F', 59, N],
        [1015, 'Yusuf', 'Demir', '11B', '2009-10-05', 'M', 66, Y], [1016, 'Nadia', 'Rahman', '10B', '2010-08-30', 'F', 52, Y]] },
    { name: 'Class', pk: ['ClassID'], fks: [['TeacherID', 'Teacher', 'TeacherID']],
      fields: ['ClassID VARCHAR(3)', 'Room VARCHAR(4)', 'TeacherID VARCHAR(3)'],
      rows: [['10A', 'R12', 'T01'], ['10B', 'R14', 'T03'], ['11A', 'L02', 'T02'], ['11B', 'L05', 'T04']] },
    { name: 'Teacher', pk: ['TeacherID'],
      fields: ['TeacherID VARCHAR(3)', 'Title VARCHAR(4)', 'LastName VARCHAR(20)', 'Subject VARCHAR(20)', 'YearsService INTEGER'],
      rows: [['T01', 'Mrs', 'Ahmed', 'Mathematics', 12], ['T02', 'Mr', 'Brown', 'Physics', 5], ['T03', 'Ms', 'Chowdhury', 'English', 8], ['T04', 'Mr', 'Dlamini', 'Computer Science', 3], ['T05', 'Dr', 'Evans', 'Chemistry', 15]] }] },
  shop: { name: 'Shop', about: 'A school shop records its products, its customers and each order in this database.', tables: [
    { name: 'Product', pk: ['ProductID'],
      fields: ['ProductID VARCHAR(4)', 'Description VARCHAR(30)', 'Category VARCHAR(15)', 'Price REAL', 'Stock INTEGER'],
      rows: [['P101', 'Notebook A4', 'Stationery', 2.5, 120], ['P102', 'Ballpoint pen', 'Stationery', 0.8, 300], ['P103', 'Scientific calculator', 'Electronics', 14.99, 25],
        ['P104', 'USB flash drive 32GB', 'Electronics', 7.5, 40], ['P105', 'School bag', 'Bags', 22, 12], ['P106', 'Geometry set', 'Stationery', 4.25, 60],
        ['P107', 'Headphones', 'Electronics', 18.5, 0], ['P108', 'Lunch box', 'Bags', 6.75, 18], ['P109', 'Highlighter pack', 'Stationery', 3.2, 75], ['P110', 'Wireless mouse', 'Electronics', 11, 8]] },
    { name: 'Customer', pk: ['CustomerID'],
      fields: ['CustomerID INTEGER', 'Name VARCHAR(30)', 'Town VARCHAR(20)', 'Loyalty BOOLEAN'],
      rows: [[201, 'Amara Okafor', 'Leeds', Y], [202, 'Ben Carter', 'York', N], [203, 'Hira Malik', 'Leeds', Y], [204, 'Jonas Weber', 'Hull', N], [205, 'Leila Haddad', 'York', Y], [206, 'Marcus Reid', 'Leeds', N]] },
    { name: 'Orders', pk: ['OrderID'], fks: [['CustomerID', 'Customer', 'CustomerID'], ['ProductID', 'Product', 'ProductID']],
      fields: ['OrderID INTEGER', 'CustomerID INTEGER', 'ProductID VARCHAR(4)', 'Quantity INTEGER', 'OrderDate DATE'],
      rows: [[5001, 201, 'P101', 4, '2025-01-06'], [5002, 203, 'P103', 1, '2025-01-06'], [5003, 202, 'P102', 10, '2025-01-08'], [5004, 201, 'P105', 1, '2025-01-09'],
        [5005, 204, 'P104', 2, '2025-01-12'], [5006, 205, 'P106', 3, '2025-01-12'], [5007, 203, 'P101', 6, '2025-01-15'], [5008, 202, 'P110', 1, '2025-01-17'],
        [5009, 205, 'P103', 2, '2025-01-20'], [5010, 201, 'P109', 5, '2025-01-21'], [5011, 204, 'P108', 1, '2025-01-23'], [5012, 203, 'P102', 20, '2025-01-27']] }] },
  library: { name: 'Library', about: 'A school library records its books, its members and each loan in this database.', tables: [
    { name: 'Book', pk: ['BookID'],
      fields: ['BookID VARCHAR(3)', 'Title VARCHAR(40)', 'Author VARCHAR(25)', 'Genre VARCHAR(12)', 'YearPublished INTEGER', 'Copies INTEGER'],
      rows: [['B01', 'Things Fall Apart', 'Chinua Achebe', 'Fiction', 1958, 3], ['B02', 'A Brief History of Time', 'Stephen Hawking', 'Science', 1988, 2], ['B03', 'Animal Farm', 'George Orwell', 'Fiction', 1945, 4],
        ['B04', 'The Selfish Gene', 'Richard Dawkins', 'Science', 1976, 1], ['B05', 'Nineteen Eighty-Four', 'George Orwell', 'Fiction', 1949, 3], ['B06', 'The Diary of a Young Girl', 'Anne Frank', 'Biography', 1947, 2],
        ['B07', 'Long Walk to Freedom', 'Nelson Mandela', 'Biography', 1994, 1], ['B08', 'Cosmos', 'Carl Sagan', 'Science', 1980, 2], ['B09', 'Pride and Prejudice', 'Jane Austen', 'Fiction', 1813, 2],
        ['B10', 'The Hobbit', 'J. R. R. Tolkien', 'Fantasy', 1937, 5], ['B11', 'A Wizard of Earthsea', 'Ursula K. Le Guin', 'Fantasy', 1968, 1], ['B12', 'I Am Malala', 'Malala Yousafzai', 'Biography', 2013, 2]] },
    { name: 'Member', pk: ['MemberID'],
      fields: ['MemberID INTEGER', 'Name VARCHAR(30)', 'YearGroup INTEGER', 'JoinDate DATE'],
      rows: [[301, 'Grace Mwangi', 10, '2023-09-04'], [302, 'Ibrahim Saleh', 11, '2022-09-05'], [303, 'Sofia Rossi', 10, '2023-09-04'], [304, 'Kwame Boateng', 12, '2021-09-06'], [305, 'Anika Roy', 11, '2022-11-14']] },
    { name: 'Loan', pk: ['LoanID'], fks: [['BookID', 'Book', 'BookID'], ['MemberID', 'Member', 'MemberID']],
      fields: ['LoanID INTEGER', 'BookID VARCHAR(3)', 'MemberID INTEGER', 'DateOut DATE', 'Returned BOOLEAN'],
      rows: [[1, 'B03', 301, '2025-02-03', Y], [2, 'B10', 303, '2025-02-04', Y], [3, 'B02', 304, '2025-02-10', N], [4, 'B05', 301, '2025-02-17', N], [5, 'B08', 302, '2025-02-18', Y],
        [6, 'B03', 305, '2025-02-24', N], [7, 'B12', 303, '2025-03-03', N], [8, 'B01', 304, '2025-03-04', Y], [9, 'B10', 302, '2025-03-10', N], [10, 'B07', 301, '2025-03-11', Y]] }] }
};

/* =====================================================================================
   3. Tasks. Written by EduVerse in the style of Cambridge papers; not taken from a real paper.
      type: write | complete | fix | predict | free.   check: rows (default) | table | schema | db.
   ===================================================================================== */
var TASKS = {
  o: [
    { id: 'o-class', db: 'school', type: 'write', marks: 3, title: 'Students in one class',
      q: 'Write an SQL script to display the first name and the last name of every student in class 10B.',
      model: 'SELECT FirstName, LastName\nFROM Student\nWHERE ClassID = \'10B\';',
      tip: 'SELECT lists the fields to show, FROM names the table and WHERE picks the records. 10B is text, so it goes in quotes.' },
    { id: 'o-complete', db: 'school', type: 'complete', marks: 4, title: 'Complete the query: marks of 80 or more',
      q: 'Complete the SQL script so that it displays the first name and the exam mark of every student with an exam mark of 80 or more, with the highest mark first.',
      code: 'SELECT FirstName, ______\nFROM ______\nWHERE ExamMark ______\nORDER BY ______ ;', ordered: true,
      model: 'SELECT FirstName, ExamMark\nFROM Student\nWHERE ExamMark >= 80\nORDER BY ExamMark DESC;',
      tip: '"80 or more" is >= 80 (not > 80). "Highest first" is descending order, so DESC is needed; without it ORDER BY sorts from lowest to highest.' },
    { id: 'o-predict', db: 'school', type: 'predict', marks: 2, title: 'State the output: AND and ORDER BY',
      q: 'State the output of this SQL script.', code: 'SELECT FirstName, ExamMark\nFROM Student\nWHERE ClassID = \'10A\' AND ExamMark > 60\nORDER BY ExamMark DESC;',
      tip: 'Find the records in class 10A first, keep the ones with a mark above 60, then put them in order with the highest mark first. Only FirstName and ExamMark are shown.' },
    { id: 'o-alpha', db: 'school', type: 'write', marks: 4, title: 'A class in alphabetical order', ordered: true,
      q: 'Write an SQL script to display the first name and the last name of all the students in class 10B, in alphabetical order of last name.',
      model: 'SELECT FirstName, LastName\nFROM Student\nWHERE ClassID = \'10B\'\nORDER BY LastName ASC;',
      tip: 'ORDER BY LastName sorts A to Z. ASC is the default, so it may be left out. ORDER BY always comes after WHERE.' },
    { id: 'o-star', db: 'shop', type: 'write', marks: 3, title: 'All the fields',
      q: 'Write an SQL script to display all the fields for every product with a price greater than 10.00.',
      model: 'SELECT *\nFROM Product\nWHERE Price > 10;',
      tip: '* means every field. Price is a number field, so the value has no quotes.' },
    { id: 'o-cheap', db: 'shop', type: 'write', marks: 4, title: 'Stationery, cheapest first', ordered: true,
      q: 'Write an SQL script to display the description and the price of every product in the Stationery category. The cheapest product must be first.',
      model: 'SELECT Description, Price\nFROM Product\nWHERE Category = \'Stationery\'\nORDER BY Price ASC;',
      tip: 'The text value must match the data exactly: \'Stationery\' with a capital S.' },
    { id: 'o-count', db: 'school', type: 'write', marks: 3, title: 'COUNT: fees not paid',
      q: 'Write an SQL script to display the number of students who have not paid their fees.',
      model: 'SELECT COUNT(StudentID)\nFROM Student\nWHERE FeesPaid = FALSE;',
      tip: 'COUNT counts the records that pass the WHERE condition. A Boolean field is compared with TRUE or FALSE, with no quotes.' },
    { id: 'o-sum', db: 'shop', type: 'write', marks: 3, title: 'SUM: total stock',
      q: 'Write an SQL script to display the total number of items in stock for the products in the Electronics category.',
      model: 'SELECT SUM(Stock)\nFROM Product\nWHERE Category = \'Electronics\';',
      tip: 'SUM adds up a number field. COUNT would only say how many Electronics products there are.' },
    { id: 'o-andor', db: 'school', type: 'write', marks: 4, title: 'AND with OR',
      q: 'Write an SQL script to display the first name, last name and class of every student in class 11A or class 11B whose exam mark is less than 70.',
      model: 'SELECT FirstName, LastName, ClassID\nFROM Student\nWHERE (ClassID = \'11A\' OR ClassID = \'11B\') AND ExamMark < 70;',
      tip: 'AND is worked out before OR. Without the brackets the condition means "11A, or (11B and below 70)", which lets in every student in 11A.' },
    { id: 'o-predict2', db: 'shop', type: 'predict', marks: 3, title: 'State the output: OR',
      q: 'State the output of this SQL script.', code: 'SELECT Description, Stock\nFROM Product\nWHERE Category = \'Electronics\' OR Stock < 15\nORDER BY Stock;',
      tip: 'OR keeps a record when either condition is true, so School bag is included even though it is not Electronics. ORDER BY Stock with no ASC or DESC is ascending.' },
    { id: 'o-books', db: 'library', type: 'write', marks: 4, title: 'Books before 1950', ordered: true,
      q: 'Write an SQL script to display the title and the author of every book published before 1950, with the oldest book first.',
      model: 'SELECT Title, Author\nFROM Book\nWHERE YearPublished < 1950\nORDER BY YearPublished;',
      tip: 'A query can be put in order of a field that is not displayed.' },
    { id: 'o-complete2', db: 'library', type: 'complete', marks: 3, title: 'Complete the query: Science books',
      q: 'Complete the SQL script so that it displays the title of every Science book that the library has more than one copy of.',
      code: 'SELECT ______\nFROM Book\nWHERE Genre = ______ AND Copies ______ ;',
      model: 'SELECT Title\nFROM Book\nWHERE Genre = \'Science\' AND Copies > 1;',
      tip: '"More than one" is > 1. Both conditions must be true, so they are joined with AND.' },
    { id: 'o-loans', db: 'library', type: 'write', marks: 4, title: 'Loans not returned', ordered: true,
      q: 'Write an SQL script to display the loan ID, the book ID and the date out of every loan that has not been returned. The most recent loan must be first.',
      model: 'SELECT LoanID, BookID, DateOut\nFROM Loan\nWHERE Returned = FALSE\nORDER BY DateOut DESC;',
      tip: 'Dates sort from earliest to latest, so "most recent first" is DESC.' },
    { id: 'o-predict3', db: 'shop', type: 'predict', marks: 1, title: 'State the output: SUM',
      q: 'State the output of this SQL script.', code: 'SELECT SUM(Quantity)\nFROM Orders\nWHERE ProductID = \'P101\' OR ProductID = \'P102\';',
      tip: 'Add the Quantity of every order for P101 or P102: 4 + 10 + 6 + 20. SUM gives one number, not a list.' },
    { id: 'o-fix', db: 'school', type: 'fix', marks: 4, title: 'Find and correct the errors', ordered: true,
      q: 'A student wrote this SQL script to display the first name and the last name of the students in class 10A with an exam mark below 60, in order of exam mark (lowest first). The script contains three errors. Correct it.',
      code: 'SELECT FirstName LastName\nFROM Student\nWHERE ClassID = 10A AND ExamMark < 60\nORDER ExamMark;',
      model: 'SELECT FirstName, LastName\nFROM Student\nWHERE ClassID = \'10A\' AND ExamMark < 60\nORDER BY ExamMark;',
      tip: 'The three errors: no comma between the field names, no quotes around the text value 10A, and ORDER without BY.' },
    { id: 'o-not', db: 'shop', type: 'write', marks: 4, title: 'Not equal to',
      q: 'Write an SQL script to display the description and the category of every product that is not in the Stationery category and has a stock greater than 0.',
      model: 'SELECT Description, Category\nFROM Product\nWHERE Category <> \'Stationery\' AND Stock > 0;',
      tip: '<> means "not equal to". NOT Category = \'Stationery\' gives the same result.' },
    { id: 'o-free', db: 'school', type: 'free', title: 'Free practice: your own queries',
      q: 'Choose a database and write any query you like. Press Run to see the result.', code: 'SELECT *\nFROM Student\nWHERE ExamMark >= 70\nORDER BY ExamMark DESC;' }
  ],
  a: [
    { id: 'a-group', db: 'school', type: 'write', marks: 3, title: 'GROUP BY: students in each class',
      q: 'Write an SQL script to display each class ID with the number of students in that class.',
      model: 'SELECT ClassID, COUNT(StudentID)\nFROM Student\nGROUP BY ClassID;',
      tip: 'GROUP BY ClassID makes one group for each class. COUNT then counts the records in each group instead of in the whole table.' },
    { id: 'a-join', db: 'school', type: 'complete', marks: 4, title: 'Complete the query: INNER JOIN',
      q: 'Complete the SQL script so that it displays the first name, the last name and the room of every student who has not paid their fees.',
      code: 'SELECT Student.FirstName, Student.LastName, Class.Room\nFROM Student ______ Class\nON ______ = ______\nWHERE Student.FeesPaid = ______ ;',
      model: 'SELECT Student.FirstName, Student.LastName, Class.Room\nFROM Student INNER JOIN Class\nON Student.ClassID = Class.ClassID\nWHERE Student.FeesPaid = FALSE;',
      tip: 'The room is in Class, the names are in Student. The tables are joined where the foreign key Student.ClassID equals the primary key Class.ClassID.' },
    { id: 'a-predict', db: 'school', type: 'predict', marks: 3, title: 'State the output: AVG with GROUP BY',
      q: 'State the output of this SQL script.', code: 'SELECT ClassID, AVG(ExamMark)\nFROM Student\nWHERE Gender = \'F\'\nGROUP BY ClassID\nORDER BY ClassID;',
      tip: 'WHERE is applied first, so only the female students are grouped. Then AVG works out the mean mark of each class: for 10B, (78 + 91 + 84 + 52) / 4 = 76.25.' },
    { id: 'a-create', db: 'school', type: 'write', check: 'schema', table: 'Detention', marks: 5, title: 'CREATE TABLE with keys',
      q: 'The school adds a table, Detention, to the database.\n• DetentionID: a whole number, the primary key\n• StudentID: a whole number, linked to the Student table\n• DetentionDate: a date\n• StartTime: a time\n• Reason: text of up to 40 characters\n• Served: true or false\nWrite an SQL script to create the table.',
      model: 'CREATE TABLE Detention (\n  DetentionID INTEGER NOT NULL,\n  StudentID INTEGER,\n  DetentionDate DATE,\n  StartTime TIME,\n  Reason VARCHAR(40),\n  Served BOOLEAN,\n  PRIMARY KEY (DetentionID),\n  FOREIGN KEY (StudentID) REFERENCES Student(StudentID)\n);',
      tip: 'Each field has a name and a data type. PRIMARY KEY names the field that identifies each record; FOREIGN KEY ... REFERENCES links StudentID to the primary key of Student.' },
    { id: 'a-alter', db: 'school', type: 'write', check: 'schema', table: 'Teacher', marks: 2, title: 'ALTER TABLE: add a field',
      q: 'Each teacher now has an email address of up to 50 characters. Write an SQL script to add the field Email to the Teacher table.',
      model: 'ALTER TABLE Teacher\nADD Email VARCHAR(50);',
      tip: 'ALTER TABLE changes the structure of a table that already exists. The new field is empty in every existing record.' },
    { id: 'a-insert', db: 'school', type: 'write', check: 'table', table: 'Student', marks: 3, title: 'INSERT INTO: a new student',
      q: 'A new student joins class 11B. Write an SQL script to add this record to the Student table.\nStudentID 1017, Kofi Asante, born on 12 March 2009, male, exam mark 74, fees paid.',
      model: 'INSERT INTO Student (StudentID, FirstName, LastName, ClassID, DateOfBirth, Gender, ExamMark, FeesPaid)\nVALUES (1017, \'Kofi\', \'Asante\', \'11B\', \'2009-03-12\', \'M\', 74, TRUE);',
      tip: 'The values are in the same order as the fields. Text and dates are in quotes; numbers and TRUE are not.' },
    { id: 'a-update', db: 'school', type: 'write', check: 'table', table: 'Student', marks: 3, title: 'UPDATE: change a record',
      q: 'Student 1007 has moved to class 10A and their exam paper has been re-marked: the new mark is 51. Write an SQL script to update the record.',
      model: 'UPDATE Student\nSET ClassID = \'10A\', ExamMark = 51\nWHERE StudentID = 1007;',
      tip: 'Two fields are changed in one SET, separated by a comma. Without the WHERE, every student would be moved to 10A.' },
    { id: 'a-delete', db: 'library', type: 'write', check: 'table', table: 'Loan', marks: 2, title: 'DELETE FROM: returned loans',
      q: 'Write an SQL script to delete every loan that has been returned.',
      model: 'DELETE FROM Loan\nWHERE Returned = TRUE;',
      tip: 'DELETE removes whole records, so no field names are listed. Without the WHERE, every loan would be deleted.' },
    { id: 'a-join2', db: 'school', type: 'write', marks: 5, title: 'INNER JOIN with ORDER BY', ordered: true,
      q: 'Write an SQL script to display the class ID, the room and the last name of the class teacher for every class, in order of class ID.',
      model: 'SELECT Class.ClassID, Class.Room, Teacher.LastName\nFROM Class INNER JOIN Teacher\nON Class.TeacherID = Teacher.TeacherID\nORDER BY Class.ClassID;',
      tip: 'An inner join only shows records that have a match in both tables, so Dr Evans, who has no class, is not in the result.' },
    { id: 'a-sum', db: 'shop', type: 'write', marks: 5, title: 'JOIN, SUM and GROUP BY',
      q: 'Write an SQL script to display the description of each product that has been ordered, with the total quantity ordered of that product.',
      model: 'SELECT Product.Description, SUM(Orders.Quantity)\nFROM Product INNER JOIN Orders\nON Product.ProductID = Orders.ProductID\nGROUP BY Product.Description;',
      tip: 'The join puts the description next to each order. GROUP BY then makes one group for each product and SUM adds the quantities in it.' },
    { id: 'a-avg', db: 'school', type: 'write', marks: 4, title: 'AVG, highest first', ordered: true,
      q: 'Write an SQL script to display each class ID with the average exam mark of that class. The class with the highest average must be first.',
      model: 'SELECT ClassID, AVG(ExamMark)\nFROM Student\nGROUP BY ClassID\nORDER BY AVG(ExamMark) DESC;',
      tip: 'The order of the parts is SELECT, FROM, WHERE, GROUP BY, ORDER BY. A result can be put in order of a function such as AVG.' },
    { id: 'a-predict2', db: 'shop', type: 'predict', marks: 3, title: 'State the output: a join',
      q: 'State the output of this SQL script.', code: 'SELECT Customer.Name, Orders.Quantity\nFROM Customer INNER JOIN Orders\nON Customer.CustomerID = Orders.CustomerID\nWHERE Orders.ProductID = \'P101\' OR Orders.ProductID = \'P103\'\nORDER BY Orders.Quantity DESC;',
      tip: 'Find the four orders for P101 or P103, look up the name of the customer who made each one, then put them in order of quantity, largest first. A customer with two orders appears twice.' },
    { id: 'a-count', db: 'library', type: 'write', marks: 5, title: 'JOIN, COUNT and GROUP BY',
      q: 'Write an SQL script to display the name of each member who has borrowed a book, with the number of loans that member has made.',
      model: 'SELECT Member.Name, COUNT(Loan.LoanID)\nFROM Member INNER JOIN Loan\nON Member.MemberID = Loan.MemberID\nGROUP BY Member.Name;',
      tip: 'Every field in the SELECT list must either be in GROUP BY or be inside COUNT, SUM or AVG.' },
    { id: 'a-ddl2', db: 'library', type: 'complete', check: 'schema', table: 'Reservation', marks: 6, title: 'Complete the CREATE TABLE script',
      q: 'Members can reserve a book. Complete the SQL script that creates the Reservation table. ReservationID is the primary key. BookID and MemberID link to the Book and Member tables. DateReserved is a date.',
      code: 'CREATE TABLE Reservation (\n  ReservationID ______ NOT NULL,\n  BookID VARCHAR(3),\n  MemberID INTEGER,\n  DateReserved ______,\n  Collected BOOLEAN,\n  ______ (ReservationID),\n  FOREIGN KEY (BookID) ______ Book(BookID),\n  ______ (MemberID) REFERENCES Member(______)\n);',
      model: 'CREATE TABLE Reservation (\n  ReservationID INTEGER NOT NULL,\n  BookID VARCHAR(3),\n  MemberID INTEGER,\n  DateReserved DATE,\n  Collected BOOLEAN,\n  PRIMARY KEY (ReservationID),\n  FOREIGN KEY (BookID) REFERENCES Book(BookID),\n  FOREIGN KEY (MemberID) REFERENCES Member(MemberID)\n);',
      tip: 'A foreign key has the same data type as the primary key it links to: BookID is VARCHAR(3) in both tables.' },
    { id: 'a-leeds', db: 'shop', type: 'write', marks: 4, title: 'JOIN with SUM and WHERE',
      q: 'Write an SQL script to display the total quantity of items ordered by customers who live in Leeds.',
      model: 'SELECT SUM(Orders.Quantity)\nFROM Orders INNER JOIN Customer\nON Orders.CustomerID = Customer.CustomerID\nWHERE Customer.Town = \'Leeds\';',
      tip: 'The town is in Customer and the quantity is in Orders, so the two tables must be joined before the condition and the SUM are applied.' },
    { id: 'a-three', db: 'school', type: 'write', marks: 6, title: 'Joining three tables',
      q: 'Write an SQL script to display the first name and the last name of every student whose class teacher has the last name Chowdhury.',
      model: 'SELECT Student.FirstName, Student.LastName\nFROM Student INNER JOIN Class\nON Student.ClassID = Class.ClassID\nINNER JOIN Teacher\nON Class.TeacherID = Teacher.TeacherID\nWHERE Teacher.LastName = \'Chowdhury\';',
      tip: 'Student is linked to Class by ClassID, and Class is linked to Teacher by TeacherID. LastName is in two tables, so the table name must be written in front of it.' },
    { id: 'a-db', db: 'school', type: 'write', check: 'db', name: 'SportsClub', marks: 1, title: 'CREATE DATABASE',
      q: 'The school wants a separate database for its sports club. Write an SQL script to create a new database called SportsClub.',
      model: 'CREATE DATABASE SportsClub;',
      tip: 'CREATE DATABASE makes an empty database. Its tables are then made with CREATE TABLE.' },
    { id: 'a-stock', db: 'shop', type: 'write', check: 'table', table: 'Product', marks: 3, title: 'UPDATE with a calculation',
      q: 'A delivery of 50 headphones (product P107) arrives. Write an SQL script to add 50 to the stock of this product.',
      model: 'UPDATE Product\nSET Stock = Stock + 50\nWHERE ProductID = \'P107\';',
      tip: 'The new value can be worked out from the old one: Stock = Stock + 50 works whatever the stock was.' },
    { id: 'a-fix', db: 'shop', type: 'fix', marks: 3, title: 'Find and correct the errors', ordered: true,
      q: 'A student wrote this SQL script to display each customer ID with the number of orders that customer has made, in order of customer ID. The script contains errors. Correct it.',
      code: 'SELECT CustomerID, COUNT(OrderID)\nFROM Orders\nORDER BY CustomerID\nGROUP CustomerID;',
      model: 'SELECT CustomerID, COUNT(OrderID)\nFROM Orders\nGROUP BY CustomerID\nORDER BY CustomerID;',
      tip: 'GROUP needs BY, and GROUP BY must come before ORDER BY.' },
    { id: 'a-free', db: 'school', type: 'free', title: 'Free practice: your own scripts',
      q: 'Choose a database and write any script you like. Press Run to see the result. Reset data puts the tables back as they were.', code: 'SELECT Teacher.LastName, COUNT(Student.StudentID)\nFROM Student INNER JOIN Class ON Student.ClassID = Class.ClassID\nINNER JOIN Teacher ON Class.TeacherID = Teacher.TeacherID\nGROUP BY Teacher.LastName;' }
  ]
};
TASKS.o.forEach(function (t, k) { t.free = k < 3; }); TASKS.a.forEach(function (t, k) { t.free = k < 3; });

/* mark a student's script for a task. Returns { ok, lines: [html], run } */
function checkTask(task, src, level) {
  var base = makeDb(DBS[task.db]), S = run(src, base, level), M = run(task.model, base, level), kind = task.check || 'rows', r;
  if (S.error) return { ok: false, run: S, lines: ['Your script does not run yet. Read the message under the editor.'] };
  if (kind === 'rows') {
    if (!S.last || S.last.kind !== 'rows') return { ok: false, run: S, lines: ['This task needs a SELECT query that displays a result.'] };
    r = compareResults(S.last, M.last, !!task.ordered);
    if (r.ok) {
      var v = variant(base), S2 = run(src, v, level), M2 = run(task.model, v, level);
      if (S2.error || !compareResults(S2.last, M2.last, !!task.ordered).ok) return { ok: false, run: S, lines: ['Your result matches for this data, but the script would give the wrong result if the data changed. Make sure the conditions test the fields named in the question, not the values you can see in the table.'] };
      return { ok: true, run: S, lines: ['Your result has the same ' + plural(M.last.rows.length, 'row') + ' and ' + plural(M.last.cols.length, 'column') + ' as the model answer' + (task.ordered ? ', in the same order.' : '.')] };
    }
    var c = S.last.cols.length, m = M.last.cols.length, sr = S.last.rows.length, mr = M.last.rows.length;
    if (r.why === 'cols') return { ok: false, run: S, lines: ['Your result has ' + plural(c, 'column') + ', but the question asks for ' + m + '. Check the list of fields after SELECT.'] };
    if (r.why === 'rows') return { ok: false, run: S, lines: ['Your result has ' + plural(sr, 'row') + ', but the correct result has ' + mr + '. ' + (m === 1 && mr === 1 ? 'The question asks for one value.' : 'Check the condition after WHERE' + (sr > mr ? ': it lets in too many records.' : ': it leaves out records that should be there.'))] };
    if (r.why === 'order') return { ok: false, run: S, lines: ['You have the right rows, but they are in the wrong order. Check ORDER BY: ASC is smallest first (A to Z) and DESC is largest first.'] };
    return { ok: false, run: S, lines: ['Your result is the right size, but some of the values are different from the correct result. Check which fields you display and the values in your conditions.'] };
  }
  if (kind === 'table') {
    var a = S.db.tables[U(task.table)], b = M.db.tables[U(task.table)];
    if (compareTables(a, b)) return { ok: true, run: S, lines: ['The ' + task.table + ' table now holds exactly the records it should.'] };
    var d = a.rows.length - b.rows.length;
    return { ok: false, run: S, lines: [d ? 'After your script the ' + task.table + ' table has ' + plural(a.rows.length, 'record') + ', but it should have ' + b.rows.length + '.' : 'After your script the ' + task.table + ' table has the right number of records, but some values are not what the question asks for.', 'Compare the highlighted records in the result with the question. The check always starts from the original data.'] };
  }
  if (kind === 'schema') {
    var diff = compareSchema(S.db.tables[U(task.table)], M.db.tables[U(task.table)]);
    return diff.length ? { ok: false, run: S, lines: diff } : { ok: true, run: S, lines: ['The structure of ' + task.table + ' matches the question: the same fields, data types and keys.'] };
  }
  var made = S.db.created || [];
  if (made.some(function (n) { return U(n) === U(task.name); })) return { ok: true, run: S, lines: ['The database ' + task.name + ' was created.'] };
  return { ok: false, run: S, lines: [made.length ? 'The database should be called ' + task.name + ', but yours is called ' + made[0] + '.' : 'No database was created. Use CREATE DATABASE.'] };
}
/* mark a typed prediction against the real output. One row per line, values separated by commas (or tabs or |). */
function checkPrediction(text, res) {
  var lines = text.replace(/\r/g, '').split('\n').map(function (l) { return l.trim(); }).filter(function (l) { return l; });
  var rows = lines.map(function (l) { return l.split(/\s*[,|\t]\s*/).map(function (c) { return c.replace(/^['"\u2018\u2019\u201C\u201D]|['"\u2018\u2019\u201C\u201D]$/g, '').trim(); }); });
  if (rows.length && rows[0].length === res.cols.length && rows[0].every(function (c, k) { return U(c) === U(res.cols[k].name); })) rows.shift();
  function same(c, v) {
    if (v === null) return c === '' || /^null$/i.test(c);
    if (typeof v === 'number') return /^-?\d+(\.\d+)?$/.test(c) && Math.abs(parseFloat(c) - v) <= 0.0051;
    if (typeof v === 'boolean') return v ? /^(true|yes)$/i.test(c) : /^(false|no)$/i.test(c);
    return c.toLowerCase() === v.toLowerCase() || (normDate(c) !== null && normDate(c) === v);
  }
  function rowSame(p, r) { return p.length === r.length && p.every(function (c, k) { return same(c, r[k]); }); }
  if (rows.length !== res.rows.length) return { ok: false, why: 'You predicted ' + plural(rows.length, 'row') + '; the output has ' + plural(res.rows.length, 'row') + '.' };
  if (rows.some(function (p) { return p.length !== res.cols.length; })) return { ok: false, why: 'Each row of the output has ' + plural(res.cols.length, 'value') + ' (' + res.cols.map(function (c) { return c.name; }).join(', ') + '). Separate the values with commas.' };
  if (rows.every(function (p, k) { return rowSame(p, res.rows[k]); })) return { ok: true };
  var left = res.rows.slice(), all = rows.every(function (p) { for (var k = 0; k < left.length; k++) if (rowSame(p, left[k])) { left.splice(k, 1); return true; } return false; });
  if (all && !res.ordered) return { ok: true };
  return { ok: false, why: all ? 'You have the right rows, but in the wrong order. Look at the ORDER BY line.' : 'Some of your rows or values do not match the output.' };
}

L.SQL = { run: run, makeDb: makeDb, DBS: DBS, TASKS: TASKS, checkTask: checkTask, checkPrediction: checkPrediction, compareResults: compareResults, variant: variant, fmt: fmt };

/* =====================================================================================
   4. The lab page
   ===================================================================================== */
var OTYPE = { VARCHAR: 'Text', CHARACTER: 'Character', INTEGER: 'Integer', REAL: 'Real', BOOLEAN: 'Boolean', DATE: 'Date/time', TIME: 'Date/time' };
var KIND = { write: 'Write the script', complete: 'Complete the script', fix: 'Correct the script', predict: 'State the output', free: 'Free practice' };
var REF = {
  o: 'SELECT Field1, Field2     the fields to display (* = every field)\nFROM TableName            the table to look in\nWHERE condition           which records to include\nORDER BY Field ASC;       ASC = ascending (the default), DESC = descending\n\nConditions   =  <>  <  >  <=  >=\n             joined with AND, OR; NOT reverses a condition\n             use brackets when AND and OR are mixed\n\nFunctions    SUM(Field)     adds up a number field\n             COUNT(Field)   counts the records\n\nValues       text in quotes        \'Leeds\'\n             numbers, no quotes    12.5\n             Boolean               TRUE or FALSE',
  a: '-- Queries (DML)\nSELECT Field1, COUNT(Field2)      also SUM( ) and AVG( ); * = every field\nFROM TableA INNER JOIN TableB\n  ON TableA.Key = TableB.Key      foreign key = primary key\nWHERE condition                   =  <>  <  >  <=  >=  AND  OR  NOT\nGROUP BY Field1                   one row for each value of Field1\nORDER BY Field1 ASC;              or DESC\n\n-- Data maintenance (DML)\nINSERT INTO Table (Field1, Field2) VALUES (1, \'text\');\nUPDATE Table SET Field1 = 5, Field2 = \'x\' WHERE condition;\nDELETE FROM Table WHERE condition;\n\n-- Data definition (DDL)\nCREATE DATABASE Name;\nCREATE TABLE Name (\n  FieldA INTEGER NOT NULL,\n  FieldB VARCHAR(20),\n  PRIMARY KEY (FieldA),\n  FOREIGN KEY (FieldB) REFERENCES Other(FieldB)\n);\nALTER TABLE Name ADD FieldC DATE;\nALTER TABLE Name ADD PRIMARY KEY (FieldA);\n\nData types   CHARACTER  VARCHAR(n)  BOOLEAN  INTEGER  REAL  DATE  TIME\nValues       \'text\'   12.5   TRUE   \'2025-03-14\' (date)   \'15:30\' (time)'
};
var CSS = '.sqDb{display:grid;gap:14px}.sqT{display:grid;gap:6px;min-width:0}.sqT h4{font:700 .9rem var(--body);display:flex;flex-wrap:wrap;gap:8px;align-items:baseline}' +
  '.sqT h4 span{font-weight:500;font-size:.76rem;color:var(--dim)}.sqT .lbScroll{max-height:232px}' +
  '.sqH th small{display:block;font:400 .66rem/1.3 var(--mono);color:var(--faint);margin-top:2px}' +
  '.sqK{display:inline-block;font:700 .58rem/1.5 var(--body);padding:0 5px;border-radius:999px;border:1px solid var(--goldline);color:var(--gold);background:var(--goldsoft);margin-left:5px;vertical-align:middle}' +
  '.sqK.f{border-color:var(--tealline);color:var(--teal);background:var(--tealsoft)}' +
  '.lbTable tr.sqNew td{background:var(--tealsoft)}.sqCaret{color:var(--bad)}.sqQ{white-space:pre-wrap;margin:0;font-size:.92rem}' +
  '.sqPre{background:#07090c;border:1px solid var(--rim);border-radius:10px;padding:10px}.sqRO{opacity:.85}';

var liveReset = null;
L.add({
  id: 'cs-sql',
  title: 'SQL query lab',
  papers: { o: 'Paper 2: Algorithms, Programming and Logic (databases)', a: 'Paper 1: Theory Fundamentals (databases)' },
  aim: { o: 'To read, complete and write SQL scripts that query one database table, and to predict the output of a script.', a: 'To write SQL scripts that define tables (DDL) and that query and maintain data (DML), including INNER JOIN and GROUP BY.' },
  theory: { o: 'A query has up to four parts, always in this order: <b>SELECT</b> the fields to show, <b>FROM</b> the table, <b>WHERE</b> a condition picks the records, <b>ORDER BY</b> sorts the result. <b>SUM</b> adds up a field and <b>COUNT</b> counts records.',
    a: 'The data definition language (DDL) creates and changes the structure of tables: <b>CREATE TABLE</b>, <b>ALTER TABLE</b>, with <b>PRIMARY KEY</b> and <b>FOREIGN KEY ... REFERENCES</b>. The data manipulation language (DML) queries and maintains the data: <b>SELECT ... FROM ... INNER JOIN ... WHERE ... GROUP BY ... ORDER BY</b>, <b>INSERT INTO</b>, <b>UPDATE</b> and <b>DELETE FROM</b>.' },
  method: ['Choose a task and read the question. Look at the tables of the database: the field names, the data types and the primary key (PK) are in the headings.', 'Type your script in the editor and press Run (or Ctrl + Enter). The result table appears underneath.', 'If there is an error, the message gives the line and the position. Correct the script and run it again.', 'Press Check my answer. Your result is compared with the result of the model answer.', 'For a "State the output" task, type the output you expect first, then run the script to mark it.'],
  safety: ['Text values and dates need quotes; numbers and TRUE or FALSE do not.', 'A text value must match the data exactly, including capital letters.', 'Keywords may be in capitals or small letters, but capitals make a script easier to read.', 'Display only the fields the question asks for, in a sensible order, and use ORDER BY only when an order is asked for.'],
  mount: function (host, ctx) { return build(host, ctx); },
  reset: function () { if (liveReset) liveReset(); }
});

function build(host, ctx) {
  var lv = ctx.level === 'a' ? 'a' : 'o', LIST = TASKS[lv], cur = LIST[0], db = null, dbKey = '', errLine = 0, marks = null, alive = true;
  if (!document.getElementById('sqCss')) { var st = document.createElement('style'); st.id = 'sqCss'; st.textContent = CSS; document.head.appendChild(st); }
  function sk(k) { return 'ev_lab_sql:' + k; }
  function save(k, v) { try { localStorage.setItem(sk(k), v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(sk(k)); } catch (e) { return null; } }
  var done = {}; try { done = JSON.parse(read('done') || '{}') || {}; } catch (e) { done = {}; }

  host.innerHTML = '<div class="lbBench"><div class="lbCol">' +
    '<div class="lbBox"><h3><span>Task</span><span class="row" style="gap:6px"><span class="pill" id="sqKind"></span><span class="pill gold" id="sqMarks" hidden></span></span></h3>' +
    '<label class="lbCtl"><span>Choose a task</span><select id="sqTask"></select></label>' +
    '<label class="lbCtl" id="sqDbPick" hidden><span>Database</span><select id="sqDbSel">' + Object.keys(DBS).map(function (k) { return '<option value="' + k + '">' + esc(DBS[k].name) + '</option>'; }).join('') + '</select></label>' +
    '<p class="sqQ" id="sqQ"></p><pre class="lbPre sqPre" id="sqShown" hidden></pre><div id="sqLock" hidden></div></div>' +
    '<div class="lbBox"><h3><span id="sqDbName">Database</span><span class="small muted">PK = primary key' + (lv === 'a' ? ' · FK = foreign key' : '') + '</span></h3><p class="small muted" style="margin:0" id="sqDbAbout"></p><div class="sqDb" id="sqDb"></div></div>' +
    '</div><div class="lbCol">' +
    '<div class="lbBox"><h3><span id="sqEdT">Your script</span><span class="row" style="gap:6px"><button class="btn sm" id="sqClear" type="button">Start again</button><button class="btn sm" id="sqResetData" type="button">Reset data</button></span></h3>' +
    '<div class="lbEd" style="height:206px"><pre class="lbGut" id="sqGut" aria-hidden="true"></pre><textarea class="lbCode" id="sqCode" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="SQL editor"></textarea></div>' +
    '<label class="lbCtl" id="sqPredBox" hidden><span>The output you expect</span><textarea class="lbNotes lbMono" id="sqPred" rows="4" spellcheck="false" style="min-height:0" placeholder="One row on each line, values separated by commas. For example:&#10;Ali, 72&#10;Sam, 65"></textarea></label>' +
    '<p class="small muted" style="margin:0" id="sqHelp"></p>' +
    '<div class="lbActions"><button class="btn gold sm" id="sqRun" type="button">▶ Run</button><button class="btn sm" id="sqCheck" type="button">Check my answer</button></div>' +
    '<div class="lbNote bad" id="sqErr" hidden></div><div class="lbNote gold" id="sqWarn" hidden></div></div>' +
    '<div class="lbBox"><h3><span>Result</span><span class="pill" id="sqCount" hidden></span></h3><div id="sqMsg" class="lbNote" hidden></div><div id="sqOut"></div></div>' +
    '<div class="lbBox" id="sqMarkBox" hidden><h3><span>Marking</span><span class="pill" id="sqMarkPill"></span></h3><div id="sqMark" style="display:grid;gap:8px"></div></div>' +
    '<details class="lbQ" id="sqModel" hidden><summary>Show a model answer</summary><pre class="lbPre" id="sqModelCode" style="margin:10px 0"></pre><button class="btn sm" id="sqUse" type="button">Load it into the editor</button><p id="sqTip"></p></details>' +
    '<details class="lbQ" id="sqRef"><summary>SQL reference card for ' + (lv === 'o' ? 'IGCSE / O Level' : 'A Level 9618') + '</summary><pre class="lbPre" style="margin:10px 0 0">' + esc(REF[lv]) + '</pre>' +
    '<p>' + (lv === 'o' ? 'This lab also runs LIKE with the % wildcard and BETWEEN ... AND ..., which some textbooks use.' : 'Dates are stored and shown as YYYY-MM-DD. Two tables can also be linked in WHERE: FROM A, B WHERE A.Key = B.Key.') + '</p></details>' +
    '</div></div>';
  function q(id) { return host.querySelector('#' + id); }
  var ed = q('sqCode'), gut = q('sqGut'), pred = q('sqPred');

  function locked(t) { return !t.free && !ctx.hasPass; }
  function optionText(t, k) { return (k + 1) + '. ' + t.title + (locked(t) ? ' 🔒' : done[t.id] ? ' ✓' : ''); }
  function fillTasks() { q('sqTask').innerHTML = LIST.map(function (t, k) { return '<option value="' + esc(t.id) + '">' + esc(optionText(t, k)) + '</option>'; }).join(''); q('sqTask').value = cur.id; }
  function gutter() { var n = ed.value.split('\n').length, h = '', k; for (k = 1; k <= n; k++) h += '<span' + (k === errLine ? ' class="err"' : '') + '>' + k + '</span>'; gut.innerHTML = h; gut.scrollTop = ed.scrollTop; }
  function tableHTML(cols, rows, hl, head) {
    var h = '<div class="lbScroll"><table class="lbTable lbMono' + (head ? ' sqH' : '') + '"><tr>' + cols.map(function (c) { return '<th>' + (head ? head(c) : esc(c.name)) + '</th>'; }).join('') + '</tr>';
    if (!rows.length) h += '<tr><td class="muted" colspan="' + cols.length + '" style="font-family:var(--body)">No records</td></tr>';
    rows.forEach(function (r, k) { h += '<tr' + (hl && hl.indexOf(k) >= 0 ? ' class="sqNew"' : '') + '>' + r.map(function (v, j) { return '<td>' + esc(fmt(v, cols[j].type)) + '</td>'; }).join('') + '</tr>'; });
    return h + '</table></div>';
  }
  function dbTableHTML(t, hl) {
    return tableHTML(t.fields, t.rows, hl, function (f) {
      var pk = t.pk.some(function (p) { return U(p) === U(f.name); }), fk = t.fks.filter(function (x) { return U(x.field) === U(f.name); })[0];
      return esc(f.name) + (pk ? '<span class="sqK" title="Primary key">PK</span>' : '') + (fk && lv === 'a' ? '<span class="sqK f" title="Foreign key: links to ' + esc(fk.refTable) + '">FK</span>' : '') + '<small>' + esc(lv === 'o' ? OTYPE[f.type] : typeLabel(f)) + '</small>';
    });
  }
  function showDb() {
    q('sqDbName').textContent = 'Database: ' + db.name; q('sqDbAbout').textContent = DBS[dbKey].about;
    q('sqDb').innerHTML = db.order.map(function (key) {
      var t = db.tables[key], fk = lv === 'a' ? t.fks.map(function (x) { return x.field + ' links to ' + x.refTable; }).join('; ') : '';
      return '<div class="sqT"><h4>' + esc(t.name) + '<span>' + plural(t.rows.length, 'record') + (fk ? ' · ' + esc(fk) : '') + '</span></h4>' + dbTableHTML(t, marks && marks.table === t.name ? marks.rows : null) + '</div>';
    }).join('');
  }
  function resetData(key) { dbKey = key || dbKey; db = makeDb(DBS[dbKey]); marks = null; showDb(); }
  function showErr(e) {
    errLine = e ? e.line : 0; gutter(); var b = q('sqErr'); b.hidden = !e; if (!e) return;
    var h = (e.line ? '<b>Line ' + e.line + ', position ' + e.col + ':</b> ' : '') + esc(e.msg);
    if (e.line) { var lead = e.text.slice(0, e.col - 1).replace(/[^\t]/g, ' '), n = Math.max(1, Math.min(e.len, e.text.length - e.col + 1)); h += '<pre class="lbPre" style="margin-top:8px;color:var(--ivory)">' + esc(e.text) + '\n<span class="sqCaret">' + lead + new Array(n + 1).join('^') + '</span></pre>'; }
    b.innerHTML = h;
  }
  function showResult(r) {
    var res = r.last, msg = q('sqMsg'), out = q('sqOut'), cnt = q('sqCount'), w = q('sqWarn');
    w.hidden = !r.warn.length; w.innerHTML = r.warn.filter(function (x, k) { return r.warn.indexOf(x) === k; }).map(esc).join('<br>');
    msg.hidden = true; msg.className = 'lbNote'; cnt.hidden = true;
    if (res.kind === 'rows') {
      cnt.hidden = false; cnt.textContent = plural(res.rows.length, 'row');
      out.innerHTML = tableHTML(res.cols, res.rows);
      if (!res.rows.length) { msg.hidden = false; msg.textContent = 'The query ran, but no records matched.' + (r.caseHint ? ' Check the capital letters: the script has \'' + (r.caseHint[1]) + '\' but the table holds \'' + r.caseHint[0] + '\'. Text values must match exactly.' : ''); }
    } else {
      msg.hidden = false; msg.className = 'lbNote ok'; msg.textContent = r.results.map(function (x) { return x.msg; }).filter(function (x) { return x; }).join(' ');
      var t = res.table && r.db.tables[U(res.table)];
      if (res.kind === 'table' && t) { out.innerHTML = '<p class="small muted" style="margin:0 0 6px">' + esc(t.name) + ' after the script' + (res.marks.length ? ' (changed records are highlighted)' : '') + '</p>' + dbTableHTML(t, res.marks); cnt.hidden = false; cnt.textContent = plural(t.rows.length, 'record'); }
      else if (res.kind === 'schema' && t) out.innerHTML = '<p class="small muted" style="margin:0 0 6px">Structure of ' + esc(t.name) + '</p>' + tableHTML([{ name: 'Field' }, { name: 'Data type' }, { name: 'Key' }], t.fields.map(function (f) {
        var fk = t.fks.filter(function (x) { return U(x.field) === U(f.name); })[0];
        return [f.name, typeLabel(f), (t.pk.some(function (p) { return U(p) === U(f.name); }) ? 'Primary key' : '') + (fk ? 'Foreign key: ' + fk.refTable + '(' + fk.refField + ')' : '')];
      }));
      else out.innerHTML = '';
    }
  }
  function blankResult(text) { q('sqOut').innerHTML = '<p class="small muted" style="margin:0">' + esc(text) + '</p>'; q('sqMsg').hidden = true; q('sqCount').hidden = true; q('sqWarn').hidden = true; }
  function setDone(t) { if (done[t.id]) return; done[t.id] = 1; save('done', JSON.stringify(done)); var o = q('sqTask').options[LIST.indexOf(t)]; if (o) o.textContent = optionText(t, LIST.indexOf(t)); }
  function markBox(ok, lines) {
    q('sqMarkBox').hidden = false; var p = q('sqMarkPill'); p.textContent = ok ? 'Correct' : 'Not yet'; p.className = 'pill ' + (ok ? 'ok' : 'gold');
    q('sqMark').innerHTML = '<div class="lbTest ' + (ok ? 'pass' : 'fail') + '">' + lines.map(function (l, k) { return '<div' + (k ? ' class="muted"' : '') + '>' + (k ? '' : '<b>' + (ok ? 'Correct:' : 'Not yet:') + '</b> ') + l + '</div>'; }).join('') + '</div>';
  }
  function runNow() {
    if (locked(cur)) return null;
    if (cur.type === 'predict' && !pred.value.trim()) { showErr(null); var b = q('sqErr'); b.hidden = false; b.textContent = 'Type the output you expect in the box first. Then run the script to mark it.'; pred.focus(); return null; }
    var r = run(ed.value, db, lv);
    showErr(r.error || null);
    if (r.error) { blankResult('The script stopped with an error. Nothing was changed.'); return r; }
    var changed = r.results.some(function (x) { return x.kind !== 'rows'; });
    if (changed) { db = r.db; var last = r.last; marks = last.kind === 'table' ? { table: last.table, rows: last.marks } : null; showDb(); }
    showResult(r);
    if (cur.type === 'predict' && r.last.kind === 'rows') {
      var m = checkPrediction(pred.value, r.last);
      markBox(m.ok, m.ok ? ['Your prediction matches the output of the script.', esc(cur.tip)] : [esc(m.why), 'Compare your prediction with the result table, then read the explanation under "Show the explanation".']);
      if (m.ok) setDone(cur);
      q('sqModel').hidden = false;
    }
    return r;
  }
  function checkNow() {
    if (locked(cur) || cur.type === 'free' || cur.type === 'predict') return;
    var c = checkTask(cur, ed.value, lv);
    showErr(c.run.error || null);
    if (c.run.error) blankResult('The script stopped with an error.'); else showResult(c.run);
    markBox(c.ok, c.lines.map(esc).concat(c.ok ? [esc(cur.tip)] : []));
    if (c.ok) setDone(cur);
  }
  function load(id, fresh) {
    cur = LIST.filter(function (t) { return t.id === id; })[0] || LIST[0];
    var lk = locked(cur), isP = cur.type === 'predict', isF = cur.type === 'free';
    q('sqTask').value = cur.id; q('sqKind').textContent = KIND[cur.type]; q('sqMarks').hidden = !cur.marks; q('sqMarks').textContent = cur.marks ? plural(cur.marks, 'mark') : '';
    q('sqQ').textContent = cur.q; q('sqShown').hidden = true;
    q('sqLock').hidden = !lk; q('sqLock').innerHTML = lk ? '<div class="lbNote gold">🔒 You can read this task. Running and checking it needs a Lab Pass. <a href="#store-labs">See the Lab Pass</a></div>' : '';
    q('sqDbPick').hidden = !isF;
    var key = isF ? (read('freedb:' + lv) && DBS[read('freedb:' + lv)] ? read('freedb:' + lv) : cur.db) : cur.db;
    q('sqDbSel').value = key; resetData(key);
    var saved = fresh || isP ? null : read('code:' + cur.id);
    ed.value = isP ? cur.code : saved != null ? saved : (cur.code || '');
    ed.readOnly = isP; ed.classList.toggle('sqRO', isP);
    q('sqEdT').textContent = isP ? 'The script' : 'Your script';
    q('sqPredBox').hidden = !isP; pred.value = fresh || !isP ? '' : (read('pred:' + cur.id) || '');
    q('sqClear').hidden = isP && false; q('sqCheck').hidden = isP || isF;
    q('sqRun').textContent = isP ? '▶ Run and mark my prediction' : '▶ Run';
    q('sqRun').disabled = q('sqCheck').disabled = lk;
    q('sqHelp').textContent = isP ? 'Work out the output from the table, type it in the box, then run the script.' : 'Ctrl + Enter runs the script. Keywords can be in capitals or small letters. End a script with a semicolon ;' + (lv === 'a' ? ' Scripts that change data work on a copy: Reset data puts the tables back.' : '');
    q('sqResetData').hidden = lv === 'o';
    var md = q('sqModel'); md.hidden = lk || isF || isP; md.open = false;
    md.querySelector('summary').textContent = isP ? 'Show the explanation' : 'Show a model answer';
    q('sqModelCode').hidden = isP; q('sqUse').hidden = isP; q('sqModelCode').textContent = cur.model || ''; q('sqTip').textContent = cur.tip || '';
    q('sqMarkBox').hidden = true; errLine = 0; q('sqErr').hidden = true; gutter();
    blankResult(lk ? 'This task needs a Lab Pass.' : isP ? 'The output appears here after you have typed your prediction and run the script.' : 'Press Run to see the result here.');
    save('task:' + lv, cur.id);
    if (isF && !lk) runNow();
  }
  function changed() { if (errLine || !q('sqErr').hidden) { errLine = 0; q('sqErr').hidden = true; } gutter(); if (cur.type !== 'predict') save('code:' + cur.id, ed.value); }
  ed.addEventListener('input', changed);
  ed.addEventListener('scroll', function () { gut.scrollTop = ed.scrollTop; });
  function keys(e) { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); runNow(); } }
  ed.addEventListener('keydown', keys); pred.addEventListener('keydown', keys);
  pred.addEventListener('input', function () { save('pred:' + cur.id, pred.value); q('sqErr').hidden = true; });
  q('sqRun').addEventListener('click', runNow);
  q('sqCheck').addEventListener('click', checkNow);
  q('sqTask').addEventListener('change', function () { load(this.value); });
  q('sqDbSel').addEventListener('change', function () { save('freedb:' + lv, this.value); resetData(this.value); var first = db.tables[db.order[0]].name; ed.value = 'SELECT *\nFROM ' + first + ';'; changed(); runNow(); });
  q('sqClear').addEventListener('click', function () { var id = cur.id; load(id, true); if (cur.type !== 'predict') save('code:' + id, ed.value); save('pred:' + id, ''); });
  q('sqResetData').addEventListener('click', function () { resetData(); blankResult('The tables are back to the original data.'); });
  q('sqUse').addEventListener('click', function () { ed.value = cur.model; changed(); checkNow(); });
  liveReset = function () { if (alive) { var id = cur.id; load(id, true); save('code:' + id, ed.value); save('pred:' + id, ''); } };

  var want = read('task:' + lv);
  cur = LIST.filter(function (t) { return t.id === want; })[0] || LIST[0];
  fillTasks(); load(cur.id);
  return function () { alive = false; liveReset = null; };
}
})();
