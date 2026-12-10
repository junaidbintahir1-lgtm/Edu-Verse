/* EduVerse lab: focal length of a converging lens. The student sets the object distance, slides the screen until the
   image is sharp and reads the screen position on the metre rule. The image on the screen is drawn with the blur,
   size and inversion that the lens really gives, so judging "sharp" is part of the result, as in a real lab. */
(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'phys-lens',
  title: 'Focal length of a converging lens',
  papers: 'Practical and Alternative to Practical papers',
  aim: 'Find the focal length of a converging lens by measuring object distances and image distances, and see how the size of the image changes.',
  theory: 'A converging lens forms a real, inverted image on a screen when the object is further from the lens than the focal length f. The distances are linked by 1/u + 1/v = 1/f, so a graph of 1/v against 1/u is a straight line of gradient −1 that cuts each axis at 1/f. Magnification = v ÷ u.',
  apparatus: ['converging lens in a holder', 'illuminated object: a lamp behind a card with a round hole and crosswires', 'white screen', 'metre rule fixed along the bench', 'a darkened room'],
  method: ['Choose a lens. The illuminated object is fixed at the 0.0 cm mark of the metre rule, so the position of the lens is the object distance u.', 'Set u with the slider, or drag the lens along the bench.', 'Move the screen (slider, the 1 mm buttons, or drag it) until the image of the crosswires is as sharp as you can make it. Go past the sharpest position and come back to it.', 'Read the position of the screen on the metre rule. The magnified scale shows it. The image distance v is the screen position minus the lens position.', 'Record the reading. Repeat for at least five object distances, some that give a magnified image and some that give a diminished image.', 'Plot 1/v against 1/u. Each intercept of the straight line is 1/f.', 'Quick check: change the object to the distant tree and building, focus the image and record it. The distance from the lens to the screen is then very nearly f.'],
  safety: ['Measure to the centre of the lens. Keep the object, the centre of the lens and the screen at the same height, with the lens and the screen at right angles to the bench.', 'There is a range of screen positions where the image looks sharp, and it is wider for a large image. Approach the sharpest position from both sides and use the middle of the range.', 'Work in a darkened part of the room so the image is easy to see, and keep the floor clear.', 'The lamp gets hot: do not touch it.', 'Never look at the Sun through a lens, and never use the Sun as the distant object.'],
  setup: function (b) {
    var C = b.col, A = b.art, FS = { A: 15, B: 10, C: 20 }, D = 4, FAR = 2500, X0 = 50, PX = 5.4, YA = 268, V = 140, VX = 250, VY = 34, CARD = '#141a21', LIT = '#fff2c4';
    var NOIMG = 'No sharp image can be found: wherever the screen is put, there is only a blurred patch of light. The object is at or inside the focal length of the lens (u ≤ f), so the rays do not meet after the lens. The image is virtual and can only be seen by looking through the lens. Move the lens further from the object.';
    var BEYOND = 'The image forms beyond the end of the bench, so it cannot be caught on the screen. Move the lens further from the object: the image then forms closer to the lens.';
    var lens = 'A', far = false, p = 30, s = 80, eps = 0, lo = 80, hi = 80, msg = null, grab = null;
    var oc = document.createElement('canvas'), oc2 = document.createElement('canvas'), oc3 = document.createElement('canvas');
    b.stageSize(640, 380);
    function X(cm) { return X0 + cm * PX; }
    /* the image for the present settings. v: true image distance; cpx: diameter of the blur circle on the screen view;
       ppc: scale of the screen view in pixels per cm, chosen so that the sharp image fills about half of it */
    function optics() {
      var f = FS[lens], inv = 1 / f - 1 / (far ? FAR : p), real = inv > 1e-6, v = real ? (1 + eps) / inv : Infinity, d = s - p;
      var c = D * Math.abs(1 - d * (real ? 1 / v : inv)), size = far ? 500 * v / FAR : 2 * v / p, ppc = real ? Math.max(5, Math.min(160, 84 / size, 5 * v)) : 8;
      return { f: f, real: real, v: v, d: d, reach: real && p + v <= 100, scale: far ? d / FAR : d / p, ppc: ppc, cpx: c * ppc };
    }
    function advise() {
      var o = optics(), h = '';
      if (msg) { b.note(msg[0], msg[1]); return; }
      if (!o.real && hi - lo >= 15) h = NOIMG;
      else if (o.real && !o.reach && (s >= 99 || hi - lo >= 30)) h = BEYOND;
      b.note(h, h ? 'gold' : '');
    }
    function setLens(v) { p = Math.max(8, Math.min(80, Math.round(v))); cP.set(p); if (s < p + 2) { s = p + 2; cS.set(s); } refocus(); }
    function setScreen(v) { s = Math.max(p + 2, Math.min(100, Math.round(v * 10) / 10)); cS.set(s); lo = Math.min(lo, s); hi = Math.max(hi, s); msg = null; advise(); }
    /* a new setting: the exact position of best focus shifts a little each time, as it does when a lens is moved */
    function refocus() { eps = Math.max(-0.02, Math.min(0.02, b.noise(0.008))); lo = hi = s; msg = null; advise(); }

    var cLens = b.control({ id: 'lens', label: 'Lens', type: 'select', options: [['A', 'Lens A'], ['B', 'Lens B'], ['C', 'Lens C']], value: 'A', onChange: function (v) { lens = FS[v] ? v : 'A'; refocus(); } });
    var cObj = b.control({ id: 'obj', label: 'Object', type: 'select', options: [['bench', 'Illuminated crosswires on the bench'], ['far', 'Distant tree and building (quick method)']], value: 'bench', onChange: function (v) { far = v === 'far'; refocus(); } });
    var cP = b.control({ id: 'u', label: 'Lens position (object distance)', type: 'range', min: 8, max: 80, step: 1, value: 30, unit: 'cm', dp: 1, onChange: setLens });
    var cS = b.control({ id: 'screen', label: 'Slide the screen', type: 'range', min: 0, max: 100, step: 0.1, value: 80, onChange: setScreen });
    /* the screen position must be read from the metre rule, so the slider does not show it */
    cS.el.parentNode.firstChild.textContent = 'Slide the screen along the bench';

    /* ---------- what is on the object card and on the screen ---------- */
    function cross(gc, R, flip) {
      gc.save(); if (flip) gc.rotate(Math.PI);
      gc.fillStyle = LIT; gc.beginPath(); gc.arc(0, 0, R, 0, 6.2832); gc.fill();
      gc.strokeStyle = gc.fillStyle = '#10141a'; gc.lineWidth = Math.max(0.07 * R, 0.7); gc.lineCap = 'butt';
      gc.beginPath(); gc.moveTo(-R, 0); gc.lineTo(R, 0); gc.moveTo(0, -R); gc.lineTo(0, R); gc.stroke();
      gc.beginPath(); gc.moveTo(0, -0.95 * R); gc.lineTo(-0.2 * R, -0.58 * R); gc.lineTo(0.2 * R, -0.58 * R); gc.closePath(); gc.fill();
      gc.beginPath(); gc.arc(0.5 * R, -0.45 * R, 0.13 * R, 0, 6.2832); gc.fill();
      gc.restore();
    }
    function scene(gc, W, flip) {
      var w = W / 2, h = W * 0.4;
      gc.save(); if (flip) gc.rotate(Math.PI);
      gc.fillStyle = '#cfe4ff'; gc.fillRect(-w, -h, W, 2 * h);
      gc.fillStyle = '#6f8f55'; gc.fillRect(-w, h * 0.5, W, h * 0.5);
      gc.fillStyle = '#9a7b63'; gc.fillRect(w * 0.15, -h * 0.15, w * 0.6, h * 0.65);
      gc.fillStyle = '#5b3a30'; gc.beginPath(); gc.moveTo(w * 0.08, -h * 0.15); gc.lineTo(w * 0.45, -h * 0.6); gc.lineTo(w * 0.82, -h * 0.15); gc.closePath(); gc.fill();
      gc.fillStyle = '#1d2430'; gc.fillRect(w * 0.25, 0, w * 0.14, h * 0.2); gc.fillRect(w * 0.52, 0, w * 0.14, h * 0.2);
      gc.fillStyle = '#4a3324'; gc.fillRect(-w * 0.56, -h * 0.05, w * 0.1, h * 0.6);
      gc.fillStyle = '#2f6b3a'; gc.beginPath(); gc.arc(-w * 0.51, -h * 0.3, w * 0.27, 0, 6.2832); gc.fill();
      gc.restore();
    }
    /* paint content(gc) into the screen view, out of focus by a blur circle of diameter cpx (stage pixels).
       The picture is averaged over points spread evenly across the blur circle, which is what a lens does.
       It is drawn on a small canvas with a margin as wide as the blur, then the middle is copied to the stage. */
    function blurred(g, content, cpx) {
      var S = V + Math.min(cpx, 4 * V), n = Math.max(28, Math.min(2 * S, Math.round(2 * S * Math.min(1, 3.5 / Math.max(cpx, 0.01))))), k = n / S, m = (S - V) / 2 * k;
      var co = cpx * k, K = co < 0.4 ? 1 : Math.max(8, Math.min(120, Math.ceil(co * co * 1.2) + 4)), gc, g2, g3, j, rr;
      oc.width = oc.height = oc2.width = oc2.height = oc3.width = oc3.height = n;
      gc = oc.getContext('2d'); gc.fillStyle = CARD; gc.fillRect(0, 0, n, n); gc.translate(n / 2, n / 2); gc.scale(k, k); content(gc);
      g2 = oc2.getContext('2d'); g3 = oc3.getContext('2d'); g3.fillStyle = CARD;
      for (j = 0; j < K; j++) {
        rr = K === 1 ? 0 : co / 2 * Math.sqrt((j + 0.5) / K);
        g3.fillRect(0, 0, n, n); g3.drawImage(oc, rr * Math.cos(j * 2.39996), rr * Math.sin(j * 2.39996));
        g2.globalAlpha = 1 / (j + 1); g2.drawImage(oc3, 0, 0);
      }
      g.drawImage(oc2, m, m, n - 2 * m, n - 2 * m, VX, VY, V, V);
    }
    function holder(g, x, top) {
      A.rect(g, x - 1.5, top, 3, 322 - top, C.metal); A.rect(g, x - 8, 317, 16, 5, C.dark, C.rim, 2);
      g.save(); g.fillStyle = C.teal; g.beginPath(); g.moveTo(x - 4, 325); g.lineTo(x + 4, 325); g.lineTo(x, 332); g.closePath(); g.fill(); g.restore();
    }
    function span(g, xa, xb, text) {
      var m = (xa + xb) / 2;
      if (xb - xa < 22) return;
      A.arrow(g, m, 311, xa + 3, 311, C.dim, 1); A.arrow(g, m, 311, xb - 3, 311, C.dim, 1);
      A.rect(g, m - 8, 304, 16, 14, '#07090c'); A.label(g, text, m, 311, { align: 'center', color: C.ink, bold: true, size: 12 });
    }
    b.draw(function (g) {
      var o = optics(), xl = X(p), xs = X(s), bulge = 140 / o.f, steps = [0.1, 0.2, 0.5, 1, 2, 5], i = 0, step, q, k;
      /* the object and the screen, each seen from the lens */
      A.label(g, far ? 'Distant object' : 'Illuminated object', 73, 22, { align: 'center', size: 11 });
      g.save(); g.beginPath(); g.rect(18, 34, 110, 110); g.clip(); g.fillStyle = '#1b2129'; g.fillRect(18, 34, 110, 110); g.translate(73, 89); if (far) scene(g, 106, false); else cross(g, 34, false); g.restore();
      A.rect(g, 18, 34, 110, 110, null, C.rim, 4);
      A.label(g, far ? 'tree and building,\nabout 25 m away' : 'hole 2.0 cm across', 73, 157, { align: 'center', size: 11 });
      A.label(g, 'Image on the screen', VX + V / 2, 22, { align: 'center', size: 11 });
      blurred(g, function (gc) { if (far) scene(gc, 500 * o.scale * o.ppc, true); else cross(gc, o.scale * o.ppc, true); }, o.cpx);
      while (i < 5 && steps[i] * o.ppc < 12) i++;
      step = steps[i]; q = step * o.ppc;
      g.save(); g.beginPath(); g.rect(VX, VY, V, V); g.clip(); g.strokeStyle = 'rgba(130,150,170,.3)'; g.lineWidth = 0.6; g.beginPath();
      for (k = 0; k * q <= V / 2; k++) { g.moveTo(VX + V / 2 + k * q, VY); g.lineTo(VX + V / 2 + k * q, VY + V); g.moveTo(VX + V / 2 - k * q, VY); g.lineTo(VX + V / 2 - k * q, VY + V); g.moveTo(VX, VY + V / 2 + k * q); g.lineTo(VX + V, VY + V / 2 + k * q); g.moveTo(VX, VY + V / 2 - k * q); g.lineTo(VX + V, VY + V / 2 - k * q); }
      g.stroke(); g.restore();
      A.rect(g, VX, VY, V, V, null, C.rim, 2);
      A.label(g, 'grid squares: ' + (step < 1 ? step * 10 + ' mm' : step + ' cm'), VX + V / 2, VY + V + 13, { align: 'center', size: 11 });
      A.zoom(g, 524, 46, { value: s, minor: 0.1, major: 1, unit: 'cm', title: 'Screen position', h: 150 });
      /* the bench, seen from the side */
      A.line(g, [[8, YA], [632, YA]], C.faint, 1, [2, 5]);
      A.rect(g, 6, 322, 100 * PX + 56, 4, C.metal);
      A.ruler(g, X0, 332, 100 * PX, { max: 100, major: 10, minor: 1 });
      A.label(g, 'metre rule / cm', X0 + 50 * PX, 366, { align: 'center', size: 11 });
      if (far) {
        for (k = -1; k <= 1; k++) A.arrow(g, 10, YA + k * 20, xl - 16, YA + k * 20, 'rgba(255,216,102,.55)', 1.2);
        A.label(g, 'light from the distant object', 12, YA - 36, { size: 11 });
      } else {
        g.save(); g.fillStyle = 'rgba(255,216,102,.07)'; g.beginPath(); g.moveTo(X0 + 2, YA); g.lineTo(xl, YA - 34); g.lineTo(xl, YA + 34); g.closePath(); g.fill(); g.restore();
        A.rect(g, 8, YA - 20, 30, 40, '#1a2028', C.rim, 4); A.circle(g, 23, YA, 8, 'rgba(255,216,102,.9)'); holder(g, 23, YA + 20);
        A.label(g, 'lamp', 23, YA - 30, { align: 'center', size: 11 });
        A.rect(g, X0 - 2, YA - 36, 4, 72, '#46505c'); A.rect(g, X0 - 2, YA - 7, 4, 14, LIT); holder(g, X0, YA + 36);
        A.label(g, 'object', X0, YA - 46, { align: 'center', size: 11 });
        span(g, X0, xl, 'u');
      }
      g.save(); g.beginPath(); g.moveTo(xl, YA - 36); g.quadraticCurveTo(xl + bulge, YA, xl, YA + 36); g.quadraticCurveTo(xl - bulge, YA, xl, YA - 36); g.fillStyle = 'rgba(200,228,255,.28)'; g.fill(); g.strokeStyle = C.glass; g.lineWidth = 1.4; g.stroke(); g.restore();
      holder(g, xl, YA + 36);
      A.label(g, 'lens ' + lens, xl, YA - 46, { align: 'center', size: 11 });
      A.rect(g, xs - 2, YA - 40, 4, 80, '#e9edf2'); holder(g, xs, YA + 40);
      if (xs > 584) A.label(g, 'screen', xs - 8, YA - 30, { align: 'right', size: 11 }); else A.label(g, 'screen', xs + 8, YA - 30, { size: 11 });
      span(g, xl, xs, 'v');
    });
    /* drag the screen or the lens along the bench */
    b.onPointer(function (x, y, kind) {
      var ds = Math.abs(x - X(s)), dl = Math.abs(x - X(p));
      if (kind === 'up') { grab = null; return; }
      if (kind === 'down') { grab = y < 205 ? null : ds <= 18 && ds <= dl + 4 ? 'screen' : dl <= 18 ? 'lens' : null; return; }
      if (kind !== 'drag' || !grab) return;
      if (grab === 'screen') setScreen((x - X0) / PX); else setLens((x - X0) / PX);
    });

    b.action('Record this reading', function () {
      var o = optics();
      if (!o.real) msg = [NOIMG, 'bad'];
      else if (!o.reach && o.cpx > 3) msg = [BEYOND, 'bad'];
      else {
        if (o.cpx > 3) msg = ['The image was not sharp when you recorded this reading, so the value of v is not reliable. Delete the row, move the screen through the sharpest position from both sides, then record again.', 'bad'];
        else if (!far && Math.abs(p - 2 * o.f) < 0.01) msg = ['Here the image is the same size as the object (magnification 1). This happens when u = 2f, and then v = 2f as well.', 'ok'];
        else msg = null;
        b.record(far ? { lens: lens, u: 'distant', p: p, s: s } : { lens: lens, u: p, p: p, s: s });
      }
      advise();
    }, { gold: true, id: 'record' });
    b.action('Screen ◂ 1 mm', function () { setScreen(s - 0.1); }, { id: 'sl' });
    b.action('Screen ▸ 1 mm', function () { setScreen(s + 0.1); }, { id: 'sr' });
    b.onReset(function () { lens = 'A'; cLens.set('A'); far = false; cObj.set('bench'); p = 30; cP.set(30); s = 80; cS.set(80); refocus(); });

    /* ---------- results ---------- */
    function vOf(r) { var v = parseFloat(r.s) - parseFloat(r.p); return v > 0 ? v : NaN; }
    b.table({ columns: [
      { id: 'lens', head: 'Lens', text: true },
      { id: 'u', head: 'Object distance u / cm', dp: 1 },
      { id: 's', head: 'Screen position / cm', dp: 1, read: { tol: 0.2, hint: 'Read the metre rule at the screen. Each small division on the magnified scale is 0.1 cm.' } },
      { id: 'v', head: 'Image distance v / cm', dp: 1, calc: vOf },
      { id: 'iu', head: '1/u / cm⁻¹', dp: 4, calc: function (r) { return typeof r.u === 'number' && r.u > 0 ? 1 / r.u : NaN; } },
      { id: 'iv', head: '1/v / cm⁻¹', dp: 4, calc: function (r) { return 1 / vOf(r); } },
      { id: 'm', head: 'Magnification v/u', dp: 2, calc: function (r) { return typeof r.u === 'number' && r.u > 0 ? vOf(r) / r.u : NaN; } }
    ], empty: 'No readings yet. Set the object distance, move the screen until the image is sharp, then record the reading.' });
    b.graph({ title: 'Graph of 1/v against 1/u', x: 'iu', y: 'iv', xLabel: '1/u / cm⁻¹', yLabel: '1/v / cm⁻¹', fit: 'linear', series: 'lens', seriesLabel: 'Lens ' });
    b.conclusion(function (rows) {
      var out = [];
      ['A', 'B', 'C'].forEach(function (k) {
        var pts = [], seen = {}, nU = 0, quick = [], t = '', fit, f1, f2, fm, d, q;
        rows.forEach(function (r) {
          if (r.lens !== k || !(r.v > 0)) return;
          if (r.u === 'distant') { quick.push(r.v); return; }
          if (!isFinite(r.iu) || !isFinite(r.iv)) return;
          pts.push({ x: r.iu, y: r.iv }); if (!seen[r.u]) { seen[r.u] = 1; nU++; }
        });
        if (nU >= 3) {
          fit = b.linfit(pts);
          if (fit && fit.m < 0 && fit.c > 0) {
            f1 = 1 / fit.c; f2 = -fit.m / fit.c; fm = (f1 + f2) / 2; d = (fm - FS[k]) / FS[k] * 100;
            t += 'Gradient of the line = <b>−' + Math.abs(fit.m).toFixed(2) + '</b> (theory: −1). The line cuts the 1/v axis at ' + fit.c.toFixed(4) + ' cm⁻¹ and the 1/u axis at ' + (1 / f2).toFixed(4) + ' cm⁻¹. Each intercept is 1/f, giving f = ' + f1.toFixed(1) + ' cm and ' + f2.toFixed(1) + ' cm, so the focal length is <b>f = ' + fm.toFixed(1) + ' cm</b>. The lens is marked ' + FS[k].toFixed(1) + ' cm: your value is ' + (Math.abs(d) < 0.05 ? 'in agreement with it.' : Math.abs(d).toFixed(1) + '% ' + (d > 0 ? 'above' : 'below') + ' it.');
            if (nU < 5) t += ' Take readings at five or more object distances for a reliable line.';
          } else t += 'The points do not lie on a falling straight line. Check that every image was sharp when you recorded it, and delete any reading that does not fit.';
        } else if (pts.length) t += 'Record sharp images at three or more object distances to get the straight line and the focal length.';
        if (quick.length) {
          q = quick.reduce(function (a, v) { return a + v; }, 0) / quick.length;
          t += (t ? ' ' : '') + 'Quick method: light from a distant object is almost parallel, so its image forms at the focal point. The sharp image was ' + q.toFixed(1) + ' cm from the lens, so f ≈ <b>' + q.toFixed(1) + ' cm</b>.' + (nU >= 3 ? '' : ' The lens is marked ' + FS[k].toFixed(1) + ' cm.');
        }
        if (t) out.push('<strong>Lens ' + k + '.</strong> ' + t);
      });
      return out.length ? out.join('<br><br>') : '<span class="muted">Record sharp images at three or more object distances. The best-fit line and your value of the focal length then appear here.</span>';
    });
    b.questions([
      { q: 'Describe the image formed on the screen when the object is further from the lens than twice the focal length.', a: 'The image is real (it can be caught on a screen), inverted and diminished (smaller than the object). It is formed between f and 2f from the lens on the other side.', marks: 3 },
      { q: 'An object is 30.0 cm from a converging lens and a sharp image is formed on a screen 15.0 cm from the lens. Calculate the magnification and the focal length.', a: 'Magnification = v ÷ u = 15.0 ÷ 30.0 = 0.50. 1/f = 1/u + 1/v = 1/30.0 + 1/15.0 = 0.100 cm⁻¹, so f = 10.0 cm.', marks: 3 },
      { q: 'State two precautions that make the value of the image distance more reliable.', a: 'Any two: work in a darkened room; move the screen backwards and forwards through the sharpest position and take the middle of the range where the image looks sharp; keep the object, lens and screen upright and at the same height; measure to the centre of the lens; repeat each reading and take the average.', marks: 2 },
      { q: 'Explain why no image can be caught on the screen when the object is closer to the lens than the focal length.', a: 'The rays from each point of the object are still spreading out after they pass through the lens, so they never meet on the far side. The image is virtual, upright and magnified, on the same side of the lens as the object. It is seen by looking through the lens, which is then being used as a magnifying glass.', marks: 3 }
    ]);
    refocus();
  }
});
})();
