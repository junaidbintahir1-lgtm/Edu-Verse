/* EduVerse lab: Assembly language tracer (Computer Science 9618, A Level).
   A one-accumulator machine with an index register, using exactly the instruction set in the 9618 syllabus.
   The student steps through a program and watches ACC, IX, the program counter, the compare flag, memory and the trace table.
   Instructions are stored from address 200 upwards, one per address. Data lives in the memory table, which the student edits.
   The example programs are written by EduVerse in the style of Cambridge papers; they are not taken from a real paper. */
(function () {
"use strict";
var EV = window.EV, esc = EV.esc, L = window.EVLab;
var liveReset = null;
var START = 200, LIMIT = 5000, LINE = 20.8;

/* what each instruction takes: i = a number (#n, Bn, &n), a = a data address or label, j = the address or label of an instruction, r = a register */
var SPEC = { LDM: 'i', LDD: 'a', LDI: 'a', LDX: 'a', LDR: 'ir', MOV: 'r', STO: 'a', ADD: 'ia', SUB: 'ia', INC: 'r', DEC: 'r', JMP: 'j', CMP: 'ia', CMI: 'a', JPE: 'j', JPN: 'j', IN: '', OUT: '', END: '', AND: 'ia', XOR: 'ia', OR: 'ia', LSL: 'i', LSR: 'i' };
var NEED = {
  i: function (op) { return op + ' needs a number, for example ' + op + ' #' + (op.charAt(0) === 'L' && op.charAt(1) === 'S' ? 2 : 5) + '.'; },
  a: function (op) { return op + ' needs an address or a label, for example ' + op + ' 100 or ' + op + ' TOTAL.'; },
  j: function (op) { return op + ' needs the address or the label of the instruction to jump to, for example ' + op + ' LOOP.'; },
  ia: function (op) { return op + ' needs a number (#n, Bn or &n) or an address, for example ' + op + ' #5 or ' + op + ' 100.'; },
  r: function (op) { return op === 'MOV' ? 'MOV needs the register IX: MOV IX copies the contents of ACC into IX.' : op + ' needs a register: ' + op + ' ACC or ' + op + ' IX.'; },
  ir: function () { return 'LDR needs a number, for example LDR #0, or LDR ACC.'; }
};

function bin8(v) { return ('00000000' + (v & 255).toString(2)).slice(-8); }
function hex2(v) { return ('0' + (v & 255).toString(16).toUpperCase()).slice(-2); }
function chr(v) { return v === 10 ? '\n' : v >= 32 && v <= 126 ? String.fromCharCode(v) : '[' + v + ']'; }
/* B0101, &1F, 12 or -3 (already in capitals): the 8-bit value, NaN if it does not fit in 8 bits, null if it is not a number */
function number(t) {
  var m, v;
  if ((m = /^B([01]+)$/.exec(t))) return m[1].length > 8 ? NaN : parseInt(m[1], 2);
  if ((m = /^&([0-9A-F]+)$/.exec(t))) { v = parseInt(m[1], 16); return v > 255 ? NaN : v; }
  if (/^-?\d+$/.test(t)) { v = parseInt(t, 10); return v < -128 || v > 255 ? NaN : (v + 256) % 256; }
  return null;
}
/* the contents typed into a memory cell: a number in any of the three bases, or one character in quotes */
function content(s) {
  var t = String(s == null ? '' : s).trim(), m = /^'(.)'$/.exec(t), v;
  if (m) return m[1].charCodeAt(0) < 128 ? m[1].charCodeAt(0) : null;
  v = number(t.toUpperCase().replace(/^#/, ''));
  return v == null || isNaN(v) ? null : v;
}

/* ---------- assembler ---------- */
function scan(code) {
  var out = [], addr = START, pend = [];
  String(code).replace(/\r/g, '').split('\n').forEach(function (raw, i) {
    var t = raw.replace(/\/\/.*$|;.*$/, '').trim(), ln = { line: i + 1, addr: null, labels: [], op: '', arg: '', bad: '' }, m, p;
    out.push(ln); if (!t) return;
    if ((m = /^([A-Za-z_]\w*)\s*:\s*(.*)$/.exec(t))) { pend.push({ name: m[1].toUpperCase(), line: i + 1 }); t = m[2]; if (!t) return; }
    ln.addr = addr++; ln.labels = pend; pend = [];
    if ((p = /^([A-Za-z]+)\s*(.*)$/.exec(t))) { ln.op = p[1].toUpperCase(); ln.arg = p[2].replace(/\s+/g, '').toUpperCase(); }
    else { ln.op = t; ln.bad = 'An instruction must start with its name, for example LDD. Do not type an address in front of it: the tracer numbers the instructions from ' + START + ' by itself.'; }
  });
  return { lines: out, dangling: pend };
}
function assemble(code, rows) {
  var P = { ins: [], at: {}, data: {}, names: {}, err: null }, memLab = {}, progLab = {}, sc = scan(code);
  function fail(line, msg, row) { if (!P.err) P.err = { line: line, msg: msg, row: row == null ? -1 : row }; }
  function reserved(n) { return SPEC[n] != null || n === 'ACC' || n === 'IX' || /^B[01]+$/.test(n); }
  rows.forEach(function (r, i) {
    var a = String(r.a == null ? '' : r.a).trim(), l = String(r.l == null ? '' : r.l).trim().toUpperCase(), v;
    if (a === '' && l === '' && String(r.v == null ? '' : r.v).trim() === '') return;
    if (!/^\d{1,5}$/.test(a)) return fail(0, 'Memory table, row ' + (i + 1) + ': the address must be a whole number, for example 100.', i);
    a = parseInt(a, 10);
    if (P.data[a] != null) return fail(0, 'Memory table: address ' + a + ' appears twice. Each address can be used once.', i);
    v = content(r.v);
    if (v == null) return fail(0, 'Memory table, address ' + a + ': the contents "' + r.v + '" are not a value from 0 to 255. Use denary (12), binary (B00001100), hexadecimal (&0C) or one character in quotes (\'A\').', i);
    if (l) {
      if (!/^[A-Z_]\w*$/.test(l) || reserved(l)) return fail(0, 'Memory table: "' + r.l + '" cannot be used as a label. A label starts with a letter and must not be the name of an instruction or a register.', i);
      if (memLab[l] != null) return fail(0, 'Memory table: the label ' + l + ' is used for two addresses.', i);
      memLab[l] = a; P.names[a] = l;
    }
    P.data[a] = v;
  });
  sc.lines.forEach(function (ln) {
    if (ln.addr == null) return;
    ln.labels.forEach(function (lb) {
      if (reserved(lb.name)) fail(lb.line, lb.name + ' cannot be used as a label because it is the name of an instruction, a register or a binary number.');
      else if (progLab[lb.name] != null) fail(lb.line, 'The label ' + lb.name + ' is used twice in the program.');
      else if (memLab[lb.name] != null) fail(lb.line, 'The label ' + lb.name + ' is already used in the memory table. Give the instruction a different label.');
      else { progLab[lb.name] = ln.addr; P.names[ln.addr] = lb.name; }
    });
  });
  if (sc.dangling.length) fail(sc.dangling[0].line, 'The label ' + sc.dangling[0].name + ' has no instruction after it.');
  var first = START, last = START - 1;
  sc.lines.forEach(function (ln) { if (ln.addr != null) last = ln.addr; });
  sc.lines.forEach(function (ln) {
    if (ln.addr == null) return;
    var op = ln.op, t = ln.arg, want = SPEC[op], I = { addr: ln.addr, line: ln.line, op: op, text: op + (t ? ' ' + t : ''), arg: { k: 'none', v: 0 } }, v;
    P.ins.push(I); P.at[ln.addr] = I;
    function bad(msg) { fail(ln.line, msg); }
    if (ln.bad) return bad(ln.bad);
    if (want == null) return bad(op + ' is not an instruction in the 9618 instruction set. Check the spelling, or open the instruction set under the editor.');
    if (want === '') { if (t) bad(op + ' does not take an operand. Write ' + op + ' on its own.'); return; }
    if (!t) return bad(NEED[want](op));
    if (t === 'ACC' || t === 'IX') {
      if (want.indexOf('r') < 0) return bad(op + ' cannot use a register as its operand. ' + NEED[want](op));
      if (op === 'MOV' && t !== 'IX') return bad(NEED.r(op));
      if (op === 'LDR' && t !== 'ACC') return bad(NEED.ir(op));
      I.arg = { k: 'reg', v: t }; return;
    }
    if (t.charAt(0) === '#' || /^B[01]+$/.test(t) || t.charAt(0) === '&') {
      v = number(t.replace(/^#/, ''));
      if (v == null) return bad(t + ' is not a number. Write denary as #12, binary as B00001100 and hexadecimal as &0C.');
      if (isNaN(v)) return bad(t + ' does not fit in 8 bits. A number must be from 0 to 255.');
      if (want.indexOf('i') < 0) return bad(want === 'j' ? op + ' needs the address or the label of an instruction, not a number.' : want === 'r' ? NEED.r(op) : op + ' works on an address, so it cannot take the number ' + t + '.' + (op === 'LDD' ? ' To load the number itself, use LDM ' + t + '.' : ''));
      I.arg = { k: 'imm', v: v }; return;
    }
    if (/^\d+$/.test(t) || /^[A-Z_]\w*$/.test(t)) {
      if (want.indexOf('a') < 0 && want !== 'j') return bad(/^\d+$/.test(t) && want.indexOf('i') >= 0 ? op + ' needs a number, and a number is written with #: ' + op + ' #' + t + '.' + (op === 'LDM' ? ' To load the contents of address ' + t + ', use LDD ' + t + '.' : '') : NEED[want](op));
      if (/^\d+$/.test(t)) {
        v = parseInt(t, 10);
        if (want === 'j' && (v < first || v > last)) return bad('There is no instruction at address ' + v + '. The program is stored at addresses ' + first + ' to ' + last + '.');
      } else if (want === 'j') {
        if (progLab[t] == null) return bad(memLab[t] != null ? t + ' is a label in the memory table, so it holds data. ' + op + ' must jump to an instruction.' : 'The label ' + t + ' is not defined. To make a label, write it with a colon in front of an instruction, for example ' + t + ': LDD 100.');
        v = progLab[t];
      } else {
        if (memLab[t] == null) return bad(progLab[t] != null ? t + ' is the label of an instruction, not of data. ' + op + ' needs a data address.' : 'The label ' + t + ' is not defined. Add it to the Label column of the memory table.');
        v = memLab[t];
      }
      I.arg = { k: 'addr', v: v }; return;
    }
    bad('"' + t + '" is not a valid operand. ' + NEED[want](op));
  });
  if (!P.ins.length) fail(0, 'There are no instructions to run. Type a program in the editor.');
  P.ins.forEach(function (I) { if (P.data[I.addr] != null) fail(0, 'Memory table: address ' + I.addr + ' already holds an instruction of the program (addresses ' + first + ' to ' + last + '). Use a different address for data.'); });
  return P;
}

/* ---------- the machine ---------- */
function boot(P) { var mem = {}, k; for (k in P.data) mem[k] = P.data[k]; return { acc: 0, ix: 0, pc: START, flag: null, mem: mem, out: '', inPos: 0, steps: 0, done: false, wait: false, err: null, errLine: 0, added: [], last: null }; }
/* carries out one instruction; returns the row for the trace table, or null if the machine stopped or is waiting for input */
function step(P, m, input) {
  var I = P.at[m.pc];
  m.wait = false; m.last = null;
  if (m.done || m.err) return null;
  if (!I) { m.err = m.pc === START + P.ins.length ? 'The program ran past its last instruction. Every program must finish with END.' : 'There is no instruction at address ' + m.pc + '.'; return null; }
  if (m.steps >= LIMIT) { m.err = 'More than 5,000 steps have been carried out, so the tracer has stopped. The program is probably in an infinite loop: check the compare and the jump that should end the loop.'; m.errLine = I.line; return null; }
  var o = I.arg, next = m.pc + 1, chg = null, outc = '', say = '', a0 = m.acc, v, p, q;
  function nm(a) { return (P.names[a] ? P.names[a] + ' (address ' + a + ')' : 'address ' + a); }
  function rd(a) {
    if (P.at[a]) throw 'address ' + a + ' holds an instruction of the program, not data.';
    if (m.mem[a] == null) throw 'address ' + a + ' is not in the memory table. Add a row for it, then run the program again.';
    return m.mem[a];
  }
  function wrap(x, what) { var w = ((x % 256) + 256) % 256; if (w !== x) say += ' The result ' + x + ' does not fit in 8 bits, so ' + what + ' holds ' + w + (x < 0 ? ', which is ' + x + ' in two’s complement.' : ' (overflow).'); return w; }
  function val() { return o.k === 'imm' ? o.v : rd(o.v); }
  function src() { return o.k === 'imm' ? 'the number ' + o.v : 'the contents of ' + nm(o.v) + ' (' + m.mem[o.v] + ')'; }
  try {
    switch (I.op) {
      case 'LDM': m.acc = o.v; say = 'Immediate addressing: the number ' + o.v + ' is loaded into ACC.'; break;
      case 'LDD': m.acc = rd(o.v); say = 'Direct addressing: the contents of ' + nm(o.v) + ' are loaded into ACC. ACC = ' + m.acc + '.'; break;
      case 'LDI': p = rd(o.v); m.acc = rd(p); say = 'Indirect addressing: ' + nm(o.v) + ' holds ' + p + ', so the contents of address ' + p + ' are loaded into ACC. ACC = ' + m.acc + '.'; break;
      case 'LDX': p = o.v + m.ix; m.acc = rd(p); say = 'Indexed addressing: ' + o.v + ' + IX (' + m.ix + ') = address ' + p + '. Its contents are loaded into ACC. ACC = ' + m.acc + '.'; break;
      case 'LDR': m.ix = o.k === 'reg' ? m.acc : o.v; say = o.k === 'reg' ? 'The contents of ACC (' + m.acc + ') are copied into IX.' : 'Immediate addressing: the number ' + o.v + ' is loaded into IX.'; break;
      case 'MOV': m.ix = m.acc; say = 'The contents of ACC (' + m.acc + ') are copied into IX.'; break;
      case 'STO':
        if (P.at[o.v]) throw 'address ' + o.v + ' holds an instruction of the program, so data cannot be stored there.';
        if (m.mem[o.v] == null) m.added.push(o.v);
        m.mem[o.v] = m.acc; chg = o.v; say = 'The contents of ACC (' + m.acc + ') are stored at ' + nm(o.v) + '.'; break;
      case 'ADD': v = val(); say = 'ACC (' + a0 + ') + ' + src() + ' = ' + (a0 + v) + '.'; m.acc = wrap(a0 + v, 'ACC'); break;
      case 'SUB': v = val(); say = 'ACC (' + a0 + ') − ' + src() + ' = ' + (a0 - v) + '.'; m.acc = wrap(a0 - v, 'ACC'); break;
      case 'INC': case 'DEC':
        v = I.op === 'INC' ? 1 : -1; p = o.v === 'ACC' ? m.acc : m.ix;
        say = o.v + ' goes ' + (v > 0 ? 'up' : 'down') + ' by 1, from ' + p + ' to ' + (p + v) + '.';
        if (o.v === 'ACC') m.acc = wrap(p + v, 'ACC'); else m.ix = wrap(p + v, 'IX');
        break;
      case 'JMP': next = o.v; say = 'Jump to ' + nm(o.v) + '.'; break;
      case 'CMP': v = val(); m.flag = m.acc === v; say = 'ACC (' + m.acc + ') is compared with ' + src() + '. They are ' + (m.flag ? 'equal, so the flag is True.' : 'not equal, so the flag is False.'); break;
      case 'CMI': p = rd(o.v); q = rd(p); m.flag = m.acc === q; say = 'Indirect addressing: ' + nm(o.v) + ' holds ' + p + ', so ACC (' + m.acc + ') is compared with the contents of address ' + p + ' (' + q + '). They are ' + (m.flag ? 'equal, so the flag is True.' : 'not equal, so the flag is False.'); break;
      case 'JPE': case 'JPN':
        if (m.flag == null) throw I.op + ' is used before any compare. Put CMP or CMI before it.';
        if (m.flag === (I.op === 'JPE')) { next = o.v; say = 'The last compare was ' + (m.flag ? 'True' : 'False') + ', so jump to ' + nm(o.v) + '.'; }
        else say = 'The last compare was ' + (m.flag ? 'True' : 'False') + ', so there is no jump. Carry on with the next instruction.';
        break;
      case 'IN':
        if (m.inPos >= input.length) { m.wait = true; return null; }
        v = input.charCodeAt(m.inPos);
        if (v > 127) throw 'the character "' + input.charAt(m.inPos) + '" is not in the ASCII table.';
        m.inPos++; m.acc = v; say = 'The character "' + chr(v) + '" is keyed in. Its ASCII code, ' + v + ', is stored in ACC.'; break;
      case 'OUT': outc = chr(m.acc); m.out += outc; say = 'ACC holds ' + m.acc + '. The character with this ASCII code' + (m.acc >= 33 && m.acc <= 126 ? ', "' + outc + '",' : m.acc === 32 ? ', a space,' : '') + ' is output.'; break;
      case 'END': m.done = true; next = m.pc; say = 'END: control returns to the operating system.'; break;
      case 'AND': v = val(); m.acc = a0 & v; say = bin8(a0) + ' AND ' + bin8(v) + ' = ' + bin8(m.acc) + '. A bit of the result is 1 only where both bits are 1.'; break;
      case 'OR': v = val(); m.acc = a0 | v; say = bin8(a0) + ' OR ' + bin8(v) + ' = ' + bin8(m.acc) + '. A bit of the result is 1 where either bit is 1.'; break;
      case 'XOR': v = val(); m.acc = a0 ^ v; say = bin8(a0) + ' XOR ' + bin8(v) + ' = ' + bin8(m.acc) + '. A bit of the result is 1 where the two bits are different.'; break;
      case 'LSL': m.acc = o.v >= 8 ? 0 : (a0 << o.v) & 255; say = bin8(a0) + ' shifted ' + o.v + ' place' + (o.v === 1 ? '' : 's') + ' left is ' + bin8(m.acc) + '. Zeros fill the right-hand end.' + (o.v && (a0 >> Math.max(0, 8 - o.v)) ? ' A 1 was shifted out at the left and lost.' : ''); break;
      case 'LSR': m.acc = o.v >= 8 ? 0 : a0 >> o.v; say = bin8(a0) + ' shifted ' + o.v + ' place' + (o.v === 1 ? '' : 's') + ' right is ' + bin8(m.acc) + '. Zeros fill the left-hand end.' + (o.v && (a0 & ((1 << Math.min(8, o.v)) - 1)) ? ' A 1 was shifted out at the right and lost.' : ''); break;
    }
  } catch (e) {
    if (typeof e !== 'string') throw e;
    m.err = I.text + ' at address ' + I.addr + ': ' + e; m.errLine = I.line; return null;
  }
  m.steps++; m.pc = next;
  m.last = { n: m.steps, addr: I.addr, line: I.line, text: I.text, acc: m.acc, ix: m.ix, chg: chg, chgVal: chg == null ? null : m.mem[chg], out: outc, cmp: I.op === 'CMP' || I.op === 'CMI' ? m.flag : null, say: say };
  return m.last;
}
function runAll(P, m, input, onRow) { var r; while ((r = step(P, m, input))) if (onRow) onRow(r); return m; }

/* ---------- example programs: every expected value has been traced by hand and is checked by the test script ---------- */
var EXAMPLES = [
  { id: 'add', title: 'Add two numbers (direct addressing)', ask: 'acc',
    q: 'NUM1 holds 23 and NUM2 holds 42. The program adds them and stores the answer in TOTAL.\nState the value in ACC when the program ends.',
    code: '      LDD NUM1\n      ADD NUM2\n      STO TOTAL\n      END',
    mem: [[100, 'NUM1', 23], [101, 'NUM2', 42], [102, 'TOTAL', 0]], input: '',
    expect: { acc: 65, ix: 0, out: '', mem: { 102: 65 } }, why: 'LDD copies 23 into ACC, ADD makes it 23 + 42 = 65 and STO copies 65 into TOTAL. STO does not change ACC.' },
  { id: 'count', title: 'Count-down loop', ask: 'acc',
    q: 'COUNT controls a loop. It starts at 3 and goes down by 1 each time round the loop. Each time round, 10 is added to TOTAL.\nState the value in ACC when the program ends.',
    code: '      LDM #3\n      STO COUNT\nLOOP: LDD TOTAL\n      ADD #10\n      STO TOTAL\n      LDD COUNT\n      DEC ACC\n      STO COUNT\n      CMP #0\n      JPN LOOP\n      LDD TOTAL\n      END',
    mem: [[100, 'COUNT', 0], [101, 'TOTAL', 0]], input: '',
    expect: { acc: 30, ix: 0, out: '', mem: { 100: 0, 101: 30 } }, why: 'The loop body runs 3 times, so TOTAL becomes 10, 20, 30. When COUNT reaches 0 the compare is True, JPN does not jump, and TOTAL is loaded into ACC.' },
  { id: 'sum', title: 'Sum of a list (indexed addressing)', ask: 'acc',
    q: 'LIST is the first of four numbers stored one after another: 12, 7, 30 and 5. COUNT holds how many numbers there are.\nThe program adds them up with indexed addressing. State the value in ACC when the program ends.',
    code: '      LDR #0\nLOOP: LDX LIST\n      ADD TOTAL\n      STO TOTAL\n      INC IX\n      LDD COUNT\n      DEC ACC\n      STO COUNT\n      CMP #0\n      JPN LOOP\n      LDD TOTAL\n      END',
    mem: [[100, 'LIST', 12], [101, '', 7], [102, '', 30], [103, '', 5], [104, 'COUNT', 4], [105, 'TOTAL', 0]], input: '',
    expect: { acc: 54, ix: 4, out: '', mem: { 104: 0, 105: 54 } }, why: 'LDX LIST loads from address 100 + IX. IX goes 0, 1, 2, 3, so the four numbers are loaded in turn: 12 + 7 + 30 + 5 = 54. IX finishes at 4.' },
  { id: 'compare', title: 'Compare and branch', ask: 'acc',
    q: 'The program stores 1 in RESULT if NUM1 and NUM2 hold the same value, and 0 if they do not. NUM1 holds 17 and NUM2 holds 18.\nState the value in ACC when the program ends. Then change NUM2 to 17 in the memory table and predict again.',
    code: '      LDD NUM1\n      CMP NUM2\n      JPE SAME\n      LDM #0\n      JMP DONE\nSAME: LDM #1\nDONE: STO RESULT\n      END',
    mem: [[100, 'NUM1', 17], [101, 'NUM2', 18], [102, 'RESULT', 9]], input: '',
    expect: { acc: 0, ix: 0, out: '', mem: { 102: 0 } }, why: '17 is not equal to 18, so the compare is False and JPE does not jump. LDM #0 runs, then JMP DONE skips over LDM #1.' },
  { id: 'chars', title: 'Output characters', ask: 'out',
    q: 'LETTER holds 65, the ASCII code for the capital letter A.\nState the output of the program.',
    code: '      LDD LETTER\n      OUT\n      INC ACC\n      OUT\n      INC ACC\n      OUT\n      END',
    mem: [[100, 'LETTER', 65]], input: '',
    expect: { acc: 67, ix: 0, out: 'ABC', mem: {} }, why: 'OUT outputs the character whose ASCII code is in ACC. ACC holds 65, then 66, then 67, which are the codes for A, B and C.' },
  { id: 'indirect', title: 'Indirect addressing', ask: 'acc',
    q: 'POINTER holds 103. Addresses 101, 102 and 103 hold 55, 60 and 75.\nState the value in ACC when the program ends.',
    code: '      LDI POINTER\n      ADD #1\n      STO RESULT\n      END',
    mem: [[100, 'POINTER', 103], [101, '', 55], [102, '', 60], [103, '', 75], [104, 'RESULT', 0]], input: '',
    expect: { acc: 76, ix: 0, out: '', mem: { 104: 76 } }, why: 'LDI does not load 103. It uses 103 as the address of the data, so it loads the contents of address 103, which is 75. Then 75 + 1 = 76. LDD POINTER would have loaded 103.' },
  { id: 'mask', title: 'Masking bits with AND', ask: 'acc',
    q: 'VALUE holds the bit pattern 10110110 (denary 182). The program splits it into two nibbles: a mask keeps the four low bits, and a shift moves the four high bits to the right.\nState the value in ACC, in denary, when the program ends.',
    code: '      LDD VALUE\n      AND B00001111\n      STO LOW\n      LDD VALUE\n      LSR #4\n      STO HIGH\n      END',
    mem: [[100, 'VALUE', 182], [101, 'LOW', 0], [102, 'HIGH', 0]], input: '',
    expect: { acc: 11, ix: 0, out: '', mem: { 101: 6, 102: 11 } }, why: '10110110 AND 00001111 = 00000110, so LOW holds 6. 10110110 shifted 4 places right is 00001011, so HIGH and ACC hold 11.' },
  { id: 'shift', title: 'Shifting to multiply', ask: 'acc',
    q: 'NUM holds 6. A logical shift left of one place multiplies a number by 2. The program works out NUM × 10 as (NUM × 8) + (NUM × 2).\nState the value in ACC when the program ends.',
    code: '      LDD NUM\n      LSL #3\n      STO EIGHT\n      LDD NUM\n      LSL #1\n      ADD EIGHT\n      STO RESULT\n      END',
    mem: [[100, 'NUM', 6], [101, 'EIGHT', 0], [102, 'RESULT', 0]], input: '',
    expect: { acc: 60, ix: 0, out: '', mem: { 101: 48, 102: 60 } }, why: '00000110 shifted 3 places left is 00110000 = 48. Shifted 1 place left it is 00001100 = 12. 12 + 48 = 60.' },
  { id: 'case', title: 'Input a character and change its case', ask: 'out',
    q: 'A letter is keyed in. The program flips bit 5 of its ASCII code with XOR and outputs the result. The letter q is keyed in.\nState the output of the program.',
    code: '      IN\n      XOR B00100000\n      OUT\n      END',
    mem: [], input: 'q',
    expect: { acc: 81, ix: 0, out: 'Q', mem: {} }, why: 'The ASCII code for q is 113 = 01110001. XOR with 00100000 flips bit 5 to give 01010001 = 81, the code for Q. A capital letter and its lower-case letter differ only in bit 5.' },
  { id: 'search', title: 'Count the matches in a list', ask: 'acc',
    q: 'LIST is the first of five numbers: 7, 3, 7, 9 and 7. SEARCH holds 7 and COUNT holds 5. The program counts how many numbers in the list are equal to SEARCH.\nState the value in ACC when the program ends.',
    code: '      LDR #0\nLOOP: LDX LIST\n      CMP SEARCH\n      JPN SKIP\n      LDD FOUND\n      INC ACC\n      STO FOUND\nSKIP: INC IX\n      LDD COUNT\n      DEC ACC\n      STO COUNT\n      CMP #0\n      JPN LOOP\n      LDD FOUND\n      END',
    mem: [[100, 'LIST', 7], [101, '', 3], [102, '', 7], [103, '', 9], [104, '', 7], [105, 'SEARCH', 7], [106, 'COUNT', 5], [107, 'FOUND', 0]], input: '',
    expect: { acc: 3, ix: 5, out: '', mem: { 106: 0, 107: 3 } }, why: 'Three of the five numbers are 7. When a number does not match, JPN SKIP jumps over the three instructions that add 1 to FOUND.' },
  { id: 'own', title: 'Your own program', ask: 'acc', own: true,
    q: 'Write your own program here, or type in the program from an exam question. Put its data in the memory table.\nPredict the value in ACC when it ends, then check your answer.',
    code: '// Type your program here\n      LDD NUM\n      ADD #1\n      STO NUM\n      END',
    mem: [[100, 'NUM', 0]], input: '' }
];
var SET = [
  ['LDM #n', 'Immediate addressing. Load the number n into ACC.'], ['LDD address', 'Direct addressing. Load the contents of the address into ACC.'],
  ['LDI address', 'Indirect addressing. The address holds the address of the data. Load the contents of that second address into ACC.'],
  ['LDX address', 'Indexed addressing. Add the contents of IX to the address, then load the contents of the address that results into ACC.'],
  ['LDR #n', 'Immediate addressing. Load the number n into IX.'], ['LDR ACC', 'Copy the contents of ACC into IX.'], ['MOV IX', 'Move the contents of ACC into IX.'],
  ['STO address', 'Store the contents of ACC at the address.'],
  ['ADD address / ADD #n', 'Add the contents of the address, or the number n, to ACC.'], ['SUB address / SUB #n', 'Subtract the contents of the address, or the number n, from ACC.'],
  ['INC ACC / INC IX', 'Add 1 to the register.'], ['DEC ACC / DEC IX', 'Subtract 1 from the register.'],
  ['JMP address', 'Jump to the instruction at the address.'], ['CMP address / CMP #n', 'Compare ACC with the contents of the address, or with the number n.'],
  ['CMI address', 'Indirect addressing. Compare ACC with the contents of the address that is held at the given address.'],
  ['JPE address', 'After a compare, jump to the address if the compare was True (equal).'], ['JPN address', 'After a compare, jump to the address if the compare was False (not equal).'],
  ['IN', 'Key in a character and store its ASCII code in ACC.'], ['OUT', 'Output the character whose ASCII code is in ACC.'], ['END', 'Return control to the operating system.'],
  ['AND #n / AND Bn / AND &n / AND address', 'Bitwise AND of ACC with the number, or with the contents of the address.'],
  ['OR #n / OR Bn / OR &n / OR address', 'Bitwise OR of ACC with the number, or with the contents of the address.'],
  ['XOR #n / XOR Bn / XOR &n / XOR address', 'Bitwise XOR of ACC with the number, or with the contents of the address.'],
  ['LSL #n', 'Shift the bits in ACC n places to the left. Zeros come in at the right.'], ['LSR #n', 'Shift the bits in ACC n places to the right. Zeros come in at the left.']
];
var QUESTIONS = [
  { q: 'Address 100 holds 103 and address 103 holds 75. State the value in ACC after LDD 100 and after LDI 100. Explain the difference.', marks: 3, a: 'LDD 100 gives 103 and LDI 100 gives 75. LDD uses direct addressing: the operand is the address of the data. LDI uses indirect addressing: the operand is the address of a location that holds the address of the data.' },
  { q: 'State the purpose of the index register (IX) and describe one use of it.', marks: 2, a: 'IX holds a number that is added to the address in an instruction that uses indexed addressing, such as LDX. Adding 1 to IX inside a loop lets the same instruction reach each item of a list or array in turn.' },
  { q: 'ACC holds 10110110. State the contents of ACC after AND B00001111 and explain what the mask does.', marks: 2, a: '00000110. Where the mask has a 0 the result is 0, and where the mask has a 1 the bit is kept. This mask clears the four high bits and keeps the four low bits.' },
  { q: 'Explain why LSL #1 multiplies the number in ACC by 2, and state when the answer is wrong.', marks: 3, a: 'Each bit moves one place to the left, to a place value that is twice as big, so the whole number doubles. The answer is wrong when a 1 is shifted out of the left-hand end: that bit is lost, so the result no longer fits in the register (overflow).' },
  { q: 'Describe what the pair of instructions CMP #0 and JPN LOOP does.', marks: 2, a: 'CMP #0 compares the contents of ACC with the number 0 and sets the flag to True if they are equal. JPN LOOP jumps back to the instruction labelled LOOP if the compare was False, so the loop repeats until ACC holds 0.' }
];

L.add({
  id: 'cs-assembly',
  title: 'Assembly language tracer',
  papers: 'Paper 1: assembly language and bit manipulation',
  aim: 'To trace assembly language programs for a processor with one accumulator (ACC) and an index register (IX), and to see how each addressing mode finds its data.',
  theory: 'The operand of an instruction can be used in four ways. <b>Immediate</b>: the operand is the number itself (<span class="lbMono">LDM #5</span> loads 5). <b>Direct</b>: the operand is the address of the data (<span class="lbMono">LDD 100</span> loads the contents of address 100). <b>Indirect</b>: the operand is the address of a location that holds the address of the data (<span class="lbMono">LDI 100</span>: if address 100 holds 103, the contents of address 103 are loaded). <b>Indexed</b>: the contents of IX are added to the operand to give the address of the data (<span class="lbMono">LDX 100</span> with 2 in IX loads the contents of address 102).',
  apparatus: ['ACC, the accumulator: an 8-bit register where every calculation is done', 'IX, the index register: used for indexed addressing', 'PC, the program counter: the address of the next instruction', 'A flag set by CMP and CMI: True if the two values were equal', 'Memory: the program from address 200, and the data in the memory table'],
  method: ['Choose a program and read the question. Look at the memory table to see the data it uses.', 'Trace the program on paper first. Type your prediction for the final value in ACC, or the output, and press Check my answer.', 'Press Step. One instruction is carried out. Read the explanation, then look at ACC, IX, the program counter and the flag.', 'Keep stepping. Each instruction adds a row to the trace table. Compare it with the trace table you wrote.', 'Press Run to carry out the rest of the program in one go, and Reset to go back to the start.', 'Change the data in the memory table, or the program itself, and predict the result again.', 'Compare LDM, LDD, LDI and LDX: step through the indirect and indexed programs and say where each value comes from.'],
  safety: ['# means a number: LDM #5 loads 5. No # means an address: LDD 5 loads the contents of address 5.', 'A binary number starts with B (B00001111) and a hexadecimal number with & (&0F).', 'In a trace table, write a new value only when a register or a memory location changes.', 'STO copies ACC into memory. It does not change ACC.', 'JPE and JPN use the result of the last compare. JPE jumps if it was True, JPN if it was False.'],
  mount: function (host, ctx) { var un = build(host, ctx); return function () { liveReset = null; if (un) un(); }; },
  reset: function () { if (liveReset) liveReset(); }
});

function build(host) {
  var KEY = 'ev_lab_asm', st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { st = {}; }
  st.saved = st.saved || {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  var cur = EXAMPLES[0], rows = [], m = null, P = null, trace = [], lastChg = null, asmErr = null;

  host.innerHTML = '<style>' +
    '.asCell{position:relative;min-width:0;height:100%;overflow:hidden}.asCell .lbCode{position:relative}' +
    '.asBand{position:absolute;left:0;right:0;height:' + LINE + 'px;background:rgba(240,180,41,.15);border-left:3px solid var(--gold);pointer-events:none}.asBand.bad{background:rgba(255,107,107,.16);border-left-color:var(--bad)}' +
    '.lbGut span.cur{background:var(--gold);color:#1b1300;border-radius:4px;padding:0 4px;margin:0 -4px}' +
    '.asMem td{padding:4px 6px}.lbTable.asMem input{min-width:0;width:74px;font-family:var(--mono)}.lbTable.asMem input.lab{width:104px}.lbTable.asMem input.chg{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold)}.lbTable.asMem input.bad{border-color:var(--bad)}' +
    '.asTr td.new{color:var(--gold);font-weight:600}.asTr tr.last td{background:rgba(240,180,41,.08)}' +
    '.lbRead i{font:400 .66rem/1.2 var(--body);color:var(--dim);font-style:normal}' +
    '.asQ{white-space:pre-wrap;margin:0;font-size:.92rem}.asSay{margin:0;font-size:.88rem}' +
    '</style><div class="lbBench"><div class="lbCol">' +
    '<div class="lbBox"><h3><span>Program</span><span class="pill">9618 exam style</span></h3>' +
      '<label class="lbCtl"><span>Choose a program</span><select id="asEx">' + EXAMPLES.map(function (x, i) { return '<option value="' + x.id + '">' + (x.own ? '' : (i + 1) + '. ') + esc(x.title) + '</option>'; }).join('') + '</select></label>' +
      '<p class="asQ" id="asQ"></p>' +
      '<div class="lbActions"><label class="lbCtl" style="flex:1;min-width:150px"><span id="asPredL">My prediction</span><input class="lbIn lbMono" id="asPred" type="text" autocomplete="off" spellcheck="false" maxlength="40"></label><button type="button" class="btn sm gold" id="asCheck" style="align-self:end">Check my answer</button></div>' +
      '<div class="lbNote" id="asCheckMsg" hidden aria-live="polite"></div>' +
      '<details class="lbQ" id="asExp"><summary>Show the expected final values</summary><p id="asExpT"></p></details></div>' +
    '<div class="lbBox"><h3><span>Assembly code</span><button type="button" class="btn sm" id="asRestore">Restore this example</button></h3>' +
      '<div class="lbEd"><pre class="lbGut" id="asGut" aria-hidden="true"></pre><div class="asCell"><div class="asBand" id="asBand" hidden></div><textarea class="lbCode" id="asCode" spellcheck="false" autocapitalize="characters" autocomplete="off" aria-label="Assembly language editor"></textarea></div></div>' +
      '<p class="small muted" style="margin:0">The number beside each instruction is its address. A label is a name followed by a colon. Comments start with <code>//</code>.</p>' +
      '<div class="lbActions"><button type="button" class="btn gold sm" id="asStep">Step</button><button type="button" class="btn sm" id="asRun">▶ Run</button><button type="button" class="btn sm" id="asReset">Reset</button></div>' +
      '<div class="lbNote" id="asStatus" aria-live="polite"></div></div>' +
    '<details class="lbQ"><summary>The instruction set</summary><div class="lbScroll" style="margin-top:10px"><table class="lbTable"><tr><th>Instruction</th><th>What it does</th></tr>' + SET.map(function (r) { return '<tr><td class="lbMono">' + esc(r[0]).replace(/ \/ /g, '<br>') + '</td><td class="t">' + esc(r[1]) + '</td></tr>'; }).join('') + '</table></div><p>An address can be a number or a label. #12 is denary, B00001100 is binary and &amp;0C is hexadecimal.</p></details>' +
    '</div><div class="lbCol">' +
    '<div class="lbBox"><h3><span>Registers</span><span class="small muted" id="asSteps"></span></h3><div class="lbReads">' +
      '<div class="lbRead"><small>ACC denary</small><b id="asAcc">0</b><i id="asAccT"></i></div><div class="lbRead"><small>ACC binary</small><b id="asAccB">00000000</b></div><div class="lbRead"><small>ACC hex</small><b id="asAccH">00</b></div>' +
      '<div class="lbRead"><small>IX</small><b id="asIx">0</b></div><div class="lbRead"><small>Program counter</small><b id="asPc">200</b></div><div class="lbRead"><small>Flag (last compare)</small><b id="asFlag">not set</b></div></div></div>' +
    '<div class="lbBox"><h3><span>Input and output</span></h3><label class="lbCtl"><span>Input: characters for IN, used from the left</span><input class="lbIn lbMono" id="asIn" type="text" autocomplete="off" spellcheck="false" maxlength="200"></label>' +
      '<div class="lbCtl"><span>Output from OUT</span></div><div class="lbCon" id="asOut" style="min-height:46px" aria-live="polite"></div></div>' +
    '<div class="lbBox"><h3><span>Memory</span><button type="button" class="btn sm" id="asAdd">Add a row</button></h3><div class="lbScroll" style="max-height:300px"><table class="lbTable asMem" id="asMem"></table></div>' +
      '<p class="small muted" style="margin:0">Type contents in denary (12), binary (B00001100), hexadecimal (&amp;0C) or as a character (\'A\'). Changing the table sends the program back to the start.</p></div>' +
    '<div class="lbBox"><h3><span>Trace table</span><span class="small muted" id="asTraceN"></span></h3><div class="lbScroll" id="asTraceBox"><table class="lbTable lbMono asTr" id="asTrace"></table></div></div>' +
    '<div class="lbBox"><h3><span>Questions examiners ask</span></h3>' + QUESTIONS.map(function (x) { return '<details class="lbQ"><summary>' + esc(x.q) + ' <span class="pill">' + x.marks + ' marks</span></summary><p>' + esc(x.a) + '</p></details>'; }).join('') + '</div>' +
    '</div></div>';
  function q(id) { return host.querySelector('#' + id); }
  var ed = q('asCode'), gut = q('asGut'), band = q('asBand'), inp = q('asIn');

  function program() { if (!P) P = assemble(ed.value, rows); return P; }
  function invalidate() { P = null; m = null; trace = []; lastChg = null; asmErr = null; }
  function store() { st.saved[cur.id] = { code: ed.value, rows: rows, input: inp.value }; save(); }

  /* ----- drawing the state ----- */
  function curLine() {
    if (asmErr && asmErr.line) return { line: asmErr.line, bad: true };
    if (m && m.err) return m.errLine ? { line: m.errLine, bad: true } : null;
    var sc = scan(ed.value).lines, pc = m ? m.pc : START, hit = sc.filter(function (l) { return l.addr === pc; })[0];
    return hit ? { line: hit.line, bad: false } : null;
  }
  function gutter() {
    var c = curLine(), h = '';
    scan(ed.value).lines.forEach(function (l) { h += '<span' + (c && c.line === l.line ? ' class="' + (c.bad ? 'err' : 'cur') + '"' : '') + '>' + (l.addr == null ? '&nbsp;' : l.addr) + '</span>'; });
    gut.innerHTML = h; gut.scrollTop = ed.scrollTop;
    band.hidden = !c; if (c) { band.className = 'asBand' + (c.bad ? ' bad' : ''); band.style.top = (10 + (c.line - 1) * LINE - ed.scrollTop) + 'px'; }
    return c;
  }
  function reveal(c) { if (!c) return; var y = (c.line - 1) * LINE; if (y < ed.scrollTop || y > ed.scrollTop + ed.clientHeight - 3 * LINE) { ed.scrollTop = Math.max(0, y - 4 * LINE); gutter(); } }
  function registers() {
    var acc = m ? m.acc : 0;
    q('asAcc').textContent = acc; q('asAccT').textContent = acc > 127 ? (acc - 256) + ' in two’s complement' : '';
    q('asAccB').textContent = bin8(acc); q('asAccH').textContent = hex2(acc);
    q('asIx').textContent = m ? m.ix : 0; q('asPc').textContent = m ? m.pc : START;
    q('asFlag').textContent = !m || m.flag == null ? 'not set' : m.flag ? 'True' : 'False';
    q('asSteps').textContent = m && m.steps ? m.steps + ' step' + (m.steps === 1 ? '' : 's') : '';
    var o = q('asOut'); if (m && m.out) o.textContent = m.out; else o.innerHTML = '<span class="none">Nothing has been output yet.</span>';
  }
  function memory(rebuild) {
    var T = q('asMem'), extra = m ? m.added : [], want = rows.length + extra.length;
    if (rebuild || T.querySelectorAll('tr[data-i]').length !== want) {
      T.innerHTML = '<tr><th>Address</th><th>Label</th><th>Contents</th><th>Binary</th><th></th></tr>' +
        rows.map(function (r, i) { return '<tr data-i="' + i + '"><td><input data-f="a" inputmode="numeric" maxlength="5" aria-label="Address, row ' + (i + 1) + '"></td><td><input class="lab" data-f="l" maxlength="16" autocapitalize="characters" spellcheck="false" aria-label="Label, row ' + (i + 1) + '"></td><td><input data-f="v" maxlength="10" spellcheck="false" aria-label="Contents, row ' + (i + 1) + '"></td><td class="lbMono" data-b></td><td><button type="button" class="x" data-del="' + i + '" aria-label="Delete this row" title="Delete this row">✕</button></td></tr>'; }).join('') +
        extra.map(function (a, k) { return '<tr data-i="x' + k + '"><td class="lbMono">' + a + '</td><td class="muted">new</td><td class="lbMono" data-x></td><td class="lbMono" data-b></td><td></td></tr>'; }).join('') +
        (want ? '' : '<tr><td colspan="5" class="muted" style="white-space:normal">The memory table is empty. Add a row for each address the program uses.</td></tr>');
    }
    rows.forEach(function (r, i) {
      var tr = T.querySelector('tr[data-i="' + i + '"]'), a = parseInt(r.a, 10), liveVal = m && m.mem[a] != null ? m.mem[a] : null, v = liveVal != null ? liveVal : content(r.v);
      ['a', 'l', 'v'].forEach(function (f) {
        var el = tr.querySelector('[data-f="' + f + '"]'), show = f === 'v' && liveVal != null ? String(liveVal) : String(r[f] == null ? '' : r[f]);
        if (document.activeElement !== el && el.value !== show) el.value = show;
        if (f === 'v') { el.classList.toggle('chg', lastChg != null && lastChg === a); el.classList.toggle('bad', v == null && String(r.v).trim() !== ''); }
      });
      tr.querySelector('[data-b]').textContent = v == null ? '' : bin8(v);
    });
    extra.forEach(function (a, k) { var tr = T.querySelector('tr[data-i="x' + k + '"]'); tr.querySelector('[data-x]').textContent = m.mem[a]; tr.querySelector('[data-b]').textContent = bin8(m.mem[a]); });
  }
  function traceTable() {
    var T = q('asTrace'), n = trace.length, from = Math.max(0, n - 300), h, prev = from ? trace[from - 1] : { acc: 0, ix: 0 };
    if (!n) { T.innerHTML = '<tr><td class="muted" style="white-space:normal;font-family:var(--body)">Press Step. Each instruction that is carried out adds a row here.</td></tr>'; q('asTraceN').textContent = ''; return; }
    h = '<tr><th>Step</th><th>Address</th><th>Instruction</th><th>ACC</th><th>IX</th><th>Flag</th><th>Memory changed</th><th>Output</th></tr>';
    for (var i = from; i < n; i++) {
      var r = trace[i];
      h += '<tr' + (i === n - 1 ? ' class="last"' : '') + '><td>' + r.n + '</td><td>' + r.addr + '</td><td>' + esc(r.text) + '</td><td' + (r.acc !== prev.acc ? ' class="new"' : '') + '>' + r.acc + '</td><td' + (r.ix !== prev.ix ? ' class="new"' : '') + '>' + r.ix + '</td><td>' + (r.cmp == null ? '' : r.cmp ? 'True' : 'False') + '</td><td' + (r.chg != null ? ' class="new"' : '') + '>' + (r.chg == null ? '' : esc((P && P.names[r.chg] ? P.names[r.chg] : r.chg) + ' = ' + r.chgVal)) + '</td><td' + (r.out ? ' class="new"' : '') + '>' + esc(r.out === '\n' ? '(new line)' : r.out) + '</td></tr>';
      prev = r;
    }
    T.innerHTML = h; q('asTraceN').textContent = from ? 'Last 300 of ' + n + ' steps' : n + ' step' + (n === 1 ? '' : 's');
    var bx = q('asTraceBox'); bx.scrollTop = bx.scrollHeight;
  }
  function status(html, kind) { var s = q('asStatus'); s.className = 'lbNote' + (kind ? ' ' + kind : ''); s.innerHTML = html; }
  function idle() { status('Press <b>Step</b> to carry out one instruction, or <b>Run</b> to carry out the whole program.'); }
  function paint(rebuild) { registers(); memory(rebuild); traceTable(); reveal(gutter()); }
  function finalText() { return 'ACC = ' + m.acc + ', IX = ' + m.ix + (m.out ? ', output: ' + esc(m.out) : '') + '.'; }
  function report(r) {
    if (m.err) status('<b>The program stopped.</b> ' + esc(m.err.charAt(0).toUpperCase() + m.err.slice(1)), 'bad');
    else if (m.wait) status('<b>IN is waiting for a character.</b> Type ' + (m.inPos ? 'another' : 'a') + ' character in the Input box, then press Step or Run again.', 'gold');
    else if (m.done) status((r ? '<b>' + r.addr + ' ' + esc(r.text) + '</b> ' + esc(r.say) + ' ' : '') + 'The program ended after ' + m.steps + ' step' + (m.steps === 1 ? '' : 's') + '. ' + finalText() + ' Press Reset to trace it again.', 'ok');
    else if (r) status('<b>' + r.addr + ' ' + esc(r.text) + '</b> ' + esc(r.say));
  }
  /* assemble (if needed) and start the machine; false if the program has an error */
  function ready() {
    if (m) return true;
    var p = program();
    if (p.err) { asmErr = p.err; status('<b>' + (p.err.line ? 'Line ' + p.err.line + ' of the program' : 'Before the program can run') + ':</b> ' + esc(p.err.msg), 'bad'); reveal(gutter()); return false; }
    asmErr = null; m = boot(p); return true;
  }
  function doStep() {
    if (!ready()) return;
    if (m.done) { status('The program has ended. ' + finalText() + ' Press <b>Reset</b> to trace it again.', 'ok'); return; }
    if (m.err) { report(null); return; }
    var r = step(P, m, inp.value); if (r) { trace.push(r); lastChg = r.chg; } else lastChg = null;
    report(r); paint();
  }
  function doRun() {
    if (!ready()) return;
    if (m.done || m.err) { doStep(); return; }
    var lastRow = null; runAll(P, m, inp.value, function (r) { trace.push(r); lastRow = r; });
    lastChg = null;
    if (m.done) status('The program ended after ' + m.steps + ' step' + (m.steps === 1 ? '' : 's') + '. ' + finalText() + ' Read down the trace table to see how it got there, or press Reset and use Step.', 'ok'); else report(lastRow);
    paint();
  }
  function doReset() { invalidate(); idle(); paint(); }

  /* ----- the prediction ----- */
  function check() {
    var box = q('asCheckMsg'), raw = q('asPred').value, p = assemble(ed.value, rows), sim, ok;
    function say(t, k) { box.hidden = false; box.className = 'lbNote ' + k; box.textContent = t; }
    if (!raw.trim()) return say('Type your prediction first. Trace the program on paper to find it.', 'gold');
    if (p.err) return say('The program cannot be run yet: ' + p.err.msg, 'bad');
    sim = runAll(p, boot(p), inp.value);
    if (sim.wait) return say('The program needs ' + (sim.inPos ? 'more characters' : 'a character') + ' in the Input box before it can finish.', 'gold');
    if (sim.err) return say('The program stops with an error, so it has no final value: ' + sim.err, 'bad');
    if (cur.ask === 'out') ok = raw.trim() === sim.out.trim();
    else { var v = content(raw); if (v == null) return say('Type the value of ACC as a number from 0 to 255, for example 65. Binary (B01000001) and hexadecimal (&41) are accepted too.', 'gold'); ok = v === sim.acc; }
    if (ok) say('Correct. ' + (cur.ask === 'out' ? 'That is the output.' : 'ACC holds ' + sim.acc + ' (' + bin8(sim.acc) + ') at the end.') + ' Now step through the program and compare each row with your own trace table.', 'ok');
    else say('Not yet. Trace the program again one instruction at a time. Then use Step to find the first row where your trace table is different.', 'bad');
  }

  /* ----- loading an example ----- */
  function load(id, fresh) {
    cur = EXAMPLES.filter(function (x) { return x.id === id; })[0] || EXAMPLES[0];
    var sv = fresh ? null : st.saved[cur.id];
    q('asEx').value = cur.id; st.ex = cur.id;
    ed.value = sv && typeof sv.code === 'string' ? sv.code : cur.code;
    rows = sv && Array.isArray(sv.rows) ? sv.rows.map(function (r) { return { a: String(r.a == null ? '' : r.a), l: String(r.l == null ? '' : r.l), v: String(r.v == null ? '' : r.v) }; }) : cur.mem.map(function (r) { return { a: String(r[0]), l: r[1], v: String(r[2]) }; });
    inp.value = sv && typeof sv.input === 'string' ? sv.input : cur.input;
    if (fresh) delete st.saved[cur.id];
    save();
    q('asQ').textContent = cur.q; q('asPred').value = ''; q('asCheckMsg').hidden = true;
    q('asPredL').textContent = cur.ask === 'out' ? 'My prediction: the output' : 'My prediction: final value in ACC';
    q('asExp').hidden = !cur.expect; q('asExp').open = false;
    if (cur.expect) {
      var ex = cur.expect, names = {}; cur.mem.forEach(function (r) { names[r[0]] = r[1] || r[0]; });
      q('asExpT').innerHTML = 'For the program and data as first given: <span class="lbMono">ACC = ' + ex.acc + '</span> (' + bin8(ex.acc) + '), <span class="lbMono">IX = ' + ex.ix + '</span>' +
        Object.keys(ex.mem).map(function (a) { return ', <span class="lbMono">' + esc(names[a]) + ' = ' + ex.mem[a] + '</span>'; }).join('') + ', output: ' + (ex.out ? '<span class="lbMono">' + esc(ex.out) + '</span>' : 'none') + '.<br>' + esc(cur.why);
    }
    ed.scrollTop = 0; invalidate(); idle(); paint(true);
  }

  /* ----- events ----- */
  function insert(text) { var a = ed.selectionStart, b = ed.selectionEnd; ed.value = ed.value.slice(0, a) + text + ed.value.slice(b); ed.selectionStart = ed.selectionEnd = a + text.length; edited(); }
  function edited() { invalidate(); store(); idle(); paint(); }
  ed.addEventListener('input', edited);
  ed.addEventListener('scroll', function () { gutter(); });
  ed.addEventListener('keydown', function (e) {
    if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); insert('      '); }
    else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); doRun(); }
    else if (e.key === 'Enter') { var ls = ed.value.lastIndexOf('\n', ed.selectionStart - 1) + 1, ind = /^[ \t]*/.exec(ed.value.slice(ls, ed.selectionStart))[0]; e.preventDefault(); insert('\n' + ind); }
  });
  inp.addEventListener('input', function () { store(); });
  q('asStep').addEventListener('click', doStep);
  q('asRun').addEventListener('click', doRun);
  q('asReset').addEventListener('click', doReset);
  q('asCheck').addEventListener('click', check);
  q('asPred').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); check(); } });
  q('asEx').addEventListener('change', function () { load(this.value); });
  q('asRestore').addEventListener('click', function () { load(cur.id, true); });
  q('asAdd').addEventListener('click', function () {
    var top = START - 101; rows.forEach(function (r) { var a = parseInt(r.a, 10); if (isFinite(a) && a > top && a < START) top = a; });
    rows.push({ a: String(top + 1 < START ? top + 1 : ''), l: '', v: '0' }); invalidate(); store(); idle(); paint(true);
    var el = q('asMem').querySelector('tr[data-i="' + (rows.length - 1) + '"] [data-f="l"]'); if (el) el.focus();
  });
  q('asMem').addEventListener('input', function (e) {
    var el = e.target, tr = el.closest ? el.closest('tr[data-i]') : null; if (!tr || !el.getAttribute('data-f')) return;
    rows[parseInt(tr.getAttribute('data-i'), 10)][el.getAttribute('data-f')] = el.value; invalidate(); store(); idle(); paint();
  });
  q('asMem').addEventListener('click', function (e) { var x = e.target.closest('[data-del]'); if (!x) return; rows.splice(parseInt(x.getAttribute('data-del'), 10), 1); invalidate(); store(); idle(); paint(true); });

  liveReset = function () { st = { saved: {} }; save(); load(EXAMPLES[0].id, true); };
  load(EXAMPLES.some(function (x) { return x.id === st.ex; }) ? st.ex : EXAMPLES[0].id);
  return null;
}
})();
