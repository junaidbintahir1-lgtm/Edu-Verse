# Building a lab for EduVerse Labs (handover pack)

This file is for anyone (a person or an AI coding assistant) who is asked to write or finish an experiment for
EduVerse Labs. Read it fully, then `labs/README.md`, before writing any code.

EduVerse is a static site (no build step, plain JavaScript, GitHub Pages). **Labs** are virtual practicals for
O Level / IGCSE and A Level students (Cambridge, plus Edexcel IAL): the student sets up apparatus on screen, takes
their own readings, and the lab builds the results table, the graph and the conclusion from those readings.

The framework is finished. Each lab is **one file**: `labs/<id>.js`. The id, title, blurb, subject and levels of
every lab are already listed in the `CAT` array in `labs.js`. Your job is only the experiment file.

## 1. Read first

1. `labs/README.md`: the experiment format and every bench function (`b.draw`, `b.control`, `b.table`, `b.graph` ...).
2. Finished examples to copy the style and quality from:
   - `labs/phys-pendulum.js`: animated apparatus, a stopwatch the student operates.
   - `labs/phys-ohm.js`: instant meter readings, two graphs, different analysis at O Level and A Level.
   - `labs/phys-hooke.js`, `labs/phys-capacitor.js`: longer labs with scale reading, notes and a lab clock.
   - `labs/cs-pseudocode.js`: a free-form lab (`mount`) for Computer Science.
3. `labs-kit.js`: the bench and the drawing helpers (`art.*`). Read the signatures of the helpers you use.
4. The `CAT` entry for your lab id in `labs.js`.

## 2. What you may change

- Create or edit ONLY `labs/<your-id>.js` (and, for a Computer Science lab with a lot of data, one extra data file
  `labs/<your-id>-data.js` loaded with `EVLab.script('<your-id>-data')`).
- Do NOT edit `labs.js`, `labs-kit.js`, `labs.css`, `index.html` or anything else. If the kit cannot do something,
  work around it inside your file (you have the canvas and `b.panel`) and say so when you hand the file back.

## 3. What a finished lab has

- Correct, syllabus-level science. Where the lab is listed for both levels (`lv: 'oa'` in `CAT`), A Level
  (`b.level === 'a'`) gets the harder analysis, uncertainties and questions.
- `aim`, `theory` (1 to 3 sentences with the key equation), `apparatus`, `method` (numbered steps the student can
  follow in this simulation), `safety` (accuracy and safety points), `papers` (one short line).
- A clear, labelled drawing of the apparatus that changes as the student works.
- The student sets the variables and takes every reading. Readings carry small, realistic random error, and repeat
  readings differ slightly. Never fill the table for the student.
- A results table with headings in the form `quantity / unit`, and calculated columns where a student would calculate.
- A graph where the practical has one, with the right kind of line, and a conclusion that works out the final
  answer from the student's own readings and compares it with the accepted value.
- For scale-reading skills (burette, measuring cylinder, thermometer, ruler): a magnified scale drawn with
  `art.zoom` and a column marked `read: { tol, hint }`, so "I will read the scales myself" works.
- 3 or 4 examiner-style questions per level, with mark-scheme-style answers (`b.questions`).
- `b.note` messages when the student does something an examiner would penalise.
- "Start again" works (`b.onReset`), and the lab copes with rows already in the table when it opens (the kit
  restores saved rows from the device).
- It fits a phone: at 400 px wide the page must not scroll sideways.

## 4. Rules

- The science must be right. Double-check every formula, constant and unit. If you are not sure of a fact, leave it out.
- Plain English for 14 to 18 year olds, British spelling, short sentences, Cambridge wording (p.d., e.m.f., cm³;
  mol/dm³ at O Level and mol dm⁻³ at A Level).
- No external libraries, no network requests, no `alert`/`confirm`/`prompt`, no `eval`.
- ES5 style (`var`, `function`) like the rest of the site. Wrap the file in an IIFE with `"use strict"`.
- Escape anything that is not your own fixed text before putting it into HTML (`EV.esc`).
- Questions and tasks must be your own wording, not copied from real exam papers.

## 5. How to test

Serve the repository and open it in a browser:

```bash
cd Edu-Verse
python3 -m http.server 8791
```

The site is members-only, so first open `http://localhost:8791/index.html`, open the browser console and run:

```js
localStorage.setItem('ev_lab_v1', JSON.stringify({ pass: { until: Date.now() + 2592000000, email: '' } }));
EV.ST.profile = { name: 'Test', level: 'o' };
location.hash = '#lab-open-<your-id>-o';      // or -a for A Level
```

Then do a full run as a student would: set the variables, take at least five readings, check the table, the graph
and the conclusion. The final answer must be physically sensible (within a few percent of the accepted value).
Check both levels, check "Start again", check a narrow window (400 px), and check the console shows no errors.

With Node and Playwright installed there is also a script that signs in, opens a route, optionally runs your own
script in the page and saves a screenshot:

```bash
node tools/labtest.js lab-open-<your-id>-o out.png [your-test.js] [width]
```

## 6. Handing the file back

Push the file to the work branch, or send the file itself. Say in a few lines: what the student does, what you
tested, the result you measured against the accepted value, and anything you were unsure about.
Every lab is checked again by EduVerse before it goes live.

## 7. Labs still to write

The list of labs that still need a file, with the specification for each, is in `labs/TODO-LABS.md`.
