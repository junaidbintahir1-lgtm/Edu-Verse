/* EduVerse lab: testing a leaf for starch, and what photosynthesis needs (light, chlorophyll, carbon dioxide).
   The starch in each part of the leaf is modelled: destarching removes it and bright light puts it back only where
   the part has light, chlorophyll and carbon dioxide. The starch test is a set of steps the student chooses in any
   order, and each wrong order or missed step shows its real consequence. */
(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'bio-leafstarch',
  title: 'Testing a leaf for starch',
  papers: { o: 'Practical and Alternative to Practical papers' },
  aim: 'Test a leaf for starch, and use the test to show that a plant needs light, chlorophyll and carbon dioxide for photosynthesis.',
  theory: 'Photosynthesis: carbon dioxide + water → glucose + oxygen, using light energy absorbed by chlorophyll. A leaf stores some of the glucose as starch, so starch in a leaf shows that it has been photosynthesising. Iodine solution changes from orange-brown to blue-black when starch is present.',
  apparatus: ['potted plant (a variegated plant for the chlorophyll investigation)', 'dark cupboard and a bright lamp', 'black paper and paper clips', 'two conical flasks with split bungs, and soda lime', 'Bunsen burner, tripod, gauze and a beaker of water', 'boiling tube of ethanol', 'beaker of warm water and forceps', 'white tile and iodine solution'],
  method: [
    'Choose an investigation: the need for light, for chlorophyll or for carbon dioxide.',
    'Destarch the plant by keeping it in a dark cupboard for 48 hours.',
    'Set up the leaf. Light: clip black paper across a leaf. Chlorophyll: sketch the green and white areas of a variegated leaf. Carbon dioxide: seal one leaf in a flask with soda lime and another leaf in a flask without.',
    'Leave the plant in bright light for 6 hours, then pick the leaf.',
    'Starch test: dip the leaf in boiling water for about one minute. Turn the Bunsen burner off. Put the leaf in a tube of ethanol and stand the tube in the hot water until the leaf is pale. Rinse the leaf in warm water. Spread it on a white tile and cover it with iodine solution.',
    'Record the colour of each part. In the table, type whether starch is present and what the result shows.',
    'Repeat for the other two investigations, then answer the final check.'
  ],
  safety: [
    'Ethanol is flammable. Turn the Bunsen burner off before the ethanol is used, and heat the ethanol only by standing the tube in hot water.',
    'Wear eye protection, and use forceps to move the leaf in and out of the boiling water and the hot ethanol.',
    'Soda lime is corrosive. Do not touch it.',
    'Iodine solution stains skin and clothes.',
    'Destarch the plant first, so that any starch you find was made during the investigation.'
  ],
  setup: function (b) {
    var C = b.col, A = b.art, esc = window.EV.esc;
    var GREEN = [58, 150, 72], CREAM = [232, 232, 205], DULL = [46, 112, 60], DULLW = [218, 214, 184], PALE = [234, 229, 202];
    var BLUE = [27, 29, 56], BROWN = [201, 134, 48], MURK1 = [34, 52, 34], MURK0 = [52, 72, 36], TILE = '#eef0ea', DARKTXT = '#333a40';
    var INV = {
      light: { name: 'Need for light', low: 'light', setBtn: 'Clip black paper across a leaf', ctl: 'U', exp: 'C',
        parts: { U: 'Uncovered part of the leaf', C: 'Part covered by the black paper' } },
      chl: { name: 'Need for chlorophyll', low: 'chlorophyll', setBtn: 'Sketch the green and white areas', ctl: 'G', exp: 'W',
        parts: { G: 'Green part of the leaf', W: 'White part of the leaf' } },
      co2: { name: 'Need for carbon dioxide', low: 'carbon dioxide', setBtn: 'Seal two leaves in flasks', ctl: 'N', exp: 'S',
        parts: { N: 'Leaf from the flask with no soda lime', S: 'Leaf from the flask with soda lime' } }
    };
    var inv = 'light', phase = 'plant', P = null, T = null, busy = false, gen = 0;

    function mix(a, c, k) { k = Math.max(0, Math.min(1, k)); return [a[0] + (c[0] - a[0]) * k, a[1] + (c[1] - a[1]) * k, a[2] + (c[2] - a[2]) * k]; }
    function css(c, al) { return 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + (al == null ? 1 : al) + ')'; }
    function freshTest() { return { boiled: 0, pale: 0, brittle: false, iod: 0, cracked: false, bunsen: true, eth: 0, fire: 0, done: false, recorded: false, anim: null }; }
    function newPlant() {
      /* a plant from a sunny windowsill has starch in every green part */
      P = { starch: inv === 'light' ? { U: 1, C: 1 } : inv === 'chl' ? { G: 1, W: 0 } : { N: 1, S: 1 }, set: false, touched: false, where: 'bench', hDark: 0, hLight: 0, dBefore: false, lit: false, dAfter: false, destarched: false };
      T = freshTest(); phase = 'plant'; busy = false;
    }
    newPlant();

    /* ---------- the leaf ---------- */
    /* colour of one part of the leaf: p is the part key, S the state of the starch test (null for a living leaf) */
    function tint(kind, p, S) {
      var white = kind === 'chl' && p === 'W', base = white ? CREAM : GREEN, c, st, eff, target;
      if (!S) return base;
      base = mix(base, white ? DULLW : DULL, S.boiled);
      c = mix(base, PALE, S.pale);
      if (S.iod > 0) {
        st = P.starch[p] > 0.5; eff = white ? 1 : S.pale;
        target = eff >= 0.9 ? (st ? BLUE : BROWN) : mix(st ? MURK1 : MURK0, st ? BLUE : BROWN, eff * 0.5);
        c = mix(c, target, S.iod * (white || S.boiled > 0.5 ? 1 : 0.35));
      }
      return c;
    }
    function shape(g) { g.beginPath(); g.moveTo(0, 60); g.bezierCurveTo(-46, 40, -44, -30, 0, -72); g.bezierCurveTo(44, -30, 46, 40, 0, 60); g.closePath(); }
    function inner(g) { g.beginPath(); g.moveTo(0, 46); g.bezierCurveTo(-30, 34, -27, -16, -5, -44); g.bezierCurveTo(3, -52, 23, -22, 25, 6); g.bezierCurveTo(27, 28, 12, 42, 0, 46); g.closePath(); }
    /* o: { kind, part (carbon dioxide leaves), S, strip, mark, notch, bg, base (x,y is the end of the leaf stalk), cracked } */
    function leaf(g, x, y, s, rot, o) {
      var S = o.S || null, main = o.kind === 'light' ? 'U' : o.kind === 'chl' ? 'W' : o.part, cm = tint(o.kind, main, S), i, yy, w;
      var stalk = o.kind === 'chl' ? tint('chl', 'G', S) : cm;
      g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s, s); if (o.base) g.translate(0, -82);
      A.line(g, [[0, 58], [0, 82]], css(mix(stalk, [0, 0, 0], 0.25)), 3.4);
      shape(g); g.fillStyle = css(cm); g.fill();
      g.save(); shape(g); g.clip();
      if (o.kind === 'light') { g.fillStyle = css(tint('light', 'C', S)); g.fillRect(-50, -20, 100, 34); }
      if (o.kind === 'chl') { inner(g); g.fillStyle = css(tint('chl', 'G', S)); g.fill(); }
      w = css(mix(cm, [0, 0, 0], 0.3), 0.55);
      A.line(g, [[0, 58], [0, -66]], w, 1.2);
      for (i = 0; i < 5; i++) { yy = 40 - i * 20; A.line(g, [[0, yy], [30 - Math.abs(yy) * 0.25, yy - 17]], w, 0.9); A.line(g, [[0, yy], [-30 + Math.abs(yy) * 0.25, yy - 17]], w, 0.9); }
      if (o.cracked) { A.line(g, [[-40, -6], [-20, 2], [-9, -9], [5, 0], [19, -11], [40, -2]], '#3c3c36', 2.2); A.line(g, [[-36, 30], [-14, 22], [-2, 33], [14, 24], [34, 32]], '#3c3c36', 2.2); A.line(g, [[5, 0], [9, 14], [14, 24]], '#3c3c36', 1.6); }
      g.restore();
      shape(g); g.strokeStyle = css(mix(cm, [0, 0, 0], 0.42)); g.lineWidth = 1.5; g.stroke();
      if (o.mark) { A.line(g, [[-46, -20], [46, -20]], '#555c63', 1.2, [4, 4]); A.line(g, [[-46, 14], [46, 14]], '#555c63', 1.2, [4, 4]); }
      if (o.strip) { A.rect(g, -52, -20, 104, 34, '#0b0b0d', '#6a7078'); A.line(g, [[-33, -4], [-33, -27], [-27, -27], [-27, -9]], C.metal, 1.8); A.line(g, [[27, -4], [27, -27], [33, -27], [33, -9]], C.metal, 1.8); }
      if (o.notch) { g.fillStyle = o.bg || TILE; g.beginPath(); g.moveTo(44, 0); g.lineTo(24, 9); g.lineTo(44, 18); g.closePath(); g.fill(); }
      g.restore();
    }

    /* ---------- drawing: the plant ---------- */
    function lamp(g, x, y) {
      var i, a;
      A.circle(g, x, y, 13, C.gold);
      for (i = 0; i < 10; i++) { a = i * Math.PI / 5; A.line(g, [[x + 18 * Math.cos(a), y + 18 * Math.sin(a)], [x + 27 * Math.cos(a), y + 27 * Math.sin(a)]], C.gold, 2); }
      A.label(g, 'bright light', x, y + 42, { align: 'center', size: 11, color: C.gold });
    }
    function pot(g, x) {
      g.save(); g.fillStyle = '#9a5a3a'; g.beginPath(); g.moveTo(x - 30, 312); g.lineTo(x + 30, 312); g.lineTo(x + 21, 380); g.lineTo(x - 21, 380); g.closePath(); g.fill(); g.restore();
      A.rect(g, x - 35, 304, 70, 11, '#b06a45', null, 3);
    }
    function drawPlant(g) {
      var dark = P.where === 'dark', lit = P.where === 'light', stem = css(mix(GREEN, [0, 0, 0], 0.2)), i, lv, k;
      A.line(g, [[14, 380], [626, 380]], C.faint, 1.5);
      if (inv === 'co2') {
        if (dark) A.rect(g, 28, 26, 584, 356, '#0b0d12', C.wood, 6);
        pot(g, 320);
        A.line(g, [[320, 306], [320, 112]], stem, 4);
        A.line(g, [[320, 235], [182, 235]], stem, 2.6); A.line(g, [[320, 235], [458, 235]], stem, 2.6);
        leaf(g, 320, 170, 0.3, -1.05, { kind: 'co2', part: 'N', base: true }); leaf(g, 320, 150, 0.3, 1.05, { kind: 'co2', part: 'N', base: true }); leaf(g, 320, 114, 0.3, 0.05, { kind: 'co2', part: 'N', base: true });
        leaf(g, 182, 235, 0.5, -Math.PI / 2, { kind: 'co2', part: 'S', base: true });
        leaf(g, 458, 235, 0.5, Math.PI / 2, { kind: 'co2', part: 'N', base: true });
        if (P.set) {
          A.rect(g, 104, 301, 66, 79, 'rgba(138,106,69,.5)', null, 3); A.rect(g, 470, 301, 66, 79, 'rgba(138,106,69,.5)', null, 3);
          g.save(); g.translate(150, 235); g.rotate(Math.PI / 2); A.flask(g, -65, -85, 130, 170); g.restore();
          g.save(); g.translate(490, 235); g.rotate(-Math.PI / 2); A.flask(g, -65, -85, 130, 170); g.restore();
          A.rect(g, 229, 214, 11, 42, C.wood, null, 3); A.rect(g, 400, 214, 11, 42, C.wood, null, 3);
          for (k = 0; k < 9; k++) A.circle(g, 76 + k * 7, 291 - k * 2.6 - (k % 2) * 3, 3.6, '#e9dfe8', 'rgba(0,0,0,.3)');
          A.label(g, 'flask with soda lime:\nabsorbs carbon dioxide', 150, 128, { align: 'center', size: 11, color: C.ink });
          A.label(g, 'flask with no soda lime:\nthe control', 490, 128, { align: 'center', size: 11, color: C.ink });
          A.leader(g, 'soda lime', 60, 332, 92, 292, { size: 11 });
          A.label(g, 'bung', 234, 202, { align: 'center', size: 10 }); A.label(g, 'bung', 406, 202, { align: 'center', size: 10 });
        } else A.label(g, 'two leaves on the same plant', 320, 398, { align: 'center', size: 11 });
        if (dark) { A.rect(g, 29, 27, 582, 354, 'rgba(0,0,0,.5)'); A.label(g, 'dark cupboard', 320, 44, { align: 'center', color: C.wood, bold: true }); }
        if (lit) lamp(g, 320, 52);
        if (!dark && P.set) A.label(g, 'both leaves stay on the plant', 320, 398, { align: 'center', size: 11 });
        return;
      }
      if (dark) A.rect(g, 52, 40, 236, 342, '#0b0d12', C.wood, 6);
      pot(g, 170);
      A.line(g, [[170, 306], [170, 118]], stem, 4);
      lv = [[264, -1.2], [236, 1.15], [202, -1.05], [172, 1.0], [120, 0.08]];
      for (i = 0; i < lv.length; i++) leaf(g, 170, lv[i][0], 0.36, lv[i][1], { kind: inv, base: true, strip: i === 1 && P.set && inv === 'light' });
      A.label(g, inv === 'chl' ? 'variegated plant' : 'potted plant', 170, 398, { align: 'center', size: 11 });
      if (dark) { A.rect(g, 53, 41, 234, 340, 'rgba(0,0,0,.5)'); A.label(g, 'dark cupboard', 170, 56, { align: 'center', color: C.wood, bold: true }); }
      if (lit) lamp(g, 92, 74);
      /* the leaf, close up */
      A.line(g, [[198, 222], [330, 196]], C.faint, 1, [3, 4]);
      A.circle(g, 458, 196, 130, 'rgba(255,255,255,.035)', C.rim);
      A.label(g, 'The leaf, close up', 458, 46, { align: 'center', size: 11 });
      leaf(g, 458, 200, 1.28, 0.2, { kind: inv, strip: P.set && inv === 'light' });
      if (inv === 'light') A.label(g, P.set ? 'black paper clipped across the leaf,\ncovering both surfaces' : 'a green leaf, still on the plant', 458, 346, { align: 'center', size: 11, color: C.ink });
      else {
        A.leader(g, 'white part', 548, 118, 499, 168, { size: 11, color: C.ink }); A.leader(g, 'green part', 548, 282, 466, 212, { size: 11, color: C.ink });
        A.label(g, 'green: has chlorophyll. White: no chlorophyll.', 458, 346, { align: 'center', size: 11, color: C.ink });
        if (P.set) { A.rect(g, 306, 286, 70, 88, TILE, null, 4); leaf(g, 341, 322, 0.36, 0, { kind: 'chl' }); A.label(g, 'your sketch', 341, 364, { align: 'center', size: 10, color: DARKTXT }); }
      }
    }

    /* ---------- drawing: the starch test ---------- */
    function ease(a) { a = Math.max(0, Math.min(1, a)); return a * a * (3 - 2 * a); }
    function lerp(p, q, a, lift) { return { x: p.x + (q.x - p.x) * a, y: p.y + (q.y - p.y) * a - (lift || 0) * Math.sin(Math.PI * a), s: p.s == null ? 1 : p.s + (q.s - p.s) * a }; }
    function tubeAt() {
      var an = T.anim, R = { x: 222, y: 268 }, B = { x: 108, y: 188 }, F = { x: 168, y: 232 }, k, a;
      if (!an) return R; k = an.k;
      if (an.kind === 'eth') { a = k < 0.15 ? 0 : k < 0.3 ? (k - 0.15) / 0.15 : k < 0.8 ? 1 : k < 0.9 ? (0.9 - k) / 0.1 : 0; return lerp(R, B, ease(a), 60); }
      if (an.kind === 'fire2') { a = k < 0.2 ? k / 0.2 : k < 0.85 ? 1 : (1 - k) / 0.15; return lerp(R, B, ease(a), 60); }
      if (an.kind === 'fire1') { a = k < 0.2 ? k / 0.2 : k < 0.85 ? 1 : (1 - k) / 0.15; return lerp(R, F, ease(a), 20); }
      return R;
    }
    function leafAt(home, off) {
      var an = T.anim, k, a, tp;
      if (!an) return home; k = an.k;
      if (an.kind === 'boil') { a = k < 0.22 ? k / 0.22 : k > 0.78 ? (1 - k) / 0.22 : 1; return lerp(home, { x: 120 + off, y: 258, s: 0.34 }, ease(a), 90); }
      if (an.kind === 'rinse') { a = k < 0.22 ? k / 0.22 : k > 0.78 ? (1 - k) / 0.22 : 1; return lerp(home, { x: 334 + off, y: 336, s: 0.34 }, ease(a), 60); }
      if (an.kind === 'eth') { tp = tubeAt(); a = k < 0.15 ? k / 0.15 : k > 0.9 ? (1 - k) / 0.1 : 1; return lerp(home, { x: tp.x + 12 + off * 0.25, y: tp.y + 62, s: 0.2 }, ease(a), k < 0.15 || k > 0.9 ? 70 : 0); }
      return home;
    }
    function flames(g, x, y, t) {
      var j, h; g.save();
      for (j = 0; j < 3; j++) { h = (j === 1 ? 44 : 30) + 9 * Math.sin(t * 14 + j * 2.1); g.fillStyle = j === 1 ? 'rgba(255,214,90,.95)' : 'rgba(255,120,40,.88)'; g.beginPath(); g.moveTo(x + (j - 1) * 8 - 7, y); g.quadraticCurveTo(x + (j - 1) * 8, y - h, x + (j - 1) * 8 + 7, y); g.closePath(); g.fill(); }
      g.restore();
    }
    function drawTest(g, t) {
      var an = T.anim, kind = an ? an.kind : '', k = an ? an.k : 0, tp = tubeAt(), leaves, i, p, lf, inTube = kind === 'eth' && k > 0.14 && k < 0.91, dx, dk;
      leaves = inv === 'co2' ? [{ part: 'N', x: 466, y: 240, s: 0.68, off: -9 }, { part: 'S', x: 566, y: 240, s: 0.68, off: 9 }] : [{ part: null, x: 516, y: 240, s: 1, off: 0 }];
      A.line(g, [[14, 372], [626, 372]], C.faint, 1.5);
      /* white tile */
      A.rect(g, 408, 134, 216, 226, TILE, null, 6);
      A.label(g, 'white tile, seen from above', 516, 388, { align: 'center', size: 11 });
      A.rect(g, 424, 341, 12, 10, css(BLUE)); A.label(g, 'blue-black', 440, 346, { size: 10, color: DARKTXT });
      A.rect(g, 520, 341, 12, 10, css(BROWN)); A.label(g, 'orange-brown', 536, 346, { size: 10, color: DARKTXT });
      if (inv === 'co2') { A.label(g, 'no soda lime', 466, 312, { align: 'center', size: 10, color: DARKTXT }); A.label(g, 'soda lime\n(notch cut)', 566, 312, { align: 'center', size: 10, color: DARKTXT }); }
      if (inv === 'light') A.label(g, 'the paper\ncovered the\npart between\nthe dotted\nlines', 414, 160, { size: 10, color: DARKTXT });
      if (inv === 'chl') { leaf(g, 438, 180, 0.3, 0, { kind: 'chl' }); A.label(g, 'your sketch', 438, 214, { align: 'center', size: 10, color: DARKTXT }); }
      /* Bunsen burner, tripod, gauze and the beaker of water */
      A.bunsen(g, 120, 372, { on: T.bunsen, size: 0.8 });
      A.line(g, [[82, 372], [92, 291]], C.metal, 2.5); A.line(g, [[158, 372], [148, 291]], C.metal, 2.5); A.line(g, [[74, 291], [166, 291]], C.metal, 3);
      A.beaker(g, 84, 212, 72, 78, { level: 0.72, liquid: C.water });
      if (T.bunsen) A.bubbles(g, 90, 238, 60, 48, 9, t);
      A.label(g, T.bunsen ? 'boiling water' : 'hot water', 120, 160, { align: 'center', size: 11, color: C.ink });
      A.label(g, 'Bunsen burner: ' + (T.bunsen ? 'ON' : 'OFF'), 120, 388, { align: 'center', size: 11, color: T.bunsen ? C.blue : C.dim, bold: true });
      /* rack, tube of ethanol, beaker of warm water */
      A.rect(g, 204, 364, 60, 8, C.wood, null, 2); A.rect(g, 204, 306, 60, 6, C.wood, null, 2); A.line(g, [[208, 312], [208, 364]], C.wood, 3); A.line(g, [[260, 312], [260, 364]], C.wood, 3);
      A.label(g, 'ethanol', 234, 388, { align: 'center', size: 11 });
      A.beaker(g, 298, 296, 72, 72, { level: 0.7, liquid: C.water });
      A.label(g, 'warm water', 334, 388, { align: 'center', size: 11 });
      /* iodine bottle and dropper */
      A.rect(g, 582, 62, 26, 40, 'rgba(160,95,30,.85)', C.glass, 4); A.rect(g, 589, 52, 12, 10, C.dark, C.glass);
      A.label(g, 'iodine\nsolution', 576, 74, { align: 'right', size: 11 });
      if (kind === 'iod') {
        dk = k < 0.15 ? k / 0.15 : k > 0.75 ? Math.max(0, (0.9 - k) / 0.15) : 1; dx = 516 + (inv === 'co2' ? 50 * Math.sin(k * 13) : 12 * Math.sin(k * 13));
        p = lerp({ x: 595, y: 40 }, { x: dx, y: 150 }, ease(dk));
        A.line(g, [[p.x, p.y - 26], [p.x, p.y]], C.glass, 4); A.circle(g, p.x, p.y - 32, 7, '#30363d', C.glass);
        if (k > 0.15 && k < 0.75) A.drop(g, p.x, p.y + 12 + ((k * 9) % 1) * 60, 'rgba(190,110,30,.95)');
      } else { A.line(g, [[595, 30], [595, 54]], C.glass, 4); A.circle(g, 595, 24, 7, '#30363d', C.glass); }
      /* the leaf in the tube is drawn first, so that the glass and the ethanol are in front of it */
      function one(lf) {
        p = leafAt(lf, lf.off);
        leaf(g, p.x, p.y, p.s, 0, { kind: inv, part: lf.part, S: T, mark: inv === 'light' && p.s > 0.6, notch: lf.part === 'S' && p.s > 0.6, cracked: T.cracked });
      }
      if (inTube) for (i = 0; i < leaves.length; i++) one(leaves[i]);
      A.tube(g, tp.x, tp.y, 24, 96, { level: 0.6, liquid: css(mix([215, 232, 250], [70, 170, 84], T.eth), 0.28 + 0.4 * T.eth) });
      if (!inTube) for (i = 0; i < leaves.length; i++) one(leaves[i]);
      if ((kind === 'fire1' || kind === 'fire2') && k > 0.22 && k < 0.85) {
        flames(g, tp.x + 12, tp.y + 2, t);
        A.rect(g, 180, 30, 280, 44, 'rgba(60,10,10,.9)', C.bad, 8);
        A.label(g, 'FIRE: the ethanol vapour is alight', 320, 52, { align: 'center', color: C.bad, bold: true, size: 14 });
      }
      A.label(g, inv === 'co2' ? 'The leaves now:' : 'The leaf now:', 20, 26, { size: 12 });
      A.label(g, T.iod >= 1 ? (T.pale < 0.9 ? 'stained with iodine, but still green' : 'stained with iodine') : T.pale > 0.9 ? (T.brittle ? 'pale and brittle' : 'pale and soft') : T.pale > 0 ? 'still mostly green' : T.boiled > 0.5 ? 'limp: the cells have been killed' : 'fresh and green', 20, 46, { size: 13, color: C.ink, bold: true });
    }

    b.stageSize(640, 420);
    var rDark = b.readout('Lab clock: time in the dark'), rLight = b.readout('Lab clock: time in bright light');
    function clocks() { rDark.set(Math.round(P.hDark) + ' h'); rLight.set(Math.round(P.hLight) + ' h'); }
    var cInv = b.control({ id: 'inv', label: 'Investigation', type: 'select', value: 'light', options: [['light', 'Need for light'], ['chl', 'Need for chlorophyll'], ['co2', 'Need for carbon dioxide']],
      onChange: function (v) { if (busy || phase !== 'plant' || P.touched) { cInv.set(inv); return; } inv = v; newPlant(); clocks(); ui(); intro(); } });
    b.draw(function (g, t) { if (phase === 'plant') drawPlant(g); else drawTest(g, t); });

    /* run one animated step: fn(k) with k from 0 to 1, then done() */
    function run(ms, fn, done) {
      var g0 = gen; busy = true; ui();
      b.tween(ms, function (k) { if (g0 === gen) fn(k); }, function () { if (g0 !== gen) return; busy = false; if (T) T.anim = null; done(); ui(); b.redraw(); });
    }
    function intro() {
      b.note(inv === 'light' ? 'Need for light: part of one leaf will be covered with black paper. The plant on the bench has been on a sunny windowsill.'
        : inv === 'chl' ? 'Need for chlorophyll: this plant has variegated leaves. The green parts contain chlorophyll and the white parts do not. The plant has been on a sunny windowsill.'
        : 'Need for carbon dioxide: one leaf will be kept in air with no carbon dioxide and compared with a control leaf. The plant has been on a sunny windowsill.');
    }

    /* ---------- step 1: the plant ---------- */
    var bDest = b.action('Destarch: 48 hours in a dark cupboard', function () {
      if (busy || phase !== 'plant') return;
      P.touched = true; P.where = 'dark'; P.hDark = 0; b.note('The plant is in a dark cupboard. The lab clock is running fast.');
      run(4000, function (k) { P.hDark = 48 * k; clocks(); }, function () {
        var p; for (p in P.starch) P.starch[p] = 0;
        P.destarched = true; if (P.lit) P.dAfter = true; P.where = 'bench'; P.hDark = 48; clocks();
        b.note('The plant has been in the dark for 48 hours. It could not photosynthesise, so it has used up the starch that was stored in its leaves. The plant is now destarched.', 'ok');
      });
    }, { id: 'destarch' });
    var bSet = b.action(INV.light.setBtn, function () {
      if (busy || phase !== 'plant' || P.set) return;
      P.touched = true; P.set = true;
      b.note(inv === 'light' ? 'A strip of black paper is clipped across one leaf, covering both surfaces, so no light reaches that part. The rest of the same leaf is the control.'
        : inv === 'chl' ? 'You have sketched the leaf. After the chlorophyll has been removed you cannot see which parts were green, so the sketch is your record. The green part is the control.'
        : 'One leaf is sealed in a flask with soda lime, which absorbs the carbon dioxide from the air in the flask. A second leaf is sealed in a flask with no soda lime: this is the control. Both leaves stay on the plant.');
    }, { id: 'setleaf' });
    var bLight = b.action('Leave in bright light for 6 hours', function () {
      if (busy || phase !== 'plant') return;
      if (!P.set) { b.note('Set up the leaf first: ' + (inv === 'light' ? 'clip the black paper across it.' : inv === 'chl' ? 'sketch its green and white areas.' : 'seal the two leaves in their flasks.'), 'gold'); return; }
      P.touched = true; P.where = 'light'; P.hLight = 0; P.dBefore = P.destarched; b.note('The plant is in bright light. The lab clock is running fast.');
      run(2600, function (k) { P.hLight = 6 * k; clocks(); }, function () {
        /* starch is made only where there is light, chlorophyll and carbon dioxide */
        if (inv === 'light') P.starch.U = 1; else if (inv === 'chl') P.starch.G = 1; else P.starch.N = 1;
        P.lit = true; P.dAfter = false; P.hLight = 6; clocks();
        b.note('The plant has had 6 hours of bright light. Now pick the leaf and test it for starch.', 'ok');
      });
    }, { id: 'light' });
    var bPick = b.action('Pick the leaf and test it for starch', function () {
      if (busy || phase !== 'plant') return;
      if (!P.set) { b.note('Set up the leaf before you test it: ' + (inv === 'light' ? 'clip the black paper across it.' : inv === 'chl' ? 'sketch its green and white areas.' : 'seal the two leaves in their flasks.'), 'gold'); return; }
      P.touched = true; phase = 'test'; T = freshTest(); b.animate(true);
      b.note((inv === 'light' ? 'The black paper has been taken off and the leaf is on the white tile. '
        : inv === 'chl' ? 'The variegated leaf is on the white tile, with your sketch beside it. '
        : 'Both leaves are on the white tile. A small notch has been cut in the leaf from the soda lime flask, so that the two leaves can be told apart. ')
        + 'The water in the beaker is boiling. Now choose the steps of the starch test, one at a time, in the correct order.');
    }, { gold: true, id: 'pick' });

    /* ---------- step 2: the starch test ---------- */
    var word = function () { return inv === 'co2' ? 'leaves' : 'leaf'; };
    var bIod = b.action('Add iodine solution to the leaf', function () {
      if (busy || T.done) return;
      if (T.brittle) T.cracked = true;
      T.anim = { kind: 'iod', k: 0 };
      run(3200, function (k) { T.anim.k = k; T.iod = Math.max(0, Math.min(1, (k - 0.25) / 0.6)); }, function () {
        T.iod = 1; T.done = true;
        var hidden = T.pale < 0.9;
        if (hidden && T.pale === 0) b.note('The ' + word() + ' still contain' + (inv === 'co2' ? '' : 's') + ' chlorophyll, so the colour of the iodine is hidden by the green. You cannot tell blue-black from orange-brown. The chlorophyll must be removed with hot ethanol before the iodine is added. Record the result, then try again with a fresh plant.', 'bad');
        else if (hidden) b.note('The colours are not clear. The leaf was not dipped in boiling water, so the ethanol could not remove the chlorophyll and the iodine cannot get into the cells. Record the result, then try again with a fresh plant.', 'bad');
        else if (T.cracked) b.note('The ' + word() + ' cracked on the tile. Ethanol makes a leaf brittle, so it must be rinsed in warm water to soften it before it is spread out. The colours can still be seen: record the result.', 'gold');
        else b.note('The iodine solution has soaked into the ' + word() + '. Look at the colour of each part, then record the result.', 'ok');
      });
    }, { id: 'iodine' });
    var bEth = b.action('Put the leaf in ethanol in the hot water', function () {
      if (busy || T.done) return;
      if (T.bunsen) { fire('fire2', 'Fire hazard. Ethanol is flammable, and you brought it next to a lit Bunsen burner: the ethanol vapour caught fire. The Bunsen burner must be turned off before the ethanol is used.'); return; }
      if (T.pale > 0.9) { b.note('The chlorophyll has already been removed from the ' + word() + '.'); return; }
      var from = T.pale, to = T.boiled > 0.5 ? 1 : Math.max(from, 0.3), e0 = T.eth, e1 = Math.max(e0, T.boiled > 0.5 ? 1 : 0.25);
      T.anim = { kind: 'eth', k: 0 };
      run(4600, function (k) { var a = Math.max(0, Math.min(1, (k - 0.32) / 0.46)); T.anim.k = k; T.pale = from + (to - from) * a; T.eth = e0 + (e1 - e0) * a; }, function () {
        T.pale = to; T.eth = e1;
        if (T.boiled > 0.5) { T.brittle = true; b.note('The ethanol boiled in the hot water and dissolved the chlorophyll. The ethanol is now green, and the ' + word() + (inv === 'co2' ? ' are' : ' is') + ' pale and brittle.', 'ok'); }
        else b.note('The ' + word() + (inv === 'co2' ? ' have' : ' has') + ' lost very little green colour. The leaf was not dipped in boiling water first, so its cells are still alive with their membranes intact, and the ethanol cannot get in to dissolve the chlorophyll.', 'gold');
      });
    }, { id: 'ethanol' });
    var bRinse = b.action('Rinse the leaf in warm water', function () {
      if (busy || T.done) return;
      T.anim = { kind: 'rinse', k: 0 };
      run(2400, function (k) { T.anim.k = k; }, function () {
        if (T.brittle) { T.brittle = false; b.note('The warm water has softened the ' + word() + ', so ' + (inv === 'co2' ? 'they' : 'it') + ' can be spread out flat without breaking.', 'ok'); }
        else b.note('Rinsing has changed nothing, because the leaf was not brittle. The rinse is needed after the ethanol.');
      });
    }, { id: 'rinse' });
    var bFlame = b.action('Heat the ethanol over the Bunsen flame', function () {
      if (busy || T.done) return;
      if (!T.bunsen) { b.note('The Bunsen burner is off, and it must stay off. Ethanol is flammable, so it is never heated with a flame. Stand the tube in the hot water instead.', 'gold'); return; }
      fire('fire1', 'Fire hazard. Ethanol is flammable: heating it with a flame set the vapour alight. Ethanol is heated only by standing the tube in hot water, with the Bunsen burner turned off.');
    }, { id: 'flame' });
    var bBoil = b.action('Dip the leaf in boiling water', function () {
      if (busy || T.done) return;
      if (T.boiled > 0.5 && T.pale < 0.9) { b.note('The ' + word() + (inv === 'co2' ? ' have' : ' has') + ' already been killed in the boiling water. Dipping again changes nothing.'); return; }
      var was = T.boiled;
      T.anim = { kind: 'boil', k: 0 };
      run(2800, function (k) { T.anim.k = k; if (was < 0.5) T.boiled = Math.max(0, Math.min(1, (k - 0.25) / 0.45)); }, function () {
        if (was > 0.5) { if (T.brittle) { T.brittle = false; b.note('The hot water has softened the brittle ' + word() + '.', 'ok'); } else b.note('Dipping again has changed nothing.'); return; }
        T.boiled = 1;
        b.note('The ' + word() + (inv === 'co2' ? ' have' : ' has') + ' been in ' + (T.bunsen ? 'boiling' : 'very hot') + ' water for one minute and ' + (inv === 'co2' ? 'are' : 'is') + ' now limp. The heat has killed the cells and broken down their membranes, so ethanol and iodine solution can get in.', 'ok');
      });
    }, { id: 'boil' });
    var bOff = b.action('Turn the Bunsen burner off', function () {
      if (busy || !T.bunsen) return;
      T.bunsen = false; b.animate(false);
      b.note('The Bunsen burner is off. The water in the beaker stays hot for several minutes.', 'ok');
    }, { id: 'off' });
    function fire(kind, msg) {
      T.fire++; T.anim = { kind: kind, k: 0 }; b.note(msg, 'bad');
      run(3000, function (k) { T.anim.k = k; }, function () {});
    }
    var bRec = b.action('Record the result', function () {
      if (busy || !T.done || T.recorded) return;
      var I = INV[inv], n = 0, keys = [I.ctl, I.exp], vals = {}, code, unread = false;
      b.rows().forEach(function (r) { if (+r.tid > n) n = +r.tid; });
      keys.forEach(function (p) {
        var white = inv === 'chl' && p === 'W', ok = white || T.pale > 0.9;
        if (!ok) unread = true;
        vals[p] = ok ? (P.starch[p] > 0.5 ? 1 : 0) : -1;
      });
      if (unread) code = T.pale > 0 && T.boiled < 0.5 ? 'noboil' : 'noeth';
      else if (vals[I.ctl] === 1 && vals[I.exp] === 1) code = 'nodestarch';
      else if (vals[I.ctl] === 0) code = P.dAfter ? 'dafter' : 'nolight';
      else code = P.dBefore ? 'ok' : 'oknd';
      keys.forEach(function (p) {
        b.record({ inv: I.name, part: I.parts[p] + (p === I.ctl ? ' (control)' : ''), col: vals[p] === 1 ? 'blue-black' : vals[p] === 0 ? 'orange-brown' : T.pale > 0 ? 'patchy green: not clear' : 'dark green: colour hidden',
          st: '', con: '', tid: n + 1, k: inv, role: p === I.ctl ? 'ctl' : 'exp', truth: vals[p], code: code, fire: T.fire, crack: T.cracked ? 1 : 0 });
      });
      T.recorded = true;
      b.note('The result is in the table. Now type "yes" or "no" in the "Starch present?" column for each part, then type your conclusion. Use a fresh plant for the next investigation.', 'ok');
    }, { gold: true, id: 'record' });
    var bNew = b.action('Use a fresh plant', function () {
      gen++; b.animate(false); newPlant(); clocks(); ui(); intro();
    }, { id: 'new' });

    function ui() {
      var plant = phase === 'plant', lock = busy || T.done;
      [bDest, bSet, bLight, bPick].forEach(function (x) { x.hidden = !plant; x.disabled = busy; });
      [bIod, bEth, bRinse, bFlame, bBoil, bOff, bRec].forEach(function (x) { x.hidden = plant; x.disabled = lock; });
      bSet.textContent = INV[inv].setBtn; bSet.disabled = busy || P.set;
      bOff.disabled = lock || !T.bunsen;
      bRec.disabled = busy || !T.done || T.recorded;
      bNew.disabled = false;
      cInv.disable(busy || !plant || P.touched);
    }

    /* ---------- results ---------- */
    b.table({ columns: [
      { id: 'inv', head: 'Investigation', text: true },
      { id: 'part', head: 'Part of leaf', text: true },
      { id: 'col', head: 'Colour with iodine', text: true },
      { id: 'st', head: 'Starch present?', edit: true, placeholder: 'yes or no' },
      { id: 'con', head: 'Conclusion', edit: true, placeholder: 'what does this show?' }
    ], empty: 'No results yet. Set up a plant, test the leaf for starch, then record the result.' });

    function yesNo(s) {
      s = String(s == null ? '' : s).toLowerCase().trim();
      if (!s) return null;
      if (/^n|\bno\b|\bnot\b|absent|none/.test(s)) return 0;
      if (/^y|present|starch|true/.test(s)) return 1;
      return -1;
    }
    var MODEL = {
      light: 'The covered part had chlorophyll and carbon dioxide but no light, and it made no starch. The uncovered part of the same leaf did make starch. So <b>light is needed for photosynthesis</b>.',
      chl: 'The white part had light and carbon dioxide but no chlorophyll, and it made no starch. The green part of the same leaf did make starch. So <b>chlorophyll is needed for photosynthesis</b>.',
      co2: 'The leaf in the flask with soda lime had light and chlorophyll but no carbon dioxide, and it made no starch. The control leaf did make starch. So <b>carbon dioxide is needed for photosynthesis</b>.'
    };
    b.conclusion(function (rows) {
      var tests = {}, order = [], h = '', valid = {};
      rows.forEach(function (r) { if (!INV[r.k] || !r.tid) return; if (!tests[r.tid]) { tests[r.tid] = { k: r.k, code: r.code, fire: +r.fire || 0, crack: +r.crack, rows: [] }; order.push(r.tid); } tests[r.tid].rows.push(r); });
      if (!order.length) return '<span class="muted">Record the result of a starch test. Then type whether starch is present in each part, and your conclusion, in the table. Feedback on your results appears here.</span>';
      order.forEach(function (id, i) {
        var t = tests[id], I = INV[t.k], s = '<b>Test ' + (i + 1) + ': ' + I.name.toLowerCase() + '.</b> ', blank = 0, wrong = [], typed = false;
        if (t.code === 'noeth') s += 'The colours could not be read. The chlorophyll was not removed, so the green hid the colour of the iodine. Repeat the test and put the leaf in hot ethanol after the boiling water.';
        else if (t.code === 'noboil') s += 'The colours could not be read. The leaf was not dipped in boiling water first, so the ethanol and the iodine could not get into its cells. Repeat the test, starting with the boiling water.';
        else if (t.code === 'nodestarch') s += 'Both parts went blue-black, so the test shows nothing about ' + I.low + '. The plant was not destarched, so the starch it made before the investigation was still in the leaf. Keep a fresh plant in the dark for 48 hours first, then repeat.';
        else if (t.code === 'nolight') s += 'No part went blue-black, so there is nothing to compare. The destarched plant was not left in bright light before the leaf was tested, so it could not make any starch. Leave a fresh plant in bright light for 6 hours after you have set up the leaf.';
        else if (t.code === 'dafter') s += 'No part went blue-black, so there is nothing to compare. The plant was put back in the dark after its time in the light, and it used up the starch it had made. Destarch first, then give the plant light, then test the leaf.';
        else {
          t.rows.forEach(function (r) { var a = yesNo(r.st); if (a === null) blank++; else if (a !== +r.truth) wrong.push(r.part); if (String(r.con || '').trim().length >= 8) typed = true; });
          if (blank) s += 'Look at the colour of each part and type "yes" or "no" in the "Starch present?" column.';
          else if (wrong.length) s += 'Check your answer for: ' + wrong.map(function (x) { return esc(String(x).toLowerCase()); }).join('; ') + '. Blue-black shows that starch is present. Orange-brown is the colour of the iodine itself and shows that there is no starch.';
          else if (!typed) s += 'Your "Starch present?" answers are correct. Now type your conclusion in the table: what does the difference between the two parts show?';
          else {
            s += 'Your "Starch present?" answers are correct. Compare your conclusion with this one. ' + MODEL[t.k]; valid[t.k] = 1;
            if (t.code === 'oknd') s += ' You did not destarch this plant. The result looks the same here, because the white parts never contained starch, but without destarching you cannot be sure that the starch was made during your investigation.';
          }
        }
        if (t.fire) s += ' <b>Safety:</b> in this test the ethanol was brought near a flame' + (t.fire > 1 ? ' ' + t.fire + ' times' : '') + '. In a real laboratory this can start a fire.';
        if (t.crack && t.code !== 'noeth' && t.code !== 'noboil') s += ' The leaf cracked because it was not rinsed in warm water after the ethanol.';
        h += (i ? '<br><br>' : '') + s;
      });
      if (valid.light && valid.chl && valid.co2) h += '<br><br><b>Overall:</b> your three investigations show that a leaf makes starch only when it has light, chlorophyll and carbon dioxide. All three are needed for photosynthesis.';
      else if (valid.light || valid.chl || valid.co2) h += '<br><br>Still to do: ' + ['light', 'chl', 'co2'].filter(function (k) { return !valid[k]; }).map(function (k) { return 'the ' + INV[k].name.toLowerCase(); }).join(', ') + '.';
      return h;
    });

    /* ---------- final check ---------- */
    var QZ = [
      { q: 'A destarched leaf has black paper clipped across it and is left in bright light. Only the uncovered parts go blue-black with iodine. What does this show?',
        opts: ['Chlorophyll is needed for photosynthesis', 'Light is needed for photosynthesis', 'Black paper takes starch out of a leaf', 'Carbon dioxide is needed for photosynthesis'], ans: 1,
        why: 'The covered part had chlorophyll and carbon dioxide. The only thing it lacked was light, and it made no starch.' },
      { q: 'A destarched variegated leaf is left in bright light. Only the parts that were green go blue-black. What does this show?',
        opts: ['Chlorophyll is needed for photosynthesis', 'Light is needed for photosynthesis', 'White parts of a leaf store the most starch', 'Ethanol removes starch from the white parts'], ans: 0,
        why: 'The white parts had light and carbon dioxide. The only thing they lacked was chlorophyll, and they made no starch.' },
      { q: 'Two destarched leaves are left in bright light, one in a flask with soda lime and one in a flask without. Only the leaf without soda lime goes blue-black. What does this show?',
        opts: ['Oxygen is needed for photosynthesis', 'Light is needed for photosynthesis', 'Carbon dioxide is needed for photosynthesis', 'Soda lime turns starch into sugar'], ans: 2,
        why: 'Soda lime absorbs carbon dioxide. That leaf had light and chlorophyll but no carbon dioxide, and it made no starch.' },
      { q: 'A student forgets to destarch the plant before the light investigation. What will the starch test show?',
        opts: ['No part of the leaf goes blue-black', 'Only the covered part goes blue-black', 'The whole leaf goes blue-black, so nothing can be concluded', 'The leaf stays green'], ans: 2,
        why: 'Starch made before the investigation is still in the covered part, so both parts go blue-black and the effect of the black paper cannot be seen.' }
    ];
    var quiz = b.panel('Final check: what does each investigation show?');
    function drawQuiz() {
      quiz.innerHTML = QZ.map(function (x, i) {
        return '<div style="display:grid;gap:6px"><p style="margin:0;font-size:.88rem"><b>' + (i + 1) + '.</b> ' + esc(x.q) + '</p>' + x.opts.map(function (o, j) { return '<label class="lbCheck"><input type="radio" name="lsq' + i + '" value="' + j + '"> <span>' + esc(o) + '</span></label>'; }).join('') + '<div class="lbNote" data-fb="' + i + '" hidden></div></div>';
      }).join('') + '<div class="lbActions"><button type="button" class="btn sm gold" id="lb-quiz">Check my answers</button><span class="small muted" id="lb-quizscore"></span></div>';
      quiz.querySelector('#lb-quiz').addEventListener('click', function () {
        var score = 0, done = 0;
        QZ.forEach(function (x, i) {
          var sel = quiz.querySelector('input[name="lsq' + i + '"]:checked'), fb = quiz.querySelector('[data-fb="' + i + '"]'), ok;
          fb.hidden = false;
          if (!sel) { fb.className = 'lbNote'; fb.textContent = 'Choose an answer.'; return; }
          done++; ok = parseInt(sel.value, 10) === x.ans; if (ok) score++;
          fb.className = 'lbNote ' + (ok ? 'ok' : 'bad'); fb.textContent = ok ? 'Correct. ' + x.why : 'Not this one. Think about the one thing the test part lacked, then try again.';
        });
        quiz.querySelector('#lb-quizscore').textContent = done === QZ.length ? 'Score: ' + score + ' out of ' + QZ.length : '';
      });
    }
    drawQuiz();

    b.questions([
      { q: 'Explain why the plant is destarched before the investigation, and describe how this is done.', a: 'The plant is kept in the dark for 48 hours. It cannot photosynthesise, so it uses up the starch stored in its leaves. Any starch found at the end must then have been made during the investigation. Without destarching, every green part would go blue-black and no conclusion could be made.', marks: 3 },
      { q: 'Why is the leaf put in hot ethanol before the iodine solution is added?', a: 'Ethanol dissolves the chlorophyll, so the leaf loses its green colour and becomes pale. The colour of the iodine can then be seen clearly. In a green leaf the colour change would be hidden.', marks: 2 },
      { q: 'Why is the tube of ethanol heated in a beaker of hot water and not with a Bunsen flame?', a: 'Ethanol is flammable and its vapour catches fire easily. Hot water heats it safely once the Bunsen burner has been turned off. Ethanol boils at 78 °C, so water that has just boiled is hot enough.', marks: 2 },
      { q: 'State the control in each of the three investigations.', a: 'Light: the uncovered part of the same leaf. Chlorophyll: the green part of the variegated leaf. Carbon dioxide: the leaf in the flask with no soda lime. Each control has everything needed for photosynthesis, so it shows that the leaf can make starch in the conditions of the investigation.', marks: 3 }
    ]);

    b.onReset(function () { gen++; b.animate(false); inv = 'light'; cInv.set('light'); newPlant(); clocks(); ui(); intro(); drawQuiz(); });
    clocks(); ui(); intro();
  }
});
})();
