/* Data-driven EduVerse short: scenes are built from the spec inside timeline.js (window.TL.spec). */
const SP = TLN.spec, SC = TLN.scenes;
document.getElementById("ttl").textContent = SP.title;
document.title = "EduVerse: " + SP.title;

function drawTriangle(t, at) {
  const f = eback(prog(t, at, at + .6)); if (f <= 0) return;
  ctx.save(); ctx.translate(0, -76); ctx.scale(f, f);
  ctx.fillStyle = "#12333a"; ctx.strokeStyle = "#2fe0cd"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, -78); ctx.lineTo(96, 62); ctx.lineTo(-96, 62); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-58, 8); ctx.lineTo(58, 8); ctx.moveTo(0, 8); ctx.lineTo(0, 62); ctx.stroke();
  txt("D", 0, -22, 44, "#f0b429", { font: HAND }); txt("S", -46, 38, 38, "#5ef7e6", { font: HAND }); txt("T", 46, 38, 38, "#5ee39a", { font: HAND });
  ctx.restore();
}
function sHook(t) {
  cafeteria(t);
  if (SP.hookSign) sign(270, 215, 170, 100, "#fff2c2", "#c0392b", SP.hookSign, -.04, 34);
  if (SP.hookProp === "yellowbook") { ctx.save(); ctx.translate(345, 672); ctx.rotate(-.06); ctx.fillStyle = "#0003"; rr(-84, -22, 176, 78, 8); ctx.fill(); ctx.fillStyle = "#ffe14a"; rr(-90, -30, 176, 78, 8); ctx.fill(); ctx.fillStyle = "#e6c200"; ctx.fillRect(-4, -30, 8, 78); txt("ALL", -44, -4, 22, "#c0392b", { font: HAND }); txt("YELLOW", -44, 22, 20, "#c0392b", { font: HAND }); ctx.restore(); }
  const firstMia = LN.findIndex(l => l.who === "MIA"), mS = LN[firstMia].s;
  const enter = eout(prog(t, 0, .8)), zx = lerp(-120, 200, enter), walking = enter < 1;
  const l0 = LN[0], panic = t > .8 && t < l0.e + .2, shake = panic ? Math.sin(t * 22) * .25 : 0;
  const me = eout(prog(t, mS - .95, mS - .05));
  const miaTalking = speaking("MIA", t);
  const mood = speaking("ZED", t) ? (t < l0.e ? "shock" : "worry") : (t > mS ? (t > mS + 3 ? "worry" : "sad") : "worry");
  person(ZED({ x: zx, y: GROUND, s: .95, t, amp: amp("ZED", t), mood: t < l0.e ? "shock" : mood, look: .6, flip: false, walk: walking ? Math.sin(t * 13) : 0, bob: walking ? -Math.abs(Math.sin(t * 13)) * 9 : Math.sin(t * 3.4) * 1.5, lA: panic ? 2.4 + shake : .3, lB: panic ? .6 : .25, rA: panic ? 2.4 - shake : .3, rB: panic ? .6 : .25, tilt: panic ? Math.sin(t * 18) * .05 : (miaTalking ? -.06 : 0) }));
  if (panic) for (let i = 0; i < 4; i++) { const p = (t * 1.5 + i / 4) % 1; ctx.fillStyle = "#7fd6ff"; ctx.beginPath(); ctx.ellipse(zx + (i % 2 ? 1 : -1) * (58 + i * 3), GROUND - 330 + p * 80, 6, 10, 0, 0, 7); ctx.fill(); }
  if (t > mS - .1) person(MIA({ x: lerp(660, 430, me), y: GROUND, s: .95, t, amp: amp("MIA", t), mood: "happy", walk: me < 1 ? Math.sin(t * 13) : 0, bob: me < 1 ? -Math.abs(Math.sin(t * 13)) * 9 : Math.sin(t * 3.4) * 1.5, lA: .25, rA: .3, rB: .3, lB: miaTalking ? 1.5 + Math.sin(t * 5) * .25 : .3, tilt: -.03 }));
}
function sBoard(t) {
  voidBG(t); const s = t - SC.board, B = SP.board;
  const bp = eback(prog(s, .1, .7));
  ctx.save(); ctx.translate(270, 240); ctx.scale(bp, bp);
  ctx.fillStyle = "#0009"; rr(-232, -168, 468, 350, 20); ctx.fill(); ctx.fillStyle = "#0b1a1d"; rr(-235, -172, 468, 350, 20); ctx.fill(); ctx.strokeStyle = "#2fe0cd"; ctx.lineWidth = 4; ctx.stroke();
  txt("LIVE LESSON", -212, -146, 19, "#2fe0cd", { align: "left" }); txt(B.title, 212, -146, 19, "#f0b429", { align: "right" });
  const tipLine = B.tipLine, tipOn = tipLine != null && t > LN[tipLine].s;
  ctx.globalAlpha = tipOn ? Math.max(.15, 1 - prog(t, LN[tipLine].s, LN[tipLine].s + .5)) : 1;
  if (B.draw === "triangle") drawTriangle(t, LN[B.drawLine].s + .5);
  const top = B.rowsTop ?? -92, gap = B.gap ?? 58;
  B.rows.forEach((r, i) => {
    const l = LN[r.line], at = l.s + (r.frac != null ? (l.e - l.s) * r.frac : (r.off || 0)), f = eout(prog(t, at, at + .9)); if (f <= 0) return;
    ctx.save(); ctx.beginPath(); ctx.rect(-225, top + i * gap - 28, 450 * f, 56); ctx.clip(); txt(r.text, 0, top + i * gap, r.size || 28, r.color || "#eceee8", { font: HAND, weight: 700 }); ctx.restore();
  });
  ctx.globalAlpha = 1;
  if (B.checkLine != null) { const ck = eback(prog(t, LN[B.checkLine].s + .2, LN[B.checkLine].s + .6)); if (ck > 0 && !tipOn) { ctx.save(); ctx.translate(196, 124); ctx.scale(ck, ck); ctx.fillStyle = "#5ee39a"; ctx.beginPath(); ctx.arc(0, 0, 26, 0, 7); ctx.fill(); ctx.strokeStyle = "#04200f"; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(-2, 10); ctx.lineTo(13, -10); ctx.stroke(); ctx.restore(); } }
  if (tipOn && B.tip) { const tp = eback(prog(t, LN[tipLine].s + .3, LN[tipLine].s + .8)); ctx.save(); ctx.scale(tp, tp); txt(B.tip.title, 0, -100, 34, "#f0b429", { font: HAND, stroke: "#000", sw: 6 });
    B.tip.chips.forEach(([n, c, off], i) => { const f = eback(prog(t, LN[tipLine].s + off, LN[tipLine].s + off + .4)); if (f <= 0) return; ctx.save(); ctx.translate(0, -30 + i * 62); ctx.scale(f, f); ctx.fillStyle = c; rr(-135, -24, 270, 48, 14); ctx.fill(); txt(n, 0, 1, 22, "#071a18", {}); ctx.restore(); });
    ctx.restore(); }
  ctx.restore();
  const kp = eback(prog(s, 0, .7)), ka = amp("KNOVO", t);
  knovo(lerp(700, 405, eout(prog(s, 0, .6))), 585, t, .8 * Math.max(.01, kp), ka, "happy");
  const cheerLine = LN.findIndex((l, i) => l.cheer && t >= l.s && t <= l.e + 1.2), cheer = cheerLine >= 0;
  const think = LN.some(l => l.who === "ZED" && !l.cheer && t >= l.s && t <= l.e + .3);
  person(ZED({ x: 120, y: GROUND + 8, s: .84, t, amp: amp("ZED", t), mood: cheer ? "shock" : "happy", flip: true, look: .8, lA: cheer ? 2.7 + Math.sin(t * 9) * .3 : (think ? 1.6 : .3), lB: cheer ? .4 : .5, rA: cheer ? 2.7 - Math.sin(t * 9) * .3 : .3, rB: .3, bob: cheer ? -Math.abs(Math.sin(t * 8)) * 12 : Math.sin(t * 3.4) * 1.5, tilt: think ? -.1 : 0 }));
  if (cheer) { const l = LN[cheerLine], f = eback(prog(t, l.s, l.s + .5)); ctx.save(); ctx.translate(48, 470); ctx.scale(f, f); ctx.fillStyle = "#f0b429"; ctx.beginPath(); ctx.arc(0, 0, 28, 0, 7); ctx.fill(); ctx.fillStyle = "#fff6c4"; ctx.beginPath(); ctx.arc(-7, -7, 10, 0, 7); ctx.fill(); ctx.fillStyle = "#666"; rr(-12, 26, 24, 15, 3); ctx.fill(); ctx.strokeStyle = "#f0b429"; ctx.lineWidth = 5; for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4 + t * 2; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 40, Math.sin(an) * 40); ctx.lineTo(Math.cos(an) * 58, Math.sin(an) * 58); ctx.stroke(); } ctx.restore(); }
}
function sEnd(t) {
  const s = t - SC.end; voidBG(t);
  const p = eback(prog(s, .0, .7));
  ctx.save(); ctx.translate(270, 240); ctx.scale(p, p); ctx.shadowColor = "#f0b429"; ctx.shadowBlur = 50; logo(0, 0, 210); ctx.restore();
  ctx.globalAlpha = eout(prog(s, .4, 1)); txt("EduVerse", 270, 430, 74, "#f0b429", { font: "Georgia,serif", stroke: "#000", sw: 10, weight: 700 });
  ctx.globalAlpha = eout(prog(s, .9, 1.5)); txt("Notes. Flashcards. Mock papers.", 270, 495, 25, "#eceee8", { font: "system-ui,Arial,sans-serif", weight: 700 }); txt("Plus Knovo, your AI study tutor.", 270, 530, 25, "#2fe0cd", { font: "system-ui,Arial,sans-serif", weight: 700 });
  ctx.globalAlpha = eback(prog(s, 1.6, 2.2)); ctx.save(); ctx.translate(270, 610); const pl = 1 + Math.sin(t * 5) * .03; ctx.scale(pl, pl); ctx.fillStyle = "#f0b429"; rr(-205, -34, 410, 68, 34); ctx.fill(); txt("LAUNCHING JANUARY 2027", 0, 2, 26, "#2a1d00", {}); ctx.restore();
  ctx.globalAlpha = eout(prog(s, 2.4, 3)); txt("Cambridge O Level • IGCSE • A Level • IAL", 270, 672, 20, "#8b939c", { font: "system-ui,Arial,sans-serif", weight: 700 }); txt("Follow for more study shorts", 270, 712, 22, "#eceee8", { font: "system-ui,Arial,sans-serif", weight: 700 });
  ctx.globalAlpha = 1;
  person(ZED({ x: 80, y: 945, s: .52, t, mood: "joy", flip: true, rA: 2.8 + Math.sin(t * 6) * .2, rB: .3, bob: Math.sin(t * 4) }));
  person(MIA({ x: 460, y: 945, s: .52, t, amp: amp("MIA", t), mood: "joy", lA: 2.8 + Math.sin(t * 6) * .2, lB: .3, bob: Math.sin(t * 4) }));
  knovo(270, 800, t, .46, 0, "joy");
}
function sCd(t) { // countdown card
  voidBG(t);
  const p = eback(prog(t, 0, .6));
  ctx.save(); ctx.translate(270, 105); ctx.scale(p, p); ctx.shadowColor = "#f0b429"; ctx.shadowBlur = 30; logo(0, 0, 120); ctx.restore();
  const pulse = 1 + Math.sin(t * 6) * .035, k = eback(prog(t, .2, .9));
  ctx.save(); ctx.translate(270, 245); ctx.scale(k * pulse, k * pulse);
  txt(SP.big[0], 0, 0, SP.big[0].length > 3 ? 92 : 150, "#f0b429", { font: "Georgia,serif", stroke: "#000", sw: 14, weight: 700 }); ctx.restore();
  ctx.save(); ctx.translate(270, 350); ctx.scale(k, k); txt(SP.big[1], 0, 0, 46, "#fff", { stroke: "#000", sw: 12 }); ctx.restore();
  ctx.globalAlpha = eout(prog(t, 1, 1.6)); txt(SP.sub, 270, 405, 24, "#2fe0cd", { font: "system-ui,Arial,sans-serif", weight: 700 }); ctx.globalAlpha = 1;
  person(ZED({ x: 100, y: 735, s: .84, t, amp: amp("ZED", t), mood: speaking("ZED", t) ? "happy" : "joy", flip: true, rA: 2.6 + Math.sin(t * 6) * .25, rB: .3, bob: -Math.abs(Math.sin(t * 5)) * 6 }));
  person(MIA({ x: 440, y: 735, s: .84, t, amp: amp("MIA", t), mood: speaking("MIA", t) ? "happy" : "joy", lA: 2.6 + Math.sin(t * 6 + 1) * .25, lB: .3, bob: -Math.abs(Math.sin(t * 5 + 1)) * 6 }));
  knovo(270, 600, t, .6, amp("KNOVO", t), "happy");
  if (SP.confetti) { const r = seeded(5); for (let i = 0; i < 60; i++) { const x = r() * W, sp = 90 + r() * 140, ph = r() * 6, c = ["#f0b429", "#2fe0cd", "#ff7fb5", "#5ee39a"][i % 4]; const y = (t * sp + ph * 120) % 980 - 40; ctx.fillStyle = c; ctx.save(); ctx.translate(x + Math.sin(t * 3 + ph) * 20, y); ctx.rotate(t * 4 + ph); ctx.fillRect(-5, -3, 10, 6); ctx.restore(); } }
}

