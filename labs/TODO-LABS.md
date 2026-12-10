# Labs still to write

Read `labs/BUILDING.md` and `labs/README.md` first. Each lab below is already listed in `CAT` in `labs.js`
(id, title, blurb, levels), but has no experiment file yet, so it is hidden on the site (`soon: 1`).
When a lab's file is finished and checked, remove `soon: 1` from its `CAT` entry.

Levels: **O** = O Level / IGCSE, **A** = A Level. A lab marked "O and A" must give A Level the harder analysis.

## Physics

### `phys-thermistor` (O and A): Thermistor and LDR
- Part 1: an NTC thermistor in a beaker of water with a thermometer, warmed on a hot plate (lab clock). Record
  resistance from about 0 to 90 °C. Model: R = R25 × exp(B(1/T − 1/298)), B about 3500 to 4000 K, R25 = 10 kΩ.
  Graph: resistance against temperature (falling curve, `fit: 'smooth'`).
- Part 2: an LDR at different light levels (lamp distance or a light-level slider with a lux meter): about 1 MΩ in
  the dark down to a few hundred ohms in bright light. Graph: resistance against light intensity.
- Part 3: a potential divider with the sensor and a fixed resistor. The student chooses which component the output
  is taken across and the fixed resistor value, to switch a heater or lamp at a set point.
- A Level: plot ln R against 1/T (straight line), find B, and calibrate the thermistor as a thermometer.

### `phys-freefall` (A): g by free fall
- A steel ball held by an electromagnet above a trapdoor, with a timer that starts on release and stops at the trapdoor.
- The student sets the height h (0.20 to 1.50 m, metre rule with `art.zoom`, `read` column to 1 mm), releases the
  ball (real-time animation) and records the time (to 0.001 s, small random error plus a delay of a few
  milliseconds from the electromagnet, so the graph has a small intercept). Three repeats per height.
- Table: h, t1, t2, t3, mean t, t². Graph: 2h against t² (gradient = g). Conclusion: g against 9.81 m s⁻², what
  the intercept means, percentage uncertainty.

### `phys-latent` (O and A): Specific latent heat
- Two funnels of crushed melting ice over beakers on balances: one with an immersion heater on (12 V supply,
  ammeter and voltmeter, or a joulemeter at O Level), one identical control with the heater off.
- Lab clock; record the mass of water collected in each beaker every minute for 5 to 10 minutes.
- Table: time, mass with heater, mass of control, extra mass melted. Graph: extra mass melted against energy
  supplied (E = VIt), straight line through the origin, gradient = 1/L.
- Conclusion: L against 334 J/g (3.34 × 10⁵ J/kg). Without subtracting the control the answer is too low; the
  model must show that.

### `phys-boyle` (O and A): Boyle's law
- A vertical tube of air trapped above oil with a volume scale, a Bourdon pressure gauge (kPa) and a foot pump.
- The student pumps (100 to about 350 kPa), waits for the temperature to settle (reading at once gives a slightly
  high pressure: model a short settling time), reads the pressure gauge and the volume (`art.zoom`, `read` to 0.5 cm³).
- Table: p, V, 1/V, pV. Graphs: p against V (curve) and p against 1/V (straight line through the origin).
- Conclusion: the student's mean pV and its spread. A Level: number of moles from the gradient using pV = nRT.

## Chemistry

### `chem-hydrate` (O and A): Water of crystallisation
- Weigh an empty crucible and lid, add a hydrated salt (CuSO₄·5H₂O, MgSO₄·7H₂O, BaCl₂·2H₂O or Na₂CO₃·10H₂O, shown
  as "X·xH₂O" with the anhydrous formula mass given), reweigh, heat over a Bunsen burner (lab clock), cool, reweigh,
  and repeat until two masses agree (constant mass).
- Stopping early leaves water (x too low); overheating copper(II) sulfate decomposes it (x too high). Model both
  and explain with `b.note`.
