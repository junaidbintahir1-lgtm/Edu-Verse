"""Builds every extra short: episodes/<id>/voice.mp3 + timeline.js (voices, mouth envelopes, scene times, spec).
Usage: python3 build_episodes.py <dir with kokoro.onnx + voices.bin> <cartoon dir> [ep ids...]"""
import sys, os, json, subprocess, numpy as np
from kokoro_onnx import Kokoro
MODEL, ROOT = sys.argv[1], sys.argv[2]; ONLY = sys.argv[3:]
SR = 24000
VOICES = {"ZED": ("am_puck", 1.12), "SELLER": ("am_onyx", .97), "MIA": ("af_bella", 1.08), "KNOVO": ("bf_emma", 1.06)}
def ln(who, say, cap=None, gap=.1, tail=.25, cheer=False): return dict(who=who, say=say, cap=cap or say, gap=gap, tail=tail, cheer=cheer)
END = "Learn it on EduVerse. Launching January twenty twenty-seven."
ENDC = "Learn it on EduVerse. Launching January 2027."
S = {}
S["ep2"] = dict(kind="lesson", title="Speed Triangle", hook=3, lines=[
  ln("ZED", "Speed, distance, time... I always mix up the formulas!", gap=.6),
  ln("MIA", "Easy. Use the triangle.", gap=1.1), ln("ZED", "What triangle?"),
  ln("KNOVO", "Put D on top, and S and T below. Cover what you want to find.", gap=.4),
  ln("KNOVO", "Cover S, and you see D over T. Cover T, and you see D over S. Cover D, and it's S times T.", "Cover S: D ÷ T.  Cover T: D ÷ S.  Cover D: S × T."),
  ln("KNOVO", "A car goes one hundred and twenty kilometres in two hours. What's its speed?", "A car goes 120 km in 2 hours. What's its speed?"),
  ln("ZED", "A hundred and twenty divided by two... sixty!", "120 ÷ 2... sixty!", cheer=True),
  ln("KNOVO", "Correct! Sixty kilometres per hour.", "Correct! 60 km/h."),
  ln("MIA", END, ENDC, gap=.4, tail=2.2)],
  board=dict(title="Speed", draw="triangle", drawLine=3, rowsTop=30, gap=42, checkLine=7, rows=[
    dict(text="Cover S:   S = D ÷ T", line=4, off=.3, size=26, color="#5ef7e6"), dict(text="Cover T:   T = D ÷ S", line=4, off=2.4, size=26, color="#5ee39a"),
    dict(text="Cover D:   D = S × T", line=4, off=4.4, size=26, color="#f0b429"), dict(text="120 km ÷ 2 h = 60 km/h", line=6, off=.9, size=28, color="#5ee39a")]))
S["ep3"] = dict(kind="lesson", title="What is a Mole?", hook=3, lines=[
  ln("ZED", "Chemistry is just soup made of letters! And what even is a mole?!", gap=.6),
  ln("MIA", "Not the furry animal, Zed.", gap=1.1), ln("ZED", "Phew. Then what?"),
  ln("KNOVO", "A mole measures how much stuff you have. The formula: moles equals mass divided by M R.", "Moles = mass ÷ Mr", gap=.4),
  ln("KNOVO", "Try water. Hydrogen is one, and there are two of them. Oxygen is sixteen. So the M R is eighteen.", "Water, H₂O: 2 × 1 + 16, so Mr = 18."),
  ln("KNOVO", "You have thirty-six grams of water. Thirty-six divided by eighteen is...?", "36 g of water. 36 ÷ 18 is...?"),
  ln("ZED", "Two! Two moles!", cheer=True),
  ln("KNOVO", "Perfect! Moles equals mass over M R. That's it!", "Perfect! Moles = mass ÷ Mr."),
  ln("MIA", END, ENDC, gap=.4, tail=2.2)],
  board=dict(title="Chemistry", checkLine=7, rows=[
    dict(text="moles = mass ÷ Mr", line=3, frac=.6, size=34, color="#f0b429"), dict(text="H₂O:  Mr = 2 × 1 + 16 = 18", line=4, frac=.55, size=26, color="#5ef7e6"),
    dict(text="36 g ÷ 18 = ?", line=5, frac=.7, size=32, color="#eceee8"), dict(text="= 2 moles", line=6, off=.6, size=36, color="#5ee39a")]))
