(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'phys-latent',
  title: 'Specific latent heat of fusion of ice',
  papers: { o: 'Practical and Alternative to Practical papers', a: 'Paper 3: Advanced Practical Skills' },
  aim: 'Use an immersion heater and a control experiment to find the specific latent heat of fusion of ice.',
  theory: {
    o: 'The energy needed to melt ice is E = mL, where L is the specific latent heat of fusion. The control shows how much ice is melted by the surroundings, so the extra mass melted by the heater is used.',
    a: 'For the extra mass Δm melted by the heater, E = VIt = LΔm. A graph of Δm against E has gradient 1/L; the control corrects for heat transferred from the surroundings.'
  },
  apparatus: [
    'two identical funnels containing crushed melting ice',
    'two identical beakers on electronic balances',
    'immersion heater and 12 V d.c. supply',
    'joulemeter at O Level, or ammeter and voltmeter at A Level',
    'connecting leads and a timer'
  ],
  method: [
    'Put equal amounts of crushed melting ice into the two funnels. Place a beaker under each funnel and tare both balances.',
    'Switch on the heater. At O Level, note the joulemeter reading; at A Level, check the ammeter and voltmeter readings.',
    'Start the clock. Keep the heater switched on throughout the experiment.',
    'Pause at each whole minute and read both balances at the same time. Record all the readings.',
    'Take at least five readings, continuing for up to 10 minutes.',
    'Calculate the extra mass melted and plot it against the energy supplied. Draw a straight line through the origin.'
  ],
  safety: [
    'Keep water away from the electrical connections and switch off before adjusting the circuit.',
    'Use only the low-voltage supply and dry your hands before handling it.',
    'Take care with the immersion heater: it may remain hot after use.',
    'Read both balances at the same time and keep the two funnels in the same surroundings.'
  ],
  setup: function (b) {
    var C = b.col, A = b.art;
    var LATENT = 334, VOLTAGE = 12, CURRENT = 0.75;
    var POWER = VOLTAGE * CURRENT, ROOM_MELT = 0.012;
    var elapsed = 0, energyTrue = 0, heatedTrue = 0, controlTrue = 0;
    var shownH = 0, shownC = 0, shownE = 0, shownV = 0, shownI = 0;
    var started = false, lastRecord = -1, lastSample = -100;

    function sample() {
      shownH = elapsed > 0 ? Math.max(0, heatedTrue + b.noise(0.025)) : 0;
      shownC = elapsed > 0 ? Math.max(0, controlTrue + b.noise(0.025)) : 0;
      if (cHeat()) {
        shownV = VOLTAGE * (1 + b.noise(0.003));
        shownI = CURRENT * (1 + b.noise(0.004));
        shownE = energyTrue > 0 ? energyTrue * (1 + b.noise(0.004)) : 0;
      } else {
        shownV = 0;
        shownI = 0;
        shownE = 0;
      }
      lastSample = elapsed;
    }

    var cHeat = b.control({
      id: 'heater',
      label: 'Heater supply on',
      type: 'toggle',
      value: false,
      onChange: function () {
        sample();
        if (!started) b.note(cHeat() ? 'The heater is on. Start the clock when you are ready.' : 'Switch on the heater before starting the clock.');
      }
    });

    b.stageSize(640, 450);

    function funnel(g, cx, heated, t) {
      g.save();
      g.fillStyle = 'rgba(220,240,250,.68)';
      g.beginPath();
      g.moveTo(cx - 67, 133);
      g.lineTo(cx + 67, 133);
      g.lineTo(cx + 17, 205);
      g.lineTo(cx + 7, 216);
      g.lineTo(cx - 7, 216);
      g.lineTo(cx - 17, 205);
      g.closePath();
      g.fill();
      g.restore();

      A.line(g, [[cx - 72, 126], [cx + 72, 126], [cx + 19, 207], [cx + 8, 217], [cx + 8, 245]], C.glass, 2);
      A.line(g, [[cx - 72, 126], [cx - 19, 207], [cx - 8, 217], [cx - 8, 245]], C.glass, 2);
      A.label(g, 'crushed melting ice', cx, 116, { align: 'center', size: 11, color: C.ink });

      var i, ix, iy;
      for (i = 0; i < 9; i++) {
        ix = cx - 49 + (i * 23) % 100;
        iy = 143 + (i * 17) % 43;
        A.line(g, [[ix - 5, iy + 3], [ix, iy - 3], [ix + 5, iy + 3]], 'rgba(255,255,255,.55)', 1);
      }

      if (heated) {
        A.spring(g, cx, 143, 207, 6, 13);
        A.leader(g, 'immersion heater', 239, 174, cx + 10, 174, { size: 11, color: C.gold });
      }

      if (clock && clock.running()) A.drop(g, cx, 250 + ((t * 2) % 1) * 10, C.water);
    }

    b.draw(function (g, t) {
      A.label(g, 'Heater experiment', 145, 16, { align: 'center', bold: true, color: C.ink });
      A.label(g, 'Control: heater off', 455, 16, { align: 'center', bold: true, color: C.ink });

      if (b.level === 'a') {
        A.meter(g, 28, 36, { label: 'VOLTMETER', value: cHeat() ? shownV.toFixed(2) : '0.00', unit: 'V', w: 112 });
        A.meter(g, 154, 36, { label: 'AMMETER', value: cHeat() ? shownI.toFixed(2) : '0.00', unit: 'A', w: 112 });
        A.rect(g, 302, 36, 120, 46, C.dark, C.rim, 6); A.label(g, cHeat() ? '12 V: ON' : '12 V: OFF', 362, 59, { align: 'center', bold: true, color: cHeat() ? C.gold : C.dim });
      } else {
        A.meter(g, 28, 36, { label: 'JOULEMETER', value: shownE.toFixed(0), unit: 'J', w: 160 });
        A.rect(g, 240, 36, 120, 46, C.dark, C.rim, 6); A.label(g, cHeat() ? '12 V: ON' : '12 V: OFF', 300, 59, { align: 'center', bold: true, color: cHeat() ? C.gold : C.dim });
      }

      A.label(g, 'Same room temperature\nfor both funnels', 525, 43, { align: 'center', size: 11 });
      A.circle(g, 402, 47, 4, cHeat() ? C.gold : C.dark, C.rim);
      A.line(g, [[b.level === 'a' ? 342 : 280, 82], [b.level === 'a' ? 342 : 280, 101], [145, 101], [145, 143]], cHeat() ? C.gold : C.dim, 1.5);
      A.line(g, [[b.level === 'a' ? 382 : 320, 82], [b.level === 'a' ? 382 : 320, 106], [164, 106], [164, 151]], cHeat() ? C.gold : C.dim, 1.5);

      funnel(g, 145, true, t);
      funnel(g, 455, false, t);
      A.label(g, 'no heater', 545, 170, { align: 'center', size: 11, color: C.dim });

      A.beaker(g, 90, 265, 110, 75, { level: Math.min(0.82, shownH / 35), liquid: C.water });
      A.beaker(g, 400, 265, 110, 75, { level: Math.min(0.82, shownC / 35), liquid: C.water });
      A.label(g, 'water from heated ice', 145, 256, { align: 'center', size: 11 });
      A.label(g, 'water from control', 455, 256, { align: 'center', size: 11 });

      A.rect(g, 82, 348, 126, 7, C.metal, C.rim, 2);
      A.rect(g, 392, 348, 126, 7, C.metal, C.rim, 2);
      A.meter(g, 80, 365, { label: 'HEATED BEAKER', value: shownH.toFixed(2), unit: 'g', w: 130 });
      A.meter(g, 390, 365, { label: 'CONTROL BEAKER', value: shownC.toFixed(2), unit: 'g', w: 130 });
      A.label(g, 'tared electronic balance', 145, 429, { align: 'center', size: 11 });
      A.label(g, 'tared electronic balance', 455, 429, { align: 'center', size: 11 });
    });

    var clock = b.timer({
      label: 'Lab clock',
      speed: 20,
      max: 600,
      onTick: function (t) {
        elapsed = t;
        energyTrue = POWER * elapsed;
        controlTrue = ROOM_MELT * elapsed;
        heatedTrue = energyTrue / LATENT + controlTrue;
        if (elapsed - lastSample >= 10) sample();
        rec.disabled = !(elapsed >= 60 && (lastRecord < 0 || elapsed - lastRecord >= 55));
      },
      onEnd: function () {
        sample();
        go.textContent = 'Clock finished';
        go.disabled = true;
        rec.disabled = lastRecord >= 545;
        b.note('Ten minutes reached. Record the final readings if you have not already done so.', 'gold');
      }
    });

    var go = b.action('Start the clock', function (bt) {
      if (clock.running()) {
        clock.pause();
        bt.textContent = 'Restart the clock';
        b.note('Clock paused. Read both balances now, then record the readings.');
        return;
      }
      if (elapsed >= 600) return;
      if (!started) {
        if (!cHeat()) {
          b.note('Switch on the heater before starting the clock. The control heater remains off.', 'bad');
          return;
        }
        started = true;
        cHeat.disable(true);
      }
      clock.start();
      bt.textContent = 'Pause the clock';
      b.note('Pause at each whole minute, read both balances at the same time, then record the readings.');
    }, { gold: true, id: 'clock' });

    var rec = b.action('Record the readings', function () {
      var row;
      if (elapsed < 60) {
        b.note('Wait until at least one minute has passed before taking the first reading.', 'bad');
        return;
      }
      if (lastRecord >= 0 && elapsed - lastRecord < 55) {
        b.note('A reading has already been recorded at this time. Continue to the next minute.', 'bad');
        return;
      }
      sample();
      if (b.level === 'a') {
        row = { t: elapsed, V: shownV, I: shownI, mH: shownH, mC: shownC };
      } else {
        row = { t: elapsed, E: shownE, mH: shownH, mC: shownC };
      }
      if (b.record(row)) {
        lastRecord = elapsed;
        rec.disabled = true;
        if (Math.abs(elapsed % 60) > 1 && Math.abs(60 - elapsed % 60) > 1) {
          b.note('Recorded. For the best set of results, pause and record at whole-minute marks.', 'gold');
        } else {
          b.note('Reading recorded at ' + (elapsed / 60).toFixed(1) + ' minutes.', 'ok');
        }
      }
    }, { id: 'record' });
    rec.disabled = true;

    var columns = [{ id: 't', head: 'Time t / s', dp: 0 }];
    if (b.level === 'a') {
      columns.push({ id: 'V', head: 'p.d. V / V', dp: 2 });
      columns.push({ id: 'I', head: 'Current I / A', dp: 3 });
    } else {
      columns.push({ id: 'E', head: 'Energy supplied E / J', dp: 0 });
    }
    columns.push({ id: 'mH', head: 'Mass with heater / g', dp: 2 });
    columns.push({ id: 'mC', head: 'Mass of control / g', dp: 2 });
    if (b.level === 'a') {
      columns.push({ id: 'E', head: 'Energy E = VIt / J', dp: 0, calc: function (r) { return r.V * r.I * r.t; } });
    }
    columns.push({ id: 'extra', head: 'Extra mass melted Δm / g', dp: 2, calc: function (r) { return r.mH - r.mC; } });
    if (b.level === 'a') {
      columns.push({ id: 'Li', head: 'Individual L / J g⁻¹', dp: 0, calc: function (r) { return r.E / (r.mH - r.mC); } });
    }

    b.table({
      columns: columns,
      title: 'Melting ice results',
      empty: 'No readings yet. Switch on the heater, start the clock and record both balances at each whole minute.',
      max: 10
    });

    b.graph({
      title: 'Extra mass melted against energy supplied',
      x: 'E',
      y: 'extra',
      xLabel: 'energy supplied E / J',
      yLabel: 'extra mass melted Δm / g',
      fit: 'origin',
      zeroX: true,
      zeroY: true
    });

    b.conclusion(function (rows, fit) {
      if (rows.length < 5 || !fit || !(fit.m > 0)) {
        return '<span class="muted">Take at least five readings at different times. The best-fit line through the origin and your value of L then appear here.</span>';
      }
      var latent = 1 / fit.m;
      var difference = (latent - LATENT) / LATENT * 100;
      var rawPoints = rows.map(function (r) { return { x: r.E, y: r.mH }; });
      var rawFit = b.linfit(rawPoints, true);
      var rawLatent = rawFit && rawFit.m > 0 ? 1 / rawFit.m : NaN;
      var html = 'Gradient = <b>' + fit.m.toExponential(3) + ' g J⁻¹</b>, so L = 1 ÷ gradient = <b>' + latent.toFixed(0) + ' J g⁻¹</b>';
      if (b.level === 'a') html += ' = <b>' + (latent / 100).toFixed(2) + ' × 10⁵ J kg⁻¹</b>';
      html += '. This is ' + Math.abs(difference).toFixed(1) + '% ' + (difference >= 0 ? 'above' : 'below') + ' the accepted value of 334 J g⁻¹ (3.34 × 10⁵ J kg⁻¹).';
      if (isFinite(rawLatent)) {
        html += '<br>Using the heated-beaker mass without subtracting the control gives <b>' + rawLatent.toFixed(0) + ' J g⁻¹</b>. This is too low because the measured mass also includes ice melted by the surroundings.';
      }
      if (b.level === 'a') {
        var values = rows.filter(function (r) { return r.E > 0 && r.extra > 0; }).map(function (r) { return r.E / r.extra; });
        if (values.length >= 2) {
          var low = Math.min.apply(null, values), high = Math.max.apply(null, values);
          var halfRange = (high - low) / 2;
          html += '<br>Half the range of the individual L values is ±' + halfRange.toFixed(0) + ' J g⁻¹, about ' + (halfRange / latent * 100).toFixed(1) + '%. This is a rough estimate of the scatter, not a replacement for a worst-fit-line uncertainty.';
        }
      }
      return html;
    });

    b.questions(b.level === 'a' ? [
      {
        q: 'Derive the relationship between the gradient of the Δm against E graph and the specific latent heat.',
        a: 'E = LΔm, so Δm = (1/L)E. The gradient is therefore 1/L, with units g J⁻¹, and L = 1/gradient.',
        marks: 2
      },
      {
        q: 'Heat from the heater is lost to the funnel without melting ice. State and explain the effect on the calculated value of L.',
        a: 'Less extra ice is melted for the same electrical energy, so the gradient is too small. Since L = 1/gradient, the calculated L is too large. The control does not correct for this additional heat loss.',
        marks: 3
      },
      {
        q: 'How would you estimate the percentage uncertainty in L from the graph?',
        a: 'Draw the worst acceptable straight line through the origin and the scatter of the points. Find its gradient, calculate the percentage difference between the best and worst gradients, and use this as the percentage uncertainty in L.',
        marks: 3
      },
      {
        q: 'Why is a series of readings at increasing times better than one reading after a long time?',
        a: 'The series reduces the effect of random balance errors through fitting a line, shows whether the relationship remains linear, and allows anomalous readings to be identified.',
        marks: 2
      }
    ] : [
      {
        q: 'Why is a second funnel without a heater needed?',
        a: 'It shows how much ice is melted by heat from the surroundings. Subtracting its collected mass leaves the extra mass melted by the heater.',
        marks: 2
      },
      {
        q: 'What does the gradient of the extra-mass against energy graph represent?',
        a: 'The gradient is extra mass divided by energy, which equals 1/L. Therefore L = 1/gradient.',
        marks: 2
      },
      {
        q: 'Why is the calculated specific latent heat too small if the control mass is not subtracted?',
        a: 'The heated beaker contains water melted by the surroundings as well as by the heater. Dividing the electrical energy by this larger mass gives a value that is too small.',
        marks: 2
      },
      {
        q: 'State two precautions that improve the accuracy of this experiment.',
        a: 'Read both balances at the same time; tare the balances with the empty beakers; use identical funnels in the same surroundings; use crushed ice already at its melting point; take readings at regular times.',
        marks: 2
      }
    ]);

    b.onReset(function () {
      elapsed = 0;
      energyTrue = 0;
      heatedTrue = 0;
      controlTrue = 0;
      started = false;
      lastRecord = -1;
      lastSample = -100;
      cHeat.set(false);
      cHeat.disable(false);
      go.textContent = 'Start the clock';
      go.disabled = false;
      rec.disabled = true;
      sample();
      b.note('');
      b.redraw();
    });

    sample();
  }
});
})();
