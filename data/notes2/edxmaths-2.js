/* EduVerse — Edexcel IAL Mathematics detailed notes, part 2 (P2 WMA12). Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var S = function (t, k, b) { return { t: t, b: '<ul><li>' + k.join('</li><li>') + '</li></ul>' + b }; };
  var E = function () { return ex('<p>' + [].slice.call(arguments).join('</p><p>') + '</p>'); };
  var TP = function (s) { return tip('<p>' + s + '</p>'); }, TR = function (s) { return trap('<p>' + s + '</p>'); };
  var H = function (s) { return '<h4>' + s + '</h4>'; }, p = function (s) { return '<p>' + s + '</p>'; };
  var pts = function (fn, a, b, ox, oy, sx, sy) { var d = '', i, x; for (i = 0; i <= 40; i++) { x = a + (b - a) * i / 40; d += (i ? 'L' : 'M') + (ox + x * sx).toFixed(1) + ' ' + (oy - fn(x) * sy).toFixed(1); } return d; };

  var figCirc = fig(340, 210, AX(40, 180, 20, 325, 12, 200) + C(170, 100, 60, 'g') + D(170, 100, 'g') + T(164, 116, '(a, b)', 'end', 'sm') + L(170, 100, 218, 64) + T(186, 76, 'r', 'middle') + L(182, 16, 278, 144, 'b') + D(218, 64) + T(284, 140, 'tangent', 'start', 'b') + P('M210.8 69.4 L216.2 76.6 L223.4 71.2', 'd') + T(226, 58, 'P', 'start'),
    'Circle (x − a)² + (y − b)² = r². The tangent at P is perpendicular to the radius through P.');
  var figChord = fig(340, 210, C(170, 105, 80, 'g') + L(106, 153, 234, 153, 'b') + L(170, 105, 170, 153, 'd dash') + L(170, 105, 234, 153) + D(170, 105, 'g') + D(170, 153) + T(170, 96, 'O', 'middle') + T(98, 158, 'A', 'end') + T(242, 158, 'B', 'start') + T(170, 170, 'M', 'middle') + T(164, 134, 'd', 'end', 'sm') + T(210, 124, 'r', 'start', 'sm') + P('M170 145 L178 145 L178 153', 'd'),
    'The perpendicular from the centre to a chord bisects the chord: r² = d² + (½AB)².');
  var figExp = fig(370, 235, AX(120, 150, 15, 355, 10, 228) + plot(function (x) { return Math.pow(2, x); }, -3.2, 2.1, 120, 150, 32, 32, 'g') + plot(function (x) { return Math.log(x) / Math.LN2; }, 0.25, 6.6, 120, 150, 32, 32, 'b') + L(72, 198, 250, 20, 'd dash') +
    D(120, 118, 'g') + D(152, 150, 'b') + T(112, 114, '1', 'end', 'sm') + T(154, 166, '1', 'start', 'sm') + T(30, 128, 'y = a<tspan baseline-shift="super" font-size="9">x</tspan>', 'start', 'g') + T(300, 84, 'y = log<tspan baseline-shift="sub" font-size="9">a</tspan> x', 'start', 'b') + T(256, 22, 'y = x', 'start', 'sm'),
    'For a &gt; 1: y = aˣ passes through (0, 1); y = logₐ x is its reflection in y = x and passes through (1, 0).');
  var figSinSol = fig(410, 200, AX(40, 100, 20, 402, 12, 192, 'x°', 'y') + plot(function (x) { return Math.sin(x * Math.PI / 180); }, 0, 360, 40, 100, 0.9, 62, 'g') + L(40, 75.2, 380, 75.2, 'b dash') + D(61.2, 75.2) + D(180.8, 75.2) + L(61.2, 75.2, 61.2, 100, 'd dash') + L(180.8, 75.2, 180.8, 100, 'd dash') +
    T(61, 116, 'α', 'middle', 'sm') + T(181, 116, '180 − α', 'middle', 'sm') + T(364, 116, '360', 'middle', 'sm') + T(376, 68, 'y = k', 'end', 'b') + T(120, 28, 'y = sin x', 'start', 'g'),
    'sin x = k has two solutions in each 360°: the principal value α and 180° − α.');
  var cub = function (x) { return x * x * x - 3 * x * x - 9 * x + 2; };
  var figStat = fig(380, 205, AX(140, 95, 20, 365, 10, 198) + plot(cub, -2.6, 5.2, 140, 95, 38, 3, 'g') + D(102, 74) + D(254, 170) + L(72, 74, 132, 74, 'b') + L(224, 170, 284, 170, 'b') + T(92, 62, 'max (−1, 7)', 'middle', 'sm') + T(254, 188, 'min (3, −25)', 'middle', 'sm') + T(200, 132, 'decreasing', 'start', 'b') + T(316, 50, 'increasing', 'end', 'b'),
    'At a stationary point the tangent is horizontal, so dy/dx = 0.');
  var par = function (x) { return x * x - 4; };
  var figBetween = fig(360, 205, AX(160, 110, 20, 345, 8, 198) + P(pts(par, -2, 3, 160, 110, 40, 12) + ' Z', 'b fillb') + plot(par, -2.6, 3.4, 160, 110, 40, 12, 'g') + L(56, 117.2, 296, 45.2, 'b') + D(80, 110) + D(280, 50) + T(76, 134, '−2', 'middle', 'sm') + T(288, 60, '(3, 5)', 'start', 'sm') + T(60, 50, 'y = x² − 4', 'start', 'g') + T(250, 34, 'y = x + 2', 'end', 'b') + T(196, 100, 'R', 'middle'),
    'Area between a line and a curve = ∫(top − bottom) dx between the x-coordinates of the points of intersection.');
  var tr = function (x) { return Math.sqrt(1 + x * x * x); };
  var figTrap = fig(360, 205, AX(50, 180, 25, 345, 10, 195) + plot(tr, 0, 2.05, 50, 180, 130, 50, 'g') + [0, 0.5, 1, 1.5].map(function (x) { return P('M' + (50 + x * 130) + ' 180 L' + (50 + x * 130) + ' ' + (180 - tr(x) * 50).toFixed(1) + ' L' + (50 + (x + 0.5) * 130) + ' ' + (180 - tr(x + 0.5) * 50).toFixed(1) + ' L' + (50 + (x + 0.5) * 130) + ' 180 Z', 'b fillb'); }).join('') +
    [0, 1, 2, 3, 4].map(function (i) { return T(50 + i * 65, 194, 'y' + '<tspan baseline-shift="sub" font-size="9">' + i + '</tspan>', 'middle', 'sm'); }).join('') + T(82, 150, 'h', 'middle', 'b') + T(200, 40, 'y = f(x)', 'end', 'g'),
    'Trapezium rule with 4 strips (5 ordinates): area ≈ ½h[y₀ + y₄ + 2(y₁ + y₂ + y₃)].');

  N.part('alevel_edx/edx_maths_yma01', 2, [
    { g: 'P2 · WMA12', n: 'Proof', s: [
      S('P2.1.1 Proof by deduction, proof by exhaustion and disproof by counter-example', [
        'A <b>proof</b> is a logical argument that shows a statement is <b>always</b> true. Checking a few examples is not a proof.',
        '<b>Deduction</b>: start from known facts or definitions and use algebra, step by step, to reach the result.',
        '<b>Exhaustion</b>: split the statement into a small number of cases and prove <b>every</b> case.',
        '<b>Counter-example</b>: one example that makes a statement false is enough to <b>disprove</b> it.',
        'Even number: 2n. Odd number: 2n + 1. Consecutive integers: n, n + 1. Multiple of 3: 3n.',
        'Use ≡ for an <b>identity</b>, which is true for all values of the variable.'
      ],
        H('Structure of a proof') + p('State what the letters mean (“let n be an integer”). Write each step clearly. Finish with a conclusion sentence that repeats what was to be proved. In an identity proof, start with one side and change it until it becomes the other side. Do not work on both sides at once.') +
        H('Useful tools') + p('To prove that an expression is always positive, complete the square: a square is never negative. To prove that a number is even, show it has a factor of 2. To prove it is odd, write it as 2 × (integer) + 1. The product of two consecutive integers n(n + 1) is always even, because one of them is even.') +
        E('Prove that (n + 1)³ − n³ is odd for every integer n.', '(n + 1)³ − n³ = n³ + 3n² + 3n + 1 − n³ = 3n² + 3n + 1 = 3n(n + 1) + 1.', 'n and n + 1 are consecutive integers, so one of them is even. So n(n + 1) is even, and 3n(n + 1) is even.', 'An even number plus 1 is odd. So <b>(n + 1)³ − n³ is odd for all integers n</b>.') +
        E('Prove that x² − 6x + 10 &gt; 0 for all real x.', 'x² − 6x + 10 = (x − 3)² − 9 + 10 = (x − 3)² + 1.', '(x − 3)² ≥ 0 for all real x, so (x − 3)² + 1 ≥ 1 &gt; 0. <b>So the expression is always positive.</b>') +
        E('Prove by exhaustion that if n is an integer that is not a multiple of 3, then n² is one more than a multiple of 3.', 'Every integer that is not a multiple of 3 can be written as 3k + 1 or 3k + 2, where k is an integer.', 'Case 1: n = 3k + 1. n² = 9k² + 6k + 1 = 3(3k² + 2k) + 1.', 'Case 2: n = 3k + 2. n² = 9k² + 12k + 4 = 3(3k² + 4k + 1) + 1.', 'In both cases n² is one more than a multiple of 3. These are all the cases, so <b>the statement is proved</b>.') +
        E('Disprove the statement: “if a &gt; b then a² &gt; b²”.', 'Try a = 1 and b = −2. Then a &gt; b is true.', 'But a² = 1 and b² = 4, so a² &gt; b² is false. <b>This counter-example shows the statement is not true.</b>') +
        E('Is n² + n + 41 a prime number for every positive integer n?', 'Try n = 41: 41² + 41 + 41 = 41(41 + 1 + 1) = 41 × 43.', 'This has factors 41 and 43, so it is not prime. <b>The statement is false.</b> (It is true for n = 1 to 39, which shows why examples are not a proof.)') +
        TP('For a counter-example, give the values, do the calculation and write a conclusion. All three parts are needed for full marks.') +
        TR('“It works for n = 1, 2, 3, so it is always true” earns no marks. Also, do not use the same letter for two different numbers: two odd numbers are 2m + 1 and 2n + 1, not both 2n + 1.'))
    ] },

    { g: 'P2 · WMA12', n: 'Algebra and functions', s: [
      S('P2.2.1 Algebraic division', [
        'A polynomial can be divided by (x − a) or (ax + b) by <b>long division</b>, just like numbers.',
        'f(x) = (divisor) × (quotient) + remainder.',
        'If the remainder is 0, the divisor is a <b>factor</b>.',
        'Dividing a cubic by a linear expression gives a <b>quadratic</b> quotient.',
        'If a power of x is missing, write it with coefficient 0 (for example x³ + 0x² − 7x + 6) to keep the columns in line.'
      ],
        H('Long division method') + '<ol><li>Divide the first term of the polynomial by the first term of the divisor. Write the result above.</li><li>Multiply the whole divisor by that result and subtract.</li><li>Bring down the next term and repeat.</li><li>Stop when what is left has a lower degree than the divisor. This is the remainder.</li></ol>' +
        H('Division by comparing coefficients') + p('A second method avoids long division. Write x³ + … = (x − a)(Ax² + Bx + C) + R, expand, and compare the coefficients of each power of x. This is often quicker and is easier to check.') +
        E('Divide 2x³ − 3x² − 11x + 6 by (x − 3).', '2x³ ÷ x = 2x². Multiply: 2x²(x − 3) = 2x³ − 6x². Subtract: 3x². Bring down −11x.', '3x² ÷ x = 3x. Multiply: 3x(x − 3) = 3x² − 9x. Subtract: −2x. Bring down +6.', '−2x ÷ x = −2. Multiply: −2(x − 3) = −2x + 6. Subtract: 0.', 'Quotient <b>2x² + 3x − 2</b>, remainder <b>0</b>. So 2x³ − 3x² − 11x + 6 = (x − 3)(2x² + 3x − 2).') +
        E('Find the quotient and remainder when x³ + 2x² − 5x + 1 is divided by (x − 2).', 'x³ ÷ x = x². Subtract x³ − 2x²: leaves 4x² − 5x.', '4x² ÷ x = 4x. Subtract 4x² − 8x: leaves 3x + 1.', '3x ÷ x = 3. Subtract 3x − 6: leaves 7.', 'Quotient <b>x² + 4x + 3</b>, remainder <b>7</b>. Check: (x − 2)(x² + 4x + 3) + 7 = x³ + 2x² − 5x − 6 + 7. Correct.') +
        E('Use comparison of coefficients to divide x³ − 7x + 6 by (x + 3).', 'Write x³ + 0x² − 7x + 6 = (x + 3)(x² + Bx + C) + R.', 'x² terms: 0 = B + 3, so B = −3. x terms: −7 = C + 3B = C − 9, so C = 2. Constants: 6 = 3C + R = 6 + R, so R = 0.', '<b>x³ − 7x + 6 = (x + 3)(x² − 3x + 2) = (x + 3)(x − 1)(x − 2)</b>.') +
        TP('After dividing, multiply back in your head to check the constant term and the x term. This catches most subtraction errors.') +
        TR('Subtracting a negative term is the main source of error. For example −11x − (−9x) = −2x, not −20x. Write the subtraction line fully instead of doing it in your head.')),

      S('P2.2.2 The factor theorem and the remainder theorem', [
        '<b>Factor theorem</b>: if f(a) = 0 then (x − a) is a factor of f(x), and the reverse is also true.',
        '(ax − b) is a factor if and only if f(' + f('b', 'a') + ') = 0.',
        '<b>Remainder theorem</b>: when f(x) is divided by (x − a), the remainder is f(a).',
        'When f(x) is divided by (ax − b), the remainder is f(' + f('b', 'a') + ').',
        'To factorise a cubic fully: find one factor with the factor theorem, divide to get a quadratic, then factorise the quadratic.',
        'Possible integer roots are factors of the constant term.'
      ],
        H('Why the theorems are true') + p('Division gives f(x) = (x − a)Q(x) + R, where R is a constant. Put x = a: the bracket becomes zero, so f(a) = R. That is the remainder theorem. If R = 0 then f(x) = (x − a)Q(x), so (x − a) is a factor: that is the factor theorem.') +
        H('Which value to substitute') + p('Use the value of x that makes the divisor zero. For (x + 2) use x = −2. For (2x − 1) use x = ½. For (3x + 2) use x = −⅔.') +
        E('Show that (x − 3) is a factor of f(x) = 2x³ − 3x² − 11x + 6 and factorise f(x) completely. Hence solve f(x) = 0.', 'f(3) = 54 − 27 − 33 + 6 = 0, so (x − 3) is a factor.', 'From section P2.2.1, f(x) = (x − 3)(2x² + 3x − 2) = <b>(x − 3)(2x − 1)(x + 2)</b>.', 'f(x) = 0 gives <b>x = 3, x = ½ or x = −2</b>.') +
        E('Find the remainder when f(x) = x³ + 2x² − 5x + 1 is divided by (a) (x − 2), (b) (2x + 1).', '(a) f(2) = 8 + 8 − 10 + 1 = <b>7</b>.', '(b) f(−½) = −' + f('1', '8') + ' + ' + f('1', '2') + ' + ' + f('5', '2') + ' + 1 = <b>' + f('31', '8') + '</b>.') +
        E('f(x) = 2x³ + ax² + bx − 6. Given that (x − 1) is a factor of f(x) and that the remainder when f(x) is divided by (x + 1) is −2, find a and b.', 'f(1) = 0: 2 + a + b − 6 = 0, so a + b = 4.', 'f(−1) = −2: −2 + a − b − 6 = −2, so a − b = 6.', 'Add: 2a = 10, so <b>a = 5 and b = −1</b>.', 'Check: f(x) = 2x³ + 5x² − x − 6 and f(1) = 2 + 5 − 1 − 6 = 0. Correct.') +
        TP('The words “show that” or “use the factor theorem” mean you must write f(a) = … = 0 with the arithmetic shown, and then a conclusion: “so (x − a) is a factor”.') +
        TR('For the factor (x + 2) you substitute x = −2, not +2. For (2x − 1), substituting x = 1 is wrong; use x = ½.'))
    ] },

    { g: 'P2 · WMA12', n: 'Coordinate geometry in the (x, y) plane', s: [
      S('P2.3.1 The equation of a circle', [
        'Circle with centre (a, b) and radius r: <b>(x − a)² + (y − b)² = r²</b>.',
        'Expanded form: x² + y² + 2fx + 2gy + c = 0 has centre (−f, −g) and radius √(f² + g² − c).',
        'To find the centre and radius from the expanded form, <b>complete the square</b> for x and for y.',
        'If AB is a <b>diameter</b>, the centre is the midpoint of AB and the radius is half the length AB.',
        'A point is inside the circle if its distance from the centre is less than r, and outside if it is more than r.'
      ],
        H('Where the equation comes from') + p('A circle is the set of all points at a fixed distance r from the centre (a, b). By the distance formula, a point (x, y) is on the circle when √[(x − a)² + (y − b)²] = r. Squaring gives the equation.') + figCirc +
        E('Find the centre and radius of the circle x² + y² − 6x + 4y − 12 = 0.', '(x² − 6x) + (y² + 4y) = 12.', '(x − 3)² − 9 + (y + 2)² − 4 = 12, so (x − 3)² + (y + 2)² = 25.', 'Centre <b>(3, −2)</b>, radius <b>5</b>.') +
        E('The points A(−1, 4) and B(5, −4) are the ends of a diameter of a circle. Find the equation of the circle.', 'Centre = midpoint = (2, 0).', 'Radius² = (5 − 2)² + (−4 − 0)² = 9 + 16 = 25.', '<b>(x − 2)² + y² = 25</b>.') +
        E('The line y = x − 6 meets the circle (x − 3)² + (y + 2)² = 25 at P and Q. Find the coordinates of P and Q and the exact length of the chord PQ.', 'Substitute y = x − 6: (x − 3)² + (x − 4)² = 25.', 'x² − 6x + 9 + x² − 8x + 16 = 25, so 2x² − 14x = 0, so 2x(x − 7) = 0.', 'x = 0 gives y = −6; x = 7 gives y = 1. So the points are <b>(0, −6) and (7, 1)</b>.', 'PQ = √(7² + 7²) = √98 = <b>7√2</b>.') +
        E('Show that the point (7, 2) lies outside the circle (x − 3)² + (y + 2)² = 25.', 'Distance² from the centre (3, −2) = (7 − 3)² + (2 + 2)² = 32.', '32 &gt; 25, so the distance is greater than the radius. <b>The point is outside the circle.</b>') +
        TP('When a line meets a circle, the discriminant of the resulting quadratic tells you the situation: positive means two points, zero means a tangent, negative means the line misses the circle.') +
        TR('In (x − 3)² + (y + 2)² = 25 the centre is (3, −2): the signs change. And the radius is 5, not 25.')),

      S('P2.3.2 Circle properties: tangents, chords and the angle in a semicircle', [
        'A <b>tangent</b> is perpendicular to the <b>radius</b> at the point of contact.',
        'The <b>perpendicular from the centre to a chord bisects the chord</b>. So the perpendicular bisector of any chord passes through the centre.',
        'The <b>angle in a semicircle is 90°</b>: if AB is a diameter and C is on the circle, angle ACB = 90°.',
        'Reverse: if angle ACB = 90°, then AB is a diameter of the circle through A, B and C.',
        'Length of a tangent from an external point P: √(d² − r²), where d is the distance from P to the centre.'
      ],
        figChord + H('Equation of a tangent: method') + '<ol><li>Find the gradient of the radius from the centre to the point of contact.</li><li>Take the negative reciprocal to get the gradient of the tangent.</li><li>Use y − y<sub>1</sub> = m(x − x<sub>1</sub>) with the point of contact.</li></ol>' +
        H('Finding a circle through three points') + p('Find the perpendicular bisectors of two chords. They meet at the centre. If the three points form a right angle, the method is faster: the side opposite the right angle is a diameter.') +
        E('Find the equation of the tangent to the circle (x − 3)² + (y + 2)² = 25 at the point (6, 2).', 'Check the point: 3² + 4² = 25. It is on the circle.', 'Gradient of radius = ' + f('2 − (−2)', '6 − 3') + ' = ' + f('4', '3') + '. Gradient of tangent = −' + f('3', '4') + '.', 'y − 2 = −' + f('3', '4') + '(x − 6), so 4y − 8 = −3x + 18, so <b>3x + 4y − 26 = 0</b>.') +
        E('A, B and C are the points (0, 2), (8, 6) and (6, 0). Show that angle ACB = 90° and find the equation of the circle through A, B and C.', 'Gradient of CA = ' + f('2 − 0', '0 − 6') + ' = −' + f('1', '3') + '. Gradient of CB = ' + f('6 − 0', '8 − 6') + ' = 3.', 'Product = −1, so CA is perpendicular to CB and angle ACB = 90°.', 'So AB is a diameter. Centre = midpoint of AB = (4, 4). Radius² = (4 − 0)² + (4 − 2)² = 20.', '<b>(x − 4)² + (y − 4)² = 20</b>. Check with C: 4 + 16 = 20. Correct.') +
        E('A circle has centre O(3, −2) and radius 5. The point P is (10, 5). A tangent from P touches the circle at T. Find the length PT.', 'OP² = 7² + 7² = 98.', 'Angle OTP = 90°, so PT² = OP² − OT² = 98 − 25 = 73.', 'PT = <b>√73</b> ≈ 8.54.') +
        E('A chord of length 8 lies in a circle of radius 5. Find the distance of the chord from the centre.', 'Half the chord is 4. The radius, the half-chord and the perpendicular make a right-angled triangle.', 'd² = 5² − 4² = 9, so <b>d = 3</b>.') +
        TP('Draw a diagram and mark the right angles. Nearly every circle question is solved with a right-angled triangle and Pythagoras, or with perpendicular gradients.') +
        TR('The tangent gradient is found from the radius, not from differentiating (that is possible later, but slower). Do not forget to take the negative reciprocal.'))
    ] },

    { g: 'P2 · WMA12', n: 'Sequences and series', s: [
      S('P2.4.1 Sequences, recurrence relations and sigma notation', [
        'A sequence can be given by an <b>nth term formula</b> u<sub>n</sub> = f(n), or by a <b>recurrence relation</b> u<sub>n+1</sub> = f(u<sub>n</sub>) with a first term.',
        '<b>Increasing</b>: u<sub>n+1</sub> &gt; u<sub>n</sub> for all n. <b>Decreasing</b>: u<sub>n+1</sub> &lt; u<sub>n</sub> for all n.',
        '<b>Periodic</b>: the terms repeat in a cycle. The <b>order</b> (period) is the number of terms in one cycle.',
        'A <b>series</b> is the sum of the terms of a sequence.',
        '<b>Sigma notation</b>: Σ from r = 1 to n of u<sub>r</sub> means u<sub>1</sub> + u<sub>2</sub> + … + u<sub>n</sub>.',
        'Number of terms from r = a to r = b is b − a + 1.'
      ],
        H('Recurrence relations') + p('A recurrence relation tells you how to get the next term from the term before. You must work through the terms in order. If the relation contains an unknown constant, write each term as an expression in that constant, then use the information given to form an equation.') +
        E('A sequence is defined by u<sub>1</sub> = 3 and u<sub>n+1</sub> = 2u<sub>n</sub> − 1. Find u<sub>2</sub>, u<sub>3</sub> and u<sub>4</sub>, and the sum of the first four terms.', 'u<sub>2</sub> = 2(3) − 1 = 5. u<sub>3</sub> = 2(5) − 1 = 9. u<sub>4</sub> = 2(9) − 1 = 17.', 'Sum = 3 + 5 + 9 + 17 = <b>34</b>.') +
        E('A sequence has u<sub>1</sub> = 2 and u<sub>n+1</sub> = ' + f('1', '1 − u<sub>n</sub>') + '. Show that it is periodic and find the sum of the first 100 terms.', 'u<sub>2</sub> = ' + f('1', '1 − 2') + ' = −1. u<sub>3</sub> = ' + f('1', '1 + 1') + ' = ½. u<sub>4</sub> = ' + f('1', '1 − ½') + ' = 2 = u<sub>1</sub>.', 'The terms repeat 2, −1, ½, 2, −1, ½, … so the sequence is periodic with order 3.', 'One cycle adds to 1.5. 100 = 33 × 3 + 1, so there are 33 full cycles and then one more term (2).', 'Sum = 33 × 1.5 + 2 = <b>51.5</b>.') +
        E('A sequence is defined by u<sub>1</sub> = k, u<sub>n+1</sub> = 3u<sub>n</sub> − 4. Given that u<sub>3</sub> = 29, find k.', 'u<sub>2</sub> = 3k − 4. u<sub>3</sub> = 3(3k − 4) − 4 = 9k − 16.', '9k − 16 = 29, so <b>k = 5</b>. Check: 5, 11, 29. Correct.') +
        E('Evaluate the sum of (2r + 3) from r = 1 to r = 5, and explain why u<sub>n</sub> = 2n + 3 is an increasing sequence.', 'Terms: 5 + 7 + 9 + 11 + 13 = <b>45</b>.', 'u<sub>n+1</sub> − u<sub>n</sub> = 2(n + 1) + 3 − (2n + 3) = 2 &gt; 0 for all n, so every term is larger than the one before. The sequence is increasing.') +
        TP('For a periodic sequence and a large sum, find the sum of one cycle, count the complete cycles and then add the left-over terms.') +
        TR('The sum from r = 5 to r = 20 has 16 terms, not 15. Count both ends.')),

      S('P2.4.2 Arithmetic sequences and series', [
        'An <b>arithmetic sequence</b> has a <b>common difference</b> d between terms: a, a + d, a + 2d, …',
        '<b>nth term</b>: u<sub>n</sub> = a + (n − 1)d.',
        '<b>Sum of the first n terms</b>: S<sub>n</sub> = ' + f('n', '2') + '[2a + (n − 1)d] = ' + f('n', '2') + '(a + l), where l is the last term.',
        'Sum of the first n natural numbers: 1 + 2 + … + n = ½n(n + 1).',
        'Two facts about the sequence give two equations in a and d: solve them simultaneously.',
        'u<sub>n</sub> = S<sub>n</sub> − S<sub>n−1</sub>.'
      ],
        H('Proof of the sum formula (you must know this)') + p('Write the sum forwards: S<sub>n</sub> = a + (a + d) + … + (l − d) + l. Write it backwards: S<sub>n</sub> = l + (l − d) + … + (a + d) + a. Add the two lines. Each pair adds to (a + l) and there are n pairs, so 2S<sub>n</sub> = n(a + l). So S<sub>n</sub> = ½n(a + l). Since l = a + (n − 1)d, this is also ½n[2a + (n − 1)d].') +
        E('An arithmetic series has first term 5 and common difference 3. Find the 20th term and the sum of the first 20 terms.', 'u<sub>20</sub> = 5 + 19 × 3 = <b>62</b>.', 'S<sub>20</sub> = ' + f('20', '2') + '(5 + 62) = 10 × 67 = <b>670</b>.') +
        E('The 5th term of an arithmetic series is 19 and the 12th term is 47. Find a and d, and the least n for which S<sub>n</sub> &gt; 1000.', 'a + 4d = 19 and a + 11d = 47. Subtract: 7d = 28, so d = 4 and a = 3.', 'S<sub>n</sub> = ' + f('n', '2') + '[6 + 4(n − 1)] = ' + f('n', '2') + '(4n + 2) = n(2n + 1).', 'n(2n + 1) &gt; 1000. Try n = 22: 22 × 45 = 990. Try n = 23: 23 × 47 = 1081.', 'The least value is <b>n = 23</b>.') +
        E('Find the sum of (4r − 1) from r = 1 to r = 30.', 'The terms are 3, 7, 11, …, 119. This is arithmetic with a = 3, l = 119 and n = 30.', 'Sum = ' + f('30', '2') + '(3 + 119) = 15 × 122 = <b>1830</b>.') +
        E('A worker earns $18 000 in the first year. The salary rises by $750 each year. Find the total earned in the first 10 years.', 'a = 18 000, d = 750, n = 10.', 'S<sub>10</sub> = 5[36 000 + 9 × 750] = 5 × 42 750 = <b>$213 750</b>.') +
        TP('In a wordy question, decide carefully whether it asks for a term (“in the 10th year”) or a sum (“in the first 10 years”).') +
        TR('The nth term uses (n − 1)d, not nd. The 20th term is a + 19d because only 19 steps are taken from the first term.')),

      S('P2.4.3 Geometric sequences and series', [
        'A <b>geometric sequence</b> has a <b>common ratio</b> r: a, ar, ar², …',
        '<b>nth term</b>: u<sub>n</sub> = ar<sup>n−1</sup>.',
        '<b>Sum of n terms</b>: S<sub>n</sub> = ' + f('a(1 − r<sup>n</sup>)', '1 − r') + ' = ' + f('a(r<sup>n</sup> − 1)', 'r − 1') + ' (r ≠ 1).',
        '<b>Sum to infinity</b>: S<sub>∞</sub> = ' + f('a', '1 − r') + ', only when <b>|r| &lt; 1</b> (a convergent series).',
        'Find r by dividing one term by another: ' + f('u<sub>5</sub>', 'u<sub>2</sub>') + ' = r³.',
        'Percentage growth of p% per year means r = 1 + ' + f('p', '100') + '.'
      ],
        H('Proof of the sum formula (you must know this)') + p('S<sub>n</sub> = a + ar + ar² + … + ar<sup>n−1</sup>. Multiply by r: rS<sub>n</sub> = ar + ar² + … + ar<sup>n−1</sup> + ar<sup>n</sup>. Subtract: S<sub>n</sub> − rS<sub>n</sub> = a − ar<sup>n</sup>, because all the middle terms cancel. So S<sub>n</sub>(1 − r) = a(1 − r<sup>n</sup>), which gives the formula.') +
        H('Sum to infinity') + p('If |r| &lt; 1, r<sup>n</sup> gets closer and closer to 0 as n gets large. So S<sub>n</sub> gets closer to a ÷ (1 − r). If |r| ≥ 1 the terms do not shrink and the sum has no limit.') +
        E('A geometric series has a = 3 and r = 2. Find the 8th term and the sum of the first 8 terms.', 'u<sub>8</sub> = 3 × 2<sup>7</sup> = 3 × 128 = <b>384</b>.', 'S<sub>8</sub> = ' + f('3(2<sup>8</sup> − 1)', '2 − 1') + ' = 3 × 255 = <b>765</b>.') +
        E('The second term of a geometric series is 8 and the sum to infinity is 36. Find the possible values of r and a.', 'ar = 8 and ' + f('a', '1 − r') + ' = 36, so a = 36(1 − r).', '36r(1 − r) = 8, so 9r − 9r² = 2, so 9r² − 9r + 2 = 0, so (3r − 1)(3r − 2) = 0.', '<b>r = ⅓ with a = 24, or r = ⅔ with a = 12</b>. Check: 24 ÷ ⅔ = 36 and 12 ÷ ⅓ = 36. Correct.') +
        E('An investment is worth $1000 at the start of year 1 and grows by 5% each year. In which year does its value at the start of the year first exceed $2000?', 'Value at the start of year n is 1000 × 1.05<sup>n−1</sup>.', '1.05<sup>n−1</sup> &gt; 2. Take logs: (n − 1) log 1.05 &gt; log 2, so n − 1 &gt; ' + f('0.30103', '0.021189') + ' = 14.21.', 'n &gt; 15.21, so the first whole number is <b>n = 16</b>. Check: 1.05<sup>14</sup> = 1.980 and 1.05<sup>15</sup> = 2.079.') +
        E('Find the sum to infinity of 18 − 6 + 2 − …', 'a = 18, r = −⅓. |r| &lt; 1, so the series converges.', 'S<sub>∞</sub> = ' + f('18', '1 + ⅓') + ' = 18 × ¾ = <b>13.5</b>.') +
        TP('When you solve an inequality with logs and r &lt; 1, remember log r is negative, so dividing by it reverses the inequality sign.') +
        TR('Never use the sum to infinity when |r| ≥ 1. If a question asks you to explain why the series converges, state “because |r| &lt; 1” with the value of r.')),

      S('P2.4.4 Binomial expansion of (a + bx)<sup>n</sup> for positive integer n', [
        '(a + b)<sup>n</sup> = a<sup>n</sup> + <sup>n</sup>C<sub>1</sub>a<sup>n−1</sup>b + <sup>n</sup>C<sub>2</sub>a<sup>n−2</sup>b² + … + b<sup>n</sup>.',
        '<sup>n</sup>C<sub>r</sub> = ' + f('n!', 'r!(n − r)!') + '. It is also written with n above r in brackets.',
        '(1 + x)<sup>n</sup> = 1 + nx + ' + f('n(n − 1)', '2!') + 'x² + ' + f('n(n − 1)(n − 2)', '3!') + 'x³ + …',
        'The <b>general term</b> is <sup>n</sup>C<sub>r</sub>a<sup>n−r</sup>b<sup>r</sup>. The powers of a and b always add to n.',
        'The expansion has <b>n + 1 terms</b> and the coefficients are symmetric (Pascal’s triangle).',
        'Put the whole second term in brackets, with its sign: (−3x)² = 9x².'
      ],
        H('Why the coefficients are combinations') + p('(a + b)<sup>n</sup> is n brackets multiplied together. To get a term a<sup>n−r</sup>b<sup>r</sup> you choose b from r of the brackets and a from the rest. The number of ways of choosing r brackets from n is <sup>n</sup>C<sub>r</sub>.') +
        E('Find the first four terms, in ascending powers of x, of (2 − x)<sup>6</sup>.', '2<sup>6</sup> + 6(2<sup>5</sup>)(−x) + 15(2<sup>4</sup>)(−x)² + 20(2³)(−x)³ + …', '= 64 − 192x + 240x² − 160x³ + … So the terms are <b>64 − 192x + 240x² − 160x³</b>.') +
        E('Use the expansion above to estimate 1.99<sup>6</sup>.', '2 − x = 1.99 when x = 0.01.', '64 − 192(0.01) + 240(0.0001) − 160(0.000001) = 64 − 1.92 + 0.024 − 0.00016 = <b>62.10384</b>.', 'The calculator value is 62.10384…, so the estimate is correct to 7 significant figures.') +
        E('The coefficient of x² in the expansion of (1 + kx)<sup>8</sup> is 112. Find the possible values of k.', 'x² term: <sup>8</sup>C<sub>2</sub>(kx)² = 28k²x².', '28k² = 112, so k² = 4 and <b>k = 2 or k = −2</b>.') +
        E('Find the coefficient of x² in the expansion of (1 + 3x)(2 − x)<sup>6</sup>.', '(1 + 3x)(64 − 192x + 240x² − …).', 'x² terms: 1 × 240x² + 3x × (−192x) = 240x² − 576x².', 'Coefficient = <b>−336</b>.') +
        TP('For a product such as (1 + 3x)(…), you only need the pairs of terms that multiply to give the power you want. Write them out; do not expand everything.') +
        TR('In (2 − x)<sup>6</sup> the first term is 2<sup>6</sup> = 64, not 1. And a term such as (3x)² is 9x², not 3x².'))
    ] },

    { g: 'P2 · WMA12', n: 'Exponentials and logarithms', s: [
      S('P2.5.1 Exponential graphs and the laws of logarithms', [
        'y = a<sup>x</sup> (a &gt; 0) always passes through (0, 1) and is always <b>positive</b>. The x-axis is an asymptote.',
        'For a &gt; 1 the graph shows <b>growth</b>; for 0 &lt; a &lt; 1 it shows <b>decay</b>.',
        '<b>Definition</b>: log<sub>a</sub> n = x means a<sup>x</sup> = n (a &gt; 0, a ≠ 1, n &gt; 0).',
        '<b>Laws</b>: log<sub>a</sub> x + log<sub>a</sub> y = log<sub>a</sub>(xy); log<sub>a</sub> x − log<sub>a</sub> y = log<sub>a</sub>(x/y); k log<sub>a</sub> x = log<sub>a</sub>(x<sup>k</sup>).',
        'Special values: log<sub>a</sub> a = 1, log<sub>a</sub> 1 = 0, log<sub>a</sub>(1/x) = −log<sub>a</sub> x.',
        'You cannot take the log of zero or of a negative number.'
      ],
        figExp + H('A logarithm is a power') + p('The question “what is log<sub>2</sub> 32?” means “what power of 2 gives 32?”. Since 2<sup>5</sup> = 32, the answer is 5. Every log statement can be rewritten as an index statement, and this is how most log equations are finally solved.') +
        H('Proof of the multiplication law') + p('Let log<sub>a</sub> x = m and log<sub>a</sub> y = n. Then x = a<sup>m</sup> and y = a<sup>n</sup>. So xy = a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup>. By the definition, log<sub>a</sub>(xy) = m + n = log<sub>a</sub> x + log<sub>a</sub> y. The other laws are proved in the same way from the index laws.') +
        E('Find the value of (a) log<sub>2</sub> 32, (b) log<sub>3</sub>(' + f('1', '9') + '), (c) log<sub>4</sub> 8.', '(a) 2<sup>5</sup> = 32, so <b>5</b>.', '(b) 3<sup>−2</sup> = ' + f('1', '9') + ', so <b>−2</b>.', '(c) 4<sup>x</sup> = 8 means 2<sup>2x</sup> = 2³, so x = <b>' + f('3', '2') + '</b>.') +
        E('Write 2 log<sub>a</sub> 6 − log<sub>a</sub> 9 + ½ log<sub>a</sub> 16 as a single logarithm.', '2 log<sub>a</sub> 6 = log<sub>a</sub> 36. ½ log<sub>a</sub> 16 = log<sub>a</sub> 4.', 'log<sub>a</sub> 36 − log<sub>a</sub> 9 + log<sub>a</sub> 4 = log<sub>a</sub>(' + f('36 × 4', '9') + ') = <b>log<sub>a</sub> 16</b>.') +
        E('Solve log<sub>2</sub>(x + 3) − log<sub>2</sub>(x − 1) = 3.', 'log<sub>2</sub>(' + f('x + 3', 'x − 1') + ') = 3, so ' + f('x + 3', 'x − 1') + ' = 2³ = 8.', 'x + 3 = 8x − 8, so 7x = 11 and <b>x = 11/7</b>. Both x + 3 and x − 1 are positive, so the answer is valid.') +
        E('Solve 2 log<sub>3</sub> x − log<sub>3</sub>(x − 2) = 2.', 'log<sub>3</sub>(' + f('x²', 'x − 2') + ') = 2, so ' + f('x²', 'x − 2') + ' = 9.', 'x² − 9x + 18 = 0, so (x − 3)(x − 6) = 0. <b>x = 3 or x = 6</b>. Both make x and x − 2 positive, so both are valid.') +
        TP('After solving a log equation, check each answer in the original equation. Reject any answer that would need the log of a negative number, and say why.') +
        TR('log(x + y) is <b>not</b> log x + log y, and ' + f('log x', 'log y') + ' is <b>not</b> log(x/y). The laws only join logs that are added or subtracted.')),

      S('P2.5.2 Solving equations of the form a<sup>x</sup> = b', [
        'To solve a<sup>x</sup> = b, <b>take logs of both sides</b>: x log a = log b, so x = ' + f('log b', 'log a') + '.',
        'Any base can be used for the logs, as long as it is the same on both sides. Base 10 is on every calculator.',
        'Equivalent: x = log<sub>a</sub> b.',
        'Equations with a<sup>2x</sup> and a<sup>x</sup> are <b>hidden quadratics</b>: let y = a<sup>x</sup>, so a<sup>2x</sup> = y².',
        'a<sup>x</sup> is never negative or zero, so reject any such value of y.',
        'Remember a<sup>x+1</sup> = a × a<sup>x</sup>.'
      ],
        H('Method when x appears in two different powers') + p('For an equation like 2<sup>x+1</sup> = 3<sup>x−1</sup>, take logs of both sides and use the power law on each side. Expand the brackets, collect the terms in x on one side and factorise.') +
        E('Solve 3<sup>x</sup> = 20, giving your answer to 3 significant figures.', 'x log 3 = log 20, so x = ' + f('log 20', 'log 3') + ' = ' + f('1.30103', '0.47712') + ' = <b>2.73</b>.') +
        E('Solve 5<sup>2x</sup> − 6(5<sup>x</sup>) + 8 = 0.', 'Let y = 5<sup>x</sup>: y² − 6y + 8 = 0, so (y − 2)(y − 4) = 0.', '5<sup>x</sup> = 2 gives x = ' + f('log 2', 'log 5') + ' = <b>0.431</b>. 5<sup>x</sup> = 4 gives x = ' + f('log 4', 'log 5') + ' = <b>0.861</b>.') +
        E('Solve 2<sup>x+1</sup> = 3<sup>x−1</sup>.', '(x + 1) log 2 = (x − 1) log 3.', 'x log 2 + log 2 = x log 3 − log 3, so log 2 + log 3 = x(log 3 − log 2).', 'x = ' + f('log 6', 'log 1.5') + ' = ' + f('0.77815', '0.17609') + ' = <b>4.42</b>.', 'Check: 2<sup>5.42</sup> ≈ 42.8 and 3<sup>3.42</sup> ≈ 42.8. Correct.') +
        E('Solve 4<sup>x</sup> − 2<sup>x+1</sup> − 15 = 0.', '4<sup>x</sup> = (2<sup>x</sup>)² and 2<sup>x+1</sup> = 2 × 2<sup>x</sup>. Let y = 2<sup>x</sup>: y² − 2y − 15 = 0.', '(y − 5)(y + 3) = 0, so y = 5 or y = −3. But 2<sup>x</sup> &gt; 0, so reject −3.', '2<sup>x</sup> = 5 gives x = ' + f('log 5', 'log 2') + ' = <b>2.32</b>.') +
        TP('Show the line “x log a = log b”. A correct decimal answer with no working may lose marks, because the question usually says “show your working”.') +
        TR(f('log 20', 'log 3') + ' is not log(' + f('20', '3') + '). Work out each log separately and then divide.'))
    ] },

    { g: 'P2 · WMA12', n: 'Trigonometry', s: [
      S('P2.6.1 Trigonometric identities', [
        '<b>tan θ ≡ ' + f('sin θ', 'cos θ') + '</b>.',
        '<b>sin²θ + cos²θ ≡ 1</b>.',
        'Rearranged: sin²θ ≡ 1 − cos²θ and cos²θ ≡ 1 − sin²θ.',
        'Use the identities to change an equation so that it has only <b>one</b> trigonometric function.',
        'To prove an identity, start from one side (usually the more complicated one) and work to the other.'
      ],
        H('Where the identities come from') + p('In a right-angled triangle with hypotenuse 1, the sides are cos θ (adjacent) and sin θ (opposite). Pythagoras gives sin²θ + cos²θ = 1. And tan θ = opposite ÷ adjacent = sin θ ÷ cos θ. Using the unit circle, both results are true for angles of any size.') +
        E('Given that sin θ = ' + f('3', '5') + ' and θ is obtuse, find the exact values of cos θ and tan θ.', 'cos²θ = 1 − ' + f('9', '25') + ' = ' + f('16', '25') + ', so cos θ = ±' + f('4', '5') + '.', 'θ is obtuse (second quadrant), where cosine is negative: <b>cos θ = −' + f('4', '5') + '</b>.', 'tan θ = ' + f('3/5', '−4/5') + ' = <b>−' + f('3', '4') + '</b>.') +
        E('Prove that cos<sup>4</sup>θ − sin<sup>4</sup>θ ≡ 1 − 2 sin²θ.', 'Left side = (cos²θ − sin²θ)(cos²θ + sin²θ), a difference of two squares.', '= (cos²θ − sin²θ) × 1 = (1 − sin²θ) − sin²θ = 1 − 2 sin²θ = right side. <b>Proved.</b>') +
        E('Prove that tan θ + ' + f('1', 'tan θ') + ' ≡ ' + f('1', 'sin θ cos θ') + '.', 'Left side = ' + f('sin θ', 'cos θ') + ' + ' + f('cos θ', 'sin θ') + ' = ' + f('sin²θ + cos²θ', 'sin θ cos θ') + ' = ' + f('1', 'sin θ cos θ') + ' = right side. <b>Proved.</b>') +
        E('Show that the equation 2 cos²x + 3 sin x = 3 can be written as 2 sin²x − 3 sin x + 1 = 0.', '2(1 − sin²x) + 3 sin x = 3, so 2 − 2 sin²x + 3 sin x − 3 = 0.', 'Multiply by −1: <b>2 sin²x − 3 sin x + 1 = 0</b>, as required. (It is solved in the next section.)') +
        TP('In a proof, write “LHS =” and work down the page in a chain of equals signs, ending with “= RHS”. Never move terms from one side to the other.') +
        TR('sin²θ means (sin θ)². It does not mean sin(θ²). On a calculator type (sin θ)².')),

      S('P2.6.2 Solving trigonometric equations', [
        'Find the <b>principal value</b> with the calculator, then find all other solutions in the interval using symmetry.',
        'sin x = k: x = α and 180° − α. cos x = k: x = α and 360° − α. tan x = k: x = α and α + 180°.',
        'Add or subtract 360° (or 180° for tan) to find further solutions.',
        'For sin(ax + b) = k: first <b>change the interval</b> for (ax + b), find all values in that interval, then solve for x.',
        'Quadratic equations in sin, cos or tan: factorise, then solve each part. Reject values outside −1 ≤ sin, cos ≤ 1.',
        'sin x = k cos x becomes tan x = k (divide by cos x).'
      ],
        figSinSol + H('The CAST idea') + p('In the first quadrant (0° to 90°) all three ratios are positive. In the second (90° to 180°) only sine is positive. In the third (180° to 270°) only tangent is positive. In the fourth (270° to 360°) only cosine is positive. This tells you which quadrants hold the solutions.') +
        E('Solve sin x = 0.4 for 0° ≤ x ≤ 360°.', 'Principal value: x = 23.6°. Second solution: 180° − 23.6° = 156.4°.', '<b>x = 23.6°, 156.4°</b>.') +
        E('Solve cos 2x = −0.5 for 0° ≤ x ≤ 360°.', 'The interval for 2x is 0° ≤ 2x ≤ 720°.', '2x = 120°, 240°, and adding 360°: 480°, 600°.', '<b>x = 60°, 120°, 240°, 300°</b>.') +
        E('Solve tan(x − 40°) = 1.5 for 0° ≤ x ≤ 360°.', 'The interval for (x − 40°) is −40° to 320°.', 'x − 40° = 56.3° or 56.3° + 180° = 236.3°.', '<b>x = 96.3°, 276.3°</b>.') +
        E('Solve 2 sin²x − 3 sin x + 1 = 0 for 0° ≤ x ≤ 360°.', '(2 sin x − 1)(sin x − 1) = 0, so sin x = ½ or sin x = 1.', 'sin x = ½: x = 30°, 150°. sin x = 1: x = 90°.', '<b>x = 30°, 90°, 150°</b>.') +
        E('Solve 3 sin x = 2 cos x for 0° ≤ x ≤ 360°, and solve tan²θ = 3 for 0 ≤ θ &lt; 2π.', 'Divide by cos x: tan x = ' + f('2', '3') + '. x = 33.7° or 33.7° + 180° = 213.7°. <b>x = 33.7°, 213.7°</b>.', 'tan θ = √3 gives θ = ' + f('π', '3') + ', ' + f('4π', '3') + '. tan θ = −√3 gives θ = ' + f('2π', '3') + ', ' + f('5π', '3') + '. <b>θ = π/3, 2π/3, 4π/3, 5π/3</b>.') +
        TP('Write the new interval before you solve. For 0° ≤ x ≤ 360° and the angle 2x, you need every value up to 720°. This single line prevents missing solutions.') +
        TR('Never divide both sides by sin x or cos x when it is a common factor: you lose solutions. For sin x cos x = sin x, write sin x(cos x − 1) = 0 instead. Also, when you take a square root, remember ±.'))
    ] },

    { g: 'P2 · WMA12', n: 'Differentiation', s: [
      S('P2.7.1 Increasing and decreasing functions and stationary points', [
        'f is <b>increasing</b> where f′(x) &gt; 0 and <b>decreasing</b> where f′(x) &lt; 0.',
        'A <b>stationary point</b> is where ' + f('dy', 'dx') + ' = 0.',
        'If ' + f('d²y', 'dx²') + ' &gt; 0 at the point it is a <b>minimum</b>; if ' + f('d²y', 'dx²') + ' &lt; 0 it is a <b>maximum</b>.',
        'If ' + f('d²y', 'dx²') + ' = 0 the test fails: check the sign of ' + f('dy', 'dx') + ' on each side of the point.',
        'A stationary <b>point of inflection</b> has the same sign of gradient on both sides.',
        'Maximum: gradient changes + 0 −. Minimum: gradient changes − 0 +.'
      ],
        figStat + H('Method') + '<ol><li>Differentiate and solve ' + f('dy', 'dx') + ' = 0 to find the x-coordinates.</li><li>Substitute into the original equation to find the y-coordinates.</li><li>Differentiate again and substitute each x to decide the nature.</li><li>State the conclusion with the reason.</li></ol>' +
        H('Why the second derivative test works') + p('The second derivative is the rate of change of the gradient. At a minimum the gradient goes from negative to positive, so it is increasing, and the second derivative is positive. At a maximum the gradient is decreasing, so the second derivative is negative.') +
        E('Find the stationary points of y = x³ − 3x² − 9x + 2 and determine their nature.', f('dy', 'dx') + ' = 3x² − 6x − 9 = 3(x − 3)(x + 1) = 0, so x = 3 or x = −1.', 'x = 3: y = 27 − 27 − 27 + 2 = −25. x = −1: y = −1 − 3 + 9 + 2 = 7.', f('d²y', 'dx²') + ' = 6x − 6. At x = 3 it is 12 &gt; 0: <b>minimum at (3, −25)</b>. At x = −1 it is −12 &lt; 0: <b>maximum at (−1, 7)</b>.') +
        E('Find the set of values of x for which y = x³ − 3x² − 9x + 2 is decreasing.', 'Need ' + f('dy', 'dx') + ' &lt; 0: 3(x − 3)(x + 1) &lt; 0.', 'A ∪-shaped quadratic is negative between its roots: <b>−1 &lt; x &lt; 3</b>.') +
        E('Find the stationary points of y = 2x + ' + f('8', 'x') + ' and determine their nature.', 'y = 2x + 8x<sup>−1</sup>. ' + f('dy', 'dx') + ' = 2 − 8x<sup>−2</sup> = 0, so x² = 4 and x = ±2.', 'x = 2: y = 8. x = −2: y = −8.', f('d²y', 'dx²') + ' = 16x<sup>−3</sup>. At x = 2: 2 &gt; 0, so <b>(2, 8) is a minimum</b>. At x = −2: −2 &lt; 0, so <b>(−2, −8) is a maximum</b>.', 'Note that the minimum is higher than the maximum. This can happen because the curve has two separate branches.') +
        E('Show that y = x³ − 3x² + 3x has a stationary point of inflection at x = 1.', f('dy', 'dx') + ' = 3x² − 6x + 3 = 3(x − 1)². This is 0 at x = 1, so it is a stationary point.', 'For x = 0.9 and x = 1.1, 3(x − 1)² = 0.03 &gt; 0 on both sides. The gradient does not change sign, so it is <b>a point of inflection</b>.') +
        TP('State the reason in words: “d²y/dx² = 12 &gt; 0, so minimum”. The value, the inequality and the conclusion are all needed.') +
        TR('Solving dy/dx = 0 gives only the x-coordinate. If the question asks for the coordinates of the point, you must also find y from the original equation.')),

      S('P2.7.2 Maximum and minimum problems in context', [
        'Write the quantity to be optimised as a formula in <b>one variable</b>.',
        'Use the given <b>constraint</b> (fixed volume, fixed perimeter, …) to eliminate the other variable.',
        'Differentiate, set the derivative equal to <b>zero</b> and solve.',
        'Use the second derivative to <b>justify</b> that the value is a maximum or a minimum.',
        'Finish by finding what the question asks for: it may be the dimension or the optimum value itself.'
      ],
        H('Typical formulas needed') + p('Cylinder: volume πr²h, curved surface 2πrh, each circular end πr². Cuboid: volume lwh, surface area 2(lw + lh + wh). Sector: area ½r²θ, arc rθ. Read carefully whether a container is open or closed: an open box has no top.') +
        E('An open-top box has a square base of side x cm and height h cm. Its volume is 500 cm³. Show that the surface area is S = x² + ' + f('2000', 'x') + ' and find the minimum value of S.', 'Volume: x²h = 500, so h = ' + f('500', 'x²') + '.', 'Area = base + 4 sides = x² + 4xh = x² + 4x × ' + f('500', 'x²') + ' = x² + ' + f('2000', 'x') + ', as required.', f('dS', 'dx') + ' = 2x − 2000x<sup>−2</sup> = 0, so x³ = 1000 and x = 10.', 'S = 100 + 200 = <b>300 cm²</b>.', f('d²S', 'dx²') + ' = 2 + 4000x<sup>−3</sup> = 2 + 4 = 6 &gt; 0, so this is a minimum.') +
        E('A closed cylinder has total surface area 54π cm². Show that its volume is V = 27πr − πr³ and find the maximum volume.', 'Surface: 2πr² + 2πrh = 54π, so r² + rh = 27 and h = ' + f('27 − r²', 'r') + '.', 'V = πr²h = πr(27 − r²) = 27πr − πr³, as required.', f('dV', 'dr') + ' = 27π − 3πr² = 0, so r² = 9 and r = 3 (r is positive).', 'V = 81π − 27π = <b>54π cm³</b> ≈ 170 cm³.', f('d²V', 'dr²') + ' = −6πr = −18π &lt; 0, so this is a maximum.') +
        E('A farmer has 120 m of fencing to make a rectangular field against a straight wall. No fence is needed along the wall. Find the largest possible area.', 'Let the two sides perpendicular to the wall be x m. The side parallel to the wall is 120 − 2x.', 'A = x(120 − 2x) = 120x − 2x². ' + f('dA', 'dx') + ' = 120 − 4x = 0, so x = 30.', 'A = 30 × 60 = <b>1800 m²</b>. ' + f('d²A', 'dx²') + ' = −4 &lt; 0, so it is a maximum.') +
        TP('The first part is usually “show that”. Even if you cannot do it, use the given formula to answer the later parts. They carry most of the marks.') +
        TR('Do not stop at the value of x or r. Read the last line of the question again: it often asks for the minimum area or the maximum volume, which needs one more substitution.'))
    ] },

    { g: 'P2 · WMA12', n: 'Integration', s: [
      S('P2.8.1 Definite integrals and the area under a curve', [
        'A <b>definite integral</b> has limits: the integral from a to b of f(x) dx = F(b) − F(a), where F is an integral of f.',
        'Write the integrated function in <b>square brackets</b> with the limits, then substitute: top limit minus bottom limit.',
        'No constant c is needed: it cancels.',
        'The integral gives the <b>area between the curve and the x-axis</b> from x = a to x = b, when the curve is above the axis.',
        'Where the curve is <b>below</b> the x-axis the integral is <b>negative</b>. The area is its positive value.',
        'If the curve crosses the axis between the limits, <b>split</b> the integral at the crossing point and add the positive areas.'
      ],
        H('Method for areas') + '<ol><li>Find where the curve crosses the x-axis (solve y = 0).</li><li>Sketch the curve to see which parts are above and below the axis.</li><li>Integrate each part separately.</li><li>Make each area positive and add.</li></ol>' +
        E('Evaluate the integral of (3x² − 2x + 1) from x = 1 to x = 3.', '[x³ − x² + x] from 1 to 3.', '= (27 − 9 + 3) − (1 − 1 + 1) = 21 − 1 = <b>20</b>.') +
        E('Find the area enclosed by the curve y = x(4 − x) and the x-axis.', 'The curve meets the axis at x = 0 and x = 4, and is above the axis between them.', 'Area = integral of (4x − x²) from 0 to 4 = [2x² − ' + f('1', '3') + 'x³] from 0 to 4 = 32 − ' + f('64', '3') + ' = <b>' + f('32', '3') + '</b> square units.') +
        E('Find the total area between the curve y = x² − 4x + 3, the x-axis and the lines x = 0 and x = 3.', 'y = (x − 1)(x − 3), so the curve crosses the axis at x = 1 and x = 3. It is above the axis for 0 ≤ x &lt; 1 and below for 1 &lt; x &lt; 3.', 'Integral = [' + f('1', '3') + 'x³ − 2x² + 3x].', 'From 0 to 1: (' + f('1', '3') + ' − 2 + 3) − 0 = ' + f('4', '3') + '.', 'From 1 to 3: (9 − 18 + 9) − ' + f('4', '3') + ' = −' + f('4', '3') + '. The area is ' + f('4', '3') + '.', 'Total area = ' + f('4', '3') + ' + ' + f('4', '3') + ' = <b>' + f('8', '3') + '</b> square units. (One integral from 0 to 3 would give 0, which is not the area.)') +
        E('Given that the integral of (6√x − k) from x = 1 to x = 4 equals 13, find k.', '[4x<sup>3/2</sup> − kx] from 1 to 4 = (32 − 4k) − (4 − k) = 28 − 3k.', '28 − 3k = 13, so <b>k = 5</b>.') +
        TP('Show the substitution line with both brackets. If you only write the final number and it is wrong, you get no method marks.') +
        TR('F(b) − F(a): the second bracket is subtracted as a whole. Put it in brackets, or negative terms inside it will have the wrong sign.')),

      S('P2.8.2 Area between a line and a curve', [
        'Area between two graphs = integral of (<b>top − bottom</b>) dx.',
        'The limits are the x-coordinates of the <b>points of intersection</b>.',
        'Alternative: (area under one graph) − (area under the other). The area under a straight line is a triangle or a trapezium.',
        'Subtracting the equations first makes the working shorter and avoids trouble with parts below the x-axis.',
        'Always sketch the graphs or use the given diagram to see which graph is on top.'
      ],
        figBetween +
        E('Find the area of the finite region R bounded by the curve y = x² − 4 and the line y = x + 2.', 'Intersections: x² − 4 = x + 2, so x² − x − 6 = 0, so x = −2 or x = 3.', 'Between these the line is above the curve. Top − bottom = (x + 2) − (x² − 4) = 6 + x − x².', 'Area = [6x + ½x² − ' + f('1', '3') + 'x³] from −2 to 3.', 'At 3: 18 + 4.5 − 9 = 13.5. At −2: −12 + 2 + ' + f('8', '3') + ' = −' + f('22', '3') + '.', 'Area = 13.5 + ' + f('22', '3') + ' = <b>' + f('125', '6') + '</b> ≈ 20.8 square units.') +
        E('The curve y = 6x − x² and the line y = 2x meet at the origin and at the point A. Find the area between them.', '6x − x² = 2x gives x(4 − x) = 0, so A is where x = 4, at (4, 8).', 'Curve is on top. Area = integral of (6x − x² − 2x) = integral of (4x − x²) from 0 to 4.', '= [2x² − ' + f('1', '3') + 'x³] from 0 to 4 = 32 − ' + f('64', '3') + ' = <b>' + f('32', '3') + '</b>.', 'Check by the other method: area under curve = [3x² − ' + f('1', '3') + 'x³] = 48 − ' + f('64', '3') + ' = ' + f('80', '3') + '. Triangle under line = ½ × 4 × 8 = 16. Difference = ' + f('32', '3') + '. Correct.') +
        E('The curve y = x² + 1 and its tangent at the point P(2, 5) are drawn. Find the area of the region bounded by the curve, the tangent and the y-axis.', f('dy', 'dx') + ' = 2x = 4 at P. Tangent: y − 5 = 4(x − 2), so y = 4x − 3.', 'The curve is above its tangent. Top − bottom = x² + 1 − 4x + 3 = x² − 4x + 4 = (x − 2)².', 'Area = integral of (x − 2)² from 0 to 2 = integral of (x² − 4x + 4) = [' + f('1', '3') + 'x³ − 2x² + 4x] from 0 to 2 = ' + f('8', '3') + ' − 8 + 8 = <b>' + f('8', '3') + '</b>.') +
        TP('If you subtract in the wrong order you get the correct size with a negative sign. State that the area is the positive value, but check your diagram to be sure the limits are right.') +
        TR('Do not use the x-intercepts of the curve as limits when the region is bounded by a line. The limits come from where the line and the curve meet.')),

      S('P2.8.3 The trapezium rule', [
        'The trapezium rule gives an <b>approximate</b> value of a definite integral.',
        'Integral from a to b of y dx ≈ <b>½h[y<sub>0</sub> + y<sub>n</sub> + 2(y<sub>1</sub> + y<sub>2</sub> + … + y<sub>n−1</sub>)]</b>, where h = ' + f('b − a', 'n') + '.',
        'n strips need <b>n + 1 ordinates</b> (y values).',
        'More strips give a better approximation.',
        'If the curve bends upwards (convex), the rule gives an <b>overestimate</b>. If it bends downwards (concave), it gives an <b>underestimate</b>.'
      ],
        figTrap + H('Why it works') + p('The area is cut into strips of equal width h. The top of each strip is replaced by a straight line, so each strip becomes a trapezium with area ½h(left height + right height). When you add the strips, every inside ordinate is used twice (once on each side) and the two end ordinates are used once.') +
        E('Use the trapezium rule with 4 strips to estimate the integral of √(1 + x³) from x = 0 to x = 2.', 'h = ' + f('2 − 0', '4') + ' = 0.5.', '<table><tr><th>x</th><td>0</td><td>0.5</td><td>1</td><td>1.5</td><td>2</td></tr><tr><th>y</th><td>1</td><td>1.0607</td><td>1.4142</td><td>2.0917</td><td>3</td></tr></table>', 'Estimate = ½ × 0.5 × [1 + 3 + 2(1.0607 + 1.4142 + 2.0917)] = 0.25 × [4 + 9.1332] = 0.25 × 13.1332 = <b>3.283</b> (4 s.f.).', 'The curve bends upwards on this interval, so the trapezia lie above the curve and this is an overestimate.') +
        E('The table gives the speed v m s<sup>−1</sup> of a car at time t seconds. Estimate the distance travelled in the 12 seconds.<table><tr><th>t</th><td>0</td><td>3</td><td>6</td><td>9</td><td>12</td></tr><tr><th>v</th><td>0</td><td>7.2</td><td>12.5</td><td>15.1</td><td>16.0</td></tr></table>', 'Distance is the area under the speed–time graph. h = 3.', 'Distance ≈ ½ × 3 × [0 + 16.0 + 2(7.2 + 12.5 + 15.1)] = 1.5 × [16 + 69.6] = 1.5 × 85.6 = <b>128.4 m</b>.') +
        E('Use your answer to the first example to estimate the integral of (5 + 2√(1 + x³)) from 0 to 2.', 'The integral of 5 from 0 to 2 is exactly 10. The second part is 2 × 3.283 = 6.566.', 'Estimate = 10 + 6.566 = <b>16.57</b> (4 s.f.).') +
        TP('Keep at least 4 decimal places in the table. State h clearly and write the full formula with numbers in it before you calculate.') +
        TR('h is the width of one strip, (b − a) ÷ (number of strips). If a question gives 5 ordinates there are 4 strips, so divide by 4, not 5.'))
    ] }
  ]);
})();
