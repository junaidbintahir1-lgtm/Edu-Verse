"""Beat short: spoken-rhythm quadratic formula over a synthesized beat.
Usage: python3 build_beat.py <dir with kokoro.onnx + voices.bin> <cartoon dir>"""
import sys, os, json, math, subprocess, numpy as np
from kokoro_onnx import Kokoro
MODEL, ROOT = sys.argv[1], sys.argv[2]; SR = 24000
BPM = 104; BEAT = 60 / BPM; BAR = BEAT * 4; HALF = BEAT * 2
V = {"ZED": ("am_puck", 1.12), "MIA": ("af_bella", 1.08), "KNOVO": ("bf_emma", 1.0)}
k = Kokoro(f"{MODEL}/kokoro.onnx", f"{MODEL}/voices.bin")
def trim(x):
    i = np.where(np.abs(x) > .012)[0]; return x[max(0, i[0] - 200): i[-1] + 500] if len(i) else x
def say(who, text, speed=None):
    v, sp = V[who]; s, _ = k.create(text, voice=v, speed=speed or sp, lang="en-us"); return trim(s.astype(np.float32))
snap = lambda t, g: math.ceil(t / g - 1e-6) * g
lines = []; clips = []
def add(id, who, text, cap, start, cue=True, cheer=False, speed=None):
    c = say(who, text, speed); lines.append(dict(id=id, who=who, cap=cap, s=round(start, 3), e=round(start + len(c) / SR, 3), cue=cue, cheer=cheer, c=c)); return lines[-1]
# hook
h0 = add("h0", "ZED", "Quadratic formula? My brain just said... loading.", "Quadratic formula? My brain just said... loading.", .7)
h1 = add("h1", "MIA", "Hit it, Knovo!", "Hit it, Knovo!", h0["e"] + .45)
DROP = snap(h1["e"] + .5, BAR)
RAP = [("x equals negative b,", "x equals negative b,"), ("plus or minus the square root,", "plus or minus the square root,"),
       ("of b squared, minus four a c,", "of b squared, minus four a c,"), ("all over two a!", "all over two a!")]
for i, (t, c) in enumerate(RAP): add(f"A{i}", "KNOVO", t, c, DROP + i * BAR + .08)
P2 = DROP + 4 * BAR
for i, (t, c) in enumerate(RAP):
    add(f"B{i}", "KNOVO", t, c, P2 + i * BAR + .08)
    add(f"Bz{i}", "ZED", t, c, P2 + i * BAR + .08, cue=False); add(f"Bm{i}", "MIA", t, c, P2 + i * BAR + .08, cue=False)
EX = P2 + 4 * BAR
e1 = add("e1", "KNOVO", "Try it. x squared minus five x plus six equals zero.", "Try it: x² − 5x + 6 = 0", EX + .05)
e2 = add("e2", "KNOVO", "a is one, b is minus five, c is six.", "a = 1, b = −5, c = 6", snap(e1["e"] + .2, HALF))
e3 = add("e3", "KNOVO", "Twenty-five minus twenty-four is one. Five plus or minus one, over two.", "25 − 24 = 1. (5 ± 1) ÷ 2", snap(e2["e"] + .2, HALF))
e4 = add("e4", "ZED", "Three... or two!", "Three... or two!", snap(e3["e"] + .25, HALF), cheer=True)
e5 = add("e5", "KNOVO", "Boom. Two answers. Formula done.", "Boom. Two answers. Formula done.", snap(e4["e"] + .3, HALF))
END = snap(e5["e"] + .35, BAR)
en = add("end", "MIA", "Learn it on EduVerse. Launching January twenty twenty-seven.", "Learn it on EduVerse. Launching January 2027.", END + .6, cue=False)
DUR = round(en["e"] + 3.4, 2); N = int(DUR * SR) + SR
# ---------- music ----------
rng = np.random.default_rng(7)
def tt(n): return np.arange(n) / SR
def put(buf, x, at, g=1.): a = int(at * SR); 
def mix(buf, x, at, g=1.):
    a = int(at * SR); 
    if a >= len(buf): return
    x = x[:len(buf) - a]; buf[a:a + len(x)] += x * g
def kick():
    n = int(.34 * SR); t = tt(n); f = 48 + 120 * np.exp(-t * 30); ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * np.exp(-t * 9) + .25 * np.sin(2 * np.pi * 900 * t) * np.exp(-t * 200)).astype(np.float32)
def snare():
    n = int(.25 * SR); t = tt(n); nz = rng.standard_normal(n); nz = np.diff(nz, prepend=0)
    return (nz * np.exp(-t * 20) * .55 + np.sin(2 * np.pi * 185 * t) * np.exp(-t * 26) * .45).astype(np.float32)
def clap():
    n = int(.3 * SR); t = tt(n); nz = np.diff(rng.standard_normal(n), prepend=0); y = np.zeros(n, np.float32)
    for o in (0, .012, .024): a = int(o * SR); y[a:] += (nz[:n - a] * np.exp(-t[:n - a] * 40) * .5).astype(np.float32)
    return y + nz.astype(np.float32) * np.exp(-t * 14) * .25
def hat(open_=False):
    n = int((.22 if open_ else .06) * SR); t = tt(n); nz = np.diff(rng.standard_normal(n), prepend=0); return (nz * np.exp(-t * (14 if open_ else 80)) * .28).astype(np.float32)
def bass(f, d):
    n = int(d * SR); t = tt(n); y = np.sin(2 * np.pi * f * t) + .45 * np.sin(4 * np.pi * f * t) + .2 * np.sign(np.sin(2 * np.pi * f * t))
    return (y * np.exp(-t * 3.2) * np.minimum(1, t / .004) * .5).astype(np.float32)