const ORDER = SP.kind === "countdown" ? [["cd", sCd]] : [["hook", sHook], ["board", sBoard], ["end", sEnd]];
function render(t) {
  t = clamp(t, 0, DUR - .001);
  let idx = 0; ORDER.forEach(([n], i) => { if (t >= SC[n]) idx = i; });
  const n = ORDER[idx][0], a = SC[n], b = idx + 1 < ORDER.length ? SC[ORDER[idx + 1][0]] : DUR;
  ctx.save(); ctx.clearRect(0, 0, W, H);
  const z = (n === "end" || n === "cd") ? 1 : 1 + .05 * (t - a) / (b - a);
  ctx.translate(270, 520); ctx.scale(z, z); ctx.translate(-270, -520);
  ORDER[idx][1](t);
  ctx.restore();
  Object.values(SC).forEach(x => { const d = t - x; if (x > 0 && d >= 0 && d < .3) { ctx.fillStyle = `rgba(255,255,255,${.8 * (1 - d / .3)})`; ctx.fillRect(0, 0, W, H); } });
  if (n !== "end") caption(t);
  const v = ctx.createRadialGradient(270, 480, 380, 270, 480, 720); v.addColorStop(0, "#0000"); v.addColorStop(1, "#0005"); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  if (n !== "end") txt("EduVerse", 470, 34, 20, "#f0b429", { font: "Georgia,serif", stroke: "#000", sw: 5, weight: 700 });
}
const audio = new Audio("episodes/" + EPID + "/voice.mp3"); let raf = 0;
function loop() {
  const t = audio.currentTime; render(t); document.getElementById("clock").textContent = t.toFixed(1) + " / " + DUR.toFixed(1) + "s";
  if (audio.ended || t >= DUR - .05) { document.getElementById("cover").style.display = "flex"; return; }
  raf = requestAnimationFrame(loop);
}
function start() { cancelAnimationFrame(raf); audio.currentTime = 0; audio.play().catch(() => {}); document.getElementById("cover").style.display = "none"; loop(); }
document.getElementById("cover").onclick = start; document.getElementById("replay").onclick = start;
document.getElementById("mute").onclick = e => { audio.muted = !audio.muted; e.target.textContent = "Sound: " + (audio.muted ? "off" : "on"); };
window.EVCartoon = { render, DUR, ready: Promise.all(loads) };
Promise.all(loads).then(() => render(+(new URLSearchParams(location.search).get("t") || 6)));
