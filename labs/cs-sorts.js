/* EduVerse lab: Searching and sorting step by step (Computer Science 2210 / 0478 / 9618).
   The student steps through linear search and bubble sort (both levels) and, at A Level, binary search and insertion sort,
   one comparison at a time. Every algorithm is run in full first and stored as a list of frames, so Step, Back and Auto-play
   only move through the frames. Arrays are shown 1-based (Data[1:N]) to match the pseudocode. */
(function () {
"use strict";
var EV = window.EV, esc = EV.esc, L = window.EVLab, live = null;

L.add({
  id: 'cs-sorts',
  title: 'Searching and sorting step by step',
  papers: { o: 'Paper 2: Algorithms, Programming and Logic', a: 'Paper 2 (AS) and Papers 3 and 4 (A Level): algorithms' },
  aim: { o: 'To follow a linear search and a bubble sort one comparison at a time, and to count the comparisons and swaps each one makes.', a: 'To follow linear search, binary search, bubble sort and insertion sort one comparison at a time, and to compare the number of comparisons each one makes in the best and worst cases.' },
  theory: { o: 'A <b>linear search</b> compares each item in turn with the target until it is found or the list ends. A <b>bubble sort</b> compares each pair of neighbouring items and swaps them if they are in the wrong order; after each pass the largest item left has moved to the end.', a: 'A <b>linear search</b> of n items needs up to n comparisons. A <b>binary search</b> halves the part still to be searched each time, so it needs at most ⌊log₂ n⌋ + 1 comparisons, but the list must be in order. A <b>bubble sort</b> or <b>insertion sort</b> needs up to n(n − 1) ÷ 2 comparisons in the worst case.' },
  method: { o: ['Type a list of 5 to 12 whole numbers, or make one with the buttons.', 'Choose an algorithm. For the search, type the target value.', 'Press Step to carry out one comparison. Watch the highlighted pseudocode, the variables and the counts.', 'Turn on Predict and say what will happen before each step.', 'Run the bubble sort on a sorted list and on a reversed list, and compare the counts in the table.'], a: ['Type a list of 5 to 12 whole numbers, or make one with the buttons.', 'Choose an algorithm. For a search, type the target value. Binary search needs a sorted list.', 'Press Step to carry out one comparison. Watch the highlighted pseudocode, the pointers, the variables and the counts.', 'Turn on Predict and say what will happen before each step or each pass.', 'Run each sort on a sorted, a reversed and a nearly sorted list, and compare the counts with the best and worst cases in the table.'] },
  mount: function (host, ctx) { live = build(host, ctx); return function () { if (live) live.stop(); live = null; }; },
  reset: function () { if (live) live.reset(); }
});

/* ---------- the algorithms: each run() returns the frames ---------- */
function Rec(a, lite) {
  var R = { frames: [], c: 0, s: 0 };
  R.st = function (fn) { if (lite) return null; var s = []; for (var i = 0; i < a.length; i++) s.push(fn(i) || ''); return s; };
  R.push = function (o) { o.comps = R.c; o.swaps = R.s; o.a = lite && o.type !== 'end' ? null : a.slice(); if (lite) R.frames[0] = o; else R.frames.push(o); };
  return R;
}
function none() { return ''; }
function tf(b) { return b ? 'TRUE' : 'FALSE'; }
function pl(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }

var ALGS = {
  linear: {
    name: 'Linear search', lv: 'oa', search: true,
    code: function (DO) { return ['|// Data[1:N] holds the list. Target is the item to find.', 'i1|Found ← FALSE', 'i2|Index ← 1', 'w|WHILE Index <= N AND Found = FALSE' + DO, 'if|    IF Data[Index] = Target', '|      THEN', 'fnd|        Found ← TRUE', '|      ELSE', 'inc|        Index ← Index + 1', '|    ENDIF', '|ENDWHILE', 'chk|IF Found = TRUE', '|  THEN', 'o1|    OUTPUT "Found at position ", Index', '|  ELSE', 'o2|    OUTPUT "Not found"', '|ENDIF']; },
    run: function (a, T, lite) {
      var R = Rec(a, lite), N = a.length, Index = 1, Found = false, first = true, v;
      function vars() { return [['N', N], ['Target', T], ['Index', Index], ['Found', tf(Found)]]; }
      function st(k) { return R.st(function (i) { return i === Index - 1 ? k : i < Index - 1 ? 'out' : ''; }); }
      R.push({ type: 'start', lines: ['i1', 'i2'], vars: vars(), st: R.st(none), ptrs: [['Index', 0]], msg: 'Found is FALSE and Index is 1. Each step compares one item with the target, ' + T + '.' });
      while (Index <= N && !Found) {
        v = a[Index - 1]; R.c++;
        if (v === T) { Found = true; R.push({ type: 'cmp', result: 'found', cmp: [Index - 1], lines: (first ? [] : ['inc']).concat(['w', 'if', 'fnd']), vars: vars(), st: st('found'), ptrs: [['Index', Index - 1]], msg: 'Data[' + Index + '] is ' + v + ', which equals the target. Found is set to TRUE.' }); }
        else { R.push({ type: 'cmp', result: 'next', cmp: [Index - 1], lines: (first ? [] : ['inc']).concat(['w', 'if']), vars: vars(), st: st('cmp'), ptrs: [['Index', Index - 1]], msg: 'Data[' + Index + '] is ' + v + ', which is not ' + T + '. Index will go up by 1.' }); Index++; }
        first = false;
      }
      if (Found) R.push({ type: 'end', found: Index, lines: ['w', 'chk', 'o1'], vars: vars(), st: st('found'), ptrs: [['Index', Index - 1]], msg: 'The loop ends because Found is TRUE. Output: Found at position ' + Index + '. This took ' + pl(R.c, 'comparison') + '.' });
      else R.push({ type: 'end', found: 0, lines: ['inc', 'w', 'chk', 'o2'], vars: vars(), st: R.st(function () { return 'out'; }), ptrs: [], msg: 'Index is now ' + Index + ', which is more than N, so the loop ends. Every item was compared: ' + pl(R.c, 'comparison') + '. Output: Not found.' });
      return R.frames;
    }
  },
  binary: {
    name: 'Binary search', lv: 'a', search: true, sorted: true,
    code: function () { return ['|// Data[1:N] must be in ascending order.', 'i1|Found ← FALSE', 'i2|Low ← 1', 'i3|High ← N', 'w|WHILE Low <= High AND Found = FALSE', 'mid|    Mid ← DIV(Low + High, 2)', 'if1|    IF Data[Mid] = Target', '|      THEN', 'fnd|        Found ← TRUE', '|      ELSE', 'if2|        IF Data[Mid] < Target', '|          THEN', 'low|            Low ← Mid + 1', '|          ELSE', 'high|            High ← Mid - 1', '|        ENDIF', '|    ENDIF', '|ENDWHILE', 'chk|IF Found = TRUE', '|  THEN', 'o1|    OUTPUT "Found at position ", Mid', '|  ELSE', 'o2|    OUTPUT "Not found"', '|ENDIF']; },
    run: function (a, T, lite) {
      var R = Rec(a, lite), N = a.length, Low = 1, High = N, Mid = '', Found = false, v, lo, hi;
      function vars() { return [['N', N], ['Target', T], ['Low', Low], ['Mid', Mid], ['High', High], ['Found', tf(Found)]]; }
      function ptrs() { var p = []; if (Low >= 1 && Low <= N) p.push(['Low', Low - 1]); if (Mid !== '') p.push(['Mid', Mid - 1]); if (High >= 1 && High <= N) p.push(['High', High - 1]); return p; }
      function st(k) { return R.st(function (i) { return i === Mid - 1 ? k : (i < Low - 1 || i > High - 1) ? 'out' : ''; }); }
      R.push({ type: 'start', lines: ['i1', 'i2', 'i3'], vars: vars(), st: R.st(none), ptrs: ptrs(), msg: 'Low is 1 and High is ' + N + ', so the whole list is still to be searched for ' + T + '.' });
      while (Low <= High && !Found) {
        lo = Low; hi = High; Mid = Math.floor((Low + High) / 2); v = a[Mid - 1]; R.c++;
        var pre = 'Mid is DIV(' + lo + ' + ' + hi + ', 2) = ' + Mid + '. Data[' + Mid + '] is ' + v;
        if (v === T) { Found = true; R.push({ type: 'cmp', result: 'found', cmp: [Mid - 1], lines: ['w', 'mid', 'if1', 'fnd'], vars: vars(), st: st('found'), ptrs: ptrs(), msg: pre + ', which equals the target. Found is set to TRUE.' }); }
        else if (v < T) { Low = Mid + 1; R.push({ type: 'cmp', result: 'left', cmp: [Mid - 1], lines: ['w', 'mid', 'if1', 'if2', 'low'], vars: vars(), st: st('cmp'), ptrs: ptrs(), msg: pre + ', which is less than ' + T + ', so the target can only be to the right. Low becomes ' + Low + ': the left half is discarded.' }); }
        else { High = Mid - 1; R.push({ type: 'cmp', result: 'right', cmp: [Mid - 1], lines: ['w', 'mid', 'if1', 'if2', 'high'], vars: vars(), st: st('cmp'), ptrs: ptrs(), msg: pre + ', which is greater than ' + T + ', so the target can only be to the left. High becomes ' + High + ': the right half is discarded.' }); }
      }
      if (Found) R.push({ type: 'end', found: Mid, lines: ['w', 'chk', 'o1'], vars: vars(), st: st('found'), ptrs: ptrs(), msg: 'The loop ends because Found is TRUE. Output: Found at position ' + Mid + '. This took ' + pl(R.c, 'comparison') + '.' });
      else R.push({ type: 'end', found: 0, lines: ['w', 'chk', 'o2'], vars: vars(), st: R.st(function () { return 'out'; }), ptrs: [], msg: 'Low (' + Low + ') is now greater than High (' + High + '), so no items are left to search. Output: Not found. This took ' + pl(R.c, 'comparison') + '.' });
      return R.frames;
    }
  },
  bubble: {
    name: 'Bubble sort', lv: 'oa',
    code: function () { return ['|// Data[1:N] holds the list.', 'fp|FOR Pass ← 1 TO N - 1', 'fi|    FOR Index ← 1 TO N - 1', 'if|        IF Data[Index] > Data[Index + 1]', '|          THEN', 's1|            Temp ← Data[Index]', 's2|            Data[Index] ← Data[Index + 1]', 's3|            Data[Index + 1] ← Temp', '|        ENDIF', 'ni|    NEXT Index', 'np|NEXT Pass']; },
    run: function (a, T, lite) {
      var R = Rec(a, lite), N = a.length, Pass = 1, Index = 1, Temp = '', x, y, sw;
      function vars() { return [['N', N], ['Pass', Pass], ['Index', Index], ['Temp', Temp]]; }
      R.push({ type: 'start', lines: ['fp'], vars: [['N', N], ['Pass', ''], ['Index', ''], ['Temp', '']], st: R.st(none), ptrs: [], msg: 'The sort makes N − 1 = ' + (N - 1) + ' passes. In each pass every pair of neighbours is compared.' });
      for (Pass = 1; Pass <= N - 1; Pass++) {
        for (Index = 1; Index <= N - 1; Index++) {
          x = a[Index - 1]; y = a[Index]; sw = x > y; R.c++;
          if (sw) { Temp = x; a[Index - 1] = y; a[Index] = x; R.s++; }
          R.push({ type: 'cmp', pass: Pass, passStart: Index === 1, result: sw ? 'swap' : 'noswap', cmp: [Index - 1, Index], lines: (Index === 1 ? (Pass === 1 ? ['fp', 'fi', 'if'] : ['fi', 'if']) : ['ni', 'if']).concat(sw ? ['s1', 's2', 's3'] : []), vars: vars(),
            st: R.st(function (i) { return i === Index - 1 || i === Index ? (sw ? 'swap' : 'cmp') : i > N - Pass ? 'sorted' : ''; }), ptrs: [['Index', Index - 1]],
            msg: 'Data[' + Index + '] (' + x + ') is ' + (sw ? 'greater than Data[' + (Index + 1) + '] (' + y + '), so they are swapped.' : 'not greater than Data[' + (Index + 1) + '] (' + y + '): no swap.') });
        }
        Index = N - 1;
        R.push({ type: 'pass', pass: Pass, lines: ['ni', 'np'], vars: vars(), st: R.st(function (i) { return i >= N - Pass || Pass === N - 1 ? 'sorted' : ''; }), ptrs: [], msg: 'End of pass ' + Pass + '. The last ' + pl(Pass, 'item') + (Pass === 1 ? ' is' : ' are') + ' now in the final place. This simple version still compares them again on later passes.' });
      }
      Pass = N - 1;
      R.push({ type: 'end', lines: ['np'], vars: vars(), st: R.st(function () { return 'sorted'; }), ptrs: [], msg: 'All ' + (N - 1) + ' passes are complete. The list is in ascending order after ' + pl(R.c, 'comparison') + ' and ' + pl(R.s, 'swap') + '.' });
      return R.frames;
    }
  },
  flag: {
    name: 'Bubble sort with a flag', lv: 'oa',
    code: function () { return ['|// Data[1:N] holds the list.', 'i1|Boundary ← N - 1', 'rp|REPEAT', 'sf|    Swapped ← FALSE', 'fi|    FOR Index ← 1 TO Boundary', 'if|        IF Data[Index] > Data[Index + 1]', '|          THEN', 's1|            Temp ← Data[Index]', 's2|            Data[Index] ← Data[Index + 1]', 's3|            Data[Index + 1] ← Temp', 's4|            Swapped ← TRUE', '|        ENDIF', 'ni|    NEXT Index', 'bd|    Boundary ← Boundary - 1', 'un|UNTIL Swapped = FALSE OR Boundary = 0']; },
    run: function (a, T, lite) {
      var R = Rec(a, lite), N = a.length, Boundary = N - 1, Swapped = false, Index = '', Temp = '', Pass = 0, x, y, sw, B, more;
      function vars() { return [['N', N], ['Boundary', Boundary], ['Swapped', tf(Swapped)], ['Index', Index], ['Temp', Temp]]; }
      R.push({ type: 'start', lines: ['i1'], vars: vars(), st: R.st(none), ptrs: [], msg: 'Boundary is N − 1 = ' + Boundary + ': the first pass compares positions 1 to ' + Boundary + ' with the item after each.' });
      do {
        Pass++; Swapped = false; B = Boundary;
        for (Index = 1; Index <= B; Index++) {
          x = a[Index - 1]; y = a[Index]; sw = x > y; R.c++;
          if (sw) { Temp = x; a[Index - 1] = y; a[Index] = x; R.s++; Swapped = true; }
          R.push({ type: 'cmp', pass: Pass, passStart: Index === 1, result: sw ? 'swap' : 'noswap', cmp: [Index - 1, Index], lines: (Index === 1 ? (Pass === 1 ? ['rp', 'sf', 'fi', 'if'] : ['rp', 'sf', 'fi', 'if']) : ['ni', 'if']).concat(sw ? ['s1', 's2', 's3', 's4'] : []), vars: vars(),
            st: R.st(function (i) { return i === Index - 1 || i === Index ? (sw ? 'swap' : 'cmp') : i > B ? 'sorted' : ''; }), ptrs: [['Index', Index - 1]],
            msg: 'Data[' + Index + '] (' + x + ') is ' + (sw ? 'greater than Data[' + (Index + 1) + '] (' + y + '), so they are swapped and Swapped is set to TRUE.' : 'not greater than Data[' + (Index + 1) + '] (' + y + '): no swap.') });
        }
        Index = B; Boundary--; more = Swapped && Boundary > 0;
        R.push({ type: 'pass', pass: Pass, lines: ['ni', 'bd', 'un'], vars: vars(), st: R.st(function (i) { return !more || i >= B ? 'sorted' : ''; }), ptrs: [],
          msg: 'End of pass ' + Pass + '. Boundary goes down to ' + Boundary + '. ' + (!Swapped ? 'No swap was made in this pass, so Swapped is still FALSE: the list is in order and the loop stops early.' : Boundary === 0 ? 'Boundary is 0, so there is nothing left to compare and the loop stops.' : 'A swap was made, so another pass is needed. It can stop one place earlier because the item at position ' + (B + 1) + ' is in its final place.') });
      } while (more);
      R.push({ type: 'end', lines: ['un'], vars: vars(), st: R.st(function () { return 'sorted'; }), ptrs: [], msg: 'The list is in ascending order after ' + Pass + (Pass === 1 ? ' pass, ' : ' passes, ') + pl(R.c, 'comparison') + ' and ' + pl(R.s, 'swap') + '.' });
      return R.frames;
    }
  },
  insertion: {
    name: 'Insertion sort', lv: 'a', moves: true,
    code: function () { return ['|// Data[1:N] holds the list.', 'for|FOR Pointer ← 2 TO N', 'tmp|    Temp ← Data[Pointer]', 'idx|    Index ← Pointer - 1', 'wh|    WHILE Index >= 1 AND Data[Index] > Temp', 'sh|        Data[Index + 1] ← Data[Index]', 'dec|        Index ← Index - 1', '|    ENDWHILE', 'ins|    Data[Index + 1] ← Temp', 'nx|NEXT Pointer']; },
    run: function (a, T, lite) {
      var R = Rec(a, lite), N = a.length, Pointer = '', Temp = '', Index = '', first, stopped, v, gap;
      function vars() { return [['N', N], ['Pointer', Pointer], ['Temp', Temp], ['Index', Index]]; }
      R.push({ type: 'start', lines: ['for'], vars: vars(), st: R.st(function (i) { return i === 0 ? 'sorted' : ''; }), ptrs: [], msg: 'The first item counts as a sorted list of one item. Each pass takes the next item and inserts it into the sorted part on the left.' });
      for (Pointer = 2; Pointer <= N; Pointer++) {
        Temp = a[Pointer - 1]; Index = Pointer - 1; first = true; stopped = false; gap = Pointer - 1;
        while (Index >= 1) {
          v = a[Index - 1]; R.c++;
          var ln = first ? (Pointer === 2 ? ['for', 'tmp', 'idx', 'wh'] : ['nx', 'tmp', 'idx', 'wh']) : ['dec', 'wh'];
          if (v > Temp) {
            a[Index] = v; R.s++; gap = Index - 1;
            R.push({ type: 'cmp', pass: Pointer - 1, passStart: first, result: 'shift', cmp: [Index - 1], lines: ln.concat(['sh']), vars: vars(), temp: [Temp, gap], ptrs: [['Index', Index - 1]],
              st: R.st(function (i) { return i === Index ? 'swap' : i === Index - 1 ? 'gap' : i < Pointer ? 'sorted' : ''; }), msg: 'Data[' + Index + '] (' + v + ') is greater than Temp (' + Temp + '), so it moves one place to the right, into Data[' + (Index + 1) + '].' });
            first = false; Index--;
          } else {
            R.push({ type: 'cmp', pass: Pointer - 1, passStart: first, result: 'stop', cmp: [Index - 1], lines: ln, vars: vars(), temp: [Temp, gap], ptrs: [['Index', Index - 1]],
              st: R.st(function (i) { return i === Index - 1 ? 'cmp' : i === gap ? 'gap' : i < Pointer ? 'sorted' : ''; }), msg: 'Data[' + Index + '] (' + v + ') is not greater than Temp (' + Temp + '), so the loop stops. Temp belongs just after it.' });
            first = false; stopped = true; break;
          }
        }
        a[Index] = Temp;
        R.push({ type: 'pass', pass: Pointer - 1, lines: stopped ? ['ins'] : ['dec', 'wh', 'ins'], vars: vars(), ptrs: [], st: R.st(function (i) { return i === Index ? 'swap' : i < Pointer ? 'sorted' : ''; }),
          msg: (stopped ? '' : 'Index is now 0, so the loop ends without another comparison. ') + 'Temp (' + Temp + ') is placed in Data[' + (Index + 1) + ']. The first ' + Pointer + ' items are now in order.' });
      }
      Pointer = N;
      R.push({ type: 'end', lines: ['nx'], vars: vars(), st: R.st(function () { return 'sorted'; }), ptrs: [], msg: 'Every item has been inserted. The list is in ascending order after ' + pl(R.c, 'comparison') + ' and ' + pl(R.s, 'move') + '.' });
      return R.frames;
    }
  }
};
var ORDER = ['linear', 'binary', 'bubble', 'flag', 'insertion'];
/* used by the summary table and by the tests: the last frame only */
function count(id, list, target) { var f = ALGS[id].run(list.slice(), target, true)[0]; return { comps: f.comps, swaps: f.swaps, a: f.a, found: f.found }; }
L.csSorts = { algs: ALGS, count: count };

function isSorted(a) { for (var i = 1; i < a.length; i++) if (a[i - 1] > a[i]) return false; return true; }
function asc(n) { var a = []; for (var i = 1; i <= n; i++) a.push(i); return a; }
function parseList(text) {
  var parts = String(text).split(/[\s,;]+/).filter(function (p) { return p !== ''; }), out = [];
  for (var i = 0; i < parts.length; i++) { if (!/^-?\d{1,3}$/.test(parts[i])) return { err: '“' + parts[i] + '” is not a whole number between −999 and 999.' }; out.push(parseInt(parts[i], 10)); }
  if (out.length < 5 || out.length > 12) return { err: 'Type between 5 and 12 numbers, separated by commas. You typed ' + out.length + '.' };
  return { list: out };
}

var CSS = '.ssArr{display:grid;gap:4px;grid-template-columns:repeat(var(--n),minmax(0,1fr));align-items:center}' +
  '.ssCell{height:44px;display:grid;place-items:center;border:1px solid var(--rim2,rgba(255,255,255,.2));border-radius:8px;background:#07090c;font:600 .95rem var(--mono);font-variant-numeric:tabular-nums;min-width:0;transition:background .15s,border-color .15s}' +
  '.ssArr.tight .ssCell{font-size:.74rem;height:38px;border-radius:6px}.ssArr.tight{gap:2px}' +
  '.ssCell.cmp{border-color:var(--gold);background:var(--goldsoft);color:var(--gold)}.ssCell.swap{border-color:#ff8fc7;background:rgba(255,143,199,.15);color:#ff8fc7}' +
  '.ssCell.sorted{border-color:rgba(94,227,154,.45);background:var(--oksoft);color:var(--ok)}.ssCell.out{opacity:.32}.ssCell.found{border-color:var(--ok);background:var(--ok);color:#04130b}' +
  '.ssCell.gap{border-style:dashed;color:var(--faint)}.ssCell.next{outline:2px dashed var(--teal);outline-offset:1px}.ssCell.tmp{border-color:var(--teal);color:var(--teal);height:30px}' +
  '.ssIdx{text-align:center;font:500 .68rem var(--mono);color:var(--dim)}.ssPtr{text-align:center;font:700 .62rem/1.15 var(--body);color:var(--teal);white-space:nowrap;display:grid;justify-items:center;min-width:0}' +
  '.ssKey{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:.74rem;color:var(--dim)}.ssKey i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px;border:1px solid}' +
  '.ssCode span{display:block;padding:0 8px;border-left:3px solid transparent;border-radius:3px;min-width:max-content}.ssCode .was{background:rgba(240,180,41,.09);border-left-color:var(--goldline)}.ssCode .on{background:rgba(240,180,41,.24);border-left-color:var(--gold);color:#fff}' +
  '.ssCode{font-size:12.5px;padding:8px 0;background:#07090c;border:1px solid var(--rim);border-radius:10px}' +
  '.ssAsk{display:grid;gap:8px;padding:10px;border:1px dashed var(--goldline);border-radius:10px}.ssAsk b{font-size:.9rem}' +
  '.ssGrow{display:flex;flex-wrap:wrap;gap:8px;align-items:end}.ssGrow>label{flex:1 1 130px}';

function build(host, ctx) {
  var lv = ctx.level === 'a' ? 'a' : 'o', DO = lv === 'o' ? ' DO' : '';
  var ids = ORDER.filter(function (id) { return ALGS[id].lv.indexOf(lv) >= 0; });
  var DEF = { list: [34, 12, 27, 5, 41, 19, 8, 23], alg: ids[0], target: 19, predict: 'off' };
  var S, frames = [], pos = 0, timer = 0, asked = 0, score = { ok: 0, n: 0 }, fb = null, refused = '', alg, key = 'ev_lab_cs:sorts:' + lv;
  function save() { try { localStorage.setItem(key, JSON.stringify(S)); } catch (e) {} }
  function restore() { S = JSON.parse(JSON.stringify(DEF)); try { var d = JSON.parse(localStorage.getItem(key) || 'null'); if (d && Array.isArray(d.list) && d.list.length >= 5 && d.list.length <= 12 && ids.indexOf(d.alg) >= 0) { S.list = d.list.map(Number); S.alg = d.alg; S.target = isFinite(d.target) ? Number(d.target) : S.target; S.predict = d.predict || 'off'; } } catch (e) {} }
  restore();
  if (!document.getElementById('ssCss')) { var stEl = document.createElement('style'); stEl.id = 'ssCss'; stEl.textContent = CSS; document.head.appendChild(stEl); }

  host.innerHTML = '<div class="lbBench ssLab"><div class="lbCol">' +
    '<div class="lbBox"><h3><span>Your list</span><span class="pill" id="ssN"></span></h3>' +
    '<label class="lbCtl"><span>The list (5 to 12 whole numbers, separated by commas)</span><input class="lbIn lbMono" id="ssList" inputmode="text" autocomplete="off" spellcheck="false"></label>' +
    '<div class="ssGrow"><label class="lbCtl"><span>Or make a list of</span><select id="ssSize">' + [5, 6, 7, 8, 9, 10, 11, 12].map(function (n) { return '<option value="' + n + '">' + n + ' items</option>'; }).join('') + '</select></label>' +
    '<div class="lbActions"><button class="btn sm" type="button" id="ssRandom">Random</button><button class="btn sm" type="button" id="ssSorted">Sorted</button><button class="btn sm" type="button" id="ssReversed">Reversed</button><button class="btn sm" type="button" id="ssNearly">Nearly sorted</button></div></div>' +
    '<div class="ssGrow"><label class="lbCtl"><span>Algorithm</span><select id="ssAlg">' + ids.map(function (id) { return '<option value="' + id + '">' + esc(ALGS[id].name) + '</option>'; }).join('') + '</select></label>' +
    '<label class="lbCtl" id="ssTargetW"><span>Target (the item to find)</span><input class="lbIn lbMono" id="ssTarget" inputmode="numeric" autocomplete="off"></label>' +
    '<label class="lbCtl"><span>Predict</span><select id="ssPredict"></select></label></div>' +
    '<div class="lbNote bad" id="ssErr" hidden></div></div>' +
    '<div class="lbBox"><h3><span id="ssTitle">The array</span><span class="small muted" id="ssPos"></span></h3>' +
    '<div class="lbReads"><div class="lbRead"><small>Comparisons</small><b id="ssComps">0</b></div><div class="lbRead" id="ssSwapsW"><small id="ssSwapsL">Swaps</small><b id="ssSwaps">0</b></div><div class="lbRead" id="ssScoreW" hidden><small>Predictions correct</small><b id="ssScore">0 of 0</b></div></div>' +
    '<div id="ssBoxes" role="img" aria-label="The array drawn as boxes"></div>' +
    '<div class="ssKey" id="ssKey"></div>' +
    '<div class="lbNote" id="ssMsg" aria-live="polite"></div>' +
    '<div class="lbNote" id="ssFb" hidden></div>' +
    '<div class="ssAsk" id="ssAsk" hidden></div>' +
    '<div class="lbActions"><button class="btn gold sm" type="button" id="ssStep">Step ▶</button><button class="btn sm" type="button" id="ssAuto">Auto-play</button><button class="btn sm" type="button" id="ssBack">◀ Back</button><button class="btn sm" type="button" id="ssRestart">Restart</button></div>' +
    '<label class="lbCtl"><span>Auto-play speed: <output id="ssSpeedO"></output></span><input type="range" id="ssSpeed" min="1" max="5" step="1" value="3"></label></div>' +
    '<div class="lbBox"><h3><span>Variables</span></h3><div class="lbScroll"><table class="lbTable lbMono" id="ssVars"></table></div></div>' +
    '</div><div class="lbCol">' +
    '<div class="lbBox"><h3><span>Pseudocode</span><span class="small muted">The line just carried out is brightest</span></h3><pre class="lbPre ssCode" id="ssCode"></pre></div>' +
        '<div class="lbBox"><h3><span>How many comparisons?</span></h3><div id="ssSum" style="display:grid;gap:10px"></div></div>' +
    '<div class="lbBox"><h3><span>Questions examiners ask</span></h3>' + QUESTIONS[lv].map(function (x) { return '<details class="lbQ"><summary>' + esc(x.q) + ' <span class="pill">' + x.marks + ' mark' + (x.marks === 1 ? '' : 's') + '</span></summary><p>' + esc(x.a) + '</p></details>'; }).join('') + '</div>' +
    '</div></div>';
  function q(id) { return host.querySelector('#' + id); }
  var SPEED = [0, 1400, 900, 550, 300, 140], SPEEDN = ['', 'very slow', 'slow', 'medium', 'fast', 'very fast'];

  function stopAuto() { if (timer) { clearTimeout(timer); timer = 0; } q('ssAuto').textContent = 'Auto-play'; }
  function load() {
    stopAuto(); alg = ALGS[S.alg]; refused = ''; fb = null; asked = 0; score = { ok: 0, n: 0 }; pos = 0;
    if (alg.search && !isFinite(S.target)) S.target = S.list[0];
    if (S.predict === 'pass' && alg.search) S.predict = 'step';
    q('ssList').value = S.list.join(', '); q('ssAlg').value = S.alg; q('ssTarget').value = S.target; q('ssSize').value = S.list.length; q('ssN').textContent = 'N = ' + S.list.length;
    q('ssTargetW').hidden = !alg.search; q('ssSwapsW').hidden = !!alg.search; q('ssSwapsL').textContent = alg.moves ? 'Moves' : 'Swaps';
    q('ssPredict').innerHTML = '<option value="off">Off: just show me</option><option value="step">Before each ' + (alg.search ? 'step' : 'comparison') + '</option>' + (alg.search ? '' : '<option value="pass">Before each pass</option>');
    q('ssPredict').value = S.predict; q('ssTitle').textContent = alg.name + ' on Data[1:' + S.list.length + ']';
    q('ssKey').innerHTML = (alg.search ? [['var(--gold)', 'compared with the target'], ['var(--ok)', 'found'], ['var(--faint)', alg.sorted ? 'discarded' : 'already checked']] : [['var(--gold)', 'compared'], ['#ff8fc7', alg.moves ? 'moved or inserted' : 'swapped'], ['var(--ok)', alg.moves ? 'sorted part' : 'in its final place']]).map(function (k) { return '<span><i style="border-color:' + k[0] + ';background:' + k[0] + '33"></i>' + k[1] + '</span>'; }).join('');
    if (alg.sorted && !isSorted(S.list)) { refused = 'A binary search only works when the list is in order. It decides which half to discard by comparing the target with the middle item, and that only makes sense if every item on the left is smaller and every item on the right is larger. This list is not in ascending order, so the search is refused.'; frames = [{ type: 'start', a: S.list.slice(), st: S.list.map(none), ptrs: [], vars: [['N', S.list.length], ['Target', S.target]], lines: [], comps: 0, swaps: 0, msg: '' }]; }
    else frames = alg.run(S.list.slice(), S.target);
    q('ssCode').innerHTML = alg.code(DO).map(function (l) { var k = l.indexOf('|'); return '<span data-t="' + l.slice(0, k) + '">' + (esc(l.slice(k + 1)) || ' ') + '</span>'; }).join('');
    save(); show(); summary();
  }
  function question() {
    if (S.predict === 'off' || refused || pos >= frames.length - 1) return null;
    var nx = frames[pos + 1]; if (nx.type !== 'cmp' || asked >= pos + 1) return null;
    if (S.predict === 'step') return { kind: 'step', f: nx };
    if (S.predict === 'pass' && nx.passStart) { for (var i = pos + 1; i < frames.length; i++) if (frames[i].type === 'pass' && frames[i].pass === nx.pass) return { kind: 'pass', f: nx, after: frames[i].a }; }
    return null;
  }
  function askHTML(Q) {
    var f = frames[pos], nx = Q.f, i = nx.cmp[0] + 1, a = f.a, h, opts;
    if (Q.kind === 'pass') return '<b>Predict: what will the list be at the end of pass ' + nx.pass + '?</b><span class="small muted">Type all ' + a.length + ' numbers in order, separated by commas.</span><div class="ssGrow"><label class="lbCtl"><span>The list after this pass</span><input class="lbIn lbMono" id="ssGuess" autocomplete="off" spellcheck="false"></label><button class="btn gold sm" type="button" data-go="1">Check</button></div>';
    if (S.alg === 'linear') { h = 'Next, Data[' + i + '] (' + a[i - 1] + ') is compared with the target ' + S.target + '. What happens?'; opts = [['found', 'It is found: Found ← TRUE'], ['next', 'No match: move to the next item']]; }
    else if (S.alg === 'binary') { h = 'Next, Mid becomes ' + i + ' and Data[' + i + '] (' + a[i - 1] + ') is compared with the target ' + S.target + '. What happens?'; opts = [['left', 'The left half is discarded (Low moves)'], ['right', 'The right half is discarded (High moves)'], ['found', 'The target is found']]; }
    else if (S.alg === 'insertion') { h = 'Next, Data[' + i + '] (' + a[i - 1] + ') is compared with Temp (' + nx.temp[0] + '). What happens?'; opts = [['shift', 'Data[' + i + '] moves one place right'], ['stop', 'The loop stops: Temp goes in after it']]; }
    else { h = 'Next, Data[' + i + '] (' + a[i - 1] + ') is compared with Data[' + (i + 1) + '] (' + a[i] + '). What happens?'; opts = [['swap', 'Swap'], ['noswap', 'No swap']]; }
    return '<b>Predict: ' + h + '</b><div class="lbActions">' + opts.map(function (o) { return '<button class="btn sm" type="button" data-ans="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>';
  }
  function show() {
    var f = frames[pos], n = f.a.length, Q = question(), nextCmp = Q && Q.kind === 'step' ? Q.f.cmp : [], h = '', i, r, last = pos >= frames.length - 1;
    var cols = 'style="--n:' + n + '"', tight = n > 8 ? ' tight' : '';
    if (f.temp) { h += '<div class="ssArr' + tight + '" ' + cols + '>'; for (i = 0; i < n; i++) h += i === f.temp[1] ? '<div class="ssCell tmp" title="Temp">' + f.temp[0] + '</div>' : '<div></div>'; h += '</div><div class="ssArr" ' + cols + '>'; for (i = 0; i < n; i++) h += '<div class="ssPtr">' + (i === f.temp[1] ? 'Temp' : '') + '</div>'; h += '</div>'; }
    h += '<div class="ssArr' + tight + '" ' + cols + ' id="ssRow">'; for (i = 0; i < n; i++) h += '<div class="ssCell ' + f.st[i] + (nextCmp.indexOf(i) >= 0 ? ' next' : '') + '">' + f.a[i] + '</div>'; h += '</div>';
    h += '<div class="ssArr' + tight + '" ' + cols + '>'; for (i = 0; i < n; i++) h += '<div class="ssIdx">' + (i + 1) + '</div>'; h += '</div>';
    for (r = 0; r < f.ptrs.length; r++) { h += '<div class="ssArr' + tight + '" ' + cols + '>'; for (i = 0; i < n; i++) h += '<div class="ssPtr">' + (f.ptrs[r][1] === i ? '<span>▲</span><span>' + f.ptrs[r][0] + '</span>' : '') + '</div>'; h += '</div>'; }
    q('ssBoxes').innerHTML = '<div style="display:grid;gap:3px">' + h + '</div>';
    q('ssBoxes').setAttribute('aria-label', 'The array: ' + f.a.join(', '));
    q('ssComps').textContent = f.comps; q('ssSwaps').textContent = f.swaps;
    q('ssPos').textContent = refused ? '' : last ? 'Finished' : 'Step ' + pos + ' of ' + (frames.length - 1);
    var m = q('ssMsg'); m.className = 'lbNote' + (refused ? ' bad' : last ? ' ok' : ''); m.innerHTML = refused ? esc(refused) + ' <button class="btn sm" type="button" id="ssFix" style="margin-top:8px">Sort the list for me</button>' : esc(f.msg);
    var cur = f.lines[f.lines.length - 1];
    Array.prototype.forEach.call(q('ssCode').children, function (s) { var t = s.getAttribute('data-t'); s.className = t && t === cur ? 'on' : t && f.lines.indexOf(t) >= 0 ? 'was' : ''; });
    q('ssVars').innerHTML = '<tr>' + f.vars.map(function (v) { return '<th>' + v[0] + '</th>'; }).join('') + '</tr><tr>' + f.vars.map(function (v) { return '<td>' + (v[1] === '' ? '<span class="muted">not set</span>' : v[1]) + '</td>'; }).join('') + '</tr>';
    var fbE = q('ssFb'); fbE.hidden = !fb; if (fb) { fbE.className = 'lbNote ' + (fb.ok ? 'ok' : 'bad'); fbE.textContent = fb.text; }
    var ask = q('ssAsk'); ask.hidden = !Q; ask.innerHTML = Q ? askHTML(Q) : '';
    q('ssScoreW').hidden = S.predict === 'off'; q('ssScore').textContent = score.ok + ' of ' + score.n;
    q('ssStep').disabled = last || !!Q || !!refused; q('ssAuto').disabled = last || !!refused || S.predict !== 'off'; q('ssBack').disabled = pos === 0; q('ssRestart').disabled = pos === 0;
    q('ssSpeedO').textContent = SPEEDN[q('ssSpeed').value];
  }
  function step() { if (pos < frames.length - 1) { pos++; if (pos > asked && S.predict === 'off') asked = pos; } if (pos >= frames.length - 1) stopAuto(); show(); }
  function tick() { timer = 0; if (pos >= frames.length - 1) { stopAuto(); return; } step(); if (pos < frames.length - 1) timer = setTimeout(tick, SPEED[q('ssSpeed').value]); }
  function answer(val) {
    var Q = question(); if (!Q) return;
    if (Q.kind === 'pass') {
      var g = String(val).split(/[\s,;]+/).filter(function (p) { return p !== ''; }).map(Number), ok = g.length === Q.after.length && g.every(function (v, i) { return v === Q.after[i]; });
      if (g.length !== Q.after.length || g.some(isNaN)) { fb = { ok: false, text: 'Type all ' + Q.after.length + ' numbers, separated by commas, then press Check.' }; show(); return; }
      score.n++; if (ok) score.ok++; asked = pos + 1;
      for (var i = pos + 1; i < frames.length; i++) if (frames[i].type === 'pass' && frames[i].pass === Q.f.pass) { asked = i; break; }
      fb = { ok: ok, text: ok ? 'Correct. After pass ' + Q.f.pass + ' the list is ' + Q.after.join(', ') + '. Step through the pass to see why.' : 'Not quite. After pass ' + Q.f.pass + ' the list will be ' + Q.after.join(', ') + '. Step through the pass and watch each comparison.' };
      show(); return;
    }
    var right = Q.f.result === val, words = { swap: 'a swap', noswap: 'no swap', found: 'the target is found', next: 'no match, so the search moves on', left: 'the left half is discarded', right: 'the right half is discarded', shift: 'the item moves one place right', stop: 'the loop stops' };
    score.n++; if (right) score.ok++; asked = pos + 1; pos++;
    fb = { ok: right, text: (right ? 'Correct: ' : 'Not quite: ') + words[Q.f.result] + '.' };
    show();
  }
  function setList(list) { S.list = list; if (ALGS[S.alg].search && list.indexOf(S.target) < 0 && Math.random() < 0.8) S.target = list[Math.floor(Math.random() * list.length)]; q('ssErr').hidden = true; load(); }
  function gen(kind) {
    var n = parseInt(q('ssSize').value, 10), pool = [], a = [], i, j, t;
    for (i = 1; i <= 60; i++) pool.push(i);
    for (i = 0; i < n; i++) a.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    if (kind !== 'random') a.sort(function (x, y) { return x - y; });
    if (kind === 'reversed') a.reverse();
    if (kind === 'nearly') { i = Math.floor(Math.random() * (n - 1)); t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; if (n > 7) { j = (i + 3) % (n - 1); t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; } }
    setList(a);
  }
  function fromBox() { var p = parseList(q('ssList').value), e = q('ssErr'); if (p.err) { e.hidden = false; e.textContent = p.err; return; } setList(p.list); }

  /* the summary: measured by running the same algorithms, not typed in */
  function summary() {
    var n = S.list.length, up = S.list.slice().sort(function (x, y) { return x - y; }), down = up.slice().reverse(), sorts = ids.filter(function (id) { return !ALGS[id].search; }), searches = ids.filter(function (id) { return ALGS[id].search; }), h;
    function cell(id, list) { var c = count(id, list); return '<td>' + c.comps + ' <span class="muted">(' + c.swaps + ')</span></td>'; }
    h = '<p class="small muted" style="margin:0">Sorting your ' + n + ' items: comparisons, with ' + (lv === 'a' ? 'swaps or moves' : 'swaps') + ' in brackets.</p><div class="lbScroll"><table class="lbTable" id="ssSumSort"><tr><th>Algorithm</th><th>Your list</th><th>Already sorted</th><th>Reversed</th></tr>' +
      sorts.map(function (id) { return '<tr><td>' + esc(ALGS[id].name) + '</td>' + cell(id, S.list) + cell(id, up) + cell(id, down) + '</tr>'; }).join('') + '</table></div>';
    var sizes = [5, 10, 100, 1000];
    function srow(label, id, tgt, formula) { return '<tr><td class="t">' + label + '</td><td>' + formula + '</td>' + sizes.map(function (m) { var l = asc(m); return '<td>' + count(id, l, tgt(l)).comps + '</td>'; }).join('') + '</tr>'; }
    h += '<p class="small muted" style="margin:0">Searching a sorted list of n items: comparisons in the best and worst cases.</p><div class="lbScroll"><table class="lbTable" id="ssSumSearch"><tr><th>Case</th><th>Rule</th>' + sizes.map(function (m) { return '<th>n = ' + m + '</th>'; }).join('') + '</tr>' +
      srow('Linear search, best: the target is the first item', 'linear', function (l) { return l[0]; }, '1') + srow('Linear search, worst: the target is last or missing', 'linear', function () { return -1; }, 'n') +
      (searches.indexOf('binary') >= 0 ? srow('Binary search, best: the target is the middle item', 'binary', function (l) { return l[Math.floor((1 + l.length) / 2) - 1]; }, '1') + srow('Binary search, worst: the target is missing', 'binary', function (l) { return l.length + 1; }, '⌊log₂ n⌋ + 1') : '') + '</table></div>';
    var big = [5, 10, 50, 100];
    function brow(label, id, order, formula) { return '<tr><td class="t">' + label + '</td><td>' + formula + '</td>' + big.map(function (m) { var l = asc(m); if (order) l.reverse(); return '<td>' + count(id, l).comps + '</td>'; }).join('') + '</tr>'; }
    h += '<p class="small muted" style="margin:0">Sorting a list of n items: comparisons in the best case (already sorted) and the worst case (reversed).</p><div class="lbScroll"><table class="lbTable" id="ssSumBig"><tr><th>Case</th><th>Rule</th>' + big.map(function (m) { return '<th>n = ' + m + '</th>'; }).join('') + '</tr>' +
      brow('Bubble sort: every order', 'bubble', 1, '(n − 1)²') + brow('Bubble sort with a flag, best', 'flag', 0, 'n − 1') + brow('Bubble sort with a flag, worst', 'flag', 1, 'n(n − 1) ÷ 2') +
      (sorts.indexOf('insertion') >= 0 ? brow('Insertion sort, best', 'insertion', 0, 'n − 1') + brow('Insertion sort, worst', 'insertion', 1, 'n(n − 1) ÷ 2') : '') + '</table></div>' +
      '<p class="small muted" style="margin:0">Every number in these tables comes from running the algorithm, so you can check any of them by stepping through a list yourself.</p>';
    q('ssSum').innerHTML = h;
  }

  q('ssStep').addEventListener('click', function () { stopAuto(); fb = null; step(); });
  q('ssAuto').addEventListener('click', function () { if (timer) { stopAuto(); return; } fb = null; this.textContent = 'Pause'; tick(); });
  q('ssBack').addEventListener('click', function () { stopAuto(); fb = null; if (pos > 0) pos--; show(); });
  q('ssRestart').addEventListener('click', function () { load(); });
  q('ssSpeed').addEventListener('input', function () { q('ssSpeedO').textContent = SPEEDN[this.value]; });
  q('ssAlg').addEventListener('change', function () { S.alg = this.value; load(); });
  q('ssPredict').addEventListener('change', function () { S.predict = this.value; stopAuto(); fb = null; asked = pos; save(); show(); });
  q('ssList').addEventListener('change', fromBox);
  q('ssList').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); fromBox(); } });
  q('ssTarget').addEventListener('change', function () { var v = this.value.trim(), e = q('ssErr'); if (!/^-?\d{1,3}$/.test(v)) { e.hidden = false; e.textContent = 'The target must be a whole number between −999 and 999.'; return; } e.hidden = true; S.target = parseInt(v, 10); load(); });
  q('ssRandom').addEventListener('click', function () { gen('random'); });
  q('ssSorted').addEventListener('click', function () { gen('sorted'); });
  q('ssReversed').addEventListener('click', function () { gen('reversed'); });
  q('ssNearly').addEventListener('click', function () { gen('nearly'); });
  q('ssAsk').addEventListener('click', function (e) { var b = e.target.closest('[data-ans]'); if (b) { answer(b.getAttribute('data-ans')); return; } if (e.target.closest('[data-go]')) answer(q('ssGuess').value); });
  q('ssAsk').addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.id === 'ssGuess') { e.preventDefault(); answer(e.target.value); } });
  q('ssMsg').addEventListener('click', function (e) { if (e.target.id === 'ssFix') setList(S.list.slice().sort(function (x, y) { return x - y; })); });
  load();
  return { stop: stopAuto, reset: function () { S = JSON.parse(JSON.stringify(DEF)); q('ssErr').hidden = true; load(); } };
}

