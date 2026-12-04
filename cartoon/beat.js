/* "The Quadratic Formula Rap": every visual is locked to the beat in window.TL (bpm, drop, p2, ex, end). */
const B = TLN.beat, BAR = TLN.bar, DROP = TLN.drop, P2 = TLN.p2, EX = TLN.ex, END = TLN.end;
const LID = id => LN.find(l => l.id === id);
const pulse = (t, k = 4.5) => Math.exp(-(((t % B) + B) % B) / B * k);
const barPulse = t => Math.exp(-(((t % BAR) + BAR) % BAR) / BAR * 3);
const inten = t => t < DROP ? .12 : (t < EX ? 1 : (t < END ? .6 : 1));
const dance = (t, off = 0) => .5 + .5 * Math.sin(Math.PI * (t / B + off));
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

function stageBG(t, hot) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0a0620"); g.addColorStop(.55, "#120a33"); g.addColorStop(1, "#04060f"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const P = pulse(t) * inten(t);
  const rg = ctx.createRadialGradient(270, 470, 20, 270, 470, 420 + 80 * P); rg.addColorStop(0, hot ? `rgba(240,180,41,${.28 + .25 * P})` : `rgba(47,224,205,${.26 + .25 * P})`); rg.addColorStop(1, "rgba(47,224,205,0)"); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  // swinging beams
  const sw = Math.sin(t * Math.PI / (B * 4));
  [[60, 1], [480, -1]].forEach(([x, d], i) => { ctx.save(); ctx.translate(x, -20); ctx.rotate(d * (.35 + .22 * sw)); const bg = ctx.createLinearGradient(0, 0, 0, 900); bg.addColorStop(0, i ? "rgba(255,127,181,.30)" : "rgba(47,224,205,.30)"); bg.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.lineTo(150, 900); ctx.lineTo(-150, 900); ctx.closePath(); ctx.fill(); ctx.restore(); });
  // stars
  const r = seeded(21); for (let i = 0; i < 40; i++) { const x = r() * W, y = r() * 420; ctx.fillStyle = `rgba(255,255,255,${.2 + .5 * Math.abs(Math.sin(t * 2 + i))})`; ctx.fillRect(x, y, 2, 2); }
  // floor grid
  ctx.save(); ctx.strokeStyle = hot ? "#f0b42944" : "#2fe0cd44"; ctx.lineWidth = 2;
  for (let i = -8; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(270 + i * 22, 735); ctx.lineTo(270 + i * 170, H); ctx.stroke(); }
  for (let k = 0; k < 9; k++) { const y = 735 + Math.pow((k + (t / B * .5 % 1)) / 9, 2) * 240; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();
  // equaliser bars
  const n = 27, bw = W / n; for (let i = 0; i < n; i++) { const hgt = (14 + 150 * hash(i + Math.floor(t * 9) * 13) * (.35 + .65 * P)) * (.4 + .6 * inten(t)); const bg = ctx.createLinearGradient(0, 735 - hgt, 0, 735); bg.addColorStop(0, hot ? "#f0b429" : "#2fe0cd"); bg.addColorStop(1, "#ff7fb5"); ctx.globalAlpha = .55; ctx.fillStyle = bg; rr(i * bw + 3, 735 - hgt, bw - 6, hgt, 4); ctx.fill(); }
  ctx.globalAlpha = 1;
}
function confetti(t, since) {
  const r = seeded(5); for (let i = 0; i < 70; i++) { const x = r() * W, sp = 80 + r() * 150, ph = r() * 6, c = ["#f0b429", "#2fe0cd", "#ff7fb5", "#5ee39a"][i % 4]; const y = ((t - since) * sp + ph * 130) % 1000 - 40; ctx.fillStyle = c; ctx.save(); ctx.translate(x + Math.sin(t * 3 + ph) * 22, y); ctx.rotate(t * 4 + ph); ctx.fillRect(-5, -3, 10, 6); ctx.restore(); }
}
/* the formula builds itself, one line per lyric */
function formula(t) {
  const fs = 39; ctx.save(); ctx.font = `italic 700 ${fs}px Georgia,'DejaVu Serif',serif`; ctx.textBaseline = "middle"; ctx.textAlign = "left";
  const num = "−b ± √(b² − 4ac)", wNum = ctx.measureText(num).width, wXe = ctx.measureText("x = ").width, total = wXe + wNum + 24, x0 = 270 - total / 2;
  const w1 = ctx.measureText("−b").width, w2 = ctx.measureText("−b ± √(").width;
  const rv = id => eout(prog(t, LID(id).s, LID(id).s + .55));
  const second = t >= P2, glow = second ? "#f0b429" : "#2fe0cd";
  const rev = id => { const a = rv("A" + id), b2 = second ? 1 : 0; return Math.max(a, b2); };
  ctx.shadowColor = glow; ctx.shadowBlur = 18 + 16 * pulse(t) * (second ? 1 : .6);
  ctx.fillStyle = second ? "#fff1c4" : "#eafffb";
  const xs = x0 + wXe, ny = 292, dy = 372;
  const clipDraw = (f, x, w, fn) => { if (f <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(x - 4, ny - 50, w * f + 8, 100); ctx.clip(); fn(); ctx.restore(); };
  const a0 = rev(0), a1 = rev(1), a2 = rev(2), a3 = rev(3);
  if (a0 > 0) { ctx.globalAlpha = a0; ctx.fillText("x =", x0, ny + 40); ctx.globalAlpha = 1; }
  clipDraw(a0, xs, w1, () => ctx.fillText(num, xs, ny));
  clipDraw(a1, xs + w1, w2 - w1, () => ctx.fillText(num, xs, ny));
  clipDraw(a2, xs + w2, wNum - w2, () => ctx.fillText(num, xs, ny));
  if (a3 > 0) { ctx.shadowBlur = 8; ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(xs, 330); ctx.lineTo(xs + wNum * a3, 330); ctx.stroke(); ctx.shadowBlur = 18; ctx.globalAlpha = a3; ctx.textAlign = "center"; ctx.fillText("2a", xs + wNum / 2, dy); }
  ctx.restore();
}
/* kinetic lyrics: the word being sung lights up */
function lyric(t) {
  const l = LN.find(l => l.cue && t >= l.s - .05 && t <= l.e + .35); if (!l) return;
  const words = l.cap.split(" "), total = words.reduce((a, w) => a + w.length + 1, 0), ratio = clamp((t - l.s) / (l.e - l.s));
  const P = pulse(t, 6), pop = eback(prog(t, l.s, l.s + .16)), fs = l.cap.length > 28 ? 40 : 46;
  ctx.save(); ctx.font = `900 ${fs}px 'Arial Black',Impact,sans-serif`;
  const lines = [[]]; let wsum = 0; words.forEach((w, i) => { const cur = lines[lines.length - 1].map(o => o.w).join(" "); if (cur && ctx.measureText(cur + " " + w).width > 470) lines.push([]); lines[lines.length - 1].push({ w, i }); });
  let cs = 0; const starts = words.map(w => { const s0 = cs; cs += w.length + 1; return s0 / total; });
  const sc = lerp(.8, 1, pop) * (1 + .035 * P); ctx.translate(270, 812); ctx.scale(sc, sc); ctx.globalAlpha = 1 - prog(t, l.e + .05, l.e + .35);
  const tag = l.who, tc = { ZED: "#8e63d6", MIA: "#ff7fb5", KNOVO: "#2fe0cd" }[tag]; ctx.font = "900 19px 'Arial Black',Impact,sans-serif"; const nw = ctx.measureText(tag).width + 26;
  const y0 = -(lines.length - 1) * 29; ctx.fillStyle = tc; rr(-nw / 2, y0 - 66, nw, 30, 15); ctx.fill(); txt(tag, 0, y0 - 51, 19, "#0b1118", {});
  lines.forEach((ln, li) => { ctx.font = `900 ${fs}px 'Arial Black',Impact,sans-serif`; const ws = ln.map(o => ctx.measureText(o.w + " ").width), tw = ws.reduce((a, b) => a + b, 0); let x = -tw / 2;
    ln.forEach((o, k) => { const on = ratio >= starts[o.i] - .01; ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.translate(x, y0 + li * 58); const hit = on && ratio < starts[o.i] + .22 ? -5 : 0; ctx.translate(0, hit); ctx.lineWidth = 12; ctx.lineJoin = "round"; ctx.strokeStyle = "#000"; ctx.strokeText(o.w, 0, 0); ctx.fillStyle = on ? "#f0b429" : "#fff"; ctx.fillText(o.w, 0, 0); ctx.restore(); x += ws[k]; }); });
  ctx.restore();
}
function brand(t) { txt("EduVerse", 470, 34, 20, "#f0b429", { font: "Georgia,serif", stroke: "#000", sw: 5, weight: 700 }); }

/* ---- scenes ---- */
function sHook(t) {
  cafeteria(t); ctx.fillStyle = "rgba(6,4,24,.35)"; ctx.fillRect(0, 0, W, H);
  const h0 = LID("h0"), h1 = LID("h1"), zin = eout(prog(t, 0, .6)), mia = eout(prog(t, h1.s - .9, h1.s - .1));
  const risk = clamp((t - (DROP - BAR)) / BAR);
  person(ZED({ x: lerp(-120, 190, zin), y: 700, s: .95, t, amp: amp("ZED", t), mood: t < h0.s ? "worry" : (t < h1.s ? "shock" : "worry"), flip: false, look: .5, walk: zin < 1 ? Math.sin(t * 13) : 0, lA: .3, rA: .3, tilt: Math.sin(t * 9) * .02 * risk, bob: zin < 1 ? -Math.abs(Math.sin(t * 13)) * 8 : Math.sin(t * 3.4) * 1.5 }));
  // buffering bubble
  const bp = eback(prog(t, h0.s - .1, h0.s + .3)); if (bp > 0) { ctx.save(); ctx.translate(190, 322); ctx.scale(bp, bp); ctx.fillStyle = "rgba(255,255,255,.95)"; rr(-92, -34, 184, 68, 16); ctx.fill(); ctx.strokeStyle = "#13233a"; ctx.lineWidth = 3; ctx.stroke(); txt("LOADING...", 0, -12, 20, "#13233a", { font: HAND }); ctx.fillStyle = "#cfd8e6"; rr(-72, 8, 144, 12, 6); ctx.fill(); ctx.fillStyle = "#2fe0cd"; rr(-72, 8, 142 * (0.97 + .02 * Math.sin(t * 3)), 12, 6); ctx.fill(); txt("99%", 70, -12, 14, "#e63946", { font: HAND, align: "right" }); ctx.restore(); }
  if (t > h1.s - 1) person(MIA({ x: lerp(660, 420, mia), y: 700, s: .95, t, amp: amp("MIA", t), mood: speaking("MIA", t) ? "happy" : "smirk", walk: mia < 1 ? Math.sin(t * 13) : 0, bob: mia < 1 ? -Math.abs(Math.sin(t * 13)) * 8 : Math.sin(t * 3.4) * 1.5, lA: .25, rA: .3, rB: .3, lB: speaking("MIA", t) ? 2.0 + Math.sin(t * 6) * .3 : .3, tilt: -.03 }));
  // riser: flashes speed up
  if (risk > 0) { const f = Math.pow(((t - (DROP - BAR)) / (BAR / (2 + 6 * risk))) % 1, 3); ctx.fillStyle = `rgba(255,255,255,${.25 * risk * (1 - f)})`; ctx.fillRect(0, 0, W, H); }
}
function sStage(t) {
  const second = t >= P2; stageBG(t, second);
  const P = pulse(t), I = inten(t), bobv = -P * 12 * I;
  const kp = eback(prog(t, DROP, DROP + .45));
  // Zed + Mia dance
  [[ZED, 92, "ZED", 0, false], [MIA, 448, "MIA", 1, true]].forEach(([mk, x, who, off]) => {
    const a = dance(t, off), amp_ = amp(who, t);
    const o = mk({ x, y: 742, s: .8, t, amp: amp_, mood: second && speaking(who, t) ? "happy" : "joy", flip: who === "ZED", bob: bobv, lA: .4 + 2.2 * a, rA: .4 + 2.2 * (1 - a), lB: .3, rB: .3, tilt: Math.sin(Math.PI * (t / B + off)) * .07 });
    person(o);
  });
  const ka = amp("KNOVO", t); ctx.save(); const ks = 1.12 * Math.max(.01, kp) * (1 + .03 * P);
  knovo(270, 590 + (1 - kp) * -300, t, ks, ka, ka > .1 ? "happy" : "joy"); ctx.restore();
  formula(t);
  if (t > DROP && t < DROP + .5) { ctx.fillStyle = `rgba(255,255,255,${.9 * (1 - (t - DROP) / .5)})`; ctx.fillRect(0, 0, W, H); }
  if (second) confetti(t, P2);
  if (second && t < P2 + .5) { ctx.fillStyle = `rgba(240,180,41,${.5 * (1 - (t - P2) / .5)})`; ctx.fillRect(0, 0, W, H); }
}
function sExample(t) {
  stageBG(t, false); const P = pulse(t), s = t - EX;
  const rows = [[LID("e1"), .55, "x² − 5x + 6 = 0", "#eceee8", 34], [LID("e2"), .25, "a = 1    b = −5    c = 6", "#5ef7e6", 28], [LID("e3"), .2, "b² − 4ac = 25 − 24 = 1", "#f0b429", 27], [LID("e3"), .62, "x = (5 ± 1) ÷ 2", "#f0b429", 32], [LID("e4"), .1, "x = 3    or    x = 2", "#5ee39a", 36]];
  const bp = eback(prog(s, .05, .6)); ctx.save(); ctx.translate(270, 240); ctx.scale(bp * (1 + .012 * P), bp * (1 + .012 * P));
  ctx.fillStyle = "#0009"; rr(-232, -168, 468, 350, 20); ctx.fill(); ctx.fillStyle = "#0b1a1d"; rr(-235, -172, 468, 350, 20); ctx.fill(); ctx.strokeStyle = "#2fe0cd"; ctx.lineWidth = 4; ctx.stroke();
  txt("QUADRATIC FORMULA", -212, -146, 18, "#2fe0cd", { align: "left" });
  rows.forEach(([l, fr, text, c, sz], i) => { const at = l.s + (l.e - l.s) * fr, f = eout(prog(t, at, at + .7)); if (f <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(-225, -92 + i * 58 - 28, 450 * f, 56); ctx.clip(); txt(text, 0, -92 + i * 58, sz, c, { font: HAND, weight: 700 }); ctx.restore(); });
  const ck = eback(prog(t, LID("e5").s, LID("e5").s + .4)); if (ck > 0) { ctx.save(); ctx.translate(196, 124); ctx.scale(ck, ck); ctx.fillStyle = "#5ee39a"; ctx.beginPath(); ctx.arc(0, 0, 26, 0, 7); ctx.fill(); ctx.strokeStyle = "#04200f"; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(-2, 10); ctx.lineTo(13, -10); ctx.stroke(); ctx.restore(); }
  ctx.restore();
  const ka = amp("KNOVO", t); knovo(405, 590, t, .82 * (1 + .03 * P), ka, "happy");
  const cheer = t >= LID("e4").s && t <= LID("e4").e + 1.4;
  person(ZED({ x: 120, y: 708, s: .84, t, amp: amp("ZED", t), mood: cheer ? "shock" : "happy", flip: true, look: .8, lA: cheer ? 2.7 + Math.sin(t * 9) * .3 : .3, rA: cheer ? 2.7 - Math.sin(t * 9) * .3 : (speaking("KNOVO", t) ? 1.4 : .3), rB: .4, bob: cheer ? -Math.abs(Math.sin(t * 8)) * 12 : -P * 5 }));
  if (cheer) confetti(t, LID("e4").s);
}
function sEnd(t) {
  const s = t - END; voidBG(t); const P = pulse(t);
  const p = eback(prog(s, 0, .6)); ctx.save(); ctx.translate(270, 240); ctx.scale(p * (1 + .04 * P), p * (1 + .04 * P)); ctx.shadowColor = "#f0b429"; ctx.shadowBlur = 50; logo(0, 0, 210); ctx.restore();
  ctx.globalAlpha = eout(prog(s, .3, .9)); txt("EduVerse", 270, 430, 74, "#f0b429", { font: "Georgia,serif", stroke: "#000", sw: 10, weight: 700 });
  ctx.globalAlpha = eout(prog(s, .7, 1.2)); txt("Notes. Flashcards. Mock papers.", 270, 495, 25, "#eceee8", { font: "system-ui,Arial,sans-serif", weight: 700 }); txt("Plus Knovo, your AI study tutor.", 270, 530, 25, "#2fe0cd", { font: "system-ui,Arial,sans-serif", weight: 700 });
  ctx.globalAlpha = eback(prog(s, 1.3, 1.9)); ctx.save(); ctx.translate(270, 610); const pl = 1 + .04 * P; ctx.scale(pl, pl); ctx.fillStyle = "#f0b429"; rr(-205, -34, 410, 68, 34); ctx.fill(); txt("LAUNCHING JANUARY 2027", 0, 2, 26, "#2a1d00", {}); ctx.restore();
  ctx.globalAlpha = eout(prog(s, 2, 2.6)); txt("Cambridge O Level • IGCSE • A Level • IAL", 270, 672, 20, "#8b939c", { font: "system-ui,Arial,sans-serif", weight: 700 }); txt("Follow for more study cartoons", 270, 712, 22, "#eceee8", { font: "system-ui,Arial,sans-serif", weight: 700 });
  ctx.globalAlpha = 1;
  const a = dance(t, 0), a2 = dance(t, 1);
  person(ZED({ x: 80, y: 945, s: .52, t, mood: "joy", flip: true, lA: .4 + 2.3 * a, rA: .4 + 2.3 * (1 - a), bob: -P * 6 })); person(MIA({ x: 460, y: 945, s: .52, t, amp: amp("MIA", t), mood: "joy", lA: .4 + 2.3 * a2, rA: .4 + 2.3 * (1 - a2), bob: -P * 6 }));
  knovo(270, 800, t, .46, 0, "joy"); confetti(t, END);
}
function render(t) {
  t = clamp(t, 0, DUR - .001); ctx.save(); ctx.clearRect(0, 0, W, H);
  const risk = t > DROP - BAR && t < DROP ? (t - (DROP - BAR)) / BAR : 0, zoom = 1 + .022 * pulse(t) * inten(t) + .06 * risk;
  ctx.translate(270, 500); ctx.scale(zoom, zoom); ctx.translate(-270, -500);
  if (t < DROP) sHook(t); else if (t < EX) sStage(t); else if (t < END) sExample(t); else sEnd(t);
  ctx.restore();
  if (t >= DROP && t < END) { const bp = barPulse(t); if (inten(t) > .9) { ctx.fillStyle = `rgba(255,255,255,${.07 * bp})`; ctx.fillRect(0, 0, W, H); } }
  if (t >= EX && t < EX + .3) { ctx.fillStyle = `rgba(255,255,255,${.7 * (1 - (t - EX) / .3)})`; ctx.fillRect(0, 0, W, H); }
  if (t >= END && t < END + .35) { ctx.fillStyle = `rgba(255,255,255,${.85 * (1 - (t - END) / .35)})`; ctx.fillRect(0, 0, W, H); }
  if (t < END) lyric(t);
  const v = ctx.createRadialGradient(270, 480, 380, 270, 480, 720); v.addColorStop(0, "#0000"); v.addColorStop(1, "#0006"); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  if (t < END) brand(t);
}
const audio = new Audio("episodes/beat1/voice.mp3"); let raf = 0;
function loop() { const t = audio.currentTime; render(t); document.getElementById("clock").textContent = t.toFixed(1) + " / " + DUR.toFixed(1) + "s"; if (audio.ended || t >= DUR - .05) { document.getElementById("cover").style.display = "flex"; return; } raf = requestAnimationFrame(loop); }
function start() { cancelAnimationFrame(raf); audio.currentTime = 0; audio.play().catch(() => {}); document.getElementById("cover").style.display = "none"; loop(); }
document.getElementById("cover").onclick = start; document.getElementById("replay").onclick = start;
document.getElementById("mute").onclick = e => { audio.muted = !audio.muted; e.target.textContent = "Sound: " + (audio.muted ? "off" : "on"); };
window.EVCartoon = { render, DUR, ready: Promise.all(loads) };
Promise.all(loads).then(() => render(+(new URLSearchParams(location.search).get("t") || 12)));
