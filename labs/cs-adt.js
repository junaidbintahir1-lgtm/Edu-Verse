/* EduVerse lab: Stacks, queues and linked lists (Computer Science 9618, A Level).
   Stack, linear queue, circular queue, linked list and binary tree, each stored in an array with pointers, as 9618 teaches them.
   Conventions used everywhere in this lab: arrays start at index 0 and the null pointer is -1.
   Every operation is run in full on a copy of the structure and stored as frames (one per pseudocode line), so it can be
   stepped through. The exam drills use the same operations, so their answers cannot drift from the lab. */
(function () {
"use strict";
var EV = window.EV, esc = EV.esc, L = window.EVLab, COL = L.COL, A = L.art, live = null;

L.add({
  id: 'cs-adt',
  title: 'Stacks, queues and linked lists',
  papers: 'Paper 2 (AS) and Papers 3 and 4 (A Level): abstract data types',
  aim: 'To see how a stack, a queue, a linked list and a binary tree are stored in arrays, and how the pointers change with each operation.',
  theory: 'An abstract data type is a collection of data with a set of operations. A <b>stack</b> is last in, first out; a <b>queue</b> is first in, first out. A <b>linked list</b> and a <b>binary tree</b> are made of nodes that hold data and pointers to other nodes; unused nodes are kept on a <b>free list</b>. In this lab arrays start at index 0 and the null pointer is −1.',
  method: ['Choose a structure with the buttons at the top.', 'Type a value and press an operation such as Push or Insert. Watch the array, the pointers and the highlighted line of pseudocode.', 'Tick “Step through line by line” to carry out an operation one line at a time.', 'Fill a stack or a queue until it reports overflow, then empty it until it reports underflow.', 'Try the exam drill: work out the final array and pointers on paper, type them in and mark them.'],
  mount: function (host, ctx) { live = build(host, ctx); return function () { if (live) live.stop(); live = null; }; },
  reset: function () { if (live) live.reset(); }
});

/* ---------- values ---------- */
function isNum(v) { return /^-?\d+(\.\d+)?$/.test(String(v)); }
function lt(a, b) { return isNum(a) && isNum(b) ? Number(a) < Number(b) : String(a) < String(b); }
function eq(a, b) { return isNum(a) && isNum(b) ? Number(a) === Number(b) : String(a) === String(b); }
function clone(o) { return JSON.parse(JSON.stringify(o)); }
function P(x) { return x === -1 ? '−1' : String(x); }

function fresh(kind, size) {
  var s = { kind: kind, size: size, d: [] }, i;
  for (i = 0; i < size; i++) s.d.push(null);
  if (kind === 'stack') s.top = -1;
  else if (kind === 'queue' || kind === 'cqueue') { s.front = 0; s.rear = -1; s.count = 0; }
  else if (kind === 'list') { s.p = []; s.start = -1; s.free = 0; for (i = 0; i < size; i++) s.p.push(i === size - 1 ? -1 : i + 1); }
  else { s.l = []; s.r = []; s.root = -1; s.free = 0; for (i = 0; i < size; i++) { s.l.push(i === size - 1 ? -1 : i + 1); s.r.push(null); } }
  return s;
}
/* which elements are part of the structure now (the others hold nothing, or old data that was never erased) */
function liveSet(s) {
  var v = [], i, p, n = 0;
  for (i = 0; i < s.size; i++) v.push(false);
  if (s.kind === 'stack') for (i = 0; i <= s.top; i++) v[i] = true;
  else if (s.kind === 'queue') for (i = s.front; i <= s.rear; i++) v[i] = true;
  else if (s.kind === 'cqueue') for (i = 0; i < s.count; i++) v[(s.front + i) % s.size] = true;
  else if (s.kind === 'list') for (p = s.start; p !== -1 && n++ < s.size; p = s.p[p]) v[p] = true;
  else { for (i = 0; i < s.size; i++) v[i] = true; for (p = s.free; p !== -1 && n++ < s.size; p = s.l[p]) v[p] = false; }
  return v;
}

/* ---------- the operations ---------- */
function ext(loc, kind, more) {
  var o = { vars: Object.keys(loc).map(function (k) { return [k, loc[k], /Pointer$/.test(k)]; }), hl: {}, kind: kind || '' }, k;
  if (loc.PreviousNodePointer >= 0) o.hl[loc.PreviousNodePointer] = 'prev';
  if (loc.NewNodePointer >= 0) o.hl[loc.NewNodePointer] = 'new';
  if (loc.ThisNodePointer >= 0) o.hl[loc.ThisNodePointer] = 'this';
  if (loc.Pointer >= 0) o.hl[loc.Pointer] = 'this';
  if (more) for (k in more) o[k] = more[k];
  return o;
}
function one(i, c) { var h = {}; if (i >= 0) h[i] = c || 'this'; return h; }

var OPS = {
  stack: {
    push: { label: 'Push', arg: true, gold: true,
      code: ['|PROCEDURE Push(Item : STRING)', 'c|    IF TopOfStack = MaxIndex', '|      THEN', 'o|        OUTPUT "Stack overflow: the stack is full"', '|      ELSE', 'i|        TopOfStack ← TopOfStack + 1', 's|        Stack[TopOfStack] ← Item', '|    ENDIF', '|ENDPROCEDURE'],
      run: function (s, v, F) {
        var V = [['Item', v], ['MaxIndex', s.size - 1]];
        F('c', 'Is the stack full? TopOfStack is ' + P(s.top) + ' and MaxIndex is ' + (s.size - 1) + '.', { vars: V, hl: one(s.top) });
        if (s.top === s.size - 1) { F('o', 'Stack overflow: every element is in use, so ' + v + ' cannot be pushed.', { vars: V, kind: 'bad' }); return 'Push(' + v + '): stack overflow'; }
        s.top++; F('i', 'TopOfStack goes up by 1 to ' + s.top + '.', { vars: V, hl: one(s.top) });
        s.d[s.top] = v; F('s', v + ' is stored in Stack[' + s.top + '], the new top of the stack.', { vars: V, hl: one(s.top), kind: 'ok' });
        return 'Push(' + v + ')';
      } },
    pop: { label: 'Pop',
      code: ['|FUNCTION Pop() RETURNS STRING', '|    DECLARE Item : STRING', 'z|    Item ← ""', 'c|    IF TopOfStack < BasePointer', '|      THEN', 'o|        OUTPUT "Stack underflow: the stack is empty"', '|      ELSE', 'g|        Item ← Stack[TopOfStack]', 'd|        TopOfStack ← TopOfStack - 1', '|    ENDIF', 'r|    RETURN Item', '|ENDFUNCTION'],
      run: function (s, v, F) {
        var item = '', V = function () { return [['Item', item === '' ? '""' : item], ['BasePointer', 0]]; };
        F('z', 'Item starts as an empty string.', { vars: V() });
        F('c', 'Is the stack empty? TopOfStack is ' + P(s.top) + ' and BasePointer is 0.', { vars: V(), hl: one(s.top) });
        if (s.top < 0) { F('o', 'Stack underflow: there is nothing to pop.', { vars: V(), kind: 'bad' }); F('r', 'The function returns an empty string.', { vars: V(), kind: 'bad' }); return 'Pop(): stack underflow'; }
        item = s.d[s.top]; F('g', 'The item on top, ' + item + ', is copied from Stack[' + s.top + '].', { vars: V(), hl: one(s.top) });
        s.top--; F('d', 'TopOfStack goes down by 1 to ' + P(s.top) + '. The old value is still in the array, but it is no longer part of the stack.', { vars: V(), hl: one(s.top) });
        F('r', 'The function returns ' + item + '.', { vars: V(), hl: one(s.top), kind: 'ok' });
        return 'Pop() returned ' + item;
      } }
  },
  queue: {
    enqueue: { label: 'Enqueue', arg: true, gold: true,
      code: ['|PROCEDURE Enqueue(Item : STRING)', 'c|    IF RearPointer = MaxIndex', '|      THEN', 'o|        OUTPUT "Queue full: no space left at the rear"', '|      ELSE', 'i|        RearPointer ← RearPointer + 1', 's|        Queue[RearPointer] ← Item', 'n|        NumberInQueue ← NumberInQueue + 1', '|    ENDIF', '|ENDPROCEDURE'],
      run: function (s, v, F) {
        var V = [['Item', v], ['MaxIndex', s.size - 1]];
        F('c', 'Is there space at the rear? RearPointer is ' + P(s.rear) + ' and MaxIndex is ' + (s.size - 1) + '.', { vars: V, hl: one(s.rear) });
        if (s.rear === s.size - 1) { F('o', 'The queue is full: RearPointer has reached the end of the array, so ' + v + ' cannot join.' + (s.front > 0 ? ' The ' + s.front + ' free element' + (s.front === 1 ? '' : 's') + ' at the front cannot be used again in a linear queue.' : ''), { vars: V, kind: 'bad' }); return 'Enqueue(' + v + '): queue full'; }
        s.rear++; F('i', 'RearPointer goes up by 1 to ' + s.rear + '.', { vars: V, hl: one(s.rear) });
        s.d[s.rear] = v; F('s', v + ' is stored in Queue[' + s.rear + '], the new rear of the queue.', { vars: V, hl: one(s.rear) });
        s.count++; F('n', 'NumberInQueue is now ' + s.count + '.', { vars: V, hl: one(s.rear), kind: 'ok' });
        return 'Enqueue(' + v + ')';
      } },
    dequeue: { label: 'Dequeue',
      code: ['|FUNCTION Dequeue() RETURNS STRING', '|    DECLARE Item : STRING', 'z|    Item ← ""', 'c|    IF NumberInQueue = 0', '|      THEN', 'o|        OUTPUT "Queue empty"', '|      ELSE', 'g|        Item ← Queue[FrontPointer]', 'i|        FrontPointer ← FrontPointer + 1', 'n|        NumberInQueue ← NumberInQueue - 1', '|    ENDIF', 'r|    RETURN Item', '|ENDFUNCTION'],
      run: function (s, v, F) {
        var item = '', V = function () { return [['Item', item === '' ? '""' : item]]; };
        F('z', 'Item starts as an empty string.', { vars: V() });
        F('c', 'Is the queue empty? NumberInQueue is ' + s.count + '.', { vars: V(), hl: one(s.count ? s.front : -1) });
        if (s.count === 0) { F('o', 'The queue is empty: there is nothing to remove.', { vars: V(), kind: 'bad' }); F('r', 'The function returns an empty string.', { vars: V(), kind: 'bad' }); return 'Dequeue(): queue empty'; }
        item = s.d[s.front]; F('g', 'The item at the front, ' + item + ', is copied from Queue[' + s.front + '].', { vars: V(), hl: one(s.front) });
        s.front++; F('i', 'FrontPointer goes up by 1 to ' + s.front + '. Queue[' + (s.front - 1) + '] is no longer part of the queue.', { vars: V(), hl: one(s.front < s.size ? s.front : -1) });
        s.count--; F('n', 'NumberInQueue is now ' + s.count + '.', { vars: V() });
        F('r', 'The function returns ' + item + '.', { vars: V(), kind: 'ok' });
        return 'Dequeue() returned ' + item;
      } }
  },
  cqueue: {
    enqueue: { label: 'Enqueue', arg: true, gold: true,
      code: ['|PROCEDURE Enqueue(Item : STRING)', 'c|    IF NumberInQueue = MaxSize', '|      THEN', 'o|        OUTPUT "Queue full"', '|      ELSE', 'w|        IF RearPointer = MaxIndex', '|          THEN', 'w0|            RearPointer ← 0', '|          ELSE', 'i|            RearPointer ← RearPointer + 1', '|        ENDIF', 's|        Queue[RearPointer] ← Item', 'n|        NumberInQueue ← NumberInQueue + 1', '|    ENDIF', '|ENDPROCEDURE'],
      run: function (s, v, F) {
        var V = [['Item', v], ['MaxSize', s.size], ['MaxIndex', s.size - 1]];
        F('c', 'Is the queue full? NumberInQueue is ' + s.count + ' and MaxSize is ' + s.size + '.', { vars: V });
        if (s.count === s.size) { F('o', 'The queue is full: all ' + s.size + ' elements are in use, so ' + v + ' cannot join.', { vars: V, kind: 'bad' }); return 'Enqueue(' + v + '): queue full'; }
        F('w', 'Is RearPointer at the end of the array? RearPointer is ' + P(s.rear) + ' and MaxIndex is ' + (s.size - 1) + '.', { vars: V, hl: one(s.rear) });
        if (s.rear === s.size - 1) { s.rear = 0; F('w0', 'RearPointer wraps round to 0, the start of the array.', { vars: V, hl: one(0) }); }
        else { s.rear++; F('i', 'RearPointer goes up by 1 to ' + s.rear + '.', { vars: V, hl: one(s.rear) }); }
        s.d[s.rear] = v; F('s', v + ' is stored in Queue[' + s.rear + '], the new rear of the queue.', { vars: V, hl: one(s.rear) });
        s.count++; F('n', 'NumberInQueue is now ' + s.count + '.', { vars: V, hl: one(s.rear), kind: 'ok' });
        return 'Enqueue(' + v + ')';
      } },
    dequeue: { label: 'Dequeue',
      code: ['|FUNCTION Dequeue() RETURNS STRING', '|    DECLARE Item : STRING', 'z|    Item ← ""', 'c|    IF NumberInQueue = 0', '|      THEN', 'o|        OUTPUT "Queue empty"', '|      ELSE', 'g|        Item ← Queue[FrontPointer]', 'w|        IF FrontPointer = MaxIndex', '|          THEN', 'w0|            FrontPointer ← 0', '|          ELSE', 'i|            FrontPointer ← FrontPointer + 1', '|        ENDIF', 'n|        NumberInQueue ← NumberInQueue - 1', '|    ENDIF', 'r|    RETURN Item', '|ENDFUNCTION'],
      run: function (s, v, F) {
        var item = '', V = function () { return [['Item', item === '' ? '""' : item], ['MaxIndex', s.size - 1]]; };
        F('z', 'Item starts as an empty string.', { vars: V() });
        F('c', 'Is the queue empty? NumberInQueue is ' + s.count + '.', { vars: V(), hl: one(s.count ? s.front : -1) });
        if (s.count === 0) { F('o', 'The queue is empty: there is nothing to remove.', { vars: V(), kind: 'bad' }); F('r', 'The function returns an empty string.', { vars: V(), kind: 'bad' }); return 'Dequeue(): queue empty'; }
        item = s.d[s.front]; F('g', 'The item at the front, ' + item + ', is copied from Queue[' + s.front + '].', { vars: V(), hl: one(s.front) });
        F('w', 'Is FrontPointer at the end of the array? FrontPointer is ' + s.front + ' and MaxIndex is ' + (s.size - 1) + '.', { vars: V(), hl: one(s.front) });
        if (s.front === s.size - 1) { s.front = 0; F('w0', 'FrontPointer wraps round to 0, the start of the array.', { vars: V(), hl: one(0) }); }
        else { s.front++; F('i', 'FrontPointer goes up by 1 to ' + s.front + '.', { vars: V(), hl: one(s.front) }); }
        s.count--; F('n', 'NumberInQueue is now ' + s.count + '.', { vars: V() });
        F('r', 'The function returns ' + item + '.', { vars: V(), kind: 'ok' });
        return 'Dequeue() returned ' + item;
      } }
  },
  list: {
    insert: { label: 'Insert in order', arg: true, gold: true,
      code: ['|PROCEDURE InsertNode(NewItem : STRING)', 'c|    IF FreeListPointer = NullPointer', '|      THEN', 'o|        OUTPUT "No free nodes: the list is full"', '|      ELSE', '|        // take the first node from the free list', 'a1|        NewNodePointer ← FreeListPointer', 'a2|        List[NewNodePointer].Data ← NewItem', 'a3|        FreeListPointer ← List[FreeListPointer].Pointer', '|        // find where the new node belongs', 'b1|        ThisNodePointer ← StartPointer', 'b2|        PreviousNodePointer ← NullPointer', 'w|        WHILE ThisNodePointer <> NullPointer AND List[ThisNodePointer].Data < NewItem', 'w1|            PreviousNodePointer ← ThisNodePointer', 'w2|            ThisNodePointer ← List[ThisNodePointer].Pointer', '|        ENDWHILE', 'd|        IF PreviousNodePointer = NullPointer', '|          THEN', 'e1|            List[NewNodePointer].Pointer ← StartPointer', 'e2|            StartPointer ← NewNodePointer', '|          ELSE', 'f1|            List[NewNodePointer].Pointer ← List[PreviousNodePointer].Pointer', 'f2|            List[PreviousNodePointer].Pointer ← NewNodePointer', '|        ENDIF', '|    ENDIF', '|ENDPROCEDURE'],
      run: function (s, v, F) {
        var loc = { NewItem: v }, N, T, Pv;
        function X(k) { return ext(loc, k); }
        F('c', 'Is there a free node? FreeListPointer is ' + P(s.free) + '.', X());
        if (s.free === -1) { F('o', 'The free list is empty, so there is no node to hold ' + v + '.', X('bad')); return 'InsertNode(' + v + '): no free nodes'; }
        N = loc.NewNodePointer = s.free; F('a1', 'The new node is the first node on the free list: node ' + N + '.', X());
        s.d[N] = v; F('a2', v + ' is stored in the Data field of node ' + N + '.', X());
        s.free = s.p[N]; F('a3', 'FreeListPointer moves on to the next free node: ' + P(s.free) + '.', X());
        T = loc.ThisNodePointer = s.start; F('b1', 'Begin at the start of the list: ThisNodePointer is ' + P(T) + '.', X());
        Pv = loc.PreviousNodePointer = -1; F('b2', 'There is no previous node yet, so PreviousNodePointer is −1.', X());
        for (;;) {
          if (T === -1) { F('w', 'ThisNodePointer is −1: the end of the list has been reached, so the loop stops.', X()); break; }
          if (!lt(s.d[T], v)) { F('w', 'Node ' + T + ' holds ' + s.d[T] + ', which is not less than ' + v + ', so the loop stops. The new node belongs before node ' + T + '.', X()); break; }
          F('w', 'Node ' + T + ' holds ' + s.d[T] + ', which is less than ' + v + ', so move along the list.', X());
          Pv = loc.PreviousNodePointer = T; F('w1', 'PreviousNodePointer becomes ' + Pv + '.', X());
          T = loc.ThisNodePointer = s.p[T]; F('w2', 'ThisNodePointer follows the pointer of node ' + Pv + ' to ' + P(T) + '.', X());
        }
        F('d', Pv === -1 ? 'PreviousNodePointer is −1, so the new node goes at the start of the list.' : 'PreviousNodePointer is ' + Pv + ', so the new node goes after node ' + Pv + '.', X());
        if (Pv === -1) { s.p[N] = s.start; F('e1', 'The new node points to the old first node: its pointer becomes ' + P(s.p[N]) + '.', X()); s.start = N; F('e2', 'StartPointer now points to the new node, ' + N + '.', X('ok')); }
        else { s.p[N] = s.p[Pv]; F('f1', 'The new node takes the pointer of node ' + Pv + ': its pointer becomes ' + P(s.p[N]) + '.', X()); s.p[Pv] = N; F('f2', 'Node ' + Pv + ' now points to the new node, ' + N + '.', X('ok')); }
        return 'InsertNode(' + v + ')';
      } },
    remove: { label: 'Delete', arg: true,
      code: ['|PROCEDURE DeleteNode(Item : STRING)', 'b1|    ThisNodePointer ← StartPointer', 'b2|    PreviousNodePointer ← NullPointer', 'w|    WHILE ThisNodePointer <> NullPointer AND List[ThisNodePointer].Data <> Item', 'w1|        PreviousNodePointer ← ThisNodePointer', 'w2|        ThisNodePointer ← List[ThisNodePointer].Pointer', '|    ENDWHILE', 'c|    IF ThisNodePointer = NullPointer', '|      THEN', 'o|        OUTPUT "Item not found"', '|      ELSE', 'd|        IF ThisNodePointer = StartPointer', '|          THEN', 'e|            StartPointer ← List[StartPointer].Pointer', '|          ELSE', 'f|            List[PreviousNodePointer].Pointer ← List[ThisNodePointer].Pointer', '|        ENDIF', '|        // return the node to the free list', 'g1|        List[ThisNodePointer].Pointer ← FreeListPointer', 'g2|        FreeListPointer ← ThisNodePointer', '|    ENDIF', '|ENDPROCEDURE'],
      run: function (s, v, F) {
        var loc = { Item: v }, T, Pv;
        function X(k) { return ext(loc, k); }
        T = loc.ThisNodePointer = s.start; F('b1', 'Begin at the start of the list: ThisNodePointer is ' + P(T) + '.', X());
        Pv = loc.PreviousNodePointer = -1; F('b2', 'There is no previous node yet, so PreviousNodePointer is −1.', X());
        for (;;) {
          if (T === -1) { F('w', 'ThisNodePointer is −1: the end of the list has been reached, so the loop stops.', X()); break; }
          if (eq(s.d[T], v)) { F('w', 'Node ' + T + ' holds ' + s.d[T] + ': this is the item, so the loop stops.', X()); break; }
          F('w', 'Node ' + T + ' holds ' + s.d[T] + ', which is not ' + v + ', so move along the list.', X());
          Pv = loc.PreviousNodePointer = T; F('w1', 'PreviousNodePointer becomes ' + Pv + '.', X());
          T = loc.ThisNodePointer = s.p[T]; F('w2', 'ThisNodePointer follows the pointer of node ' + Pv + ' to ' + P(T) + '.', X());
        }
        F('c', T === -1 ? 'ThisNodePointer is −1, so the item is not in the list.' : 'ThisNodePointer is ' + T + ', so the item was found.', X());
        if (T === -1) { F('o', v + ' was not found. Nothing is changed.', X('bad')); return 'DeleteNode(' + v + '): item not found'; }
        F('d', T === s.start ? 'Node ' + T + ' is the first node of the list.' : 'Node ' + T + ' is not the first node: node ' + Pv + ' comes before it.', X());
        if (T === s.start) { s.start = s.p[s.start]; F('e', 'StartPointer skips the node: it becomes ' + P(s.start) + '.', X()); }
        else { s.p[Pv] = s.p[T]; F('f', 'Node ' + Pv + ' now points past the deleted node, to ' + P(s.p[Pv]) + '.', X()); }
        s.p[T] = s.free; F('g1', 'The deleted node points to the old first free node: its pointer becomes ' + P(s.p[T]) + '.', X());
        s.free = T; F('g2', 'FreeListPointer becomes ' + T + ': the node is at the front of the free list and can be used again. Its old data is not erased.', X('ok'));
        return 'DeleteNode(' + v + ')';
      } },
    find: { label: 'Search', arg: true,
      code: ['|FUNCTION FindNode(Item : STRING) RETURNS INTEGER', 'b|    ThisNodePointer ← StartPointer', 'w|    WHILE ThisNodePointer <> NullPointer AND List[ThisNodePointer].Data <> Item', 'w1|        ThisNodePointer ← List[ThisNodePointer].Pointer', '|    ENDWHILE', 'r|    RETURN ThisNodePointer', '|ENDFUNCTION'],
      run: function (s, v, F) {
        var loc = { Item: v }, T, from;
        function X(k) { return ext(loc, k); }
        T = loc.ThisNodePointer = s.start; F('b', 'Begin at the start of the list: ThisNodePointer is ' + P(T) + '.', X());
        for (;;) {
          if (T === -1) { F('w', 'ThisNodePointer is −1: the end of the list has been reached, so the loop stops.', X()); break; }
          if (eq(s.d[T], v)) { F('w', 'Node ' + T + ' holds ' + s.d[T] + ': this is the item, so the loop stops.', X()); break; }
          F('w', 'Node ' + T + ' holds ' + s.d[T] + ', which is not ' + v + ', so move along the list.', X());
          from = T; T = loc.ThisNodePointer = s.p[T]; F('w1', 'ThisNodePointer follows the pointer of node ' + from + ' to ' + P(T) + '.', X());
        }
        F('r', T === -1 ? 'The function returns −1, the null pointer: ' + v + ' is not in the list.' : 'The function returns ' + T + ': ' + v + ' is in node ' + T + '.', X(T === -1 ? 'bad' : 'ok'));
        return 'FindNode(' + v + ') returned ' + P(T);
      } }
  },
  tree: {
    insert: { label: 'Insert', arg: true, gold: true,
      code: ['|PROCEDURE InsertNode(NewItem : STRING)', 'c|    IF FreePointer = NullPointer', '|      THEN', 'o|        OUTPUT "No free nodes: the tree is full"', '|      ELSE', '|        // take the first node from the free list', 'a1|        NewNodePointer ← FreePointer', 'a2|        FreePointer ← Tree[FreePointer].LeftPointer', 'a3|        Tree[NewNodePointer].Data ← NewItem', 'a4|        Tree[NewNodePointer].LeftPointer ← NullPointer', 'a5|        Tree[NewNodePointer].RightPointer ← NullPointer', 'b|        IF RootPointer = NullPointer', '|          THEN', 'b1|            RootPointer ← NewNodePointer', '|          ELSE', '|            // find the node that will be its parent', 't|            ThisNodePointer ← RootPointer', 'w|            WHILE ThisNodePointer <> NullPointer', 'w1|                PreviousNodePointer ← ThisNodePointer', 'q|                IF NewItem < Tree[ThisNodePointer].Data', '|                  THEN', 'l1|                    TurnedLeft ← TRUE', 'l2|                    ThisNodePointer ← Tree[ThisNodePointer].LeftPointer', '|                  ELSE', 'r1|                    TurnedLeft ← FALSE', 'r2|                    ThisNodePointer ← Tree[ThisNodePointer].RightPointer', '|                ENDIF', '|            ENDWHILE', 'd|            IF TurnedLeft = TRUE', '|              THEN', 'e|                Tree[PreviousNodePointer].LeftPointer ← NewNodePointer', '|              ELSE', 'f|                Tree[PreviousNodePointer].RightPointer ← NewNodePointer', '|            ENDIF', '|        ENDIF', '|    ENDIF', '|ENDPROCEDURE'],
      run: function (s, v, F) {
        var loc = { NewItem: v }, N, T, Pv, left;
        function X(k) { return ext(loc, k); }
        F('c', 'Is there a free node? FreePointer is ' + P(s.free) + '.', X());
        if (s.free === -1) { F('o', 'The free list is empty, so there is no node to hold ' + v + '.', X('bad')); return 'InsertNode(' + v + '): no free nodes'; }
        N = loc.NewNodePointer = s.free; F('a1', 'The new node is the first node on the free list: node ' + N + '.', X());
        s.free = s.l[N]; F('a2', 'FreePointer moves on to the next free node: ' + P(s.free) + '. Free nodes are linked through their LeftPointer.', X());
        s.d[N] = v; F('a3', v + ' is stored in the Data field of node ' + N + '.', X());
        s.l[N] = -1; F('a4', 'The new node has no left child, so its LeftPointer is −1.', X());
        s.r[N] = -1; F('a5', 'The new node has no right child, so its RightPointer is −1.', X());
        F('b', s.root === -1 ? 'RootPointer is −1: the tree is empty.' : 'RootPointer is ' + s.root + ': the tree already has a root.', X());
        if (s.root === -1) { s.root = N; F('b1', 'The new node becomes the root of the tree.', X('ok')); return 'InsertNode(' + v + ')'; }
        T = loc.ThisNodePointer = s.root; F('t', 'Begin at the root: ThisNodePointer is ' + T + '.', X());
        for (;;) {
          if (T === -1) { F('w', 'ThisNodePointer is −1: an empty place has been found, so the loop stops.', X()); break; }
          F('w', 'ThisNodePointer is ' + T + ', not −1, so carry on.', X());
          Pv = loc.PreviousNodePointer = T; F('w1', 'PreviousNodePointer becomes ' + Pv + '.', X());
          left = lt(v, s.d[T]); F('q', v + (left ? ' is less than ' : ' is not less than ') + s.d[T] + ', so go ' + (left ? 'left.' : 'right.'), X());
          loc.TurnedLeft = left ? 'TRUE' : 'FALSE'; F(left ? 'l1' : 'r1', 'TurnedLeft is set to ' + loc.TurnedLeft + '.', X());
          T = loc.ThisNodePointer = left ? s.l[T] : s.r[T]; F(left ? 'l2' : 'r2', 'ThisNodePointer follows the ' + (left ? 'LeftPointer' : 'RightPointer') + ' of node ' + Pv + ' to ' + P(T) + '.', X());
        }
        F('d', 'The last turn was to the ' + (left ? 'left' : 'right') + ', so the new node is the ' + (left ? 'left' : 'right') + ' child of node ' + Pv + '.', X());
        if (left) { s.l[Pv] = N; F('e', 'The LeftPointer of node ' + Pv + ' becomes ' + N + '.', X('ok')); } else { s.r[Pv] = N; F('f', 'The RightPointer of node ' + Pv + ' becomes ' + N + '.', X('ok')); }
        return 'InsertNode(' + v + ')';
      } },
    find: { label: 'Search', arg: true,
      code: ['|FUNCTION FindNode(SearchItem : STRING) RETURNS INTEGER', 'b|    ThisNodePointer ← RootPointer', 'w|    WHILE ThisNodePointer <> NullPointer AND Tree[ThisNodePointer].Data <> SearchItem', 'q|        IF SearchItem < Tree[ThisNodePointer].Data', '|          THEN', 'l|            ThisNodePointer ← Tree[ThisNodePointer].LeftPointer', '|          ELSE', 'r|            ThisNodePointer ← Tree[ThisNodePointer].RightPointer', '|        ENDIF', '|    ENDWHILE', 'x|    RETURN ThisNodePointer', '|ENDFUNCTION'],
      run: function (s, v, F) {
        var loc = { SearchItem: v }, T, from, left, seen = [];
        function X(k) { var o = ext(loc, k); seen.forEach(function (i) { if (!o.hl[i]) o.hl[i] = 'seen'; }); return o; }
        T = loc.ThisNodePointer = s.root; F('b', 'Begin at the root: ThisNodePointer is ' + P(T) + '.', X());
        for (;;) {
          if (T === -1) { F('w', 'ThisNodePointer is −1: there is nowhere left to look, so the loop stops.', X()); break; }
          if (eq(s.d[T], v)) { F('w', 'Node ' + T + ' holds ' + s.d[T] + ': this is the item, so the loop stops.', X()); break; }
          F('w', 'Node ' + T + ' holds ' + s.d[T] + ', which is not ' + v + ', so carry on.', X());
          left = lt(v, s.d[T]); F('q', v + (left ? ' is less than ' : ' is not less than ') + s.d[T] + ', so go ' + (left ? 'left.' : 'right.'), X());
          from = T; seen.push(T); T = loc.ThisNodePointer = left ? s.l[T] : s.r[T]; F(left ? 'l' : 'r', 'ThisNodePointer follows the ' + (left ? 'LeftPointer' : 'RightPointer') + ' of node ' + from + ' to ' + P(T) + '.', X());
        }
        F('x', T === -1 ? 'The function returns −1, the null pointer: ' + v + ' is not in the tree.' : 'The function returns ' + T + ': ' + v + ' is in node ' + T + '. ' + (seen.length + 1) + ' node' + (seen.length ? 's were' : ' was') + ' examined.', X(T === -1 ? 'bad' : 'ok'));
        return 'FindNode(' + v + ') returned ' + P(T);
      } },
    inorder: { label: 'In-order traversal',
      code: ['|PROCEDURE InOrder(Pointer : INTEGER)', 'c|    IF Pointer <> NullPointer', '|      THEN', 'l|        CALL InOrder(Tree[Pointer].LeftPointer)', 'o|        OUTPUT Tree[Pointer].Data', 'r|        CALL InOrder(Tree[Pointer].RightPointer)', '|    ENDIF', 'e|ENDPROCEDURE', '|', '|// the first call is: CALL InOrder(RootPointer)'],
      run: function (s, v, F) {
        var out = [], calls = [];
        function X(p, k) { var o = ext({ Pointer: p }, k, { out: out.slice() }); o.vars.push(['Calls waiting', calls.length ? calls.map(function (c) { return 'InOrder(' + c + ')'; }).join(' → ') : 'none']); calls.forEach(function (c) { if (c >= 0 && !o.hl[c]) o.hl[c] = 'seen'; }); return o; }
        function visit(p) {
          if (p === -1) { F('c', 'InOrder(−1): the pointer is null, so there is nothing to do. Return to the call that is waiting.', X(p)); return; }
          F('c', 'InOrder(' + p + '): node ' + p + ' holds ' + s.d[p] + '. The pointer is not null.', X(p));
          F('l', 'First deal with everything to the left of ' + s.d[p] + ': call InOrder(' + P(s.l[p]) + ').', X(p)); calls.push(p); visit(s.l[p]); calls.pop();
          out.push(s.d[p]); F('o', 'The left subtree of ' + s.d[p] + ' is finished, so output ' + s.d[p] + '.', X(p));
          F('r', 'Then deal with everything to the right of ' + s.d[p] + ': call InOrder(' + P(s.r[p]) + ').', X(p)); calls.push(p); visit(s.r[p]); calls.pop();
          F('e', 'InOrder(' + p + ') is finished.', X(p));
        }
        visit(s.root);
        F('e', out.length ? 'The traversal is complete. The output is ' + out.join(', ') + ': the items in ascending order.' : 'The tree is empty, so nothing is output.', X(-1, out.length ? 'ok' : 'bad'));
        return 'InOrder(RootPointer) output: ' + (out.join(', ') || 'nothing');
      } }
  }
};
function exec(s0, op, val) {
  var s = clone(s0), frames = [], path = [];
  function F(tag, msg, x) { path.push(tag); var f = { tag: tag, path: path.slice(), s: clone(s), msg: msg, vars: [], hl: {}, kind: '' }, k; if (x) for (k in x) f[k] = x[k]; frames.push(f); }
  var log = OPS[s.kind][op].run(s, val, F);
  return { frames: frames, state: s, log: log };
}
function applyAll(s, ops) { ops.forEach(function (o) { s = exec(s, o[0], o[1]).state; }); return s; }

/* ---------- structure descriptions ---------- */
var INFO = {
  stack: { name: 'Stack', arr: 'Stack', size: 8, example: [['push', '12'], ['push', '7'], ['push', '30']], note: 'TopOfStack holds the index of the item on top. BasePointer is always 0. An empty stack has TopOfStack = −1.' },
  queue: { name: 'Linear queue', arr: 'Queue', size: 6, example: [['enqueue', '14'], ['enqueue', '3'], ['enqueue', '22']], note: 'Items join at RearPointer and leave from FrontPointer. An empty queue starts with FrontPointer = 0 and RearPointer = −1. Both pointers only ever move up.' },
  cqueue: { name: 'Circular queue', arr: 'Queue', size: 6, example: [['enqueue', '14'], ['enqueue', '3'], ['enqueue', '22']], note: 'When a pointer reaches the last index it wraps round to 0, so elements freed at the front are used again. NumberInQueue tells full (= MaxSize) from empty (= 0).' },
  list: { name: 'Linked list', arr: 'List', size: 8, example: [['insert', '27'], ['insert', '19'], ['insert', '36']], note: 'Each node has a Data field and a Pointer field. StartPointer leads to the first node; each Pointer leads to the next node; −1 ends a list. FreeListPointer leads to the chain of unused nodes.' },
  tree: { name: 'Binary tree', arr: 'Tree', size: 8, example: [['insert', '40'], ['insert', '25'], ['insert', '60'], ['insert', '30']], note: 'Each node has a LeftPointer, Data and a RightPointer. Smaller items go to the left and larger (or equal) items to the right. Unused nodes are linked through their LeftPointer, starting at FreePointer.' }
};
var PTRS = { stack: [['top', 'TopOfStack']], queue: [['front', 'FrontPointer'], ['rear', 'RearPointer'], ['count', 'NumberInQueue']], cqueue: [['front', 'FrontPointer'], ['rear', 'RearPointer'], ['count', 'NumberInQueue']], list: [['start', 'StartPointer'], ['free', 'FreeListPointer']], tree: [['root', 'RootPointer'], ['free', 'FreePointer']] };
var COLS = { stack: [['d', 'Stack']], queue: [['d', 'Queue']], cqueue: [['d', 'Queue']], list: [['d', 'Data'], ['p', 'Pointer']], tree: [['l', 'LeftPointer'], ['d', 'Data'], ['r', 'RightPointer']] };

/* ---------- exam drills ---------- */
var DRILLS = {
  stack: [
    { size: 5, ops: [['push', '12'], ['push', '7'], ['push', '30'], ['pop'], ['push', '9'], ['pop'], ['pop']] },
    { size: 4, ops: [['push', 'A'], ['push', 'B'], ['pop'], ['pop'], ['pop'], ['push', 'C'], ['push', 'D']] },
    { size: 4, ops: [['push', '5'], ['push', '8'], ['push', '2'], ['push', '6'], ['push', '4'], ['pop'], ['push', '1']] }
  ],
  queue: [
    { size: 6, ops: [['enqueue', '14'], ['enqueue', '3'], ['enqueue', '22'], ['dequeue'], ['enqueue', '9'], ['dequeue'], ['enqueue', '31']] },
    { size: 5, ops: [['enqueue', 'A'], ['enqueue', 'B'], ['dequeue'], ['enqueue', 'C'], ['enqueue', 'D'], ['enqueue', 'E'], ['enqueue', 'F'], ['dequeue']] }
  ],
  cqueue: [
    { size: 5, ops: [['enqueue', 'A'], ['enqueue', 'B'], ['enqueue', 'C'], ['enqueue', 'D'], ['dequeue'], ['dequeue'], ['enqueue', 'E'], ['enqueue', 'F'], ['enqueue', 'G']] },
    { size: 4, ops: [['enqueue', '7'], ['enqueue', '2'], ['dequeue'], ['enqueue', '5'], ['enqueue', '9'], ['enqueue', '4'], ['enqueue', '6'], ['dequeue'], ['dequeue']] },
    { size: 5, ops: [['enqueue', '21'], ['enqueue', '8'], ['enqueue', '13'], ['dequeue'], ['dequeue'], ['dequeue'], ['dequeue'], ['enqueue', '34'], ['enqueue', '5'], ['enqueue', '17'], ['enqueue', '2']] }
  ],
  list: [
    { size: 6, ops: [['insert', '27'], ['insert', '19'], ['insert', '36'], ['insert', '8']] },
    { size: 6, ops: [['insert', '27'], ['insert', '19'], ['insert', '36'], ['remove', '27'], ['insert', '5']] },
    { size: 5, ops: [['insert', 'D'], ['insert', 'B'], ['insert', 'F'], ['remove', 'B'], ['remove', 'F'], ['insert', 'C'], ['insert', 'A']] }
  ],
  tree: [
    { size: 7, ops: [['insert', '40'], ['insert', '25'], ['insert', '60'], ['insert', '10'], ['insert', '30']] },
    { size: 7, ops: [['insert', '15'], ['insert', '9'], ['insert', '20'], ['insert', '4'], ['insert', '12'], ['insert', '18'], ['insert', '25']] },
    { size: 6, ops: [['insert', 'M'], ['insert', 'F'], ['insert', 'T'], ['insert', 'B'], ['insert', 'H'], ['insert', 'P']] }
  ]
};
var OPTEXT = { push: 'Push', pop: 'Pop', enqueue: 'Enqueue', dequeue: 'Dequeue', insert: 'Insert', remove: 'Delete' };
function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function randomDrill(kind) {
  var ops = [], n, i, used = [], v, held = [], size;
  function val() { do { v = String(ri(1, 60)); } while (used.indexOf(v) >= 0); used.push(v); return v; }
  if (kind === 'stack') { size = ri(4, 5); n = ri(7, 9); for (i = 0; i < n; i++) ops.push(i < 2 || Math.random() < 0.6 ? ['push', val()] : ['pop']); }
  else if (kind === 'queue') { size = ri(5, 6); n = ri(7, 9); for (i = 0; i < n; i++) ops.push(i < 2 || Math.random() < 0.6 ? ['enqueue', val()] : ['dequeue']); }
  else if (kind === 'cqueue') { size = ri(4, 5); n = ri(9, 11); for (i = 0; i < n; i++) ops.push(i < 3 || Math.random() < 0.58 ? ['enqueue', val()] : ['dequeue']); }
  else if (kind === 'list') { size = ri(5, 6); n = ri(5, 7); for (i = 0; i < n; i++) { if (i > 2 && held.length > 1 && Math.random() < 0.35) ops.push(['remove', held.splice(ri(0, held.length - 1), 1)[0]]); else { val(); held.push(v); ops.push(['insert', v]); } } }
  else { size = 7; n = ri(5, 7); for (i = 0; i < n; i++) ops.push(['insert', val()]); }
  return { size: size, ops: ops, random: true };
}
/* the accepted answer for every cell of a drill: v is the model answer, alts are other entries that also earn the mark */
function expected(s) {
  var E = {}, lv = liveSet(s), i;
  function put(k, v, alts) { E[k] = { v: v == null ? '' : String(v), alts: alts || [] }; }
  PTRS[s.kind].forEach(function (p) { put(p[0], s[p[0]]); });
  for (i = 0; i < s.size; i++) {
    if (s.kind === 'tree') { if (lv[i]) { put('l' + i, s.l[i]); put('d' + i, s.d[i]); put('r' + i, s.r[i]); } else { put('l' + i, s.l[i]); put('d' + i, ''); put('r' + i, '', ['-1']); } }
    else { if (lv[i]) put('d' + i, s.d[i]); else put('d' + i, '', s.d[i] != null ? [String(s.d[i])] : []); if (s.kind === 'list') put('p' + i, s.p[i]); }
  }
  return E;
}
function norm(t) { t = String(t == null ? '' : t).trim().replace(/[−–]/g, '-').replace(/^\+/, ''); return isNum(t) ? String(Number(t)) : t.toUpperCase(); }
L.csAdt = { exec: exec, fresh: fresh, expected: expected, drills: DRILLS };

var CSS = '.adTabs{display:flex;flex-wrap:wrap;gap:8px}.adT th,.adT td{text-align:center}.adT td.m{text-align:left;color:var(--teal);font:600 .74rem var(--body)}.adT td.i{color:var(--dim)}' +
  '.adT tr.this td{background:rgba(240,180,41,.16)}.adT tr.prev td{background:rgba(181,140,255,.16)}.adT tr.new td{background:rgba(47,224,205,.13)}.adT tr.seen td{background:rgba(240,180,41,.06)}.adT td.stale{color:var(--faint)}' +
  '.adCode span{display:block;padding:0 8px;border-left:3px solid transparent;border-radius:3px;min-width:max-content}.adCode .was{background:rgba(240,180,41,.09);border-left-color:var(--goldline)}.adCode .on{background:rgba(240,180,41,.24);border-left-color:var(--gold);color:#fff}' +
  '.adCode{font-size:12.5px;padding:8px 0;background:#07090c;border:1px solid var(--rim);border-radius:10px;max-height:430px;overflow:auto}' +
  '.adDrill .lbTable input,.adDrill .adP input{width:62px;min-width:0;text-align:center;font:500 .84rem var(--mono);background:var(--deck2);border:1px solid var(--rim2,rgba(255,255,255,.14));border-radius:8px;color:var(--ivory);padding:5px 4px}' +
  '.adDrill input.ok{border-color:var(--ok)!important;background:var(--oksoft)!important}.adDrill input.no{border-color:var(--bad)!important;background:var(--badsoft)!important}' +
  '.adP{display:flex;flex-wrap:wrap;gap:8px 14px}.adP label{display:grid;gap:4px;font:600 .74rem var(--mono);color:var(--dim)}.adOps{margin:0;padding-left:20px;display:grid;gap:2px;font:500 .86rem var(--mono)}' +
  '.adRow{display:flex;flex-wrap:wrap;gap:8px;align-items:end}.adRow>label{flex:1 1 120px;max-width:220px}.adKey{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:.74rem;color:var(--dim)}.adKey i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}';
var HLCOL = { 'this': COL.gold, prev: COL.violet, 'new': COL.teal, seen: 'rgba(240,180,41,.45)' };

function build(host, ctx) {
  var KEY = 'ev_lab_cs:adt', ST, cur = null, stepping = false, drill = null, drillN = {}, marked = false;
  function example(kind) { return applyAll(fresh(kind, INFO[kind].size), INFO[kind].example); }
  function defaults() { var o = { tab: 'stack', q: 'queue', step: { stack: false, queue: false, cqueue: false, list: true, tree: true }, s: {}, log: {} }; Object.keys(INFO).forEach(function (k) { o.s[k] = example(k); o.log[k] = []; }); return o; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} }
  ST = defaults();
  try { var d = JSON.parse(localStorage.getItem(KEY) || 'null'); if (d && d.s && Object.keys(INFO).every(function (k) { return d.s[k] && d.s[k].kind === k && d.s[k].size === INFO[k].size && Array.isArray(d.s[k].d); })) { ST.s = d.s; if (INFO[d.tab]) ST.tab = d.tab; if (d.q === 'cqueue') ST.q = 'cqueue'; if (d.step) Object.keys(ST.step).forEach(function (k) { if (typeof d.step[k] === 'boolean') ST.step[k] = d.step[k]; }); } } catch (e) {}
  if (!document.getElementById('adCss')) { var stEl = document.createElement('style'); stEl.id = 'adCss'; stEl.textContent = CSS; document.head.appendChild(stEl); }

  host.innerHTML = '<div class="adTabs" role="tablist" style="margin-bottom:14px">' + [['stack', 'Stack'], ['queue', 'Queue'], ['list', 'Linked list'], ['tree', 'Binary tree']].map(function (t) { return '<button class="btn sm" type="button" role="tab" data-tab="' + t[0] + '" id="adTab-' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
    '<div class="lbBench"><div class="lbCol">' +
    '<div class="lbBox"><h3><span id="adTitle"></span><span class="pill" id="adConv">index from 0 · null pointer −1</span></h3>' +
    '<label class="lbCtl" id="adQW"><span>Type of queue</span><select id="adQ"><option value="queue">Linear queue</option><option value="cqueue">Circular queue</option></select></label>' +
    '<p class="small muted" style="margin:0" id="adNote"></p>' +
    '<div class="lbReads" id="adPtrs"></div>' +
    '<div class="lbScroll" style="max-height:none"><table class="lbTable lbMono adT" id="adTable"></table></div>' +
    '<canvas class="lbStage" id="adCv" aria-label="Diagram of the structure"></canvas><div class="adKey" id="adKey"></div>' +
    '<div class="lbNote" id="adMsg" aria-live="polite"></div>' +
    '<div class="adRow"><label class="lbCtl" id="adValW"><span>Value</span><input class="lbIn lbMono" id="adVal" maxlength="5" autocomplete="off" spellcheck="false" autocapitalize="off"></label><div class="lbActions" id="adOps"></div></div>' +
    '<div class="lbActions"><label class="lbCheck"><input type="checkbox" id="adStep"> Step through line by line</label><button class="btn gold sm" type="button" id="adNext" hidden>Next line ▶</button><button class="btn sm" type="button" id="adEnd" hidden>Run to the end</button></div>' +
    '<div class="lbActions"><button class="btn sm" type="button" id="adEmpty">Empty it</button><button class="btn sm" type="button" id="adExample">Load the example</button></div></div>' +
    '<div class="lbBox"><h3><span>What has been done</span></h3><div class="lbCon" id="adLog"></div></div>' +
    '</div><div class="lbCol">' +
    '<div class="lbBox"><h3><span>Pseudocode</span><span class="small muted">The line just carried out is brightest</span></h3><label class="lbCtl"><span>Operation</span><select id="adOpSel"></select></label><pre class="lbPre adCode" id="adCode"></pre>' +
    '<div class="lbScroll"><table class="lbTable lbMono" id="adVars"></table></div></div>' +
    '<div class="lbBox adDrill" id="adDrill"></div>' +
    '<div class="lbBox"><h3><span>Questions examiners ask</span></h3>' + QUESTIONS.map(function (x) { return '<details class="lbQ"><summary>' + esc(x.q) + ' <span class="pill">' + x.marks + ' marks</span></summary><p>' + esc(x.a) + '</p></details>'; }).join('') + '</div>' +
    '</div></div>';
  function q(id) { return host.querySelector('#' + id); }
  function kind() { return ST.tab === 'queue' ? ST.q : ST.tab; }
  function frame() { return cur ? cur.frames[cur.i] : null; }
  function view() { var f = frame(); return f ? f.s : ST.s[kind()]; }

  /* ----- the array, as an exam question shows it ----- */
  function tableHTML(s, f) {
    var k = s.kind, hl = (f && f.hl) || {}, marks = {}, lv = liveSet(s), i, h, order = [];
    function mark(i, t) { if (i >= 0 && i < s.size) (marks[i] = marks[i] || []).push(t); }
    if (k === 'stack') { mark(s.top, 'TopOfStack'); mark(0, 'BasePointer'); }
    else if (k === 'queue' || k === 'cqueue') { mark(s.front, 'FrontPointer'); mark(s.rear, 'RearPointer'); }
    else if (k === 'list') { mark(s.start, 'StartPointer'); mark(s.free, 'FreeListPointer'); }
    else { mark(s.root, 'RootPointer'); mark(s.free, 'FreePointer'); }
    if (f) f.vars.forEach(function (v) { if (v[2] && typeof v[1] === 'number') mark(v[1], v[0]); });
    for (i = 0; i < s.size; i++) order.push(k === 'stack' ? s.size - 1 - i : i);
    h = '<tr><th>Index</th>' + COLS[k].map(function (c) { return '<th>' + c[1] + '</th>'; }).join('') + '<th></th></tr>';
    order.forEach(function (i) {
      h += '<tr class="' + (hl[i] || '') + '"><td class="i">' + i + '</td>' + COLS[k].map(function (c) { var v = s[c[0]][i]; return '<td' + (c[0] === 'd' && !lv[i] ? ' class="stale" title="Not part of the structure now"' : '') + '>' + (v == null ? '' : esc(v)) + '</td>'; }).join('') + '<td class="m">' + (marks[i] ? '← ' + marks[i].join(', ') : '') + '</td></tr>';
    });
    return h;
  }
  /* ----- drawings ----- */
  function canvas(H) { var cv = q('adCv'), W = Math.max(240, cv.clientWidth || (cv.parentNode.clientWidth - 28) || 320); cv.width = W * 2; cv.height = H * 2; var g = cv.getContext('2d'); g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.lineJoin = g.lineCap = 'round'; return g; }
  function width() { var cv = q('adCv'); return Math.max(240, cv.clientWidth || (cv.parentNode.clientWidth - 28) || 320); }
  function chainOf(s, from, next) { var c = [], seen = {}, p = from; while (p !== -1 && p != null && !seen[p] && c.length < s.size) { seen[p] = 1; c.push(p); p = next[p]; } return c; }
  function drawList(s, f) {
    var W = width(), hl = (f && f.hl) || {}, NW = 64, NH = 28, GAP = 20, X0 = 24, per = Math.max(1, Math.floor((W - X0 - 12 + GAP) / (NW + GAP))), rowH = 60, y = 8, plan = [], lv = liveSet(s);
    var c1 = chainOf(s, s.start, s.p), c2 = chainOf(s, s.free, s.p), loose = [], i;
    for (i = 0; i < s.size; i++) if (c1.indexOf(i) < 0 && c2.indexOf(i) < 0) loose.push(i);
    [['StartPointer = ' + P(s.start) + (c1.length ? '' : '   (the list is empty)'), c1, COL.gold, true], ['FreeListPointer = ' + P(s.free) + (c2.length ? '' : '   (no free nodes)'), c2, COL.teal, true], ['Not linked at this moment', loose, COL.dim, false]].forEach(function (ch) {
      if (!ch[3] && !ch[1].length) return;
      plan.push({ title: ch[0], col: ch[2], y: y, nodes: ch[1].map(function (n, j) { return { n: n, x: X0 + (j % per) * (NW + GAP), y: y + 30 + Math.floor(j / per) * rowH }; }), linked: ch[3] });
      y += 30 + Math.max(1, Math.ceil(ch[1].length / per)) * rowH - (ch[1].length ? 14 : 34);
    });
    var g = canvas(y + 4);
    plan.forEach(function (pl) {
      A.label(g, pl.title, 8, pl.y + 8, { color: pl.col, bold: true, size: 12 });
      pl.nodes.forEach(function (nd, j) {
        var c = hl[nd.n] ? HLCOL[hl[nd.n]] : 'rgba(255,255,255,.3)', nx = pl.nodes[j + 1], dataTxt = s.d[nd.n] == null ? '' : String(s.d[nd.n]);
        if (j === 0 && pl.linked) { A.line(g, [[10, pl.y + 17], [10, nd.y + NH / 2]], pl.col, 1.4); A.arrow(g, 10, nd.y + NH / 2, nd.x - 1, nd.y + NH / 2, pl.col); }
        A.rect(g, nd.x, nd.y, NW, NH, hl[nd.n] ? 'rgba(255,255,255,.07)' : '#0d1117', c, 5);
        A.line(g, [[nd.x + NW - 24, nd.y], [nd.x + NW - 24, nd.y + NH]], c, 1);
        A.label(g, '[' + nd.n + ']', nd.x + 2, nd.y - 8, { size: 10, color: COL.dim });
        g.save(); g.font = '600 12px "JetBrains Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = lv[nd.n] ? COL.ink : COL.faint; g.fillText(dataTxt, nd.x + (NW - 24) / 2, nd.y + NH / 2 + 1);
        g.fillStyle = s.p[nd.n] === -1 ? COL.bad : COL.dim; g.font = '500 11px "JetBrains Mono", monospace'; g.fillText(s.p[nd.n] === -1 ? '-1' : String(s.p[nd.n]), nd.x + NW - 12, nd.y + NH / 2 + 1); g.restore();
        if (nx && pl.linked) {
          if (nx.y === nd.y) A.arrow(g, nd.x + NW, nd.y + NH / 2, nx.x - 1, nx.y + NH / 2, COL.dim);
          else { var my = nd.y + NH + 10; A.line(g, [[nd.x + NW, nd.y + NH / 2], [nd.x + NW + 8, nd.y + NH / 2], [nd.x + NW + 8, my], [14, my], [14, nx.y + NH / 2]], COL.dim, 1.4); A.arrow(g, 14, nx.y + NH / 2, nx.x - 1, nx.y + NH / 2, COL.dim); }
        }
      });
    });
  }
  function drawTree(s, f) {
    var W = width(), hl = (f && f.hl) || {}, pos = {}, rank = 0, maxD = 0, guard = 0, loose = [], lv = liveSet(s), i;
    (function walk(p, d) { if (p === -1 || p == null || pos[p] || guard++ > 40) return; pos[p] = { d: d }; walk(s.l[p], d + 1); pos[p].k = rank++; if (d > maxD) maxD = d; walk(s.r[p], d + 1); })(s.root, 0);
    for (i = 0; i < s.size; i++) if (lv[i] && !pos[i]) loose.push(i);
    var n = rank, NW = 46, NH = 26, RH = 56, top = 34, H = n ? top + maxD * RH + NH + 14 : 60, sp = n > 1 ? Math.min(72, (W - NW - 16) / (n - 1)) : 0, x0 = (W - sp * (n - 1)) / 2;
    if (loose.length) H += 44;
    var g = canvas(H);
    function cx(p) { return x0 + pos[p].k * sp; } function cy(p) { return top + pos[p].d * RH; }
    A.label(g, 'RootPointer = ' + P(s.root) + (n ? '' : '   (the tree is empty: insert a value to make the root)'), 8, 12, { color: COL.gold, bold: true, size: 12 });
    Object.keys(pos).forEach(function (p) { p = +p; [s.l[p], s.r[p]].forEach(function (c, side) { if (c >= 0 && pos[c]) { A.line(g, [[cx(p) + (side ? 9 : -9), cy(p) + NH], [cx(c), cy(c)]], COL.dim, 1.4); } }); });
    function node(p, x, y) {
      var c = hl[p] ? HLCOL[hl[p]] : 'rgba(255,255,255,.3)';
      A.rect(g, x - NW / 2, y, NW, NH, hl[p] ? '#1c2029' : '#0d1117', c, 8);
      g.save(); g.font = '600 12px "JetBrains Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = COL.ink; g.fillText(String(s.d[p]), x, y + NH / 2 + 1); g.restore();
      A.label(g, '[' + p + ']', x - NW / 2 - 1, y - 7, { size: 10, color: COL.dim });
    }
    Object.keys(pos).forEach(function (p) { node(+p, cx(+p), cy(+p)); });
    if (loose.length) { A.label(g, 'Not linked yet:', 8, H - 22, { size: 11 }); loose.forEach(function (p, j) { node(p, 130 + j * 60, H - 36); }); }
  }
  function drawRing(s, f) {
    var W = width(), H = 236, g = canvas(H), cx = W / 2, cy = H / 2, R = 74, r = 38, n = s.size, lv = liveSet(s), hl = (f && f.hl) || {}, i, a0, a1, am, lab;
    for (i = 0; i < n; i++) {
      a0 = -Math.PI / 2 + i * 2 * Math.PI / n; a1 = a0 + 2 * Math.PI / n; am = (a0 + a1) / 2;
      g.beginPath(); g.arc(cx, cy, R, a0, a1); g.arc(cx, cy, r, a1, a0, true); g.closePath(); g.fillStyle = hl[i] ? 'rgba(240,180,41,.28)' : lv[i] ? 'rgba(47,224,205,.16)' : '#0d1117'; g.fill(); g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 1.2; g.stroke();
      g.save(); g.font = '600 12px "JetBrains Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = lv[i] ? COL.ink : COL.faint; g.fillText(s.d[i] == null ? '' : String(s.d[i]), cx + Math.cos(am) * (R + r) / 2, cy + Math.sin(am) * (R + r) / 2); g.restore();
      lab = '[' + i + ']' + (s.count && i === s.front ? ' Front' : '') + (i === s.rear ? ' Rear' : '');
      A.label(g, lab, cx + Math.cos(am) * (R + 12), cy + Math.sin(am) * (R + 14), { size: 11, align: Math.cos(am) > 0.3 ? 'left' : Math.cos(am) < -0.3 ? 'right' : 'center', color: lab.length > 4 ? COL.teal : COL.dim, bold: lab.length > 4 });
    }
    A.label(g, s.count + ' of ' + n, cx, cy - 6, { align: 'center', color: COL.ink, bold: true, size: 13 }); A.label(g, 'in use', cx, cy + 9, { align: 'center', size: 10 });
  }

  /* ----- everything on the page ----- */
  function show() {
    var k = kind(), s = view(), f = frame(), info = INFO[k], op = cur ? cur.op : q('adOpSel').value, last = !cur || cur.i >= cur.frames.length - 1;
    Array.prototype.forEach.call(host.querySelectorAll('[data-tab]'), function (b) { var on = b.getAttribute('data-tab') === ST.tab; b.className = 'btn sm' + (on ? ' gold' : ''); b.setAttribute('aria-selected', String(on)); });
    q('adTitle').textContent = info.name + ' in the array ' + info.arr + '[0:' + (s.size - 1) + ']'; q('adNote').textContent = info.note; q('adQW').hidden = ST.tab !== 'queue'; q('adQ').value = ST.q;
    q('adPtrs').innerHTML = PTRS[k].map(function (p) { return '<div class="lbRead"><small>' + p[1] + '</small><b data-ptr="' + p[0] + '">' + (s[p[0]] === -1 ? '-1' : s[p[0]]) + '</b></div>'; }).join('') + (k === 'stack' ? '<div class="lbRead"><small>BasePointer</small><b>0</b></div>' : '');
    q('adTable').innerHTML = tableHTML(s, f);
    var cv = q('adCv'), key = q('adKey'); cv.hidden = !(k === 'list' || k === 'tree' || k === 'cqueue'); key.hidden = !(k === 'list' || k === 'tree');
    if (k === 'list') drawList(s, f); else if (k === 'tree') drawTree(s, f); else if (k === 'cqueue') drawRing(s, f);
    key.innerHTML = [[COL.gold, k === 'tree' && op === 'inorder' ? 'Pointer' : 'ThisNodePointer'], [COL.violet, 'PreviousNodePointer'], [COL.teal, 'NewNodePointer']].map(function (c) { return '<span><i style="background:' + c[0] + '"></i>' + c[1] + '</span>'; }).join('');
    var m = q('adMsg'), out = f && f.out; m.hidden = !f; if (f) { m.className = 'lbNote' + (last && f.kind ? ' ' + f.kind : ''); m.innerHTML = esc(f.msg) + (out ? '<br><b>Output so far:</b> <span class="lbMono">' + (esc(out.join(', ')) || 'nothing yet') + '</span>' : ''); }
    q('adOps').innerHTML = Object.keys(OPS[k]).map(function (o) { return '<button class="btn sm' + (OPS[k][o].gold ? ' gold' : '') + '" type="button" data-op="' + o + '" id="adOp-' + o + '"' + (last ? '' : ' disabled') + '>' + OPS[k][o].label + '</button>'; }).join('');
    q('adStep').checked = ST.step[k]; q('adNext').hidden = q('adEnd').hidden = last; q('adEmpty').disabled = q('adExample').disabled = !last;
    var sel = q('adOpSel'); sel.innerHTML = Object.keys(OPS[k]).map(function (o) { return '<option value="' + o + '">' + OPS[k][o].label + '</option>'; }).join(''); if (OPS[k][op]) sel.value = op; sel.disabled = !last;
    var path = f ? f.path : [], on = f ? f.tag : '';
    q('adCode').innerHTML = OPS[k][sel.value].code.map(function (l) { var j = l.indexOf('|'), t = l.slice(0, j); return '<span class="' + (t && t === on ? 'on' : t && path.indexOf(t) >= 0 ? 'was' : '') + '">' + (esc(l.slice(j + 1)) || ' ') + '</span>'; }).join('');
    var lineOn = q('adCode').querySelector('.on'); if (lineOn && lineOn.offsetTop != null) { var pre = q('adCode'); if (lineOn.offsetTop - pre.offsetTop < pre.scrollTop || lineOn.offsetTop - pre.offsetTop > pre.scrollTop + pre.clientHeight - 30) pre.scrollTop = Math.max(0, lineOn.offsetTop - pre.offsetTop - 120); }
    var vars = f ? f.vars : [];
    q('adVars').innerHTML = vars.length ? '<tr>' + vars.map(function (v) { return '<th>' + esc(v[0]) + '</th>'; }).join('') + '</tr><tr>' + vars.map(function (v) { return '<td>' + esc(v[1] === -1 ? '-1' : v[1]) + '</td>'; }).join('') + '</tr>' : '<tr><td class="muted" style="white-space:normal;font-family:var(--body)">The values used inside an operation appear here while it runs.</td></tr>';
    var log = ST.log[k] || []; q('adLog').innerHTML = log.length ? log.map(function (t) { return '<div>' + esc(t) + '</div>'; }).join('') : '<span class="none">Each operation you carry out is listed here.</span>'; q('adLog').scrollTop = 1e6;
  }
  function finish() { var k = kind(); ST.s[k] = cur.state; ST.log[k] = (ST.log[k] || []).concat([cur.log]).slice(-30); save(); }
  function run(op) {
    var k = kind(), O = OPS[k][op], v = q('adVal').value.trim().replace(/[−–]/g, '-');
    if (cur && cur.i < cur.frames.length - 1) return;
    if (O.arg) {
      if (!/^-?[A-Za-z0-9]{1,5}$/.test(v) || (v[0] === '-' && !isNum(v))) { cur = null; show(); var m = q('adMsg'); m.hidden = false; m.className = 'lbNote bad'; m.textContent = 'Type a value first: a number or a word of up to 5 letters or digits.'; q('adVal').focus(); return; }
      if (isNum(v)) v = String(Number(v));
    } else v = undefined;
    var r = exec(ST.s[k], op, v); cur = { op: op, frames: r.frames, state: r.state, log: r.log, i: ST.step[k] ? 0 : r.frames.length - 1 };
    if (cur.i >= cur.frames.length - 1) finish();
    if (O.arg) q('adVal').value = '';
    show();
  }
  function next(all) { if (!cur || cur.i >= cur.frames.length - 1) return; cur.i = all ? cur.frames.length - 1 : cur.i + 1; if (cur.i >= cur.frames.length - 1) finish(); show(); }
  function abandon() { if (cur && cur.i < cur.frames.length - 1) { cur.i = cur.frames.length - 1; finish(); } cur = null; }

  /* ----- exam drill ----- */
  function loadDrill(dr) { var k = kind(); drill = { kind: k, size: dr.size, ops: dr.ops, random: !!dr.random }; drill.final = applyAll(fresh(k, dr.size), dr.ops); drill.E = expected(drill.final); marked = false; drawDrill(); }
  function bankDrill(step) { var k = kind(), n = DRILLS[k].length; drillN[k] = ((drillN[k] == null ? 0 : drillN[k] + step) % n + n) % n; loadDrill(DRILLS[k][drillN[k]]); }
  function drawDrill() {
    var k = drill.kind, info = INFO[k], i, order = [], h, start = { stack: 'The stack is empty: TopOfStack = -1.', queue: 'The queue is empty: FrontPointer = 0, RearPointer = -1, NumberInQueue = 0.', cqueue: 'The queue is empty: FrontPointer = 0, RearPointer = -1, NumberInQueue = 0.', list: 'The list is empty: StartPointer = -1, FreeListPointer = 0 and every node points to the next one (the last points to -1).', tree: 'The tree is empty: RootPointer = -1, FreePointer = 0 and the free nodes are linked through LeftPointer (the last holds -1).' }[k];
    for (i = 0; i < drill.size; i++) order.push(k === 'stack' ? drill.size - 1 - i : i);
    h = '<h3><span>Exam drill: ' + info.name.toLowerCase() + '</span><span class="pill" id="adDrillN">' + (drill.random ? 'random drill' : 'drill ' + (drillN[k] + 1) + ' of ' + DRILLS[k].length) + '</span></h3>' +
      '<p style="margin:0;font-size:.9rem">A ' + info.name.toLowerCase() + ' is stored in the array <code>' + info.arr + '[0:' + (drill.size - 1) + ']</code>. ' + start + ' These operations are carried out in order' + (k === 'list' ? ' (the list is kept in ascending order)' : '') + ':</p>' +
      '<ol class="adOps" id="adDrillOps" data-ops="' + esc(JSON.stringify({ kind: k, size: drill.size, ops: drill.ops })) + '">' + drill.ops.map(function (o) { return '<li>' + OPTEXT[o[0]] + (o[1] != null ? ' ' + esc(o[1]) : '') + '</li>'; }).join('') + '</ol>' +
      '<p class="small muted" style="margin:0">Fill in the final contents of the array and the pointers. ' + (k === 'tree' ? 'Use -1 for a null pointer. Leave Data and RightPointer empty for nodes that were never used.' : k === 'list' ? 'Use -1 for a null pointer. Every node has a pointer value, including the free nodes.' : 'An element that is no longer part of the ' + (k === 'stack' ? 'stack' : 'queue') + ' may be left empty or may show its old value: both are accepted, because removing an item does not erase it.') + '</p>' +
      '<div class="adP">' + PTRS[k].map(function (p) { return '<label>' + p[1] + '<input data-k="' + p[0] + '" inputmode="text" autocomplete="off" aria-label="' + p[1] + '"></label>'; }).join('') + '</div>' +
      '<div class="lbScroll" style="max-height:none"><table class="lbTable lbMono adT"><tr><th>Index</th>' + COLS[k].map(function (c) { return '<th>' + c[1] + '</th>'; }).join('') + '</tr>' +
      order.map(function (i) { return '<tr><td class="i">' + i + '</td>' + COLS[k].map(function (c) { return '<td><input data-k="' + c[0] + i + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + c[1] + ' at index ' + i + '"></td>'; }).join('') + '</tr>'; }).join('') + '</table></div>' +
      '<div class="lbActions"><button class="btn gold sm" type="button" id="adMark">Mark my answer</button><button class="btn sm" type="button" id="adShow">Show the answers</button><button class="btn sm" type="button" id="adNextDrill">Next drill</button><button class="btn sm" type="button" id="adRandom">New random drill</button></div><div class="lbNote" id="adDrillMsg" hidden></div>';
    q('adDrill').innerHTML = h;
  }
  function markDrill() {
    var ok = 0, n = 0, wrongPtr = false;
    Array.prototype.forEach.call(q('adDrill').querySelectorAll('input[data-k]'), function (inp) {
      var e = drill.E[inp.getAttribute('data-k')], v = norm(inp.value), good = v === norm(e.v) || e.alts.some(function (a) { return norm(a) === v; });
      n++; if (good) ok++; else if (!/^d/.test(inp.getAttribute('data-k'))) wrongPtr = true;
      inp.className = good ? 'ok' : 'no';
    });
    var m = q('adDrillMsg'); m.hidden = false; m.className = 'lbNote ' + (ok === n ? 'ok' : 'bad'); marked = true;
    m.textContent = ok === n ? 'All ' + n + ' cells are correct.' : ok + ' of ' + n + ' cells are correct. The cells in red are wrong. ' + (wrongPtr ? 'Check the pointers: carry out the operations one at a time and update each pointer as you go. ' : '') + 'You can correct them and mark again, or build the same structure in the lab above to check.';
  }
  function showDrill() { Array.prototype.forEach.call(q('adDrill').querySelectorAll('input[data-k]'), function (inp) { inp.value = drill.E[inp.getAttribute('data-k')].v; inp.className = ''; }); var m = q('adDrillMsg'); m.hidden = false; m.className = 'lbNote gold'; m.textContent = 'These are the model answers. Try the next drill without looking.'; }

  function setTab(t) { abandon(); ST.tab = t; save(); show(); bankDrill(0); }
  host.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || !host.contains(b)) return;
    if (b.hasAttribute('data-tab')) setTab(b.getAttribute('data-tab'));
    else if (b.hasAttribute('data-op')) run(b.getAttribute('data-op'));
    else if (b.id === 'adNext') next(false);
    else if (b.id === 'adEnd') next(true);
    else if (b.id === 'adEmpty') { cur = null; ST.s[kind()] = fresh(kind(), INFO[kind()].size); ST.log[kind()] = []; save(); show(); }
    else if (b.id === 'adExample') { cur = null; ST.s[kind()] = example(kind()); ST.log[kind()] = []; save(); show(); }
    else if (b.id === 'adMark') markDrill();
    else if (b.id === 'adShow') showDrill();
    else if (b.id === 'adNextDrill') bankDrill(1);
    else if (b.id === 'adRandom') loadDrill(randomDrill(kind()));
  });
  q('adQ').addEventListener('change', function () { abandon(); ST.q = this.value; save(); show(); bankDrill(0); });
  q('adStep').addEventListener('change', function () { ST.step[kind()] = this.checked; save(); });
  q('adOpSel').addEventListener('change', function () { cur = null; show(); q('adOpSel').value = this.value; var v = this.value; q('adCode').innerHTML = OPS[kind()][v].code.map(function (l) { return '<span>' + (esc(l.slice(l.indexOf('|') + 1)) || ' ') + '</span>'; }).join(''); });
  q('adVal').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); var first = Object.keys(OPS[kind()])[0]; run(first); } });
  var onResize = function () { if (host.isConnected) show(); };
  window.addEventListener('resize', onResize);
  show(); bankDrill(0);
  return { stop: function () { window.removeEventListener('resize', onResize); }, reset: function () { cur = null; drillN = {}; ST = defaults(); save(); show(); bankDrill(0); } };
}

