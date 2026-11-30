const W = 540, H = 960, TLN = window.TL, DUR = TLN.dur, LN = TLN.lines;
const cv = document.getElementById("c"), ctx = cv.getContext("2d");
const IMG = {};
const loads = [["ev", "../assets/eduverse-logo.png"], ["kn", "../assets/knovo-logo-sm.png"]].map(([k, src]) =>
  new Promise(res => { const i = new Image(); i.onload = () => { IMG[k] = i; res(); }; i.onerror = res; i.src = src; }));

/* ---------- helpers ---------- */
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (t, a, b) => clamp((t - a) / (b - a));
const eout = t => 1 - Math.pow(1 - t, 3);
const eio = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const eback = t => { const c1 = 2, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const seeded = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  r = clamp(Math.round(r * f), 0, 255); g = clamp(Math.round(g * f), 0, 255); b = clamp(Math.round(b * f), 0, 255);
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
function txt(s, x, y, size, color, o = {}) {
  ctx.save();
  ctx.font = `${o.weight || 900} ${size}px ${o.font || "'Arial Black',Impact,system-ui,sans-serif"}`;
  ctx.textAlign = o.align || "center"; ctx.textBaseline = "middle";
  if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); x = 0; y = 0; }
  if (o.stroke) { ctx.lineWidth = o.sw || 8; ctx.strokeStyle = o.stroke; ctx.lineJoin = "round"; ctx.strokeText(s, x, y); }
  ctx.fillStyle = color; ctx.fillText(s, x, y); ctx.restore();
}
const HAND = "'Comic Sans MS','Chalkboard SE',Arial,sans-serif";
const L = i => LN[i];
/* mouth openness (0..1) from the real voice track */
function amp(who, t) {
  for (const l of LN) if (l.who === who && t >= l.s && t <= l.e) { const v = l.env[Math.floor((t - l.s) * 30)] || 0; return Math.pow(v, .8); }
  return 0;
}
const speaking = (who, t) => LN.some(l => l.who === who && t >= l.s && t <= l.e);
const blinkAt = (t, seed) => { const p = (t * .55 + seed) % 3; return p < .09 ? Math.abs(p - .045) / .045 * .9 + .1 : 1; };