var QUESTIONS = {
  o: [
    { q: 'A list holds 10 items. What is the largest number of comparisons a linear search can make, and when does this happen?', marks: 2, a: '10 comparisons. This happens when the target is the last item or is not in the list at all, because every item has to be compared with the target once.' },
    { q: 'Describe how a bubble sort puts a list into ascending order.', marks: 4, a: 'Compare the first item with the second and swap them if the first is greater. Do the same for each pair of neighbours to the end of the list: this is one pass, and it moves the largest item to the end. Repeat the passes until a pass makes no swaps (or until N − 1 passes have been made). The list is then in order.' },
    { q: 'Why does a bubble sort often use a flag such as Swapped?', marks: 3, a: 'The flag is set to FALSE at the start of each pass and set to TRUE whenever a swap is made. If it is still FALSE at the end of a pass, no pair was out of order, so the list is sorted and the loop can stop. Without the flag the algorithm carries on making passes that change nothing.' },
    { q: 'Why is the variable Temp needed to swap two items?', marks: 2, a: 'Data[Index] ← Data[Index + 1] overwrites the first value, so it would be lost. Temp keeps a copy of the first value so that it can be stored in Data[Index + 1] afterwards.' },
    { q: 'A simple bubble sort (no flag) is used on a list of 6 items. How many comparisons does it make?', marks: 2, a: '5 passes of 5 comparisons = 25. If each pass stops one place earlier than the one before, it is 5 + 4 + 3 + 2 + 1 = 15, which is n(n − 1) ÷ 2.' }
  ],
  a: [
    { q: 'State the condition needed before a binary search can be used, and explain why it is faster than a linear search on a large list.', marks: 3, a: 'The list must be in order (sorted on the item being searched for). Each comparison with the middle item discards half of the items still to be searched, so 1000 items need at most 10 comparisons. A linear search discards only one item per comparison, so it may need 1000.' },
    { q: 'Explain how the flag Swapped lets a bubble sort stop early.', marks: 3, a: 'Swapped is set to FALSE at the start of each pass and to TRUE when a swap is made. If a whole pass is completed and Swapped is still FALSE, no neighbouring pair was out of order, so the list is sorted. The UNTIL condition is then met and no more passes are made. For a list that is already sorted this is one pass of n − 1 comparisons.' },
    { q: 'State the number of comparisons in the worst case for a list of 10 items for: linear search, binary search, and a bubble sort in which each pass stops one place earlier.', marks: 3, a: 'Linear search: 10 (target last or missing). Binary search: ⌊log₂ 10⌋ + 1 = 4. Bubble sort: 9 + 8 + … + 1 = 10 × 9 ÷ 2 = 45 (the list is in reverse order).' },
    { q: 'A list is almost in order, but its smallest item is at the far end. Compare how an insertion sort and a bubble sort with a flag deal with it.', marks: 3, a: 'The insertion sort makes one comparison for each item that is already in place, then moves the last item to the front in a single pass. The bubble sort moves a small item only one place to the left on each pass, so it needs about n − 1 passes before a pass with no swaps. The insertion sort therefore makes far fewer comparisons on this list.' },
    { q: 'Why does the insertion sort copy the item into Temp before the WHILE loop?', marks: 2, a: 'Larger items are moved one place to the right, and the first move overwrites Data[Pointer]. Temp keeps the value being inserted so that it can be stored in the gap once the loop stops.' }
  ]
};
})();
