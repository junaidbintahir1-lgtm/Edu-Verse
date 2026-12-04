/* "Myth Busted #1": Zed believes three study myths; Knovo and Mia bust them. Timings come from window.TL. */
const SC = TLN.scenes, ST = TLN.stamps;
const LID = id => LN.find(l => l.id === id);
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const pulse = (t, k = 4) => Math.exp(-(((t % .6) + .6) % .6) / .6 * k);
const segOf = t => t >= SC.end ? "end" : t >= SC.s3 ? "s3" : t >= SC.s2 ? "s2" : t >= SC.s1 ? "s1" : "intro";

/* ---------- backgrounds ---------- */
function library(t) {
  const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, "#6b4a2c"); g.addColorStop(1, "#4a301b"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 700);
  const cols = ["#c0392b", "#2a6fb0", "#e0a526", "#2e9d6a", "#8e44ad", "#d35400", "#16a0a0", "#b8325c"];
  [150, 300, 450].forEach((y, row) => {
    ctx.fillStyle = "#3a2312"; ctx.fillRect(0, y, W, 14); let x = 6; const r = seeded(40 + row);
    while (x < W - 10) { const w = 14 + r() * 20, h = 60 + r() * 50, c = cols[Math.floor(r() * cols.length)]; ctx.fillStyle = c; rr(x, y - h, w, h, 3); ctx.fill(); ctx.fillStyle = "#ffffff40"; ctx.fillRect(x + 3, y - h + 8, w - 6, 3); ctx.fillRect(x + 3, y - h + 20, w - 6, 3); x += w + 2; if (r() < .12) x += 24; }
  });
  ctx.fillStyle = "#3a2312"; ctx.fillRect(0, 464, W, 12);
  sign(400, 40, 190, 54, "#fff6d8", "#5a3a22", ["SHHH! QUIET"], 0, 22);
  const lg = ctx.createRadialGradient(440, 560, 10, 440, 560, 300); lg.addColorStop(0, "rgba(255,210,120,.28)"); lg.addColorStop(1, "rgba(255,210,120,0)"); ctx.fillStyle = lg; ctx.fillRect(0, 300, W, 400);
  ctx.fillStyle = "#8a6a45"; ctx.fillRect(0, 700, W, H - 700); ctx.strokeStyle = "#755733"; ctx.lineWidth = 3; for (let y = 700, d = 24; y < H; y += d, d *= 1.2) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
}
function bedroom(t, sleepy) {
  const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, "#232a58"); g.addColorStop(1, "#141a3a"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 700);
  // window + moon
  ctx.fillStyle = "#0a1030"; rr(300, 120, 190, 250, 10); ctx.fill(); const r = seeded(9); for (let i = 0; i < 18; i++) { ctx.fillStyle = `rgba(255,255,255,${.3 + .6 * Math.abs(Math.sin(t * 2 + i))})`; ctx.fillRect(306 + r() * 178, 126 + r() * 238, 2, 2); }
  ctx.fillStyle = "#fdf3c0"; ctx.beginPath(); ctx.arc(410, 200, 34, 0, 7); ctx.fill(); ctx.fillStyle = "#0a1030"; ctx.beginPath(); ctx.arc(424, 192, 30, 0, 7); ctx.fill();
  ctx.strokeStyle = "#5a4a3a"; ctx.lineWidth = 9; ctx.strokeRect(300, 120, 190, 250); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(395, 120); ctx.lineTo(395, 370); ctx.moveTo(300, 245); ctx.lineTo(490, 245); ctx.stroke();
  // clock
  ctx.fillStyle = "#06080f"; rr(40, 150, 200, 80, 12); ctx.fill(); ctx.strokeStyle = "#ff4d5e"; ctx.lineWidth = 3; ctx.stroke();
  const m = 3 + Math.floor((t - SC.s2) / 4); txt(`3:0${Math.min(9, m)} AM`, 140, 192, 44, "#ff4d5e", { font: "'Courier New',monospace", weight: 700 });
  sign(60, 300, 130, 56, "#e8e2cf", "#2a2f55", ["EXAM IN", "3 DAYS"], -.05, 20);
  ctx.fillStyle = "#2c2418"; ctx.fillRect(0, 700, W, H - 700); ctx.fillStyle = "#3a2f20"; ctx.fillRect(0, 700, W, 8);
}
function desk(w, lampOn) {
  ctx.fillStyle = "#7a5a38"; ctx.fillRect(0, 650, w, 18); ctx.fillStyle = "#5e432a"; ctx.fillRect(0, 668, w, H - 668);
  ctx.fillStyle = "#4a3320"; ctx.fillRect(w - 14, 668, 14, H - 668);
}
function can(x, y, c, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = "#0003"; ctx.beginPath(); ctx.ellipse(0, 0, 18, 5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = c; rr(-15, -50, 30, 50, 6); ctx.fill(); ctx.fillStyle = "#d9dde2"; rr(-15, -50, 30, 9, 4); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(3, -40); ctx.lineTo(-7, -22); ctx.lineTo(0, -22); ctx.lineTo(-4, -8); ctx.lineTo(8, -28); ctx.lineTo(1, -28); ctx.closePath(); ctx.fill(); ctx.restore();
}

/* ---------- shared bits ---------- */
function mythCard(t, seg, n, text) {
  const t0 = SC[seg], p = eback(prog(t, t0 + .15, t0 + .6)), busted = t >= ST[seg];
  ctx.save(); ctx.translate(270, 78 - (1 - p) * 140);
  ctx.fillStyle = "#0008"; rr(-222, -36, 452, 84, 20); ctx.fill(); ctx.fillStyle = busted ? "#3a0f14" : "#10141a"; rr(-226, -40, 452, 84, 20); ctx.fill(); ctx.strokeStyle = busted ? "#e63946" : "#f0b429"; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = busted ? "#e63946" : "#f0b429"; rr(-226, -40, 112, 30, [20, 0, 14, 0]); ctx.fill(); txt("MYTH #" + n, -170, -25, 19, busted ? "#fff" : "#2a1d00", {});
  txt(text, 5, 12, text.length > 34 ? 21 : 25, "#fff", { font: HAND, weight: 700 });
  if (busted) { const f = eout(prog(t, ST[seg] + .1, ST[seg] + .4)); ctx.strokeStyle = "#e63946"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-210, 12); ctx.lineTo(-210 + 430 * f, 12); ctx.stroke(); }
  ctx.restore();
}
function stamp(t, seg) {
  const t0 = ST[seg]; if (t < t0 || t > t0 + 1.35) return; const a = prog(t, t0, t0 + .16), k = lerp(2.7, 1, eout(a)) * (1 - .35 * eout(prog(t, t0 + 1.05, t0 + 1.35)));
  ctx.save(); ctx.translate(270, 440); ctx.rotate(-.14); ctx.scale(k, k); ctx.globalAlpha = Math.min(1, a * 2) * (1 - prog(t, t0 + 1.05, t0 + 1.35));
  ctx.font = "900 92px 'Arial Black',Impact,sans-serif"; const w = ctx.measureText("BUSTED!").width + 50;
  ctx.fillStyle = "#0006"; rr(-w / 2 + 8, -78 + 10, w, 150, 14); ctx.fill();
  ctx.fillStyle = "#fff"; rr(-w / 2, -78, w, 150, 14); ctx.fill(); ctx.strokeStyle = "#e63946"; ctx.lineWidth = 11; rr(-w / 2 + 8, -70, w - 16, 134, 10); ctx.stroke();
  txt("BUSTED!", 0, -2, 92, "#e63946", {}); ctx.restore();
  const s = t - t0; if (s < .6) { const r = seeded(3); for (let i = 0; i < 18; i++) { const ang = r() * 6.28, d = 60 + 300 * eout(s / .6) * (.5 + r()); ctx.fillStyle = ["#e63946", "#f0b429", "#fff"][i % 3]; ctx.globalAlpha = 1 - s / .6; ctx.save(); ctx.translate(270 + Math.cos(ang) * d, 440 + Math.sin(ang) * d); ctx.rotate(ang * 3 + s * 8); ctx.fillRect(-7, -3, 14, 6); ctx.restore(); } ctx.globalAlpha = 1; }
  if (s < .22) { ctx.fillStyle = `rgba(255,255,255,${.55 * (1 - s / .22)})`; ctx.fillRect(0, 0, W, H); }
}
const shakeAt = t => { for (const k in ST) { const s = t - ST[k]; if (s >= 0 && s < .4) return [Math.sin(s * 90) * 11 * (1 - s / .4), Math.cos(s * 77) * 9 * (1 - s / .4)]; } return [0, 0]; };
function wipe(t, seg) { const s = t - SC[seg]; if (seg === "intro" || s > .32) return; const f = s / .32; ctx.fillStyle = "#2fe0cd"; ctx.fillRect(-W * (1 - 0) + W * 2 * f - W, 0, W, H); ctx.fillStyle = "#f0b429"; ctx.fillRect(-W + W * 2 * f - W - 40, 0, 40, H); }
function confetti(t, since) {
  const r = seeded(5); for (let i = 0; i < 60; i++) { const x = r() * W, sp = 80 + r() * 150, ph = r() * 6, c = ["#f0b429", "#2fe0cd", "#ff7fb5", "#5ee39a"][i % 4]; const y = ((t - since) * sp + ph * 130) % 1000 - 40; ctx.fillStyle = c; ctx.save(); ctx.translate(x + Math.sin(t * 3 + ph) * 22, y); ctx.rotate(t * 4 + ph); ctx.fillRect(-5, -3, 10, 6); ctx.restore(); }
}
const dance = (t, off = 0) => .5 + .5 * Math.sin(Math.PI * (t / .6 + off));

