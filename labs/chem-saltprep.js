/* EduVerse lab: preparing a pure, dry salt. The student picks the method for a named salt (excess insoluble solid,
   titration or precipitation), then chooses each step. Wrong steps are explained and shown on the bench.
   The kit table is the lab record; the conclusion gives the yield, the purity and the equations. */
(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'chem-saltprep',
  title: 'Preparing a pure salt',
  papers: { o: 'Practical and Alternative to Practical papers' },
  aim: 'Choose the correct method to prepare a pure, dry sample of a named salt, and carry out the steps in the right order.',
  theory: 'The method depends on solubility. A <b>soluble</b> salt is made in solution and then crystallised: acid + insoluble base → salt + water, acid + carbonate → salt + water + carbon dioxide, acid + metal → salt + hydrogen, or acid + alkali → salt + water (by titration). An <b>insoluble</b> salt is made by precipitation: two solutions are mixed and the salt forms as a solid.',
  apparatus: ['beaker, glass rod and spatula', 'Bunsen burner, tripod and gauze', 'filter funnel, filter paper and conical flask', 'evaporating basin', 'burette, pipette and indicator (titration method)', 'wash bottle of distilled water', 'balance'],
  method: [
    'Choose the salt to prepare. Use the solubility rules to choose the method, then the reagents.',
    'At each step choose what to do next. The bench shows what happens and the step is written in your lab record. If a step is marked as a mistake, read why.',
    'Soluble salt from an insoluble base, carbonate or metal: warm the acid, add the solid a little at a time until it is in excess, then filter off the excess.',
    'Soluble salt from an alkali: titrate with an indicator to find the volumes, then repeat with the same volumes and no indicator.',
    'For both: heat the solution to the crystallisation point, leave it to cool, filter off the crystals, wash them with a little cold distilled water and dry them between filter papers.',
    'Insoluble salt: mix the two solutions, filter, wash the residue with distilled water and dry it in a warm oven.',
    'Weigh the dry product. Compare its mass with the maximum possible mass and read the purity summary.'
  ],
  safety: [
    'Wear eye protection. Warm the acid gently: do not boil it.',
    'Never evaporate a salt solution to dryness: the hot solid spits out of the basin.',
    'A hot evaporating basin looks the same as a cold one. Leave it to cool or use tongs.',
    'Lead and barium compounds are toxic and silver nitrate stains the skin: wash your hands after the practical.',
    'Add a carbonate or a metal a little at a time, so that the mixture does not froth over.'
  ],
  setup: function (b) {
    var C = b.col, A = b.art, esc = window.EV.esc, BY = 344;
    var BTN = 'white-space:normal;text-align:left;justify-content:flex-start;min-height:38px;height:auto;padding:8px 14px;border-radius:12px;line-height:1.35;width:100%';
    var CLEAR = 'rgba(170,215,255,.34)', WHITE = '#e9eef4';
    var RSO4 = 'all sulfates are soluble except barium, calcium and lead(II) sulfate', RCL = 'all chlorides are soluble except silver and lead(II) chloride';

    var SALT = {
      cuso4: { name: 'copper(II) sulfate', f: 'CuSO₄', route: 'A', metal: 'copper', rule: RSO4,
        acid: 'dilute sulfuric acid', solid: 'copper(II) oxide', look: 'a black powder', solidCol: '#5a5a66', gas: '', coldOK: false,
        rgb: [60, 140, 255], colour: 'blue', crys: 'blue crystals', crysCol: '#3f8dff', hyd: 'CuSO₄·5H₂O', Mr: 250, Man: 160, mol: 0.025,
        reagents: [
          { k: 'ok', t: 'Copper(II) oxide and dilute sulfuric acid' },
          { k: 'metal', t: 'Copper and dilute sulfuric acid', why: 'Copper is below hydrogen in the reactivity series, so it does not react with dilute acids.' },
          { k: 'acid', t: 'Copper(II) oxide and dilute hydrochloric acid', why: 'Hydrochloric acid makes chlorides, so this gives copper(II) chloride. A sulfate needs sulfuric acid.' },
          { k: 'mixsol', t: 'Copper(II) nitrate solution and sodium sulfate solution', why: 'Both possible products are soluble, so nothing separates. The solution would hold all four ions and would not give pure copper(II) sulfate.' }],
        rOne: 'The black powder dissolved and the solution turned a deeper blue.', rEx: 'Black powder is left at the bottom, even after stirring.',
        addObs: 'The black powder dissolved to give a blue solution. After spatula N some black powder stayed at the bottom: the copper(II) oxide is in excess.',
        dryObs: 'The solution spat as the last of the water boiled away. A white powder was left, not blue crystals.',
        dryWhy: 'Hot solid spits out of the basin, any soluble impurities are left mixed with the salt, and the heat drives off the water of crystallisation: blue hydrated copper(II) sulfate turns into white anhydrous copper(II) sulfate.',
        heatObs: 'Steam came off and the blue crystals turned into a white powder.',
        heatWhy: 'Strong heating drives off the water of crystallisation. The product is now white anhydrous copper(II) sulfate, not the blue hydrated crystals. Dry crystals gently.',
        calc: 'Moles of H₂SO₄ = 1.0 × 25 ÷ 1000 = 0.025 mol. This gives 0.025 mol of CuSO₄·5H₂O (M<sub>r</sub> = 250), so the maximum mass = 0.025 × 250',
        word: 'copper(II) oxide + sulfuric acid → copper(II) sulfate + water', sym: 'CuO(s) + H₂SO₄(aq) → CuSO₄(aq) + H₂O(l)' },
      znso4: { name: 'zinc sulfate', f: 'ZnSO₄', route: 'A', metal: 'zinc', rule: RSO4,
        acid: 'dilute sulfuric acid', solid: 'zinc', look: 'a grey metal, used as small granules', solidCol: '#aab2bc', gas: 'hydrogen', coldOK: false,
        rgb: null, colour: 'colourless', crys: 'colourless crystals', crysCol: WHITE, hyd: 'ZnSO₄·7H₂O', Mr: 287, Man: 161, mol: 0.025,
        reagents: [
          { k: 'ok', t: 'Zinc and dilute sulfuric acid' },
          { k: 'acid', t: 'Zinc and dilute hydrochloric acid', why: 'Hydrochloric acid makes chlorides, so this gives zinc chloride. A sulfate needs sulfuric acid.' },
          { k: 'displace', t: 'Zinc and sodium sulfate solution', why: 'Zinc is less reactive than sodium, so it cannot displace sodium from sodium sulfate. There is no reaction.' }],
        rOne: 'Bubbles of gas formed on the zinc and the zinc dissolved.', rEx: 'The bubbling has stopped and some zinc is left at the bottom.',
        addObs: 'Bubbles of hydrogen were given off and the zinc dissolved. After spatula N the bubbling stopped and some zinc was left: the zinc is in excess.',
        dryObs: 'The solution spat as the last of the water boiled away. A white powder was left, not crystals.',
        dryWhy: 'Hot solid spits out of the basin, any soluble impurities are left mixed with the salt, and the heat drives off the water of crystallisation, so hydrated crystals do not form.',
        heatObs: 'Steam came off and the crystals crumbled to a white powder.',
        heatWhy: 'Strong heating drives off the water of crystallisation, so the hydrated crystals are destroyed. Dry crystals gently.',
        calc: 'Moles of H₂SO₄ = 1.0 × 25 ÷ 1000 = 0.025 mol. This gives 0.025 mol of ZnSO₄·7H₂O (M<sub>r</sub> = 287), so the maximum mass = 0.025 × 287',
        word: 'zinc + sulfuric acid → zinc sulfate + hydrogen', sym: 'Zn(s) + H₂SO₄(aq) → ZnSO₄(aq) + H₂(g)' },
      mgcl2: { name: 'magnesium chloride', f: 'MgCl₂', route: 'A', metal: 'magnesium', rule: RCL,
        acid: 'dilute hydrochloric acid', solid: 'magnesium carbonate', look: 'a white powder', solidCol: '#dfe3e8', gas: 'carbon dioxide', coldOK: true,
        rgb: null, colour: 'colourless', crys: 'colourless crystals', crysCol: WHITE, hyd: 'MgCl₂·6H₂O', Mr: 203, Man: 95, mol: 0.025,
        reagents: [
          { k: 'ok', t: 'Magnesium carbonate and dilute hydrochloric acid' },
          { k: 'acid', t: 'Magnesium carbonate and dilute sulfuric acid', why: 'Sulfuric acid makes sulfates, so this gives magnesium sulfate. A chloride needs hydrochloric acid.' },
          { k: 'mixsol', t: 'Magnesium sulfate solution and sodium chloride solution', why: 'Both possible products are soluble, so nothing separates. The solution would hold all four ions and would not give pure magnesium chloride.' }],
        rOne: 'The mixture fizzed and the white powder dissolved.', rEx: 'The fizzing has stopped and some white powder is left at the bottom.',
        addObs: 'The mixture fizzed as carbon dioxide was given off, and the powder dissolved. After spatula N the fizzing stopped and white powder was left: the magnesium carbonate is in excess.',
        dryObs: 'The solution spat as the last of the water boiled away. A white powder was left, not crystals.',
        dryWhy: 'Hot solid spits out of the basin, any soluble impurities are left mixed with the salt, and the heat drives off the water of crystallisation, so hydrated crystals do not form.',
        heatObs: 'Steam came off and the crystals crumbled to a white powder.',
        heatWhy: 'Strong heating drives off the water of crystallisation, so the hydrated crystals are destroyed. Dry crystals gently.',
        calc: 'Moles of HCl = 2.0 × 25 ÷ 1000 = 0.050 mol. Two moles of HCl give one mole of salt, so 0.025 mol of MgCl₂·6H₂O (M<sub>r</sub> = 203) can form. Maximum mass = 0.025 × 203',
        word: 'magnesium carbonate + hydrochloric acid → magnesium chloride + water + carbon dioxide', sym: 'MgCO₃(s) + 2HCl(aq) → MgCl₂(aq) + H₂O(l) + CO₂(g)' },
      nacl: { name: 'sodium chloride', f: 'NaCl', route: 'B', metal: 'sodium', rule: 'all sodium salts are soluble',
        rgb: null, colour: 'colourless', crys: 'white crystals', crysCol: WHITE, hyd: 'NaCl', Mr: 58.5, Man: 58.5, mol: 0.025,
        reagents: [
          { k: 'ok', t: 'Sodium hydroxide solution and dilute hydrochloric acid' },
          { k: 'metal', t: 'Sodium and dilute hydrochloric acid', why: 'Sodium reacts violently with acids. This is far too dangerous to do.' },
          { k: 'acid', t: 'Sodium hydroxide solution and dilute sulfuric acid', why: 'Sulfuric acid makes sulfates, so this gives sodium sulfate. A chloride needs hydrochloric acid.' }],
        dryObs: 'The solution spat as the last of the water boiled away. A white crust was left, not separate crystals.',
        dryWhy: 'Hot solid spits out of the basin and any soluble impurities are left mixed with the salt. Sodium chloride has no water of crystallisation, but most crystals do, and they lose it when heated to dryness.',
        calc: 'Moles of NaOH = 1.0 × 25.0 ÷ 1000 = 0.025 mol. This gives 0.025 mol of NaCl (M<sub>r</sub> = 58.5), so the maximum mass = 0.025 × 58.5',
        word: 'sodium hydroxide + hydrochloric acid → sodium chloride + water', sym: 'NaOH(aq) + HCl(aq) → NaCl(aq) + H₂O(l)' },
      pbi2: { name: 'lead(II) iodide', f: 'PbI₂', route: 'C', metal: 'lead', rule: 'most iodides are soluble, but silver iodide and lead(II) iodide are not',
        solA: 'lead(II) nitrate solution', solB: 'potassium iodide solution', other: 'potassium nitrate', ppt: 'yellow', pptCol: '#f2c61f', Mr: 461, mol: 0.005,
        reagents: [
          { k: 'ok', t: 'Lead(II) nitrate solution and potassium iodide solution' },
          { k: 'insol', t: 'Lead(II) sulfate and potassium iodide solution', why: 'Lead(II) sulfate is insoluble, so it cannot be made into a solution. Both reactants must be in solution so that their ions can meet.' },
          { k: 'noion', t: 'Lead(II) nitrate solution and potassium nitrate solution', why: 'Neither solution contains iodide ions, so no lead(II) iodide can form.' }],
        calc: 'Moles of Pb(NO₃)₂ = 0.20 × 25 ÷ 1000 = 0.0050 mol (the potassium iodide is in excess). This gives 0.0050 mol of PbI₂ (M<sub>r</sub> = 461), so the maximum mass = 0.0050 × 461',
        word: 'lead(II) nitrate + potassium iodide → lead(II) iodide + potassium nitrate', sym: 'Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s) + 2KNO₃(aq)', ionic: 'Pb²⁺(aq) + 2I⁻(aq) → PbI₂(s)' },
      baso4: { name: 'barium sulfate', f: 'BaSO₄', route: 'C', metal: 'barium', rule: RSO4,
        solA: 'barium chloride solution', solB: 'sodium sulfate solution', other: 'sodium chloride', ppt: 'white', pptCol: WHITE, Mr: 233, mol: 0.0125,
        reagents: [
          { k: 'ok', t: 'Barium chloride solution and sodium sulfate solution' },
          { k: 'coat', t: 'Solid barium carbonate and dilute sulfuric acid', why: 'Insoluble barium sulfate forms a coating on the barium carbonate and stops the reaction. The product would also be mixed with unreacted solid.' },
          { k: 'noion', t: 'Barium chloride solution and sodium chloride solution', why: 'Neither solution contains sulfate ions, so no barium sulfate can form.' }],
        calc: 'Moles of BaCl₂ = 0.50 × 25 ÷ 1000 = 0.0125 mol (the sodium sulfate is in excess). This gives 0.0125 mol of BaSO₄ (M<sub>r</sub> = 233), so the maximum mass = 0.0125 × 233',
        word: 'barium chloride + sodium sulfate → barium sulfate + sodium chloride', sym: 'BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2NaCl(aq)', ionic: 'Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)' },
      agcl: { name: 'silver chloride', f: 'AgCl', route: 'C', metal: 'silver', rule: RCL,
        solA: 'silver nitrate solution', solB: 'sodium chloride solution', other: 'sodium nitrate', ppt: 'white', pptCol: WHITE, Mr: 143.5, mol: 0.0025,
        reagents: [
          { k: 'ok', t: 'Silver nitrate solution and sodium chloride solution' },
          { k: 'metal', t: 'Silver and dilute hydrochloric acid', why: 'Silver is below hydrogen in the reactivity series, so it does not react with dilute acids.' },
          { k: 'noion', t: 'Silver nitrate solution and sodium nitrate solution', why: 'Neither solution contains chloride ions, so no silver chloride can form.' }],
        calc: 'Moles of AgNO₃ = 0.10 × 25 ÷ 1000 = 0.0025 mol (the sodium chloride is in excess). This gives 0.0025 mol of AgCl (M<sub>r</sub> = 143.5), so the maximum mass = 0.0025 × 143.5',
        word: 'silver nitrate + sodium chloride → silver chloride + sodium nitrate', sym: 'AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)', ionic: 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)' }
    };
    var RNAME = { A: 'acid + excess insoluble solid', B: 'titration', C: 'precipitation' };
    var ORDER = {
      A: ['route', 'reag', 'warm', 'add', 'filt', 'evap', 'cool', 'coll', 'wash', 'dry', 'weigh'],
      B: ['route', 'reag', 'pip', 'titr', 'rep', 'evap', 'cool', 'coll', 'wash', 'dry', 'weigh'],
      C: ['route', 'reag', 'mix', 'pfilt', 'pwash', 'pdry', 'weigh']
    };
    var FLAG = {
      unfiltered: 'The excess solid was not filtered off, so it is mixed with the crystals.',
      indic: 'The solution still contained the indicator, so the crystals are stained with it.',
      nowash: 'The product was not washed, so it carries soluble impurities from the solution it formed in.',
      tap: 'It was washed with tap water, which leaves dissolved salts on the solid.',
      anhyd: 'Strong heating drove off the water of crystallisation, so the product is an anhydrous powder, not hydrated crystals.',
      wet: 'The product was weighed while damp, so it is not dry and the mass includes water.'
    };
    var S = null, busy = false, snap = '', shown = [];
    function r2(x) { return Math.round(x * 100 + 1e-6) / 100; }
    function cap(x) { return x.charAt(0).toUpperCase() + x.slice(1); }
    function cur() { return SALT[S.salt]; }
    function stageId() { return S.routeOK ? ORDER[cur().route][S.i] : 'route'; }
    function liq(s, a) { return s.rgb ? 'rgba(' + s.rgb.join(',') + ',' + a + ')' : CLEAR; }
    function solution(s) { return (s.rgb ? s.colour + ' ' : '') + s.name + ' solution'; }

    /* ---------- the steps: what the student can choose, and what each choice does ---------- */
    function whyNot(s, r) {
      if (r === 'C') return cap(s.name) + ' is soluble (' + s.rule + '), so no precipitate would form. Precipitation only makes insoluble salts.';
      if (s.route === 'A') return 'Titration needs two solutions: an acid and an alkali. The oxide, hydroxide and carbonate of ' + s.metal + ' are all insoluble in water, so there is no alkali to titrate. It is simpler to add an insoluble solid in excess and filter off what is left.';
      if (s.route === 'B') return 'All sodium compounds are soluble, so an excess of sodium hydroxide or sodium carbonate would dissolve and could not be filtered off. It would stay in the solution and make the salt impure. Sodium metal is far too reactive to add to an acid.';
      if (r === 'A') return cap(s.name) + ' is insoluble (' + s.rule + '). It would form as a solid mixed with the excess solid, and filtering cannot separate two insoluble solids. It can also coat the solid and stop the reaction.';
      return cap(s.name) + ' is insoluble (' + s.rule + '), so it cannot be crystallised from a solution. An insoluble salt is made by precipitation.';
    }
    function dryOpt(s, text) { return { k: 'dry', kind: 'undo', t: text, scene: 'evap', fx: 'dry', ms: 2200, did: 'Heated the basin until no liquid was left', obs: s.dryObs, why: '<b>Evaporating to dryness is a mistake.</b> ' + s.dryWhy }; }
    var STG = {
      route: { title: 'Choose the method', ask: function (s) { return 'You need a pure, dry sample of ' + s.name + ', ' + s.f + '. Use the solubility rules to decide: is this salt soluble? Then choose the method.'; },
        opts: function (s) {
          var why = s.route === 'A' ? cap(s.name) + ' is soluble (' + s.rule + '). ' + cap(s.solid) + ' does not dissolve in water, so the excess can be filtered off.'
            : s.route === 'B' ? 'Sodium chloride is soluble, and so is sodium hydroxide. With two colourless solutions you cannot see when to stop, so the exact volumes are found by titration.'
            : cap(s.name) + ' is insoluble (' + s.rule + '), so it forms as a precipitate when two suitable solutions are mixed.';
          return [['A', 'Add an excess of an insoluble base, carbonate or metal to dilute acid, then filter and crystallise'], ['B', 'Titrate an alkali with an acid using an indicator, then crystallise'], ['C', 'Mix two solutions to form a precipitate, then filter, wash and dry']].map(function (o) {
            return o[0] === s.route ? { k: o[0], kind: 'ok', t: o[1], did: 'Chose ' + RNAME[o[0]] + ' to make ' + s.name, obs: why, note: '<b>Correct.</b> ' + why, set: function () { S.routeOK = true; cSalt.disable(true); } }
              : { k: o[0], kind: 'no', t: o[1], why: whyNot(s, o[0]) };
          });
        } },
      reag: { title: 'Choose the reagents', ask: function (s) { return 'Which reagents make ' + s.name + ' by ' + (s.route === 'A' ? 'this method' : RNAME[s.route]) + '?'; },
        opts: function (s) {
          return s.reagents.map(function (o) {
            if (o.k !== 'ok') return { k: o.k, kind: 'no', t: o.t, why: o.why };
            var obs = s.route === 'A' ? cap(s.solid) + ' is ' + s.look + '. The acid is a colourless solution.' : s.route === 'B' ? 'Both solutions are colourless.' : 'Both solutions are colourless.';
            return { k: 'ok', kind: 'ok', t: o.t, did: 'Collected ' + o.t.charAt(0).toLowerCase() + o.t.slice(1), obs: obs, scene: s.route === 'A' ? 'warm' : s.route === 'B' ? 'titr' : 'mix', ms: 300,
              note: s.route === 'A' ? 'You have 25 cm³ of ' + s.acid + ' in a beaker and a supply of ' + s.solid + '.' : s.route === 'B' ? 'The burette is filled with dilute hydrochloric acid. The sodium hydroxide solution is 1.0 mol/dm³.' : 'You have 25 cm³ of each solution.' };
          });
        } },
      warm: { title: 'Get the acid ready', ask: function (s) { return 'You have 25 cm³ of ' + s.acid + ' in a beaker on a tripod and gauze. What do you do first?'; },
        opts: function (s) {
          return [
            { k: 'ok', kind: 'ok', t: 'Warm the acid gently, then turn the Bunsen burner off', scene: 'warm', fx: 'heat', ms: 1800, did: 'Warmed 25 cm³ of ' + s.acid + ' gently in a beaker', obs: 'The acid is warm, about 50 °C. It is not boiling.', note: 'The acid is warm. Warm acid reacts faster, so the solid dissolves more quickly.' },
            s.coldOK ? { k: 'cold', kind: 'ok', t: 'Use the acid cold', scene: 'warm', ms: 300, did: 'Left the ' + s.acid + ' at room temperature', obs: 'The acid is at about 20 °C.', gold: true, note: 'That is acceptable here: a carbonate reacts quickly even with cold acid. With an insoluble oxide or a metal you would warm the acid to speed the reaction up.' }
              : { k: 'cold', kind: 'hint', t: 'Use the acid cold', why: 'This would work, but slowly: ' + s.solid + ' reacts slowly with cold dilute acid. Warm the acid to speed the reaction up.' },
            { k: 'boil', kind: 'no', t: 'Boil the acid hard and keep it boiling while the solid is added', why: 'Boiling acid spits and gives off a spray of acid, and the water boils away. Gentle warming is enough.' }
          ];
        } },
      add: { title: 'Add the solid', ask: function (s) { return 'Add the ' + s.solid + ' one spatula at a time and stir. Watch the beaker and decide when to stop.'; },
        custom: function (s) { return act('spat', 'Add one spatula of ' + s.solid + ' and stir', true) + act('stop', 'Stop adding and go on to the next step'); } },
      filt: { title: 'Remove the excess solid', ask: function (s) { return 'The beaker holds ' + solution(s) + ' and the excess ' + s.solid + '. What do you do next?'; },
        opts: function (s) {
          return [
            { k: 'ok', kind: 'ok', t: 'Filter the mixture and keep the filtrate', scene: 'filt', ms: 2000, did: 'Filtered the mixture and kept the filtrate', obs: 'Residue: the excess ' + s.solid + ', left in the filter paper. Filtrate: clear ' + solution(s) + '.', note: 'The insoluble excess stays in the filter paper as the <b>residue</b>. The salt solution passes through as the <b>filtrate</b>.' },
            { k: 'nofilter', kind: 'carry', flag: 'unfiltered', t: 'Pour the whole mixture into an evaporating basin and start heating', scene: 'evap', fx: 'pour', ms: 1200, did: 'Did not filter. Poured the whole mixture into the evaporating basin', obs: 'The excess ' + s.solid + ' is still in the solution.', why: '<b>You forgot to filter off the excess.</b> The unreacted ' + s.solid + ' is still in the basin, so it will end up mixed with your crystals. Carry on and see the effect on the product.' },
            { k: 'keepres', kind: 'undo', t: 'Filter the mixture, keep the residue and pour the filtrate away', scene: 'filt', fx: 'away', ms: 2400, did: 'Filtered, kept the residue and poured the filtrate away', obs: 'Only the excess ' + s.solid + ' is left. The salt solution has gone down the sink.', why: '<b>The salt was in the filtrate.</b> The residue is only the unreacted ' + s.solid + '. A soluble salt stays dissolved and passes through the filter paper.' }
          ];
        } },
      pip: { title: 'Measure out the alkali', ask: function () { return 'The burette holds dilute hydrochloric acid. How do you set up the conical flask?'; },
        opts: function () {
          return [
            { k: 'ok', kind: 'ok', t: 'Pipette 25.0 cm³ of sodium hydroxide solution into the flask and add a few drops of methyl orange', scene: 'titr', ms: 900, set: function () { S.fl = 1; S.ind = true; }, did: 'Pipetted 25.0 cm³ of sodium hydroxide solution into a conical flask and added methyl orange', obs: 'The solution in the flask is yellow.', note: 'Methyl orange is yellow in alkali and red in acid. At the end-point it is orange.' },
            { k: 'beaker', kind: 'no', t: 'Pour about 25 cm³ of sodium hydroxide solution from a beaker and add methyl orange', why: 'You will repeat the experiment with exactly the same volumes, so the volume of alkali must be accurate. Use a pipette.' },
            { k: 'noind', kind: 'no', t: 'Pipette 25.0 cm³ of sodium hydroxide solution into the flask and add no indicator', why: 'The acid, the alkali and the salt solution are all colourless. Without an indicator you cannot see when the alkali has just been neutralised.' }
          ];
        } },
      titr: { title: 'Find the volume of acid', ask: function () { return 'Run acid into the flask, swirling, until the indicator just changes from yellow to orange. Add the acid drop by drop near the end-point, then record the volume.'; },
        custom: function () { return '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">' + act('t5', 'Add 5 cm³') + act('t1', 'Add 1 cm³') + act('td', 'Add 0.1 cm³') + '</div>' + act('trec', 'Record this volume as the end-point', true); } },
      rep: { title: 'Make the pure salt solution', ask: function () { return 'You now know that 25.0 cm³ of the alkali needs ' + S.vol.toFixed(1) + ' cm³ of the acid. The solution in the flask contains the indicator. What do you do next?'; },
        opts: function () {
          var v = S.vol.toFixed(1);
          return [
            { k: 'ok', kind: 'ok', t: 'Repeat with 25.0 cm³ of fresh alkali and exactly ' + v + ' cm³ of acid, but with no indicator', scene: 'titr', fx: 'rep', ms: 2000, set: function () { S.ind = false; S.v0 = 0; S.v = S.vol; }, did: 'Repeated with 25.0 cm³ of alkali and ' + v + ' cm³ of acid, without the indicator', obs: 'A colourless, neutral solution of sodium chloride with no indicator in it.', note: 'The volumes are the same as before, so the solution is neutral, and it contains only sodium chloride and water.' },
            { k: 'indic', kind: 'carry', flag: 'indic', t: 'Pour the orange solution from this titration into an evaporating basin and crystallise it', scene: 'evap', fx: 'pour', ms: 1200, did: 'Used the solution from the first titration, with the indicator still in it', obs: 'The solution in the basin is orange.', why: '<b>The indicator is an impurity.</b> It will stain the crystals. You should repeat the titration with the same volumes and no indicator. Carry on and see the effect on the product.' },
            { k: 'guess', kind: 'no', t: 'Repeat with no indicator, adding acid until the solution looks neutral', why: 'A neutral solution looks exactly the same as an acidic or an alkaline one. Use the volume you found in the first titration.' }
          ];
        } },
      evap: { title: 'Evaporate some of the water', ask: function (s) { return 'The ' + solution(s) + ' is in an evaporating basin on a tripod and gauze. How far do you heat it?'; },
        opts: function (s) {
          return [
            { k: 'ok', kind: 'ok', t: 'Heat until crystals form on a cold glass rod dipped into the solution, then stop heating', scene: 'evap', ms: 2600, did: 'Heated the solution in an evaporating basin to the crystallisation point', obs: 'About two thirds of the water boiled away. A drop of the solution on a cold glass rod formed crystals.', note: 'This is the <b>crystallisation point</b>: the hot solution is saturated. Crystals on the cold glass rod show that crystals will form when the whole solution cools.' },
            dryOpt(s, 'Heat until all the water has gone and a dry solid is left'),
            { k: 'ice', kind: 'undo', t: 'Do not heat it: stand the basin in iced water straight away', scene: 'evap', fx: 'ice', ms: 1500, did: 'Cooled the dilute solution in iced water without heating it first', obs: 'No crystals formed.', why: '<b>The solution is too dilute.</b> It is not saturated, so the salt stays dissolved even when it is cold. Some of the water must be evaporated first.' }
          ];
        } },
      cool: { title: 'Crystallise', ask: function () { return 'The hot solution in the basin is saturated. What do you do now?'; },
        opts: function (s) {
          return [
            { k: 'ok', kind: 'ok', t: 'Leave the basin to cool slowly', scene: 'cool', ms: 2600, did: 'Left the hot saturated solution to cool slowly', obs: cap(s.crys) + ' grew as the solution cooled.', note: 'The salt is less soluble in cold water than in hot water, so it comes out of the solution as crystals. Slow cooling gives large crystals.' },
            { k: 'quick', kind: 'ok', flag: 'small', gold: true, t: 'Cool the basin quickly in iced water', scene: 'cool', fx: 'ice', ms: 1800, did: 'Cooled the hot saturated solution quickly in iced water', obs: 'Many small ' + s.crys.replace(' crystals', '') + ' crystals formed quickly.', note: 'Crystals formed, so this is acceptable. Fast cooling gives many small crystals. Slow cooling gives larger, better-shaped crystals.' },
            dryOpt(s, 'Put the basin back on the flame and heat until it is dry')
          ];
        } },
      coll: { title: 'Collect the crystals', ask: function () { return 'The basin holds crystals and some leftover solution. How do you collect the crystals?'; },
        opts: function (s) {
          return [
            { k: 'ok', kind: 'ok', t: 'Filter: the crystals stay in the filter paper', scene: 'coll', ms: 1800, did: 'Filtered off the crystals', obs: 'Residue: ' + s.crys + '. Filtrate: a little leftover solution.', note: 'This time the product is the residue. The leftover solution, which holds the soluble impurities, passes through.' },
            { k: 'dry', kind: 'undo', t: 'Heat the basin to boil off the leftover solution', scene: 'evap', fx: 'dry', ms: 2200, did: 'Heated the basin until no liquid was left', obs: s.dryObs, why: '<b>This is evaporating to dryness.</b> The impurities dissolved in the leftover solution are now on the crystals. ' + s.dryWhy },
            { k: 'redis', kind: 'undo', t: 'Add 50 cm³ of distilled water to the basin and stir', scene: 'cool', fx: 'redis', ms: 1800, did: 'Added 50 cm³ of distilled water to the basin and stirred', obs: 'The crystals dissolved again.', why: '<b>The salt is soluble.</b> A large volume of water dissolves the crystals, so you are back to a dilute solution.' }
          ];
        } },
      wash: { title: 'Wash the crystals', ask: function () { return 'The crystals in the filter paper are wet with the leftover solution. What do you do?'; },
        opts: function (s) {
          return [
            { k: 'ok', kind: 'ok', t: 'Rinse them with a little cold distilled water', scene: 'wash', ms: 1700, did: 'Rinsed the crystals with a little cold distilled water', obs: 'The leftover solution was washed off. Hardly any of the crystals dissolved.', note: 'A little cold water removes the leftover solution and its impurities. The salt is less soluble in cold water, so very little of the product is lost.' },
            { k: 'hot', kind: 'carry', flag: 'hotwash', t: 'Wash them with plenty of warm water', scene: 'wash', fx: 'hot', ms: 2200, set: function () { S.crysN = 4; }, did: 'Washed the crystals with a lot of warm water', obs: 'Many of the crystals dissolved and ran through the filter paper.', why: '<b>Too much water, and too warm.</b> ' + cap(s.name) + ' is soluble, so a lot of the product dissolved and was lost. Use only a little cold distilled water. Carry on and see the effect on the yield.' },
            { k: 'none', kind: 'carry', flag: 'nowash', t: 'Do not wash them: go straight on to drying', scene: 'wash', fx: 'none', ms: 500, did: 'Did not wash the crystals', obs: 'The crystals are still coated with the leftover solution.', why: '<b>The crystals were not washed.</b> The leftover solution contains the soluble impurities. When it dries on the crystals, they are left on the product. Carry on and see the effect on the purity.' }
          ];
        } },
      dry: { title: 'Dry the crystals', ask: function () { return 'The crystals are still damp. How do you dry them?'; },
        opts: function (s) {
          return [
            { k: 'ok', kind: 'ok', t: 'Press them gently between filter papers, then leave them in a warm place', scene: 'dry', ms: 1800, did: 'Dried the crystals between filter papers and left them in a warm place', obs: 'Dry ' + s.crys + '.', note: 'Filter paper soaks up the water without heating the crystals, so they keep their water of crystallisation.' },
            s.Mr === s.Man ? { k: 'heat', kind: 'hint', t: 'Heat them strongly in a basin over a roaring Bunsen flame', why: 'Sodium chloride crystals contain no water of crystallisation, so they would survive. Most crystals do contain it and are spoiled by strong heating, so make gentle drying your habit: use filter papers or a warm oven.' }
              : { k: 'heat', kind: 'carry', flag: 'anhyd', t: 'Heat them strongly in a basin over a roaring Bunsen flame', scene: 'dry', fx: 'heat', ms: 2400, did: 'Heated the crystals strongly in a basin', obs: s.heatObs, why: '<b>The crystals have been spoiled.</b> ' + s.heatWhy },
            { k: 'wet', kind: 'carry', flag: 'wet', t: 'Weigh them straight away, while they are still damp', scene: 'dry', fx: 'wet', ms: 500, did: 'Did not dry the crystals', obs: 'The crystals are still damp.', why: '<b>The product is not dry.</b> Water on the crystals adds to the mass, so the yield will look too high.' }
          ];
        } },
      mix: { title: 'Make the precipitate', ask: function (s) { return 'You have 25 cm³ of ' + s.solA + ' and 25 cm³ of ' + s.solB + '. How do you make the ' + s.name + '?'; },
        opts: function (s) {
          return [
            { k: 'ok', kind: 'ok', t: 'Pour one solution into the other in a beaker and stir', scene: 'mix', fx: 'go', ms: 2200, set: function () { S.mixed = true; }, did: 'Mixed the two solutions in a beaker and stirred', obs: 'A ' + s.ppt + ' precipitate of ' + s.name + ' formed at once.', note: 'The ions from the two solutions meet and the insoluble salt forms at once as a ' + s.ppt + ' precipitate. The other product, ' + s.other + ', stays in solution.' },
            { k: 'solids', kind: 'no', t: 'Mix the two salts as dry powders', why: 'In a solid the ions cannot move, so they do not meet and react. Both reactants must be in solution.' },
            { k: 'titrate', kind: 'no', t: 'Titrate one solution against the other, using an indicator', why: 'There is no acid or alkali here, so an indicator shows nothing. Simply mix the solutions: the precipitate forms at once.' }
          ];
        } },
      pfilt: { title: 'Separate the precipitate', ask: function (s) { return 'The beaker holds the ' + s.ppt + ' precipitate in a solution of ' + s.other + '. What do you do next?'; },
        opts: function (s) {
          return [
            { k: 'ok', kind: 'ok', t: 'Filter the mixture: the precipitate is the residue', scene: 'filt', ms: 2000, did: 'Filtered the mixture and kept the residue', obs: 'Residue: ' + s.ppt + ' ' + s.name + '. Filtrate: colourless ' + s.other + ' solution.', note: 'The insoluble salt stays in the filter paper as the residue. The soluble ' + s.other + ' passes through in the filtrate.' },
            { k: 'keepfil', kind: 'no', t: 'Filter the mixture, keep the filtrate and throw the residue away', why: 'The salt you want is the insoluble precipitate, which stays in the filter paper as the residue. The filtrate is only a solution of ' + s.other + '.' },
            { k: 'dry', kind: 'undo', t: 'Heat the whole mixture in an evaporating basin until it is dry', scene: 'evap', fx: 'dry', ms: 2200, did: 'Evaporated the whole mixture to dryness', obs: 'A dry mixture of two solids was left in the basin.', why: '<b>The product is now a mixture.</b> The other product, ' + s.other + ', is soluble. When the water boils away it is left mixed with the ' + s.name + '.' }
          ];
        } },
      pwash: { title: 'Wash the precipitate', ask: function (s) { return 'The residue in the filter paper is wet with ' + s.other + ' solution. What do you do?'; },
        opts: function (s) {
          return [
            { k: 'ok', kind: 'ok', t: 'Pour distilled water over the residue in the funnel, two or three times', scene: 'wash', ms: 1800, did: 'Washed the residue in the funnel with distilled water', obs: 'The ' + s.other + ' solution was washed through the filter paper. The residue did not dissolve.', note: cap(s.name) + ' is insoluble, so washing does not dissolve it. The water carries the soluble ' + s.other + ' through the paper.' },
            { k: 'none', kind: 'carry', flag: 'nowash', t: 'Do not wash it: go straight on to drying', scene: 'wash', fx: 'none', ms: 500, did: 'Did not wash the residue', obs: 'The residue is still wet with ' + s.other + ' solution.', why: '<b>The residue was not washed.</b> When it dries, the ' + s.other + ' is left on the ' + s.name + ' as an impurity. Carry on and see the effect on the purity.' },
            { k: 'tap', kind: 'carry', flag: 'tap', t: 'Wash it with tap water', scene: 'wash', fx: 'tap', ms: 1800, did: 'Washed the residue with tap water', obs: 'The ' + s.other + ' solution was washed through, but the residue is now wet with tap water.', why: '<b>Use distilled water.</b> Tap water contains dissolved salts, and they are left on the solid when it dries.' }
          ];
        } },
      pdry: { title: 'Dry the salt', ask: function () { return 'The washed residue is wet. How do you dry it?'; },
        opts: function (s) {
          return [
            { k: 'ok', kind: 'ok', t: 'Leave the filter paper and residue in a warm oven', scene: 'dry', fx: 'oven', ms: 1800, did: 'Dried the residue on its filter paper in a warm oven', obs: 'A dry ' + s.ppt + ' powder.', note: 'Only water has to be removed, so gentle warming is enough.' },
            { k: 'heat', kind: 'hint', t: 'Heat it strongly in a crucible over a roaring Bunsen flame', why: 'Only water has to be removed, so strong heating is not needed, and some salts decompose when they are heated strongly. A warm oven is enough.' },
            { k: 'wet', kind: 'carry', flag: 'wet', t: 'Weigh it straight away, while it is still damp', scene: 'dry', fx: 'wet', ms: 500, did: 'Did not dry the residue', obs: 'The solid is still damp.', why: '<b>The product is not dry.</b> Water on the solid adds to the mass, so the yield will look too high.' }
          ];
        } },
      weigh: { title: 'Weigh the product', ask: function () { return 'Put the product on a watch glass on the balance.'; }, custom: function () { return act('weigh', 'Weigh the product', true); } }
    };

    /* ---------- controls, panels and the lab record ---------- */
    var cSalt = b.control({ id: 'salt', label: 'Salt to prepare', type: 'select', value: 'cuso4', options: Object.keys(SALT).map(function (k) { return [k, cap(SALT[k].name) + ', ' + SALT[k].f]; }), onChange: function () { fresh(); b.note(''); } });
    b.action('Start a new preparation', function () { fresh(); b.note(''); }, { id: 'new' });
    var P = b.panel('Your next step', 'left');
    var R = b.panel('Solubility rules', 'right');
    R.innerHTML = '<ul style="margin:0;padding-left:18px;display:grid;gap:4px;font-size:.86rem">' +
      '<li>All <b>sodium</b>, <b>potassium</b> and <b>ammonium</b> salts are soluble.</li><li>All <b>nitrates</b> are soluble.</li>' +
      '<li><b>Chlorides</b> are soluble, except silver chloride and lead(II) chloride. Iodides follow the same pattern.</li>' +
      '<li><b>Sulfates</b> are soluble, except barium, calcium and lead(II) sulfate.</li>' +
      '<li><b>Carbonates</b> are insoluble, except sodium, potassium and ammonium carbonate.</li>' +
      '<li><b>Hydroxides</b> and <b>oxides</b> of most metals are insoluble. Sodium and potassium hydroxide are soluble (they are alkalis).</li></ul>' +
      '<p class="small muted" style="margin:0">Soluble salt and an insoluble base, carbonate or metal: add the solid in excess. Soluble salt and a soluble base (an alkali): titration. Insoluble salt: precipitation.</p>';
    b.table({ title: 'Lab record', columns: [
      { id: 'step', head: 'Step', text: true }, { id: 'did', head: 'What you did', text: true }, { id: 'obs', head: 'Observation', text: true }
    ], empty: 'Nothing recorded yet. Choose the salt, then choose the method. Each step you carry out is written here.' });

    function act(id, label, gold) { return '<button type="button" class="btn sm' + (gold ? ' gold' : '') + '" style="' + BTN + '" id="lb-' + id + '" data-act="' + id + '">' + esc(label) + '</button>'; }
    function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
    function head() {
      var st = STG[stageId()], total = S.routeOK ? ORDER[cur().route].length : 0;
      return '<div class="small muted">Step ' + (S.i + 1) + (total ? ' of ' + total : '') + '</div><div style="font-weight:700">' + esc(st.title) + '</div>';
    }
    function render() {
      var st = STG[stageId()], s = cur(), h = head() + '<p style="margin:0;font-size:.88rem">' + esc(st.ask(s)) + '</p>';
      if (st.custom) h += st.custom(s);
      else { shown = shuffle(st.opts(s)); h += shown.map(function (o, i) { return '<button type="button" class="btn sm" style="' + BTN + '" data-opt="' + i + '" data-k="' + o.k + '">' + esc(o.t) + '</button>'; }).join(''); }
      P.innerHTML = h;
    }
    function lock(on) { Array.prototype.forEach.call(P.querySelectorAll('button'), function (x) { if (on) { x.dataset.was = x.disabled ? '1' : ''; x.disabled = true; } else x.disabled = x.dataset.was === '1'; }); }
    function log(mark, o, extra) { var st = STG[stageId()], row = { step: (mark ? '✗ ' : '') + (S.i + 1) + '. ' + st.title + (mark ? ' (mistake)' : ''), did: o.did, obs: o.obs, prep: S.prep }; if (extra) for (var k in extra) row[k] = extra[k]; b.record(row); var sc = R.parentNode.parentNode.querySelector('.lbScroll'); if (sc) sc.scrollTop = sc.scrollHeight; }
    function play(o, done) {
      if (o.scene) { S.scene = o.scene; S.fx = o.fx || ''; }
      S.k = 0; busy = true; lock(true);
      b.tween(o.ms || 1500, function (k) { S.k = k; }, function () { busy = false; S.k = 1; done(); b.redraw(); });
    }
    function next() { S.i++; render(); }
    function tried(bt, cls) { bt.disabled = true; bt.style.opacity = '.55'; bt.style.textDecoration = cls === 'bad' ? 'line-through' : 'none'; }
    function choose(o, bt) {
      if (o.kind === 'hint') { b.note(o.why, 'gold'); tried(bt); return; }
      if (o.kind === 'no') { S.mist++; b.note('<b>Not this one.</b> ' + o.why, 'bad'); tried(bt, 'bad'); return; }
      if (o.kind === 'undo') {
        S.mist++; snap = JSON.stringify(S); log(true, o);
        play(o, function () { b.note(o.why, 'bad'); P.innerHTML = head() + '<p style="margin:0;font-size:.88rem">That step has spoiled this batch. Read the explanation under the bench, then put it right.</p>' + act('undo', 'Clear up and do this step again', true); });
        return;
      }
      if (o.kind === 'carry') { S.mist++; S.flags[o.flag] = 1; if (o.set) o.set(); log(true, o); play(o, function () { b.note(o.why, 'bad'); next(); }); return; }
      if (o.flag) S.flags[o.flag] = 1;
      if (o.set) o.set();
      log(false, o); play(o, function () { b.note(o.note || o.obs, o.gold ? 'gold' : 'ok'); next(); });
    }
    function colourAt(v) { return v < S.E - 0.05 ? 'yellow' : v <= S.E + 0.25 ? 'orange' : 'red'; }
    function addAcid(dv) {
      if (S.v + dv > 50) { b.note('The burette is nearly empty. Record the volume or start the titration again.', 'gold'); return; }
      S.v0 = S.v; S.v = Math.round((S.v + dv) * 10) / 10;
      play({ ms: dv > 1 ? 800 : 350 }, function () {
        var c = colourAt(S.v);
        b.note('Burette reading: ' + S.v.toFixed(1) + ' cm³. The solution in the flask is ' + c + '.' + (c === 'yellow' && S.v > S.E - 1.2 ? ' An orange colour appears where the acid lands, then goes when you swirl: you are close to the end-point.' : ''), c === 'red' ? 'bad' : c === 'orange' ? 'ok' : '');
        lock(false);
      });
    }
    function action(id) {
      var s = cur();
      if (id === 'undo') { S = JSON.parse(snap); b.note('The spoiled batch has been cleared away and you have a fresh one at the same point. Choose again.'); render(); return; }
      if (id === 'spat') {
        S.spat++; S.rf0 = S.rf; S.rf = Math.min(1, S.spat / S.need); S.scene = 'add';
        play({ ms: 1300 }, function () {
          var over = S.spat - S.need;
          if (over <= 0) b.note('Spatula ' + S.spat + ': ' + s.rOne + ' No solid is left.');
          else if (over < 2.5) b.note('Spatula ' + S.spat + ': ' + s.rEx, 'ok');
          else b.note('The ' + s.solid + ' is already in excess. Adding more only wastes it.', 'gold');
          lock(false);
        });
        return;
      }
      if (id === 'stop') {
        if (!S.spat) { b.note('You have not added any ' + s.solid + ' yet.', 'gold'); return; }
        if (S.spat <= S.need) { S.mist++; b.note('<b>Too soon.</b> All of the ' + s.solid + ' you added has reacted, so there may still be acid left. Acid left in the solution would make the crystals impure. Keep adding until some solid stays at the bottom' + (s.gas ? ' and the bubbling stops' : '') + '.', 'bad'); return; }
        var o = { did: 'Added ' + S.spat + ' spatulas of ' + s.solid + ', one at a time, stirring', obs: s.addObs.replace('N', Math.floor(S.need) + 1) };
        log(false, o); b.note('<b>Correct.</b> Solid is left over' + (s.gas ? ' and no more gas is given off' : '') + ', so all the acid has reacted. The ' + s.solid + ' is in excess.', 'ok'); next(); return;
      }
      if (id === 't5') return addAcid(5);
      if (id === 't1') return addAcid(1);
      if (id === 'td') return addAcid(0.1);
      if (id === 'trec') {
        var c = colourAt(S.v);
        if (c === 'yellow') { b.note('The indicator is still yellow, so there is still alkali in the flask. Keep adding acid.', 'gold'); return; }
        if (c === 'red') { S.mist++; S.v = 0; S.v0 = 0; b.note('<b>You overshot the end-point.</b> The indicator is red, so too much acid was added and the volume is not the true end-point. The flask has been rinsed and refilled with 25.0 cm³ of alkali and indicator, and the burette refilled. Add the acid drop by drop near the end-point.', 'bad'); return; }
        S.vol = S.v;
        log(false, { did: 'Added dilute hydrochloric acid from the burette, swirling, until the indicator just changed colour', obs: 'The indicator changed from yellow to orange after ' + S.v.toFixed(1) + ' cm³ of acid.' });
        b.note('<b>End-point: ' + S.v.toFixed(1) + ' cm³.</b> The alkali has just been neutralised.', 'ok'); next(); return;
      }
      if (id === 'weigh') {
        var theo = r2(s.mol * s.Mr), f = S.flags, m = theo * (s.route === 'C' ? b.rand(0.9, 0.97) : b.rand(0.64, 0.78));
        if (f.hotwash) m *= 0.5;
        if (f.nowash) m *= 1.04;
        if (f.unfiltered) m += Math.max(0.15, (S.spat - S.need) * 0.5);
        if (f.anhyd) m *= s.Man / s.Mr;
        if (f.wet) m *= s.route === 'C' ? 1.25 : 1.45;
        S.mass = Math.round(m * 100) / 100; S.done = true; S.scene = 'weigh'; S.fx = '';
        var look = f.anhyd ? 'white powder' : s.route === 'C' ? s.ppt + ' powder' : s.crys;
        log(false, { did: 'Weighed the product on a watch glass', obs: S.mass.toFixed(2) + ' g of ' + (f.wet ? 'damp ' : '') + look + '.' }, { res: 1, salt: S.salt, mass: S.mass, flags: Object.keys(f).join(','), mist: S.mist });
        play({ ms: 1200 }, function () {
          b.note('Mass of product = <b>' + S.mass.toFixed(2) + ' g</b>. The yield, the purity summary and the equations are under your lab record.', 'ok');
          P.innerHTML = '<div style="font-weight:700">Preparation finished</div><p style="margin:0;font-size:.88rem">Read the summary under the lab record. Then prepare another salt: try one that needs a different method.</p>' + act('again', 'Prepare another salt', true);
        });
      }
      if (id === 'again') { fresh(); b.note('Choose the salt to prepare.'); }
    }
    P.addEventListener('click', function (e) {
      var x = e.target.closest('button'); if (!x || x.disabled || busy) return;
      if (x.dataset.act) action(x.dataset.act); else if (x.dataset.opt != null) choose(shown[+x.dataset.opt], x);
      b.redraw();
    });
    function fresh() {
      var n = 0; b.rows().forEach(function (r) { if (+r.prep > n) n = +r.prep; });
      S = { salt: cSalt(), prep: n + 1, i: 0, routeOK: false, mist: 0, flags: {}, scene: 'bench', fx: '', k: 1, spat: 0, need: b.rand(3.3, 4.7), rf0: 0, rf: 0,
        v: 0, v0: 0, E: Math.round(b.rand(21.5, 26) * 10) / 10, vol: 0, ind: false, fl: 0, mixed: false, crysN: 10, mass: 0, done: false };
      busy = false; cSalt.disable(false); render();
    }
    fresh();
    b.onReset(function () { fresh(); b.note(''); });

    /* ---------- drawing ---------- */
    function tripod(g, cx, top) { A.rect(g, cx - 56, top, 112, 4, C.metal); A.line(g, [[cx - 46, top + 4], [cx - 58, BY]], C.metal, 2.4); A.line(g, [[cx + 46, top + 4], [cx + 58, BY]], C.metal, 2.4); }
    function basin(g, cx, y, level, liquid, w) {
      w = w || 130; var d = w * 0.3;
      function path() { g.beginPath(); g.moveTo(cx - w / 2, y); g.quadraticCurveTo(cx - w / 2 + 8, y + d, cx, y + d); g.quadraticCurveTo(cx + w / 2 - 8, y + d, cx + w / 2, y); }
      g.save();
      if (level > 0) { g.save(); path(); g.closePath(); g.clip(); g.fillStyle = liquid; g.fillRect(cx - w / 2, y + d * (1 - level), w, d); g.restore(); }
      g.strokeStyle = '#d5dae0'; g.lineWidth = 2.6; path(); g.stroke(); g.restore();
    }
    function diamond(g, x, y, r, col) { if (r <= 0.3) return; g.save(); g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r * 0.8, y); g.lineTo(x, y + r); g.lineTo(x - r * 0.8, y); g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 0.8; g.stroke(); g.restore(); }
    function scatter(g, cx, cy, w, n, r, col, dots) { for (var i = 0; i < n; i++) { var x = cx - w / 2 + ((i * 0.618034 + 0.31) % 1) * w, y = cy - ((i * 7) % 3) * r * 0.8; if (dots) A.circle(g, x, y, r, col); else diamond(g, x, y, r, col); } }
    function steam(g, cx, y, t) { g.save(); g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 2; for (var i = 0; i < 3; i++) { var x = cx + (i - 1) * 24, s = Math.sin(t * 3 + i * 2) * 5; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - 9, y - 14, x + 9, y - 28, x + s, y - 44); g.stroke(); } g.restore(); }
    /* filter funnel with paper. o: { res (0 to 1 heap), resCol, crys (number of crystals), crysCol, r } */
    function funnel(g, cx, y, o) {
      o = o || {}; var hw = 44, ch = 52, i;
      g.save(); g.fillStyle = 'rgba(245,245,235,.17)'; g.beginPath(); g.moveTo(cx - hw + 5, y + 2); g.lineTo(cx, y + ch - 4); g.lineTo(cx + hw - 5, y + 2); g.closePath(); g.fill();
      if (o.res > 0) { var rh = 30 * o.res, half = (hw - 7) * rh / (ch - 6); g.fillStyle = o.resCol; g.beginPath(); g.moveTo(cx, y + ch - 6); g.lineTo(cx - half, y + ch - 6 - rh); g.lineTo(cx + half, y + ch - 6 - rh); g.closePath(); g.fill(); }
      g.strokeStyle = C.glass; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - hw, y); g.lineTo(cx - 4, y + ch); g.lineTo(cx - 4, y + ch + 32); g.moveTo(cx + hw, y); g.lineTo(cx + 4, y + ch); g.lineTo(cx + 4, y + ch + 28); g.stroke(); g.restore();
      if (o.crys > 0) { var r = o.r || 5, n = 0, row = 0; while (n < o.crys) { for (i = 0; i <= row && n < o.crys; i++, n++) diamond(g, cx + (i - row / 2) * r * 1.9, y + ch - 12 - row * r * 1.5, r, o.crysCol); row++; } }
    }
    function tilted(g, x, y, ang, w, h, liquid) { g.save(); g.translate(x, y); g.rotate(ang); A.beaker(g, -w / 2, -h / 2, w, h, liquid ? { level: 0.3, liquid: liquid } : {}); g.restore(); }
    function specks(g, s, cx, cy, w) { if (S.flags.unfiltered) scatter(g, cx, cy, w, 9, 2.2, s.solidCol, true); }
    function crysCol(s) { return S.flags.indic ? '#f0a35a' : s.crysCol; }
    function solCol(s, a) { return S.flags.indic ? 'rgba(255,150,40,.55)' : liq(s, a); }
    /* the product as it looks now: crystals, powder, with any solid impurity */
    function product(g, s, cx, cy, w, grow) {
      if (s.route === 'C') { scatter(g, cx, cy, w * 0.8, 26, 2.6, s.pptCol, true); return; }
      if (S.flags.anhyd) scatter(g, cx, cy, w, 30, 2.2, WHITE, true);
      else scatter(g, cx, cy, w, S.flags.small ? Math.round(S.crysN * 2.2) : S.crysN, (S.flags.small ? 3 : 6) * (grow == null ? 1 : grow), crysCol(s));
      specks(g, s, cx + 4, cy + 2, w * 0.8);
    }
    var DRAW = {
      bench: function (g) {
        A.beaker(g, 66, 256, 70, 88, {}); A.label(g, 'beaker', 101, 360, { align: 'center', size: 11 });
        tripod(g, 232, 250); A.bunsen(g, 232, BY, {}); A.label(g, 'tripod, gauze and\nBunsen burner', 232, 358, { align: 'center', size: 11 });
        funnel(g, 392, 158, {}); A.flask(g, 347, 232, 90, 112, {}); A.label(g, 'filter funnel, filter\npaper and flask', 392, 358, { align: 'center', size: 11 });
        basin(g, 538, 304, 0); A.label(g, 'evaporating basin', 538, 360, { align: 'center', size: 11 });
        A.label(g, S.routeOK ? 'Now choose the reagents.' : 'Choose the method for this salt.', 320, 110, { align: 'center', size: 13 });
      },
      warm: function (g, t, s, k) {
        var heat = S.fx === 'heat', T = heat ? Math.round(20 + 30 * k) : 20;
        tripod(g, 232, 244); A.bunsen(g, 232, BY, { on: heat && busy, size: 0.8 });
        A.beaker(g, 190, 150, 84, 94, { level: 0.5, liquid: CLEAR });
        A.leader(g, '25 cm³ of ' + s.acid, 300, 214, 268, 214, { size: 11 });
        A.meter(g, 60, 150, { label: 'ACID', value: T, unit: '°C' });
        A.leader(g, 'gauze', 300, 262, 284, 247, { size: 11 }); A.leader(g, 'tripod', 320, 300, 288, 300, { size: 11 }); A.leader(g, 'Bunsen burner', 150, 322, 222, 322, { size: 11 });
        watch(g, s, 500, 330);
      },
      add: function (g, t, s, k) {
        var f = S.rf0 + (S.rf - S.rf0) * k, over = S.spat - S.need, reacting = busy && S.spat - 1 < S.need, i;
        tripod(g, 232, 244); A.bunsen(g, 232, BY, {});
        A.beaker(g, 190, 150, 84, 94, { level: 0.52, liquid: s.rgb ? liq(s, 0.12 + 0.45 * f) : CLEAR });
        if (busy && k < 0.3) scatter(g, 232, 130 + 100 * (k / 0.3), 22, 7, 2.6, s.solidCol, true);
        else if (reacting) { scatter(g, 232, 238, 50, Math.round(7 * (1 - k)), 2.6, s.solidCol, true); if (s.gas) A.bubbles(g, 200, 198, 64, 40, 14, t); }
        else if (busy && k < 1 && s.gas && over < 1) A.bubbles(g, 200, 198, 64, 40, Math.round(8 * (1 - k)), t);
        if (over > 0) { scatter(g, 232, 239, 62, Math.min(26, Math.round(over * 8) + 3), 2.6, s.solidCol, true); A.leader(g, 'undissolved ' + s.solid, 310, 244, 262, 238, { size: 11 }); }
        A.line(g, [[262, 112], [246, 236]], C.glass, 3); A.label(g, 'glass rod', 270, 112, { size: 11 });
        A.leader(g, S.spat ? (f >= 1 ? solution(s) : s.acid + ' and ' + s.name) : s.acid, 310, 208, 270, 208, { size: 11 });
        A.meter(g, 60, 150, { label: 'SPATULAS ADDED', value: S.spat, w: 110 });
        watch(g, s, 500, 330);
      },
      filt: function (g, t, s, k) {
        var C3 = s.route === 'C', colour = C3 ? CLEAR : liq(s, 0.5), away = S.fx === 'away', pour = busy && (away ? k < 0.5 : k < 1), kk = away ? Math.min(1, k * 2) : k;
        funnel(g, 320, 150, { res: (C3 ? 1 : 0.55) * kk, resCol: C3 ? s.pptCol : s.solidCol });
        A.flask(g, 275, 222, 90, 120, { level: away ? 0.5 * (k < 0.5 ? kk : 2 - 2 * k) : 0.5 * kk, liquid: colour });
        if (pour) { tilted(g, 252, 108, 0.95, 64, 74, colour); A.line(g, [[282, 124], [312, 166]], colour, 3); if (kk > 0.1) A.drop(g, 320, 248 + ((t * 60) % 40), colour); }
        else tilted(g, 150, 306, 0, 64, 74);
        A.leader(g, 'filter funnel and filter paper', 400, 150, 362, 156, { size: 11 });
        A.leader(g, 'residue: ' + (C3 ? s.name : 'excess ' + s.solid), 400, 186, 328, 188, { size: 11, color: C.ink });
        if (away && k > 0.5) A.leader(g, 'filtrate poured away', 400, 300, 356, 318, { size: 11, color: C.bad });
        else A.leader(g, 'filtrate: ' + (C3 ? s.other : s.name) + ' solution', 400, 318, 350, 326, { size: 11, color: C.ink });
      },
      evap: function (g, t, s, k) {
        var fx = S.fx, C3 = s.route === 'C', lv = fx === 'pour' ? 0.9 * k : fx === 'dry' ? (/^co/.test(stageId()) ? 0.34 : 0.9) * (1 - k) : fx === 'ice' ? 0.9 : 0.9 - 0.56 * k, heat = busy && (fx === '' || fx === 'dry');
        var a = 0.4 + (fx === 'pour' || fx === 'ice' ? 0 : 0.3 * k), y = 205;
        if (fx === 'ice') { A.beaker(g, 152, 250, 160, 94, { level: 0.6, liquid: 'rgba(120,190,255,.2)' }); for (var i = 0; i < 6; i++) A.rect(g, 160 + i * 25, 296 + (i % 2) * 6, 14, 12, 'rgba(220,240,255,.35)', null, 3); y = 268; A.leader(g, 'iced water', 360, 320, 312, 320, { size: 11 }); }
        else { tripod(g, 232, 244); A.bunsen(g, 232, BY, { on: heat, size: fx === 'dry' ? 1.1 : 0.9 }); }
        basin(g, 232, y, lv, C3 ? CLEAR : solCol(s, a));
        if (C3 && fx === 'dry') { scatter(g, 232, y + 34, 70, Math.round(22 * k), 2.4, s.pptCol, true); scatter(g, 240, y + 32, 70, Math.round(14 * k), 2.2, '#b9c4cf', true); }
        else if (fx === 'dry' && k > 0.55) { scatter(g, 232, y + 34, 72, Math.round(34 * (k - 0.55) / 0.45), 2.3, WHITE, true); if (busy) for (var j = 0; j < 5; j++) { var ph = (t * 1.6 + j * 0.37) % 1; A.circle(g, 232 + (j - 2) * 30 * ph, y + 20 - 70 * ph + 70 * ph * ph, 1.8, WHITE); } }
        specks(g, s, 236, y + 34, 60);
        if (heat && k > 0.08) steam(g, 232, y - 8, t);
        A.leader(g, 'evaporating basin', 110, y + 10, 168, y + 10, { size: 11 });
        if (fx === 'dry') A.leader(g, k < 1 ? 'the last of the water is boiling away' : C3 ? 'dry mixture of ' + s.name + ' and ' + s.other : 'dry powder: no crystals', 330, y + 22, 286, y + 28, { size: 11, color: C.bad });
        else if (fx === 'ice') A.leader(g, 'dilute solution: no crystals form', 330, y + 6, 286, y + 20, { size: 11, color: C.bad });
        else A.leader(g, fx === 'pour' ? (S.flags.indic ? 'solution with indicator' : 'solution and excess solid') : k < 1 ? solution(s) : 'hot saturated solution', 330, y + 22, 280, y + 28, { size: 11 });
        if (fx === '' && k >= 1) { A.line(g, [[470, 96], [440, 180]], C.glass, 3); scatter(g, 441, 180, 10, 4, 2.6, crysCol(s)); A.label(g, 'crystals form on the\ncold glass rod', 482, 150, { size: 11, color: C.ink }); }
        if (fx !== 'ice') A.leader(g, 'Bunsen burner', 110, 322, 222, 322, { size: 11 });
      },
      cool: function (g, t, s, k) {
        var redis = S.fx === 'redis', grow = redis ? 1 - k : k, y = 284, w = 230;
        if (S.fx === 'ice') { A.beaker(g, 180, 250, 280, 94, { level: 0.6, liquid: 'rgba(120,190,255,.2)' }); for (var i = 0; i < 9; i++) A.rect(g, 190 + i * 30, 306 + (i % 2) * 6, 14, 12, 'rgba(220,240,255,.35)', null, 3); y = 236; A.leader(g, 'iced water', 500, 326, 460, 326, { size: 11 }); }
        else { A.rect(g, 180, BY - 8, 280, 8, C.dark, C.rim, 2); A.leader(g, 'heat-proof mat', 500, BY - 4, 460, BY - 4, { size: 11 }); y = BY - 8 - w * 0.3; }
        basin(g, 320, y, redis ? 0.36 + 0.5 * k : 0.36, solCol(s, redis ? 0.7 - 0.4 * k : 0.7), w);
        product(g, s, 320, y + w * 0.3 - 11, 124, grow * 1.3);
        A.leader(g, redis && k >= 1 ? 'the crystals have dissolved' : 'crystals of ' + s.name, 190, y - 26, 286, y + w * 0.3 - 16, { size: 11, color: redis && k >= 1 ? C.bad : C.ink });
        A.leader(g, 'leftover solution', 470, y - 26, 392, y + 34, { size: 11 });
        A.leader(g, 'evaporating basin', 470, y + 8, 432, y + 8, { size: 11 });
      },
      coll: function (g, t, s, k) {
        var n = Math.round((S.flags.small ? 15 : 10) * k), col = solCol(s, 0.6);
        funnel(g, 320, 150, { crys: n, crysCol: crysCol(s), r: S.flags.small ? 3.4 : 5 });
        if (S.flags.unfiltered) scatter(g, 322, 190, 26, Math.round(6 * k), 2.2, s.solidCol, true);
        A.flask(g, 275, 222, 90, 120, { level: 0.16 * k, liquid: col });
        if (busy) { g.save(); g.translate(238, 116); g.rotate(0.8); basin(g, 0, 0, 0, col, 110); g.restore(); A.drop(g, 320, 248 + ((t * 60) % 40), col); }
        A.leader(g, 'residue: ' + s.crys, 400, 180, 338, 186, { size: 11, color: C.ink });
        A.leader(g, 'filtrate: leftover solution', 400, 326, 352, 332, { size: 11 });
      },
      wash: function (g, t, s, k) {
        var C3 = s.route === 'C', fx = S.fx, hot = fx === 'hot', jet = busy && fx !== 'none', n = hot ? Math.round(10 - 6 * k) : S.crysN;
        if (C3) funnel(g, 320, 150, { res: 1, resCol: s.pptCol });
        else { funnel(g, 320, 150, { crys: S.flags.small ? Math.round(n * 1.5) : n, crysCol: crysCol(s), r: S.flags.small ? 3.4 : 5 }); if (S.flags.unfiltered) scatter(g, 322, 190, 26, 6, 2.2, s.solidCol, true); }
        A.flask(g, 275, 222, 90, 120, { level: C3 ? 0.5 + 0.12 * (fx === 'none' ? 0 : k) : 0.16 + (hot ? 0.34 : fx === 'none' ? 0 : 0.06) * k, liquid: C3 ? CLEAR : solCol(s, hot ? 0.5 : 0.35) });
        if (fx !== 'none') {
          A.rect(g, 452, 150, 46, 76, 'rgba(120,190,255,.16)', C.glass, 8); A.line(g, [[475, 150], [475, 128], [404, 120]], C.glass, 3);
          A.label(g, fx === 'tap' ? 'tap water' : hot ? 'plenty of warm water' : C3 ? 'distilled water' : 'a little cold\ndistilled water', 506, 182, { size: 11, color: fx === 'tap' || hot ? C.bad : C.dim });
          if (jet) for (var i = 0; i < 4; i++) { var ph = (t * 1.8 + i * 0.25) % 1; A.circle(g, 404 - 74 * ph, 120 + 46 * ph * ph, 2, 'rgba(150,205,255,.8)'); }
        }
        A.leader(g, C3 ? 'residue: ' + s.name : hot && k > 0.5 ? 'crystals dissolving' : fx === 'none' ? 'crystals, not washed' : 'crystals', 180, 180, 300, 186, { size: 11, color: (hot && k > 0.5) || fx === 'none' ? C.bad : C.ink });
        A.leader(g, 'washings', 180, 326, 288, 332, { size: 11 });
      },
      dry: function (g, t, s, k) {
        var fx = S.fx, C3 = s.route === 'C', i;
        if (fx === 'heat') {
          tripod(g, 320, 244); A.bunsen(g, 320, BY, { on: busy, size: 1.3 }); basin(g, 320, 205, 0, '', 130);
          if (k < 1) scatter(g, 320, 237, 74, S.crysN, 6 * (1 - k * 0.7), crysCol(s));
          scatter(g, 320, 238, 76, Math.round(30 * k), 2.2, WHITE, true);
          if (busy) steam(g, 320, 196, t);
          A.leader(g, k < 1 ? 'water of crystallisation is driven off as steam' : 'white anhydrous powder', 420, 226, 380, 232, { size: 11, color: C.bad });
          return;
        }
        if (fx === 'oven') {
          A.rect(g, 200, 120, 240, 190, 'rgba(255,170,80,' + (0.04 + 0.05 * (busy ? 1 : 0)) + ')', C.metal, 10); A.line(g, [[212, 250], [428, 250]], C.metal, 2);
          A.rect(g, 262, 244, 116, 6, 'rgba(245,245,235,.5)', null, 2); scatter(g, 320, 240, 80, 26, 2.6, s.pptCol, true);
          A.label(g, 'warm oven', 320, 138, { align: 'center', size: 11 }); A.leader(g, 'filter paper and ' + s.name, 470, 226, 372, 240, { size: 11, color: C.ink });
          return;
        }
        A.circle(g, 320, 220, 96, 'rgba(245,245,235,.13)', 'rgba(245,245,235,.4)');
        product(g, s, 320, 226, 110);
        if (fx === 'wet') { for (i = 0; i < 7; i++) A.drop(g, 268 + i * 17, 244 + (i % 2) * 8, 'rgba(120,190,255,.7)'); A.leader(g, 'still damp', 470, 226, 392, 240, { size: 11, color: C.bad }); }
        else {
          g.save(); g.beginPath(); g.arc(320, 220, 96, Math.PI, Math.PI + Math.PI * Math.sin(Math.PI * Math.min(1, k)) + 0.001); g.closePath(); g.fillStyle = 'rgba(245,245,235,.3)'; g.fill(); g.restore();
          A.leader(g, 'dry ' + (C3 ? s.name : 'crystals'), 470, 226, 386, 232, { size: 11, color: C.ink });
        }
        A.label(g, 'filter paper, seen from above', 320, 334, { align: 'center', size: 11 });
      },
      weigh: function (g, t, s, k) {
        A.rect(g, 232, 262, 176, 8, C.metal, null, 3); A.rect(g, 250, 270, 140, 62, '#12171d', C.rim, 10); A.rect(g, 240, 332, 160, 10, C.dark);
        A.meter(g, 272, 278, { label: 'BALANCE', value: (S.mass * k).toFixed(2), unit: 'g' });
        g.save(); g.strokeStyle = C.glass; g.lineWidth = 2; g.beginPath(); g.moveTo(262, 248); g.quadraticCurveTo(320, 272, 378, 248); g.stroke(); g.restore();
        product(g, s, 320, 248, 92, 1.15);
        A.leader(g, S.flags.anhyd ? 'white anhydrous powder' : (S.flags.wet ? 'damp ' : 'dry ') + (s.route === 'C' ? s.name : s.crys), 440, 220, 366, 244, { size: 11, color: C.ink });
        A.leader(g, 'watch glass', 200, 240, 266, 252, { size: 11 });
      },
      titr: function (g, t, s, k) {
        var v = S.v0 + (S.v - S.v0) * k, c = !S.ind ? CLEAR : colourAt(v) === 'yellow' ? 'rgba(240,205,60,.55)' : colourAt(v) === 'orange' ? 'rgba(255,150,40,.6)' : 'rgba(255,80,90,.6)';
        A.stand(g, 236, 22, 322, 76, 64); A.burette(g, 289, 30, 226, { reading: v, liquid: CLEAR, open: busy && S.v > S.v0 });
        A.rect(g, 246, 338, 100, 6, '#dfe3e8');
        A.flask(g, 264, 262, 64, 76, { level: S.fl ? 0.34 + v / 110 : 0, liquid: c });
        if (busy && S.v > S.v0) A.drop(g, 296, 262 + ((t * 70) % 30), CLEAR);
        A.leader(g, 'burette: dilute\nhydrochloric acid', 180, 130, 288, 138, { size: 11 });
        A.leader(g, S.fl ? '25.0 cm³ of sodium\nhydroxide solution' + (S.ind ? '\nand methyl orange' : '') : 'conical flask', 180, 290, 270, 318, { size: 11 });
        A.leader(g, 'white tile', 400, 341, 346, 341, { size: 11 });
        A.line(g, [[304, 38 + 196 * v / 50], [470, 160]], C.faint, 1, [3, 4]);
        A.zoom(g, 470, 72, { value: v, minor: 0.1, major: 1, unit: 'cm³', title: 'Burette scale', invert: true, meniscus: true, w: 104, h: 176 });
      },
      mix: function (g, t, s, k) {
        if (!S.mixed) {
          A.beaker(g, 150, 250, 84, 94, { level: 0.5, liquid: CLEAR }); A.label(g, '25 cm³ of\n' + s.solA, 192, 216, { align: 'center', size: 11 });
          A.beaker(g, 406, 250, 84, 94, { level: 0.5, liquid: CLEAR }); A.label(g, '25 cm³ of\n' + s.solB, 448, 216, { align: 'center', size: 11 });
          return;
        }
        A.beaker(g, 262, 214, 116, 130, { level: 0.25 + 0.4 * k, liquid: 'rgba(190,215,240,.3)' });
        var top = 344 - 124 * (0.25 + 0.4 * k), settle = Math.max(0, (k - 0.6) / 0.4);
        g.save(); g.globalAlpha = 0.85 * Math.min(1, k * 3) * (1 - 0.75 * settle); A.rect(g, 265, top + 2, 110, 340 - top, s.pptCol); g.restore();
        if (settle > 0) A.rect(g, 265, 340 - 22 * settle, 110, 22 * settle, s.pptCol);
        if (busy && k < 0.6) { tilted(g, 214, 150, 0.95, 60, 70, CLEAR); A.line(g, [[244, 166], [290, 216]], CLEAR, 3); tilted(g, 426, 150, -0.95, 60, 70, CLEAR); A.line(g, [[396, 166], [350, 216]], CLEAR, 3); }
        A.line(g, [[352, 176], [330, 330]], C.glass, 3);
        A.leader(g, s.ppt + ' precipitate of ' + s.name, 420, 326, 372, 330, { size: 11, color: C.ink });
        A.leader(g, s.other + ' solution', 420, 270, 376, 276, { size: 11 });
      }
    };
    function watch(g, s, cx, y) {
      g.save(); g.strokeStyle = C.glass; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - 42, y - 8); g.quadraticCurveTo(cx, y + 12, cx + 42, y - 8); g.stroke(); g.restore();
      scatter(g, cx, y - 3, 46, 24, 2.6, s.solidCol, true);
      A.label(g, s.solid + '\n(' + s.look.replace(', used as small granules', '') + ')', cx, y - 50, { align: 'center', size: 11 });
    }
    b.stageSize(640, 380);
    b.draw(function (g, t) {
      var s = cur();
      A.line(g, [[16, BY], [624, BY]], C.faint, 1);
      A.label(g, 'Target: ' + s.name + ', ' + s.f, 16, 18, { color: C.ink, bold: true, size: 13 });
      if (S.routeOK) A.label(g, 'Method: ' + RNAME[s.route], 16, 37, { size: 11 });
      if (S.mist) A.label(g, 'Mistakes: ' + S.mist, 624, 18, { align: 'right', size: 11, color: C.bad });
      DRAW[S.scene](g, t, s, S.k);
    });

    /* ---------- yield, purity and equations, worked out from the lab record ---------- */
    b.conclusion(function (rows) {
      var res = rows.filter(function (r) { return r.res && SALT[r.salt] && isFinite(parseFloat(r.mass)); });
      if (!res.length) return '<span class="muted">Finish a preparation and weigh the product. The yield, the purity summary and the equations then appear here.</span>';
      return res.map(function (r) {
        var s = SALT[r.salt], theo = r2(s.mol * s.Mr), m = parseFloat(r.mass), y = m / theo * 100, fl = String(r.flags || '').split(',').filter(function (x) { return x; });
        var bad = fl.filter(function (x) { return FLAG[x]; }), h = '<strong>' + cap(s.name) + ' by ' + RNAME[s.route] + '</strong><br>';
        h += s.calc + ' = <b>' + theo.toFixed(2) + ' g</b>.<br>Mass obtained = ' + m.toFixed(2) + ' g, so percentage yield = ' + m.toFixed(2) + ' ÷ ' + theo.toFixed(2) + ' × 100 = <b>' + y.toFixed(0) + '%</b>. ';
        if (y > 100) h += 'A yield above 100% is not possible: the product must be damp or impure. ';
        else if (fl.indexOf('hotwash') >= 0) h += 'The yield is low because washing with a lot of warm water dissolved much of the product. ';
        else if (fl.indexOf('anhyd') >= 0) h += 'The mass is low because the water of crystallisation has been lost. ';
        else h += s.route === 'C' ? 'A little of the solid is always lost on the filter paper and the glassware. ' : 'The yield is always below 100%, because some of the salt stays dissolved in the leftover solution and a little is lost on the filter paper. ';
        h += '<br>' + (bad.length ? '<strong>Purity: poor.</strong> ' + bad.map(function (x) { return FLAG[x]; }).join(' ') : '<strong>Purity: good.</strong> The product is pure and dry' + (s.route === 'C' ? ': it was filtered, washed with distilled water and dried.' : ': the solution was freed from excess reactant, crystallised, and the crystals were washed and dried gently.'));
        if (fl.indexOf('small') >= 0) h += ' Fast cooling gave small crystals, which does not make them impure.';
        h += ' Mistakes made on the way: ' + (parseInt(r.mist, 10) || 0) + '.';
        h += '<br>Word equation: ' + s.word + '<br>Symbol equation: ' + s.sym + (s.ionic ? '<br>Ionic equation: ' + s.ionic : '');
        return h;
      }).join('<br><br>');
    });

    b.questions([
      { q: 'In the preparation of copper(II) sulfate, explain why the copper(II) oxide is added in excess.', a: 'To make sure that all of the acid has reacted. Any acid left over would stay in the solution and make the crystals impure. The excess copper(II) oxide is insoluble, so it is easily removed by filtering.', marks: 2 },
      { q: 'How can you tell that all of the acid has been used up?', a: 'Some of the solid stays undissolved at the bottom of the beaker, even after stirring. With a carbonate or a metal, the bubbling (effervescence) also stops.', marks: 2 },
      { q: 'Why is the solution heated only to the crystallisation point and not evaporated to dryness?', a: 'So that crystals form as the saturated solution cools. Heating to dryness drives off the water of crystallisation and gives a powder, not crystals. The hot solid also spits out of the basin, and any soluble impurities are left mixed with the salt.', marks: 2 },
      { q: 'Why are the crystals washed with a small volume of cold distilled water?', a: 'Washing removes the leftover solution and the soluble impurities from the surface of the crystals. The salt is soluble, and less soluble in cold water than in warm water, so a small volume of cold water dissolves very little of the product. Distilled water is used because it contains no dissolved salts.', marks: 3 }
    ]);
  }
});
})();
