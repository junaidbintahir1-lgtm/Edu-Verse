/* EduVerse — Edexcel IAL Mathematics detailed notes, part 7 (M3 WME03). Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var S = function (t, k, b) { return { t: t, b: '<ul><li>' + k.join('</li><li>') + '</li></ul>' + b }; };
  var E = function () { return ex('<p>' + [].slice.call(arguments).join('</p><p>') + '</p>'); };
  var TP = function (s) { return tip('<p>' + s + '</p>'); }, TR = function (s) { return trap('<p>' + s + '</p>'); };
  var H = function (s) { return '<h4>' + s + '</h4>'; }, p = function (s) { return '<p>' + s + '</p>'; };
  var pts = function (fn, a, b, ox, oy, sx, sy) { var d = '', i, x; for (i = 0; i <= 40; i++) { x = a + (b - a) * i / 40; d += (i ? 'L' : 'M') + (ox + x * sx).toFixed(1) + ' ' + (oy - fn(x) * sy).toFixed(1); } return d; };

  var figEl = fig(360, 215, L(40, 20, 320, 20, 'd') + L(90, 20, 90, 100, 'g') + D(90, 100) + L(180, 20, 180, 140, 'g') + D(180, 140) + L(270, 20, 270, 180, 'g') + D(270, 180) + L(60, 100, 320, 100, 'd dash') + L(150, 140, 320, 140, 'd dash') +
    T(82, 64, 'l', 'end') + T(190, 124, 'e', 'start', 'b') + T(280, 164, 'x', 'start', 'b') + T(90, 208, 'natural length', 'middle', 'sm') + T(180, 208, 'equilibrium', 'middle', 'sm') + T(270, 208, 'displaced', 'middle', 'sm') + A(180, 140, 180, 176) + T(186, 176, 'mg', 'start') + A(170, 140, 170, 108, 'b') + T(164, 116, 'T', 'end', 'b'),
    'An elastic string of natural length l. In equilibrium the extension is e, where λe/l = mg. A further displacement x gives extension e + x.');
  var figSHM = fig(400, 195, AX(40, 100, 20, 388, 10, 188, 't', 'x') + plot(function (t) { return Math.cos(t); }, 0, 4 * Math.PI, 40, 100, 26, 62, 'g', 120) + L(40, 38, 380, 38, 'd dash') + L(40, 162, 380, 162, 'd dash') + T(34, 42, 'a', 'end', 'sm') + T(34, 166, '−a', 'end', 'sm') +
    A(44, 182, 203, 182, 'b') + A(203, 182, 44, 182, 'b') + T(212, 186, 'period T = 2π/ω', 'start', 'b') + T(300, 26, 'x = a cos ωt', 'middle', 'g'),
    'Simple harmonic motion: the displacement varies as a sine or cosine wave with amplitude a and period 2π/ω.');
  var figCon = fig(340, 220, L(120, 20, 220, 20, 'd') + D(170, 20) + L(170, 20, 250, 150, 'g') + L(170, 20, 170, 150, 'd dash') + L(170, 150, 250, 150, 'd dash') + P('M90 150 A80 18 0 1 0 250 150 A80 18 0 1 0 90 150', 'd dash') + D(250, 150) +
    A(250, 150, 221.2, 103.2, 'b') + T(214, 106, 'T', 'end', 'b') + A(250, 150, 250, 204) + T(256, 202, 'mg', 'start') + T(180, 56, 'θ', 'start', 'sm') + T(210, 144, 'r', 'middle', 'sm') + T(222, 76, 'l', 'start', 'sm') + T(164, 16, 'O', 'end') + A(240, 186, 190, 186, 'd') + T(184, 190, 'acceleration rω²', 'end', 'sm'),
    'Conical pendulum: the vertical part of T balances the weight; the horizontal part of T gives the acceleration rω² towards the centre.');
  var figVC = fig(340, 215, C(170, 105, 75, 'd') + D(170, 105) + L(170, 105, 170, 180, 'd dash') + L(170, 105, 227.5, 153.2, 'g') + D(227.5, 153.2) + A(227.5, 153.2, 196.9, 127.5, 'b') + T(204, 122, 'T', 'end', 'b') + A(227.5, 153.2, 227.5, 198) + T(234, 198, 'mg', 'start') +
    A(227.5, 153.2, 253.2, 122.6, 'g') + T(258, 120, 'v', 'start', 'g') + A(170, 190, 214, 190, 'g') + T(162, 196, 'u', 'end', 'g') + T(178, 132, 'θ', 'start', 'sm') + T(164, 100, 'O', 'end') + T(206, 150, 'l', 'end', 'sm'),
    'Motion in a vertical circle: use conservation of energy to find v, then F = ma towards the centre to find T.');
  var figCone = fig(340, 205, P('M110 175 L230 175 L170 35 Z', 'g fill') + D(170, 140) + L(170, 35, 170, 175, 'd dash') + L(170, 140, 230, 175, 'b') + T(162, 136, 'G', 'end') + T(200, 190, 'r', 'middle', 'sm') + T(164, 162, 'h/4', 'end', 'sm') + T(238, 180, 'A', 'start') + T(176, 158, 'θ', 'start', 'sm') + T(176, 80, 'h', 'start', 'sm') + T(252, 120, 'tan θ = r ÷ (h/4)', 'start', 'sm'),
    'A solid cone topples about A when the vertical through G passes outside the base. On a plane at angle θ this happens when tan θ &gt; 4r/h.');
  var sq2 = function (x) { return x * x; };
  var figStrip = fig(340, 210, AX(50, 180, 25, 325, 10, 200) + P(pts(sq2, 0, 2, 50, 180, 110, 36) + ' L270 180 Z', 'g fill') + plot(sq2, 0, 2.05, 50, 180, 110, 36, 'g') + R(182, 128.2, 10, 51.8, 'b fillb') + D(187, 154, 'b') + T(187, 196, 'x', 'middle', 'sm') + T(176, 118, 'δx', 'end', 'b') + T(200, 158, '(x, ½y)', 'start', 'sm') + T(176, 150, 'y', 'end', 'sm') + T(200, 50, 'y = f(x)', 'end', 'g'),
    'To find a centre of mass by integration, cut the lamina into thin vertical strips. Each strip has area yδx and its own centre at (x, ½y).');

  N.part('alevel_edx/edx_maths_yma01', 7, [
    { g: 'M3 · WME03', n: 'Further kinematics', s: [
      S('M3.1.1 Acceleration as a function of time or displacement', [
        'Acceleration can be written in three ways: a = ' + f('dv', 'dt') + ' = ' + f('d²x', 'dt²') + ' = <b>v' + f('dv', 'dx') + '</b>.',
        'If a is a function of <b>t</b>: use a = ' + f('dv', 'dt') + ' and integrate with respect to t.',
        'If a is a function of <b>x</b>: use a = v' + f('dv', 'dx') + ', so ∫v dv = ∫a dx, giving <b>½v² = ∫a dx</b>.',
        'To connect x and t afterwards, write v = ' + f('dx', 'dt') + ' and separate the variables.',
        'Use the initial conditions to find each constant of integration.',
        'The particle is at rest when v = 0; the speed is greatest or least when a = 0.'
      ],
        H('Why a = v dv/dx') + p('By the chain rule, ' + f('dv', 'dt') + ' = ' + f('dv', 'dx') + ' × ' + f('dx', 'dt') + ' = v' + f('dv', 'dx') + '. This form removes time from the problem, which is exactly what is needed when the acceleration is given in terms of position. Note also that v' + f('dv', 'dx') + ' = ' + f('d', 'dx') + '(½v²).') +
        E('A particle moves on the x-axis with acceleration a = 6 sin 2t m s<sup>−2</sup>. When t = 0 it is at rest at the origin. Find v and x in terms of t, and the displacement when t = ' + f('π', '2') + '.', 'v = ∫6 sin 2t dt = −3 cos 2t + c. v = 0 at t = 0 gives c = 3: <b>v = 3 − 3 cos 2t</b>.', 'x = ∫(3 − 3 cos 2t) dt = <b>3t − ' + f('3', '2') + 'sin 2t</b> (constant 0).', 'At t = ' + f('π', '2') + ': x = ' + f('3π', '2') + ' − 0 = <b>4.71 m</b>.') +
        E('A particle starts from rest at the origin and moves with acceleration a = (6 − 2x) m s<sup>−2</sup>, where x metres is its displacement. Find v² in terms of x, the greatest speed, and the value of x at which it next comes to rest.', 'v' + f('dv', 'dx') + ' = 6 − 2x, so ½v² = 6x − x² + c. v = 0 at x = 0 gives c = 0: <b>v² = 12x − 2x²</b>.', 'Greatest speed when a = 0, at x = 3: v² = 36 − 18 = 18, so v = <b>4.24 m s<sup>−1</sup></b>.', 'At rest when 12x − 2x² = 0: <b>x = 6 m</b>.') +
        E('A particle moves with acceleration −' + f('8', '(x + 1)²') + ' m s<sup>−2</sup> for x ≥ 0. When t = 0, x = 0 and v = 4 m s<sup>−1</sup>. Find v in terms of x and the time taken to reach x = 3.', '½v² = ∫−8(x + 1)<sup>−2</sup> dx = ' + f('8', 'x + 1') + ' + c. At x = 0, v = 4: 8 = 8 + c, so c = 0.', 'v² = ' + f('16', 'x + 1') + ', so <b>v = ' + f('4', '√(x + 1)') + '</b> (v is positive since the particle starts moving forwards and v never reaches 0).', f('dx', 'dt') + ' = 4(x + 1)<sup>−1/2</sup>, so ∫(x + 1)<sup>1/2</sup> dx = ∫4 dt, so ' + f('2', '3') + '(x + 1)<sup>3/2</sup> = 4t + k. At t = 0, x = 0: k = ' + f('2', '3') + '.', 'At x = 3: ' + f('2', '3') + ' × 8 = 4t + ' + f('2', '3') + ', so 4t = ' + f('14', '3') + ' and <b>t = ' + f('7', '6') + ' s</b>.') +
        TP('Decide the form of a before you start: “a in terms of t” means dv/dt; “a in terms of x” means v dv/dx. Writing the wrong one wastes the whole question.') +
        TR('When you integrate v dv/dx you get ½v², not v². Forgetting the ½ makes every later speed wrong by a factor of √2.'))
    ] },

    { g: 'M3 · WME03', n: 'Elastic strings and springs', s: [
      S('M3.2.1 Hooke’s law', [
        '<b>Hooke’s law</b>: T = ' + f('λx', 'l') + ', where λ is the <b>modulus of elasticity</b> (in newtons), x is the extension and l is the <b>natural length</b>.',
        'An elastic <b>string</b> can only pull: it has tension when stretched and is <b>slack</b> (T = 0) when shorter than its natural length.',
        'A <b>spring</b> can be stretched (tension) or <b>compressed</b> (thrust). The same formula gives the thrust, with x as the compression.',
        'In <b>equilibrium</b>, resolve forces as usual, with T from Hooke’s law.',
        'λ is the tension needed to double the length of the string.'
      ],
        figEl +
        E('A particle of mass 1.5 kg hangs in equilibrium from a light elastic string of natural length 2 m and modulus of elasticity 40 N. Find the extension.', 'T = mg: ' + f('40x', '2') + ' = 1.5 × 9.8 = 14.7, so <b>x = 0.735 m</b> (0.74 m).') +
        E('A light spring of natural length 0.5 m and modulus 30 N stands vertically on a table. A particle of mass 0.6 kg rests on top of it. Find the length of the spring.', 'Thrust = weight: ' + f('30x', '0.5') + ' = 0.6 × 9.8 = 5.88, so x = 0.098 m (compression).', 'Length = 0.5 − 0.098 = <b>0.40 m</b>.') +
        E('A and B are fixed points 3 m apart on a smooth horizontal table. A particle P is attached to A by an elastic string of natural length 1 m and modulus 20 N, and to B by an elastic string of natural length 1 m and modulus 30 N. P rests in equilibrium between A and B. Find the distance AP.', 'Let the extensions be x<sub>1</sub> (string AP) and x<sub>2</sub> (string BP). Total length: 1 + x<sub>1</sub> + 1 + x<sub>2</sub> = 3, so x<sub>1</sub> + x<sub>2</sub> = 1.', 'Equal tensions: 20x<sub>1</sub> = 30x<sub>2</sub>.', 'So x<sub>1</sub> = 0.6 and x<sub>2</sub> = 0.4. <b>AP = 1.6 m</b>, and each tension is 12 N.') +
        E('A particle of mass 0.5 kg hangs from a fixed point by an elastic string of natural length 1.2 m and modulus 24.5 N. A horizontal force holds it in equilibrium with the string at 60° to the downward vertical. Find the length of the string.', 'Vertically: T cos 60° = 0.5 × 9.8 = 4.9, so T = 9.8 N.', f('24.5x', '1.2') + ' = 9.8, so x = 0.48 m. Length = <b>1.68 m</b>.') +
        TP('Write down the natural length, extension and total length for each string separately. Many errors come from using the total length in place of the extension.') +
        TR('λ is not the same as the spring constant k used in physics. Here T = λx/l, so the natural length must be included.')),

      S('M3.2.2 Elastic potential energy and energy problems', [
        '<b>Elastic potential energy</b> stored in a stretched string or a stretched or compressed spring: <b>EPE = ' + f('λx²', '2l') + '</b>.',
        'It equals the work done in stretching: the area under the tension–extension graph.',
        '<b>Conservation of energy</b>: KE + gravitational PE + EPE is constant when no other forces do work.',
        'With friction or resistance: energy lost = work done against the resistance.',
        'At the <b>extreme positions</b> (greatest extension or compression) the speed is zero.',
        'The <b>greatest speed</b> occurs at the equilibrium position, where the acceleration is zero.'
      ],
        H('Deriving the EPE formula') + p('The tension is not constant, so work done = ∫T dx = ∫' + f('λx', 'l') + ' dx from 0 to x = ' + f('λx²', '2l') + '. You may be asked to show this.') +
        H('Method for energy problems') + '<ol><li>Choose two positions: usually the start and the position you are asked about.</li><li>For each position write the KE, the gravitational PE (relative to a fixed level) and the EPE.</li><li>Check whether a string is slack: if so its EPE is zero.</li><li>Set the totals equal, adjusting for any work done against friction.</li></ol>' +
        E('A particle of mass 0.5 kg is attached to one end of a light elastic string of natural length 1 m and modulus 19.6 N. The other end is fixed at O. The particle is released from rest at O. Find the greatest distance below O that it reaches.', 'Let the greatest depth be d. Then the extension is d − 1 and the speed is zero at both ends.', 'PE lost = EPE gained: 0.5 × 9.8 × d = ' + f('19.6(d − 1)²', '2 × 1') + ', so 4.9d = 9.8(d − 1)².', 'd = 2(d − 1)², so 2d² − 5d + 2 = 0, so (2d − 1)(d − 2) = 0.', 'd = ½ is impossible (the string would be slack), so <b>d = 2 m</b>.') +
        E('For the same particle, find its greatest speed during the fall.', 'Greatest speed is at the equilibrium position: ' + f('19.6e', '1') + ' = 4.9, so e = 0.25 m, at depth 1.25 m.', 'Energy: ½(0.5)v² = 4.9 × 1.25 − ' + f('19.6 × 0.25²', '2') + ' = 6.125 − 0.6125 = 5.5125.', 'v² = 22.05, so <b>v = 4.7 m s<sup>−1</sup></b>.') +
        E('A block of mass 2 kg rests on a rough horizontal table (μ = 0.25) and is attached to a horizontal spring of natural length 0.8 m and modulus 50 N, whose other end is fixed. The spring is compressed by 0.4 m and the block is released. Find the speed of the block when the spring reaches its natural length.', 'Initial EPE = ' + f('50 × 0.4²', '2 × 0.8') + ' = 5 J.', 'Friction = 0.25 × 2 × 9.8 = 4.9 N. Work against friction = 4.9 × 0.4 = 1.96 J.', '½(2)v² = 5 − 1.96 = 3.04, so <b>v = 1.7 m s<sup>−1</sup></b> (1.74).') +
        TP('Take the lowest point (or the starting point) as the zero level for gravitational PE, and say so. Then each energy term has a clear sign.') +
        TR('The EPE depends on the <b>extension squared</b>. If the extension doubles, the EPE is four times as large. Using the total length instead of the extension is a frequent error.'))
    ] },

    { g: 'M3 · WME03', n: 'Further dynamics', s: [
      S('M3.3.1 Variable forces and Newton’s law of gravitation', [
        'With a variable force, F = ma becomes a <b>differential equation</b>: F = m' + f('dv', 'dt') + ' or F = mv' + f('dv', 'dx') + '.',
        '<b>Impulse</b> of a variable force = ∫F dt = change in momentum.',
        '<b>Work done</b> by a variable force = ∫F dx = change in kinetic energy.',
        '<b>Newton’s law of gravitation</b>: the force on a particle at distance x from the centre of the Earth is F = ' + f('k', 'x²') + ', directed towards the centre (an inverse square law).',
        'At the surface (x = R) the force is mg, so k = mgR² and the acceleration at distance x is ' + f('gR²', 'x²') + ' towards the centre.',
        'Use this law, not constant g, when the distances are comparable with the radius of the Earth.'
      ],
        E('A particle of mass 0.5 kg starts from rest and is acted on by a force F = (6t + 2) N for 3 seconds. Find its final speed.', 'Impulse = ∫(6t + 2) dt from 0 to 3 = [3t² + 2t] = 27 + 6 = 33 N s.', '0.5v = 33, so <b>v = 66 m s<sup>−1</sup></b>.') +
        E('A particle of mass 2 kg starts from rest at x = 0 and moves along the x-axis under a force F = (12 − 3x²) N. Find its speed at x = 2.', 'Work done = ∫(12 − 3x²) dx from 0 to 2 = [12x − x³] = 24 − 8 = 16 J.', '½(2)v² = 16, so <b>v = 4 m s<sup>−1</sup></b>.') +
        H('Motion under gravity far from the Earth') + p('Take x as the distance from the centre of the Earth, measured outwards. The acceleration is −' + f('gR²', 'x²') + '. So v' + f('dv', 'dx') + ' = −' + f('gR²', 'x²') + ', which integrates to ½v² = ' + f('gR²', 'x') + ' + c.') +
        E('A rocket is fired vertically upwards from the surface of the Earth with speed U. Ignoring air resistance, show that it reaches a distance ' + f('2gR²', '2gR − U²') + ' from the centre of the Earth, where R is the radius of the Earth.', '½v² = ' + f('gR²', 'x') + ' + c. At x = R, v = U: ½U² = gR + c, so c = ½U² − gR.', 'At the highest point v = 0: 0 = ' + f('gR²', 'x') + ' + ½U² − gR, so ' + f('gR²', 'x') + ' = gR − ½U².', 'x = ' + f('gR²', 'gR − ½U²') + ' = <b>' + f('2gR²', '2gR − U²') + '</b>, as required.') +
        E('Taking R = 6.4 × 10<sup>6</sup> m and g = 9.8 m s<sup>−2</sup>, find the greatest height above the surface reached when U = 4000 m s<sup>−1</sup>, and the least value of U for which the rocket never returns.', '2gR = 2 × 9.8 × 6.4 × 10<sup>6</sup> = 1.2544 × 10<sup>8</sup>. U² = 1.6 × 10<sup>7</sup>.', 'x = R × ' + f('1.2544 × 10<sup>8</sup>', '1.0944 × 10<sup>8</sup>') + ' = 1.1462R. Height = 0.1462R = <b>9.4 × 10<sup>5</sup> m</b> (about 940 km).', 'The rocket escapes if the denominator is zero or negative: U² ≥ 2gR, so U ≥ √(1.2544 × 10<sup>8</sup>) = <b>1.1 × 10<sup>4</sup> m s<sup>−1</sup></b> (11.2 km s<sup>−1</sup>).') +
        TP('In gravitation questions, measure x from the <b>centre</b> of the Earth. A height h above the surface is x = R + h.') +
        TR('Using mgh for potential energy is only valid near the surface. For large distances you must integrate the inverse square force.')),

      S('M3.3.2 Simple harmonic motion', [
        '<b>Simple harmonic motion (SHM)</b>: the acceleration is proportional to the displacement from a fixed point and directed <b>towards</b> that point: <b>ẍ = −ω²x</b>.',
        '<b>Period</b> T = ' + f('2π', 'ω') + '. <b>Amplitude</b> a = the greatest displacement from the centre.',
        '<b>v² = ω²(a² − x²)</b>. Greatest speed = aω (at the centre). Greatest acceleration = aω² (at the ends).',
        'Timed from the <b>centre</b>: x = a sin ωt. Timed from an <b>end</b>: x = a cos ωt.',
        'To show that a motion is SHM, obtain an equation of the form ẍ = −ω²x.',
        'Angles ωt are in <b>radians</b>.'
      ],
        figSHM + H('Deriving v² = ω²(a² − x²)') + p('Write ẍ as v' + f('dv', 'dx') + '. Then v' + f('dv', 'dx') + ' = −ω²x, so ½v² = −½ω²x² + c. At the end of the motion x = a and v = 0, so c = ½ω²a². Hence v² = ω²(a² − x²).') +
        H('Time between two positions') + p('Use x = a sin ωt, which measures time from the centre. Find the time for each position and subtract. If the particle starts from an end, x = a cos ωt is more convenient. Sketch the motion on a line to see which way the particle is moving.') +
        E('A particle moves with SHM of amplitude 0.5 m and period π seconds. Find its greatest speed, its speed when it is 0.3 m from the centre, and the time it takes to move from the centre to a point 0.25 m from the centre.', 'ω = ' + f('2π', 'π') + ' = 2. Greatest speed = aω = <b>1 m s<sup>−1</sup></b>.', 'v² = 4(0.25 − 0.09) = 0.64, so <b>v = 0.8 m s<sup>−1</sup></b>.', '0.25 = 0.5 sin 2t, so sin 2t = 0.5, 2t = ' + f('π', '6') + ' and <b>t = ' + f('π', '12') + ' = 0.262 s</b>.') +
        E('A particle moving with SHM has speed 4 m s<sup>−1</sup> when it is 3 m from the centre and speed 3 m s<sup>−1</sup> when it is 4 m from the centre. Find the amplitude and the period, and the time taken to travel directly from the first point to the second.', '16 = ω²(a² − 9) and 9 = ω²(a² − 16). Subtract: 7 = 7ω², so ω = 1.', 'Then a² − 9 = 16, so <b>a = 5 m</b>. Period = <b>2π s</b>.', 'x = 5 sin t: t<sub>1</sub> = arcsin 0.6 = 0.6435, t<sub>2</sub> = arcsin 0.8 = 0.9273. Time = <b>0.284 s</b>.') +
        E('The depth of water in a harbour varies with SHM between 4 m at low tide and 10 m at high tide, with period 12 hours. A ship needs a depth of at least 8.5 m. For how long in each cycle can it enter?', 'Centre = 7 m, amplitude a = 3 m, ω = ' + f('2π', '12') + ' = ' + f('π', '6') + ' per hour.', 'Measuring t from low tide: depth = 7 − 3 cos(' + f('πt', '6') + ').', 'Depth ≥ 8.5 when cos(' + f('πt', '6') + ') ≤ −0.5, that is ' + f('2π', '3') + ' ≤ ' + f('πt', '6') + ' ≤ ' + f('4π', '3') + ', so 4 ≤ t ≤ 8.', 'The ship can enter for <b>4 hours</b> in each cycle.') +
        TP('Start every SHM question by writing down a, ω and the position of the centre. Almost every formula needs these three facts.') +
        TR('In v² = ω²(a² − x²), x is the distance from the <b>centre of oscillation</b>, not from a fixed end of a string or from the starting point.')),

      S('M3.3.3 Simple harmonic motion with springs and elastic strings', [
        'A particle on a spring or stretched elastic string moves with SHM about its <b>equilibrium position</b>.',
        'Measure the displacement x from the <b>equilibrium position</b>, then use F = ma.',
        'For a single string or spring of modulus λ and natural length l: <b>ω² = ' + f('λ', 'ml') + '</b>, so the period is 2π√(' + f('ml', 'λ') + ').',
        'This result is the same for horizontal and vertical motion, but it must be <b>proved</b> each time from F = ma.',
        'With an elastic <b>string</b>, the motion is SHM only while the string is <b>taut</b>. If the amplitude is greater than the equilibrium extension e, the string goes slack and the particle then moves freely under gravity.',
        'With a spring the motion is SHM throughout.'
      ],
        H('Proof for vertical motion') + p('Let e be the extension in equilibrium, so ' + f('λe', 'l') + ' = mg. When the particle is a distance x below the equilibrium position, the extension is e + x and the tension is ' + f('λ(e + x)', 'l') + '. Taking downwards as positive: mẍ = mg − ' + f('λ(e + x)', 'l') + ' = mg − ' + f('λe', 'l') + ' − ' + f('λx', 'l') + ' = −' + f('λx', 'l') + '. So ẍ = −' + f('λ', 'ml') + 'x, which is SHM with ω² = ' + f('λ', 'ml') + '.') +
        E('A particle of mass 0.4 kg lies on a smooth horizontal table and is attached to a fixed point by a light spring of natural length 0.5 m and modulus 10 N. It is pulled 0.1 m from its equilibrium position and released. Show that the motion is SHM and find the period and the greatest speed.', 'At displacement x the tension (or thrust) is ' + f('10x', '0.5') + ' = 20x towards the equilibrium position.', '0.4ẍ = −20x, so ẍ = −50x. This is SHM with ω² = 50.', 'Period = ' + f('2π', '√50') + ' = <b>0.89 s</b>. Greatest speed = aω = 0.1 × 7.07 = <b>0.71 m s<sup>−1</sup></b>.') +
        E('A particle of mass 0.5 kg hangs in equilibrium from an elastic string of natural length 1 m and modulus 19.6 N. It is pulled down a further 0.1 m and released. Find the period and the greatest speed.', 'Equilibrium: 19.6e = 0.5 × 9.8, so e = 0.25 m.', 'From the proof above, ẍ = −' + f('19.6', '0.5 × 1') + 'x = −39.2x, so ω = 6.26.', 'The amplitude 0.1 m is less than e, so the string stays taut and the motion is complete SHM.', 'Period = ' + f('2π', '6.26') + ' = <b>1.0 s</b>. Greatest speed = 0.1 × 6.26 = <b>0.63 m s<sup>−1</sup></b>.') +
        E('The same particle is instead pulled down 0.4 m below the equilibrium position and released. Find the speed of the particle when the string becomes slack, and the time taken to reach that point.', 'The string becomes slack when the particle is 0.25 m <b>above</b> the equilibrium position, that is x = −0.25, with a = 0.4.', 'v² = 39.2(0.4² − 0.25²) = 39.2 × 0.0975 = 3.822, so <b>v = 2.0 m s<sup>−1</sup></b> (1.95).', 'Starting from the lowest point, x = 0.4 cos ωt. −0.25 = 0.4 cos ωt gives ωt = arccos(−0.625) = 2.246.', 't = ' + f('2.246', '6.26') + ' = <b>0.36 s</b>. After this the particle moves freely under gravity until the string becomes taut again.') +
        TP('Always find the equilibrium extension e first. Then compare the amplitude with e to decide whether a string goes slack.') +
        TR('Do not measure x from the natural length when proving SHM. The equation only takes the form ẍ = −ω²x if x is measured from the equilibrium position.'))
    ] },

    { g: 'M3 · WME03', n: 'Motion in a circle', s: [
      S('M3.4.1 Motion in a horizontal circle', [
        '<b>Angular speed</b> ω is measured in rad s<sup>−1</sup>. <b>v = rω</b>.',
        'A particle moving in a circle at constant speed has acceleration <b>rω² = ' + f('v²', 'r') + ' towards the centre</b>.',
        'So the resultant force towards the centre is <b>mrω² = ' + f('mv²', 'r') + '</b>. This is not an extra force: it is provided by tension, friction, a normal reaction or a combination.',
        'Method: resolve <b>vertically</b> (forces balance) and apply <b>F = ma horizontally</b> towards the centre.',
        '<b>Conical pendulum</b>: T cos θ = mg and T sin θ = mrω², with r = l sin θ.',
        'One revolution = 2π radians; period = ' + f('2π', 'ω') + '.'
      ],
        figCon +
        E('A particle of mass 0.3 kg moves in a horizontal circle on a smooth table at the end of a string of length 0.8 m, making 2 revolutions per second. Find the tension.', 'ω = 2 × 2π = 4π rad s<sup>−1</sup>.', 'T = mrω² = 0.3 × 0.8 × (4π)² = <b>37.9 N</b>.') +
        E('A coin rests on a rough horizontal turntable 0.15 m from the centre. The coefficient of friction is 0.4. Find the greatest angular speed for which the coin does not slide.', 'R = mg. Friction provides the force towards the centre: F = mrω² ≤ μmg.', 'ω² ≤ ' + f('0.4 × 9.8', '0.15') + ' = 26.13, so the greatest value is <b>ω = 5.1 rad s<sup>−1</sup></b>. The mass cancels.') +
        E('A conical pendulum has a string of length 0.5 m and a bob of mass 0.2 kg. The string makes an angle of 30° with the vertical. Find the tension, the angular speed and the period.', 'Vertically: T cos 30° = 0.2 × 9.8, so <b>T = 2.26 N</b>.', 'Horizontally: T sin 30° = m(l sin 30°)ω², so T = mlω² and ω² = ' + f('2.263', '0.2 × 0.5') + ' = 22.63.', '<b>ω = 4.76 rad s<sup>−1</sup></b>. Period = ' + f('2π', '4.76') + ' = <b>1.32 s</b>.') +
        E('A car travels round a bend of radius 80 m on a road banked at 15° to the horizontal. Find the speed at which there is no sideways friction. If the coefficient of friction is 0.3, find the greatest speed at which the car can take the bend without slipping.', 'No friction: R cos 15° = mg and R sin 15° = ' + f('mv²', 'r') + '. Divide: tan 15° = ' + f('v²', 'rg') + ', so v² = 80 × 9.8 × tan 15° = 210.1 and <b>v = 14.5 m s<sup>−1</sup></b>.', 'At the greatest speed the car is about to slip up the slope, so friction μR acts down the slope.', 'Vertically: R cos 15° − 0.3R sin 15° = mg. Horizontally: R sin 15° + 0.3R cos 15° = ' + f('mv²', '80') + '.', 'Divide: ' + f('v²', '784') + ' = ' + f('0.2588 + 0.2898', '0.9659 − 0.0776') + ' = 0.6176, so v² = 484.2 and <b>v = 22 m s<sup>−1</sup></b>.') +
        TP('Never resolve along the string or along the slope for circular motion. The acceleration is horizontal, so resolve horizontally and vertically.') +
        TR('Do not add a separate “centrifugal force” to the diagram. Draw only the real forces, then set their resultant towards the centre equal to mrω².')),

      S('M3.4.2 Motion in a vertical circle', [
        'In a vertical circle the <b>speed changes</b>, because gravity does work.',
        'Step 1: <b>conservation of energy</b> gives the speed at any point: ½mv² = ½mu² − mgh.',
        'Step 2: <b>F = ma towards the centre</b>: resultant force towards the centre = ' + f('mv²', 'r') + '.',
        'A particle on a <b>string</b> (or on the inside of a surface) completes the circle only if the tension (or reaction) is ≥ 0 at the <b>top</b>: from the lowest point, u² ≥ 5gl.',
        'A particle on a <b>rod</b> (or a bead on a wire) only needs v ≥ 0 at the top: u² ≥ 4gl.',
        'A string becomes <b>slack</b> when T = 0; a particle <b>leaves a surface</b> when R = 0. It then moves as a projectile.'
      ],
        figVC + H('General result for a string') + p('A particle of mass m on a string of length l is projected horizontally with speed u from the lowest point. When the string makes angle θ with the downward vertical, the particle has risen l(1 − cos θ). Energy: v² = u² − 2gl(1 − cos θ). Towards the centre: T − mg cos θ = ' + f('mv²', 'l') + '. So T = ' + f('mu²', 'l') + ' − 2mg + 3mg cos θ. At the top θ = 180°, T = ' + f('mu²', 'l') + ' − 5mg, which is ≥ 0 when u² ≥ 5gl.') +
        E('A particle of mass 0.2 kg is attached to a string of length 0.5 m and projected horizontally from the lowest point with speed 6 m s<sup>−1</sup>. Show that it makes complete circles and find the tension at the highest and lowest points.', '5gl = 5 × 9.8 × 0.5 = 24.5 and u² = 36 ≥ 24.5, so <b>complete circles occur</b>.', 'Lowest point: T − mg = ' + f('mu²', 'l') + ', so T = 1.96 + ' + f('0.2 × 36', '0.5') + ' = <b>16.4 N</b>.', 'Highest point: v² = 36 − 4 × 9.8 × 0.5 = 16.4. T + mg = ' + f('0.2 × 16.4', '0.5') + ' = 6.56, so T = <b>4.6 N</b>.') +
        E('The same particle is projected from the lowest point with speed 4 m s<sup>−1</sup>. Find the angle the string makes with the downward vertical when it becomes slack.', 'T = ' + f('mu²', 'l') + ' − 2mg + 3mg cos θ = 0.', f('16', '0.5') + ' − 19.6 + 29.4 cos θ = 0, so cos θ = −' + f('12.4', '29.4') + ' = −0.4218.', '<b>θ = 115°</b>. The particle is above the level of the centre and then moves as a projectile.') +
        E('A particle is placed on the top of a smooth fixed sphere of radius a and slightly displaced. Find the angle between the radius to the particle and the upward vertical when the particle leaves the surface.', 'When the radius makes angle θ with the upward vertical, the particle has fallen a(1 − cos θ): v² = 2ga(1 − cos θ).', 'Towards the centre: mg cos θ − R = ' + f('mv²', 'a') + ' = 2mg(1 − cos θ), so R = mg(3 cos θ − 2).', 'R = 0 when cos θ = ' + f('2', '3') + ', so <b>θ = 48.2°</b>.') +
        TP('State clearly which condition you are using: “string taut, so T ≥ 0 at the top” or “rod, so v ≥ 0 at the top”. The two give different answers.') +
        TR('Do not assume the speed is zero at the top for a particle on a string. If v were zero there, the string would already have gone slack earlier.'))
    ] },

    { g: 'M3 · WME03', n: 'Statics of rigid bodies', s: [
      S('M3.5.1 Centres of mass by integration', [
        'Uniform <b>lamina</b> under y = f(x) from x = a to x = b: <b>x̄ = ' + f('∫xy dx', '∫y dx') + '</b> and <b>ȳ = ' + f('∫½y² dx', '∫y dx') + '</b>.',
        'Uniform <b>solid of revolution</b> about the x-axis: <b>x̄ = ' + f('∫πxy² dx', '∫πy² dx') + '</b>, and ȳ = 0 by symmetry.',
        'Standard results (in the formula booklet): solid <b>hemisphere</b> ' + f('3r', '8') + ' from the centre; <b>hemispherical shell</b> ' + f('r', '2') + ' from the centre.',
        'Solid <b>cone</b> or pyramid: ' + f('h', '4') + ' above the base (¾h from the vertex). <b>Conical shell</b>: ' + f('h', '3') + ' above the base.',
        '<b>Composite bodies</b>: use x̄ = ' + f('Σmx', 'Σm') + ' with mass proportional to volume (or to surface area for shells).',
        'A removed part counts as negative mass.'
      ],
        figStrip + H('Where the formulas come from') + p('Cut the lamina into thin strips of width δx. A strip at position x has area yδx and its own centre of mass at (x, ½y). Taking moments about the y-axis and the x-axis and letting δx → 0 gives the two integrals. For a solid of revolution the slices are discs of volume πy²δx with centre at distance x.') +
        E('A uniform lamina is bounded by the curve y = x², the x-axis and the line x = 2. Find its centre of mass.', 'Area = ∫x² dx from 0 to 2 = ' + f('8', '3') + '.', '∫xy dx = ∫x³ dx = [¼x<sup>4</sup>] = 4, so x̄ = 4 ÷ ' + f('8', '3') + ' = <b>1.5</b>.', '∫½y² dx = ∫½x<sup>4</sup> dx = [' + f('1', '10') + 'x<sup>5</sup>] = 3.2, so ȳ = 3.2 ÷ ' + f('8', '3') + ' = <b>1.2</b>.') +
        E('Show by integration that the centre of mass of a uniform solid cone of height h is ¾h from the vertex.', 'Put the vertex at the origin with the axis along the x-axis. The cone is formed by rotating y = ' + f('rx', 'h') + ' for 0 ≤ x ≤ h.', '∫xy² dx = ' + f('r²', 'h²') + '∫x³ dx = ' + f('r²', 'h²') + ' × ' + f('h<sup>4</sup>', '4') + '. ∫y² dx = ' + f('r²', 'h²') + ' × ' + f('h³', '3') + '.', 'x̄ = ' + f('h<sup>4</sup>/4', 'h³/3') + ' = <b>¾h</b>.') +
        E('Show that the centre of mass of a uniform solid hemisphere of radius r is ' + f('3r', '8') + ' from its plane face.', 'Rotate y² = r² − x² for 0 ≤ x ≤ r about the x-axis.', '∫x(r² − x²) dx = [½r²x² − ¼x<sup>4</sup>] = ¼r<sup>4</sup>. ∫(r² − x²) dx = [r²x − ' + f('1', '3') + 'x³] = ' + f('2', '3') + 'r³.', 'x̄ = ¼r<sup>4</sup> ÷ ' + f('2', '3') + 'r³ = <b>' + f('3r', '8') + '</b>.') +
        E('A uniform solid is made by joining a cone of base radius 3 cm and height 8 cm to a hemisphere of radius 3 cm, so that their circular faces coincide. Find the distance of the centre of mass from the common face.', 'Cone: volume ' + f('1', '3') + 'π(9)(8) = 24π, centre of mass 2 cm from the face (on the cone side).', 'Hemisphere: volume ' + f('2', '3') + 'π(27) = 18π, centre of mass ' + f('9', '8') + ' = 1.125 cm from the face (on the other side).', 'Taking the cone side as positive: x̄ = ' + f('24π(2) − 18π(1.125)', '42π') + ' = ' + f('27.75', '42') + ' = <b>0.66 cm</b>, inside the cone.') +
        TP('For composite solids, make a table with columns: volume, distance of centre of mass from a chosen point, and their product. Cancel π and common factors before calculating.') +
        TR('The centre of mass of a cone is h/4 from the <b>base</b>, not from the vertex. Check which end the distance is measured from.')),

      S('M3.5.2 Rigid bodies in equilibrium: suspension, toppling and sliding', [
        'A body <b>suspended freely</b> from a point hangs with its centre of mass G vertically below that point.',
        'A body resting on a plane is stable while the <b>vertical through G passes inside the base</b>.',
        'On a rough plane inclined at θ, a body <b>slides</b> when tan θ &gt; μ.',
        'It <b>topples</b> when G is vertically above the lowest edge of the base: tan θ = ' + f('horizontal distance of G from that edge when upright', 'height of G above the base') + '.',
        'Compare the two critical angles: the <b>smaller</b> one happens first.',
        'When a horizontal force pushes a body, take moments about the edge it would turn about.'
      ],
        figCone +
        E('A uniform solid cone of base radius 3 cm and height 8 cm stands with its base on a rough plane. The plane is slowly tilted. The coefficient of friction is 0.8. Determine whether the cone slides or topples first.', 'G is ' + f('8', '4') + ' = 2 cm above the base on the axis. Toppling: tan θ = ' + f('3', '2') + ', so θ = 56.3°.', 'Sliding: tan θ = 0.8, so θ = 38.7°.', 'The sliding angle is smaller, so <b>the cone slides first</b>, when the plane is at 38.7°.') +
        E('The composite solid of section M3.5.1 (cone on hemisphere) is suspended freely from a point on the rim of the common circular face. Find the angle between the axis of the solid and the vertical.', 'G is on the axis, 0.661 cm from the centre of the common face. The point of suspension is 3 cm from the axis.', 'The line from the suspension point to G is vertical. tan α = ' + f('3', '0.661') + ', so the axis makes an angle of <b>77.6°</b> with the vertical.') +
        E('A uniform solid cylinder of radius 4 cm and height 20 cm stands on a rough horizontal floor. A horizontal force P is applied at the top edge. The weight of the cylinder is 30 N and μ = 0.5. Show that the cylinder topples before it slides, and find the value of P at which it topples.', 'Sliding would need P = μR = 0.5 × 30 = 15 N.', 'Toppling about the lower edge on the far side: moments give P × 20 = 30 × 4, so P = 6 N.', 'Since 6 &lt; 15, <b>the cylinder topples first, when P = 6 N</b>.') +
        E('A uniform solid hemisphere of radius r rests with its plane face on a rough inclined plane and does not slide. Find the greatest possible angle of the plane.', 'G is ' + f('3r', '8') + ' above the plane face. Toppling when tan θ = r ÷ ' + f('3r', '8') + ' = ' + f('8', '3') + '.', '<b>θ = 69.4°</b>.') +
        TP('Draw the body in its tilted or hanging position with G marked and a vertical line through it. The right-angled triangle you need then becomes obvious.') +
        TR('Toppling does not depend on the weight or on μ, and sliding does not depend on the shape. Treat the two conditions separately and then compare.'))
    ] }
  ]);
})();
