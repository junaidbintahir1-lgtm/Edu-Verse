"""Builds cartoon/voice.mp3 and cartoon/timeline.js (line timings + mouth envelopes).
Usage: python3 make_audio.py <dir with kokoro.onnx and voices.bin> <output dir>
Voices: Kokoro (Apache-2.0) via kokoro-onnx. Needs: pip install kokoro-onnx soundfile numpy; ffmpeg."""
import sys, json, subprocess, numpy as np
from kokoro_onnx import Kokoro

MODEL_DIR, OUT = sys.argv[1], sys.argv[2]
SR = 24000
VOICES = {"ZED": ("am_puck", 1.12), "SELLER": ("am_onyx", .97), "MIA": ("af_bella", 1.08), "KNOVO": ("bf_emma", 1.06)}
# id, who, spoken text, caption, gap before (s), tail after (s)
LINES = [
 ("ZED", "Bro! My exam is tomorrow, and I have not studied. At all!", "Bro! My exam is tomorrow, and I have not studied. At all!", .7, .3),
 ("SELLER", "Psst. Kid. Premium notes. Only five dollars.", "Psst. Kid. Premium notes. Only $5.", .2, .2),
 ("ZED", "Five dollars? That's my whole lunch money!", "$5?! That's my whole lunch money!", .1, .3),
 ("SELLER", "Fine. It's a napkin. But it says good luck.", "Fine. It's a napkin. But it says 'good luck'.", .2, .6),
 ("MIA", "Zed. Put the napkin down. Use EduVerse.", "Zed. Put the napkin down. Use EduVerse.", .9, .2),
 ("ZED", "Edu... what?", "Edu... what?", .1, .2),
 ("MIA", "EduVerse! Notes, flashcards, free mock papers, and Knovo, your AI tutor.", "EduVerse! Notes, flashcards, free mock papers, and Knovo, your AI tutor.", .3, .4),
 ("KNOVO", "Hi Zed! Let's try one. Solve x squared plus five x plus six equals zero.", "Hi Zed! Let's try one. Solve x² + 5x + 6 = 0", .5, .3),
 ("KNOVO", "The trick: find two numbers that add to five, and multiply to six.", "The trick: find two numbers that add to 5, and multiply to 6.", .2, .2),
 ("ZED", "Umm... two and three?", "Umm... 2 and 3?", .1, .2),
 ("KNOVO", "Exactly! So x plus two, times x plus three, equals zero. That means x is minus two, or minus three.", "Exactly! So (x + 2)(x + 3) = 0. That means x = −2, or x = −3.", .1, .4),
 ("ZED", "Wait. I actually get it?!", "Wait. I actually get it?!", .1, .3),
 ("KNOVO", "Pro tip: after each topic, try flashcards, then a timed mock. That's how memory sticks.", "Pro tip: after each topic, try flashcards, then a timed mock. That's how memory sticks.", .1, .4),
 ("ZED", "Question one? Easy!", "Question one? Easy!", .5, 1.3),
 ("SELLER", "Nobody is buying napkins anymore...", "Nobody is buying napkins anymore...", .3, 1.1),
 ("MIA", "Study smarter with EduVerse. Launching January twenty twenty-seven.", "Study smarter with EduVerse. Launching January 2027.", .4, 1.7),
]
k = Kokoro(f"{MODEL_DIR}/kokoro.onnx", f"{MODEL_DIR}/voices.bin")

def trim(x):
    idx = np.where(np.abs(x) > .012)[0]
    return x[max(0, idx[0] - 200): idx[-1] + 600] if len(idx) else x

clips = []
for who, say, cap, gap, tail in LINES:
    v, sp = VOICES[who]
    s, sr = k.create(say, voice=v, speed=sp, lang="en-us"); assert sr == SR
    clips.append(trim(s.astype(np.float32)))

t = .3; lines = []
for (who, say, cap, gap, tail), c in zip(LINES, clips):
    t += gap; d = len(c) / SR
    # mouth envelope at 30 fps
    n = int(d * 30) + 1; env = []
    for i in range(n):
        a = int(i / 30 * SR); w = c[a: a + 800]
        env.append(float(np.sqrt(np.mean(w ** 2))) if len(w) else 0.)
    ref = np.percentile(env, 92) or 1
    env = [round(min(1, e / ref), 2) for e in env]
    lines.append(dict(who=who, cap=cap, s=round(t, 3), e=round(t + d, 3), tail=tail, env=env))
    t += d + tail
