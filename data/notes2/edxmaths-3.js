/* EduVerse — Edexcel IAL Mathematics detailed notes, part 3 (P3 WMA13). Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var S = function (t, k, b) { return { t: t, b: '<ul><li>' + k.join('</li><li>') + '</li></ul>' + b }; };
  var E = function () { return ex('<p>' + [].slice.call(arguments).join('</p><p>') + '</p>'); };
  var TP = function (s) { return tip('<p>' + s + '</p>'); }, TR = function (s) { return trap('<p>' + s + '</p>'); };
  var H = function (s) { return '<h4>' + s + '</h4>'; }, p = function (s) { return '<p>' + s + '</p>'; };
  var dydx = f('dy', 'dx');

  var figInv = fig(300, 215, AX(50, 190, 20, 288, 8, 205) + plot(function (x) { return x * x + 1; }, 0, 1.85, 50, 190, 40, 40, 'g') + plot(function (x) { return Math.sqrt(x - 1); }, 1, 5.4, 50, 190, 40, 40, 'b', 120) + L(50, 190, 222, 18, 'd dash') +
    D(50, 150, 'g') + D(90, 190, 'b') + T(132, 40, 'y = f(x)', 'start', 'g') + T(200, 152, 'y = f⁻¹(x)', 'start', 'b') + T(226, 22, 'y = x', 'start', 'sm') + T(44, 146, '1', 'end', 'sm') + T(90, 204, '1', 'middle', 'sm'),
    'The graph of the inverse function is the reflection of y = f(x) in the line y = x. Domain and range swap.');
  var figMod = fig(360, 215, AX(110, 190, 20, 345, 8, 208) + plot(function (x) { return Math.abs(2 * x - 1); }, -2.4, 5.6, 110, 190, 30, 14, 'g', 160) + L(38, 167.6, 290, 50, 'b') + D(80, 148) + D(260, 64) +
    T(58, 184, '(−1, 3)', 'middle', 'sm') + T(252, 56, '(5, 9)', 'end', 'sm') + T(292, 80, 'y = |2x − 1|', 'start', 'g') + T(296, 46, 'y = x + 4', 'start', 'b') + T(125, 204, '½', 'middle', 'sm'),
    'y = |2x − 1| is a V shape with its vertex on the x-axis at x = ½. It meets y = x + 4 at two points.');
  var figSec = fig(410, 205, AX(40, 102, 20, 402, 8, 198, 'x°', 'y') + [[0, 69], [111, 249], [291, 360]].map(function (r) { return plot(function (x) { return 1 / Math.cos(x * Math.PI / 180); }, r[0], r[1], 40, 102, 0.9, 30, 'g'); }).join('') +
    plot(function (x) { return Math.cos(x * Math.PI / 180); }, 0, 360, 40, 102, 0.9, 30, 'b dash') + L(121, 12, 121, 196, 'd dash') + L(283, 12, 283, 196, 'd dash') + T(34, 76, '1', 'end', 'sm') + T(34, 136, '−1', 'end', 'sm') + T(127, 196, '90', 'start', 'sm') + T(289, 196, '270', 'start', 'sm') + T(202, 150, 'y = sec x', 'middle', 'g') + T(202, 90, 'y = cos x', 'middle', 'b'),
    'y = sec x (gold) is the reciprocal of y = cos x (blue dashed). It has asymptotes where cos x = 0 and never lies between −1 and 1.');
  var figArc = fig(420, 205, AX(110, 105, 20, 200, 12, 198) + plot(function (x) { return Math.asin(x); }, -1, 1, 110, 105, 70, 48, 'g', 120) + D(180, 29.6, 'g') + D(40, 180.4, 'g') + T(186, 26, '(1, π/2)', 'start', 'sm') + T(46, 196, '(−1, −π/2)', 'start', 'sm') + T(60, 40, 'y = arcsin x', 'middle', 'g') +
    AX(310, 180, 225, 405, 12, 198) + plot(function (x) { return Math.acos(x); }, -1, 1, 310, 180, 70, 48, 'b', 120) + D(240, 29.2, 'b') + D(380, 180, 'b') + D(310, 104.6, 'b') + T(246, 22, '(−1, π)', 'start', 'sm') + T(318, 100, 'π/2', 'start', 'sm') + T(380, 196, '1', 'middle', 'sm') + T(368, 60, 'y = arccos x', 'middle', 'b'),
    'The inverse functions arcsin x (range −π/2 to π/2) and arccos x (range 0 to π). Both have domain −1 ≤ x ≤ 1.');
  var figLn = fig(360, 215, AX(120, 140, 15, 348, 8, 208) + plot(function (x) { return Math.exp(x); }, -3.2, 1.42, 120, 140, 32, 32, 'g') + plot(function (x) { return Math.log(x); }, 0.12, 6.8, 120, 140, 32, 32, 'b', 120) + L(56, 204, 250, 10, 'd dash') + D(120, 108, 'g') + D(152, 140, 'b') +
    T(112, 104, '1', 'end', 'sm') + T(154, 156, '1', 'start', 'sm') + T(28, 126, 'y = eˣ', 'start', 'g') + T(290, 78, 'y = ln x', 'start', 'b') + T(254, 16, 'y = x', 'start', 'sm'),
    'y = eˣ and y = ln x are inverse functions, so each graph is the reflection of the other in y = x.');
  var figSign = fig(340, 190, AX(40, 110, 20, 325, 10, 182) + plot(function (x) { return 0.25 * x * x * x - 2; }, 0.3, 2.62, 40, 110, 90, 30, 'g') + L(184, 110, 184, 139.3, 'b') + L(256, 110, 256, 66.3, 'b') + D(184, 139.3) + D(256, 66.3) + D(220, 110, 'g') +
    T(184, 100, 'a', 'middle', 'sm') + T(262, 126, 'b', 'middle', 'sm') + T(176, 130, 'f(a) &lt; 0', 'end', 'b') + T(264, 62, 'f(b) &gt; 0', 'start', 'b') + T(222, 126, 'root', 'start', 'sm'),
    'If f is continuous and f(a) and f(b) have opposite signs, the curve must cross the x-axis between a and b.');
  var figIter = fig(320, 205, AX(40, 180, 20, 305, 8, 198) + L(40, 180, 212, 8, 'd') + T(216, 14, 'y = x', 'start', 'sm') + plot(function (x) { return 1 + 0.8 * Math.sqrt(x); }, 0.02, 4.6, 40, 180, 55, 55, 'g', 120) + T(296, 52, 'y = g(x)', 'end', 'g') +
    P('M56.5 180 L56.5 101 L119.1 101 L119.1 72.3 L147.7 72.3 L147.7 63.4 L156.6 63.4', 'b') + T(56, 194, 'x₀', 'middle', 'sm') + T(119, 194, 'x₁', 'middle', 'sm') + T(148, 194, 'x₂', 'middle', 'sm') + L(119.1, 101, 119.1, 180, 'd dash') + L(147.7, 72.3, 147.7, 180, 'd dash'),
    'Iteration xₙ₊₁ = g(xₙ): go up to the curve, across to y = x, and repeat. The staircase moves towards the root.');

  N.part('alevel_edx/edx_maths_yma01', 3, [
    { g: 'P3 · WMA13', n: 'Algebra and functions', s: [
      S('P3.1.1 Algebraic fractions', [
        'To <b>simplify</b>: factorise the numerator and denominator fully, then cancel common <b>factors</b> (never single terms).',
        'To <b>multiply</b>: cancel, then multiply tops and bottoms. To <b>divide</b>: turn the second fraction upside down and multiply.',
        'To <b>add or subtract</b>: use the <b>lowest common denominator</b>.',
        'An <b>improper</b> fraction (degree of top ≥ degree of bottom) is divided out: ' + f('F(x)', 'divisor') + ' = quotient + ' + f('remainder', 'divisor') + '.',
        'x² − a² = (x − a)(x + a) appears very often.'
      ],
        H('Finding the lowest common denominator') + p('Factorise every denominator first. The lowest common denominator contains each different factor once (or to its highest power). For ' + f('1', 'x² − 4') + ' and ' + f('1', 'x + 2') + ' the common denominator is (x − 2)(x + 2), not (x² − 4)(x + 2).') +
        E('Simplify ' + f('x² − 9', 'x² + x − 12') + '.', f('(x − 3)(x + 3)', '(x + 4)(x − 3)') + ' = <b>' + f('x + 3', 'x + 4') + '</b>.') +
        E('Write ' + f('3', 'x + 1') + ' − ' + f('2', 'x − 2') + ' as a single fraction.', f('3(x − 2) − 2(x + 1)', '(x + 1)(x − 2)') + ' = ' + f('3x − 6 − 2x − 2', '(x + 1)(x − 2)') + ' = <b>' + f('x − 8', '(x + 1)(x − 2)') + '</b>.') +
        E('Write ' + f('2x² + 5x − 1', 'x + 3') + ' in the form Ax + B + ' + f('C', 'x + 3') + '.', 'Divide: 2x² ÷ x = 2x; 2x(x + 3) = 2x² + 6x; subtract to get −x − 1.', '−x ÷ x = −1; −1(x + 3) = −x − 3; subtract to get 2.', '<b>2x − 1 + ' + f('2', 'x + 3') + '</b>. Check: (x + 3)(2x − 1) + 2 = 2x² + 5x − 3 + 2. Correct.') +
        E('f(x) = 1 − ' + f('3', 'x + 2') + ' + ' + f('3', '(x + 2)²') + '. Show that f(x) = ' + f('x² + x + 1', '(x + 2)²') + ' and hence show that f(x) &gt; 0 for all x ≠ −2.', 'Common denominator (x + 2)²: f(x) = ' + f('(x + 2)² − 3(x + 2) + 3', '(x + 2)²') + '.', 'Top = x² + 4x + 4 − 3x − 6 + 3 = x² + x + 1, as required.', 'x² + x + 1 = (x + ½)² + ¾ &gt; 0, and (x + 2)² &gt; 0 for x ≠ −2. A positive number divided by a positive number is positive, so <b>f(x) &gt; 0</b>.') +
        TP('These questions often begin a longer question on functions or differentiation. A simplified form makes the later parts much easier, so take care here.') +
        TR('You cannot cancel the x² in ' + f('x² − 9', 'x² + x − 12') + '. Only whole factors that multiply the entire top and the entire bottom can be cancelled.')),

      S('P3.1.2 Functions: domain, range, composite and inverse functions', [
        'A <b>function</b> gives exactly one output for each input. The <b>domain</b> is the set of inputs; the <b>range</b> is the set of outputs.',
        'A function is <b>one-to-one</b> if each output comes from only one input. Only one-to-one functions have an inverse.',
        '<b>Composite</b> fg(x) means f(g(x)): do <b>g first</b>, then f.',
        '<b>Inverse</b> f<sup>−1</sup> undoes f: ff<sup>−1</sup>(x) = f<sup>−1</sup>f(x) = x.',
        'Domain of f<sup>−1</sup> = range of f. Range of f<sup>−1</sup> = domain of f.',
        'The graph of y = f<sup>−1</sup>(x) is the <b>reflection</b> of y = f(x) in the line y = x.'
      ],
        H('Finding the range') + p('Sketch the graph over the given domain and read off the y-values it takes. For a quadratic, complete the square to find the turning point. For exponential functions remember e<sup>x</sup> &gt; 0. Write the range using f(x) or y, not x: for example f(x) ≥ 3.') +
        H('Finding an inverse') + '<ol><li>Write y = f(x).</li><li>Rearrange to make x the subject.</li><li>Swap the letters so the answer is in terms of x.</li><li>State the domain of f<sup>−1</sup>, which is the range of f.</li></ol>' + figInv +
        E('f(x) = 2x + 3 and g(x) = x² − 1, both with domain all real numbers. Find fg(x) and gf(x), and solve fg(x) = gf(x).', 'fg(x) = f(x² − 1) = 2(x² − 1) + 3 = <b>2x² + 1</b>.', 'gf(x) = g(2x + 3) = (2x + 3)² − 1 = <b>4x² + 12x + 8</b>.', '2x² + 1 = 4x² + 12x + 8 gives 2x² + 12x + 7 = 0, so x = ' + f('−12 ± √(144 − 56)', '4') + ' = <b>' + f('−6 ± √22', '2') + '</b>.') +
        E('f(x) = ' + f('3x + 1', 'x − 2') + ', x ≠ 2. Find f<sup>−1</sup>(x) and state its domain.', 'y(x − 2) = 3x + 1, so xy − 2y = 3x + 1, so xy − 3x = 2y + 1, so x(y − 3) = 2y + 1.', 'x = ' + f('2y + 1', 'y − 3') + ', so <b>f<sup>−1</sup>(x) = ' + f('2x + 1', 'x − 3') + ', x ≠ 3</b>.') +
        E('f(x) = x² − 4x + 7 with domain x ≥ 2. Find the range of f, and find f<sup>−1</sup>(x) with its domain.', 'f(x) = (x − 2)² + 3. On x ≥ 2 the smallest value is 3, so the range is <b>f(x) ≥ 3</b>. On this domain f is one-to-one.', 'y − 3 = (x − 2)², so x − 2 = +√(y − 3). The positive root is taken because x ≥ 2.', '<b>f<sup>−1</sup>(x) = 2 + √(x − 3), x ≥ 3</b>.') +
        E('g(x) = e<sup>2x</sup> + 3, x real. Find g<sup>−1</sup>(x), its domain, and solve g<sup>−1</sup>(x) = 0.', 'y − 3 = e<sup>2x</sup>, so 2x = ln(y − 3). <b>g<sup>−1</sup>(x) = ½ ln(x − 3), x &gt; 3</b> (the range of g is g(x) &gt; 3).', 'g<sup>−1</sup>(x) = 0 means x = g(0) = 1 + 3 = <b>4</b>.') +
        TP('The curves y = f(x) and y = f<sup>−1</sup>(x) meet on the line y = x (when they meet for an increasing function). So to solve f(x) = f<sup>−1</sup>(x) it is usually easier to solve f(x) = x.') +
        TR('fg(x) is not f(x) × g(x), and the order matters: fg and gf are usually different. Also f<sup>−1</sup>(x) is not ' + f('1', 'f(x)') + '.')),

      S('P3.1.3 The modulus function', [
        'The <b>modulus</b> |x| is the size of x without its sign: |x| = x if x ≥ 0 and |x| = −x if x &lt; 0.',
        '<b>y = |f(x)|</b>: reflect in the x-axis every part of y = f(x) that is <b>below</b> the x-axis.',
        '<b>y = f(|x|)</b>: keep the part for x ≥ 0 and reflect it in the <b>y-axis</b>.',
        'To solve |f(x)| = g(x): solve f(x) = g(x) and −f(x) = g(x), then <b>check</b> each answer.',
        '|x − a| &lt; b means a − b &lt; x &lt; a + b.',
        'For inequalities, sketch both graphs, find the intersection points and read off the answer.'
      ],
        figMod + H('Graph of y = |ax + b|') + p('The graph is a V shape. The vertex is on the x-axis where ax + b = 0. The right-hand arm has gradient a and the left-hand arm has gradient −a (for a &gt; 0). The y-intercept is |b|.') +
        H('Why checking is necessary') + p('When you remove the modulus signs you assume something about the sign of the inside. If your answer does not agree with that assumption it is not a real solution. A sketch shows how many solutions to expect.') +
        E('Solve |2x − 1| = 5.', '2x − 1 = 5 gives x = 3. 2x − 1 = −5 gives x = −2. <b>x = 3 or x = −2</b>.') +
        E('Solve |3x − 2| = x + 4.', '3x − 2 = x + 4 gives x = 3. Check: |7| = 7 and 3 + 4 = 7. Valid.', '−(3x − 2) = x + 4 gives −4x = 2, x = −½. Check: |−3.5| = 3.5 and −½ + 4 = 3.5. Valid.', '<b>x = 3 or x = −½</b>.') +
        E('Solve |x + 1| = 2x − 4.', 'x + 1 = 2x − 4 gives x = 5. Check: 6 = 6. Valid.', '−(x + 1) = 2x − 4 gives x = 1. Check: left side 2, right side −2. Not valid.', '<b>x = 5 only</b>. A modulus can never equal a negative number.') +
        E('Solve |2x − 1| &lt; x + 4.', 'The graphs meet where 2x − 1 = x + 4 (x = 5) and where −(2x − 1) = x + 4 (x = −1).', 'From the sketch, the V is below the line between these points: <b>−1 &lt; x &lt; 5</b>.') +
        E('The curve y = f(x) has a minimum at (3, −4) and passes through (0, 5). Describe the corresponding points on y = |f(x)| and y = f(|x|).', 'y = |f(x)|: the point below the axis is reflected, so (3, −4) becomes a maximum at <b>(3, 4)</b>. (0, 5) stays.', 'y = f(|x|): the right side is kept and copied to the left, so there are minimum points at <b>(3, −4) and (−3, −4)</b>, with (0, 5) unchanged.') +
        TP('Draw the sketch first. It tells you the number of solutions and which branch of the V gives each solution, so you know what to expect before doing any algebra.') +
        TR('Squaring both sides is allowed for |f(x)| = |g(x)|, but for |f(x)| = g(x) it can create false solutions. Always substitute your answers into the original equation.')),

      S('P3.1.4 Combinations of transformations', [
        'P3 combines two or more of the P1 transformations, for example y = 2f(x − 1) + 3.',
        'For y = af(x) + b: <b>stretch</b> by a parallel to the y-axis first, <b>then translate</b> b up.',
        'For y = f(ax + b): translate by −b <b>first</b>, then stretch by ' + f('1', 'a') + ' parallel to the x-axis. Or write f(a(x + ' + f('b', 'a') + ')) and stretch first.',
        'Changes outside the bracket affect y; changes inside affect x. The two directions do not interfere with each other.',
        'Mapping of a point for y = af(x − c) + b: (x, y) → (x + c, ay + b).'
      ],
        H('Order of transformations') + p('For the y-direction follow the normal order of operations: multiply, then add. So y = 2f(x) + 3 doubles the y-values and then adds 3. For the x-direction the order is reversed, because everything inside the bracket acts in the opposite way. The safest method is to follow one point: ask what x-value must go in to give the old point.') +
        E('The curve y = f(x) has a minimum point at (4, −2). Find the coordinates of the minimum point on y = 2f(x − 1) + 3.', 'x: translate 1 to the right: 4 + 1 = 5.', 'y: multiply by 2, then add 3: 2(−2) + 3 = −1.', 'Minimum at <b>(5, −1)</b>.') +
        E('For the same curve, find the image of (4, −2) under (a) y = 3f(2x) − 1, (b) y = −f(x + 2).', '(a) x is halved: 2. y: 3(−2) − 1 = −7. Point <b>(2, −7)</b>.', '(b) x: 4 − 2 = 2. y: −(−2) = 2. Point <b>(2, 2)</b>, which is now a maximum.') +
        E('Describe the transformations that map y = e<sup>x</sup> to y = 2e<sup>x−3</sup> + 1, and state the asymptote and y-intercept of the new curve.', 'Translation 3 units right; stretch parallel to the y-axis, scale factor 2; translation 1 unit up.', 'The asymptote y = 0 becomes <b>y = 1</b>. When x = 0, y = 2e<sup>−3</sup> + 1 ≈ <b>1.10</b>.') +
        E('Sketch y = 3 ln(x + 2), giving the asymptote and the intercepts.', 'y = ln x is translated 2 left and stretched by 3 parallel to the y-axis.', 'Asymptote x = 0 moves to <b>x = −2</b>. The x-intercept (1, 0) moves to <b>(−1, 0)</b>. The y-intercept is 3 ln 2 ≈ <b>2.08</b>.') +
        TP('Apply the transformation to each key feature in turn: intercepts, turning points and asymptotes. Then draw the curve through the new points.') +
        TR('For y = f(2x + 6) there are two correct routes: translate 6 left and then halve the x-values, or write it as f(2(x + 3)), halve the x-values and then translate 3 left. Halving first and then translating 6 left is wrong.'))
    ] },

    { g: 'P3 · WMA13', n: 'Trigonometry', s: [
      S('P3.2.1 Secant, cosecant and cotangent', [
        '<b>sec x = ' + f('1', 'cos x') + '</b>, <b>cosec x = ' + f('1', 'sin x') + '</b>, <b>cot x = ' + f('1', 'tan x') + ' = ' + f('cos x', 'sin x') + '</b>.',
        '<b>1 + tan²x ≡ sec²x</b> and <b>1 + cot²x ≡ cosec²x</b>.',
        'sec x and cosec x are never between −1 and 1.',
        'sec x has asymptotes where cos x = 0; cosec x and cot x have asymptotes where sin x = 0.',
        'To solve, change to sin, cos or tan, or use an identity to get a quadratic in one function.'
      ],
        figSec + H('Deriving the new identities') + p('Start with sin²x + cos²x ≡ 1. Divide every term by cos²x: tan²x + 1 ≡ sec²x. Divide instead by sin²x: 1 + cot²x ≡ cosec²x. You can always rebuild these two identities in this way.') +
        H('Graphs') + p('y = cosec x is the reciprocal of y = sin x: it has asymptotes at x = 0°, 180°, 360° and turning points at (90°, 1) and (270°, −1). y = cot x has asymptotes at 0°, 180°, 360°, crosses the x-axis at 90° and 270°, and slopes downwards everywhere.') +
        E('Solve cosec x = 3 for 0° ≤ x ≤ 360°.', 'sin x = ' + f('1', '3') + '. x = 19.5° or 180° − 19.5° = 160.5°. <b>x = 19.5°, 160.5°</b>.') +
        E('Solve sec²x − tan x − 3 = 0 for 0° ≤ x ≤ 360°.', 'Use sec²x = 1 + tan²x: tan²x − tan x − 2 = 0, so (tan x − 2)(tan x + 1) = 0.', 'tan x = 2: x = 63.4°, 243.4°. tan x = −1: x = 135°, 315°.', '<b>x = 63.4°, 135°, 243.4°, 315°</b>.') +
        E('Solve 2 cot²x − cosec x = 1 for 0° ≤ x ≤ 360°.', 'cot²x = cosec²x − 1: 2 cosec²x − 2 − cosec x − 1 = 0, so 2 cosec²x − cosec x − 3 = 0.', '(2 cosec x − 3)(cosec x + 1) = 0, so cosec x = ' + f('3', '2') + ' or cosec x = −1.', 'sin x = ' + f('2', '3') + ': x = 41.8°, 138.2°. sin x = −1: x = 270°.', '<b>x = 41.8°, 138.2°, 270°</b>.') +
        E('Prove that cosec θ − sin θ ≡ cos θ cot θ.', 'LHS = ' + f('1', 'sin θ') + ' − sin θ = ' + f('1 − sin²θ', 'sin θ') + ' = ' + f('cos²θ', 'sin θ') + ' = cos θ × ' + f('cos θ', 'sin θ') + ' = cos θ cot θ = RHS. <b>Proved.</b>') +
        TP('Choose the identity that matches the functions in the equation: tan with sec, cot with cosec. If an equation mixes many functions, change everything to sin and cos.') +
        TR('sec x is ' + f('1', 'cos x') + ', not cos<sup>−1</sup>x. The notation cos<sup>−1</sup>x means the inverse function arccos x.')),

      S('P3.2.2 Inverse trigonometric functions', [
        '<b>arcsin x</b> (sin<sup>−1</sup>x): domain −1 ≤ x ≤ 1, range −' + f('π', '2') + ' ≤ y ≤ ' + f('π', '2') + '.',
        '<b>arccos x</b> (cos<sup>−1</sup>x): domain −1 ≤ x ≤ 1, range 0 ≤ y ≤ π.',
        '<b>arctan x</b> (tan<sup>−1</sup>x): domain all real x, range −' + f('π', '2') + ' &lt; y &lt; ' + f('π', '2') + ', with asymptotes y = ±' + f('π', '2') + '.',
        'Each graph is the reflection in y = x of the <b>restricted</b> sin, cos or tan graph.',
        'The value given by the inverse function is called the <b>principal value</b>.'
      ],
        figArc + H('Why the domain is restricted') + p('sin x is many-to-one, so it has no inverse on its whole domain. If we use only −π/2 ≤ x ≤ π/2, sin x is one-to-one and takes every value from −1 to 1 once. The inverse of this restricted function is arcsin. In the same way, cos is restricted to 0 ≤ x ≤ π and tan to −π/2 &lt; x &lt; π/2.') +
        E('Write down the exact values of arcsin(½), arccos(−½) and arctan(−1).', 'arcsin(½) = <b>' + f('π', '6') + '</b>. arccos(−½) = <b>' + f('2π', '3') + '</b> (it must be between 0 and π). arctan(−1) = <b>−' + f('π', '4') + '</b>.') +
        E('Find the exact value of cos(arcsin ' + f('3', '5') + ').', 'Let θ = arcsin ' + f('3', '5') + ', so sin θ = ' + f('3', '5') + ' and θ is acute.', 'cos θ = √(1 − ' + f('9', '25') + ') = <b>' + f('4', '5') + '</b>.') +
        E('Solve arctan(2x) = ' + f('π', '3') + '.', '2x = tan ' + f('π', '3') + ' = √3, so <b>x = ' + f('√3', '2') + '</b>.') +
        E('Given that y = arcsin x, express arccos x in terms of y.', 'x = sin y = cos(' + f('π', '2') + ' − y).', 'Since −' + f('π', '2') + ' ≤ y ≤ ' + f('π', '2') + ', the angle ' + f('π', '2') + ' − y lies between 0 and π, which is the range of arccos.', 'So <b>arccos x = ' + f('π', '2') + ' − y</b>. In other words, arcsin x + arccos x = ' + f('π', '2') + '.') +
        TP('When sketching, mark the end points: arcsin goes from (−1, −π/2) to (1, π/2); arccos goes from (−1, π) to (1, 0) and crosses the y-axis at π/2.') +
        TR('arcsin(sin x) is not always x. For example arcsin(sin ' + f('5π', '6') + ') = arcsin(½) = ' + f('π', '6') + ', because the answer must be in the range of arcsin.')),

      S('P3.2.3 Addition formulae', [
        '<b>sin(A ± B) ≡ sin A cos B ± cos A sin B</b>.',
        '<b>cos(A ± B) ≡ cos A cos B ∓ sin A sin B</b> (the sign changes).',
        '<b>tan(A ± B) ≡ ' + f('tan A ± tan B', '1 ∓ tan A tan B') + '</b>.',
        'They are given in the formula booklet, but you must be able to use them quickly in both directions.',
        'Uses: exact values (75°, 15°, 105°), solving equations, proving identities.'
      ],
        H('Getting the tangent formula') + p('tan(A + B) = ' + f('sin(A + B)', 'cos(A + B)') + ' = ' + f('sin A cos B + cos A sin B', 'cos A cos B − sin A sin B') + '. Divide every term on the top and bottom by cos A cos B to get ' + f('tan A + tan B', '1 − tan A tan B') + '.') +
        E('Find the exact value of sin 75°.', 'sin(45° + 30°) = sin 45° cos 30° + cos 45° sin 30° = ' + f('√2', '2') + ' × ' + f('√3', '2') + ' + ' + f('√2', '2') + ' × ' + f('1', '2') + ' = <b>' + f('√6 + √2', '4') + '</b>.') +
        E('Find the exact value of tan 15°.', 'tan(45° − 30°) = ' + f('1 − 1/√3', '1 + 1/√3') + ' = ' + f('√3 − 1', '√3 + 1') + '.', 'Rationalise: ' + f('(√3 − 1)²', '3 − 1') + ' = ' + f('4 − 2√3', '2') + ' = <b>2 − √3</b>.') +
        E('A is acute with sin A = ' + f('3', '5') + '. B is obtuse with cos B = −' + f('5', '13') + '. Find the exact value of sin(A + B).', 'cos A = ' + f('4', '5') + ' (acute). sin B = ' + f('12', '13') + ' (sine is positive for an obtuse angle).', 'sin(A + B) = ' + f('3', '5') + ' × (−' + f('5', '13') + ') + ' + f('4', '5') + ' × ' + f('12', '13') + ' = −' + f('15', '65') + ' + ' + f('48', '65') + ' = <b>' + f('33', '65') + '</b>.') +
        E('Solve sin(x + 30°) = 2 cos x for 0° ≤ x ≤ 360°.', 'sin x cos 30° + cos x sin 30° = 2 cos x, so ' + f('√3', '2') + ' sin x + ½ cos x = 2 cos x.', f('√3', '2') + ' sin x = ' + f('3', '2') + ' cos x, so tan x = ' + f('3', '√3') + ' = √3.', '<b>x = 60°, 240°</b>. Check x = 60°: sin 90° = 1 and 2 cos 60° = 1. Correct.') +
        TP('For exact values, draw the 3-4-5 or 5-12-13 triangle to get the missing ratio, then decide the sign from the quadrant.') +
        TR('sin(A + B) is not sin A + sin B. Test it: sin(30° + 60°) = 1, but sin 30° + sin 60° = 1.366.')),

      S('P3.2.4 Double angle formulae', [
        '<b>sin 2A ≡ 2 sin A cos A</b>.',
        '<b>cos 2A ≡ cos²A − sin²A ≡ 2 cos²A − 1 ≡ 1 − 2 sin²A</b>.',
        '<b>tan 2A ≡ ' + f('2 tan A', '1 − tan²A') + '</b>.',
        'Rearranged (important for integration): cos²A ≡ ½(1 + cos 2A) and sin²A ≡ ½(1 − cos 2A).',
        'Choose the form of cos 2A that leaves only one function in the equation.',
        'The formulas work for any angle: sin 6x = 2 sin 3x cos 3x, cos x = 1 − 2 sin²(½x).'
      ],
        H('Derivation') + p('Put B = A in the addition formulae. sin(A + A) = sin A cos A + cos A sin A = 2 sin A cos A. cos(A + A) = cos²A − sin²A. Then replace sin²A by 1 − cos²A to get 2 cos²A − 1, or replace cos²A by 1 − sin²A to get 1 − 2 sin²A.') +
        E('Given that cos x = ' + f('1', '3') + ', find the exact value of cos 2x.', 'cos 2x = 2 cos²x − 1 = ' + f('2', '9') + ' − 1 = <b>−' + f('7', '9') + '</b>.') +
        E('Solve sin 2x = cos x for 0° ≤ x ≤ 360°.', '2 sin x cos x − cos x = 0, so cos x(2 sin x − 1) = 0.', 'cos x = 0: x = 90°, 270°. sin x = ½: x = 30°, 150°.', '<b>x = 30°, 90°, 150°, 270°</b>.') +
        E('Solve cos 2x + 3 sin x = 2 for 0° ≤ x ≤ 360°.', 'Use cos 2x = 1 − 2 sin²x: 1 − 2 sin²x + 3 sin x − 2 = 0, so 2 sin²x − 3 sin x + 1 = 0.', '(2 sin x − 1)(sin x − 1) = 0: sin x = ½ or 1. <b>x = 30°, 90°, 150°</b>.') +
        E('Prove that ' + f('1 − cos 2θ', 'sin 2θ') + ' ≡ tan θ.', 'LHS = ' + f('1 − (1 − 2 sin²θ)', '2 sin θ cos θ') + ' = ' + f('2 sin²θ', '2 sin θ cos θ') + ' = ' + f('sin θ', 'cos θ') + ' = tan θ = RHS. <b>Proved.</b>') +
        E('Prove that sin 3θ ≡ 3 sin θ − 4 sin³θ.', 'sin(2θ + θ) = sin 2θ cos θ + cos 2θ sin θ = 2 sin θ cos²θ + (1 − 2 sin²θ) sin θ.', '= 2 sin θ(1 − sin²θ) + sin θ − 2 sin³θ = 3 sin θ − 4 sin³θ = RHS. <b>Proved.</b>') +
        TP('If an equation has cos 2x and sin x, use 1 − 2 sin²x. If it has cos 2x and cos x, use 2 cos²x − 1. This gives a quadratic immediately.') +
        TR('In sin 2x = cos x, do not cancel cos x from both sides. You would lose the solutions 90° and 270°. Factorise instead.')),

      S('P3.2.5 The form R cos(θ ± α) and R sin(θ ± α)', [
        'a sin θ + b cos θ can be written as <b>R sin(θ + α)</b> or <b>R cos(θ − α)</b>, with R &gt; 0 and α acute.',
        '<b>R = √(a² + b²)</b>.',
        'Find α by expanding and comparing: this gives R cos α and R sin α, so tan α = their ratio.',
        'Maximum value is <b>R</b>, minimum is <b>−R</b>.',
        'The maximum of R cos(θ − α) is when θ − α = 0; the maximum of R sin(θ + α) is when θ + α = 90°.',
        'Use this form to solve a sin θ + b cos θ = c.'
      ],
        H('Method') + '<ol><li>Expand the required form with the addition formula.</li><li>Compare the coefficients of sin θ and cos θ.</li><li>Square and add to find R. Divide to find tan α.</li></ol>' +
        E('Express 3 sin x + 4 cos x in the form R sin(x + α), with R &gt; 0 and 0° &lt; α &lt; 90°.', 'R sin(x + α) = R sin x cos α + R cos x sin α.', 'Compare: R cos α = 3 and R sin α = 4.', 'R = √(9 + 16) = 5. tan α = ' + f('4', '3') + ', so α = 53.13°.', '<b>3 sin x + 4 cos x = 5 sin(x + 53.13°)</b>.') +
        E('Hence solve 3 sin x + 4 cos x = 2 for 0° ≤ x ≤ 360°, and state the maximum value of 3 sin x + 4 cos x and the smallest positive x at which it occurs.', 'sin(x + 53.13°) = 0.4. The interval for x + 53.13° is 53.13° to 413.13°.', 'x + 53.13° = 156.42° or 383.58° (23.58° is too small).', '<b>x = 103.3°, 330.4°</b>.', 'Maximum = <b>5</b>, when x + 53.13° = 90°, so <b>x = 36.9°</b>.') +
        E('Express 5 cos θ − 12 sin θ in the form R cos(θ + α), α in degrees, and find the minimum value of 20 + 5 cos θ − 12 sin θ.', 'R cos(θ + α) = R cos θ cos α − R sin θ sin α. So R cos α = 5 and R sin α = 12.', 'R = 13 and tan α = ' + f('12', '5') + ', α = 67.38°. <b>13 cos(θ + 67.38°)</b>.', 'The minimum of the cosine is −1, so the minimum value is 20 − 13 = <b>7</b>.') +
        E('The temperature T °C in a greenhouse t hours after midnight is modelled by T = 18 + 3 sin(15t)° − 4 cos(15t)°. Find the maximum temperature and the time it occurs.', '3 sin x − 4 cos x = R sin(x − α): R cos α = 3, R sin α = 4, so R = 5, α = 53.13°.', 'T = 18 + 5 sin(15t − 53.13)°. Maximum T = 18 + 5 = <b>23 °C</b>.', 'This happens when 15t − 53.13 = 90, so t = 9.54 hours, which is about <b>09:33</b>.') +
        TP('Later parts of these questions (maximum, minimum, solving) are almost always done with the R form from the first part. The word “hence” tells you to use it.') +
        TR('Match the signs carefully. For a cos θ − b sin θ use R cos(θ + α); for a sin θ − b cos θ use R sin(θ − α). The wrong form gives a negative or non-acute α.'))
    ] },

    { g: 'P3 · WMA13', n: 'Exponentials and logarithms', s: [
      S('P3.3.1 The functions e<sup>x</sup> and ln x', [
        '<b>e</b> ≈ 2.718 is the base for which the gradient of y = e<sup>x</sup> equals e<sup>x</sup> itself.',
        '<b>ln x</b> means log<sub>e</sub> x. It is the <b>inverse</b> of e<sup>x</sup>: e<sup>ln x</sup> = x and ln(e<sup>x</sup>) = x.',
        'y = e<sup>x</sup>: domain all real x, range y &gt; 0, passes through (0, 1), asymptote y = 0.',
        'y = ln x: domain x &gt; 0, range all real y, passes through (1, 0), asymptote x = 0.',
        'To solve e<sup>f(x)</sup> = k take ln of both sides. To solve ln f(x) = k write f(x) = e<sup>k</sup>.',
        'ln obeys all the laws of logarithms from P2.'
      ],
        figLn + H('Solving equations') + p('Use the inverse function to “undo” e or ln. If the equation has e<sup>2x</sup> and e<sup>x</sup>, treat it as a quadratic in e<sup>x</sup>. If it has e<sup>x</sup> and e<sup>−x</sup>, multiply through by e<sup>x</sup> first. Remember that e<sup>x</sup> is never zero or negative.') +
        E('Solve e<sup>2x</sup> = 7 and ln(3x − 1) = 2.', '2x = ln 7, so x = ½ ln 7 = <b>0.973</b>.', '3x − 1 = e², so x = ' + f('e² + 1', '3') + ' = <b>2.80</b> (3 s.f.).') +
        E('Solve e<sup>2x</sup> − 5e<sup>x</sup> + 6 = 0, giving exact answers.', '(e<sup>x</sup> − 2)(e<sup>x</sup> − 3) = 0, so e<sup>x</sup> = 2 or 3. <b>x = ln 2 or x = ln 3</b>.') +
        E('Solve e<sup>x</sup> − 6e<sup>−x</sup> = 1.', 'Multiply by e<sup>x</sup>: e<sup>2x</sup> − 6 = e<sup>x</sup>, so e<sup>2x</sup> − e<sup>x</sup> − 6 = 0.', '(e<sup>x</sup> − 3)(e<sup>x</sup> + 2) = 0. e<sup>x</sup> = −2 is impossible, so e<sup>x</sup> = 3 and <b>x = ln 3</b>.') +
        E('Solve ln x + ln(x − 3) = ln 10.', 'ln[x(x − 3)] = ln 10, so x² − 3x − 10 = 0, so (x − 5)(x + 2) = 0.', 'x = −2 is rejected because ln(−2) does not exist. <b>x = 5</b>.') +
        E('Sketch y = e<sup>2x</sup> − 3, stating the asymptote and the exact coordinates of the axis intercepts.', 'Asymptote <b>y = −3</b>. When x = 0, y = 1 − 3 = −2: <b>(0, −2)</b>.', 'When y = 0, e<sup>2x</sup> = 3, so x = ½ ln 3: <b>(½ ln 3, 0)</b>.') +
        TP('“Exact” means leave the answer in terms of ln or e, for example ½ ln 3. Do not give a decimal unless the question asks for one.') +
        TR('ln(a + b) is not ln a + ln b. And e<sup>2x</sup> = 7 does not give 2x = 7 ÷ e; you must take ln of both sides.')),

      S('P3.3.2 Exponential models and reducing to linear form', [
        '<b>Growth</b>: N = Ae<sup>kt</sup> (k &gt; 0). <b>Decay</b>: N = Ae<sup>−kt</sup>. A is the value when t = 0.',
        'The rate of change is proportional to the amount: ' + f('dN', 'dt') + ' = kN.',
        'A model such as T = 20 + 60e<sup>−0.1t</sup> approaches a <b>limiting value</b> (here 20) as t becomes large.',
        'If <b>y = ax<sup>n</sup></b> then log y = log a + n log x: a graph of log y against <b>log x</b> is a straight line with gradient n and intercept log a.',
        'If <b>y = ab<sup>x</sup></b> then log y = log a + x log b: a graph of log y against <b>x</b> is a straight line with gradient log b and intercept log a.',
        'Use the line to find the constants: a = 10<sup>intercept</sup> (for base 10 logs).'
      ],
        H('Working with models') + p('Read what each letter means and its units. “Initially” means t = 0. To find when a quantity reaches a given value, set up the equation, isolate the exponential term and take ln. To comment on a model, think about what happens for large t: can a population really grow without limit?') +
        E('The number of bacteria in a dish is N = 500e<sup>0.2t</sup>, where t is in hours. Find the initial number, the number after 5 hours, the time to reach 2000, and the rate of growth at that time.', 't = 0: N = <b>500</b>. t = 5: N = 500e<sup>1</sup> = <b>1359</b> (nearest whole number).', '500e<sup>0.2t</sup> = 2000 gives e<sup>0.2t</sup> = 4, so t = 5 ln 4 = <b>6.93 hours</b>.', f('dN', 'dt') + ' = 100e<sup>0.2t</sup> = 0.2N = 0.2 × 2000 = <b>400 bacteria per hour</b>.') +
        E('A cup of tea cools so that its temperature is T = 20 + 60e<sup>−0.1t</sup> °C after t minutes. Find the initial temperature, the time taken to cool to 35 °C, and the temperature of the room.', 't = 0: T = 20 + 60 = <b>80 °C</b>.', '35 = 20 + 60e<sup>−0.1t</sup> gives e<sup>−0.1t</sup> = 0.25, so −0.1t = ln 0.25 and t = 10 ln 4 = <b>13.9 minutes</b>.', 'As t gets large, e<sup>−0.1t</sup> → 0, so T → 20. The room is at <b>20 °C</b>.') +
        E('A graph of log<sub>10</sub> y against x is a straight line with gradient 0.15 and intercept 1.3 on the vertical axis. Find y in the form y = ab<sup>x</sup>.', 'log<sub>10</sub> y = 1.3 + 0.15x, so y = 10<sup>1.3</sup> × (10<sup>0.15</sup>)<sup>x</sup>.', 'a = 10<sup>1.3</sup> = 19.95 and b = 10<sup>0.15</sup> = 1.413. <b>y = 19.95 × 1.413<sup>x</sup></b>.') +
        E('A graph of log<sub>10</sub> y against log<sub>10</sub> x is a straight line through (0, 0.6) and (2, 3.6). Find the relationship between y and x.', 'Gradient = ' + f('3.6 − 0.6', '2 − 0') + ' = 1.5 and intercept = 0.6.', 'log<sub>10</sub> y = 0.6 + 1.5 log<sub>10</sub> x, so y = 10<sup>0.6</sup>x<sup>1.5</sup> = <b>3.98x<sup>1.5</sup></b>.') +
        TP('Check which quantity is on the horizontal axis. If it is log x the model is a power law y = ax<sup>n</sup>. If it is x itself the model is exponential y = ab<sup>x</sup>.') +
        TR('The intercept of the line is log a, not a. You must work out 10<sup>intercept</sup> (or e<sup>intercept</sup> if natural logs were used).'))
    ] },

    { g: 'P3 · WMA13', n: 'Differentiation', s: [
      S('P3.4.1 Standard derivatives and the chain rule', [
        f('d', 'dx') + '(e<sup>kx</sup>) = ke<sup>kx</sup>; ' + f('d', 'dx') + '(ln x) = ' + f('1', 'x') + '.',
        f('d', 'dx') + '(sin kx) = k cos kx; ' + f('d', 'dx') + '(cos kx) = −k sin kx; ' + f('d', 'dx') + '(tan kx) = k sec²kx. Angles must be in <b>radians</b>.',
        '<b>Chain rule</b>: ' + dydx + ' = ' + f('dy', 'du') + ' × ' + f('du', 'dx') + '. Differentiate the outside, keep the inside, then multiply by the derivative of the inside.',
        f('d', 'dx') + '[f(x)]<sup>n</sup> = n[f(x)]<sup>n−1</sup> × f′(x).',
        f('d', 'dx') + '(e<sup>f(x)</sup>) = f′(x)e<sup>f(x)</sup> and ' + f('d', 'dx') + '(ln f(x)) = ' + f('f′(x)', 'f(x)') + '.'
      ],
        H('Using the chain rule') + p('A “function of a function” has an inside and an outside, for example (3x² + 1)<sup>5</sup>: the inside is u = 3x² + 1 and the outside is u<sup>5</sup>. Differentiate the outside as if the inside were a single letter, then multiply by the derivative of the inside. With practice you can do this in one line.') +
        E('Differentiate y = (3x² + 1)<sup>5</sup>.', 'Let u = 3x² + 1, y = u<sup>5</sup>. ' + f('dy', 'du') + ' = 5u<sup>4</sup> and ' + f('du', 'dx') + ' = 6x.', dydx + ' = 5(3x² + 1)<sup>4</sup> × 6x = <b>30x(3x² + 1)<sup>4</sup></b>.') +
        E('Differentiate (a) e<sup>3x</sup>, (b) ln(2x + 5), (c) √(4x − 1), (d) cos(3x − ' + f('π', '4') + '), (e) sin²x.', '(a) <b>3e<sup>3x</sup></b>. (b) <b>' + f('2', '2x + 5') + '</b>.', '(c) (4x − 1)<sup>1/2</sup> gives ½(4x − 1)<sup>−1/2</sup> × 4 = <b>' + f('2', '√(4x − 1)') + '</b>.', '(d) <b>−3 sin(3x − ' + f('π', '4') + ')</b>. (e) (sin x)² gives 2 sin x × cos x = <b>2 sin x cos x</b> (= sin 2x).') +
        E('Find the equation of the tangent to y = e<sup>2x</sup> − 3x at the point where x = 0.', 'y = 1 − 0 = 1. ' + dydx + ' = 2e<sup>2x</sup> − 3 = 2 − 3 = −1 at x = 0.', 'Tangent: y − 1 = −1(x − 0), so <b>y = 1 − x</b>.') +
        E('Find the stationary point of y = x − ln(2x), x &gt; 0, and determine its nature.', dydx + ' = 1 − ' + f('2', '2x') + ' = 1 − ' + f('1', 'x') + ' = 0, so x = 1. Then y = 1 − ln 2.', f('d²y', 'dx²') + ' = ' + f('1', 'x²') + ' = 1 &gt; 0. <b>Minimum at (1, 1 − ln 2)</b>.') +
        H('Why radians?') + p('The result that sin x differentiates to cos x depends on the fact that sin h ≈ h for small h, which is only true when h is in radians. All calculus with trigonometric functions uses radians.') +
        TP('ln(2x) differentiates to 1/x, the same as ln x. This is because ln(2x) = ln 2 + ln x and ln 2 is a constant.') +
        TR('The most common chain rule error is forgetting to multiply by the derivative of the inside: writing 5(3x² + 1)<sup>4</sup> instead of 30x(3x² + 1)<sup>4</sup>.')),

      S('P3.4.2 The product rule and the quotient rule', [
        '<b>Product rule</b>: if y = uv then ' + dydx + ' = u' + f('dv', 'dx') + ' + v' + f('du', 'dx') + '.',
        '<b>Quotient rule</b>: if y = ' + f('u', 'v') + ' then ' + dydx + ' = ' + f('v(du/dx) − u(dv/dx)', 'v²') + '.',
        'Write down u, v, ' + f('du', 'dx') + ' and ' + f('dv', 'dx') + ' before you substitute.',
        '<b>Factorise</b> the answer, especially if you need to solve ' + dydx + ' = 0.',
        'A fraction is zero only when its <b>numerator</b> is zero.'
      ],
        E('Differentiate y = x²e<sup>3x</sup> and find the x-coordinates of the stationary points.', 'u = x², v = e<sup>3x</sup>; ' + f('du', 'dx') + ' = 2x, ' + f('dv', 'dx') + ' = 3e<sup>3x</sup>.', dydx + ' = 3x²e<sup>3x</sup> + 2xe<sup>3x</sup> = <b>xe<sup>3x</sup>(3x + 2)</b>.', 'e<sup>3x</sup> is never zero, so the stationary points are at <b>x = 0 and x = −⅔</b>.') +
        E('Differentiate y = x³ ln x.', 'u = x³, v = ln x. ' + dydx + ' = x³ × ' + f('1', 'x') + ' + 3x² ln x = <b>x² + 3x² ln x = x²(1 + 3 ln x)</b>.') +
        E('Differentiate y = ' + f('2x + 1', 'x² + 3') + '.', 'u = 2x + 1, v = x² + 3; ' + f('du', 'dx') + ' = 2, ' + f('dv', 'dx') + ' = 2x.', dydx + ' = ' + f('2(x² + 3) − 2x(2x + 1)', '(x² + 3)²') + ' = <b>' + f('6 − 2x − 2x²', '(x² + 3)²') + '</b>.') +
        E('Find the coordinates of the stationary point of y = ' + f('e<sup>2x</sup>', 'x + 1') + ', x ≠ −1.', dydx + ' = ' + f('2e<sup>2x</sup>(x + 1) − e<sup>2x</sup>', '(x + 1)²') + ' = ' + f('e<sup>2x</sup>(2x + 1)', '(x + 1)²') + '.', 'This is zero when 2x + 1 = 0, so x = −½. Then y = ' + f('e<sup>−1</sup>', '½') + ' = ' + f('2', 'e') + '.', 'Stationary point at <b>(−½, 2/e)</b>.') +
        E('Show that the derivative of tan x is sec²x.', 'tan x = ' + f('sin x', 'cos x') + '. u = sin x, v = cos x.', dydx + ' = ' + f('cos x × cos x − sin x × (−sin x)', 'cos²x') + ' = ' + f('cos²x + sin²x', 'cos²x') + ' = ' + f('1', 'cos²x') + ' = <b>sec²x</b>.') +
        E('The curve y = e<sup>−x</sup> sin 2x has a maximum for some x between 0 and 1. Find its x-coordinate.', dydx + ' = −e<sup>−x</sup> sin 2x + 2e<sup>−x</sup> cos 2x = e<sup>−x</sup>(2 cos 2x − sin 2x) = 0.', 'sin 2x = 2 cos 2x, so tan 2x = 2, so 2x = 1.107 and <b>x = 0.554</b> (radians).') +
        TP('For the quotient rule, say “bottom times derivative of top, minus top times derivative of bottom, over bottom squared”. The order matters because of the minus sign.') +
        TR('The derivative of a product is not the product of the derivatives. For y = x²e<sup>3x</sup>, writing 2x × 3e<sup>3x</sup> is wrong.')),

      S('P3.4.3 More derivatives: sec, cosec, cot and the rule ' + 'dy/dx = 1 ÷ (dx/dy)', [
        f('d', 'dx') + '(sec x) = sec x tan x.',
        f('d', 'dx') + '(cosec x) = −cosec x cot x.',
        f('d', 'dx') + '(cot x) = −cosec²x.',
        'If x is given in terms of y: <b>' + dydx + ' = 1 ÷ ' + f('dx', 'dy') + '</b>.',
        'Use an identity to write the answer in terms of x when the question asks for it.',
        'The functions beginning with “co” (cos, cosec, cot) have derivatives with a minus sign.'
      ],
        H('Proof that sec x differentiates to sec x tan x') + p('sec x = (cos x)<sup>−1</sup>. By the chain rule the derivative is −(cos x)<sup>−2</sup> × (−sin x) = ' + f('sin x', 'cos²x') + ' = ' + f('1', 'cos x') + ' × ' + f('sin x', 'cos x') + ' = sec x tan x. The results for cosec x and cot x are proved in the same way.') +
        E('Differentiate (a) y = sec 3x, (b) y = cot²x, (c) y = x cosec x.', '(a) <b>3 sec 3x tan 3x</b>.', '(b) 2 cot x × (−cosec²x) = <b>−2 cot x cosec²x</b>.', '(c) Product rule: <b>cosec x − x cosec x cot x</b>.') +
        E('Given x = tan y, show that ' + dydx + ' = ' + f('1', '1 + x²') + '.', f('dx', 'dy') + ' = sec²y = 1 + tan²y = 1 + x².', 'So ' + dydx + ' = <b>' + f('1', '1 + x²') + '</b>. (This is the derivative of arctan x.)') +
        E('Given x = 4 sin 2y, with −' + f('π', '4') + ' &lt; y &lt; ' + f('π', '4') + ', find ' + dydx + ' in terms of x.', f('dx', 'dy') + ' = 8 cos 2y, so ' + dydx + ' = ' + f('1', '8 cos 2y') + '.', 'sin 2y = ' + f('x', '4') + ', so cos 2y = √(1 − ' + f('x²', '16') + ') = ¼√(16 − x²). (cos 2y is positive in this interval.)', dydx + ' = ' + f('1', '8 × ¼√(16 − x²)') + ' = <b>' + f('1', '2√(16 − x²)') + '</b>.') +
        E('A curve has equation x = ye<sup>y</sup>. Find the equation of the tangent at the point where y = 1.', 'x = e, so the point is (e, 1). ' + f('dx', 'dy') + ' = e<sup>y</sup> + ye<sup>y</sup> = 2e at y = 1.', dydx + ' = ' + f('1', '2e') + '. Tangent: <b>y − 1 = ' + f('1', '2e') + '(x − e)</b>, which simplifies to y = ' + f('x', '2e') + ' + ½.') +
        TP('When x is the subject, differentiate with respect to y directly and then turn the answer upside down. Do not try to rearrange to y = … first.') +
        TR('dx/dy is evaluated at the y-coordinate of the point, not the x-coordinate. Check which value you are substituting.'))
    ] },

    { g: 'P3 · WMA13', n: 'Integration', s: [
      S('P3.5.1 Standard integrals and functions of (ax + b)', [
        '∫e<sup>kx</sup> dx = ' + f('1', 'k') + 'e<sup>kx</sup> + c.',
        '∫' + f('1', 'x') + ' dx = ln|x| + c, and ∫' + f('1', 'ax + b') + ' dx = ' + f('1', 'a') + 'ln|ax + b| + c.',
        '∫cos kx dx = ' + f('1', 'k') + 'sin kx + c; ∫sin kx dx = −' + f('1', 'k') + 'cos kx + c; ∫sec²kx dx = ' + f('1', 'k') + 'tan kx + c.',
        '∫(ax + b)<sup>n</sup> dx = ' + f('(ax + b)<sup>n+1</sup>', 'a(n + 1)') + ' + c (n ≠ −1).',
        'General idea: integrate as normal, then <b>divide by the coefficient of x</b>. This only works when the inside is <b>linear</b>.'
      ],
        H('Why you divide by a') + p('Differentiating sin(4x) gives 4 cos(4x) by the chain rule. So to go backwards from cos(4x) you need ¼ sin(4x): the ¼ cancels the 4 that the chain rule produces. Always check an integral by differentiating it.') +
        H('The modulus in ln|x|') + p('ln x only exists for positive x, but 1/x can be integrated for negative x as well. Writing ln|x| covers both cases. In a definite integral, put the limits into |ax + b|.') +
        E('Find (a) ∫e<sup>3x</sup> dx, (b) ∫cos 4x dx, (c) ∫(3x − 2)<sup>5</sup> dx, (d) ∫sec²3x dx, (e) ∫' + f('4', '2x + 1') + ' dx.', '(a) <b>' + f('1', '3') + 'e<sup>3x</sup> + c</b>. (b) <b>¼ sin 4x + c</b>.', '(c) ' + f('(3x − 2)<sup>6</sup>', '3 × 6') + ' = <b>' + f('1', '18') + '(3x − 2)<sup>6</sup> + c</b>. (d) <b>' + f('1', '3') + 'tan 3x + c</b>.', '(e) 4 × ½ ln|2x + 1| = <b>2 ln|2x + 1| + c</b>.') +
        E('Evaluate the integral of sin 3x from x = 0 to x = ' + f('π', '6') + '.', '[−' + f('1', '3') + 'cos 3x] from 0 to ' + f('π', '6') + ' = −' + f('1', '3') + 'cos ' + f('π', '2') + ' + ' + f('1', '3') + 'cos 0 = 0 + ' + f('1', '3') + ' = <b>' + f('1', '3') + '</b>.') +
        E('Find the exact value of the integral of ' + f('1', '2x + 1') + ' from x = 1 to x = 4.', '[½ ln|2x + 1|] from 1 to 4 = ½ ln 9 − ½ ln 3 = ½ ln(' + f('9', '3') + ') = <b>½ ln 3</b>.') +
        E('Find the integral of (e<sup>2x</sup> + ' + f('3', 'x + 1') + ') from x = 0 to x = 1, to 3 significant figures.', '[½e<sup>2x</sup> + 3 ln|x + 1|] from 0 to 1 = (½e² + 3 ln 2) − (½ + 0).', '= 3.6945 + 2.0794 − 0.5 = <b>5.27</b>.') +
        TP('Combine logs in a definite integral: ½ ln 9 − ½ ln 3 = ½ ln 3. An exact answer in the form a ln b is usually required.') +
        TR('The “divide by a” method does not work when the inside is not linear. ∫(x² + 1)<sup>5</sup> dx is <b>not</b> ' + f('(x² + 1)<sup>6</sup>', '12x') + '.')),

      S('P3.5.2 Integration using trigonometric identities', [
        'There is no direct rule for sin²x or cos²x. Use the <b>double angle formulae</b> first.',
        'sin²x = ½(1 − cos 2x), so ∫sin²x dx = ½x − ¼ sin 2x + c.',
        'cos²x = ½(1 + cos 2x), so ∫cos²x dx = ½x + ¼ sin 2x + c.',
        'tan²x = sec²x − 1, so ∫tan²x dx = tan x − x + c.',
        'sin x cos x = ½ sin 2x, so ∫sin x cos x dx = −¼ cos 2x + c.',
        '∫tan x dx = ln|sec x| + c (from ∫' + f('sin x', 'cos x') + ' dx = −ln|cos x| + c).'
      ],
        H('Method') + p('Look for a squared trigonometric function or a product of sin and cos. Replace it using an identity so that every term is one of the standard forms from section P3.5.1. If the angle is not x, the identities still work: cos²3x = ½(1 + cos 6x).') +
        E('Find the exact value of the integral of sin²x from x = 0 to x = ' + f('π', '4') + '.', 'Integral of ½(1 − cos 2x) = [½x − ¼ sin 2x] from 0 to ' + f('π', '4') + '.', '= ' + f('π', '8') + ' − ¼ sin ' + f('π', '2') + ' − 0 = <b>' + f('π', '8') + ' − ¼</b> ≈ 0.143.') +
        E('Find ∫cos²3x dx.', 'cos²3x = ½(1 + cos 6x). Integral = <b>½x + ' + f('1', '12') + 'sin 6x + c</b>.') +
        E('Find ∫tan²2x dx.', 'tan²2x = sec²2x − 1. Integral = <b>½ tan 2x − x + c</b>.') +
        E('Find ∫(1 + sin x)² dx.', 'Expand: 1 + 2 sin x + sin²x = 1 + 2 sin x + ½ − ½ cos 2x.', 'Integral = <b>' + f('3', '2') + 'x − 2 cos x − ¼ sin 2x + c</b>.') +
        E('Show that ∫tan x dx = ln|sec x| + c.', 'tan x = ' + f('sin x', 'cos x') + '. The derivative of cos x is −sin x, so the top is −1 times the derivative of the bottom.', '∫' + f('sin x', 'cos x') + ' dx = −ln|cos x| + c = ln|(cos x)<sup>−1</sup>| + c = <b>ln|sec x| + c</b>.') +
        TP('Check by differentiating: the derivative of ½x − ¼ sin 2x is ½ − ½ cos 2x, which is sin²x. This confirms the signs.') +
        TR('∫sin²x dx is not ' + f('1', '3') + 'sin³x. The power rule only works for powers of x (or of a linear expression), not for powers of sin x.'))
    ] },

    { g: 'P3 · WMA13', n: 'Numerical methods', s: [
      S('P3.6.1 Locating roots by change of sign', [
        'A <b>root</b> of f(x) = 0 is a value of x where the graph of y = f(x) meets the x-axis.',
        'If f is <b>continuous</b> on the interval [a, b] and f(a) and f(b) have <b>opposite signs</b>, there is at least one root between a and b.',
        'To show a root is α correct to n decimal places, test the <b>upper and lower bounds</b> of the rounding interval.',
        'First rearrange the equation into the form f(x) = 0.',
        'The method can fail if there is a <b>discontinuity</b> (asymptote) in the interval, or if there is an even number of roots, or a repeated root.'
      ],
        figSign + H('Wording of the conclusion') + p('A full answer has three parts: the two values of f, a statement that there is a change of sign, and the reason “f(x) is continuous, so there is a root in the interval”. Marks are lost if the word “continuous” or the conclusion is missing.') +
        E('Show that the equation x³ − 3x − 5 = 0 has a root between x = 2 and x = 3.', 'Let f(x) = x³ − 3x − 5. f(2) = 8 − 6 − 5 = −3. f(3) = 27 − 9 − 5 = 13.', 'There is a change of sign and f is continuous, so <b>there is a root between 2 and 3</b>.') +
        E('Show that this root is 2.279 correct to 3 decimal places.', 'Numbers that round to 2.279 lie between 2.2785 and 2.2795.', 'f(2.2785) = −0.0065 and f(2.2795) = +0.0061.', 'Change of sign and f continuous, so the root lies between 2.2785 and 2.2795. So <b>the root is 2.279 to 3 d.p.</b>') +
        E('Explain why a change of sign for f(x) = ' + f('1', 'x − 2') + ' between x = 1 and x = 3 does not show that there is a root.', 'f(1) = −1 and f(3) = 1, so the sign changes.', 'But f is not continuous in the interval: it has a vertical asymptote at x = 2. The curve jumps from large negative to large positive values without crossing the axis. <b>There is no root.</b>') +
        E('The curve y = e<sup>x</sup> and the line y = 4 − x meet at a point P. Show that the x-coordinate of P lies between 1 and 1.1.', 'At P, e<sup>x</sup> = 4 − x, so let f(x) = e<sup>x</sup> + x − 4.', 'f(1) = 2.718 + 1 − 4 = −0.282. f(1.1) = 3.004 + 1.1 − 4 = 0.104.', 'Change of sign, f continuous, so <b>the root lies between 1 and 1.1</b>.') +
        TP('Give the values of f to at least one significant figure, with their signs. Writing only “negative” and “positive” is not enough.') +
        TR('To prove a root to 3 d.p., testing 2.278 and 2.280 is not good enough. The interval must be exactly the set of numbers that round to the answer: 2.2785 to 2.2795.')),

      S('P3.6.2 Iteration: x<sub>n+1</sub> = g(x<sub>n</sub>)', [
        'Rearrange f(x) = 0 into the form <b>x = g(x)</b>.',
        'Choose a starting value x<sub>0</sub> and calculate x<sub>1</sub> = g(x<sub>0</sub>), x<sub>2</sub> = g(x<sub>1</sub>), …',
        'If the values settle down (<b>converge</b>), the limit is a root of the equation.',
        'Different rearrangements may converge to different roots, or may not converge (<b>diverge</b>).',
        'A <b>staircase</b> diagram shows values approaching from one side; a <b>cobweb</b> diagram shows values alternating on each side.',
        'Use the <b>ANS</b> key on the calculator to repeat the formula quickly.'
      ],
        figIter + H('Showing a rearrangement') + p('The first part of a question usually asks you to show that the equation can be written in a given form. Start from f(x) = 0 and rearrange step by step until you reach x = g(x). Every step must be shown because the answer is given.') +
        H('When does it converge?') + p('The iteration converges to a root if the curve y = g(x) is not too steep near the root: its gradient must be between −1 and 1 there. If the gradient is positive you get a staircase; if it is negative you get a cobweb.') +
        E('Show that x³ − 3x − 5 = 0 can be written as x = ∛(3x + 5). Use the iteration x<sub>n+1</sub> = ∛(3x<sub>n</sub> + 5) with x<sub>0</sub> = 2 to find x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub> and x<sub>4</sub> to 4 decimal places.', 'x³ = 3x + 5, so x = ∛(3x + 5), as required.', 'x<sub>1</sub> = ∛11 = <b>2.2240</b>. x<sub>2</sub> = ∛(11.6719) = <b>2.2684</b>.', 'x<sub>3</sub> = ∛(11.8051) = <b>2.2770</b>. x<sub>4</sub> = ∛(11.8309) = <b>2.2786</b>.', 'The values are increasing towards the root 2.279 found in the last section. This is a staircase.') +
        E('The equation e<sup>x</sup> = 4 − x can be written as x = ln(4 − x). Starting with x<sub>0</sub> = 1, find x<sub>1</sub> to x<sub>4</sub> and describe how the sequence behaves.', 'x<sub>1</sub> = ln 3 = <b>1.0986</b>. x<sub>2</sub> = ln(2.9014) = <b>1.0652</b>.', 'x<sub>3</sub> = ln(2.9348) = <b>1.0766</b>. x<sub>4</sub> = ln(2.9234) = <b>1.0727</b>.', 'The values go up, down, up, down, getting closer together. They alternate on each side of the root (about 1.074). This is a cobweb.') +
        E('Show that the equation x² − 5x + 2 = 0 can be written in the form x = ' + f('x² + 2', '5') + ', and use x<sub>0</sub> = 0 to find the smaller root to 3 decimal places.', '5x = x² + 2, so x = ' + f('x² + 2', '5') + '.', 'x<sub>1</sub> = 0.4. x<sub>2</sub> = ' + f('0.16 + 2', '5') + ' = 0.432. x<sub>3</sub> = 0.43732. x<sub>4</sub> = 0.43825. x<sub>5</sub> = 0.43841. x<sub>6</sub> = 0.43844.', 'The root is <b>0.438</b> to 3 d.p. (The exact value is ½(5 − √17) = 0.4384.)') +
        TP('Write down each iterate to more decimal places than the question asks for, and keep the full value in the calculator. Do not retype rounded values.') +
        TR('Trigonometric iterations must be done in radians. And if the question gives x<sub>0</sub>, the first value you calculate is x<sub>1</sub>, not x<sub>0</sub>.'))
    ] }
  ]);
})();
