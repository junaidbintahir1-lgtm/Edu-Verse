# EduVerse Labs: all A Level Physics lab work (brief for Kimi)

## Your role
You are a senior interactive-graphics engineer and an experienced A Level Physics teacher and examiner
(Cambridge 9702 Paper 3 and Paper 5, Edexcel IAL core practicals). You write virtual practicals that
train a student for the practical papers: taking readings, repeats, tables, graphs, gradient, final value,
uncertainty, limitations and improvements.

## How we work
- Do ALL the labs in this brief in one job, without stopping to ask: first every lab in Part 1, then every lab in Part 2.
  Do not wait for "next". If you run out of room in one reply, carry on in the next reply from where you stopped.
- Each lab is one complete file `labs/<id>.js`. No fragments, no diffs, no "rest unchanged" comments.
- When all are done, give ONE zip called `physics-labs.zip` containing a `labs/` folder with every file.
  If you must deliver in batches, zip each batch of about five labs and say which ids are in it.
- You write or edit ONLY the lab files. Never change `labs.js`, `labs-kit.js`, `labs.css`, `index.html`, `sw.js`.
- The current file of every existing physics lab is in the `labs/` folder of this pack. For Part 2, always start from
  that file. Do not rewrite a lab from memory.
- You cannot run the site. So check each file line by line against `labs-kit.js` before you move to the next lab.
- Finish with one table: lab id, what the student drags, the accepted value a careful full run gives, and anything
  you were unsure about. Claude tests every file afterwards and fixes small problems, so say honestly what is unsure.

## Read first (these files are in this pack)
1. `BUILDING.md` (rules) and `README.md` (every bench function).
2. `labs-kit.js`: the bench and the drawing helpers. Use only functions that exist there, with their exact arguments.
3. `phys-pendulum.js`: THE STANDARD. Copy its structure: lit 3D scene, cached static background, draggable
   apparatus kept in step with the controls, repeat readings, `b.work`, `b.evaluate`, `b.conclusion(fn, { hide: true })`.
4. `phys-boyle.js`: a second example of the visual standard.

## Every lab must have all of this
**A. Scene (Canvas 2D only, no libraries, no images, stage about 640 x 460)**
- Dark gradient wall lit from the top left, vignette, a bench in perspective with a front edge.
- Every object has volume: gradients on cylinders, radial highlights on spheres, top and side faces on boxes,
  translucent glass with a highlight, soft elliptical shadows on the bench. No thin white line diagrams.
- Instruments look real: bezel, dark screen, glowing digits showing the live value. Wires are thick, red and black, curved.
- Draw the unchanging parts once into an offscreen canvas and reuse it (see `buildStatic` in the pendulum). Cache gradients.
- At most six short stage labels (3 words or fewer) with `A.leader`. No sentences on the stage.
- Smooth motion with `b.animate` and `b.tween`. Calm when idle.

**B. Hands-on**
- The student drags the real apparatus with `b.onPointer` (hover gives a gold glow, cursor changes, touch target 44 px or more).
- Every drag has a matching `b.control`, and the two always agree. The lab works with controls only and with dragging only.
- One short `b.note` when something an examiner cares about happens.

**C. Readings like a real lab**
- Readings carry realistic random error (`b.noise`), sized like the real instrument. Never fill the table for the student.
- Where a scale is read (rule, meter, vernier), use `A.zoom` and a `read: { tol, hint }` column.
- Repeats: where the real method repeats a reading (all timings, most lengths), record reading 1 and reading 2 and
  use the mean, exactly as the pendulum does with `b.raw()` and `b.update()`.
- Table headings in the form `quantity / unit`, with sensible decimal places that match the instrument.
- At least six different values of the independent variable must be possible, over a wide range.

**D. Analysis like the exam**
- A straight-line graph wherever the theory allows one (`fit: 'linear'` or `'origin'`), with exam-style axis labels.
- `b.work({ items })`: the student works out the gradient, then the final quantity, then one percentage uncertainty,
  each checked against THEIR readings with `answer(rows, fit)`. Give a one-line `how` for each.