var QUESTIONS = [
  { q: 'A stack is stored in an array with a TopOfStack pointer. Describe how an item is pushed onto the stack.', marks: 3, a: 'Check whether the stack is full (TopOfStack equals the highest index). If it is, report an error (stack overflow). Otherwise add 1 to TopOfStack and store the item in the array at index TopOfStack.' },
  { q: 'Explain why a circular queue makes better use of an array than a linear queue.', marks: 3, a: 'In a linear queue both pointers only move towards the end of the array, so the elements freed at the front are never used again and the queue reports full while there is still space. In a circular queue a pointer that reaches the last index wraps round to the first, so the freed elements are reused. The queue is full only when every element holds an item.' },
  { q: 'State how a circular queue that keeps a count of its items tests for full and for empty.', marks: 2, a: 'Empty: the count (NumberInQueue) is 0. Full: the count equals the size of the array. The pointers alone cannot always tell the two cases apart, because they can be in the same relative position in both.' },
  { q: 'A linked list is stored in an array of nodes with a free list. Describe what happens to the pointers when a node in the middle of the list is deleted.', marks: 4, a: 'Search from StartPointer, keeping the pointer to the previous node, until the node is found. Copy the deleted node’s pointer into the previous node’s pointer, so the list skips the node. Then add the node to the free list: set its pointer to the value of FreeListPointer and set FreeListPointer to the index of the node.' },
  { q: 'The values 40, 25, 60, 10, 30 are inserted, in that order, into an empty ordered binary tree. State the output of an in-order traversal and explain why the order of insertion matters for searching.', marks: 3, a: 'In-order output: 10, 25, 30, 40, 60 (ascending order, whatever the order of insertion). The shape of the tree does depend on the order: these values give a balanced tree three levels deep, so a search examines at most 3 nodes. Inserting the same values in ascending order gives a tree with only right pointers, which is searched like a linked list (up to 5 nodes).' }
];
})();
