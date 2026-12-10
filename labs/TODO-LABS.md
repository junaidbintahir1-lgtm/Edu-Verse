# Labs still to write

Read `labs/BUILDING.md` and `labs/README.md` first. Each lab below is already listed in `CAT` in `labs.js`
(id, title, blurb, levels), but has no experiment file yet, so it is hidden on the site (`soon: 1`).
When a lab's file is finished and checked, remove `soon: 1` from its `CAT` entry.

Levels: **O** = O Level / IGCSE, **A** = A Level. A lab marked "O and A" must give A Level the harder analysis.

## Physics



## Chemistry


### `chem-gases` (O): Making and testing gases
- For hydrogen, oxygen, carbon dioxide, ammonia (and chlorine as a fume-cupboard demonstration) the student chooses
  the reagents, the apparatus and the collection method (over water, upward delivery, downward delivery, gas
  syringe). A wrong method is shown failing (for example ammonia dissolving when collected over water).
- Then the test, with the result in official wording: hydrogen, lighted splint, squeaky pop; oxygen, glowing splint
  relights; carbon dioxide, limewater turns milky; ammonia, damp red litmus turns blue; chlorine, damp litmus is bleached.
- Table: gas, reagents, collection method and reason, test, result. A final quiz gives an unknown gas to identify.
- Use only reactions and observations in the Cambridge 5070 / 0620 syllabuses.



### `chem-separation` (O): Separating mixtures
- The student is given a mixture and chooses and carries out the method: sand and salt water (filtration, then
  crystallisation), salt water to pure water (simple distillation), ethanol and water (fractional distillation,
  with a temperature–time graph: plateau at 78 °C, then a rise to 100 °C), oil and water (separating funnel),
  iron filings and sulfur (magnet).
- Each apparatus is drawn, labelled and set up by the student's choices (condenser water in at the bottom,
  thermometer bulb at the side arm); a wrong choice shows what goes wrong.
- Table: mixture, method, what was collected (residue, filtrate, distillate), how purity is checked.

## Biology


### `bio-germination` (O): Conditions for germination
- Five tubes of 20 seeds on cotton wool: A moist, warm, air (control); B dry; C moist, warm, no oxygen; D moist,
  cold (4 °C); E moist, warm, dark. A lab clock runs in days; the student counts germinated seeds each day
  (realistic curves with random variation: about 90 to 100% in A and E by day 5, none in B and C, a few slowly in D).
- Table: day, number germinated in each tube, percentage. Graph: percentage against time, one series per tube.
- Further: percentage germinated after 3 days against temperature (5 to 45 °C), an optimum curve.



## Computer Science (free-form labs: use `mount`, see `labs/cs-pseudocode.js`)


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