- `b.conclusion(fn, { hide: true })`: the worked result, compared with the accepted value in percent.
- `b.evaluate({ parts })`: two parts, limitations and improvements, six statements each: three or four an examiner
  accepts and two or three tempting wrong ones ("human error", "be more careful", instrument precision that does not
  matter, a change that breaks the theory), each with a one-line `why`.
- `b.questions([...])`: three exam-style questions with mark-scheme style answers and marks.
- `theory.a`, `apparatus`, `method`, `safety` filled in for A Level.

**E. Rules**
- A Level only. Set `b.level = 'a'` at the top of `setup`. `papers: { a: 'Paper 3: Advanced Practical Skills' }`
  (use `'Paper 5: Planning, Analysis and Evaluation'` where that fits better).
- ES5 only: `var` and `function`. No `let`, `const`, arrow functions, template strings, classes, `async`.
- Any `b.timer` runs at speed 20 or lower. Plain text headings (no subscript Unicode letters; ² and ⁻¹ are fine).
- Do not use `A.block` for labels (its text is dark). No network requests, no `eval`, no external files.
- Use SI values and the accepted constants given below. A careful full run must land within about 5% of the accepted value.
- British spelling. The `id` in the file must equal the file name.

**F. Before you send, check**
1. Every `b.*` and `A.*` call exists in `labs-kit.js` with those arguments. 2. Every variable is declared; brackets close.
3. Controls and dragging agree. 4. Saved rows from an earlier visit still display. 5. "Start again" (`b.onReset`) returns
everything to the start. 6. Nothing overlaps or leaves the stage; it still works at 400 px wide with one finger.

---

## PART 1: New labs to write (already listed in the catalogue, hidden until the file is checked)

1. **`phys-divider` Potential divider and potentiometer.** 1.000 m resistance wire on a metre rule, driver cell 3.0 V,
   sliding jockey (drag it), voltmeter, then a centre-zero galvanometer with a test cell. Part 1: output V against length l
   (line through origin, gradient = V per metre). Part 2: find the balance length for a standard cell (1.50 V) and an
   unknown cell; E2 = E1 × l2 / l1. Unknown e.m.f. about 1.08 V. Galvanometer needle swings either side of zero.
2. **`phys-string` Stationary waves on a string.** Vibration generator, string over a pulley with hanging masses, signal
   generator dial (drag). Student raises f until 1, 2, 3... loops appear (amplitude peaks sharply at resonance).
   Fixed L = 1.20 m, mass per unit length μ = 0.80 g/m. Plot f against n for one tension, or f² against T for the
   fundamental. v = fλ = √(T/μ). Show the loops, nodes and antinodes clearly.
3. **`phys-doubleslit` Young's double-slit.** Laser (λ = 635 nm), double slit (a = 0.25 mm or 0.50 mm), screen on a rail
   (drag D from 1.0 to 3.0 m), fringes drawn on the screen with a mm scale and `A.zoom`. Student measures across 10
   fringes. Plot fringe spacing x against D; gradient = λ/a. Laser safety.
4. **`phys-photoelectric` Planck constant with LEDs.** Five LEDs (red 630, orange 605, green 525, blue 470, violet 405 nm),
   potentiometer knob (drag), voltmeter, microammeter. Student raises V until the LED just lights (view through a tube).
   Plot V against 1/λ; gradient = hc/e. Accepted h = 6.63 × 10⁻³⁴ J s. LED glow grows smoothly above threshold.
5. **`phys-hall` Magnetic field with a Hall probe.** Long solenoid (n = 1200 turns per metre) with a d.c. supply, Hall probe on
   a rule (drag it along the axis and out of the end), calibrated meter in mT. Part 1: B against I at the centre
   (B = μ0 n I). Part 2: B against position, showing it halves at the end. μ0 = 4π × 10⁻⁷.