/* ---------- characters ---------- */
function person(o) {
  const s = o.s || 1, skin = o.skin, skinD = shade(skin, .82), bulk = o.bulk || 1, T = o.t || 0;
  const m = o.mood || "happy", a = o.amp || 0;
  // ground shadow
  ctx.fillStyle = "#0003"; ctx.beginPath(); ctx.ellipse(o.x, o.y + 4, 80 * s * bulk, 13 * s, 0, 0, 7); ctx.fill();
  ctx.save();
  ctx.translate(o.x, o.y + (o.bob || 0) - a * 3);
  const sq = 1 + (o.squash || 0) + a * .015;
  ctx.scale((o.flip ? -1 : 1) * s / Math.sqrt(sq), s * sq);
  if (o.rot) ctx.rotate(o.rot);
  // legs
  const sw = o.walk || 0;
  ctx.lineCap = "round";
  [-1, 1].forEach(sd => {
    const fx = sd * 26 + sd * sw * 20, fy = -14 - Math.max(0, -sd * sw) * 16;
    ctx.strokeStyle = o.bottom; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(sd * 24 * bulk, -104); ctx.lineTo(fx, fy); ctx.stroke();
    ctx.fillStyle = o.shoes || "#f4f4f4"; ctx.beginPath(); ctx.ellipse(fx + sd * 5, fy + 5, 30, 14, 0, 0, 7); ctx.fill();
    ctx.fillStyle = "#0002"; ctx.beginPath(); ctx.ellipse(fx + sd * 5, fy + 12, 30, 6, 0, 0, 7); ctx.fill();
  });
  // torso
  const tw = 108 * bulk;
  ctx.fillStyle = o.top; rr(-tw / 2, -222, tw, 134, [44, 44, 26, 26]); ctx.fill();
  ctx.fillStyle = shade(o.top, .86); rr(-tw / 2, -128, tw, 40, [0, 0, 26, 26]); ctx.fill();
  if (o.outfit === "hoodie") {
    ctx.fillStyle = shade(o.top, .8); rr(-34, -150, 68, 32, 14); ctx.fill();
    ctx.strokeStyle = "#f2f2f2"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-10, -214); ctx.lineTo(-12, -178); ctx.moveTo(10, -214); ctx.lineTo(12, -180); ctx.stroke();
    ctx.fillStyle = "#e8a838"; ctx.fillRect(-tw / 2 + 6, -214, 12, 100); ctx.fillRect(tw / 2 - 18, -214, 12, 100); // backpack straps
  }
  if (o.outfit === "jacket") {
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(-18, -222); ctx.lineTo(0, -170); ctx.lineTo(18, -222); ctx.fill();
    ctx.strokeStyle = shade(o.top, .7); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -170); ctx.lineTo(0, -92); ctx.stroke();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(-30, -158, 15, 0, 7); ctx.fill(); if (IMG.ev) ctx.drawImage(IMG.ev, -43, -171, 26, 26);
  }
  if (o.outfit === "coat") {
    ctx.fillStyle = "#f1ece2"; ctx.beginPath(); ctx.moveTo(-26, -222); ctx.lineTo(0, -140); ctx.lineTo(26, -222); ctx.fill();
    ctx.fillStyle = "#b32626"; ctx.beginPath(); ctx.moveTo(-7, -200); ctx.lineTo(7, -200); ctx.lineTo(11, -140); ctx.lineTo(0, -126); ctx.lineTo(-11, -140); ctx.fill();
    ctx.strokeStyle = shade(o.top, .7); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-26, -222); ctx.lineTo(-6, -110); ctx.moveTo(26, -222); ctx.lineTo(6, -110); ctx.stroke();
    ctx.fillStyle = "#e8c860"; [-100, -122].forEach(y => { ctx.beginPath(); ctx.arc(-28, y - 20, 4, 0, 7); ctx.fill(); });
  }
  // arms
  const hands = {};
  [[-1, o.lA ?? .15, o.lB ?? .25, "L"], [1, o.rA ?? .15, o.rB ?? .25, "R"]].forEach(([sd, a1, b1, key]) => {
    const sx = sd * (tw / 2 - 4), sy = -200, a2 = a1 + b1;
    const ex = sx + sd * Math.sin(a1) * 62 * -1 * -1, ey = sy + Math.cos(a1) * 62;
    const wx = ex + sd * Math.sin(a2) * 56, wy = ey + Math.cos(a2) * 56;
    ctx.strokeStyle = o.top; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.lineTo(wx, wy); ctx.stroke();
    ctx.strokeStyle = shade(o.top, .9); ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(wx, wy); ctx.stroke();
    ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(wx + sd * Math.sin(a2) * 8, wy + Math.cos(a2) * 8, 17, 0, 7); ctx.fill();
    const pt = new DOMPoint(wx + sd * Math.sin(a2) * 8, wy + Math.cos(a2) * 8).matrixTransform(ctx.getTransform());
    hands[key] = [pt.x, pt.y];
  });
  // neck + head
  const hc = -290;
  ctx.fillStyle = skinD; rr(-17, -238, 34, 34, 8); ctx.fill();
  ctx.save(); ctx.translate(0, hc + 60); ctx.rotate(o.tilt || 0); ctx.translate(0, -(hc + 60));
  hairBack(o);
  ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(-68, hc + 8, 13, 17, 0, 0, 7); ctx.ellipse(68, hc + 8, 13, 17, 0, 0, 7); ctx.fill();
  const fg = ctx.createRadialGradient(-18, hc - 22, 8, 0, hc, 90); fg.addColorStop(0, shade(skin, 1.12)); fg.addColorStop(1, skin);
  ctx.fillStyle = fg; ctx.beginPath(); ctx.ellipse(0, hc, 68, 64, 0, 0, 7); ctx.fill();
  face(o, hc, m, a, T);
  hairFront(o);
  ctx.restore();
  ctx.restore();
  return hands;
}
function hairBack(o) {
  ctx.fillStyle = o.hairC; const hc = -290;
  if (o.hair === "curly") { for (let i = 0; i <= 12; i++) { const an = Math.PI * (1.0 + i / 12); ctx.beginPath(); ctx.arc(Math.cos(an) * 66, hc + Math.sin(an) * 62 + 6, 30, 0, 7); ctx.fill(); } }
  if (o.hair === "puffs") { ctx.beginPath(); ctx.arc(-58, hc - 54, 36, 0, 7); ctx.arc(58, hc - 54, 36, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, hc - 6, 74, 70, 0, 0, 7); ctx.fill(); }
  if (o.hair === "fedora") { ctx.beginPath(); ctx.ellipse(0, hc - 8, 72, 64, 0, 0, 7); ctx.fill(); }
}
function hairFront(o) {
  ctx.fillStyle = o.hairC; const hc = -290;
  if (o.hair === "curly") { [[-44, -341, 24], [-14, -352, 26], [18, -350, 26], [46, -338, 24], [-62, -318, 18], [62, -318, 18]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y + 6, r, 0, 7); ctx.fill(); }); }
  if (o.hair === "puffs") {
    ctx.beginPath(); ctx.moveTo(-68, hc - 6); ctx.bezierCurveTo(-70, hc - 78, 70, hc - 78, 68, hc - 6);
    ctx.quadraticCurveTo(40, hc - 44, 4, hc - 34); ctx.quadraticCurveTo(-34, hc - 28, -68, hc - 6); ctx.fill();
    ctx.fillStyle = "#ff5c9a"; ctx.beginPath(); ctx.arc(-58, hc - 36, 9, 0, 7); ctx.arc(58, hc - 36, 9, 0, 7); ctx.fill();
  }
  if (o.hair === "fedora") {
    ctx.fillStyle = "#3a2c22"; ctx.beginPath(); ctx.ellipse(0, hc - 40, 104, 20, 0, 0, 7); ctx.fill();
    ctx.fillStyle = "#4a3a2e"; rr(-58, hc - 104, 116, 70, [34, 34, 6, 6]); ctx.fill();
    ctx.fillStyle = "#b32626"; ctx.fillRect(-58, hc - 56, 116, 14);
    ctx.fillStyle = "#3a2c22"; ctx.beginPath(); ctx.ellipse(0, hc - 36, 104, 15, 0, 0, Math.PI); ctx.fill();
    ctx.fillStyle = "#4a3a2e"; ctx.beginPath(); ctx.ellipse(0, hc - 40, 104, 18, 0, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff18"; rr(-44, hc - 98, 22, 50, 10); ctx.fill();
  }
}
function face(o, hc, m, a, T) {
  const skin = o.skin, blink = blinkAt(T, o.seed || 0);
  const cfg = {
    happy: { by: 0, ba: 0, sm: .75, eo: 1 }, shock: { by: -12, ba: 0, sm: 0, eo: 1.25, open: .55 }, sad: { by: 2, ba: -.9, sm: -.8, eo: .85 },
    smirk: { by: 0, ba: .55, sm: .55, eo: .7 }, worry: { by: -3, ba: -.7, sm: -.35, eo: 1.05 }, joy: { by: -6, ba: 0, sm: 1.2, eo: 0, joy: 1 },
    cool: { by: 0, ba: .2, sm: .5, eo: 1 }
  }[m] || { by: 0, ba: 0, sm: .7, eo: 1 };
  // blush
  ctx.fillStyle = "#ff6f6f44"; ctx.beginPath(); ctx.ellipse(-42, hc + 26, 17, 10, 0, 0, 7); ctx.ellipse(42, hc + 26, 17, 10, 0, 0, 7); ctx.fill();
  // nose
  ctx.fillStyle = shade(skin, .78); ctx.beginPath(); ctx.ellipse(0, hc + 14, 7, 5, 0, 0, 7); ctx.fill();
  // eyes
  const look = o.look || 0;
  [-1, 1].forEach(sd => {
    const ex = sd * 25, ey = hc - 2;
    if (o.sunglasses) return;
    if (cfg.joy) { ctx.strokeStyle = "#1a1210"; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(ex, ey + 4, 13, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke(); return; }
    const ry = 20 * cfg.eo * blink;
    ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, 16, Math.max(2, ry), 0, 0, 7); ctx.clip();
    ctx.fillStyle = "#fff"; ctx.fillRect(ex - 20, ey - 26, 40, 52);
    const px = ex + look * 5, py = ey + 1;
    ctx.fillStyle = o.iris || "#4a2e1c"; ctx.beginPath(); ctx.arc(px, py, m === "shock" ? 8 : 11, 0, 7); ctx.fill();
    ctx.fillStyle = "#0a0505"; ctx.beginPath(); ctx.arc(px, py, m === "shock" ? 4 : 6, 0, 7); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(px - 4, py - 5, 3.2, 0, 7); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = "#1a1210"; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(ex, ey, 16, Math.max(2, ry), 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  });
  if (o.glasses) { ctx.strokeStyle = "#1d1d28"; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(-25, hc - 2, 24, 0, 7); ctx.moveTo(49, hc - 2); ctx.arc(25, hc - 2, 24, 0, 7); ctx.moveTo(-1, hc - 4); ctx.lineTo(1, hc - 4); ctx.stroke(); ctx.fillStyle = "#ffffff22"; ctx.beginPath(); ctx.arc(-25, hc - 2, 22, 0, 7); ctx.arc(25, hc - 2, 22, 0, 7); ctx.fill(); }
  if (o.sunglasses) {
    ctx.fillStyle = "#0b0b10"; rr(-54, hc - 16, 46, 30, 11); ctx.fill(); rr(8, hc - 16, 46, 30, 11); ctx.fill(); ctx.fillRect(-10, hc - 8, 20, 5);
    ctx.fillStyle = "#ffffff30"; rr(-48, hc - 12, 18, 6, 3); ctx.fill(); rr(14, hc - 12, 18, 6, 3); ctx.fill();
  }
  // brows
  ctx.strokeStyle = o.browC || shade(o.hairC, 1); ctx.lineWidth = 6; ctx.lineCap = "round";
  [-1, 1].forEach(sd => {
    const by = hc - 34 + cfg.by - (o.browUp && sd === 1 ? o.browUp : 0), inner = by + cfg.ba * 9, outer = by - cfg.ba * 5;
    ctx.beginPath(); ctx.moveTo(sd * 10, inner); ctx.lineTo(sd * 40, outer); ctx.stroke();
  });
  // mouth
  const my = hc + 40; let mo = Math.max(a, speaking ? 0 : 0);
  if (cfg.open && mo < cfg.open) mo = Math.max(mo, cfg.open + Math.sin(T * 24) * .08);
  ctx.strokeStyle = "#3a0c16"; ctx.lineWidth = 4.5;
  if (mo > .12) {
    const rx = 12 + 9 * mo + cfg.sm * 3, ry = 3 + 18 * mo;
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, my + ry * .35, rx, ry, 0, 0, 7); ctx.fillStyle = "#4a1020"; ctx.fill(); ctx.clip();
    ctx.fillStyle = "#e8707a"; ctx.beginPath(); ctx.ellipse(0, my + ry * 1.2, rx * .7, ry * .6, 0, 0, 7); ctx.fill();
    if (mo > .22) { ctx.fillStyle = "#fff"; ctx.fillRect(-rx * .75, my + ry * .35 - ry - 1, rx * 1.5, 7); }
    ctx.restore(); ctx.beginPath(); ctx.ellipse(0, my + ry * .35, rx, ry, 0, 0, 7); ctx.stroke();
  } else { ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-17, my); ctx.quadraticCurveTo(0, my + cfg.sm * 22, 17, my); ctx.stroke(); }
  if (o.stache) { ctx.fillStyle = "#2a1a10"; ctx.beginPath(); ctx.moveTo(0, hc + 28); ctx.bezierCurveTo(-18, hc + 20, -40, hc + 24, -44, hc + 38); ctx.bezierCurveTo(-26, hc + 32, -10, hc + 36, 0, hc + 33); ctx.bezierCurveTo(10, hc + 36, 26, hc + 32, 44, hc + 38); ctx.bezierCurveTo(40, hc + 24, 18, hc + 20, 0, hc + 28); ctx.fill(); }
}