def pluck(f, d=.22):
    n = int(d * SR); t = tt(n); y = sum(np.sin(2 * np.pi * f * h * t) / h for h in (1, 2, 3, 4, 5)) * np.exp(-t * 14); return (y * np.minimum(1, t / .002) * .3).astype(np.float32)
def pad(freqs, d):
    n = int(d * SR); t = tt(n); y = np.zeros(n)
    for f in freqs:
        for dt in (-.4, .4): y += np.sin(2 * np.pi * (f + dt) * t)
    env = np.minimum(1, t / .25) * np.minimum(1, (d - t) / .3); return (y * env * .05).astype(np.float32)
def nz_riser(d):
    n = int(d * SR); t = tt(n); nz = np.diff(rng.standard_normal(n), prepend=0); g = (t / d) ** 2.2; return (nz * g * .5).astype(np.float32)
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)
CH = [(57, 60, 64), (53, 57, 60), (48, 52, 55), (55, 59, 62)]  # Am F C G (midi)
BASSN = [33, 29, 36, 31]
music = np.zeros(N, np.float32); kicks = []
nbars = int(DUR / BAR) + 2
for b in range(nbars):
    t0 = b * BAR; ch = CH[b % 4]
    inro = t0 < DROP; inex = EX - 1e-6 <= t0 < END; inend = t0 >= END
    full = (DROP - 1e-6 <= t0 < EX) or inend
    mix(music, pad([NOTE(m + 12) for m in ch], BAR), t0, 1.0 if inro else .8)
    if inro:
        if b == int(DROP / BAR) - 1:
            mix(music, nz_riser(BAR), t0, .9)
            for s in range(16):  # snare roll, accelerating
                if s >= 4 and (s % 2 == 0 or s >= 12): mix(music, snare(), t0 + s * BEAT / 4, .35 + .04 * s)
            mix(music, kick(), t0, .9); kicks.append(t0)
        continue
    for s in range(16):
        ts = t0 + s * BEAT / 4
        if s in (0, 6, 8, 11) or (s == 14 and b % 2):  mix(music, kick(), ts, 1.0); kicks.append(ts)
        if s in (4, 12): mix(music, snare(), ts, .85); mix(music, clap(), ts, .5)
        if s % 2 == 0: mix(music, hat(s == 14), ts, .8 if s % 4 == 0 else .55)
        if s in (0, 3, 6, 8, 11, 14): mix(music, bass(NOTE(BASSN[b % 4] + (12 if s in (6, 14) else 0)), .3), ts, .95)
        if full or inend:
            m = ch[(s // 2 + (s % 2)) % 3] + 12 * (1 + (s % 8 > 4)); 
            if s % 2 == 0 or s in (3, 7, 11): mix(music, pluck(NOTE(m)), ts, .75)
        elif inex and s % 4 == 2: mix(music, pluck(NOTE(ch[1] + 12)), ts, .5)
    if b == int(END / BAR): mix(music, hat(True) * 3, t0, 1.0)
# sidechain pump
duck = np.ones(N, np.float32)
for kt in kicks:
    a = int(kt * SR); seg = min(int(.28 * SR), N - a)
    if seg > 0: duck[a:a + seg] = np.minimum(duck[a:a + seg], 1 - .55 * np.exp(-tt(seg) * 11))
music *= duck
# ---------- voices ----------
voice = np.zeros(N, np.float32)
for l in lines:
    c = l.pop("c"); g = .62 if l["id"].startswith(("Bz", "Bm")) else 1.0
    mix(voice, c, l["s"], g)
    if l["who"] == "KNOVO" and l["id"][0] in "AB": mix(voice, c, l["s"] + .19, .30); mix(voice, c, l["s"] + .38, .15)
    env = []
    for i in range(int((l["e"] - l["s"]) * 30) + 1):
        w = c[int(i / 30 * SR): int(i / 30 * SR) + 800]; env.append(float(np.sqrt(np.mean(w ** 2))) if len(w) else 0.)
    ref = np.percentile(env, 92) or 1; l["env"] = [round(min(1, e / ref), 2) for e in env]
mask = np.convolve((np.abs(voice) > .03).astype(np.float32), np.ones(int(.12 * SR)) / int(.12 * SR), "same")
out = voice * 1.0 + music * (.78 - .28 * np.minimum(1, mask * 2))
for f, o in ((523, 0), (659, .14), (784, .28), (1047, .42)):  # end jingle
    n = int(.5 * SR); t = tt(n); mix(out, (np.sin(2 * np.pi * f * t) * np.exp(-t * 7) * .3).astype(np.float32), en["e"] + .35 + o)
out = np.tanh(out * 1.1); out /= max(1, np.abs(out).max() * 1.03)
os.makedirs(f"{ROOT}/episodes/beat1", exist_ok=True)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", "128k", f"{ROOT}/episodes/beat1/voice.mp3"], input=(out[:int(DUR * SR)] * 32000).astype("<i2").tobytes(), check=True)
tl = dict(dur=DUR, bpm=BPM, beat=round(BEAT, 5), bar=round(BAR, 5), drop=round(DROP, 3), p2=round(P2, 3), ex=round(EX, 3), end=round(END, 3), lines=lines)
open(f"{ROOT}/episodes/beat1/timeline.js", "w").write("window.TL=" + json.dumps(tl, separators=(",", ":")) + ";")
print("dur", DUR, "drop", round(DROP, 2), "p2", round(P2, 2), "ex", round(EX, 2), "end", round(END, 2))
