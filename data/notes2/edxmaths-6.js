/* EduVerse — Edexcel IAL Mathematics detailed notes, part 6 (M2 WME02). Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var S = function (t, k, b) { return { t: t, b: '<ul><li>' + k.join('</li><li>') + '</li></ul>' + b }; };
  var E = function () { return ex('<p>' + [].slice.call(arguments).join('</p><p>') + '</p>'); };
  var TP = function (s) { return tip('<p>' + s + '</p>'); }, TR = function (s) { return trap('<p>' + s + '</p>'); };
  var H = function (s) { return '<h4>' + s + '</h4>'; }, p = function (s) { return '<p>' + s + '</p>'; };

  var figProj = fig(380, 205, AX(40, 170, 20, 365, 10, 195) + plot(function (x) { return 1.2 * x * (1 - x / 4); }, 0, 4, 40, 170, 70, 80, 'g') + A(40, 170, 84, 110, 'b') + T(58, 104, 'u', 'end', 'b') + T(74, 162, 'θ', 'start', 'sm') +
    L(180, 74, 180, 170, 'd dash') + T(186, 128, 'H', 'start', 'sm') + T(180, 186, 'range R', 'middle', 'sm') + D(320, 170) + A(180, 74, 226, 74, 'd') + T(204, 66, 'u cos θ', 'middle', 'sm'),
    'A projectile moves in a parabola. The horizontal velocity u cos θ stays constant; the vertical velocity changes at 9.8 m s⁻² downwards.');
  var figL = fig(340, 215, P('M90 195 L240 195 L240 145 L140 145 L140 45 L90 45 Z', 'g fill') + D(165, 170, 'b') + D(115, 95, 'b') + D(145, 140) + T(172, 176, '(3, 1)', 'start', 'sm') + T(84, 99, '(1, 4)', 'end', 'sm') + T(152, 136, 'G (2.2, 2.2)', 'start') +
    L(90, 45, 173.5, 187.5, 'd dash') + T(84, 40, 'A', 'end') + T(84, 208, 'O', 'end') + T(165, 210, '6', 'middle', 'sm') + T(252, 174, '2', 'start', 'sm') + T(115, 36, '2', 'middle', 'sm') + T(78, 124, '6', 'end', 'sm') + T(190, 70, 'AG is vertical when', 'start', 'sm') + T(190, 85, 'hung from A', 'start', 'sm'),
    'An L-shaped lamina split into two rectangles. When it hangs freely from A, the line AG is vertical.');
  var figLad = fig(340, 210, L(260, 14, 260, 185, 'd') + L(60, 185, 300, 185, 'd') + L(180, 185, 260, 46.4, 'g') + A(180, 185, 180, 132, 'b') + T(174, 136, 'R', 'end', 'b') + A(180, 192, 228, 192, 'b') + T(204, 207, 'F', 'middle', 'b') + A(260, 46.4, 206, 46.4, 'b') + T(204, 40, 'N', 'end', 'b') +
    A(220, 115.7, 220, 168) + T(226, 164, 'W', 'start') + T(198, 180, '60°', 'start', 'sm') + T(172, 200, 'A', 'end') + T(268, 44, 'B', 'start') + T(270, 110, 'smooth wall', 'start', 'sm') + T(70, 178, 'rough ground', 'start', 'sm'),
    'A uniform ladder against a smooth wall: normal reactions R and N, friction F towards the wall, weight W at the midpoint.');
  var figHinge = fig(360, 205, L(60, 8, 60, 195, 'd') + L(60, 130, 260, 130, 'g') + L(260, 130, 60, 14.5, 'b') + D(60, 130) + D(260, 130) + D(60, 14.5) + A(160, 130, 160, 184) + T(166, 182, '6g', 'start') + A(260, 130, 208, 100, 'b') + T(214, 92, 'T', 'end', 'b') +
    A(60, 130, 104, 130, 'd') + T(106, 146, 'X', 'start', 'sm') + A(60, 130, 60, 88, 'd') + T(66, 92, 'Y', 'start', 'sm') + T(52, 136, 'A', 'end') + T(268, 136, 'B', 'start') + T(52, 20, 'C', 'end') + T(222, 124, '30°', 'end', 'sm') + T(110, 160, '1 m', 'middle', 'sm') + T(210, 160, '1 m', 'middle', 'sm'),
    'A uniform rod hinged at A and held horizontal by a string BC. The hinge force has components X and Y.');
  var figRest = fig(360, 170, T(20, 54, 'Before', 'start', 'sm') + C(130, 50, 14, 'g') + T(130, 54, 'A', 'middle') + C(250, 50, 14, 'b') + T(250, 54, 'B', 'middle') + A(108, 24, 152, 24, 'g') + T(130, 16, 'u₁', 'middle', 'sm') + A(228, 24, 262, 24, 'b') + T(245, 16, 'u₂', 'middle', 'sm') +
    T(20, 134, 'After', 'start', 'sm') + C(130, 130, 14, 'g') + T(130, 134, 'A', 'middle') + C(250, 130, 14, 'b') + T(250, 134, 'B', 'middle') + A(114, 104, 146, 104, 'g') + T(130, 96, 'v₁', 'middle', 'sm') + A(226, 104, 274, 104, 'b') + T(250, 96, 'v₂', 'middle', 'sm') + T(190, 160, 'v₂ − v₁ = e(u₁ − u₂)', 'middle'),
    'Newton’s law of restitution: speed of separation = e × speed of approach.');

  N.part('alevel_edx/edx_maths_yma01', 6, [
    { g: 'M2 · WME02', n: 'Kinematics of a particle moving in a straight line or plane', s: [
      S('M2.1.1 Projectiles', [
        'A <b>projectile</b> moves freely under gravity: horizontal acceleration 0, vertical acceleration <b>g downwards</b>.',
        'Treat the <b>horizontal</b> and <b>vertical</b> motions separately. <b>Time</b> is the link between them.',
        'Initial components for speed u at angle θ above the horizontal: <b>u cos θ</b> horizontally and <b>u sin θ</b> vertically.',
        'Horizontal: x = (u cos θ)t. Vertical: use suvat with a = −g: y = (u sin θ)t − ½gt².',
        'At the <b>greatest height</b> the vertical velocity is zero.',
        'The speed at any time is √(v<sub>x</sub>² + v<sub>y</sub>²) and the direction is given by tan α = ' + f('v<sub>y</sub>', 'v<sub>x</sub>') + '.'
      ],
        figProj + H('Deriving the standard results') + p('You are expected to derive these, not quote them. Time of flight on level ground: y = 0 gives t = ' + f('2u sin θ', 'g') + '. Range: R = u cos θ × ' + f('2u sin θ', 'g') + ' = ' + f('u² sin 2θ', 'g') + ', which is greatest when θ = 45°. Greatest height: 0 = u² sin²θ − 2gH gives H = ' + f('u² sin²θ', '2g') + '. Equation of the path: put t = ' + f('x', 'u cos θ') + ' into y to get y = x tan θ − ' + f('gx²', '2u² cos²θ') + '.') +
        E('A ball is hit from level ground at 20 m s<sup>−1</sup> at 30° above the horizontal. Find the time of flight, the range and the greatest height.', 'u<sub>x</sub> = 20 cos 30° = 17.32, u<sub>y</sub> = 20 sin 30° = 10.', 'Vertically, y = 0: 0 = 10t − 4.9t², so t = ' + f('10', '4.9') + ' = <b>2.0 s</b> (2.04).', 'Range = 17.32 × 2.041 = <b>35 m</b>.', 'Greatest height: 0 = 10² − 2(9.8)H, so H = <b>5.1 m</b>.') +
        E('For the same ball, find its direction of motion after 1.5 s.', 'v<sub>x</sub> = 17.32. v<sub>y</sub> = 10 − 9.8 × 1.5 = −4.7.', 'tan α = ' + f('4.7', '17.32') + ', so the ball is moving at <b>15° below the horizontal</b>.') +
        E('A stone is thrown horizontally at 15 m s<sup>−1</sup> from the top of a cliff 40 m high. Find the distance from the foot of the cliff at which it hits the sea, and its speed and direction at that instant.', 'Vertically (down positive): 40 = ½(9.8)t², so t = 2.857 s.', 'Horizontally: x = 15 × 2.857 = <b>43 m</b>.', 'v<sub>y</sub> = 9.8 × 2.857 = 28. Speed = √(15² + 28²) = <b>32 m s<sup>−1</sup></b>.', 'tan α = ' + f('28', '15') + ', so the direction is <b>62° below the horizontal</b>.') +
        E('A ball is thrown from a point 2 m above level ground with speed 25 m s<sup>−1</sup> at an angle α above the horizontal, where tan α = ¾. Find the horizontal distance travelled before it hits the ground.', 'sin α = 0.6, cos α = 0.8: u<sub>x</sub> = 20, u<sub>y</sub> = 15.', 'Vertically: −2 = 15t − 4.9t², so 4.9t² − 15t − 2 = 0.', 't = ' + f('15 + √(225 + 39.2)', '9.8') + ' = 3.189 s (the other root is negative).', 'Distance = 20 × 3.189 = <b>64 m</b>.') +
        TP('Set out the horizontal and vertical information in two columns before choosing equations. Most projectile questions are solved by finding t in one column and using it in the other.') +
        TR('Do not use the range formula when the projectile lands at a different height from where it started. The formula is only for level ground, and the examiners expect you to work from suvat in any case.')),

      S('M2.1.2 Variable acceleration in a straight line', [
        'When acceleration is not constant, use <b>calculus</b>, not suvat.',
        'v = ' + f('dx', 'dt') + ' and a = ' + f('dv', 'dt') + ' = ' + f('d²x', 'dt²') + '.',
        'x = ∫v dt and v = ∫a dt. Each integration needs a <b>constant</b>, found from given conditions.',
        'The particle is <b>at rest</b> when v = 0. It <b>changes direction</b> where v changes sign.',
        'Maximum or minimum velocity occurs when a = 0.',
        '<b>Distance</b> travelled: find where v = 0, then add the sizes of the displacements for each part.'
      ],
        E('A particle moves on the x-axis with velocity v = 3t² − 12t + 9 m s<sup>−1</sup>. When t = 0 it is at the origin. Find the acceleration when t = 3, the times when it is at rest, and the total distance travelled in the first 4 seconds.', 'a = 6t − 12. At t = 3, a = <b>6 m s<sup>−2</sup></b>.', 'v = 3(t − 1)(t − 3) = 0 when <b>t = 1 and t = 3</b>.', 'x = t³ − 6t² + 9t (the constant is 0). x(1) = 4, x(3) = 0, x(4) = 4.', 'The particle moves 4 m forward, 4 m back, then 4 m forward. Distance = <b>12 m</b>.') +
        E('A particle starts with velocity 8 m s<sup>−1</sup> and has acceleration a = 6 − 2t m s<sup>−2</sup>. Find its greatest velocity and the distance it travels in reaching it.', 'v = 6t − t² + c, and v = 8 at t = 0, so v = 8 + 6t − t².', 'Greatest velocity when a = 0: t = 3. v = 8 + 18 − 9 = <b>17 m s<sup>−1</sup></b>.', 'x = 8t + 3t² − ' + f('1', '3') + 't³. At t = 3: 24 + 27 − 9 = <b>42 m</b>. (v is positive throughout, so distance = displacement.)') +
        E('The velocity of a particle is v = 4 − 2√t for 0 ≤ t ≤ 9. Find the displacement between t = 0 and t = 9 and the distance travelled in that time.', 'v = 0 when √t = 2, so t = 4.', 'x = 4t − ' + f('4', '3') + 't<sup>3/2</sup>. x(4) = 16 − ' + f('32', '3') + ' = ' + f('16', '3') + '. x(9) = 36 − 36 = 0.', 'Displacement = <b>0 m</b>. Distance = ' + f('16', '3') + ' + ' + f('16', '3') + ' = <b>10.7 m</b>.') +
        TP('If a question gives v or a as a function of t, that is the signal to differentiate or integrate. Write “+ c” at once and use the initial condition immediately.') +
        TR('Using v = u + at or s = ut + ½at² when the acceleration depends on t gives wrong answers and no marks.')),

      S('M2.1.3 Motion in a plane using vectors and calculus', [
        'Position r = xi + yj, where x and y are functions of t.',
        '<b>v = ' + f('dr', 'dt') + '</b> and <b>a = ' + f('dv', 'dt') + '</b>: differentiate each component separately.',
        'r = ∫v dt and v = ∫a dt: integrate each component and add a <b>constant vector</b>.',
        'Speed = |v|. Force: <b>F = ma</b> as a vector equation.',
        'Moving parallel to i when the j component of v is zero (and the reverse).',
        'Direction of motion is the direction of v, not of r.'
      ],
        E('A particle of mass 0.5 kg has position vector r = (t³ − 2t)i + (4t² + 1)j metres at time t seconds. Find its speed when t = 2 and the magnitude of the force acting on it at that time.', 'v = (3t² − 2)i + 8tj. At t = 2: v = 10i + 16j. Speed = √(100 + 256) = <b>18.9 m s<sup>−1</sup></b>.', 'a = 6ti + 8j. At t = 2: a = 12i + 8j. F = 0.5a = 6i + 4j.', '|F| = √(36 + 16) = <b>7.21 N</b>.') +
        E('A particle has acceleration a = (2ti − 3j) m s<sup>−2</sup>. When t = 0 it is at the origin with velocity (4i + 6j) m s<sup>−1</sup>. Find the time when it is moving parallel to i, and its position vector at that time.', 'v = (t² + 4)i + (6 − 3t)j, using the initial velocity for the constants.', 'Parallel to i when 6 − 3t = 0: <b>t = 2 s</b>.', 'r = (' + f('1', '3') + 't³ + 4t)i + (6t − ' + f('3', '2') + 't²)j. At t = 2: <b>r = ' + f('32', '3') + 'i + 6j</b> metres.') +
        E('A particle has velocity v = (6 cos 2t)i + (6 sin 2t)j. Show that its speed is constant and find its acceleration when t = ' + f('π', '4') + '.', 'Speed² = 36 cos²2t + 36 sin²2t = 36, so the speed is always <b>6 m s<sup>−1</sup></b>.', 'a = (−12 sin 2t)i + (12 cos 2t)j. At t = ' + f('π', '4') + ': <b>a = −12i</b> m s<sup>−2</sup>.', 'The speed is constant but the direction changes, so there is still an acceleration (this is circular motion).') +
        TP('Keep i and j in separate brackets and treat the question as two straight-line problems done side by side.') +
        TR('The constant of integration is a vector. Writing v = t²i − 3tj + c with a single number c is wrong; each component has its own constant.'))
    ] },

    { g: 'M2 · WME02', n: 'Centres of mass', s: [
      S('M2.2.1 Centre of mass of particles and standard shapes', [
        'The <b>centre of mass</b> G is the point where the whole weight can be taken to act.',
        'For particles: <b>x̄ = ' + f('Σmx', 'Σm') + '</b> and <b>ȳ = ' + f('Σmy', 'Σm') + '</b>.',
        'Uniform rod: midpoint. Uniform rectangle or disc: centre. Any uniform shape: G lies on every <b>axis of symmetry</b>.',
        'Uniform <b>triangular lamina</b>: ⅔ of the way along each median from the vertex. Coordinates: the mean of the three vertices.',
        'Uniform <b>sector</b> of radius r and angle 2α at the centre: G is ' + f('2r sin α', '3α') + ' from the centre (α in radians). Semicircle: ' + f('4r', '3π') + '.',
        'Uniform <b>circular arc</b> of radius r and angle 2α: ' + f('r sin α', 'α') + ' from the centre. Semicircular arc: ' + f('2r', 'π') + '.'
      ],
        H('Where the formula comes from') + p('The moment of the total weight about any axis equals the sum of the moments of the separate weights. So (Σm)g × x̄ = Σ(mg × x). Dividing by g gives the formula. It is the same idea as finding a weighted average.') +
        E('Particles of mass 2 kg, 3 kg and 5 kg are at the points (1, 4), (3, 0) and (−1, 2). Find the coordinates of the centre of mass.', 'x̄ = ' + f('2(1) + 3(3) + 5(−1)', '10') + ' = ' + f('6', '10') + ' = 0.6.', 'ȳ = ' + f('2(4) + 3(0) + 5(2)', '10') + ' = ' + f('18', '10') + ' = 1.8.', 'G is at <b>(0.6, 1.8)</b>.') +
        E('Particles of mass 3 kg, 4 kg and m kg are at (2, 1), (−1, 5) and (4, −2). The centre of mass has x-coordinate 2. Find m and the y-coordinate of the centre of mass.', '2(7 + m) = 3(2) + 4(−1) + 4m = 2 + 4m, so 14 + 2m = 2 + 4m and <b>m = 6</b>.', 'ȳ = ' + f('3(1) + 4(5) + 6(−2)', '13') + ' = <b>' + f('11', '13') + '</b> ≈ 0.85.') +
        E('A uniform triangular lamina has vertices (0, 0), (9, 0) and (3, 6). Find its centre of mass.', 'G = (' + f('0 + 9 + 3', '3') + ', ' + f('0 + 0 + 6', '3') + ') = <b>(4, 2)</b>.') +
        E('Find the distance of the centre of mass of a uniform semicircular lamina of radius 6 cm from its straight edge, and of a uniform quarter-circle sector of radius 6 cm from its centre.', 'Semicircle: ' + f('4r', '3π') + ' = ' + f('24', '3π') + ' = <b>2.55 cm</b>.', 'Quarter circle: 2α = ' + f('π', '2') + ', so α = ' + f('π', '4') + '. Distance = ' + f('2 × 6 × sin(π/4)', '3 × π/4') + ' = ' + f('8.485', '2.356') + ' = <b>3.60 cm</b>, measured along the line of symmetry.') +
        TP('Set the working out in a table with columns: mass, x, y, mx, my. Add the columns. This keeps signs and totals tidy.') +
        TR('In the sector and arc formulas, α is <b>half</b> the angle at the centre and must be in radians.')),

      S('M2.2.2 Composite laminas and frameworks', [
        'Split a composite lamina into <b>standard shapes</b>. For a uniform lamina, mass is proportional to <b>area</b>.',
        'x̄ = ' + f('Σ(area × x)', 'Σ area') + ' and the same for ȳ.',
        'For a shape with a <b>hole</b>, treat the removed piece as a <b>negative</b> area.',
        'A <b>framework</b> is made of uniform rods or wire: mass is proportional to <b>length</b>, and each rod’s centre of mass is at its midpoint.',
        'Extra particles attached to a lamina are added as extra rows in the table.',
        'Use symmetry whenever possible to find one coordinate without calculation.'
      ],
        figL +
        E('A uniform L-shaped lamina is made from a 6 cm by 2 cm rectangle with a 2 cm by 4 cm rectangle on top of its left-hand end, as in the diagram. Taking O as the origin, find the centre of mass.', '<table><tr><th>Part</th><th>Area</th><th>x</th><th>y</th><th>Area × x</th><th>Area × y</th></tr><tr><td>Lower rectangle</td><td>12</td><td>3</td><td>1</td><td>36</td><td>12</td></tr><tr><td>Upper rectangle</td><td>8</td><td>1</td><td>4</td><td>8</td><td>32</td></tr><tr><td>Total</td><td>20</td><td></td><td></td><td>44</td><td>44</td></tr></table>', 'x̄ = ' + f('44', '20') + ' = 2.2 and ȳ = ' + f('44', '20') + ' = 2.2. G is at <b>(2.2, 2.2)</b>.') +
        E('A uniform square lamina of side 6 cm has a circular hole of radius 1 cm cut from it. Taking a corner as origin with the sides along the axes, the centre of the hole is at (4, 3). Find the centre of mass of the remaining lamina.', 'Square: area 36, centre (3, 3). Hole: area π, centre (4, 3), counted as negative.', 'x̄ = ' + f('36 × 3 − π × 4', '36 − π') + ' = ' + f('95.43', '32.86') + ' = <b>2.90 cm</b>.', 'By symmetry ȳ = <b>3 cm</b>. The centre of mass moves away from the hole, as expected.') +
        E('A uniform wire is bent into a right-angled triangle with sides 3 cm, 4 cm and 5 cm. The right angle is at the origin, with the 4 cm side along the x-axis and the 3 cm side along the y-axis. Find the centre of mass of the framework.', 'Rod on the x-axis: length 4, midpoint (2, 0). Rod on the y-axis: length 3, midpoint (0, 1.5). Hypotenuse: length 5, midpoint (2, 1.5).', 'x̄ = ' + f('4(2) + 3(0) + 5(2)', '12') + ' = <b>1.5</b>. ȳ = ' + f('4(0) + 3(1.5) + 5(1.5)', '12') + ' = <b>1.0</b>.', 'Note: this is not the same as the centre of mass of a triangular lamina, which would be at (' + f('4', '3') + ', 1).') +
        E('A particle of mass equal to one quarter of the mass of the L-shaped lamina above is attached at the point (6, 0). Find the new centre of mass.', 'Let the lamina have mass 4m at (2.2, 2.2) and the particle mass m at (6, 0).', 'x̄ = ' + f('4m(2.2) + m(6)', '5m') + ' = ' + f('14.8', '5') + ' = <b>2.96</b>. ȳ = ' + f('4m(2.2) + 0', '5m') + ' = <b>1.76</b>.') +
        TP('State the origin and axes you are using, and give the final answer as distances from named edges or points, as the question asks.') +
        TR('A framework and a lamina of the same outline have different centres of mass. Read the question: “wire” or “rods” means use lengths, “lamina” means use areas.')),

      S('M2.2.3 Equilibrium of a lamina: suspended or on an inclined plane', [
        'A lamina <b>suspended freely</b> from a point hangs with its centre of mass G <b>vertically below</b> the point of suspension.',
        'To find the angle an edge makes with the vertical, draw the line from the suspension point to G and use <b>tan θ</b> in a right-angled triangle.',
        'A lamina free to rotate about a fixed horizontal axis also rests with G vertically below the axis.',
        'A lamina standing on an inclined plane <b>topples</b> when the vertical line through G falls <b>outside the base</b>.',
        'It is on the point of toppling when G is vertically above the lowest corner of the base.',
        'If friction is large enough to prevent sliding, toppling is decided only by the position of G.'
      ],
        H('Method for a suspended lamina') + '<ol><li>Find G relative to convenient axes along the edges.</li><li>Mark the suspension point P and draw PG. This line is vertical.</li><li>Make a right-angled triangle with PG as hypotenuse and sides parallel to the edges.</li><li>Use tan to find the angle between PG and the required edge.</li></ol>' +
        E('The L-shaped lamina of section M2.2.2 is suspended freely from the corner A(0, 6). Find the angle that the edge OA makes with the vertical.', 'G is at (2.2, 2.2). From A, G is 2.2 across and 6 − 2.2 = 3.8 down (measured along OA).', 'tan θ = ' + f('2.2', '3.8') + ', so <b>θ = 30.1°</b>.') +
        E('The same lamina is suspended from O. Find the angle that the 6 cm edge along the x-axis makes with the vertical.', 'From O, G is 2.2 along the edge and 2.2 perpendicular to it: tan θ = ' + f('2.2', '2.2') + ' = 1, so <b>θ = 45°</b>.') +
        E('A uniform rectangular lamina 4 cm wide and 10 cm tall stands on its short edge on a rough plane. The plane is slowly tilted. Find the angle of the plane at which the lamina topples, assuming it does not slide.', 'G is 2 cm from each long side and 5 cm above the base.', 'It is about to topple when G is vertically above the lower corner: tan θ = ' + f('2', '5') + ', so <b>θ = 21.8°</b>.') +
        E('The L-shaped lamina stands on its 6 cm edge on a rough inclined plane, with O the lower end of that edge. Find the greatest angle of the plane for which it does not topple about O. What is the answer if the lamina is turned round so that O is the higher end?', 'G is 2.2 cm from O along the base and 2.2 cm above the base. About O: tan θ = ' + f('2.2', '2.2') + ', so <b>θ = 45°</b>.', 'If the other end of the base is lower, G is 6 − 2.2 = 3.8 cm from that corner: tan θ = ' + f('3.8', '2.2') + ', so <b>θ = 59.9°</b>.') +
        TP('Always draw a new diagram with the line PG (or the vertical through G) marked. Label the two distances from your centre of mass calculation on it.') +
        TR('Check which angle is asked for: the angle with the <b>vertical</b> or with the <b>horizontal</b>. They add up to 90°, and the wrong one loses the final mark.'))
    ] },

    { g: 'M2 · WME02', n: 'Work and energy', s: [
      S('M2.3.1 Work, kinetic energy and potential energy', [
        '<b>Work done</b> by a constant force = force × distance moved <b>in the direction of the force</b> = Fd cos θ. Unit: joule (J).',
        '<b>Kinetic energy</b> KE = ½mv².',
        '<b>Gravitational potential energy</b> PE = mgh, where h is the height above a chosen level.',
        '<b>Conservation of energy</b>: if only gravity does work, KE + PE is constant.',
        '<b>Work–energy principle</b>: work done by other forces = change in total mechanical energy. Work done <b>against</b> friction or resistance is the energy lost.',
        'Work done against friction = friction force × distance.'
      ],
        H('Which method?') + p('Use energy when the question involves speeds and distances but not time. It is often quicker than F = ma followed by suvat, and it works on curved paths, where suvat cannot be used. Set up an equation: energy at the start + work done by driving forces = energy at the end + work done against resistances.') +
        E('A box is pulled 12 m along a horizontal floor by a rope with tension 40 N at 25° above the horizontal. Find the work done by the tension.', 'W = 40 cos 25° × 12 = <b>435 J</b>.') +
        E('A ball of mass 0.5 kg is thrown at 12 m s<sup>−1</sup> from a point 3 m above the ground. Ignoring air resistance, find its speed when it reaches the ground.', 'Energy is conserved: ½mv² = ½m(12²) + mg(3). The mass cancels.', 'v² = 144 + 2 × 9.8 × 3 = 202.8, so <b>v = 14 m s<sup>−1</sup></b> (14.2). The direction of throw does not matter.') +
        E('A block of mass 2 kg is released from rest and slides 4 m down a rough plane inclined at 30° to the horizontal. Its speed is then 5 m s<sup>−1</sup>. Find the work done against friction and the friction force.', 'Height lost = 4 sin 30° = 2 m. PE lost = 2 × 9.8 × 2 = 39.2 J.', 'KE gained = ½ × 2 × 5² = 25 J.', 'Work done against friction = 39.2 − 25 = <b>14.2 J</b>. Friction = ' + f('14.2', '4') + ' = <b>3.55 N</b>.') +
        E('A particle of mass 2 kg is projected up a rough plane inclined at 20° with speed 8 m s<sup>−1</sup>. The coefficient of friction is 0.3. Find the distance it travels before coming to rest.', 'R = 2g cos 20° = 18.42 N, so friction = 0.3 × 18.42 = 5.525 N.', 'KE lost = PE gained + work against friction: ½(2)(8²) = 2g(d sin 20°) + 5.525d.', '64 = 6.704d + 5.525d = 12.229d, so <b>d = 5.2 m</b>.') +
        TP('Write a word equation first (“KE lost = PE gained + work against friction”). It shows the examiner your method and stops terms going on the wrong side.') +
        TR('Do not include the work done by gravity <b>and</b> the change in PE in the same equation. They are the same thing counted twice.')),

      S('M2.3.2 Power', [
        '<b>Power</b> is the rate of doing work. Unit: watt (W) = J s<sup>−1</sup>. 1 kW = 1000 W.',
        'For a vehicle: <b>P = Fv</b>, where F is the <b>driving force</b> and v is the speed.',
        'So the driving force is F = ' + f('P', 'v') + '. At constant power, the driving force falls as the speed rises.',
        'At <b>maximum speed</b> (or any constant speed) the acceleration is zero, so driving force = total resistance.',
        'On a slope, include the weight component mg sin θ.',
        'Average power = ' + f('work done', 'time') + '.'
      ],
        H('Method for vehicle questions') + '<ol><li>Find the driving force from F = P ÷ v.</li><li>Draw a force diagram: driving force, resistance, and the weight component if on a hill.</li><li>Use F = ma along the road (with a = 0 for steady speed).</li></ol>' +
        E('A car of mass 1000 kg has an engine working at 30 kW. The resistance to motion is a constant 600 N. Find the maximum speed on a level road and the acceleration when the speed is 20 m s<sup>−1</sup>.', 'At maximum speed: driving force = 600 N, so v = ' + f('30 000', '600') + ' = <b>50 m s<sup>−1</sup></b>.', 'At 20 m s<sup>−1</sup>: driving force = ' + f('30 000', '20') + ' = 1500 N. 1500 − 600 = 1000a, so <b>a = 0.9 m s<sup>−2</sup></b>.') +
        E('The same car climbs a hill inclined at α to the horizontal, where sin α = ' + f('1', '20') + ', at a constant 15 m s<sup>−1</sup>. The resistance is still 600 N. Find the power of the engine.', 'Driving force = 600 + 1000 × 9.8 × ' + f('1', '20') + ' = 600 + 490 = 1090 N.', 'P = 1090 × 15 = 16 350 W = <b>16 kW</b> (2 s.f.).') +
        E('A pump raises 300 kg of water per minute through a height of 8 m and delivers it at 6 m s<sup>−1</sup>. Find the power of the pump.', 'Each minute: PE gained = 300 × 9.8 × 8 = 23 520 J. KE gained = ½ × 300 × 6² = 5400 J.', 'Power = ' + f('23 520 + 5400', '60') + ' = <b>482 W</b> (480 W to 2 s.f.).') +
        E('A cyclist and bicycle have total mass 80 kg. The cyclist works at 240 W and the resistance is proportional to the speed, kv newtons. The maximum speed on level ground is 8 m s<sup>−1</sup>. Find k, and the acceleration when the speed is 4 m s<sup>−1</sup>.', 'At maximum speed: ' + f('240', '8') + ' = k × 8, so <b>k = 3.75</b>.', 'At 4 m s<sup>−1</sup>: driving force = 60 N, resistance = 15 N. 60 − 15 = 80a, so <b>a = 0.56 m s<sup>−2</sup></b>.') +
        TP('Convert kW to W before using P = Fv. A missing factor of 1000 is the most common slip in power questions.') +
        TR('The F in P = Fv is the driving force of the engine, not the resultant force. Find the resultant separately with a force diagram.'))
    ] },

    { g: 'M2 · WME02', n: 'Collisions', s: [
      S('M2.4.1 Direct impact and Newton’s law of restitution', [
        'In every collision, <b>momentum is conserved</b>: m<sub>1</sub>u<sub>1</sub> + m<sub>2</sub>u<sub>2</sub> = m<sub>1</sub>v<sub>1</sub> + m<sub>2</sub>v<sub>2</sub>.',
        '<b>Newton’s law of restitution</b>: ' + f('speed of separation', 'speed of approach') + ' = e, that is v<sub>2</sub> − v<sub>1</sub> = e(u<sub>1</sub> − u<sub>2</sub>).',
        'e is the <b>coefficient of restitution</b>, 0 ≤ e ≤ 1.',
        'e = 1: <b>perfectly elastic</b>, no kinetic energy lost. e = 0: <b>inelastic</b>, the particles coalesce.',
        'For 0 ≤ e &lt; 1 kinetic energy is lost: loss = total KE before − total KE after.',
        'Two equations (momentum and restitution) give the two unknown velocities.'
      ],
        figRest +
        E('A particle A of mass 2 kg moving at 6 m s<sup>−1</sup> collides directly with a particle B of mass 3 kg at rest. The coefficient of restitution is 0.5. Find the velocities after the collision and the kinetic energy lost.', 'Momentum: 2(6) = 2v<sub>1</sub> + 3v<sub>2</sub>, so 2v<sub>1</sub> + 3v<sub>2</sub> = 12.', 'Restitution: v<sub>2</sub> − v<sub>1</sub> = 0.5 × 6 = 3.', 'Substitute v<sub>2</sub> = v<sub>1</sub> + 3: 5v<sub>1</sub> + 9 = 12, so <b>v<sub>1</sub> = 0.6 m s<sup>−1</sup></b> and <b>v<sub>2</sub> = 3.6 m s<sup>−1</sup></b>.', 'KE before = ½(2)(36) = 36 J. KE after = ½(2)(0.36) + ½(3)(12.96) = 0.36 + 19.44 = 19.8 J. Loss = <b>16.2 J</b>.') +
        E('A (3 kg) moving at 4 m s<sup>−1</sup> collides head-on with B (1 kg) moving at 2 m s<sup>−1</sup> in the opposite direction. e = ' + f('2', '3') + '. Find the velocities after impact.', 'Take the direction of A as positive: u<sub>1</sub> = 4, u<sub>2</sub> = −2.', 'Momentum: 12 − 2 = 3v<sub>1</sub> + v<sub>2</sub> = 10.', 'Restitution: v<sub>2</sub> − v<sub>1</sub> = ' + f('2', '3') + '(4 − (−2)) = 4.', '3v<sub>1</sub> + v<sub>1</sub> + 4 = 10, so <b>v<sub>1</sub> = 1.5 m s<sup>−1</sup></b> and <b>v<sub>2</sub> = 5.5 m s<sup>−1</sup></b>, both in the original direction of A.') +
        E('A particle of mass m moving with speed u hits a stationary particle of mass 2m. The coefficient of restitution is e. Find the velocities after impact and the condition for the first particle to reverse direction.', 'Momentum: mu = mv<sub>1</sub> + 2mv<sub>2</sub>, so v<sub>1</sub> + 2v<sub>2</sub> = u. Restitution: v<sub>2</sub> − v<sub>1</sub> = eu.', 'Add: 3v<sub>2</sub> = u(1 + e), so <b>v<sub>2</sub> = ' + f('u(1 + e)', '3') + '</b> and <b>v<sub>1</sub> = ' + f('u(1 − 2e)', '3') + '</b>.', 'The first particle reverses if v<sub>1</sub> &lt; 0, that is if <b>e &gt; ½</b>.') +
        TP('Mark all velocities after the collision in the same (positive) direction on your diagram. Then restitution is always v<sub>2</sub> − v<sub>1</sub> = e(u<sub>1</sub> − u<sub>2</sub>), and negative answers simply mean the opposite direction.') +
        TR('The speed of approach for a head-on collision is the <b>sum</b> of the speeds (4 + 2 = 6), not the difference. Using signed velocities in u<sub>1</sub> − u<sub>2</sub> handles this automatically.')),

      S('M2.4.2 Impact with a fixed surface, successive collisions and vector impulse', [
        'A particle hitting a fixed smooth surface at right angles with speed u rebounds with speed <b>eu</b>.',
        'Impulse from the surface = m(u + eu) = mu(1 + e).',
        'A ball dropped from height h rebounds to height <b>e²h</b>.',
        '<b>Successive collisions</b>: deal with one collision at a time, using the velocities after one as the velocities before the next.',
        'A further collision happens if the particle behind is moving faster than the one in front (or if they are moving towards each other).',
        'In two dimensions: <b>I = mv − mu</b> with vectors.'
      ],
        E('A ball of mass 0.5 kg hits a smooth vertical wall at right angles with speed 10 m s<sup>−1</sup>. The coefficient of restitution is 0.6. Find the rebound speed, the impulse and the kinetic energy lost.', 'Rebound speed = 0.6 × 10 = <b>6 m s<sup>−1</sup></b>.', 'Impulse = 0.5(6 + 10) = <b>8 N s</b>.', 'KE lost = ½(0.5)(100) − ½(0.5)(36) = 25 − 9 = <b>16 J</b>.') +
        E('A ball is dropped from rest at a height of 2.5 m onto a horizontal floor. The coefficient of restitution is 0.8. Find the height to which it rises after the first bounce.', 'Speed on hitting the floor: v² = 2 × 9.8 × 2.5 = 49, so v = 7 m s<sup>−1</sup>.', 'Rebound speed = 0.8 × 7 = 5.6 m s<sup>−1</sup>.', 'Height: 0 = 5.6² − 2(9.8)h, so h = <b>1.6 m</b>. (Check: e²h = 0.64 × 2.5 = 1.6.)') +
        E('In the first example of section M2.4.1, after the collision B (moving at 3.6 m s<sup>−1</sup>) hits a wall at right angles and rebounds with e = 0.5. A continues at 0.6 m s<sup>−1</sup>. Show that there is a second collision between A and B, and find the velocities after it (e = 0.5 between the particles).', 'B rebounds at 0.5 × 3.6 = 1.8 m s<sup>−1</sup> towards A, while A moves at 0.6 m s<sup>−1</sup> towards the wall. They are moving towards each other, so <b>they collide again</b>.', 'Positive towards the wall: u<sub>A</sub> = 0.6, u<sub>B</sub> = −1.8. Momentum: 2(0.6) + 3(−1.8) = −4.2 = 2v<sub>A</sub> + 3v<sub>B</sub>.', 'Restitution: v<sub>B</sub> − v<sub>A</sub> = 0.5(0.6 + 1.8) = 1.2.', '2v<sub>A</sub> + 3(v<sub>A</sub> + 1.2) = −4.2, so <b>v<sub>A</sub> = −1.56 m s<sup>−1</sup></b> and <b>v<sub>B</sub> = −0.36 m s<sup>−1</sup></b>. Both now move away from the wall, A faster than B, so there are no more collisions.') +
        E('A ball of mass 0.2 kg has velocity (10i + 4j) m s<sup>−1</sup>. It is hit by a bat and its velocity becomes (−6i + 12j) m s<sup>−1</sup>. Find the magnitude of the impulse.', 'I = 0.2[(−6i + 12j) − (10i + 4j)] = 0.2(−16i + 8j) = −3.2i + 1.6j.', '|I| = √(3.2² + 1.6²) = <b>3.58 N s</b>.') +
        TP('For three-particle questions, write a clear heading for each collision (“A hits B”, “B hits C”) and list the velocities after each one before going on.') +
        TR('After a rebound from a wall, the velocity has changed sign. Forgetting this sign in the next collision is the most common error in successive-collision questions.'))
    ] },

    { g: 'M2 · WME02', n: 'Statics of rigid bodies', s: [
      S('M2.5.1 Equilibrium of rigid bodies: ladders and hinged rods', [
        'A rigid body is in equilibrium when: (1) the resultant force is zero in <b>two perpendicular directions</b>; (2) the <b>total moment about any point is zero</b>.',
        'Moment = force × <b>perpendicular</b> distance. For a force at an angle, either resolve the force or find the perpendicular distance.',
        'Ladder problems: normal reaction at the ground (up), normal reaction at the wall (horizontal), friction where the surface is rough, weight at the centre.',
        'A <b>smooth</b> wall gives no friction, so the force from the wall is perpendicular to the wall.',
        'In <b>limiting equilibrium</b> F = μR; otherwise F ≤ μR.',
        'A <b>hinge</b> can push in any direction: give it two unknown components X and Y.'
      ],
        figLad + H('Method') + '<ol><li>Draw a large, clear diagram with all the forces.</li><li>Take moments about the point with the most unknown forces (usually the foot of the ladder or the hinge).</li><li>Resolve vertically and horizontally.</li><li>Apply F = μR or F ≤ μR as required.</li></ol>' +
        E('A uniform ladder of length 5 m and mass 20 kg rests with its foot on rough horizontal ground and its top against a smooth vertical wall. The ladder makes an angle of 60° with the ground. Find the least possible coefficient of friction between the ladder and the ground.', 'Let N be the reaction at the wall, R the reaction at the ground and F the friction.', 'Moments about the foot: N × 5 sin 60° = 20g × 2.5 cos 60°, so N = ' + f('196 × 1.25', '4.330') + ' = 56.6 N.', 'Vertically: R = 20g = 196 N. Horizontally: F = N = 56.6 N.', 'F ≤ μR gives μ ≥ ' + f('56.6', '196') + ', so the least value is <b>μ = 0.29</b>.') +
        E('A person of mass 60 kg now stands on the ladder at a point 4 m from its foot. Find the least coefficient of friction needed.', 'Moments about the foot: N × 5 sin 60° = 196 × 2.5 cos 60° + 588 × 4 cos 60° = 245 + 1176 = 1421.', 'N = ' + f('1421', '4.330') + ' = 328 N. R = 196 + 588 = 784 N.', 'μ ≥ ' + f('328', '784') + ', so the least value is <b>μ = 0.42</b>. The ladder is more likely to slip as the person climbs higher.') + figHinge +
        E('A uniform rod AB of length 2 m and mass 6 kg is hinged to a vertical wall at A. It is held horizontal by a light string joining B to a point C on the wall vertically above A, with the string at 30° to the rod. Find the tension in the string and the magnitude and direction of the force from the hinge.', 'Moments about A: T sin 30° × 2 = 6g × 1, so <b>T = 58.8 N</b>.', 'Horizontally: X = T cos 30° = 50.9 N (the hinge pushes the rod away from the wall).', 'Vertically: Y + T sin 30° = 6g, so Y = 58.8 − 29.4 = 29.4 N upwards.', 'Hinge force = √(50.9² + 29.4²) = <b>58.8 N</b>, at tan<sup>−1</sup>(' + f('29.4', '50.9') + ') = <b>30° above the horizontal</b>.') +
        TP('Taking moments about the foot of the ladder removes both R and F from the equation, leaving one unknown. Choose the pivot to make the algebra as short as possible.') +
        TR('The perpendicular distance for the weight of a ladder at angle θ to the ground is (half length) × cos θ; for the wall reaction it is (length) × sin θ. Swapping sin and cos is the usual mistake.'))
    ] }
  ]);
})();