- Conclusion step by step from the student's masses: mass of water, mass of anhydrous salt, moles of each, x to the
  nearest whole number. A Level: 3 d.p. balance, percentage uncertainty, why a desiccator is used.

### `chem-gases` (O): Making and testing gases
- For hydrogen, oxygen, carbon dioxide, ammonia (and chlorine as a fume-cupboard demonstration) the student chooses
  the reagents, the apparatus and the collection method (over water, upward delivery, downward delivery, gas
  syringe). A wrong method is shown failing (for example ammonia dissolving when collected over water).
- Then the test, with the result in official wording: hydrogen, lighted splint, squeaky pop; oxygen, glowing splint
  relights; carbon dioxide, limewater turns milky; ammonia, damp red litmus turns blue; chlorine, damp litmus is bleached.
- Table: gas, reagents, collection method and reason, test, result. A final quiz gives an unknown gas to identify.
- Use only reactions and observations in the Cambridge 5070 / 0620 syllabuses.

### `chem-phcurve` (A): pH titration curves
- A pH meter in 25.0 cm³ of acid in a beaker, titrant at 0.100 mol dm⁻³ from a burette. Pairs: HCl + NaOH,
  ethanoic acid (Ka 1.74 × 10⁻⁵) + NaOH, HCl + ammonia (Kb 1.78 × 10⁻⁵), ethanoic acid + ammonia.
- The student adds titrant in portions (5, 1 and 0.1 cm³ buttons) and records the pH each time. The pH must be
  calculated correctly at every volume (weak-acid start, buffer region with pH = pKa at half-neutralisation,
  equivalence point above or below 7, excess titrant).
- Graph: pH against volume (`fit: 'smooth'`, one series per titration). An indicator select (methyl orange 3.1–4.4,
  bromothymol blue 6.0–7.6, phenolphthalein 8.3–10.0) colours the solution by pH.
- Conclusion: equivalence volume, pKa from the half-neutralisation pH, suitable indicator with the reason.

### `chem-cells` (A): Electrochemical cells
- The student builds a cell from two half-cells (Zn²⁺/Zn −0.76 V, Fe²⁺/Fe −0.44 V, Ni²⁺/Ni −0.25 V, Pb²⁺/Pb −0.13 V,
  Cu²⁺/Cu +0.34 V, Ag⁺/Ag +0.80 V, Fe³⁺/Fe²⁺ +0.77 V on platinum), a salt bridge (without it the voltmeter reads
  zero) and a high-resistance voltmeter. The stage shows the beakers, electrodes, reading and electron flow.
- The student predicts the positive electrode and E°cell first (typed and checked), then measures (the reading is
  slightly below the ideal value, with noise).
- Also: the standard hydrogen electrode drawn and explained, and the effect of diluting Cu²⁺ (about 0.03 V per
  factor of 10; graph of e.m.f. against log[Cu²⁺]).
- Conclusion: the cell diagram in conventional notation, the overall equation, feasibility from E°cell.

### `chem-separation` (O): Separating mixtures
- The student is given a mixture and chooses and carries out the method: sand and salt water (filtration, then
  crystallisation), salt water to pure water (simple distillation), ethanol and water (fractional distillation,
  with a temperature–time graph: plateau at 78 °C, then a rise to 100 °C), oil and water (separating funnel),
  iron filings and sulfur (magnet).
- Each apparatus is drawn, labelled and set up by the student's choices (condenser water in at the bottom,
  thermometer bulb at the side arm); a wrong choice shows what goes wrong.
- Table: mixture, method, what was collected (residue, filtrate, distillate), how purity is checked.

## Biology

### `bio-diffusion` (O and A): Diffusion and surface area
- Agar cubes made with indicator and alkali (pink), side 0.5, 1, 2 and 3 cm, dropped into dilute acid. The colour
  disappears from the outside inwards at the same rate (mm/min) for every cube. The student times each cube.
- Table: side, surface area, volume, SA:V ratio, time. Graph: time against SA:V, or time against side length.
- Second investigation: acid concentration or temperature with a 1 cm cube.
- A Level: Fick's law in words, and the percentage of the cube volume reached in a fixed time.