/* ---------- Knovo: the EduVerse robot tutor ---------- */
function knovo(x, y, t, s, a, mood = "happy") {
  const bob = Math.sin(t * 3) * 7;
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(s, s);
  ctx.fillStyle = "#0005"; ctx.beginPath(); ctx.ellipse(0, 160 - bob, 60 - bob * .6, 11, 0, 0, 7); ctx.fill();
  const g = ctx.createRadialGradient(0, 40, 10, 0, 40, 170); g.addColorStop(0, "#2fe0cd66"); g.addColorStop(1, "#2fe0cd00"); ctx.fillStyle = g; ctx.fillRect(-190, -140, 380, 380);
  ctx.strokeStyle = "#18b5a8"; ctx.lineWidth = 20; ctx.lineCap = "round";
  const wv = Math.sin(t * 5) * .2;
  ctx.beginPath(); ctx.moveTo(-58, 56); ctx.quadraticCurveTo(-96, 80 + wv * 30, -84, 118); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(58, 56); ctx.quadraticCurveTo(100, 20 - wv * 40, 92, -14); ctx.stroke();
  ctx.fillStyle = "#5ef7e6"; ctx.beginPath(); ctx.arc(-84, 122, 14, 0, 7); ctx.arc(92, -20, 14, 0, 7); ctx.fill();
  const bg = ctx.createLinearGradient(0, 20, 0, 150); bg.addColorStop(0, "#35e6d3"); bg.addColorStop(1, "#0f8f98");
  ctx.fillStyle = bg; rr(-60, 26, 120, 124, 38); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(0, 90, 36, 0, 7); ctx.fill(); if (IMG.kn) ctx.drawImage(IMG.kn, -34, 56, 68, 68);
  ctx.fillStyle = "#18b5a8"; rr(-76, -72, 152, 108, 40); ctx.fill();
  ctx.fillStyle = "#ffffff30"; rr(-62, -66, 70, 12, 6); ctx.fill();
  ctx.fillStyle = "#0b1a22"; rr(-62, -56, 124, 78, 30); ctx.fill();
  ctx.fillStyle = "#5ef7e6"; ctx.strokeStyle = "#5ef7e6"; ctx.lineWidth = 6; ctx.lineCap = "round";
  const blink = blinkAt(t, 1.3);
  [-26, 26].forEach(ex => {
    if (mood === "joy") { ctx.beginPath(); ctx.arc(ex, -22, 12, 1.1 * Math.PI, 1.9 * Math.PI); ctx.stroke(); }
    else { ctx.beginPath(); ctx.ellipse(ex, -24, 11, 14 * blink, 0, 0, 7); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(ex - 3, -29, 3.5, 0, 7); ctx.fill(); ctx.fillStyle = "#5ef7e6"; }
  });
  ctx.fillStyle = "#ff8fb533"; ctx.beginPath(); ctx.ellipse(-46, 2, 11, 7, 0, 0, 7); ctx.ellipse(46, 2, 11, 7, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#5ef7e6";
  if (a > .1) { ctx.beginPath(); ctx.ellipse(0, 5, 11 + a * 5, 3 + a * 12, 0, 0, 7); ctx.fill(); }
  else { ctx.beginPath(); ctx.arc(0, -2, 14, .15 * Math.PI, .85 * Math.PI); ctx.stroke(); }
  ctx.strokeStyle = "#18b5a8"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, -72); ctx.lineTo(0, -98); ctx.stroke();
  star(0, -112 + Math.sin(t * 5) * 3, 18, "#f0b429", t * .9);
  ctx.restore();
}
function logo(x, y, d) { if (!IMG.ev) return; ctx.save(); ctx.beginPath(); ctx.arc(x, y, d / 2 - 1, 0, 7); ctx.clip(); ctx.drawImage(IMG.ev, x - d / 2, y - d / 2, d, d); ctx.restore(); }
function star(x, y, r, c, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = c; ctx.beginPath();
  for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4, rad = i % 2 ? r * .32 : r; ctx.lineTo(Math.cos(an) * rad, Math.sin(an) * rad); }
  ctx.closePath(); ctx.fill(); ctx.restore();
}

