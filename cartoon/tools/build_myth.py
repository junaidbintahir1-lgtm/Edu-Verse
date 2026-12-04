"""Myth Busted #1: voices + sound effects + light music bed.
Usage: python3 build_myth.py <dir with kokoro.onnx + voices.bin> <cartoon dir>"""
import sys, os, json, math, subprocess, numpy as np
from kokoro_onnx import Kokoro
MODEL, ROOT = sys.argv[1], sys.argv[2]; SR = 24000
V = {"ZED": ("am_puck", 1.1), "MIA": ("af_bella", 1.06), "KNOVO": ("bf_emma", 1.02)}
k = Kokoro(f"{MODEL}/kokoro.onnx", f"{MODEL}/voices.bin")
def trim(x):
    i = np.where(np.abs(x) > .012)[0]; return x[max(0, i[0] - 200): i[-1] + 500] if len(i) else x
# id, who, spoken, caption, gap, extra
S = [
 ("h", "KNOVO", "Welcome to Myth Busted! Three study myths, and Zed believes all of them.", "Welcome to MYTH BUSTED! Zed believes all three study myths.", .5),
 ("m1", "ZED", "Myth one: reading my notes five times is the best way to study.", "Myth one: reading my notes 5 times is the best way to study.", .55),
 ("b1", "KNOVO", "Busted! Rereading feels easy, but testing yourself works better. Close the book and try to recall it.", "BUSTED! Rereading feels easy, but testing yourself works better.", .35),
 ("z1", "ZED", "Close the book? That's terrifying.", "Close the book? That's terrifying.", .25),
 ("m2", "ZED", "Myth two: all-nighters make me smarter. I've had six energy drinks.", "Myth two: all-nighters make me smarter. I've had 6 energy drinks.", .75),
 ("b2", "MIA", "Zed. Your brain stores what you learned while you sleep.", "Zed. Your brain stores what you learned while you sleep.", .4),
 ("z2", "ZED", "Five more minutes...", "Five more minutes...", .7),
 ("m3", "ZED", "Myth three: I'll learn everything the night before.", "Myth three: I'll learn everything the night before.", .75),
 ("b3", "KNOVO", "Busted! A little each day beats one giant night. That's called spacing.", "BUSTED! A little each day beats one giant night.", .35),
 ("z3", "ZED", "So... less panic, more planning?", "So... less panic, more planning?", .25),
 ("k3", "KNOVO", "Exactly. Practise a little every day, with flashcards and timed mocks on EduVerse.", "Practise a little every day, with flashcards and timed mocks.", .25),
 ("end", "MIA", "Study smarter with EduVerse. Launching January twenty twenty-seven.", "Study smarter with EduVerse. Launching January 2027.", .55),
]
lines = []; clips = []; t = .35
for id, who, say, cap, gap in S:
    v, sp = V[who]; s, _ = k.create(say, voice=v, speed=sp, lang="en-us"); c = trim(s.astype(np.float32))
    t += gap; d = len(c) / SR; env = []
    for i in range(int(d * 30) + 1):
        w = c[int(i / 30 * SR): int(i / 30 * SR) + 800]; env.append(float(np.sqrt(np.mean(w ** 2))) if len(w) else 0.)
    ref = np.percentile(env, 92) or 1
    lines.append(dict(id=id, who=who, cap=cap, s=round(t, 3), e=round(t + d, 3), env=[round(min(1, e / ref), 2) for e in env])); clips.append(c); t += d
L = {l["id"]: l for l in lines}
DUR = round(L["end"]["e"] + 3.6, 2); N = int(DUR * SR) + SR
SC = dict(intro=0, s1=round(L["m1"]["s"] - .25, 3), s2=round(L["m2"]["s"] - .3, 3), s3=round(L["m3"]["s"] - .3, 3), end=round(L["end"]["s"] - .3, 3))
STAMP = dict(s1=round(L["b1"]["s"] + .42, 3), s2=round(L["b2"]["e"] + .12, 3), s3=round(L["b3"]["s"] + .42, 3))
rng = np.random.default_rng(11)
def tt(n): return np.arange(n) / SR
def mix(buf, x, at, g=1.):
    a = int(at * SR)
    if a < 0 or a >= len(buf): return
    x = x[:len(buf) - a]; buf[a:a + len(x)] += x * g
def tone(f, d, vol=.3, f2=None, shape="sin", dec=4):
    n = int(d * SR); t_ = tt(n); ff = f if f2 is None else np.linspace(f, f2, n)
    ph = 2 * np.pi * np.cumsum(np.broadcast_to(ff, n)) / SR
    w = np.sin(ph) if shape == "sin" else (2 * ((ph / (2 * np.pi)) % 1) - 1)
    return (w * np.exp(-t_ / d * dec) * np.minimum(1, t_ / .004) * vol).astype(np.float32)
def noise(d, vol=.4, dec=10, hp=True):
    n = int(d * SR); t_ = tt(n); x = rng.standard_normal(n); x = np.diff(x, prepend=0) if hp else x; return (x * np.exp(-t_ * dec) * vol).astype(np.float32)