S["ep4"] = dict(kind="lesson", title="Study Smarter", hook=3, hookProp="yellowbook", lines=[
  ln("ZED", "I highlighted my entire textbook yellow. I'm so ready!", gap=.6),
  ln("MIA", "Zed... that's colouring, not studying.", gap=1.1), ln("ZED", "Ouch."),
  ln("KNOVO", "Rereading feels easy, but you forget fast. Your brain needs a workout.", gap=.4),
  ln("KNOVO", "Try active recall. Close the book, write what you remember, then check."),
  ln("KNOVO", "Then space it out. Review after one day, three days, and seven days.", "Then space it out. Review after 1 day, 3 days, and 7 days."),
  ln("ZED", "So less highlighter, more brain?", cheer=True),
  ln("KNOVO", "Exactly! Flashcards and timed mocks on EduVerse make that easy."),
  ln("MIA", "Study smarter with EduVerse. Launching January twenty twenty-seven.", "Study smarter with EduVerse. Launching January 2027.", gap=.4, tail=2.2)],
  board=dict(title="Study Skills", checkLine=7, rows=[
    dict(text="Rereading: easy, then forgotten", line=3, frac=.45, size=25, color="#ff8a8a"), dict(text="Recall: harder, but it sticks", line=4, off=.3, size=25, color="#5ee39a"),
    dict(text="Close book. Write. Check.", line=4, frac=.6, size=28, color="#f0b429"), dict(text="Review: day 1 → day 3 → day 7", line=5, off=.9, size=26, color="#5ef7e6")]))
S["ep5"] = dict(kind="lesson", title="Percentages Trick", hook=2, hookSign=["SALE", "30% OFF"], lines=[
  ln("ZED", "Thirty percent off? Is that even a good deal? I can't do percentages!", "30% off? Is that a good deal? I can't do percentages!", gap=.6),
  ln("MIA", "Sure you can. Use the ten percent trick.", gap=1.1),
  ln("KNOVO", "Let's find fifteen percent of eighty. First, ten percent. Divide by ten, and you get eight.", "Find 15% of 80. First, 10%. Divide by 10 and you get 8.", gap=.4),
  ln("KNOVO", "Five percent is half of that, so four.", "5% is half of that, so 4."),
  ln("KNOVO", "Now add them. Eight plus four equals twelve.", "Now add them. 8 + 4 = 12."),
  ln("ZED", "Twelve! I'm a genius!", cheer=True),
  ln("KNOVO", "Fifteen percent of eighty is twelve. Try it on any number.", "15% of 80 is 12. Try it on any number."),
  ln("MIA", END, ENDC, gap=.4, tail=2.2)],
  board=dict(title="Percentages", checkLine=6, rows=[
    dict(text="15% of 80", line=2, off=.9, size=36, color="#eceee8"), dict(text="10% = 80 ÷ 10 = 8", line=2, frac=.8, size=30, color="#f0b429"),
    dict(text="5% = half of 8 = 4", line=3, off=.5, size=30, color="#5ef7e6"), dict(text="15% = 8 + 4 = 12", line=4, off=1.0, size=34, color="#5ee39a")]))
def cd(big, sub, lines, confetti=False, title="Countdown"): return dict(kind="countdown", title=title, big=big, sub=sub, confetti=confetti, lines=lines)
S["cd14"] = cd(["14", "DAYS TO GO"], "EduVerse launches January 2027", [ln("MIA", "Two weeks until EduVerse launches!", gap=.7), ln("ZED", "Finally! I'm so ready!"), ln("KNOVO", "Notes, flashcards, mock papers, and me, your tutor. See you in January.", tail=1.5)], title="14 days to go")
S["cd7"] = cd(["7", "DAYS TO GO"], "EduVerse launches January 2027", [ln("MIA", "One week to go!", gap=.7), ln("ZED", "Is the napkin guy ready?"), ln("KNOVO", "Sorry, no napkins. Just notes, flashcards and mock papers.", tail=1.5)], title="7 days to go")
S["cd2"] = cd(["2", "DAYS TO GO"], "Set a reminder!", [ln("ZED", "Two days! I can't sleep!", gap=.7), ln("MIA", "Zed, go to bed. You have a big day soon."), ln("KNOVO", "EduVerse launches in two days. Set your reminder.", tail=1.5)], title="2 days to go")
S["cdlive"] = cd(["LIVE", "EduVerse is open!"], "Link in bio", [ln("MIA", "It's here! EduVerse is live!", gap=.7), ln("ZED", "Time to study smarter!"), ln("KNOVO", "Welcome to EduVerse. Sign in and let's learn.", tail=1.8)], True, "EduVerse is live")

k = Kokoro(f"{MODEL}/kokoro.onnx", f"{MODEL}/voices.bin")
def trim(x):
    i = np.where(np.abs(x) > .012)[0]; return x[max(0, i[0] - 200): i[-1] + 600] if len(i) else x