/* ---------- props & backgrounds ---------- */
function table(x, y, w, col = "#c9a56c") {
  ctx.fillStyle = "#0003"; rr(x + 6, y + 8, w, 120, 6); ctx.fill();
  ctx.fillStyle = shade(col, .7); rr(x + 8, y + 26, w - 16, 114, 6); ctx.fill();
  ctx.fillStyle = shade(col, 1.15); rr(x - 6, y, w + 12, 34, 10); ctx.fill();
  ctx.fillStyle = shade(col, .88); rr(x - 6, y + 22, w + 12, 12, [0, 0, 10, 10]); ctx.fill();
}
function sign(x, y, w, h, bg, color, lines, rot = 0, size = 28) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = "#0004"; rr(-w / 2 + 5, -h + 5, w, h, 8); ctx.fill();
  ctx.fillStyle = bg; rr(-w / 2, -h, w, h, 8); ctx.fill();
  lines.forEach((l, i) => txt(l, 0, -h + h / (lines.length + 1) * (i + 1), size, color, { font: HAND }));
  ctx.restore();
}
function cafeteria(t) {
  const g = ctx.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, "#f7e3c4"); g.addColorStop(1, "#e7bf8c"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 640);
  for (let i = 0; i < 3; i++) {
    const x = 28 + i * 176; const sg = ctx.createLinearGradient(0, 90, 0, 330); sg.addColorStop(0, "#7cc6ff"); sg.addColorStop(1, "#d8f0ff");
    ctx.fillStyle = sg; rr(x, 90, 132, 240, 10); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.globalAlpha = .85; const cx = x + 30 + ((t * 6 + i * 40) % 110) - 20; ctx.beginPath(); ctx.ellipse(cx, 160, 30, 12, 0, 0, 7); ctx.ellipse(cx + 20, 152, 22, 12, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = "#a47840"; ctx.lineWidth = 8; ctx.strokeRect(x, 90, 132, 240); ctx.beginPath(); ctx.moveTo(x + 66, 90); ctx.lineTo(x + 66, 330); ctx.moveTo(x, 210); ctx.lineTo(x + 132, 210); ctx.lineWidth = 4; ctx.stroke();
  }
  // posters
  sign(110, 430, 100, 74, "#fff6d8", "#c0392b", ["EAT", "WELL"], -.04, 22); sign(430, 430, 110, 74, "#d8f2ff", "#1f5f99", ["READ", "MORE"], .04, 22);
  ctx.fillStyle = "#c9955a"; ctx.fillRect(0, 456, W, 14);
  // pendant lights
  [90, 270, 450].forEach(x => { ctx.strokeStyle = "#8b6a3c"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 40); ctx.stroke(); ctx.fillStyle = "#f0b429"; ctx.beginPath(); ctx.arc(x, 52, 20, Math.PI, 0); ctx.fill(); });
  ctx.fillStyle = "#b9824a"; ctx.fillRect(0, 640, W, H - 640);
  ctx.strokeStyle = "#a06f3c"; ctx.lineWidth = 3; for (let y = 640, d = 22; y < H; y += d, d *= 1.18) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
}
function voidBG(t) {
  const g = ctx.createRadialGradient(270, 380, 40, 270, 480, 780); g.addColorStop(0, "#10444f"); g.addColorStop(.45, "#0b1a24"); g.addColorStop(1, "#030405"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const r = seeded(11); const syms = ["π", "x²", "Σ", "√", "E=mc²", "H₂O", "∫", "a²+b²", "Δ", "∞"];
  for (let i = 0; i < 14; i++) { const x = r() * W, y0 = r() * H, sp = 10 + r() * 16; const y = (y0 - t * sp + H * 4) % (H + 80) - 40; ctx.globalAlpha = .13 + .1 * Math.sin(t + i); txt(syms[i % syms.length], x, y, 26 + r() * 18, "#5ef7e6", { font: "Georgia,serif", weight: 700 }); } ctx.globalAlpha = 1;
  for (let i = 0; i < 50; i++) { const x = r() * W, y = r() * H, p = r() * 6.28, sz = 1 + r() * 2; ctx.fillStyle = `rgba(236,238,232,${.2 + .5 * Math.abs(Math.sin(t * 1.5 + p))})`; ctx.fillRect(x, (y + t * (6 + sz * 5)) % H, sz, sz); }
  ctx.save(); ctx.strokeStyle = "#2fe0cd33"; ctx.lineWidth = 2;
  for (let i = -8; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(270 + i * 20, 700); ctx.lineTo(270 + i * 150, H); ctx.stroke(); }
  for (let k = 0; k < 9; k++) { const y = 700 + Math.pow((k + (t * 1.2 % 1)) / 9, 2) * 260; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();
}
function examHall(t) {
  ctx.fillStyle = "#dfe6ea"; ctx.fillRect(0, 0, W, 640);
  ctx.fillStyle = "#2f5a3f"; rr(50, 70, 440, 170, 8); ctx.fill(); ctx.strokeStyle = "#a47a44"; ctx.lineWidth = 10; ctx.stroke();
  txt("SILENCE. EXAM IN PROGRESS", 270, 125, 24, "#e9f3ea", { font: HAND, weight: 700 }); txt("Paper 1  •  2h 15m", 270, 175, 21, "#e9f3ea", { font: HAND, weight: 700 });
  ctx.fillStyle = "#c8b99a"; ctx.fillRect(0, 640, W, H - 640);
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(490, 44, 28, 0, 7); ctx.fill(); ctx.strokeStyle = "#333"; ctx.lineWidth = 4; ctx.stroke();
  const a = t * 1.2; ctx.beginPath(); ctx.moveTo(490, 44); ctx.lineTo(490 + Math.sin(a) * 20, 44 - Math.cos(a) * 20); ctx.stroke();
}

/* ---------- captions (chunked, synced to the voice) ---------- */
function chunks(cap) {
  const parts = cap.split(/(?<=[.!?,:])\s+/); const out = [];
  parts.forEach(p => { if (out.length && (out[out.length - 1].length < 13 || p.length < 8)) out[out.length - 1] += " " + p; else out.push(p); });
  return out;
}
const SPK = { ZED: "#ffffff", SELLER: "#ff9b54", MIA: "#ff7fb5", KNOVO: "#5ef7e6" };
function caption(t) {
  const l = LN.find(l => t >= l.s - .05 && t <= l.e + .3); if (!l) return;
  const cs = chunks(l.cap), total = cs.reduce((a, c) => a + c.length, 0), d = l.e - l.s;
  let at = l.s, cur = cs[cs.length - 1], ca = at;
  for (const c of cs) { const dur = d * c.length / total; if (t < at + dur) { cur = c; ca = at; break; } at += dur; ca = at - 0; }
  const pop = eback(prog(t, ca, ca + .18));
  ctx.save(); ctx.translate(270, 812); const sc = lerp(.82, 1, pop); ctx.scale(sc, sc);
  ctx.globalAlpha = 1 - prog(t, l.e + .1, l.e + .3);
  const fs = cur.length > 24 ? 40 : 46; ctx.font = `900 ${fs}px 'Arial Black',Impact,sans-serif`;
  const words = cur.split(" "); let lines = [""]; words.forEach(w => { const c = lines[lines.length - 1]; if (ctx.measureText((c + " " + w).trim()).width > 470 && c) lines.push(w); else lines[lines.length - 1] = (c + " " + w).trim(); });
  const y0 = -(lines.length - 1) * 29;
  const col = SPK[l.who], nm = l.who === "KNOVO" ? "KNOVO" : l.who;
  ctx.font = "900 20px 'Arial Black',Impact,sans-serif"; const nw = ctx.measureText(nm).width + 28;
  ctx.fillStyle = col === "#ffffff" ? "#6a3fa0" : col; rr(-nw / 2, y0 - 66, nw, 32, 16); ctx.fill(); txt(nm, 0, y0 - 49, 20, col === "#ffffff" ? "#fff" : "#10141a", {});
  lines.forEach((ln, i) => txt(ln, 0, y0 + i * 58, fs, "#fff", { stroke: "#000", sw: 13 }));
  ctx.restore();
}

/* ---------- scenes ---------- */
const GROUND = 700;
const ZED = (o) => ({ skin: "#c68e5f", top: "#6a3fa0", bottom: "#233049", shoes: "#f4f4f4", hair: "curly", hairC: "#2a1a0e", glasses: true, outfit: "hoodie", seed: .3, iris: "#3a2414", ...o });
const MIA = (o) => ({ skin: "#8d5a3b", top: "#12a89a", bottom: "#2c3e8f", shoes: "#ffd166", hair: "puffs", hairC: "#1a0f0a", outfit: "jacket", seed: 1.1, iris: "#2a1608", flip: true, ...o });
const SELLER = (o) => ({ skin: "#e8b890", top: "#8b6b3e", bottom: "#2b2b33", shoes: "#111", hair: "fedora", hairC: "#2a1a10", sunglasses: true, stache: true, outfit: "coat", bulk: 1.22, seed: 2.2, ...o });