### `bio-germination` (O): Conditions for germination
- Five tubes of 20 seeds on cotton wool: A moist, warm, air (control); B dry; C moist, warm, no oxygen; D moist,
  cold (4 °C); E moist, warm, dark. A lab clock runs in days; the student counts germinated seeds each day
  (realistic curves with random variation: about 90 to 100% in A and E by day 5, none in B and C, a few slowly in D).
- Table: day, number germinated in each tube, percentage. Graph: percentage against time, one series per tube.
- Further: percentage germinated after 3 days against temperature (5 to 45 °C), an optimum curve.

### `bio-stomata` (O and A): Counting stomata
- Preparation by the student's choices (clear nail varnish on the leaf surface, peel with tape, onto a slide).
- The field of view shows epidermal cells and stomata with guard cells, drawn procedurally at the right density for
  the leaf and surface (a dicot: many on the lower surface, few on the upper; a grass: both; a water lily: upper only).
- The student counts the stomata in at least five fields of view. Stomatal density = mean count ÷ area of the field
  of view (π r²), in stomata per mm².
- A Level: calibrating the field of view, stomatal index, xerophyte adaptations.

### `bio-pigments` (A): Chromatography of leaf pigments
- Prepare the extract (grind leaves with sand and propanone, filter), draw a pencil origin line, build up a small
  concentrated spot, run in a covered tube with the solvent below the origin (lab clock).
- Bands separate at their Rf values: carotene (yellow-orange, about 0.95), xanthophylls (yellow, about 0.7),
  chlorophyll a (blue-green, about 0.6 to 0.65), chlorophyll b (yellow-green, about 0.45 to 0.5). State that exact
  values depend on the solvent and the paper.
- The student marks the solvent front, measures the distances with a ruler (`art.zoom`, `read` to 1 mm), and the
  table works out Rf. The student identifies each band and the lab checks.

## Computer Science (free-form labs: use `mount`, see `labs/cs-pseudocode.js`)

### `cs-binary` (O and A): Binary, hex and two's complement
- An 8-bit register of large toggle switches with place values: flipping a bit updates the denary, hexadecimal and
  (in two's complement mode) signed value live.
- Drills with random questions and instant marking, each explaining the working when wrong: denary ↔ binary,
  binary ↔ hex, hex ↔ denary; adding two 8-bit numbers with carries and overflow; logical shifts; two's complement.
- A Level (9618): BCD, ASCII codes, subtraction by two's complement, and binary floating point with a mantissa and
  exponent in the 9618 convention (convert both ways, normalise, rounding errors).

### `cs-flowchart` (O): Flowchart tracer
- A bank of at least 10 exam-style flowcharts stored as data (terminator, process, input/output, decision with
  Yes/No branches) and drawn with the standard symbols, readable at phone width.
- The student enters input data and presses Step: the current symbol is highlighted, variables and output update,
  and a trace table builds row by row. In "do it yourself" mode the student fills the trace table and the lab marks
  every cell against a real run (a small interpreter over the node data; no `eval`).
- Show the equivalent pseudocode on request, and one "what is the purpose of this algorithm?" question per flowchart.

## Labs with a file that needs fixing (hidden with `soon: 1` until fixed)

### `phys-sound` (O and A): Speed of sound
The file exists. At O Level the two-microphone view throws `Cannot read properties of null (reading 'toFixed')`
in `drawMics` when the controls are changed before a reading exists. Fix that, then do a full run at both levels
(echo method and two microphones at O Level; resonance tube at A Level) and check the speed lands near
331 + 0.6θ m/s.

### `chem-reactivity` (O): Reactivity of metals
The file exists. Changing the selects before a run throws `Cannot read properties of undefined (reading 'col')`
in the stage drawing. Fix that, then do a full run of both parts (metals with acid; displacement grid) and check
every observation against the Cambridge 5070 / 0620 syllabus.