def whoosh():
    n = int(.42 * SR); x = rng.standard_normal(n); lp = np.zeros(n); y = 0
    for i in range(n): y += (.04 + .55 * i / n) * (x[i] - y); lp[i] = y
    return (lp * np.sin(np.pi * np.arange(n) / n) * .55).astype(np.float32)
def scratch():
    n = int(.4 * SR); t_ = tt(n); f = 1800 * np.exp(-t_ * 7) + 120; ph = 2 * np.pi * np.cumsum(f) / SR
    return ((2 * ((ph / (2 * np.pi)) % 1) - 1) * np.exp(-t_ * 4) * .35 + noise(.4, .15, 6)).astype(np.float32)
def boing():
    n = int(.5 * SR); t_ = tt(n); f = 300 + 250 * np.sin(2 * np.pi * 7 * t_) * np.exp(-t_ * 4); ph = 2 * np.pi * np.cumsum(f) / SR; return (np.sin(ph) * np.exp(-t_ * 5) * .4).astype(np.float32)
def snore(d=1.4):
    n = int(d * SR); t_ = tt(n); f = 70 + 25 * np.sin(2 * np.pi * .7 * t_); ph = 2 * np.pi * np.cumsum(f) / SR
    amp = np.maximum(0, np.sin(2 * np.pi * .72 * t_)) ** 1.5; return ((2 * ((ph / (2 * np.pi)) % 1) - 1) * amp * .22 + noise(d, .0)).astype(np.float32)
sfx = np.zeros(N, np.float32)
for nm, a in SC.items():
    if a > 0: mix(sfx, whoosh(), a - .12)
for nm, a in STAMP.items():
    mix(sfx, tone(80, .45, .8, 38, dec=5), a); mix(sfx, noise(.18, .5, 18), a); mix(sfx, tone(1318, .5, .22), a + .14); mix(sfx, tone(1760, .5, .18), a + .26)
mix(sfx, scratch(), L["m1"]["s"] - .45); mix(sfx, boing(), L["z1"]["s"] + .1); mix(sfx, scratch(), L["m3"]["s"] - .45)
mix(sfx, snore(1.5), L["z2"]["s"] - 1.1, .9); mix(sfx, snore(1.4), L["z2"]["e"] + .1, .8)
for i in range(6): mix(sfx, tone(900 - i * 40, .12, .25, 400), L["m2"]["s"] + .6 + i * .55, .9)  # can pops
for f, o in ((523, 0), (659, .15), (784, .3), (1047, .45)): mix(sfx, tone(f, .5, .22), L["end"]["e"] + .4 + o)
# music bed (light groove, 100 bpm)
BPM = 100; BEAT = 60 / BPM; music = np.zeros(N, np.float32); kicks = []
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12); CH = [(57, 60, 64), (53, 57, 60), (48, 52, 55), (55, 59, 62)]; BN = [33, 29, 36, 31]
for b in range(int(DUR / (BEAT * 4)) + 2):
    t0 = b * BEAT * 4; ch = CH[b % 4]
    for s in range(16):
        ts = t0 + s * BEAT / 4
        if s in (0, 8): mix(music, tone(50, .3, .9, 38, dec=7), ts); kicks.append(ts)
        if s in (4, 12): mix(music, noise(.12, .35, 25), ts)
        if s % 2 == 0: mix(music, noise(.05, .22, 90), ts, .8)
        if s in (0, 6, 8, 14): mix(music, tone(NOTE(BN[b % 4]), .3, .55, dec=3), ts)
        if s % 2 == 0: mix(music, tone(NOTE(ch[(s // 2) % 3] + 12), .22, .26, shape="saw", dec=7), ts)
duck = np.ones(N, np.float32)
for kt in kicks:
    a = int(kt * SR); sg = min(int(.25 * SR), N - a)
    if sg > 0: duck[a:a + sg] = np.minimum(duck[a:a + sg], 1 - .4 * np.exp(-tt(sg) * 12))
music *= duck * np.clip((DUR - np.arange(N) / SR) / 1.6, 0, 1)
voice = np.zeros(N, np.float32)
for l, c in zip(lines, clips): mix(voice, c, l["s"], 1.0)
mask = np.convolve((np.abs(voice) > .03).astype(np.float32), np.ones(int(.15 * SR)) / int(.15 * SR), "same")
out = voice + sfx + music * (.34 - .16 * np.minimum(1, mask * 2))
out = np.tanh(out * 1.05); out /= max(1, np.abs(out).max() * 1.03)
os.makedirs(f"{ROOT}/episodes/myth1", exist_ok=True)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", "128k", f"{ROOT}/episodes/myth1/voice.mp3"], input=(out[:int(DUR * SR)] * 32000).astype("<i2").tobytes(), check=True)
open(f"{ROOT}/episodes/myth1/timeline.js", "w").write("window.TL=" + json.dumps(dict(dur=DUR, scenes=SC, stamps=STAMP, lines=lines), separators=(",", ":")) + ";")
print("dur", DUR, SC, STAMP)
