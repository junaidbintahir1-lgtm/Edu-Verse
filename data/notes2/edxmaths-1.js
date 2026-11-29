/* EduVerse — Edexcel IAL Mathematics detailed notes, part 1 (P1 WMA11). Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var S = function (t, k, b) { return { t: t, b: '<ul><li>' + k.join('</li><li>') + '</li></ul>' + b }; };
  var E = function () { return ex('<p>' + [].slice.call(arguments).join('</p><p>') + '</p>'); };
  var TP = function (s) { return tip('<p>' + s + '</p>'); }, TR = function (s) { return trap('<p>' + s + '</p>'); };
  var H = function (s) { return '<h4>' + s + '</h4>'; }, p = function (s) { return '<p>' + s + '</p>'; };

  var figDisc = fig(420, 170,
    [[70, 1.1, 'two different roots', 'b² − 4ac &gt; 0'], [210, 0, 'equal roots', 'b² − 4ac = 0'], [350, -1.1, 'no real roots', 'b² − 4ac &lt; 0']].map(function (q) {
      return L(q[0] - 58, 100, q[0] + 58, 100, 'd') + plot(function (x) { return x * x - q[1]; }, -1.75, 1.75, q[0], 100, 26, 26, 'g') + T(q[0], 146, q[2], 'middle') + T(q[0], 163, q[3], 'middle', 'sm');
    }).join(''), 'The discriminant b² − 4ac tells you how many times y = ax² + bx + c meets the x-axis.');
  var figIneq = fig(360, 205, AX(160, 110, 20, 345, 12, 198) + plot(function (x) { return x * x - x - 6; }, -3.25, 4.25, 160, 110, 36, 10, 'g') +
    D(88, 110) + D(268, 110) + T(78, 126, '−2', 'end', 'sm') + T(278, 126, '3', 'start', 'sm') + T(70, 100, 'y &gt; 0', 'end', 'b') + T(288, 100, 'y &gt; 0', 'start', 'b') + T(190, 150, 'y &lt; 0', 'start', 'b') + T(296, 26, 'y = x² − x − 6', 'end', 'g'),
    'The curve y = x² − x − 6 is above the x-axis when x &lt; −2 or x &gt; 3, and below it when −2 &lt; x &lt; 3.');
  var figCubic = fig(360, 215, AX(180, 135, 20, 345, 12, 208) + plot(function (x) { return (x - 1) * (x - 1) * (x + 2); }, -2.32, 2.25, 180, 135, 50, 18, 'g') +
    D(80, 135) + D(230, 135) + D(180, 99) + T(72, 151, '−2', 'end', 'sm') + T(230, 153, '1', 'middle', 'sm') + T(188, 96, '2', 'start', 'sm') + T(28, 36, 'y = (x − 1)²(x + 2)', 'start', 'g') + T(262, 170, 'touches', 'middle', 'b') + T(70, 122, 'crosses', 'end', 'b'),
    'A cubic with a single factor (crosses at x = −2) and a repeated factor (touches at x = 1).');
  var figRecip = fig(360, 210, AX(180, 105, 20, 345, 12, 200) + plot(function (x) { return 1 / x; }, 0.12, 3.1, 180, 105, 50, 11, 'g') + plot(function (x) { return 1 / x; }, -3.1, -0.12, 180, 105, 50, 11, 'g') +
    T(250, 60, 'y = k/x, k &gt; 0', 'start', 'g') + T(40, 90, 'asymptote y = 0', 'start', 'sm') + T(188, 190, 'asymptote x = 0', 'start', 'sm'),
    'The reciprocal graph y = k/x has two branches. It never meets the axes, which are its asymptotes.');
  var figTrans = fig(380, 200, AX(120, 160, 20, 365, 12, 190) + plot(function (x) { return x * x; }, -1.85, 1.85, 120, 160, 40, 40, 'g') + plot(function (x) { return (x - 3) * (x - 3); }, 1.15, 4.85, 120, 160, 40, 40, 'b') +
    A(122, 176, 238, 176, 'd') + T(180, 192, '3 units right', 'middle', 'sm') + T(60, 30, 'y = f(x)', 'start', 'g') + T(240, 64, 'y = f(x − 3)', 'middle', 'b'),
    'Replacing x by x − 3 moves the whole graph 3 units to the right.');
  var figPerp = fig(340, 210, AX(60, 170, 20, 325, 12, 200) + L(40, 180, 300, 50, 'g') + L(110, 20, 200, 200, 'b') + D(160, 120) + T(304, 46, 'gradient m', 'end', 'g') + T(116, 24, 'gradient −1/m', 'start', 'b') + P('M168.9 115.5 L173.4 124.4 L164.5 128.9', 'd'),
    'Perpendicular lines: the product of the gradients is −1.');
  var figTri = fig(340, 190, P('M50 160 L290 160 L210 40 Z', 'g') + T(42, 172, 'A', 'end') + T(298, 172, 'B', 'start') + T(210, 30, 'C', 'middle') + T(170, 178, 'c', 'middle', 'b') + T(262, 96, 'a', 'start', 'b') + T(118, 92, 'b', 'end', 'b') + T(76, 154, 'A', 'start', 'sm') + T(264, 154, 'B', 'end', 'sm') + T(208, 62, 'C', 'middle', 'sm'),
    'Standard labelling: side a is opposite angle A, side b is opposite angle B, side c is opposite angle C.');
  var figSector = fig(340, 200, P('M120 170 L260 170 A140 140 0 0 0 190 48.8 Z', 'g') + P('M260 170 A140 140 0 0 0 190 48.8 Z', 'b fillb') + D(120, 170) + T(112, 186, 'O', 'end') + T(190, 186, 'r', 'middle') + T(146, 104, 'r', 'end') + T(150, 162, 'θ', 'start', 'g') + T(254, 96, 'arc = rθ', 'start', 'sm') + T(206, 150, 'triangle', 'middle', 'sm') + T(268, 138, 'segment', 'start', 'b'),
    'Sector of radius r and angle θ radians. The segment (blue) is the sector minus the triangle.');
  var figTrig = fig(410, 200, AX(40, 100, 20, 402, 12, 192, 'x°', 'y') + plot(function (x) { return Math.sin(x * Math.PI / 180); }, 0, 360, 40, 100, 0.9, 62, 'g') + plot(function (x) { return Math.cos(x * Math.PI / 180); }, 0, 360, 40, 100, 0.9, 62, 'b') +
    [90, 180, 270, 360].map(function (d) { return L(40 + d * 0.9, 97, 40 + d * 0.9, 103, 'd') + T(40 + d * 0.9, 118, '' + d, 'middle', 'sm'); }).join('') + T(34, 42, '1', 'end', 'sm') + T(34, 166, '−1', 'end', 'sm') + T(150, 34, 'y = sin x', 'start', 'g') + T(62, 160, 'y = cos x', 'start', 'b'),
    'y = sin x (gold) and y = cos x (blue) for 0° ≤ x ≤ 360°. The cosine graph is the sine graph moved 90° to the left.');
  var figTan = fig(410, 210, AX(40, 105, 20, 402, 12, 200, 'x°', 'y') + [[0, 80], [100, 260], [280, 360]].map(function (r) { return plot(function (x) { return Math.tan(x * Math.PI / 180); }, r[0], r[1], 40, 105, 0.9, 16, 'g'); }).join('') +
    L(121, 15, 121, 198, 'd dash') + L(283, 15, 283, 198, 'd dash') + T(126, 28, '90', 'start', 'sm') + T(288, 28, '270', 'start', 'sm') + T(202, 120, '180', 'middle', 'sm') + T(364, 120, '360', 'middle', 'sm') + T(190, 40, 'y = tan x', 'middle', 'g'),
    'y = tan x has period 180° and vertical asymptotes at x = 90° and x = 270°.');
  var figTangent = fig(360, 210, AX(50, 180, 20, 345, 12, 200) + plot(function (x) { return 0.35 * x * x + 0.4; }, 0, 4.1, 50, 180, 60, 24, 'g') + L(110, 170.4, 290, 69.6, 'b') + L(130, 65.4, 192, 176.1, 'd dash') + D(170, 136.8) +
    T(296, 70, 'tangent', 'start', 'b') + T(134, 44, 'normal', 'end', 'sm') + T(160, 132, 'P', 'end') + T(268, 38, 'curve', 'end', 'g'),
    'At P the tangent has the same gradient as the curve. The normal is perpendicular to the tangent.');

  N.part('alevel_edx/edx_maths_yma01', 1, [
    { g: 'P1 · WMA11', n: 'Algebra and functions', s: [
      S('P1.1.1 Laws of indices', [
        '<b>Multiply</b>: a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup>. <b>Divide</b>: a<sup>m</sup> ÷ a<sup>n</sup> = a<sup>m−n</sup>. <b>Power of a power</b>: (a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup>.',
        '<b>Zero index</b>: a<sup>0</sup> = 1 (a ≠ 0). <b>Negative index</b>: a<sup>−n</sup> = ' + f('1', 'a<sup>n</sup>') + '.',
        '<b>Fractional index</b>: a<sup>1/n</sup> = <sup>n</sup>√a and a<sup>m/n</sup> = (<sup>n</sup>√a)<sup>m</sup>.',
        '(ab)<sup>n</sup> = a<sup>n</sup>b<sup>n</sup>, but (a + b)<sup>n</sup> is <b>not</b> a<sup>n</sup> + b<sup>n</sup>.',
        'To solve an equation with the unknown in the index, write both sides as powers of the <b>same base</b>.'
      ],
        H('Why the laws work') + p('An index counts how many times the base is multiplied by itself. So a³ × a² = (a × a × a) × (a × a) = a<sup>5</sup>: you add the indices. Dividing cancels factors, so you subtract. The meaning of a<sup>0</sup>, a<sup>−n</sup> and a<sup>1/n</sup> is chosen so that these same laws still work. For example a<sup>1/2</sup> × a<sup>1/2</sup> = a<sup>1</sup>, so a<sup>1/2</sup> must be √a.') +
        H('Working with a fractional index') + p('In a<sup>m/n</sup> the bottom number n is the root and the top number m is the power. Take the root first, because it makes the number smaller and easier. A negative sign in the index means “one over”. It does not make the answer negative.') +
        H('Writing expressions in index form') + p('Before you differentiate or integrate (later in P1), every term must look like kx<sup>n</sup>. Useful facts: √x = x<sup>1/2</sup>, ' + f('1', 'x²') + ' = x<sup>−2</sup>, ' + f('1', '√x') + ' = x<sup>−1/2</sup>, and ' + f('3', '2x') + ' = ' + f('3', '2') + 'x<sup>−1</sup>. The number 2 stays in the denominator; only x moves up.') +
        E('Simplify (2x³)<sup>4</sup> ÷ 8x<sup>5</sup>.', '(2x³)<sup>4</sup> = 2<sup>4</sup> × x<sup>12</sup> = 16x<sup>12</sup>.', '16x<sup>12</sup> ÷ 8x<sup>5</sup> = 2x<sup>12−5</sup> = <b>2x<sup>7</sup></b>.') +
        E('Find the exact value of 27<sup>−2/3</sup>.', 'The cube root of 27 is 3. Squaring gives 3² = 9. The negative index means one over.', '27<sup>−2/3</sup> = ' + f('1', '9') + ', so the answer is <b>1/9</b>.') +
        E('Solve 4<sup>x+1</sup> = 8<sup>2x−1</sup>.', 'Both 4 and 8 are powers of 2: 4 = 2² and 8 = 2³.', '(2²)<sup>x+1</sup> = (2³)<sup>2x−1</sup>, so 2<sup>2x+2</sup> = 2<sup>6x−3</sup>.', 'Equal bases, so equal indices: 2x + 2 = 6x − 3, giving 4x = 5 and <b>x = 5/4</b>.', 'Check: 4<sup>2.25</sup> = 2<sup>4.5</sup> and 8<sup>1.5</sup> = 2<sup>4.5</sup>. Correct.') +
        E('Write ' + f('3x² − √x', 'x') + ' in the form ax<sup>p</sup> + bx<sup>q</sup>.', 'Divide each term by x: ' + f('3x²', 'x') + ' = 3x and ' + f('x<sup>1/2</sup>', 'x<sup>1</sup>') + ' = x<sup>1/2 − 1</sup> = x<sup>−1/2</sup>.', 'Answer: <b>3x − x<sup>−1/2</sup></b>.') +
        TP('P1 is a non-calculator paper style of working: show the steps for every index. A bare answer for a question such as 27<sup>−2/3</sup> can lose the method marks.') +
        TR('(2x)³ is 8x³, not 2x³. The power applies to everything inside the bracket. Also 2x<sup>−1</sup> means ' + f('2', 'x') + ', not ' + f('1', '2x') + '.')),

      S('P1.1.2 Surds and rationalising the denominator', [
        'A <b>surd</b> is a root that is not a rational number, such as √2 or √5. Leaving surds in the answer keeps it <b>exact</b>.',
        '√(ab) = √a × √b and √(a/b) = √a ÷ √b. There is <b>no</b> such rule for √(a + b).',
        'Simplify by taking out the largest <b>square factor</b>: √72 = √36 × √2 = 6√2.',
        'To rationalise ' + f('k', '√a') + ', multiply top and bottom by √a.',
        'To rationalise ' + f('k', 'a + √b') + ', multiply top and bottom by the <b>conjugate</b> a − √b. This uses (a + √b)(a − √b) = a² − b.'
      ],
        H('Simplifying and collecting surds') + p('You can only add surds of the same kind, just as you can only add like terms in algebra. 5√2 + 3√2 = 8√2, but √2 + √3 cannot be simplified. So first simplify each surd, then collect.') +
        H('Why the conjugate works') + p('(a + √b)(a − √b) is a difference of two squares. The middle terms cancel, so the answer a² − b has no surd. Multiplying the top and the bottom of a fraction by the same number does not change its value, so the fraction is the same but its denominator is now rational.') +
        E('Simplify √50 + √18 − √8.', '√50 = √25 × √2 = 5√2. √18 = √9 × √2 = 3√2. √8 = √4 × √2 = 2√2.', '5√2 + 3√2 − 2√2 = <b>6√2</b>.') +
        E('Write ' + f('6', '3 − √5') + ' in the form a + b√5.', 'Multiply top and bottom by 3 + √5.', 'Top: 6(3 + √5) = 18 + 6√5. Bottom: (3 − √5)(3 + √5) = 9 − 5 = 4.', f('18 + 6√5', '4') + ' = <b>' + f('9', '2') + ' + ' + f('3', '2') + '√5</b>.') +
        E('Show that ' + f('2 + √3', '√3 − 1') + ' = ' + f('5 + 3√3', '2') + '.', 'Multiply top and bottom by √3 + 1.', 'Top: (2 + √3)(√3 + 1) = 2√3 + 2 + 3 + √3 = 5 + 3√3.', 'Bottom: (√3 − 1)(√3 + 1) = 3 − 1 = 2.', 'So the fraction equals <b>' + f('5 + 3√3', '2') + '</b>, as required.') +
        E('A rectangle has area 12 cm² and length (1 + √3) cm. Find its width in the form a + b√3.', 'Width = ' + f('12', '1 + √3') + ' = ' + f('12(1 − √3)', '(1 + √3)(1 − √3)') + ' = ' + f('12 − 12√3', '1 − 3') + ' = ' + f('12 − 12√3', '−2') + '.', 'Width = <b>−6 + 6√3</b> cm (about 4.39 cm, which is positive as it must be).') +
        TP('In a “show that” question every line must be written, including the expansion of both brackets. The answer is given, so the marks are for the working.') +
        TR('√(9 + 16) = √25 = 5. It is not √9 + √16 = 7. You cannot split a root over addition or subtraction.')),

      S('P1.1.3 Quadratic functions: factorising, completing the square and the formula', [
        'A <b>quadratic</b> is ax² + bx + c with a ≠ 0. Its graph is a <b>parabola</b>: ∪ shape when a &gt; 0, ∩ shape when a &lt; 0.',
        '<b>Factorising</b>: if (px + q)(rx + s) = 0 then px + q = 0 or rx + s = 0.',
        '<b>Completing the square</b>: x² + bx + c = (x + ' + f('b', '2') + ')² − (' + f('b', '2') + ')² + c.',
        'In the form a(x + p)² + q the <b>turning point</b> is (−p, q) and the line of symmetry is x = −p.',
        '<b>Quadratic formula</b>: x = ' + f('−b ± √(b² − 4ac)', '2a') + '.',
        'A <b>hidden quadratic</b> such as x<sup>4</sup> − 5x² + 4 = 0 is solved with a substitution, here u = x².'
      ],
        H('Three ways to solve') + p('Try to factorise first because it is quickest. If the quadratic does not factorise, use the formula or complete the square. Completing the square has a second use: it gives the minimum or maximum value and the turning point without calculus.') +
        H('Completing the square when a ≠ 1') + p('Take a out of the x² and x terms only. Then complete the square inside the bracket and multiply back. Keep the constant outside until the end.') +
        H('Proof of the quadratic formula') + p('Start with ax² + bx + c = 0 and divide by a: x² + ' + f('b', 'a') + 'x + ' + f('c', 'a') + ' = 0. Complete the square: (x + ' + f('b', '2a') + ')² − ' + f('b²', '4a²') + ' + ' + f('c', 'a') + ' = 0. So (x + ' + f('b', '2a') + ')² = ' + f('b² − 4ac', '4a²') + '. Take square roots: x + ' + f('b', '2a') + ' = ± ' + f('√(b² − 4ac)', '2a') + ', which gives the formula.') +
        E('Solve 6x² − x − 12 = 0.', 'Look for two numbers with product 6 × (−12) = −72 and sum −1: these are −9 and 8.', '6x² − 9x + 8x − 12 = 3x(2x − 3) + 4(2x − 3) = (3x + 4)(2x − 3).', 'So 3x + 4 = 0 or 2x − 3 = 0: <b>x = −4/3 or x = 3/2</b>.') +
        E('Write 2x² − 12x + 7 in the form a(x + p)² + q. State the minimum value and solve 2x² − 12x + 7 = 0 exactly.', '2x² − 12x + 7 = 2(x² − 6x) + 7 = 2[(x − 3)² − 9] + 7 = <b>2(x − 3)² − 11</b>.', 'The square is never negative, so the minimum value is <b>−11</b>, when x = 3. The turning point is (3, −11).', '2(x − 3)² = 11, so (x − 3)² = ' + f('11', '2') + ' and <b>x = 3 ± √(11/2) = 3 ± ½√22</b>.') +
        E('Solve x − 5√x + 6 = 0.', 'Let u = √x, so u² = x. The equation becomes u² − 5u + 6 = 0.', '(u − 2)(u − 3) = 0, so u = 2 or u = 3.', '√x = 2 gives x = 4. √x = 3 gives x = 9. Check: 4 − 10 + 6 = 0 and 9 − 15 + 6 = 0. <b>x = 4 or x = 9</b>.') +
        E('Solve 3x² − 5x − 1 = 0, giving exact answers.', 'a = 3, b = −5, c = −1. b² − 4ac = 25 + 12 = 37.', 'x = <b>' + f('5 ± √37', '6') + '</b>.') +
        TP('To sketch a quadratic, mark three things: the y-intercept (0, c), the roots (if any) and the turning point from the completed square form.') +
        TR('When you take out a factor, as in 2(x² − 6x), the −9 from completing the square is inside the bracket, so it is multiplied by 2 as well. Forgetting this gives −2 instead of −11.')),

      S('P1.1.4 The discriminant', [
        'The <b>discriminant</b> of ax² + bx + c is b² − 4ac.',
        'b² − 4ac &gt; 0: two different real roots. b² − 4ac = 0: one repeated (equal) root. b² − 4ac &lt; 0: no real roots.',
        '“Real roots” (without the word different) means b² − 4ac ≥ 0.',
        'A line is a <b>tangent</b> to a curve when the equation for their intersection has b² − 4ac = 0.',
        'A line <b>does not meet</b> a curve when b² − 4ac &lt; 0, and <b>cuts it twice</b> when b² − 4ac &gt; 0.'
      ],
        H('Where it comes from') + p('The discriminant is the part under the square root in the quadratic formula. If it is positive the ± gives two answers. If it is zero both answers are −b/2a. If it is negative there is no real square root, so there are no real roots.') + figDisc +
        H('Method for “find the values of k” questions') + '<ol><li>Rearrange to the form ax² + bx + c = 0 and write down a, b and c. They may contain k.</li><li>Write the correct condition (&gt; 0, = 0 or &lt; 0).</li><li>Simplify to get an equation or inequality in k and solve it.</li></ol>' +
        E('The equation x² + kx + (k + 3) = 0 has equal roots. Find the possible values of k.', 'a = 1, b = k, c = k + 3. Equal roots: b² − 4ac = 0.', 'k² − 4(k + 3) = 0, so k² − 4k − 12 = 0, so (k − 6)(k + 2) = 0.', '<b>k = 6 or k = −2</b>. Check k = 6: x² + 6x + 9 = (x + 3)², a repeated root.') +
        E('For the same equation, find the set of values of k for which there are no real roots.', 'Now k² − 4k − 12 &lt; 0, that is (k − 6)(k + 2) &lt; 0.', 'The graph of this quadratic in k is ∪-shaped, so it is negative between its roots: <b>−2 &lt; k &lt; 6</b>.') +
        E('The line y = 2x + c is a tangent to the curve y = x² − 4x + 7. Find c and the point of contact.', 'Where they meet: x² − 4x + 7 = 2x + c, so x² − 6x + (7 − c) = 0.', 'Tangent means equal roots: (−6)² − 4(1)(7 − c) = 0, so 36 − 28 + 4c = 0 and <b>c = −2</b>.', 'Then x² − 6x + 9 = 0, so x = 3 and y = 2(3) − 2 = 4. The point of contact is <b>(3, 4)</b>.') +
        TP('Always write “b² − 4ac” and the values of a, b and c before you substitute. This earns the method mark even if you later make a slip.') +
        TR('If the x² coefficient contains k, for example kx² + 4x + k = 0, the equation is only a quadratic when k ≠ 0. Also put brackets around negative values: (−6)² is 36, not −36.')),

      S('P1.1.5 Simultaneous equations', [
        'Two <b>linear</b> equations: use <b>elimination</b> (make one coefficient equal, then add or subtract) or <b>substitution</b>.',
        'One linear and one <b>quadratic</b>: always <b>substitute the linear equation into the quadratic</b>.',
        'The solutions are the coordinates of the <b>points of intersection</b> of the two graphs.',
        'Each x value must be paired with its own y value. Find y from the <b>linear</b> equation.',
        'Two solutions: the line cuts the curve twice. One repeated solution: the line is a tangent. No solution: they do not meet.'
      ],
        H('Method for one linear and one quadratic equation') + '<ol><li>Rearrange the linear equation to make x or y the subject. Choose the one that avoids fractions.</li><li>Substitute into the quadratic equation, using brackets.</li><li>Expand, collect terms and solve the quadratic.</li><li>Put each answer into the linear equation to find the other letter.</li><li>Write the answers as pairs.</li></ol>' +
        E('Solve 3x + 2y = 4 and 5x − 3y = 13.', 'Multiply the first by 3 and the second by 2: 9x + 6y = 12 and 10x − 6y = 26.', 'Add: 19x = 38, so x = 2. Then 6 + 2y = 4, so y = −1.', '<b>x = 2, y = −1</b>. Check in the second equation: 10 + 3 = 13. Correct.') +
        E('Solve y = 2x − 1 and x² + y² = 10.', 'Substitute: x² + (2x − 1)² = 10.', 'x² + 4x² − 4x + 1 = 10, so 5x² − 4x − 9 = 0, so (5x − 9)(x + 1) = 0.', 'x = ' + f('9', '5') + ' gives y = ' + f('18', '5') + ' − 1 = ' + f('13', '5') + '. x = −1 gives y = −3.', '<b>(9/5, 13/5) and (−1, −3)</b>. Check: (81 + 169)/25 = 10. Correct.') +
        E('Solve x + 2y = 3 and x² − 3xy + 2 = 0, and interpret the result.', 'From the line, x = 3 − 2y. Substitute: (3 − 2y)² − 3y(3 − 2y) + 2 = 0.', '9 − 12y + 4y² − 9y + 6y² + 2 = 0, so 10y² − 21y + 11 = 0, so (10y − 11)(y − 1) = 0.', 'y = 1 gives x = 1. y = ' + f('11', '10') + ' gives x = 3 − ' + f('11', '5') + ' = ' + f('4', '5') + '.', '<b>(1, 1) and (4/5, 11/10)</b>. Check the second pair: 0.64 − 3(0.8)(1.1) + 2 = 0.64 − 2.64 + 2 = 0. The line cuts the curve at two points.') +
        TP('If the question says “show that the line is a tangent”, solve as normal and show that the quadratic has a repeated root, or show that its discriminant is zero.') +
        TR('Do not find y by substituting back into the quadratic equation. That can give extra, wrong answers. Use the linear equation.')),

      S('P1.1.6 Linear and quadratic inequalities', [
        'Solve a linear inequality like an equation, but <b>reverse the sign</b> when you multiply or divide by a negative number.',
        'Quadratic inequality: find the <b>critical values</b> (the roots), <b>sketch</b> the parabola, then read off where it is above or below the x-axis.',
        'For a ∪-shaped quadratic: “&lt; 0” gives the region <b>between</b> the roots; “&gt; 0” gives the two <b>outside</b> regions.',
        'Two separate regions are written with the word <b>or</b>: x &lt; −2 or x &gt; 3.',
        'On a graph, y &gt; f(x) is the region <b>above</b> the curve and y &lt; f(x) is the region <b>below</b>. Use a dashed line for &lt; or &gt; and a solid line for ≤ or ≥.',
        'Set notation: {x : x &lt; −2} ∪ {x : x &gt; 3}.'
      ],
        H('Why a sketch is needed') + p('A quadratic can be positive in two separate places. Algebra alone does not show this clearly, but a sketch does. You only need the shape and the roots.') + figIneq +
        E('Solve 5 − 2x &lt; 11.', '−2x &lt; 6. Divide by −2 and reverse the sign: <b>x &gt; −3</b>.') +
        E('Solve x² − x − 6 &gt; 0.', 'Critical values: (x − 3)(x + 2) = 0 gives x = 3 and x = −2.', 'The curve is ∪-shaped and we want where it is above the axis: the outside regions.', '<b>x &lt; −2 or x &gt; 3</b>.') +
        E('Find the set of values of x for which both 2x² − 7x + 3 ≤ 0 and 3x − 2 &gt; 4.', 'First: (2x − 1)(x − 3) ≤ 0. Critical values ½ and 3. Below the axis means between: ½ ≤ x ≤ 3.', 'Second: 3x &gt; 6, so x &gt; 2.', 'Draw both on a number line. They overlap for <b>2 &lt; x ≤ 3</b>.') +
        E('Find the values of x for which the curve y = x² − 4 is below the line y = x + 2.', 'x² − 4 &lt; x + 2 gives x² − x − 6 &lt; 0, so (x − 3)(x + 2) &lt; 0.', 'Between the roots: <b>−2 &lt; x &lt; 3</b>. On the graph this is where the parabola lies under the line.') +
        H('Regions') + p('To show a region such as y ≥ x² − 4 and y &lt; x + 2, draw the curve solid and the line dashed. The required region is above the curve and below the line. A quick test is to choose a point such as (0, 0) and see whether it satisfies each inequality.') +
        TP('Never divide an inequality by x or by an expression that could be negative. For example, to solve x² &gt; 4x write x² − 4x &gt; 0 and factorise: x(x − 4) &gt; 0, so x &lt; 0 or x &gt; 4.') +
        TR('Writing −2 &gt; x &gt; 3 for the outside regions is wrong, because no number is both less than −2 and greater than 3. Write two separate inequalities joined by “or”.')),

      S('P1.1.7 Graphs of cubic, quartic and reciprocal functions', [
        'A <b>cubic</b> y = ax³ + … with a &gt; 0 goes from bottom-left to top-right. With a &lt; 0 it goes from top-left to bottom-right.',
        'A single factor (x − p) means the curve <b>crosses</b> the x-axis at x = p. A repeated factor (x − p)² means it <b>touches</b> the axis there. A factor (x − p)³ gives a point of inflection on the axis.',
        'A <b>quartic</b> with a &gt; 0 is roughly W-shaped; with a &lt; 0 it is roughly M-shaped.',
        'y = ' + f('k', 'x') + ' and y = ' + f('k', 'x²') + ' have <b>asymptotes</b> x = 0 and y = 0.',
        'The x-coordinates where y = f(x) meets y = g(x) are the <b>solutions of f(x) = g(x)</b>.',
        'The y-intercept is found by putting x = 0.'
      ],
        H('How to sketch a factorised polynomial') + '<ol><li>Find where y = 0 (the roots) and mark them on the x-axis.</li><li>Decide whether the curve crosses or touches at each root.</li><li>Put x = 0 to get the y-intercept.</li><li>Decide the direction for large positive and large negative x from the sign of the highest power.</li><li>Join smoothly.</li></ol>' + figCubic +
        H('Reciprocal graphs') + p('For y = k/x with k &gt; 0 the branches are in the first and third quadrants. With k &lt; 0 they are in the second and fourth. For y = k/x² with k &gt; 0 both branches are above the x-axis, because x² is always positive. An asymptote is a line that the curve gets closer and closer to but never reaches.') + figRecip +
        E('Sketch y = x(x − 2)(x + 3), showing where it meets the axes.', 'Roots: x = 0, 2 and −3. All are single factors, so the curve crosses at each one.', 'The x³ coefficient is positive, so it starts bottom-left and ends top-right. The y-intercept is 0.', 'So the curve rises through (−3, 0), has a maximum between −3 and 0, falls through (0, 0), has a minimum between 0 and 2 and rises through (2, 0).') +
        E('Factorise x³ − 6x² + 9x and sketch y = x³ − 6x² + 9x.', 'x³ − 6x² + 9x = x(x² − 6x + 9) = x(x − 3)².', 'The curve crosses at (0, 0) and touches at (3, 0). Positive cubic: bottom-left to top-right. So (3, 0) is a minimum point lying on the axis.') +
        E('The curves y = x(4 − x) and y = ' + f('3', 'x') + ' are drawn on the same axes. Find the x-coordinates of all the points where they meet.', 'x(4 − x) = ' + f('3', 'x') + '. Multiply by x: x²(4 − x) = 3, so x³ − 4x² + 3 = 0.', 'x = 1 works: 1 − 4 + 3 = 0. So (x − 1) is a factor: x³ − 4x² + 3 = (x − 1)(x² − 3x − 3).', 'x² − 3x − 3 = 0 gives x = ' + f('3 ± √21', '2') + '.', '<b>x = 1, x = ½(3 + √21) ≈ 3.79 and x = ½(3 − √21) ≈ −0.79</b>. There are three points of intersection.') +
        TP('When a question asks “how many real solutions does f(x) = g(x) have?”, sketch both graphs and count the crossings. State the number and give the reason: “the graphs meet at 2 points”.') +
        TR('A sketch is not a plot. Do not make a table of many values. But you must label every intercept with its coordinates, and show any asymptote as a dashed line with its equation.')),

      S('P1.1.8 Transformations of graphs', [
        'y = f(x) + a: <b>translation</b> a units up, vector (0, a).',
        'y = f(x + a): translation a units to the <b>left</b>, vector (−a, 0).',
        'y = af(x): <b>stretch</b> parallel to the y-axis, scale factor a. Every y-coordinate is multiplied by a.',
        'y = f(ax): stretch parallel to the x-axis, scale factor ' + f('1', 'a') + '. Every x-coordinate is divided by a.',
        'y = −f(x): <b>reflection</b> in the x-axis. y = f(−x): reflection in the y-axis.',
        'Changes <b>outside</b> the bracket act on y and do what you expect. Changes <b>inside</b> act on x and do the opposite.'
      ],
        H('Why changes inside the bracket work “backwards”') + p('For y = f(x − 3), the new graph needs x to be 3 bigger to give the same y as before. For example, the old point where x = 0 is now reached when x = 3. So every point moves 3 to the right. In the same way, for y = f(2x) the value of x only needs to be half as big, so the graph is squeezed towards the y-axis.') + figTrans +
        H('What to label') + p('In an exam you are given a sketch with special points: intercepts, turning points and asymptotes. Apply the transformation to each of these and mark the new coordinates. Points on the x-axis do not move under a stretch parallel to the y-axis, and points on the y-axis do not move under a stretch parallel to the x-axis.') +
        '<table><tr><th>Transformation</th><th>Point (x, y) moves to</th></tr><tr><td>y = f(x) + a</td><td>(x, y + a)</td></tr><tr><td>y = f(x + a)</td><td>(x − a, y)</td></tr><tr><td>y = af(x)</td><td>(x, ay)</td></tr><tr><td>y = f(ax)</td><td>(x ÷ a, y)</td></tr><tr><td>y = −f(x)</td><td>(x, −y)</td></tr><tr><td>y = f(−x)</td><td>(−x, y)</td></tr></table>' +
        E('The curve y = f(x) has a minimum point at (2, −5). Write down the coordinates of the turning point on (a) y = f(x + 3), (b) y = 2f(x), (c) y = f(2x), (d) y = −f(x).', '(a) 3 to the left: <b>(−1, −5)</b>.', '(b) y-coordinates doubled: <b>(2, −10)</b>.', '(c) x-coordinates halved: <b>(1, −5)</b>.', '(d) Reflected in the x-axis: <b>(2, 5)</b>, and it is now a maximum.') +
        E('Sketch y = ' + f('1', 'x + 2') + ', giving the equations of the asymptotes and the y-intercept.', 'This is y = ' + f('1', 'x') + ' with x replaced by x + 2: a translation 2 units to the left.', 'The asymptote x = 0 moves to <b>x = −2</b>. The asymptote <b>y = 0</b> does not change.', 'When x = 0, y = ½, so the curve crosses the y-axis at <b>(0, ½)</b>.') +
        E('The curve y = x² − 4x is transformed to y = (2x)² − 4(2x). Describe the transformation and give the new x-intercepts.', 'x has been replaced by 2x, so this is a stretch parallel to the x-axis with scale factor ½.', 'The old intercepts are x = 0 and x = 4. Halve them: <b>x = 0 and x = 2</b>. Check: 4x² − 8x = 4x(x − 2). Correct.') +
        TP('Use the correct words: “translation” with a vector, “stretch” with a direction and a scale factor, “reflection” with a mirror line. Words such as “shift” or “squash” may not earn the mark.') +
        TR('f(x + 3) moves the graph to the left, not to the right. And f(2x) halves the x-coordinates; it does not double them.'))
    ] },

    { g: 'P1 · WMA11', n: 'Coordinate geometry in the (x, y) plane', s: [
      S('P1.2.1 Equations of straight lines', [
        '<b>Gradient</b> between (x<sub>1</sub>, y<sub>1</sub>) and (x<sub>2</sub>, y<sub>2</sub>): m = ' + f('y<sub>2</sub> − y<sub>1</sub>', 'x<sub>2</sub> − x<sub>1</sub>') + '.',
        'Forms of the equation: <b>y = mx + c</b>; <b>y − y<sub>1</sub> = m(x − x<sub>1</sub>)</b>; <b>ax + by + c = 0</b> (a, b, c integers).',
        '<b>Midpoint</b>: (' + f('x<sub>1</sub> + x<sub>2</sub>', '2') + ', ' + f('y<sub>1</sub> + y<sub>2</sub>', '2') + ').',
        '<b>Distance</b>: √[(x<sub>2</sub> − x<sub>1</sub>)² + (y<sub>2</sub> − y<sub>1</sub>)²].',
        'A line crosses the x-axis where y = 0 and the y-axis where x = 0.',
        'Two lines meet where both equations are true: solve them simultaneously.'
      ],
        H('Choosing the form') + p('The form y − y<sub>1</sub> = m(x − x<sub>1</sub>) is the fastest way to write a line when you know its gradient and one point on it. You do not have to find c first. Then rearrange to the form the question asks for. The form ax + by + c = 0 needs whole numbers, so multiply through by the denominators.') +
        H('Distance formula') + p('The distance formula is the theorem of Pythagoras. The horizontal change and the vertical change are the two shorter sides of a right-angled triangle, and the distance is the hypotenuse.') +
        E('Find the equation of the line through A(−1, 4) and B(3, −2). Give your answer in the form ax + by + c = 0.', 'm = ' + f('−2 − 4', '3 − (−1)') + ' = ' + f('−6', '4') + ' = −' + f('3', '2') + '.', 'y − 4 = −' + f('3', '2') + '(x + 1). Multiply by 2: 2y − 8 = −3x − 3.', '<b>3x + 2y − 5 = 0</b>. Check with B: 9 − 4 − 5 = 0. Correct.') +
        E('For the same points, find the midpoint M of AB and the exact length of AB.', 'M = (' + f('−1 + 3', '2') + ', ' + f('4 + (−2)', '2') + ') = <b>(1, 1)</b>.', 'AB = √[(3 − (−1))² + (−2 − 4)²] = √(16 + 36) = √52 = <b>2√13</b>.') +
        E('The line l<sub>1</sub> has equation 2x + 3y = 12. The line l<sub>2</sub> has equation y = 2x − 4. Find where they meet, and the area of the triangle formed by l<sub>1</sub>, l<sub>2</sub> and the y-axis.', 'Substitute: 2x + 3(2x − 4) = 12, so 8x = 24, x = 3 and y = 2. They meet at <b>(3, 2)</b>.', 'l<sub>1</sub> meets the y-axis at (0, 4). l<sub>2</sub> meets it at (0, −4).', 'The base on the y-axis has length 8. The height is the x-coordinate of the meeting point, 3.', 'Area = ½ × 8 × 3 = <b>12 square units</b>.') +
        TP('Draw a quick sketch for every coordinate geometry question. It shows which lengths are the base and height and helps you spot a wrong sign in a gradient.') +
        TR('The gradient is “change in y over change in x”. Putting x on top is a very common slip. Also keep the same order of points on the top and on the bottom.')),

      S('P1.2.2 Parallel and perpendicular lines', [
        '<b>Parallel</b> lines have <b>equal gradients</b>.',
        '<b>Perpendicular</b> lines have gradients with product −1: m<sub>1</sub> × m<sub>2</sub> = −1.',
        'The perpendicular gradient is the <b>negative reciprocal</b>: if m = ' + f('2', '3') + ' then the perpendicular gradient is −' + f('3', '2') + '.',
        'The <b>perpendicular bisector</b> of AB passes through the midpoint of AB and is perpendicular to AB.',
        'To find the gradient of ax + by + c = 0, rearrange to y = … first: the gradient is −' + f('a', 'b') + '.'
      ],
        H('Why the product is −1') + p('Rotate a line with gradient m through 90°. A step of 1 across and m up becomes a step of m back and 1 up. So the new gradient is 1 ÷ (−m) = −1/m. Multiplying, m × (−1/m) = −1.') + figPerp +
        H('Typical uses') + p('Perpendicular gradients appear in many questions: the shortest distance from a point to a line, the altitude of a triangle, the perpendicular bisector of a chord, and (in P2) the tangent to a circle. To show that a triangle is right-angled, show that two of its sides have gradients with product −1.') +
        E('Find the equation of the line parallel to 3x + 2y − 5 = 0 that passes through (4, 1).', 'Rearrange: y = −' + f('3', '2') + 'x + ' + f('5', '2') + ', so the gradient is −' + f('3', '2') + '.', 'y − 1 = −' + f('3', '2') + '(x − 4), so 2y − 2 = −3x + 12, so <b>3x + 2y − 14 = 0</b>.') +
        E('Find the equation of the perpendicular bisector of A(−1, 4) and B(3, −2).', 'Gradient of AB = −' + f('3', '2') + ', so the perpendicular gradient is ' + f('2', '3') + '. The midpoint is (1, 1).', 'y − 1 = ' + f('2', '3') + '(x − 1), so 3y − 3 = 2x − 2, so <b>2x − 3y + 1 = 0</b>.') +
        E('The line l<sub>1</sub> has equation y = 2x − 4 and meets the x-axis at A. The point B(6, 8) lies on l<sub>1</sub>. The line l<sub>2</sub> passes through B, is perpendicular to l<sub>1</sub> and meets the x-axis at C. Find the area of triangle ABC.', 'A: 0 = 2x − 4, so A is (2, 0).', 'l<sub>2</sub> has gradient −½: y − 8 = −½(x − 6), so y = −½x + 11.', 'C: 0 = −½x + 11, so C is (22, 0).', 'Base AC = 22 − 2 = 20. Height = y-coordinate of B = 8.', 'Area = ½ × 20 × 8 = <b>80 square units</b>.', 'Check using the right angle at B: AB = √(16 + 64) = √80, BC = √(256 + 64) = √320, and ½ × √80 × √320 = ½ × 160 = 80. Correct.') +
        TP('To prove that three points form a right angle, calculate two gradients and multiply them. State clearly “product = −1, so the lines are perpendicular”.') +
        TR('The perpendicular gradient needs two changes: turn the fraction upside down <b>and</b> change the sign. Doing only one of them is the usual error.'))
    ] },

    { g: 'P1 · WMA11', n: 'Trigonometry', s: [
      S('P1.3.1 The sine rule, the cosine rule and the area of a triangle', [
        '<b>Sine rule</b>: ' + f('a', 'sin A') + ' = ' + f('b', 'sin B') + ' = ' + f('c', 'sin C') + '. Use it when you know a side and its opposite angle.',
        '<b>Cosine rule</b>: a² = b² + c² − 2bc cos A. Use it with two sides and the included angle, or with three sides.',
        'To find an angle: cos A = ' + f('b² + c² − a²', '2bc') + '.',
        '<b>Area</b> = ½ab sin C (two sides and the angle between them).',
        '<b>Ambiguous case</b>: when the sine rule gives sin B, the angle can be B or 180° − B. Check whether both fit the triangle.',
        'The largest angle is opposite the longest side.'
      ],
        figTri + H('Which rule?') + '<table><tr><th>You know</th><th>Use</th></tr><tr><td>Two angles and one side</td><td>Sine rule</td></tr><tr><td>Two sides and an angle that is not between them</td><td>Sine rule (check for two answers)</td></tr><tr><td>Two sides and the angle between them</td><td>Cosine rule for the third side</td></tr><tr><td>Three sides</td><td>Cosine rule for an angle</td></tr></table>' +
        H('Proof of the area formula') + p('Draw the height h from A to the side BC (length a). In the right-angled triangle on the side of C, h = b sin C. Area = ½ × base × height = ½ × a × b sin C.') +
        H('Proof of the cosine rule (outline)') + p('Drop the perpendicular from C to AB, meeting it at D. Let AD = x, so DB = c − x, and let CD = h. Then h² = b² − x² and h² = a² − (c − x)². Setting these equal gives a² = b² + c² − 2cx. Since x = b cos A, a² = b² + c² − 2bc cos A.') +
        E('In triangle ABC, a = 7 cm, b = 9 cm and angle C = 52°. Find c and the area.', 'c² = 7² + 9² − 2(7)(9) cos 52° = 130 − 126 × 0.61566 = 130 − 77.57 = 52.43.', 'c = √52.43 = <b>7.24 cm</b> (3 s.f.).', 'Area = ½ × 7 × 9 × sin 52° = 31.5 × 0.78801 = <b>24.8 cm²</b>.') +
        E('A triangle has sides 5 cm, 6 cm and 8 cm. Find its largest angle.', 'The largest angle is opposite the 8 cm side.', 'cos θ = ' + f('5² + 6² − 8²', '2 × 5 × 6') + ' = ' + f('−3', '60') + ' = −0.05.', 'θ = cos<sup>−1</sup>(−0.05) = <b>92.9°</b>. The negative cosine shows that the angle is obtuse.') +
        E('In triangle ABC, angle A = 35°, a = 6 cm and b = 9 cm. Find the two possible sizes of angle B.', f('sin B', '9') + ' = ' + f('sin 35°', '6') + ', so sin B = ' + f('9 × 0.57358', '6') + ' = 0.86036.', 'B = 59.4° or B = 180° − 59.4° = 120.6°.', 'Both are possible because 120.6° + 35° is less than 180°. <b>B = 59.4° or 120.6°</b>.') +
        TP('Keep the full calculator value for the next step. Rounding c to 7.2 and then using it again can change the third significant figure of the final answer.') +
        TR('The cosine rule has a minus sign in front of 2bc cos A. If A is obtuse, cos A is negative, so the two negatives make a positive. Type the whole expression into the calculator in one step to avoid sign errors.')),

      S('P1.3.2 Radians, arc length and area of a sector', [
        'One <b>radian</b> is the angle at the centre of a circle made by an arc equal in length to the radius.',
        '<b>π radians = 180°</b>. To change degrees to radians multiply by ' + f('π', '180') + '. To change radians to degrees multiply by ' + f('180', 'π') + '.',
        '<b>Arc length</b> s = rθ and <b>sector area</b> A = ½r²θ, with θ in <b>radians</b>.',
        'Area of a <b>segment</b> = sector − triangle = ½r²(θ − sin θ).',
        'Perimeter of a sector = 2r + rθ.',
        'Common values: 30° = ' + f('π', '6') + ', 45° = ' + f('π', '4') + ', 60° = ' + f('π', '3') + ', 90° = ' + f('π', '2') + ', 360° = 2π.'
      ],
        H('Where the formulas come from') + p('A full turn is 2π radians, and the full circumference is 2πr. An angle θ is the fraction θ/2π of a full turn, so the arc is (θ/2π) × 2πr = rθ. In the same way the sector area is (θ/2π) × πr² = ½r²θ. These simple forms are the reason for using radians.') + figSector +
        H('Segments and compound shapes') + p('Many questions join a sector to a triangle, or cut a triangle from a sector. Split the shape into sectors and triangles. Use ½ab sin C for a triangle with two known sides and the included angle. For the chord length use the cosine rule or 2r sin(θ/2).') +
        E('A sector has radius 8 cm and angle 1.2 radians. Find the arc length, the perimeter and the area.', 'Arc = rθ = 8 × 1.2 = <b>9.6 cm</b>.', 'Perimeter = 8 + 8 + 9.6 = <b>25.6 cm</b>.', 'Area = ½ × 8² × 1.2 = <b>38.4 cm²</b>.') +
        E('A chord cuts off a segment in a circle of radius 6 cm. The angle at the centre is ' + f('π', '3') + '. Find the area of the segment.', 'Sector = ½ × 36 × ' + f('π', '3') + ' = 6π = 18.850.', 'Triangle = ½ × 6 × 6 × sin ' + f('π', '3') + ' = 18 × 0.86603 = 15.588.', 'Segment = 18.850 − 15.588 = <b>3.26 cm²</b> (3 s.f.). The exact value is 6π − 9√3.') +
        E('A sector has perimeter 20 cm and area 24 cm². Find the possible values of the radius and the angle.', '2r + rθ = 20, so rθ = 20 − 2r.', 'Area: ½r²θ = ½r(rθ) = ½r(20 − 2r) = 10r − r² = 24.', 'r² − 10r + 24 = 0, so (r − 4)(r − 6) = 0, so r = 4 or r = 6.', 'r = 4: θ = ' + f('20 − 8', '4') + ' = 3. r = 6: θ = ' + f('20 − 12', '6') + ' = ' + f('4', '3') + '.', '<b>r = 4 cm with θ = 3 rad, or r = 6 cm with θ = 4/3 rad</b>. Both angles are less than 2π, so both are valid.') +
        TP('Set your calculator to radian mode as soon as you see π in an angle or the word “radians”. Check by finding sin(π/2): it must give 1.') +
        TR('The formulas s = rθ and A = ½r²θ are wrong if θ is in degrees. Convert first. Also remember that the perimeter of a sector includes the two radii.')),

      S('P1.3.3 Graphs of sine, cosine and tangent', [
        'y = sin x and y = cos x have <b>period 360°</b> (2π), maximum 1 and minimum −1.',
        'y = tan x has <b>period 180°</b> (π) and asymptotes at x = ±90°, ±270°, … It has no maximum or minimum.',
        'sin x has rotational symmetry about the origin: sin(−x) = −sin x. cos x is symmetric in the y-axis: cos(−x) = cos x.',
        'sin(180° − x) = sin x; cos(360° − x) = cos x; tan(180° + x) = tan x.',
        'Exact values: sin 30° = ½, sin 45° = ' + f('√2', '2') + ', sin 60° = ' + f('√3', '2') + ', tan 45° = 1, tan 60° = √3, tan 30° = ' + f('√3', '3') + '.',
        'Transformations apply as usual: y = 3 sin x has amplitude 3; y = cos 2x has period 180°; y = sin(x + 30°) is moved 30° left.'
      ],
        figTrig + H('Key points on the graphs') + p('For y = sin x from 0° to 360°: starts at 0, maximum 1 at 90°, zero at 180°, minimum −1 at 270°, zero at 360°. For y = cos x: starts at 1, zero at 90°, minimum −1 at 180°, zero at 270°, back to 1 at 360°. Learn these five points for each graph; every sketch is built from them.') + figTan +
        H('The tangent graph') + p('tan x = sin x ÷ cos x, so tan x is zero when sin x is zero (0°, 180°, 360°) and has no value when cos x is zero (90°, 270°). Near these values the graph goes up or down without limit, so there are vertical asymptotes.') +
        H('Exact values') + p('The values for 30° and 60° come from an equilateral triangle of side 2 cut in half: its sides are 1, √3 and 2. The values for 45° come from a right-angled isosceles triangle with sides 1, 1 and √2. Note that cos 60° = sin 30° = ½ and cos 30° = sin 60°.') +
        E('Sketch y = cos(x − 30°) for 0° ≤ x ≤ 360°. Give the coordinates of the points where the curve meets the axes and of the turning points.', 'This is y = cos x translated 30° to the right. Add 30° to every x-coordinate.', 'Zeros of cos x at 90° and 270° move to <b>(120°, 0) and (300°, 0)</b>.', 'Maximum (0°, 1) moves to <b>(30°, 1)</b>. Minimum (180°, −1) moves to <b>(210°, −1)</b>.', 'y-intercept: cos(−30°) = cos 30° = ' + f('√3', '2') + ', so <b>(0, √3/2)</b>.') +
        E('State the period and the greatest value of y = 4 sin 3x, and the smallest positive x (in degrees) at which the greatest value occurs.', 'Stretch parallel to the y-axis, factor 4: greatest value <b>4</b>.', 'Stretch parallel to the x-axis, factor ⅓: period = 360° ÷ 3 = <b>120°</b>.', 'sin is greatest when 3x = 90°, so <b>x = 30°</b>.') +
        E('How many solutions does sin 2x = 0.5 have for 0° ≤ x ≤ 360°?', 'y = sin 2x has period 180°, so two complete waves fit between 0° and 360°.', 'The line y = 0.5 cuts each wave twice, so there are <b>4 solutions</b>. (They are x = 15°, 75°, 195° and 255°.)') +
        TP('On a sketch, label the scale on both axes and the coordinates of every intercept and turning point. For tan graphs draw the asymptotes as dashed lines.') +
        TR('y = sin(x + 30°) moves 30° to the <b>left</b>. And y = sin 2x has half the period, not double.'))
    ] },

    { g: 'P1 · WMA11', n: 'Differentiation', s: [
      S('P1.4.1 The gradient of a curve and differentiating x<sup>n</sup>', [
        'The <b>gradient of a curve</b> at a point is the gradient of the <b>tangent</b> at that point.',
        'The <b>derivative</b> ' + f('dy', 'dx') + ' (or f′(x)) is a formula for the gradient at any point.',
        'If y = ax<sup>n</sup> then ' + f('dy', 'dx') + ' = anx<sup>n−1</sup>, for any rational n: <b>multiply by the power, then reduce the power by 1</b>.',
        'Differentiate a sum <b>term by term</b>. The derivative of a constant is 0 and the derivative of kx is k.',
        'First write every term in the form ax<sup>n</sup>: expand brackets, divide out fractions, change roots to indices.',
        'The <b>second derivative</b> ' + f('d²y', 'dx²') + ' or f″(x) is the derivative of ' + f('dy', 'dx') + '.'
      ],
        H('The idea of a limit') + p('Take two points on the curve y = x²: P(x, x²) and Q(x + h, (x + h)²). The gradient of the chord PQ is ' + f('(x + h)² − x²', 'h') + ' = ' + f('2xh + h²', 'h') + ' = 2x + h. As Q moves towards P, h gets closer to 0 and the chord becomes the tangent. Its gradient gets closer to 2x. So the derivative of x² is 2x. The rule for x<sup>n</sup> comes from the same idea.') + figTangent +
        H('Preparing the expression') + p('You cannot differentiate a product or a quotient directly in P1. Expand (2x + 1)(x − 3) first. For a fraction with a single term in the denominator, divide each term of the top by the bottom. This is where the index laws from section P1.1.1 are used.') +
        E('Differentiate y = 3x<sup>4</sup> − 5x² + 7x − 2.', f('dy', 'dx') + ' = 12x³ − 10x + 7. The constant −2 disappears. So <b>dy/dx = 12x³ − 10x + 7</b>.') +
        E('Find f′(x) when f(x) = (2x + 1)(x − 3), and find the gradient of the curve y = f(x) at x = 2.', 'Expand: f(x) = 2x² − 5x − 3.', 'f′(x) = <b>4x − 5</b>. At x = 2 the gradient is 4(2) − 5 = <b>3</b>.') +
        E('Given y = ' + f('2x² − 3', '√x') + ', find ' + f('dy', 'dx') + ' and ' + f('d²y', 'dx²') + '.', 'Divide: y = 2x<sup>2 − 1/2</sup> − 3x<sup>−1/2</sup> = 2x<sup>3/2</sup> − 3x<sup>−1/2</sup>.', f('dy', 'dx') + ' = 2 × ' + f('3', '2') + 'x<sup>1/2</sup> − 3 × (−½)x<sup>−3/2</sup> = <b>3x<sup>1/2</sup> + ' + f('3', '2') + 'x<sup>−3/2</sup></b>.', f('d²y', 'dx²') + ' = ' + f('3', '2') + 'x<sup>−1/2</sup> + ' + f('3', '2') + ' × (−' + f('3', '2') + ')x<sup>−5/2</sup> = <b>' + f('3', '2') + 'x<sup>−1/2</sup> − ' + f('9', '4') + 'x<sup>−5/2</sup></b>.') +
        E('Find the x-coordinates of the points on y = x³ − 6x² + 5 where the gradient is −9.', f('dy', 'dx') + ' = 3x² − 12x. Set 3x² − 12x = −9, so x² − 4x + 3 = 0.', '(x − 1)(x − 3) = 0, so <b>x = 1 or x = 3</b>.') +
        TP('When the power is negative or a fraction, write the subtraction: −½ − 1 = −' + f('3', '2') + '. Most errors in differentiation are errors in subtracting 1 from a negative fraction.') +
        TR(f('4', 'x²') + ' is 4x<sup>−2</sup>, and its derivative is −8x<sup>−3</sup>. Students often write −8x<sup>−1</sup> because they add 1 instead of subtracting.')),

      S('P1.4.2 Tangents, normals and rates of change', [
        'The gradient of the <b>tangent</b> at x = a is the value of ' + f('dy', 'dx') + ' at x = a.',
        'The <b>normal</b> is perpendicular to the tangent, so its gradient is −1 ÷ (gradient of tangent).',
        'Equation of either line: y − y<sub>1</sub> = m(x − x<sub>1</sub>), where (x<sub>1</sub>, y<sub>1</sub>) is the point on the curve.',
        f('dy', 'dx') + ' is the <b>rate of change</b> of y with respect to x.',
        'If the tangent is <b>parallel</b> to a given line, set ' + f('dy', 'dx') + ' equal to the gradient of that line.'
      ],
        H('Method') + '<ol><li>Find the y-coordinate of the point by substituting x into the <b>curve</b>.</li><li>Differentiate.</li><li>Substitute x into ' + f('dy', 'dx') + ' to get the gradient of the tangent.</li><li>For a normal, take the negative reciprocal.</li><li>Use y − y<sub>1</sub> = m(x − x<sub>1</sub>) and rearrange to the form asked for.</li></ol>' +
        H('Rates of change') + p('The derivative measures how fast one quantity changes when another changes. If V is the volume of water in a tank at time t, then dV/dt is the rate at which the volume is changing. A positive rate means increasing; a negative rate means decreasing.') +
        E('Find the equations of the tangent and the normal to y = x³ − 4x + 1 at the point where x = 2.', 'y = 8 − 8 + 1 = 1, so the point is (2, 1).', f('dy', 'dx') + ' = 3x² − 4. At x = 2: 12 − 4 = 8.', 'Tangent: y − 1 = 8(x − 2), so <b>y = 8x − 15</b>.', 'Normal: gradient −⅛. y − 1 = −⅛(x − 2), so 8y − 8 = −x + 2, so <b>x + 8y − 10 = 0</b>.') +
        E('Find the equation of the tangent to y = 2x² − 5x + 4 that is parallel to the line y = 3x + 1.', f('dy', 'dx') + ' = 4x − 5. Parallel means the gradient is 3: 4x − 5 = 3, so x = 2.', 'y = 8 − 10 + 4 = 2. Tangent: y − 2 = 3(x − 2), so <b>y = 3x − 4</b>.') +
        E('The curve C has equation y = ' + f('8', 'x') + ' + 2x. The normal to C at the point P where x = 1 meets C again at Q. Find the x-coordinate of Q.', 'At x = 1, y = 8 + 2 = 10. So P is (1, 10).', 'y = 8x<sup>−1</sup> + 2x, so ' + f('dy', 'dx') + ' = −8x<sup>−2</sup> + 2. At x = 1 this is −8 + 2 = −6.', 'Normal gradient = ' + f('1', '6') + '. Normal: y − 10 = ' + f('1', '6') + '(x − 1), so y = ' + f('x + 59', '6') + '.', 'Meet the curve: ' + f('8', 'x') + ' + 2x = ' + f('x + 59', '6') + '. Multiply by 6x: 48 + 12x² = x² + 59x.', '11x² − 59x + 48 = 0. We know x = 1 is a root, so (x − 1)(11x − 48) = 0.', 'At Q, <b>x = 48/11</b>.') +
        E('The volume V cm³ of water in a container after t seconds is V = 5t² − ' + f('1', '3') + 't³ for 0 ≤ t ≤ 10. Find the rate of change of volume when t = 4.', f('dV', 'dt') + ' = 10t − t². At t = 4: 40 − 16 = <b>24 cm³ per second</b>.') +
        TP('When a line meets a curve “again”, you already know one root of the equation. Use it as a known factor to find the other root quickly.') +
        TR('Substitute into the original equation to find y, and into dy/dx to find the gradient. Mixing these up gives a point that is not on the curve.'))
    ] },

    { g: 'P1 · WMA11', n: 'Integration', s: [
      S('P1.5.1 Indefinite integration', [
        'Integration is the <b>reverse of differentiation</b>.',
        '∫ax<sup>n</sup> dx = ' + f('a', 'n + 1') + 'x<sup>n+1</sup> + c, for n ≠ −1: <b>add 1 to the power, then divide by the new power</b>.',
        'Always add the <b>constant of integration</b> c in an indefinite integral.',
        'Integrate a sum term by term. ∫k dx = kx + c.',
        'Write each term as ax<sup>n</sup> first, as for differentiation.',
        'Dividing by a fraction: ÷ ' + f('3', '2') + ' is the same as × ' + f('2', '3') + '.'
      ],
        H('Why there is a constant') + p('The curves y = x² + 1, y = x² − 4 and y = x² + 100 all have the same derivative, 2x, because a constant differentiates to zero. So when you go backwards from 2x you cannot know the constant. You write x² + c, which stands for the whole family of curves. Each curve in the family is a vertical translation of the others.') +
        H('Notation') + p('∫ … dx means “integrate with respect to x”. The dx tells you which letter is the variable. If f′(x) is given, then f(x) = ∫f′(x) dx.') +
        E('Find ∫(6x² − 4x + 3) dx.', f('6', '3') + 'x³ − ' + f('4', '2') + 'x² + 3x + c = <b>2x³ − 2x² + 3x + c</b>.', 'Check by differentiating: 6x² − 4x + 3. Correct.') +
        E('Find ∫(2√x − ' + f('5', 'x²') + ') dx.', 'Rewrite: ∫(2x<sup>1/2</sup> − 5x<sup>−2</sup>) dx.', '2x<sup>3/2</sup> ÷ ' + f('3', '2') + ' = ' + f('4', '3') + 'x<sup>3/2</sup>. And −5x<sup>−1</sup> ÷ (−1) = 5x<sup>−1</sup>.', '<b>' + f('4', '3') + 'x<sup>3/2</sup> + ' + f('5', 'x') + ' + c</b>.') +
        H('Finding the constant') + p('If you know one point on the curve, substitute its coordinates to find c. This gives the equation of one particular curve.') +
        E('A curve has ' + f('dy', 'dx') + ' = 3x² − 6x + 2 and passes through (2, 5). Find its equation.', 'y = x³ − 3x² + 2x + c.', 'At (2, 5): 5 = 8 − 12 + 4 + c, so c = 5.', '<b>y = x³ − 3x² + 2x + 5</b>.') +
        E('Given f′(x) = ' + f('(x + 2)²', '√x') + ' and f(1) = 12, find f(x).', 'Expand and divide: ' + f('x² + 4x + 4', 'x<sup>1/2</sup>') + ' = x<sup>3/2</sup> + 4x<sup>1/2</sup> + 4x<sup>−1/2</sup>.', 'Integrate: f(x) = ' + f('2', '5') + 'x<sup>5/2</sup> + ' + f('8', '3') + 'x<sup>3/2</sup> + 8x<sup>1/2</sup> + c.', 'f(1) = ' + f('2', '5') + ' + ' + f('8', '3') + ' + 8 + c = ' + f('166', '15') + ' + c = 12, so c = ' + f('14', '15') + '.', '<b>f(x) = ' + f('2', '5') + 'x<sup>5/2</sup> + ' + f('8', '3') + 'x<sup>3/2</sup> + 8x<sup>1/2</sup> + ' + f('14', '15') + '</b>.') +
        TP('Differentiate your answer in your head. If you get back the expression you started with, the integration is correct. This check takes a few seconds and catches most errors.') +
        TR('Forgetting “+ c” loses a mark every time. Also, ∫x<sup>−1/2</sup> dx = 2x<sup>1/2</sup> + c: the new power is +½, and dividing by ½ doubles the coefficient.'))
    ] }
  ]);
})();