/* ---------- scenes ---------- */
function sIntro(t) {
  voidBG(t); const P = pulse(t, 5), h = LID("h");
  // title card
  const p = eback(prog(t, .15, .7)); ctx.save(); ctx.translate(270, 170); ctx.rotate(-.05); ctx.scale(p, p);
  ctx.fillStyle = "#0007"; rr(-216, -84 + 12, 440, 190, 24); ctx.fill(); ctx.fillStyle = "#e63946"; rr(-220, -90, 440, 190, 24); ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 6; rr(-208, -78, 416, 166, 16); ctx.stroke();
  txt("MYTH", 0, -34, 86, "#fff", { stroke: "#7a0f1b", sw: 12 }); txt("BUSTED!", 0, 44, 86, "#f0b429", { stroke: "#7a0f1b", sw: 12 }); ctx.restore();
  ctx.globalAlpha = eout(prog(t, .8, 1.3)); txt("STUDY EDITION  •  EP. 1", 270, 300, 22, "#5ef7e6", { font: "system-ui,Arial,sans-serif" }); ctx.globalAlpha = 1;
  // three myth cards
  [["1", "Rereading"], ["2", "All-nighters"], ["3", "Cramming"]].forEach(([n, w], i) => {
    const at = 1.5 + i * .55, q = eback(prog(t, at, at + .4)); if (q <= 0) return; ctx.save(); ctx.translate(100 + i * 170, 400 + Math.sin(t * 2 + i) * 5); ctx.rotate((i - 1) * .06); ctx.scale(q, q);
    ctx.fillStyle = "#0008"; rr(-70, -48 + 6, 144, 96, 14); ctx.fill(); ctx.fillStyle = "#10141a"; rr(-74, -48, 144, 96, 14); ctx.fill(); ctx.strokeStyle = "#f0b429"; ctx.lineWidth = 4; ctx.stroke();
    txt("MYTH #" + n, 0, -22, 18, "#f0b429", {}); txt(w, 0, 14, 21, "#fff", { font: HAND, weight: 700 }); txt("?", 0, -50, 0, "#fff", {}); ctx.restore();
  });
  const ka = amp("KNOVO", t); knovo(270, 650, t, .95 * (1 + .02 * P), ka, ka > .1 ? "happy" : "joy");
  person(ZED({ x: 82, y: 905, s: .55, t, mood: t > 2.4 ? "smirk" : "happy", flip: true, bob: Math.sin(t * 3.4) * 2, lA: .3, rA: .3 }));
}
function sLib(t) {
  library(t); const m1 = LID("m1"), b1 = LID("b1"), z1 = LID("z1");
  const cnt = t < m1.s ? 1 : Math.min(5, 1 + Math.floor((t - m1.s) / ((m1.e - m1.s) / 5))), bust = t >= ST.s1, quiz = eback(prog(t, ST.s1 + .5, ST.s1 + .9));
  const shock = t >= z1.s - .2;
  const z = { x: 170, y: 770, s: 1, t, amp: amp("ZED", t), mood: shock ? "shock" : (t < b1.s ? "happy" : "worry"), flip: false, look: shock ? 0 : Math.sin(t * 5) * .8, lA: .35, rA: .35, lB: .5, rB: .5, tilt: shock ? 0 : Math.sin(t * 2.5) * .04, bob: -pulse(t, 6) * 3 };
  person(ZED(z)); desk(400);
  // book
  ctx.save(); ctx.translate(170, 648); const closed = t >= z1.s + .1; const bk = closed ? 0 : 1;
  if (!closed) { ctx.fillStyle = "#c0392b"; rr(-88, -34, 176, 38, 6); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(-82, -22); ctx.lineTo(-82, -2); ctx.lineTo(0, -8); ctx.lineTo(82, -2); ctx.lineTo(82, -22); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#bbb"; ctx.lineWidth = 2; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-70, -22 + i * 5); ctx.lineTo(-10, -24 + i * 5); ctx.moveTo(10, -24 + i * 5); ctx.lineTo(70, -22 + i * 5); ctx.stroke(); } }
  else { ctx.fillStyle = "#c0392b"; rr(-70, -24, 140, 26, 5); ctx.fill(); txt("NOTES", 0, -10, 15, "#fff", {}); }
  ctx.restore();
  // read counter
  const rp = eback(prog(t, m1.s + .1, m1.s + .5)); if (rp > 0) { ctx.save(); ctx.translate(405, 300); ctx.scale(rp, rp); ctx.fillStyle = "#10141a"; rr(-100, -50, 200, 100, 18); ctx.fill(); ctx.strokeStyle = "#f0b429"; ctx.lineWidth = 4; ctx.stroke(); txt("TIMES READ", 0, -28, 17, "#f0b429", {}); const bump = 1 + .25 * Math.exp(-((t - m1.s - .1) % ((m1.e - m1.s) / 5)) * 9); ctx.scale(bump, bump); txt("x" + cnt, 0, 12, 54, "#fff", {}); ctx.restore(); }
  // quiz note
  if (quiz > 0) { ctx.save(); ctx.translate(405, 560); ctx.rotate(.06); ctx.scale(quiz, quiz); ctx.fillStyle = "#fff6a8"; rr(-92, -52, 184, 104, 6); ctx.fill(); txt("SURPRISE QUIZ", 0, -30, 17, "#7a5a00", { font: HAND }); txt("2 / 10", 0, 14, 48, "#e63946", { font: HAND }); ctx.restore(); }
  // Knovo busts
  const kin = eout(prog(t, b1.s - .45, b1.s + .1)), kout = 1 - eout(prog(t, z1.e + .2, z1.e + .6));
  if (kin > 0 && t < SC.s2) { const ka = amp("KNOVO", t), kx = lerp(640, 440, kin) + (1 - kout) * 200; knovo(kx, 520 + (kin < 1 ? -20 * Math.sin(kin * 3) : 0), t, .8, ka, ka > .1 ? "happy" : "joy"); }
  mythCard(t, "s1", 1, "Reading notes 5 times is the best way to study");
}
function sBed(t) {
  const m2 = LID("m2"), b2 = LID("b2"), z2 = LID("z2");
  const asleep = t >= z2.s - .1, mia = eout(prog(t, b2.s - .7, b2.s - .05)), n = Math.max(0, Math.min(6, Math.floor((t - m2.s - .6) / .55) + 1));
  bedroom(t, asleep);
  const jit = !asleep ? Math.min(1, n / 6) : 0;
  person(ZED({ x: 170, y: 770, s: 1, t, amp: amp("ZED", t), mood: asleep ? "joy" : (t < b2.s ? "shock" : "worry"), flip: false, look: Math.sin(t * 9) * .5, lA: .3, rA: .3, lB: .5, rB: .5, tilt: asleep ? .5 : Math.sin(t * 31) * .025 * jit, bob: asleep ? 34 : Math.sin(t * 37) * 3 * jit - pulse(t, 6) * 2 }));
  desk(380);
  // lamp
  ctx.strokeStyle = "#9aa3ad"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(52, 650); ctx.lineTo(70, 560); ctx.lineTo(112, 540); ctx.stroke(); ctx.fillStyle = "#f0b429"; ctx.beginPath(); ctx.moveTo(98, 528); ctx.lineTo(132, 548); ctx.lineTo(150, 520); ctx.lineTo(116, 500); ctx.closePath(); ctx.fill();
  // cans
  const pos = [[285, 650], [323, 650], [361, 650], [304, 600], [342, 600], [323, 550]], cc = ["#2fb8e0", "#e0b72f", "#7ae02f", "#e0572f", "#b02fe0", "#2fe08c"];
  for (let i = 0; i < n; i++) { const a = eback(prog(t, m2.s + .6 + i * .55, m2.s + .6 + i * .55 + .25)); can(pos[i][0], pos[i][1] - (1 - a) * 120, cc[i], a); }
  // papers
  ctx.fillStyle = "#f4f1e6"; ctx.save(); ctx.translate(150, 650); ctx.rotate(-.05); rr(-70, -10, 140, 12, 2); ctx.fill(); ctx.restore();
  if (!asleep && n > 2) { const r = seeded(Math.floor(t * 20)); for (let i = 0; i < 6; i++) { ctx.strokeStyle = "#f0b429"; ctx.lineWidth = 3; const a = r() * 6.28; ctx.beginPath(); ctx.moveTo(170 + Math.cos(a) * 105, 470 + Math.sin(a) * 100); ctx.lineTo(170 + Math.cos(a) * 130, 470 + Math.sin(a) * 125); ctx.stroke(); } }
  // Zzz
  if (asleep) for (let i = 0; i < 3; i++) { const s = (t - z2.s + .1 - i * .5), p = prog(s, 0, 1.6); if (s > 0 && p < 1) { ctx.globalAlpha = Math.sin(p * Math.PI); txt("Z", 240 + i * 24 + Math.sin(t * 2 + i) * 8, 430 - p * 130, 34 + i * 12, "#fff", { stroke: "#2a2f55", sw: 8 }); } } ctx.globalAlpha = 1;
  if (asleep) { ctx.fillStyle = `rgba(8,10,30,${.35 * eout(prog(t, z2.s - .1, z2.s + .8))})`; ctx.fillRect(0, 0, W, H); }
  if (mia > 0) { const ma = amp("MIA", t); person(MIA({ x: lerp(680, 430, mia), y: 850, s: .85, t, amp: ma, mood: speaking("MIA", t) ? "worry" : "smirk", walk: mia < 1 ? Math.sin(t * 13) : 0, bob: mia < 1 ? -Math.abs(Math.sin(t * 13)) * 7 : Math.sin(t * 3.4) * 1.5, lA: .3, rA: .3, rB: speaking("MIA", t) ? 1.2 : .3, tilt: -.03 })); }
  mythCard(t, "s2", 2, "All-nighters make me smarter");
}
function sCram(t) {
  cafeteria(t); const m3 = LID("m3"), b3 = LID("b3"), z3 = LID("z3"), k3 = LID("k3");
  const days = ["M", "T", "W", "T", "F", "S", "S"], good = t >= b3.s - .05;
  // board
  ctx.fillStyle = "#0008"; rr(46, 160, 456, 330, 20); ctx.fill(); ctx.fillStyle = "#fbfaf4"; rr(40, 154, 456, 330, 20); ctx.fill(); ctx.strokeStyle = "#a47a44"; ctx.lineWidth = 10; ctx.stroke();
  const flash = !good && Math.sin(t * 9) > 0;
  txt(good ? "A LITTLE EACH DAY" : "EXAM: TOMORROW!", 268, 204, good ? 32 : 36, good ? "#12a07a" : (flash ? "#e63946" : "#b0202d"), { font: HAND, weight: 700 });
  days.forEach((d, i) => { const x = 62 + i * 60; ctx.fillStyle = "#eef0f4"; rr(x, 250, 52, 120, 10); ctx.fill(); txt(d, x + 26, 270, 20, "#6b7480", { font: HAND });
    const at = b3.s + .25 + i * .38, c = eback(prog(t, at, at + .25)); if (good && c > 0) { ctx.save(); ctx.translate(x + 26, 320); ctx.scale(c, c); ctx.fillStyle = "#5ee39a"; ctx.beginPath(); ctx.arc(0, 0, 20, 0, 7); ctx.fill(); ctx.strokeStyle = "#04200f"; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(-2, 8); ctx.lineTo(10, -8); ctx.stroke(); ctx.restore(); txt("15m", x + 26, 352, 14, "#12a07a", { font: HAND }); }
    else if (!good) txt(i === 6 ? "!!" : "-", x + 26, 320, 28, i === 6 ? "#e63946" : "#b0b6c0", { font: HAND }); });
  if (!good) { const pk = eout(prog(t, m3.s + .3, m3.e)); for (let i = 0; i < Math.floor(pk * 9); i++) { ctx.fillStyle = "#fff"; ctx.strokeStyle = "#999"; ctx.lineWidth = 2; ctx.save(); ctx.translate(380 + (i % 3) * 38 - 40 + Math.sin(i) * 6, 442 - Math.floor(i / 3) * 12); ctx.rotate(Math.sin(i * 7) * .15); rr(-30, -8, 60, 16, 3); ctx.fill(); ctx.stroke(); ctx.restore(); } txt("ALL THE NOTES", 270, 450, 20, "#e63946", { font: HAND }); }
  txt("EXAM", 268, 230, 0, "#000", {});
  const relief = t >= z3.s, ka = amp("KNOVO", t), kin = eout(prog(t, b3.s - .45, b3.s + .1));
  person(ZED({ x: 120, y: 790, s: .95, t, amp: amp("ZED", t), mood: relief ? "happy" : (t < b3.s ? "worry" : "shock"), flip: true, look: .6, lA: relief ? 2.6 + Math.sin(t * 8) * .3 : .3, rA: .3, tilt: relief ? 0 : Math.sin(t * 25) * .02, bob: relief ? -Math.abs(Math.sin(t * 7)) * 6 : Math.sin(t * 3.4) }));
  if (kin > 0) knovo(lerp(660, 420, kin), 640, t, .82, ka, ka > .1 ? "happy" : "joy");
  if (t >= k3.s) { for (let i = 0; i < 4; i++) { const s = t - k3.s - i * .4; if (s < 0) continue; const f = eback(prog(s, 0, .4)); ctx.save(); ctx.translate(310 + i * 54, 500 - Math.sin(t * 3 + i) * 6); ctx.rotate((i - 1.5) * .15); ctx.scale(f, f); ctx.fillStyle = ["#f0b429", "#2fe0cd", "#ff7fb5", "#5ee39a"][i]; rr(-24, -17, 48, 34, 6); ctx.fill(); txt("?", 0, 1, 24, "#10141a", {}); ctx.restore(); } }
  mythCard(t, "s3", 3, "I'll learn everything the night before");
}
function sEnd(t) {
  const s = t - SC.end; voidBG(t); const P = Math.exp(-((s % .6)) / .6 * 4);
  const p = eback(prog(s, 0, .6)); ctx.save(); ctx.translate(270, 240); ctx.scale(p * (1 + .04 * P), p * (1 + .04 * P)); ctx.shadowColor = "#f0b429"; ctx.shadowBlur = 50; logo(0, 0, 210); ctx.restore();
  ctx.globalAlpha = eout(prog(s, .3, .9)); txt("EduVerse", 270, 430, 74, "#f0b429", { font: "Georgia,serif", stroke: "#000", sw: 10, weight: 700 });
  ctx.globalAlpha = eout(prog(s, .7, 1.2)); txt("Notes. Flashcards. Mock papers.", 270, 495, 25, "#eceee8", { font: "system-ui,Arial,sans-serif", weight: 700 }); txt("Plus Knovo, your AI study tutor.", 270, 530, 25, "#2fe0cd", { font: "system-ui,Arial,sans-serif", weight: 700 });
  ctx.globalAlpha = eback(prog(s, 1.3, 1.9)); ctx.save(); ctx.translate(270, 610); const pl = 1 + .04 * P; ctx.scale(pl, pl); ctx.fillStyle = "#f0b429"; rr(-205, -34, 410, 68, 34); ctx.fill(); txt("LAUNCHING JANUARY 2027", 0, 2, 26, "#2a1d00", {}); ctx.restore();
  ctx.globalAlpha = eout(prog(s, 2, 2.6)); txt("Cambridge O Level • IGCSE • A Level • IAL", 270, 672, 20, "#8b939c", { font: "system-ui,Arial,sans-serif", weight: 700 }); txt("Follow for more study cartoons", 270, 712, 22, "#eceee8", { font: "system-ui,Arial,sans-serif", weight: 700 });
  ctx.globalAlpha = 1;
  const a = dance(t, 0), a2 = dance(t, 1);
  person(ZED({ x: 80, y: 945, s: .52, t, mood: "joy", flip: true, lA: .4 + 2.3 * a, rA: .4 + 2.3 * (1 - a), bob: -P * 6 })); person(MIA({ x: 460, y: 945, s: .52, t, amp: amp("MIA", t), mood: "joy", lA: .4 + 2.3 * a2, rA: .4 + 2.3 * (1 - a2), bob: -P * 6 }));
  knovo(270, 800, t, .46, 0, "joy"); confetti(t, SC.end);
}
function cam(t, seg) {
  const z = (a, b, k, cx, cy) => { const f = eio(prog(t, a, b)); return [lerp(1, k, f), lerp(270, cx, f), lerp(480, cy, f)]; };
  if (seg === "intro") return [1 + .05 * prog(t, 0, SC.s1), 270, 480];
  if (seg === "s1") { const z1 = LID("z1"); return t < z1.s - .25 ? [1 + .03 * prog(t, SC.s1, z1.s), 270, 480] : z(z1.s - .25, z1.s + .2, 1.55, 170, 470); }
  if (seg === "s2") { const z2 = LID("z2"); return t < z2.s - .5 ? [1 + .06 * prog(t, SC.s2, z2.s), 270, 480] : z(z2.s - .5, z2.s + .3, 1.6, 170, 520); }
  if (seg === "s3") { const z3 = LID("z3"); return t < z3.s - .2 ? [1 + .03 * prog(t, SC.s3, z3.s), 270, 480] : z(z3.s - .2, z3.s + .25, 1.35, 150, 520); }
  return [1, 270, 480];
}
function render(t) {
  t = clamp(t, 0, DUR - .001); const seg = segOf(t), [k, c0x, c0y] = cam(t, seg), cx = clamp(c0x, 270 / k, W - 270 / k), cy = clamp(c0y, 480 / k, H - 480 / k), [sx, sy] = shakeAt(t);
  ctx.save(); ctx.clearRect(0, 0, W, H); ctx.translate(sx, sy); ctx.translate(270, 480); ctx.scale(k, k); ctx.translate(-cx, -cy + 0); ctx.translate(0, 0);
  // keep the camera centred on the focus point
  ({ intro: sIntro, s1: sLib, s2: sBed, s3: sCram, end: sEnd })[seg](t);
  ctx.restore();
  // overlays that do not follow the camera
  ["s1", "s2", "s3"].forEach(sg => { if (seg === sg) stamp(t, sg); });
  wipe(t, seg);
  const v = ctx.createRadialGradient(270, 480, 380, 270, 480, 720); v.addColorStop(0, "#0000"); v.addColorStop(1, "#0006"); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  if (seg !== "end") { txt("EduVerse", 470, 936, 20, "#f0b429", { font: "Georgia,serif", stroke: "#000", sw: 5, weight: 700 }); }
  caption(t);
}
const audio = new Audio("episodes/myth1/voice.mp3"); let raf = 0;
function loop() { const t = audio.currentTime; render(t); document.getElementById("clock").textContent = t.toFixed(1) + " / " + DUR.toFixed(1) + "s"; if (audio.ended || t >= DUR - .05) { document.getElementById("cover").style.display = "flex"; return; } raf = requestAnimationFrame(loop); }
function start() { cancelAnimationFrame(raf); audio.currentTime = 0; audio.play().catch(() => {}); document.getElementById("cover").style.display = "none"; loop(); }
document.getElementById("cover").onclick = start; document.getElementById("replay").onclick = start;
document.getElementById("mute").onclick = e => { audio.muted = !audio.muted; e.target.textContent = "Sound: " + (audio.muted ? "off" : "on"); };
window.EVCartoon = { render, DUR, ready: Promise.all(loads) };
Promise.all(loads).then(() => render(+(new URLSearchParams(location.search).get("t") || 12)));
