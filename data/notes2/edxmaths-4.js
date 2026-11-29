/* EduVerse — Edexcel IAL Mathematics detailed notes, part 4 (P4 WMA14). Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var S = function (t, k, b) { return { t: t, b: '<ul><li>' + k.join('</li><li>') + '</li></ul>' + b }; };
  var E = function () { return ex('<p>' + [].slice.call(arguments).join('</p><p>') + '</p>'); };
  var TP = function (s) { return tip('<p>' + s + '</p>'); }, TR = function (s) { return trap('<p>' + s + '</p>'); };
  var H = function (s) { return '<h4>' + s + '</h4>'; }, p = function (s) { return '<p>' + s + '</p>'; };
  var dydx = f('dy', 'dx');
  var pts = function (fn, a, b, ox, oy, sx, sy) { var d = '', i, x; for (i = 0; i <= 40; i++) { x = a + (b - a) * i / 40; d += (i ? 'L' : 'M') + (ox + x * sx).toFixed(1) + ' ' + (oy - fn(x) * sy).toFixed(1); } return d; };

  var figEll = fig(340, 215, AX(170, 108, 20, 328, 8, 208) + P('M65 108 A105 70 0 1 0 275 108 A105 70 0 1 0 65 108', 'g') + D(244.2, 58.5) + L(170, 108, 244.2, 58.5, 'd dash') + T(334, 40, 'P(3 cos t, 2 sin t)', 'end', 'sm') + T(281, 124, '3', 'start', 'sm') + T(176, 32, '2', 'start', 'sm') + T(59, 124, '−3', 'end', 'sm') + T(176, 194, '−2', 'start', 'sm'),
    'The parametric equations x = 3 cos t, y = 2 sin t give the ellipse x²/9 + y²/4 = 1. Each value of t gives one point.');
  var sq = function (x) { return Math.sqrt(x); };
  var figVol = fig(360, 215, AX(40, 108, 20, 345, 8, 208) + P(pts(sq, 0.5, 3.5, 40, 108, 70, 40) + ' L285 108 L75 108 Z', 'g fill') + plot(sq, 0, 3.9, 40, 108, 70, 40, 'g', 120) + plot(function (x) { return -Math.sqrt(x); }, 0, 3.9, 40, 108, 70, 40, 'd dash', 120) +
    P('M285 33.2 A12 74.8 0 1 0 285 182.8 A12 74.8 0 1 0 285 33.2', 'b') + P('M75 79.7 A6 28.3 0 1 0 75 136.3 A6 28.3 0 1 0 75 79.7', 'b') + T(75, 152, 'a', 'middle', 'sm') + T(303, 124, 'b', 'start', 'sm') + T(150, 36, 'y = f(x)', 'end', 'g') + L(200, 108, 200, 43.6, 'b') + T(206, 84, 'y', 'start', 'b'),
    'Rotating the shaded region through 360° about the x-axis makes a solid. Each thin slice is a disc of radius y, so V = π∫y² dx.');
  var figLine = fig(360, 200, D(50, 170) + T(42, 186, 'O', 'end') + L(60, 108, 330, 27, 'g') + A(50, 170, 120, 90, '') + A(50, 170, 270, 45, 'd') + A(120, 90, 220, 60, 'b') + D(120, 90) + D(270, 45) + T(76, 124, 'a', 'end') + T(112, 82, 'A', 'end') + T(172, 92, 'b', 'middle', 'b') + T(276, 62, 'R', 'start') + T(180, 136, 'r = a + λb', 'start', 'sm') + T(334, 24, 'l', 'start', 'g'),
    'Vector equation of a line: start at A (position vector a) and move any multiple λ of the direction vector b.');
  var figDot = fig(340, 190, A(70, 150, 290, 150, 'g') + A(70, 150, 230, 40, 'b') + P('M110 150 A40 40 0 0 0 103 127.3', 'd') + T(122, 138, 'θ', 'start') + T(296, 154, 'b', 'start', 'g') + T(236, 38, 'a', 'start', 'b') + L(230, 40, 230, 150, 'd dash') + T(150, 168, '|a| cos θ', 'middle', 'sm') + P('M222 150 L222 142 L230 142', 'd') + D(70, 150),
    'a · b = |a||b| cos θ. The angle θ is measured between the two vectors when both point away from the same point.');
  var figFoot = fig(340, 190, L(30, 150, 320, 70, 'g') + D(80, 136.2) + D(200.2, 103.1) + D(180, 30) + L(180, 30, 200.2, 103.1, 'b') + L(180, 30, 80, 136.2, 'd dash') + P('M192.5 105.2 L190.4 97.5 L198.1 95.4', 'd') + A(80, 136.2, 150, 116.9, 'd') + T(74, 152, 'A', 'end') + T(204, 120, 'F', 'start') + T(176, 22, 'Q', 'end') + T(202, 62, 'shortest', 'start', 'b') + T(120, 142, 'b', 'middle', 'sm') + T(322, 64, 'l', 'start', 'g'),
    'The shortest distance from Q to a line is along the perpendicular QF, where QF · b = 0.');

  N.part('alevel_edx/edx_maths_yma01', 4, [
    { g: 'P4 · WMA14', n: 'Proof', s: [
      S('P4.1.1 Proof by contradiction', [
        'To prove a statement by <b>contradiction</b>: assume the statement is <b>false</b>, then show that this leads to something impossible.',
        'The impossibility (a <b>contradiction</b>) shows the assumption was wrong, so the statement is true.',
        'A <b>rational</b> number can be written as ' + f('a', 'b') + ' with a, b integers, b ≠ 0, in lowest terms (no common factor).',
        'Standard proofs to learn: <b>√2 is irrational</b>, and <b>there are infinitely many prime numbers</b>.',
        'The first line must be the exact <b>negation</b> of the statement.'
      ],
        H('Writing the negation') + p('The negation of “all … are” is “at least one … is not”. The negation of “there is no …” is “there is at least one …”. The negation of “n is even” is “n is odd”. If the negation is wrong, the proof cannot succeed.') +
        H('Proof that √2 is irrational') + p('Assume √2 is rational. Then √2 = ' + f('a', 'b') + ', where a and b are integers with no common factor. Squaring: 2 = ' + f('a²', 'b²') + ', so a² = 2b². So a² is even, which means a is even. Write a = 2k. Then 4k² = 2b², so b² = 2k². So b² is even, which means b is even. Now a and b are both even, so they have a common factor of 2. This contradicts the assumption that they have no common factor. So √2 is irrational.') +
        H('Proof that there are infinitely many primes') + p('Assume there is a finite number of primes, and list them all: p<sub>1</sub>, p<sub>2</sub>, …, p<sub>n</sub>. Let N = p<sub>1</sub> × p<sub>2</sub> × … × p<sub>n</sub> + 1. Dividing N by any prime in the list leaves remainder 1, so none of them is a factor of N. So N is either prime itself or has a prime factor that is not in the list. Either way there is a prime not in the list. This contradicts the assumption that the list was complete. So there are infinitely many primes.') +
        E('Prove by contradiction that if n² is even, then n is even.', 'Assume that n² is even but n is odd. Then n = 2k + 1 for some integer k.', 'n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1, which is odd.', 'This contradicts the fact that n² is even. <b>So n must be even.</b>') +
        E('Prove by contradiction that there are no integers a and b for which 4a + 6b = 7.', 'Assume there are integers a and b with 4a + 6b = 7.', 'Then 2(2a + 3b) = 7, so 2a + 3b = 3.5. But 2a + 3b is an integer because a and b are integers.', 'This is a contradiction. <b>So no such integers exist.</b>') +
        E('Prove by contradiction that the sum of a rational number and an irrational number is irrational.', 'Assume r is rational, s is irrational, and r + s is rational.', 'Write r = ' + f('a', 'b') + ' and r + s = ' + f('c', 'd') + ' with a, b, c, d integers. Then s = ' + f('c', 'd') + ' − ' + f('a', 'b') + ' = ' + f('bc − ad', 'bd') + '.', 'This is a fraction of integers, so s is rational. This contradicts s being irrational. <b>So r + s is irrational.</b>') +
        TP('End every proof with a sentence that names the contradiction and states the conclusion. The final mark is for this sentence.') +
        TR('In the √2 proof you must say that a and b have <b>no common factor</b> at the start. Without this, finding that both are even is not a contradiction.'))
    ] },

    { g: 'P4 · WMA14', n: 'Algebra and functions', s: [
      S('P4.2.1 Partial fractions', [
        'A fraction with a factorised denominator can be split into simpler <b>partial fractions</b>.',
        'Distinct linear factors: ' + f('…', '(x − a)(x − b)') + ' ≡ ' + f('A', 'x − a') + ' + ' + f('B', 'x − b') + '.',
        'Repeated factor: ' + f('…', '(x − a)²(x − b)') + ' ≡ ' + f('A', 'x − a') + ' + ' + f('B', '(x − a)²') + ' + ' + f('C', 'x − b') + '.',
        '<b>Improper</b> fraction (top degree ≥ bottom degree): divide first, or include a constant (or Ax + B) term.',
        'Find the constants by <b>substituting</b> convenient values of x and by <b>comparing coefficients</b>.',
        'Partial fractions are used for integration and for binomial expansions.'
      ],
        H('Method') + '<ol><li>Factorise the denominator.</li><li>Write the correct form with unknown constants.</li><li>Multiply both sides by the denominator.</li><li>Substitute the values of x that make each bracket zero.</li><li>If a constant is still unknown, compare the coefficient of x² (or substitute x = 0).</li></ol>' +
        E('Express ' + f('5x + 1', '(x − 1)(x + 2)') + ' in partial fractions.', '5x + 1 ≡ A(x + 2) + B(x − 1).', 'x = 1: 6 = 3A, so A = 2. x = −2: −9 = −3B, so B = 3.', '<b>' + f('2', 'x − 1') + ' + ' + f('3', 'x + 2') + '</b>.') +
        E('Express ' + f('4x² + 11x + 9', '(x + 1)²(x + 3)') + ' in partial fractions.', '4x² + 11x + 9 ≡ A(x + 1)(x + 3) + B(x + 3) + C(x + 1)².', 'x = −1: 4 − 11 + 9 = 2 = 2B, so B = 1.', 'x = −3: 36 − 33 + 9 = 12 = 4C, so C = 3.', 'Coefficient of x²: 4 = A + C, so A = 1.', '<b>' + f('1', 'x + 1') + ' + ' + f('1', '(x + 1)²') + ' + ' + f('3', 'x + 3') + '</b>. Check the constant term: 3A + 3B + C = 9. Correct.') +
        E('Express ' + f('2x² + 3x − 4', '(x − 1)(x + 2)') + ' in the form A + ' + f('B', 'x − 1') + ' + ' + f('C', 'x + 2') + '.', 'The fraction is improper. 2x² + 3x − 4 ≡ A(x − 1)(x + 2) + B(x + 2) + C(x − 1).', 'Coefficient of x²: A = 2.', 'x = 1: 1 = 3B, so B = ' + f('1', '3') + '. x = −2: 8 − 6 − 4 = −2 = −3C, so C = ' + f('2', '3') + '.', '<b>2 + ' + f('1', '3(x − 1)') + ' + ' + f('2', '3(x + 2)') + '</b>.') +
        TP('Check your answer by substituting a simple value such as x = 0 into the original fraction and into your partial fractions. They must agree.') +
        TR('For a repeated factor you need both ' + f('A', 'x + 1') + ' and ' + f('B', '(x + 1)²') + '. Leaving one out makes the identity impossible to satisfy.'))
    ] },

    { g: 'P4 · WMA14', n: 'Coordinate geometry in the (x, y) plane', s: [
      S('P4.3.1 Parametric equations', [
        '<b>Parametric equations</b> give x and y separately in terms of a third variable, the <b>parameter</b> (t or θ).',
        'To find the <b>Cartesian equation</b>, eliminate the parameter.',
        'Algebraic parameters: make t the subject of one equation and substitute into the other.',
        'Trigonometric parameters: use an identity such as sin²t + cos²t = 1, 1 + tan²t = sec²t or a double angle formula.',
        'The <b>domain</b> of the Cartesian function is the set of x-values given by the parameter; the <b>range</b> is the set of y-values.',
        'To find where a curve meets a line, substitute the parametric expressions into the equation of the line and solve for t.'
      ],
        figEll + H('Standard parametric curves') + p('x = r cos t, y = r sin t is the circle x² + y² = r². x = a + r cos t, y = b + r sin t is the circle with centre (a, b). x = a cos t, y = b sin t is an ellipse. x = ct, y = c/t is the rectangular hyperbola xy = c².') +
        E('A curve has parametric equations x = 2t + 1, y = t² − 3, for −1 ≤ t ≤ 3. Find the Cartesian equation and state the domain and range.', 't = ' + f('x − 1', '2') + ', so <b>y = ' + f('(x − 1)²', '4') + ' − 3</b>.', 'x = 2t + 1 goes from −1 to 7: domain <b>−1 ≤ x ≤ 7</b>.', 'y = t² − 3 is smallest when t = 0 (y = −3) and largest when t = 3 (y = 6): range <b>−3 ≤ y ≤ 6</b>.') +
        E('Find the Cartesian equation of the curve x = 3 cos t, y = 2 sin t.', 'cos t = ' + f('x', '3') + ' and sin t = ' + f('y', '2') + '. Using cos²t + sin²t = 1: <b>' + f('x²', '9') + ' + ' + f('y²', '4') + ' = 1</b>.') +
        E('Find the Cartesian equation of x = 2 cos t, y = cos 2t.', 'cos 2t = 2 cos²t − 1 and cos t = ' + f('x', '2') + '.', 'y = 2 × ' + f('x²', '4') + ' − 1, so <b>y = ½x² − 1, for −2 ≤ x ≤ 2</b>.') +
        E('Show that the curve x = t + ' + f('1', 't') + ', y = t − ' + f('1', 't') + ' has Cartesian equation x² − y² = 4.', 'x² = t² + 2 + ' + f('1', 't²') + ' and y² = t² − 2 + ' + f('1', 't²') + '.', 'Subtract: x² − y² = 2 − (−2) = <b>4</b>, as required.') +
        E('The curve x = t², y = 2t meets the line y = x − 3 at two points. Find their coordinates.', '2t = t² − 3, so t² − 2t − 3 = 0, so (t − 3)(t + 1) = 0.', 't = 3: (9, 6). t = −1: (1, −2). <b>(9, 6) and (1, −2)</b>.') +
        TP('State the domain whenever you convert to Cartesian form. A parametric curve is often only part of the full Cartesian curve.') +
        TR('To find where a curve crosses the x-axis, set y = 0, solve for t and then find x. Students often set x = 0 by mistake.'))
    ] },

    { g: 'P4 · WMA14', n: 'Binomial expansion', s: [
      S('P4.4.1 Binomial expansion of (1 + x)<sup>n</sup> for rational n', [
        '(1 + x)<sup>n</sup> = 1 + nx + ' + f('n(n − 1)', '2!') + 'x² + ' + f('n(n − 1)(n − 2)', '3!') + 'x³ + …',
        'When n is negative or a fraction, the series is <b>infinite</b> and is only <b>valid for |x| &lt; 1</b>.',
        'For (1 + bx)<sup>n</sup> replace x by bx everywhere; valid for |bx| &lt; 1, that is |x| &lt; ' + f('1', '|b|') + '.',
        'The first few terms give a good <b>approximation</b> when x is small.',
        'You cannot use <sup>n</sup>C<sub>r</sub> on a calculator when n is not a positive integer: use the formula.'
      ],
        H('Why there is a validity condition') + p('When n is a positive integer the coefficients eventually become zero, so the series stops. For other values of n they never become zero, so the series continues for ever. The infinite sum only settles to a value if the terms get smaller, which needs |x| &lt; 1.') +
        E('Find the expansion of (1 + 2x)<sup>−3</sup> up to the term in x³ and state the values of x for which it is valid.', 'n = −3 and x is replaced by 2x.', '1 + (−3)(2x) + ' + f('(−3)(−4)', '2') + '(2x)² + ' + f('(−3)(−4)(−5)', '6') + '(2x)³', '= 1 − 6x + 6(4x²) − 10(8x³) = <b>1 − 6x + 24x² − 80x³</b>.', 'Valid for |2x| &lt; 1, so <b>|x| &lt; ½</b>.') +
        E('Expand √(1 − x) up to the term in x³.', 'n = ½, with x replaced by −x.', '1 + ½(−x) + ' + f('(½)(−½)', '2') + '(−x)² + ' + f('(½)(−½)(−3/2)', '6') + '(−x)³', '= <b>1 − ½x − ' + f('1', '8') + 'x² − ' + f('1', '16') + 'x³</b>, valid for |x| &lt; 1.') +
        E('Use the expansion of √(1 − x) with x = 0.02 to find an approximation to √2.', '√0.98 ≈ 1 − 0.01 − 0.00005 − 0.0000005 = 0.9899495.', '0.98 = ' + f('98', '100') + ' = ' + f('49 × 2', '100') + ', so √0.98 = ' + f('7√2', '10') + '.', '√2 ≈ 0.9899495 × ' + f('10', '7') + ' = <b>1.414214</b> (the true value is 1.4142136).') +
        TP('Write the expansion with brackets around the replaced term, for example (2x)² and (−x)³, before simplifying. Most lost marks come from missing these brackets.') +
        TR('The validity condition uses the term that replaced x. For (1 + 2x)<sup>−3</sup> the condition is |2x| &lt; 1, not |x| &lt; 1.')),

      S('P4.4.2 Expanding (a + bx)<sup>n</sup> and using partial fractions', [
        'The formula needs the bracket to start with 1. <b>Take out the factor a<sup>n</sup></b>: (a + bx)<sup>n</sup> = a<sup>n</sup>(1 + ' + f('b', 'a') + 'x)<sup>n</sup>.',
        'Valid for |' + f('b', 'a') + 'x| &lt; 1, that is |x| &lt; |' + f('a', 'b') + '|.',
        'For a rational function, split it into <b>partial fractions</b>, expand each one, then add.',
        'The combined expansion is valid only where <b>both</b> expansions are valid: use the smaller range.',
        f('1', '1 − x') + ' = 1 + x + x² + x³ + … and ' + f('1', '1 + x') + ' = 1 − x + x² − x³ + …'
      ],
        E('Expand √(4 + x) up to the term in x² and state the range of validity.', '(4 + x)<sup>1/2</sup> = 4<sup>1/2</sup>(1 + ' + f('x', '4') + ')<sup>1/2</sup> = 2[1 + ½(' + f('x', '4') + ') + ' + f('(½)(−½)', '2') + '(' + f('x', '4') + ')² + …]', '= 2[1 + ' + f('x', '8') + ' − ' + f('x²', '128') + '] = <b>2 + ' + f('x', '4') + ' − ' + f('x²', '64') + '</b>.', 'Valid for |' + f('x', '4') + '| &lt; 1, so <b>|x| &lt; 4</b>.') +
        E('Expand (2 − 3x)<sup>−2</sup> up to the term in x².', '2<sup>−2</sup>(1 − ' + f('3x', '2') + ')<sup>−2</sup> = ¼[1 + (−2)(−' + f('3x', '2') + ') + ' + f('(−2)(−3)', '2') + '(−' + f('3x', '2') + ')² + …]', '= ¼[1 + 3x + ' + f('27', '4') + 'x²] = <b>¼ + ¾x + ' + f('27', '16') + 'x²</b>, valid for |x| &lt; ' + f('2', '3') + '.') +
        E('Given that ' + f('5x + 1', '(x − 1)(x + 2)') + ' = ' + f('2', 'x − 1') + ' + ' + f('3', 'x + 2') + ', find the expansion in ascending powers of x up to x², and state where it is valid.', f('2', 'x − 1') + ' = −2(1 − x)<sup>−1</sup> = −2(1 + x + x² + …) = −2 − 2x − 2x².', f('3', 'x + 2') + ' = 3 × 2<sup>−1</sup>(1 + ' + f('x', '2') + ')<sup>−1</sup> = ' + f('3', '2') + '(1 − ' + f('x', '2') + ' + ' + f('x²', '4') + ') = ' + f('3', '2') + ' − ' + f('3', '4') + 'x + ' + f('3', '8') + 'x².', 'Add: <b>−½ − ' + f('11', '4') + 'x − ' + f('13', '8') + 'x²</b>.', 'The first is valid for |x| &lt; 1 and the second for |x| &lt; 2. Both are needed, so <b>|x| &lt; 1</b>. Check at x = 0: ' + f('1', '−2') + ' = −½. Correct.') +
        TP('Always rewrite x − 1 as −(1 − x) before expanding. The number 1 must come first inside the bracket.') +
        TR('When you take 4 out of (4 + x)<sup>1/2</sup> it becomes 4<sup>1/2</sup> = 2, not 4. For (2 − 3x)<sup>−2</sup> the factor is 2<sup>−2</sup> = ¼.'))
    ] },

    { g: 'P4 · WMA14', n: 'Differentiation', s: [
      S('P4.5.1 Parametric differentiation', [
        'If x and y are functions of t: <b>' + dydx + ' = ' + f('dy/dt', 'dx/dt') + '</b>.',
        'Find the gradient at a point by substituting the value of the <b>parameter</b>.',
        'If only the coordinates are given, first find the value of t at that point.',
        'Stationary points: ' + f('dy', 'dt') + ' = 0 (with ' + f('dx', 'dt') + ' ≠ 0). Tangent parallel to the y-axis: ' + f('dx', 'dt') + ' = 0.',
        'Tangent and normal equations are found in the usual way with y − y<sub>1</sub> = m(x − x<sub>1</sub>).'
      ],
        H('Where the rule comes from') + p('By the chain rule, ' + f('dy', 'dt') + ' = ' + dydx + ' × ' + f('dx', 'dt') + '. Dividing both sides by ' + f('dx', 'dt') + ' gives the result. You do not need the Cartesian equation.') +
        E('A curve has parametric equations x = t², y = t³ − 3t. Find the equation of the tangent at the point where t = 2.', 'Point: x = 4, y = 8 − 6 = 2.', f('dx', 'dt') + ' = 2t and ' + f('dy', 'dt') + ' = 3t² − 3, so ' + dydx + ' = ' + f('3t² − 3', '2t') + ' = ' + f('9', '4') + ' at t = 2.', 'y − 2 = ' + f('9', '4') + '(x − 4), so <b>4y = 9x − 28</b>.') +
        E('For the same curve, find the coordinates of the points where the tangent is parallel to the x-axis.', f('dy', 'dt') + ' = 0: 3t² − 3 = 0, so t = ±1.', 't = 1: (1, −2). t = −1: (1, 2). <b>(1, −2) and (1, 2)</b>.') +
        E('Find the equation of the normal to the ellipse x = 3 cos t, y = 2 sin t at the point where t = ' + f('π', '4') + '.', 'Point: (' + f('3√2', '2') + ', √2).', dydx + ' = ' + f('2 cos t', '−3 sin t') + ' = −' + f('2', '3') + ' at t = ' + f('π', '4') + ' (since cos t = sin t there).', 'Normal gradient = ' + f('3', '2') + '. y − √2 = ' + f('3', '2') + '(x − ' + f('3√2', '2') + ').', 'y = ' + f('3', '2') + 'x − ' + f('9√2', '4') + ' + √2, so <b>y = ' + f('3', '2') + 'x − ' + f('5√2', '4') + '</b>.') +
        E('The curve x = 2t + 1, y = 4 − t² passes through (7, −5). Find the gradient there.', '2t + 1 = 7 gives t = 3. Check y: 4 − 9 = −5. Correct.', dydx + ' = ' + f('−2t', '2') + ' = −t = <b>−3</b>.') +
        TP('Leave the gradient in terms of t until you have a numerical value of t to substitute. It keeps the algebra simple.') +
        TR(dydx + ' is ' + f('dy', 'dt') + ' divided by ' + f('dx', 'dt') + '. Writing it the other way up gives the reciprocal of the gradient.')),

      S('P4.5.2 Implicit differentiation and the derivative of a<sup>x</sup>', [
        'An <b>implicit</b> equation mixes x and y, for example x² + xy + y² = 7.',
        'Differentiate every term with respect to x. A function of y is differentiated with respect to y and then <b>multiplied by ' + dydx + '</b>.',
        f('d', 'dx') + '(y²) = 2y' + dydx + '; ' + f('d', 'dx') + '(e<sup>y</sup>) = e<sup>y</sup>' + dydx + '; ' + f('d', 'dx') + '(sin y) = cos y ' + dydx + '.',
        'Use the <b>product rule</b> for terms such as xy: ' + f('d', 'dx') + '(xy) = x' + dydx + ' + y.',
        'Collect the ' + dydx + ' terms, factorise and divide.',
        f('d', 'dx') + '(a<sup>x</sup>) = <b>a<sup>x</sup> ln a</b>.'
      ],
        H('Why the extra dy/dx appears') + p('y is a function of x, so y² is a function of a function. The chain rule gives ' + f('d', 'dx') + '(y²) = ' + f('d', 'dy') + '(y²) × ' + dydx + ' = 2y' + dydx + '.') +
        H('Proof that a<sup>x</sup> differentiates to a<sup>x</sup> ln a') + p('Let y = a<sup>x</sup>. Take logs: ln y = x ln a. Differentiate implicitly: ' + f('1', 'y') + dydx + ' = ln a. So ' + dydx + ' = y ln a = a<sup>x</sup> ln a.') +
        E('Find ' + dydx + ' for the curve x² + xy + y² = 7, and the equation of the tangent at (1, 2).', 'Differentiate: 2x + (x' + dydx + ' + y) + 2y' + dydx + ' = 0.', dydx + '(x + 2y) = −(2x + y), so ' + dydx + ' = <b>−' + f('2x + y', 'x + 2y') + '</b>.', 'At (1, 2): −' + f('4', '5') + '. Tangent: y − 2 = −' + f('4', '5') + '(x − 1), so <b>4x + 5y = 14</b>.') +
        E('Find the coordinates of the points on the curve 3x² − 2xy + y² = 12 where ' + dydx + ' = 0.', '6x − (2x' + dydx + ' + 2y) + 2y' + dydx + ' = 0.', 'Put ' + dydx + ' = 0: 6x − 2y = 0, so y = 3x.', 'Substitute into the curve: 3x² − 6x² + 9x² = 12, so 6x² = 12 and x = ±√2.', '<b>(√2, 3√2) and (−√2, −3√2)</b>.') +
        E('Find the gradient of the curve y = 2<sup>x</sup> at x = 3, and differentiate y = x3<sup>x</sup>.', dydx + ' = 2<sup>x</sup> ln 2 = 8 ln 2 = <b>5.55</b> (3 s.f.).', 'Product rule: ' + dydx + ' = 3<sup>x</sup> + x3<sup>x</sup> ln 3 = <b>3<sup>x</sup>(1 + x ln 3)</b>.') +
        E('Find ' + dydx + ' given that sin y + x²y = e<sup>2x</sup>.', 'cos y ' + dydx + ' + (x²' + dydx + ' + 2xy) = 2e<sup>2x</sup>.', dydx + '(cos y + x²) = 2e<sup>2x</sup> − 2xy, so ' + dydx + ' = <b>' + f('2e<sup>2x</sup> − 2xy', 'cos y + x²') + '</b>.') +
        TP('To find stationary points you can set dy/dx = 0 straight after differentiating, before rearranging. This saves time and reduces errors.') +
        TR('The right-hand side must be differentiated too: the derivative of the constant 7 is 0. Also, the minus sign in −2xy applies to both terms of the product rule.')),

      S('P4.5.3 Connected rates of change and forming differential equations', [
        'Use the <b>chain rule</b> to link rates: ' + f('dV', 'dt') + ' = ' + f('dV', 'dr') + ' × ' + f('dr', 'dt') + '.',
        f('dx', 'dy') + ' = 1 ÷ ' + dydx + ' lets you turn a derivative upside down.',
        '“Rate” means a derivative with respect to <b>time</b> unless told otherwise.',
        '“Is proportional to” means “= k ×”. Decreasing quantities have a <b>negative</b> rate.',
        'Sphere: V = ' + f('4', '3') + 'πr³, A = 4πr². Cone: V = ' + f('1', '3') + 'πr²h. Cylinder: V = πr²h.'
      ],
        H('Method') + '<ol><li>Write down the rate you are given and the rate you want, as derivatives.</li><li>Find a formula connecting the two variables and differentiate it.</li><li>Write the chain rule so that the unwanted terms “cancel”.</li><li>Substitute the values at the instant asked about.</li></ol>' +
        E('Air is pumped into a spherical balloon at 20 cm³ per second. Find the rate at which the radius is increasing when the radius is 5 cm.', 'Given ' + f('dV', 'dt') + ' = 20. Want ' + f('dr', 'dt') + '. V = ' + f('4', '3') + 'πr³, so ' + f('dV', 'dr') + ' = 4πr² = 100π when r = 5.', f('dr', 'dt') + ' = ' + f('dV', 'dt') + ' ÷ ' + f('dV', 'dr') + ' = ' + f('20', '100π') + ' = ' + f('1', '5π') + ' = <b>0.0637 cm s<sup>−1</sup></b>.') +
        E('Water is poured at 6 cm³ per second into an inverted cone. At every instant the radius of the water surface is half the depth h cm. Find the rate at which the depth is rising when h = 4.', 'r = ½h, so V = ' + f('1', '3') + 'π(½h)²h = ' + f('π', '12') + 'h³.', f('dV', 'dh') + ' = ' + f('π', '4') + 'h² = 4π when h = 4.', f('dh', 'dt') + ' = ' + f('6', '4π') + ' = <b>0.477 cm s<sup>−1</sup></b>.') +
        E('The radius of a circular oil patch increases at 0.5 m per minute. Find the rate of increase of its area when the radius is 6 m.', 'A = πr², so ' + f('dA', 'dr') + ' = 2πr = 12π.', f('dA', 'dt') + ' = 12π × 0.5 = <b>6π ≈ 18.8 m² per minute</b>.') +
        H('Forming a differential equation') + p('Translate the sentence one piece at a time. “The rate of decrease of the temperature θ is proportional to the difference between θ and the room temperature 20” becomes ' + f('dθ', 'dt') + ' = −k(θ − 20), with k &gt; 0. “The rate of growth of a population P is proportional to P” becomes ' + f('dP', 'dt') + ' = kP.') +
        E('Liquid leaks from a tank so that the rate of decrease of the depth h is proportional to the square root of h. When h = 4 the depth is decreasing at 0.1 m per hour. Write down a differential equation for h.', f('dh', 'dt') + ' = −k√h. Substituting: −0.1 = −k × 2, so k = 0.05.', '<b>' + f('dh', 'dt') + ' = −0.05√h</b>.') +
        TP('Write the units of each rate. They tell you which derivative it is: cm³ per second is dV/dt; cm per second is dr/dt or dh/dt.') +
        TR('Do not substitute the value of r or h before differentiating. Differentiate the general formula first, then put in the numbers.'))
    ] },

    { g: 'P4 · WMA14', n: 'Integration', s: [
      S('P4.6.1 Reverse chain rule and integration by substitution', [
        '∫' + f('f′(x)', 'f(x)') + ' dx = ln|f(x)| + c.',
        '∫f′(x)[f(x)]<sup>n</sup> dx = ' + f('[f(x)]<sup>n+1</sup>', 'n + 1') + ' + c.',
        '∫f′(x)e<sup>f(x)</sup> dx = e<sup>f(x)</sup> + c.',
        '<b>Substitution</b>: choose u, find ' + f('du', 'dx') + ', replace dx, change everything (including the <b>limits</b>) to u.',
        'For a definite integral with new limits you do not need to change back to x.',
        'Trigonometric substitutions such as x = sin θ remove square roots like √(1 − x²).'
      ],
        H('Recognising the pattern') + p('Look for a function together with its derivative (or a multiple of it). Guess the answer, differentiate the guess and adjust the constant. For example, for ∫x(x² + 3)<sup>4</sup> dx try (x² + 3)<sup>5</sup>: its derivative is 10x(x² + 3)<sup>4</sup>, which is 10 times too big, so the answer is ' + f('1', '10') + '(x² + 3)<sup>5</sup> + c.') +
        E('Find (a) ∫' + f('2x', 'x² + 1') + ' dx, (b) ∫cos x sin³x dx, (c) ∫xe<sup>x²</sup> dx.', '(a) The top is the derivative of the bottom: <b>ln(x² + 1) + c</b>.', '(b) cos x is the derivative of sin x: <b>¼ sin<sup>4</sup>x + c</b>.', '(c) The derivative of e<sup>x²</sup> is 2xe<sup>x²</sup>: <b>½e<sup>x²</sup> + c</b>.') +
        E('Use the substitution u = 2x + 1 to find the integral of x√(2x + 1) from x = 0 to x = 4.', 'x = ½(u − 1) and dx = ½ du. Limits: x = 0 gives u = 1; x = 4 gives u = 9.', 'Integral = ∫½(u − 1) × u<sup>1/2</sup> × ½ du = ¼∫(u<sup>3/2</sup> − u<sup>1/2</sup>) du', '= ¼[' + f('2', '5') + 'u<sup>5/2</sup> − ' + f('2', '3') + 'u<sup>3/2</sup>] = [' + f('1', '10') + 'u<sup>5/2</sup> − ' + f('1', '6') + 'u<sup>3/2</sup>] from 1 to 9.', '= (' + f('243', '10') + ' − ' + f('27', '6') + ') − (' + f('1', '10') + ' − ' + f('1', '6') + ') = ' + f('242', '10') + ' − ' + f('26', '6') + ' = <b>' + f('298', '15') + '</b> ≈ 19.9.') +
        E('Use the substitution x = sin θ to evaluate the integral of ' + f('1', '√(1 − x²)') + ' from x = 0 to x = ½.', 'dx = cos θ dθ. √(1 − sin²θ) = cos θ. Limits: x = 0 gives θ = 0; x = ½ gives θ = ' + f('π', '6') + '.', 'Integral = ∫' + f('cos θ', 'cos θ') + ' dθ = [θ] from 0 to ' + f('π', '6') + ' = <b>' + f('π', '6') + '</b>.') +
        E('Use u = 1 + e<sup>x</sup> to find ∫' + f('e<sup>2x</sup>', '1 + e<sup>x</sup>') + ' dx.', 'du = e<sup>x</sup> dx and e<sup>x</sup> = u − 1. e<sup>2x</sup> dx = e<sup>x</sup> × e<sup>x</sup> dx = (u − 1) du.', '∫' + f('u − 1', 'u') + ' du = ∫(1 − ' + f('1', 'u') + ') du = u − ln|u| + c = <b>1 + e<sup>x</sup> − ln(1 + e<sup>x</sup>) + c</b>.') +
        TP('Change the limits as soon as you make the substitution, and write them on the new integral. Then you never need to go back to x.') +
        TR('dx is not simply replaced by du. You must use du/dx: with u = 2x + 1, dx = ½ du. Forgetting this factor is the most common error.')),

      S('P4.6.2 Integration by parts', [
        '<b>∫u ' + f('dv', 'dx') + ' dx = uv − ∫v ' + f('du', 'dx') + ' dx</b>.',
        'Use it for a <b>product</b> of two different types of function, such as xe<sup>x</sup>, x sin x, x² ln x.',
        'Choose u to be the part that becomes <b>simpler</b> when differentiated (usually the power of x).',
        'Exception: if <b>ln x</b> is present, let u = ln x.',
        '∫ln x dx = x ln x − x + c (write ln x as 1 × ln x).',
        'Some integrals need parts <b>twice</b>, for example ∫x²e<sup>x</sup> dx.'
      ],
        H('Where the formula comes from') + p('The product rule says ' + f('d', 'dx') + '(uv) = u' + f('dv', 'dx') + ' + v' + f('du', 'dx') + '. Integrate both sides: uv = ∫u' + f('dv', 'dx') + ' dx + ∫v' + f('du', 'dx') + ' dx. Rearranging gives the formula.') +
        E('Find ∫xe<sup>2x</sup> dx.', 'u = x, ' + f('dv', 'dx') + ' = e<sup>2x</sup>; ' + f('du', 'dx') + ' = 1, v = ½e<sup>2x</sup>.', '= ½xe<sup>2x</sup> − ∫½e<sup>2x</sup> dx = <b>½xe<sup>2x</sup> − ¼e<sup>2x</sup> + c</b>.') +
        E('Find ∫x cos x dx.', 'u = x, ' + f('dv', 'dx') + ' = cos x; ' + f('du', 'dx') + ' = 1, v = sin x.', '= x sin x − ∫sin x dx = <b>x sin x + cos x + c</b>.') +
        E('Find the exact value of the integral of x² ln x from x = 1 to x = e.', 'u = ln x, ' + f('dv', 'dx') + ' = x²; ' + f('du', 'dx') + ' = ' + f('1', 'x') + ', v = ' + f('1', '3') + 'x³.', '= [' + f('1', '3') + 'x³ ln x] − ∫' + f('1', '3') + 'x² dx = [' + f('1', '3') + 'x³ ln x − ' + f('1', '9') + 'x³] from 1 to e.', '= (' + f('1', '3') + 'e³ − ' + f('1', '9') + 'e³) − (0 − ' + f('1', '9') + ') = <b>' + f('2e³ + 1', '9') + '</b> ≈ 4.57.') +
        E('Find ∫x²e<sup>x</sup> dx.', 'First: u = x², v = e<sup>x</sup>: x²e<sup>x</sup> − ∫2xe<sup>x</sup> dx.', 'Second, for ∫2xe<sup>x</sup> dx: u = 2x, v = e<sup>x</sup>: 2xe<sup>x</sup> − ∫2e<sup>x</sup> dx = 2xe<sup>x</sup> − 2e<sup>x</sup>.', 'Answer: <b>x²e<sup>x</sup> − 2xe<sup>x</sup> + 2e<sup>x</sup> + c = e<sup>x</sup>(x² − 2x + 2) + c</b>.') +
        TP('Set out u, dv/dx, du/dx and v in a small 2 × 2 table every time. For definite integrals, apply the limits to the uv part as well as to the new integral.') +
        TR('Watch the signs when the second integral is subtracted, especially with sin and cos: −∫sin x dx = +cos x.')),

      S('P4.6.3 Integration using partial fractions', [
        'Split a rational function into partial fractions, then integrate each part.',
        '∫' + f('A', 'ax + b') + ' dx = ' + f('A', 'a') + 'ln|ax + b| + c.',
        '∫' + f('B', '(x + a)²') + ' dx = −' + f('B', 'x + a') + ' + c (this is a power, not a log).',
        'Combine the logs with the log laws to reach the form the question asks for, such as ln k.',
        'For an improper fraction, the constant or polynomial part is integrated normally.'
      ],
        E('Find the exact value of the integral of ' + f('5x + 1', '(x − 1)(x + 2)') + ' from x = 2 to x = 4.', 'From section P4.2.1 this is ' + f('2', 'x − 1') + ' + ' + f('3', 'x + 2') + '.', 'Integral = [2 ln|x − 1| + 3 ln|x + 2|] from 2 to 4 = (2 ln 3 + 3 ln 6) − (2 ln 1 + 3 ln 4).', '= ln 9 + ln 216 − ln 64 = ln(' + f('9 × 216', '64') + ') = <b>ln(' + f('243', '8') + ')</b>.') +
        E('Find ∫' + f('4x² + 11x + 9', '(x + 1)²(x + 3)') + ' dx.', 'Partial fractions: ' + f('1', 'x + 1') + ' + ' + f('1', '(x + 1)²') + ' + ' + f('3', 'x + 3') + '.', 'Integral = <b>ln|x + 1| − ' + f('1', 'x + 1') + ' + 3 ln|x + 3| + c</b>.') +
        E('Find ∫' + f('2x² + 3x − 4', '(x − 1)(x + 2)') + ' dx.', 'This equals 2 + ' + f('1', '3(x − 1)') + ' + ' + f('2', '3(x + 2)') + '.', 'Integral = <b>2x + ' + f('1', '3') + 'ln|x − 1| + ' + f('2', '3') + 'ln|x + 2| + c</b>.') +
        E('Find ∫' + f('1', 'x² − 9') + ' dx.', f('1', '(x − 3)(x + 3)') + ' = ' + f('A', 'x − 3') + ' + ' + f('B', 'x + 3') + '. 1 = A(x + 3) + B(x − 3): x = 3 gives A = ' + f('1', '6') + '; x = −3 gives B = −' + f('1', '6') + '.', 'Integral = ' + f('1', '6') + 'ln|x − 3| − ' + f('1', '6') + 'ln|x + 3| + c = <b>' + f('1', '6') + 'ln|' + f('x − 3', 'x + 3') + '| + c</b>.') +
        TP('If the denominator has a term like (3 − x), remember the chain rule: ∫' + f('1', '3 − x') + ' dx = −ln|3 − x| + c, with a minus sign.') +
        TR('∫' + f('1', '(x + 1)²') + ' dx is not ln(x + 1)². It is ∫(x + 1)<sup>−2</sup> dx = −(x + 1)<sup>−1</sup> + c.')),

      S('P4.6.4 Areas under parametric curves and volumes of revolution', [
        'Area under a parametric curve: <b>∫y ' + f('dx', 'dt') + ' dt</b>, with limits that are values of <b>t</b>.',
        '<b>Volume of revolution</b> about the x-axis: <b>V = π∫y² dx</b> from x = a to x = b.',
        'For a parametric curve: V = π∫y² ' + f('dx', 'dt') + ' dt.',
        'Square y first and simplify before integrating.',
        'Volumes can be added or subtracted: a solid with a hole is (outer volume) − (inner volume).',
        'Useful checks: cone ' + f('1', '3') + 'πr²h, cylinder πr²h, sphere ' + f('4', '3') + 'πr³.'
      ],
        figVol + H('Why V = π∫y² dx') + p('Cut the solid into thin slices perpendicular to the x-axis. Each slice is almost a disc with radius y and thickness δx, so its volume is about πy²δx. Adding all the slices and letting the thickness tend to zero gives the integral.') +
        E('The region under y = x² + 1 between x = 0 and x = 1 is rotated through 360° about the x-axis. Find the volume.', 'y² = x<sup>4</sup> + 2x² + 1.', 'V = π[' + f('1', '5') + 'x<sup>5</sup> + ' + f('2', '3') + 'x³ + x] from 0 to 1 = π(' + f('1', '5') + ' + ' + f('2', '3') + ' + 1) = <b>' + f('28π', '15') + '</b>.') +
        E('Find the volume generated when the region under y = sin x, 0 ≤ x ≤ π, is rotated through 2π radians about the x-axis.', 'V = π∫sin²x dx = π∫½(1 − cos 2x) dx = π[½x − ¼ sin 2x] from 0 to π.', '= π(' + f('π', '2') + ' − 0) = <b>' + f('π²', '2') + '</b>.') +
        E('A curve has parametric equations x = t³, y = t², t ≥ 0. Find the area under the curve between t = 0 and t = 2, and the volume when this region is rotated about the x-axis.', f('dx', 'dt') + ' = 3t².', 'Area = ∫t² × 3t² dt = [' + f('3', '5') + 't<sup>5</sup>] from 0 to 2 = <b>' + f('96', '5') + '</b> = 19.2.', 'Volume = π∫(t²)² × 3t² dt = π[' + f('3', '7') + 't<sup>7</sup>] from 0 to 2 = <b>' + f('384π', '7') + '</b>.', 'Check the area with the Cartesian form y = x<sup>2/3</sup>: [' + f('3', '5') + 'x<sup>5/3</sup>] from 0 to 8 = ' + f('3', '5') + ' × 32 = 19.2. Correct.') +
        E('The line y = ½x from x = 0 to x = 6 is rotated about the x-axis. Find the volume and check it with the formula for a cone.', 'V = π∫¼x² dx = π[' + f('1', '12') + 'x³] from 0 to 6 = <b>18π</b>.', 'Cone: radius 3, height 6: ' + f('1', '3') + 'π × 9 × 6 = 18π. Correct.') +
        TP('For parametric limits, convert the x-limits into t-values by solving x = a and x = b. The lower limit of the integral is the t that gives the left-hand end.') +
        TR('The formula is π∫y² dx, not π(∫y dx)². Square the function first, then integrate. And do not forget the π.')),

      S('P4.6.5 Differential equations: separating the variables', [
        'A first-order differential equation ' + dydx + ' = f(x)g(y) is solved by <b>separating the variables</b>: ∫' + f('1', 'g(y)') + ' dy = ∫f(x) dx.',
        'The <b>general solution</b> contains a constant c. Only one constant is needed.',
        'A <b>particular solution</b> uses a given condition (boundary or initial condition) to find c.',
        'If ln appears, write the constant as ln A to simplify: ln y = kx + c gives y = Ae<sup>kx</sup>.',
        'In models, interpret the solution: what happens as t → ∞? Is the model realistic?'
      ],
        H('Method') + '<ol><li>Move all the y terms (with dy) to one side and all the x terms (with dx) to the other.</li><li>Integrate both sides and add one constant.</li><li>Use the condition to find the constant.</li><li>Rearrange to the form asked for (often y = …).</li></ol>' +
        E('Solve ' + dydx + ' = xy, given that y = 2 when x = 0.', '∫' + f('1', 'y') + ' dy = ∫x dx, so ln y = ½x² + c.', 'At x = 0, y = 2: c = ln 2. So ln y − ln 2 = ½x², ln(' + f('y', '2') + ') = ½x².', '<b>y = 2e<sup>x²/2</sup></b>.') +
        E('Solve ' + dydx + ' = y² cos x, given that y = 1 when x = 0.', '∫y<sup>−2</sup> dy = ∫cos x dx, so −' + f('1', 'y') + ' = sin x + c.', 'At x = 0, y = 1: −1 = c. So ' + f('1', 'y') + ' = 1 − sin x and <b>y = ' + f('1', '1 − sin x') + '</b>.') +
        E('A liquid cools so that ' + f('dθ', 'dt') + ' = −k(θ − 20), where θ °C is its temperature after t minutes. Initially θ = 80 and after 10 minutes θ = 50. Find θ in terms of t and the time taken to reach 30 °C.', '∫' + f('1', 'θ − 20') + ' dθ = ∫−k dt, so ln(θ − 20) = −kt + c, so θ − 20 = Ae<sup>−kt</sup>.', 't = 0, θ = 80: A = 60. t = 10, θ = 50: 30 = 60e<sup>−10k</sup>, so k = ' + f('ln 2', '10') + ' = 0.0693.', '<b>θ = 20 + 60e<sup>−0.0693t</sup></b>.', 'θ = 30: e<sup>−kt</sup> = ' + f('1', '6') + ', so t = ' + f('ln 6', 'k') + ' = ' + f('10 ln 6', 'ln 2') + ' = <b>25.8 minutes</b>.') +
        E('Solve ' + f('dx', 'dt') + ' = x(2 − x), given that x = 1 when t = 0 and 0 &lt; x &lt; 2.', f('1', 'x(2 − x)') + ' = ' + f('1', '2x') + ' + ' + f('1', '2(2 − x)') + '. So ∫(' + f('1', '2x') + ' + ' + f('1', '2(2 − x)') + ') dx = ∫dt.', '½ ln x − ½ ln(2 − x) = t + c, so ½ ln(' + f('x', '2 − x') + ') = t + c. At t = 0, x = 1: c = 0.', f('x', '2 − x') + ' = e<sup>2t</sup>, so x = 2e<sup>2t</sup> − xe<sup>2t</sup>, so <b>x = ' + f('2e<sup>2t</sup>', '1 + e<sup>2t</sup>') + '</b>. As t → ∞, x → 2.') +
        TP('Put the constant in as soon as you integrate, and find it before rearranging if that is easier. Adding c at the end, after taking exponentials, is wrong.') +
        TR('e<sup>kt + c</sup> is e<sup>c</sup> × e<sup>kt</sup> = Ae<sup>kt</sup>. It is not e<sup>kt</sup> + e<sup>c</sup>.'))
    ] },

    { g: 'P4 · WMA14', n: 'Vectors', s: [
      S('P4.7.1 Vectors in two and three dimensions', [
        'A <b>vector</b> has size and direction. In components: a = xi + yj + zk, or as a column with x, y, z.',
        '<b>Magnitude</b>: |a| = √(x² + y² + z²).',
        'A <b>unit vector</b> has magnitude 1. The unit vector in the direction of a is a ÷ |a|.',
        'The <b>position vector</b> of A is the vector from the origin O to A. <b>AB = b − a</b>.',
        'Distance between A and B = |b − a|.',
        'Vectors are <b>parallel</b> if one is a scalar multiple of the other.'
      ],
        H('Adding and subtracting') + p('Add or subtract vectors component by component. Geometrically, a + b means “go along a, then along b” (the triangle law). The vector from A to B is found by going from A back to the origin (−a) and then out to B (+b), so AB = b − a.') +
        H('Points dividing a line') + p('If P divides AB in the ratio m : n, then AP = ' + f('m', 'm + n') + 'AB, so the position vector of P is a + ' + f('m', 'm + n') + '(b − a). The midpoint is ½(a + b).') +
        E('Given a = 2i − 3j + 6k, find |a| and the unit vector in the direction of a.', '|a| = √(4 + 9 + 36) = √49 = <b>7</b>.', 'Unit vector = <b>' + f('1', '7') + '(2i − 3j + 6k)</b>.') +
        E('A and B have coordinates (1, 2, 3) and (4, −2, 15). Find the vector AB, the distance AB, and the position vector of the point P on AB such that AP : PB = 1 : 2.', 'AB = (4 − 1)i + (−2 − 2)j + (15 − 3)k = <b>3i − 4j + 12k</b>.', '|AB| = √(9 + 16 + 144) = √169 = <b>13</b>.', 'OP = OA + ' + f('1', '3') + 'AB = (1 + 1)i + (2 − ' + f('4', '3') + ')j + (3 + 4)k = <b>2i + ' + f('2', '3') + 'j + 7k</b>.') +
        E('The vectors pi + 6j − 9k and 2i − 4j + qk are parallel. Find p and q.', 'The j components give the multiplier: 6 = λ(−4), so λ = −' + f('3', '2') + '.', 'p = −' + f('3', '2') + ' × 2 = <b>−3</b>. −9 = −' + f('3', '2') + 'q, so <b>q = 6</b>.') +
        E('A, B and C have position vectors i + 2j, 4i + 6j and 10i + 14j. Show that A, B and C lie on a straight line.', 'AB = 3i + 4j and BC = 6i + 8j = 2AB.', 'AB and BC are parallel and share the point B, so <b>A, B and C are collinear</b>.') +
        TP('Draw a quick sketch even for 3D questions. Labelling O, A and B makes it clear which vectors must be added or subtracted.') +
        TR('AB = b − a, not a − b. “End minus start”. The wrong order reverses the direction of the vector.')),

      S('P4.7.2 Vector equations of lines', [
        'A line through the point with position vector a, in the direction b: <b>r = a + λb</b>.',
        'A line through points A and B: r = a + λ(b − a).',
        'Each value of the parameter λ gives one point on the line.',
        'Two lines are <b>parallel</b> if their direction vectors are multiples of each other.',
        'To find where two lines <b>intersect</b>, equate components, solve two equations for λ and μ, and <b>check the third</b>.',
        'Lines in 3D that are not parallel and do not meet are called <b>skew</b>.'
      ],
        figLine + H('Testing whether a point is on a line') + p('Set the position vector of the point equal to a + λb. Each component gives a value of λ. If all three values are the same, the point is on the line.') +
        E('Find a vector equation of the line through A(1, 2, 3) and B(4, −2, 15), and show that C(7, −6, 27) lies on it.', 'Direction AB = 3i − 4j + 12k. <b>r = i + 2j + 3k + λ(3i − 4j + 12k)</b>.', 'For C: 1 + 3λ = 7 gives λ = 2; 2 − 4λ = −6 gives λ = 2; 3 + 12λ = 27 gives λ = 2.', 'The same λ works in all three components, so <b>C lies on the line</b>.') +
        E('The lines l<sub>1</sub>: r = i + 2k + λ(2i + j − k) and l<sub>2</sub>: r = 4i + 4j − 3k + μ(i − 2j + 3k) intersect. Find the point of intersection.', 'i: 1 + 2λ = 4 + μ. j: λ = 4 − 2μ. k: 2 − λ = −3 + 3μ.', 'Substitute λ = 4 − 2μ into the first: 1 + 8 − 4μ = 4 + μ, so μ = 1 and λ = 2.', 'Check in the k equation: 2 − 2 = 0 and −3 + 3 = 0. They agree, so the lines meet.', 'Point: i + 2k + 2(2i + j − k) = <b>5i + 2j</b>, the point (5, 2, 0).') +
        E('Show that the lines r = i + 2k + λ(2i + j − k) and r = 4i + 4j − 2k + μ(i − 2j + 3k) are skew.', 'The directions are not multiples of each other, so the lines are not parallel.', 'The i and j equations are the same as before, giving μ = 1 and λ = 2.', 'k: left 2 − 2 = 0, right −2 + 3 = 1. These are not equal, so the lines do not meet.', 'Not parallel and not intersecting, so <b>the lines are skew</b>.') +
        TP('Use different letters (λ and μ) for the two lines. After solving, substitute back into both lines: you should get the same point from each.') +
        TR('Solving only two of the three equations does not prove the lines meet. You must show that the third equation is also satisfied.')),

      S('P4.7.3 The scalar product, angles and perpendicular distance', [
        '<b>Scalar (dot) product</b>: a · b = a<sub>1</sub>b<sub>1</sub> + a<sub>2</sub>b<sub>2</sub> + a<sub>3</sub>b<sub>3</sub> = |a||b| cos θ.',
        'Angle between vectors: cos θ = ' + f('a · b', '|a||b|') + '.',
        'a and b are <b>perpendicular</b> if and only if a · b = 0 (for non-zero vectors).',
        'The angle between two <b>lines</b> is the angle between their <b>direction vectors</b>. If cos θ is negative, the acute angle is 180° − θ.',
        'Foot of the perpendicular from Q to a line: write the general point F on the line, then solve QF · b = 0.',
        'Area of triangle ABC = ½|AB||AC| sin A.'
      ],
        figDot +
        E('Find the acute angle between the lines with direction vectors 2i + j − k and i − 2j + 3k.', 'Dot product = 2 − 2 − 3 = −3. Magnitudes: √6 and √14.', 'cos θ = ' + f('−3', '√84') + ' = −0.3273, so θ = 109.1°.', 'The acute angle is 180° − 109.1° = <b>70.9°</b>.') +
        E('The vectors pi + 2j − k and 3i + pj + 4k are perpendicular. Find p.', 'Dot product = 3p + 2p − 4 = 0, so <b>p = 0.8</b>.') + figFoot +
        E('The line l has equation r = i + 2k + λ(2i + j − k). The point Q has coordinates (2, 9, 1). Find the foot F of the perpendicular from Q to l and the shortest distance from Q to l.', 'A general point on l is F(1 + 2λ, λ, 2 − λ).', 'QF = (1 + 2λ − 2)i + (λ − 9)j + (2 − λ − 1)k = (2λ − 1)i + (λ − 9)j + (1 − λ)k.', 'QF · (2i + j − k) = 0: 2(2λ − 1) + (λ − 9) − (1 − λ) = 6λ − 12 = 0, so λ = 2.', 'F is <b>(5, 2, 0)</b>. QF = 3i − 7j − k, so the distance is √(9 + 49 + 1) = <b>√59</b> ≈ 7.68.') +
        E('A, B and C are the points (1, 2, 3), (3, 3, 1) and (2, 5, 5). Find angle BAC and the area of triangle ABC.', 'AB = 2i + j − 2k, |AB| = 3. AC = i + 3j + 2k, |AC| = √14.', 'AB · AC = 2 + 3 − 4 = 1. cos A = ' + f('1', '3√14') + ' = 0.0891, so A = <b>84.9°</b>.', 'Area = ½ × 3 × √14 × sin 84.9° = <b>5.59</b> (3 s.f.). The exact value is ½√125 = ' + f('5√5', '2') + '.') +
        TP('For the angle at a vertex, both vectors must point away from that vertex. For angle BAC use AB and AC, not BA and AC.') +
        TR('When finding the angle between two lines, use only the direction vectors. The position vectors (the “starting points”) have nothing to do with the angle.'))
    ] }
  ]);
})();