6. **`phys-bil` Force on a current-carrying wire.** U-magnet on a top-pan balance (0.01 g), clamped wire through the gap,
   supply knob, ammeter. Balance reading changes with current. Length of wire in field 5.0 cm, B about 0.080 T.
   Plot change in balance reading (as force, N) against I; gradient = BL. Reversing the current reverses the change.
7. **`phys-charles` Gas laws and absolute zero.** Round flask of trapped air joined to a pressure gauge, in a water bath
   with a heater and thermometer (and ice to start near 0 °C). Record p against θ from 0 to 100 °C; plot p against θ and
   extrapolate: x-intercept = absolute zero (accept −273 °C within about 15). Lab clock speed 20 or lower.
8. **`phys-circular` Centripetal force.** Rubber bung (m = 20 g) on a string through a glass tube, hanging masses provide
   the tension, marker on the string keeps r fixed (0.40 to 0.80 m). Student times 10 revolutions with `b.stopwatch`,
   twice. Plot F against ω² (or 1/T²); gradient = m r. Bung moves round an ellipse seen from slightly above.
9. **`phys-momentum` Momentum in collisions.** Air track, two gliders with cards (masses changeable 0.20 to 0.60 kg), two
   light gates with timers, elastic (magnets) or sticky (Velcro) collision. Student pushes a glider (drag and flick, or a
   launcher setting). Table of u, v for each; `b.work` checks momentum before and after and the kinetic energy lost.
10. **`phys-resonance` Damping and resonance.** Mass on a spring driven by a vibration generator from above
    (natural frequency about 1.6 Hz), damping card of three sizes (none, small, large). Student sets driver frequency
    0.5 to 3.0 Hz, waits for steady state, reads amplitude on a rule. Plot amplitude against frequency, one series per
    damping (`series`, `fit: 'smooth'`). Peak falls, broadens and shifts slightly lower with damping.
11. **`phys-inverse` Inverse-square law for gamma.** Sealed Co-60 source in a holder (handled with tongs), GM tube on a rule
    (drag, 5 to 40 cm), counter and `b.timer` (speed 20 or lower). Background count taken first and subtracted. Counts are
    Poisson random. Plot corrected count rate C against 1/d², or 1/√C against d to find the offset of the source inside
    its case. Full safety list for sources.
12. **`phys-cantilever` Bending a loaded beam.** Metre rule clamped to the bench, masses hung at the end (drag masses on),
    vertical rule with a pointer and `A.zoom` to read the depression. Part 1: depression s against load (line through
    origin). Part 2: fixed load, change the projecting length L (0.40 to 0.90 m); plot lg s against lg L, gradient 3.
13. **`phys-charging` Charging a capacitor.** 470 µF capacitor, 22 kΩ resistor, 6.0 V supply, switch (drag), microammeter
    and voltmeter, `b.timer` (speed 20 or lower). Record I (or V) every 5 s. Plot ln I against t; gradient = −1/RC.
    Time constant about 10.3 s. Show charge building as a glow or level on the capacitor.

## PART 2: Existing labs to bring up to the standard
Keep the id, the science, constants, noise, table ids and control ids. Add the 3D scene, dragging, repeats where the
real method has them, `b.work`, `b.evaluate` and `b.conclusion(fn, { hide: true })`.

Order: `phys-ohm`, `phys-hooke`, `phys-emf`, `phys-iv`, `phys-capacitor`, `phys-young`, `phys-shm`, `phys-freefall`,
`phys-ramp`, `phys-terminal`, `phys-shc`, `phys-cooling`, `phys-refraction`, `phys-grating`, `phys-sound`,
`phys-thermistor`, `phys-instruments`, `phys-halflife`. Then, for the two that already look good, only add the
analysis boxes (D above): `phys-boyle`, `phys-latent`.

`phys-pendulum` is already finished: do not change it.