rng = np.random.default_rng(3)
def tone(f, d, vol=.3, f2=None, shape="sin"):
    n = int(d * SR); tt = np.arange(n) / SR; ff = f if f2 is None else np.linspace(f, f2, n)
    ph = 2 * np.pi * np.cumsum(ff) / SR if f2 is not None else 2 * np.pi * f * tt
    w = np.sin(ph) if shape == "sin" else (2 * ((ph / (2 * np.pi)) % 1) - 1)
    return (w * np.exp(-tt / d * 4) * np.minimum(1, tt / .005) * vol).astype(np.float32)

for eid, sp in S.items():
    if ONLY and eid not in ONLY: continue
    clips = []
    for l in sp["lines"]:
        v, spd = VOICES[l["who"]]; s, sr = k.create(l["say"], voice=v, speed=spd, lang="en-us"); clips.append(trim(s.astype(np.float32)))
    t = .3; lines = []
    for l, c in zip(sp["lines"], clips):
        t += l["gap"]; d = len(c) / SR; env = []
        for i in range(int(d * 30) + 1):
            w = c[int(i / 30 * SR): int(i / 30 * SR) + 800]; env.append(float(np.sqrt(np.mean(w ** 2))) if len(w) else 0.)
        ref = np.percentile(env, 92) or 1
        lines.append(dict(who=l["who"], cap=l["cap"], s=round(t, 3), e=round(t + d, 3), cheer=l["cheer"], env=[round(min(1, e / ref), 2) for e in env]))
        t += d + l["tail"]
    DUR = round(t + .2, 2); buf = np.zeros(int(DUR * SR) + SR, np.float32)
    def put(x, at, v=1.): a = int(at * SR); buf[a:a + len(x)] += x[:len(buf) - a] * v
    for l, c in zip(lines, clips): put(c, l["s"], .95)
    def whoosh(at):
        n = int(.4 * SR); x = rng.standard_normal(n); lp = np.zeros(n); y = 0
        for i in range(n): y += (.05 + .5 * i / n) * (x[i] - y); lp[i] = y
        put((lp * np.sin(np.pi * np.arange(n) / n)).astype(np.float32), at, .5)
    if sp["kind"] == "lesson":
        scenes = dict(hook=0, board=round(lines[sp["hook"]]["s"] - .3, 3), end=round(lines[-1]["s"] - .3, 3))
        whoosh(scenes["board"]); whoosh(scenes["end"])
        ck = sp["board"].get("checkLine")
        if ck is not None:
            for f, o in ((1046, 0), (1318, .12), (1568, .24)): put(tone(f, .5, .25), lines[ck]["s"] + .2 + o)
        for f, o in ((523, 0), (659, .15), (784, .3), (1047, .45)): put(tone(f, .5, .22), lines[-1]["e"] + .4 + o)
        sp["scenes_note"] = ""
    else:
        scenes = dict(cd=0); whoosh(.05)
        for f, o in ((523, 0), (659, .15), (784, .3), (1047, .45)): put(tone(f, .5, .22), lines[-1]["e"] + .3 + o)
    beat = 60 / 112; ch = [(130.8, 164.8, 196), (98, 123.5, 146.8), (110, 130.8, 164.8), (87.3, 110, 130.8)]
    music = np.zeros_like(buf); step = 0; tt0 = 0.
    while tt0 < DUR:
        c = ch[(step // 8) % 4]; f = c[(step % 8) % 3] * (2 if step % 2 else 1); a = int(tt0 * SR); x = tone(f, .35, .5)
        music[a:a + len(x)] += x[:len(music) - a]
        if step % 4 == 0: y = tone(c[0] / 2, .45, .7); music[a:a + len(y)] += y[:len(music) - a]
        step += 1; tt0 += beat / 2
    buf += music * .08 * np.clip((DUR - np.arange(len(buf)) / SR) / 1.5, 0, 1)
    buf = np.clip(buf / max(1, np.abs(buf).max() * 1.02), -1, 1)
    out = f"{ROOT}/episodes/{eid}"; os.makedirs(out, exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", "96k", f"{out}/voice.mp3"], input=(buf[:int(DUR * SR)] * 32000).astype("<i2").tobytes(), check=True)
    spec = {kk: vv for kk, vv in sp.items() if kk != "lines"}
    open(f"{out}/timeline.js", "w").write("window.TL=" + json.dumps(dict(dur=DUR, lines=lines, scenes=scenes, spec=spec), separators=(",", ":")) + ";")
    print(eid, DUR, scenes)