DUR = round(t + .2, 2)

buf = np.zeros(int(DUR * SR) + SR, np.float32)
for l, c in zip(lines, clips):
    a = int(l["s"] * SR); buf[a:a + len(c)] += c * .95

L = lambda i: lines[i]
scene_starts = [("void1", L(6)["s"] - .15), ("knovo", L(7)["s"] - .45), ("exam", L(13)["s"] - .45), ("cafe2", L(14)["s"] - .25), ("end", L(15)["s"] - .35)]
rng = np.random.default_rng(3)
def put(x, at, v=1.): a = int(at * SR); buf[a:a + len(x)] += x[:len(buf) - a] * v
def whoosh(at):
    n = int(.4 * SR); x = rng.standard_normal(n); lp = np.zeros(n); y = 0
    for i in range(n): y += (.05 + .5 * i / n) * (x[i] - y); lp[i] = y
    put((lp * np.sin(np.pi * np.arange(n) / n)).astype(np.float32), at, .5)
def tone(f, d, vol=.3, f2=None, shape="sin"):
    n = int(d * SR); tt = np.arange(n) / SR; ff = f if f2 is None else np.linspace(f, f2, n)
    ph = 2 * np.pi * np.cumsum(ff) / SR if f2 is not None else 2 * np.pi * f * tt
    w = np.sin(ph) if shape == "sin" else (2 * ((ph / (2 * np.pi)) % 1) - 1)
    return (w * np.exp(-tt / d * 4) * np.minimum(1, tt / .005) * vol).astype(np.float32)
for _, at in scene_starts: whoosh(at)
put(tone(900, .18, .3, 250), L(2)["s"] + .1)                       # coin "pop" for lunch money
put(tone(70, .4, .6, 40), L(13)["e"] + .45); put(tone(180, .1, .3), L(13)["e"] + .45)    # stamp thud
for f, o in ((1046, 0), (1318, .12), (1568, .24)): put(tone(f, .5, .25), L(10)["e"] + .05 + o)   # ding-ding-ding
for i, f in enumerate((349, 330, 311, 294)):                        # sad trombone
    put(tone(f, .55 if i < 3 else 1.1, .22, shape="saw") * (1 + .0 * i), L(14)["e"] + .15 + i * .5)
for f, o in ((523, 0), (659, .15), (784, .3), (1047, .45)): put(tone(f, .5, .22), L(15)["e"] + .5 + o)  # end jingle
# light background music: C-G-Am-F pluck arpeggio, 112 bpm, low volume
beat = 60 / 112; ch = [(130.8, 164.8, 196), (98, 123.5, 146.8), (110, 130.8, 164.8), (87.3, 110, 130.8)]
music = np.zeros_like(buf); step = 0; tt0 = 0.
while tt0 < DUR:
    c = ch[(step // 8) % 4]; f = c[(step % 8) % 3] * (2 if step % 2 else 1)
    a = int(tt0 * SR); x = tone(f, .35, .5)
    music[a:a + len(x)] += x[:len(music) - a]
    if step % 4 == 0: y = tone(c[0] / 2, .45, .7); music[a:a + len(y)] += y[:len(music) - a]
    step += 1; tt0 += beat / 2
fade = np.clip((DUR - np.arange(len(buf)) / SR) / 1.5, 0, 1)
buf += music * .08 * fade
buf = np.clip(buf / max(1, np.abs(buf).max() * 1.02), -1, 1)
pcm = (buf[:int(DUR * SR)] * 32000).astype("<i2").tobytes()
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", "96k", f"{OUT}/voice.mp3"], input=pcm, check=True)
tl = dict(dur=DUR, lines=lines, scenes=dict([("cafe1", 0)] + [(n, round(a, 3)) for n, a in scene_starts]))
open(f"{OUT}/timeline.js", "w").write("window.TL=" + json.dumps(tl, separators=(",", ":")) + ";")
print(DUR, {n: round(a, 1) for n, a in scene_starts})
