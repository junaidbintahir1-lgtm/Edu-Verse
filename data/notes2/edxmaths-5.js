/* EduVerse — Edexcel IAL Mathematics detailed notes, part 5 (M1 WME01). Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var S = function (t, k, b) { return { t: t, b: '<ul><li>' + k.join('</li><li>') + '</li></ul>' + b }; };
  var E = function () { return ex('<p>' + [].slice.call(arguments).join('</p><p>') + '</p>'); };
  var TP = function (s) { return tip('<p>' + s + '</p>'); }, TR = function (s) { return trap('<p>' + s + '</p>'); };
  var H = function (s) { return '<h4>' + s + '</h4>'; }, p = function (s) { return '<p>' + s + '</p>'; };

  var figVT = fig(380, 205, AX(40, 170, 20, 365, 10, 195, 't (s)', 'v (m/s)') + P('M40 170 L127.5 50 L267.5 50 L320 170 Z', 'g fill') + L(40, 50, 127.5, 50, 'd dash') + L(127.5, 50, 127.5, 170, 'd dash') + L(267.5, 50, 267.5, 170, 'd dash') +
    T(34, 54, '20', 'end', 'sm') + T(127, 186, '25', 'middle', 'sm') + T(267, 186, '25 + T', 'middle', 'sm') + T(197, 116, 'area = distance', 'middle') + T(72, 98, 'gradient', 'end', 'sm') + T(72, 112, '= a', 'end', 'sm'),
    'Speed–time graph: the gradient is the acceleration and the area under the graph is the distance travelled.');
  var figInc = fig(360, 215, P('M40 180 L300 180 L300 70 Z', 'd') + T(92, 174, 'θ', 'middle', 'g') + P('M169.7 125.1 L210.3 107.9 L200.2 84 L159.6 101.2 Z', 'g fill') +
    A(184.9, 104.5, 184.9, 170) + T(190, 166, 'mg', 'start') + A(184.9, 104.5, 163.4, 53.8, 'b') + T(158, 48, 'R', 'end', 'b') + A(214, 106.5, 258, 87.9, 'b') + T(218, 76, 'F = μR', 'start', 'b') +
    L(184.9, 104.5, 205, 151.9, 'd dash') + T(212, 150, 'mg cos θ', 'start', 'sm') + A(150, 118, 112, 134, 'd') + T(106, 120, 'mg sin θ', 'end', 'sm'),
    'Forces on a particle sliding down a rough plane: weight mg, normal reaction R and friction F up the plane.');
  var figPul = fig(340, 215, L(170, 8, 170, 26, 'd') + L(130, 8, 210, 8, 'd') + C(170, 42, 16, 'g') + L(154, 42, 154, 120) + L(186, 42, 186, 150) + R(140, 120, 28, 24, 'b fillb') + R(170, 150, 32, 28, 'b fillb') +
    T(154, 137, 'A', 'middle') + T(186, 169, 'B', 'middle') + A(154, 110, 154, 76, 'g') + T(146, 90, 'T', 'end', 'g') + A(186, 140, 186, 106, 'g') + T(194, 120, 'T', 'start', 'g') + A(154, 144, 154, 184) + T(146, 184, '3g', 'end') + A(186, 178, 186, 210) + T(194, 208, '5g', 'start') +
    A(104, 150, 104, 112, 'd') + T(98, 104, 'a', 'end', 'sm') + A(246, 120, 246, 158, 'd') + T(252, 144, 'a', 'start', 'sm'),
    'Two particles joined by a light string over a smooth pulley. The tension T is the same on both sides and both have the same acceleration a.');
  var figTab = fig(360, 205, L(30, 100, 250, 100, 'g') + L(250, 100, 250, 195, 'g') + R(100, 72, 44, 28, 'b fillb') + T(122, 91, 'A', 'middle') + C(258, 92, 8, 'g') + L(144, 84, 258, 84) + L(266, 92, 266, 140) + R(252, 140, 28, 26, 'b fillb') + T(266, 158, 'B', 'middle') +
    A(150, 76, 190, 76, 'g') + T(170, 68, 'T', 'middle', 'g') + A(274, 132, 274, 102, 'g') + T(282, 118, 'T', 'start', 'g') + A(96, 94, 56, 94, 'b') + T(54, 86, 'μR', 'start', 'b') + A(122, 72, 122, 36, 'b') + T(128, 42, 'R', 'start', 'b') + A(122, 100, 122, 140) + T(128, 138, '4g', 'start') + A(266, 166, 266, 198) + T(274, 196, '3g', 'start'),
    'A on a rough table connected to B hanging freely. Write F = ma separately for each particle.');
  var figBeam = fig(380, 185, L(50, 100, 330, 100, 'g') + P('M50 102 L41 120 L59 120 Z', 'd') + P('M330 102 L321 120 L339 120 Z', 'd') + A(50, 96, 50, 46, 'b') + T(50, 38, 'R<tspan baseline-shift="sub" font-size="9">A</tspan>', 'middle', 'b') + A(330, 96, 330, 46, 'b') + T(330, 38, 'R<tspan baseline-shift="sub" font-size="9">B</tspan>', 'middle', 'b') +
    A(143, 102, 143, 156) + T(143, 172, '30g', 'middle') + A(190, 102, 190, 156) + T(194, 172, '20g', 'start') + T(44, 136, 'A', 'end') + T(338, 136, 'B', 'start') + T(96, 92, '2 m', 'middle', 'sm') + T(166, 92, '1 m', 'middle', 'sm') + T(260, 92, '3 m', 'middle', 'sm') + L(143, 96, 143, 100, 'd') + L(190, 96, 190, 100, 'd'),
    'A uniform beam on two supports. The weight of the beam acts at its midpoint. Take moments about a support to remove one unknown.');
  var figStr = fig(360, 195, L(60, 30, 320, 30, 'd') + L(91.4, 30, 230, 110, 'g') + L(276.2, 30, 230, 110, 'g') + D(230, 110) + A(230, 110, 230, 172) + T(238, 170, '4g', 'start') + T(150, 80, 'T<tspan baseline-shift="sub" font-size="9">1</tspan>', 'end', 'g') + T(262, 78, 'T<tspan baseline-shift="sub" font-size="9">2</tspan>', 'start', 'g') + T(128, 44, '30°', 'start', 'sm') + T(254, 44, '60°', 'end', 'sm'),
    'A particle hanging in equilibrium from two strings. Resolve horizontally and vertically; both resultants are zero.');
  var figCol = fig(360, 170, T(20, 54, 'Before', 'start', 'sm') + C(130, 50, 14, 'g') + T(130, 54, 'A', 'middle') + C(250, 50, 14, 'b') + T(250, 54, 'B', 'middle') + A(110, 24, 156, 24, 'g') + T(133, 16, '6 m/s', 'middle', 'sm') + A(272, 24, 226, 24, 'b') + T(249, 16, '2 m/s', 'middle', 'sm') +
    T(20, 134, 'After', 'start', 'sm') + C(130, 130, 14, 'g') + T(130, 134, 'A', 'middle') + C(250, 130, 14, 'b') + T(250, 134, 'B', 'middle') + A(152, 104, 108, 104, 'g') + T(130, 96, '1.5 m/s', 'middle', 'sm') + A(228, 104, 274, 104, 'b') + T(251, 96, 'v', 'middle', 'sm') + T(130, 160, '0.4 kg', 'middle', 'sm') + T(250, 160, '0.6 kg', 'middle', 'sm'),
    'Draw a “before” and an “after” diagram for every collision, with the direction of each velocity marked.');

  N.part('alevel_edx/edx_maths_yma01', 5, [
    { g: 'M1 · WME01', n: 'Mathematical models in mechanics', s: [
      S('M1.1.1 Modelling assumptions', [
        'A <b>mathematical model</b> simplifies a real situation so that it can be solved with mathematics.',
        '<b>Particle</b>: an object with mass but no size. Air resistance and rotation are ignored; all forces act at one point.',
        '<b>Light</b> string or rod: its mass is zero, so the <b>tension is the same throughout</b>.',
        '<b>Inextensible</b> string: it does not stretch, so connected particles have the <b>same acceleration</b> (and speed).',
        '<b>Smooth</b> surface or pulley: there is <b>no friction</b>. A smooth pulley means the tension is the same on both sides.',
        '<b>Rod</b>: a rigid object with length only. <b>Uniform</b>: the weight acts at the centre.'
      ],
        H('More modelling words') + '<table><tr><th>Word</th><th>Meaning</th><th>Effect on the calculation</th></tr><tr><td>Lamina</td><td>A flat object with no thickness</td><td>Mass is spread over an area</td></tr><tr><td>Rough</td><td>Friction acts</td><td>Include a friction force F ≤ μR</td></tr><tr><td>Bead</td><td>A particle with a hole, threaded on a wire</td><td>Can slide along the wire</td></tr><tr><td>Peg</td><td>A fixed support</td><td>A string can pass over it</td></tr><tr><td>Non-uniform rod</td><td>Mass not evenly spread</td><td>Weight does not act at the midpoint</td></tr><tr><td>g constant</td><td>g = 9.8 m s<sup>−2</sup> everywhere</td><td>Weight = mg, the same at all heights</td></tr></table>' +
        H('Criticising a model') + p('Exam questions often ask how an assumption was used or how the model could be improved. Typical improvements: include air resistance; treat the object as having size (so it can rotate); allow for the mass of the string; allow for friction at the pulley; use a more accurate value of g. A good answer states the assumption and what it changes in the working.') +
        H('Units and accuracy') + p('Use SI units: metres, kilograms, seconds, newtons. Change km h<sup>−1</sup> to m s<sup>−1</sup> by dividing by 3.6. When you use g = 9.8, give final answers to 2 or 3 significant figures, because g itself is only given to 2 significant figures. An answer given to more figures can lose an accuracy mark.') +
        E('A ball is thrown upwards and modelled as a particle moving freely under gravity. State two assumptions and say how each affects the answer for the maximum height.', 'Assumption 1: air resistance is ignored. In reality air resistance slows the ball, so the true maximum height is <b>less</b> than the calculated value.', 'Assumption 2: the ball is a particle, so its size and spin are ignored. Its weight acts at a single point and there are no rotational effects.') +
        E('Two particles are joined by a light inextensible string that passes over a smooth pulley. Explain how each of the words light, inextensible and smooth is used.', '<b>Light</b>: the string has no mass, so the tension is the same along each straight part.', '<b>Inextensible</b>: both particles have the same magnitude of acceleration.', '<b>Smooth</b>: no friction at the pulley, so the tension is the same on both sides of it.') +
        E('A car travels at 72 km h<sup>−1</sup>. Write this speed in m s<sup>−1</sup>.', '72 km in one hour is 72 000 m in 3600 s. 72 000 ÷ 3600 = <b>20 m s<sup>−1</sup></b>.') +
        TP('Learn the standard sentences for “light”, “inextensible”, “smooth” and “particle”. These one-mark questions appear in most papers.') +
        TR('“Inextensible” does not mean the tension is constant. It means the accelerations are equal. The equal tension comes from the string being light and the pulley being smooth.'))
    ] },

    { g: 'M1 · WME01', n: 'Vectors in mechanics', s: [
      S('M1.2.1 Vectors: magnitude, direction and resolving', [
        'A <b>vector</b> has magnitude and direction: displacement, velocity, acceleration, force, momentum. A <b>scalar</b> has magnitude only: distance, speed, time, mass.',
        'i and j are unit vectors, usually <b>east</b> and <b>north</b>.',
        'Magnitude of ai + bj is √(a² + b²). Its direction makes angle θ with i, where tan θ = ' + f('b', 'a') + '.',
        '<b>Speed</b> is the magnitude of the velocity vector.',
        'A vector of magnitude F at angle θ to the x-direction has components <b>F cos θ</b> and <b>F sin θ</b>.',
        'The <b>resultant</b> of several forces is their vector sum.'
      ],
        H('Bearings') + p('A bearing is measured clockwise from north and written with three figures. To find the bearing of a vector, sketch it, find the acute angle in the right-angled triangle and then work out the clockwise angle from north.') +
        H('Resolving') + p('Resolving means splitting a vector into two perpendicular parts. The component next to the angle uses cos; the component opposite the angle uses sin. Two vectors are parallel when one is a multiple of the other, which means the ratios of their i and j components are equal.') +
        E('Forces F<sub>1</sub> = (3i + 4j) N and F<sub>2</sub> = (5i − 10j) N act on a particle. Find the magnitude of the resultant and the angle it makes with i.', 'Resultant = 8i − 6j.', 'Magnitude = √(64 + 36) = <b>10 N</b>.', 'tan θ = ' + f('6', '8') + ', so θ = <b>36.9° below the direction of i</b>.') +
        E('A ship has velocity (8i − 6j) km h<sup>−1</sup>, where i is east and j is north. Find its speed and the bearing on which it is moving.', 'Speed = √(64 + 36) = <b>10 km h<sup>−1</sup></b>.', 'The velocity points east and south. The angle below east is 36.9°. Bearing = 90° + 36.9° = <b>127°</b> (nearest degree).') +
        E('A force of magnitude 20 N acts at 35° above the horizontal. Find its horizontal and vertical components.', 'Horizontal: 20 cos 35° = <b>16.4 N</b>. Vertical: 20 sin 35° = <b>11.5 N</b>.') +
        E('The resultant of the forces (2i + pj) N and (qi − 3j) N is parallel to the vector (i + 2j). Given that p = 9, find q.', 'Resultant = (2 + q)i + 6j.', 'Parallel to i + 2j means the j component is twice the i component: 6 = 2(2 + q), so <b>q = 1</b>.') +
        TP('Always draw a small sketch of the vector with its components. The sketch shows the quadrant, so you get the correct angle and bearing.') +
        TR('Speed is not found by adding the components. A velocity of (8i − 6j) has speed 10, not 2 or 14.')),

      S('M1.2.2 Position, velocity and acceleration vectors', [
        'With constant velocity v: <b>r = r<sub>0</sub> + vt</b>, where r<sub>0</sub> is the starting position.',
        'With constant acceleration a: <b>v = u + at</b> (vector form).',
        'Velocity = ' + f('change in position', 'time') + '; acceleration = ' + f('change in velocity', 'time') + '.',
        'Position of B <b>relative to A</b> is r<sub>B</sub> − r<sub>A</sub>. The distance between them is its magnitude.',
        'Two objects <b>collide</b> (or meet) if they have the same position vector at the same time.',
        'An object is due north of another when their i components are equal; due east when their j components are equal.'
      ],
        E('A boat starts at the point with position vector (2i + 3j) km and moves with constant velocity (4i − j) km h<sup>−1</sup>. Find its position after 3 hours and the time at which it is due east of the origin.', 'r = (2 + 4t)i + (3 − t)j. At t = 3: <b>14i + 0j</b>.', 'Due east of the origin means the j component is zero: 3 − t = 0, so <b>t = 3 hours</b>.') +
        E('Ship A starts at (2i + 3j) km with velocity (4i − j) km h<sup>−1</sup>. Ship B starts at the same time at (10i − 5j) km with velocity (2i + j) km h<sup>−1</sup>. Show that they collide, and find the distance between them after 2 hours.', 'r<sub>A</sub> = (2 + 4t)i + (3 − t)j. r<sub>B</sub> = (10 + 2t)i + (−5 + t)j.', 'i components equal: 2 + 4t = 10 + 2t gives t = 4. j components equal: 3 − t = −5 + t gives t = 4.', 'The same time works for both, so <b>they collide when t = 4</b>, at the point (18i − j) km.', 'At t = 2: r<sub>A</sub> = 10i + j, r<sub>B</sub> = 14i − 3j. r<sub>B</sub> − r<sub>A</sub> = 4i − 4j. Distance = √32 = <b>5.66 km</b>.') +
        E('A particle has velocity (2i − j) m s<sup>−1</sup> and constant acceleration (i + 3j) m s<sup>−2</sup>. Find its velocity and speed after 4 seconds, and the time when it is moving parallel to i + j.', 'v = (2 + t)i + (−1 + 3t)j. At t = 4: <b>v = 6i + 11j</b>, speed = √(36 + 121) = <b>12.5 m s<sup>−1</sup></b>.', 'Parallel to i + j when the components are equal: 2 + t = −1 + 3t, so <b>t = 1.5 s</b>.') +
        E('A particle moves from (i + 5j) m to (9i − j) m in 4 seconds at constant velocity. Find the velocity.', 'v = ' + f('(9i − j) − (i + 5j)', '4') + ' = ' + f('8i − 6j', '4') + ' = <b>(2i − 1.5j) m s<sup>−1</sup></b>.') +
        TP('Write the position vector of each object at time t, collected into i and j components. Almost every part of the question can then be answered from these two expressions.') +
        TR('If the question gives a <b>speed</b> and a direction vector, you must scale the direction vector. A speed of 10 in the direction 3i + 4j is the velocity 6i + 8j, not 30i + 40j.'))
    ] },

    { g: 'M1 · WME01', n: 'Kinematics of a particle moving in a straight line', s: [
      S('M1.3.1 Constant acceleration: the suvat equations', [
        's = displacement, u = initial velocity, v = final velocity, a = acceleration, t = time.',
        '<b>v = u + at</b>',
        '<b>s = ut + ½at²</b> and s = vt − ½at²',
        '<b>v² = u² + 2as</b>',
        '<b>s = ½(u + v)t</b>',
        'They apply only when the acceleration is <b>constant</b>. Choose a positive direction and keep to it.'
      ],
        H('Choosing the equation') + p('List the five letters. Write down the three values you know and mark the one you want. Each equation leaves out one letter, so choose the equation that does not contain the letter you neither know nor want.') +
        H('Where the equations come from') + p('Acceleration is the gradient of the velocity–time graph, so a = ' + f('v − u', 't') + ', which gives v = u + at. Displacement is the area under the graph, a trapezium: s = ½(u + v)t. Substituting v = u + at gives s = ut + ½at². Eliminating t gives v² = u² + 2as.') +
        E('A car moving at 12 m s<sup>−1</sup> accelerates at 1.5 m s<sup>−2</sup> for 8 s. Find its final speed and the distance travelled.', 'v = 12 + 1.5 × 8 = <b>24 m s<sup>−1</sup></b>.', 's = 12 × 8 + ½ × 1.5 × 8² = 96 + 48 = <b>144 m</b>.') +
        E('A train travelling at 30 m s<sup>−1</sup> brakes uniformly and stops in 75 m. Find the deceleration and the time taken.', '0² = 30² + 2a(75), so a = −6. The deceleration is <b>6 m s<sup>−2</sup></b>.', '0 = 30 − 6t, so <b>t = 5 s</b>.') +
        E('A cyclist moves with constant acceleration along a straight road and passes three posts A, B and C. AB = 40 m and BC = 51 m. She takes 4 s from A to B and 3 s from B to C. Find her acceleration and her speed at C.', 'Take A as the start, with speed u at A.', 'A to B: 40 = 4u + ½a(16) = 4u + 8a, so u = 10 − 2a.', 'A to C: 91 = 7u + ½a(49) = 7u + 24.5a.', 'Substitute: 91 = 70 − 14a + 24.5a, so 10.5a = 21 and <b>a = 2 m s<sup>−2</sup></b>, u = 6.', 'Speed at C = 6 + 2 × 7 = <b>20 m s<sup>−1</sup></b>.') +
        TP('For problems with two stages or three points, measure both stages from the same starting point. This gives two equations with the same u and a.') +
        TR('Deceleration means the acceleration is negative when the direction of motion is positive. Writing a = +6 for a braking car gives a speed that increases.')),

      S('M1.3.2 Vertical motion under gravity', [
        'A particle moving freely under gravity has constant acceleration <b>g = 9.8 m s<sup>−2</sup> downwards</b>.',
        'Take <b>upwards as positive</b>: then a = −9.8.',
        'At the <b>highest point</b> the velocity is zero.',
        'Displacement s is measured from the <b>point of projection</b>. Below the starting point s is negative.',
        'The time going up equals the time coming down to the same level, and the speeds at the same height are equal.',
        'Give answers to 2 or 3 significant figures.'
      ],
        H('One equation for the whole journey') + p('You do not need to split the motion into “up” and “down”. The suvat equations with a = −9.8 describe the complete motion, as long as you use displacement and not distance. If the ball is thrown from a cliff and lands at the bottom, s is negative.') +
        E('A stone is dropped from rest and falls 40 m to the ground. Find the time taken and the speed on hitting the ground.', 'Take down as positive: u = 0, a = 9.8, s = 40.', '40 = ½ × 9.8 × t², so t² = 8.163 and <b>t = 2.9 s</b>.', 'v² = 2 × 9.8 × 40 = 784, so <b>v = 28 m s<sup>−1</sup></b>.') +
        E('A ball is thrown vertically upwards at 14.7 m s<sup>−1</sup> from a point 19.6 m above the ground. Find the greatest height above the ground, the time taken to reach the ground and the speed with which it lands.', 'Up is positive. At the top v = 0: 0 = 14.7² − 2(9.8)s, so s = 11.025 m. Greatest height = 19.6 + 11.025 = <b>30.6 m</b>.', 'To the ground s = −19.6: −19.6 = 14.7t − 4.9t², so 4.9t² − 14.7t − 19.6 = 0, so t² − 3t − 4 = 0.', '(t − 4)(t + 1) = 0, so <b>t = 4 s</b>.', 'v = 14.7 − 9.8 × 4 = −24.5. Speed = <b>24.5 m s<sup>−1</sup></b> (downwards).') +
        E('A ball is projected vertically upwards at 21 m s<sup>−1</sup>. Find the length of time for which it is more than 10 m above the point of projection.', '10 = 21t − 4.9t², so 4.9t² − 21t + 10 = 0.', 't = ' + f('21 ± √(441 − 196)', '9.8') + ' = ' + f('21 ± 15.65', '9.8') + ' = 0.546 or 3.740.', 'Time above 10 m = 3.740 − 0.546 = <b>3.2 s</b> (2 s.f.).') +
        TP('Write your sign convention at the start (“up positive”). Then check each value: u up is positive, g is negative, a landing point below the start has negative s.') +
        TR('The acceleration at the highest point is not zero. The velocity is zero there, but the acceleration is still 9.8 m s<sup>−2</sup> downwards.')),

      S('M1.3.3 Graphs of motion', [
        '<b>Displacement–time graph</b>: gradient = velocity.',
        '<b>Velocity–time (speed–time) graph</b>: gradient = acceleration; <b>area under the graph = displacement</b> (distance).',
        '<b>Acceleration–time graph</b>: area under the graph = change in velocity.',
        'Constant acceleration gives a <b>straight line</b> on a velocity–time graph.',
        'Area of a trapezium = ½(sum of parallel sides) × distance between them.',
        'For two vehicles, they are level when the <b>areas</b> under their graphs are equal.'
      ],
        figVT + H('Sketching a speed–time graph') + p('Use straight lines for constant acceleration and horizontal lines for constant speed. Mark the known speeds on the vertical axis and the known times on the horizontal axis. Use letters such as T or V for unknowns, then form an equation from the area.') +
        E('A train starts from rest and accelerates uniformly to 20 m s<sup>−1</sup> in 25 s. It then travels at constant speed for T seconds and finally decelerates uniformly to rest in 15 s. The total distance is 1.2 km. Find T and the deceleration.', 'Area: ½ × 25 × 20 + 20T + ½ × 15 × 20 = 1200.', '250 + 20T + 150 = 1200, so <b>T = 40</b>.', 'Deceleration = ' + f('20', '15') + ' = <b>1.33 m s<sup>−2</sup></b>.', 'Check with the trapezium formula: total time 80 s, top side 40 s: ½(80 + 40) × 20 = 1200. Correct.') +
        E('A car A travels at a constant 25 m s<sup>−1</sup>. As it passes a stationary motorcycle B, the motorcycle starts to accelerate at 2.5 m s<sup>−2</sup> until it reaches 30 m s<sup>−1</sup>, and then continues at that speed. Find the time taken for B to catch A and the distance travelled.', 'B reaches 30 m s<sup>−1</sup> after 30 ÷ 2.5 = 12 s, having travelled ½ × 12 × 30 = 180 m. In that time A has travelled 300 m, so B has not yet caught A.', 'After t seconds (t &gt; 12): distance of B = 180 + 30(t − 12); distance of A = 25t.', '180 + 30t − 360 = 25t, so 5t = 180 and <b>t = 36 s</b>. Distance = 25 × 36 = <b>900 m</b>.') +
        E('A particle moves with the velocity shown: v = 6 m s<sup>−1</sup> for 4 s, then the velocity decreases uniformly, reaching −3 m s<sup>−1</sup> after a further 6 s. Find the displacement and the total distance travelled in the 10 s.', 'The line crosses v = 0 when 6 ÷ 1.5 = 4 s after the start of the decrease (gradient −1.5), so at t = 8.', 'Area above the axis: 6 × 4 + ½ × 4 × 6 = 36 m. Area below: ½ × 2 × 3 = 3 m.', 'Displacement = 36 − 3 = <b>33 m</b>. Distance = 36 + 3 = <b>39 m</b>.') +
        TP('When two objects are described, draw both on the same axes. The catching-up condition is “equal areas”, not “equal speeds”.') +
        TR('Area under the time axis is negative displacement. For total distance add the sizes of the areas; for displacement subtract.'))
    ] },

    { g: 'M1 · WME01', n: 'Dynamics of a particle moving in a straight line or plane', s: [
      S('M1.4.1 Newton’s laws of motion', [
        '<b>First law</b>: a particle stays at rest or moves with constant velocity unless a resultant force acts on it.',
        '<b>Second law</b>: resultant force = mass × acceleration, <b>F = ma</b>, in the direction of the acceleration.',
        '<b>Third law</b>: if A exerts a force on B, then B exerts an equal and opposite force on A.',
        '<b>Weight</b> = mg, acting vertically downwards. Mass is in kg; weight is in newtons.',
        'Types of force: weight, normal reaction, tension, thrust, friction, resistance, driving force.',
        'In vector form: F = ma with F and a as vectors.'
      ],
        H('Method for F = ma') + '<ol><li>Draw a clear force diagram with every force acting on the particle.</li><li>Mark the direction of the acceleration with a double arrow.</li><li>Write: (forces in the direction of a) − (forces against it) = ma.</li><li>Perpendicular to the motion the forces balance.</li></ol>' +
        E('A car of mass 800 kg has a driving force of 2000 N and a resistance of 400 N. Find its acceleration.', '2000 − 400 = 800a, so <b>a = 2 m s<sup>−2</sup></b>.') +
        E('A person of mass 70 kg stands in a lift. Find the force from the floor on the person when the lift (a) accelerates upwards at 1.5 m s<sup>−2</sup>, (b) moves upwards but slows down at 2 m s<sup>−2</sup>.', '(a) Up is positive: R − 70g = 70 × 1.5, so R = 686 + 105 = <b>791 N</b> (790 N to 2 s.f.).', '(b) The acceleration is 2 m s<sup>−2</sup> downwards: 70g − R = 70 × 2, so R = 686 − 140 = <b>546 N</b> (550 N to 2 s.f.).') +
        E('Forces (2i + 3j) N and (4i − 7j) N act on a particle of mass 0.5 kg. Find the acceleration and its magnitude.', 'Resultant = 6i − 4j. a = ' + f('6i − 4j', '0.5') + ' = <b>(12i − 8j) m s<sup>−2</sup></b>.', 'Magnitude = √(144 + 64) = <b>14.4 m s<sup>−2</sup></b>.') +
        E('A crate of mass 40 kg is lowered by a rope with a downward acceleration of 0.8 m s<sup>−2</sup>. Find the tension in the rope.', 'Down is positive: 40g − T = 40 × 0.8, so T = 392 − 32 = <b>360 N</b>.') +
        TP('Write the equation in the direction of the acceleration, so that ma is positive. This avoids sign errors.') +
        TR('The normal reaction is not always equal to mg. In an accelerating lift, on a slope, or when another force has a vertical component, R must be found by resolving.')),

      S('M1.4.2 Friction and motion on inclined planes', [
        '<b>Friction</b> acts along the surface and <b>opposes</b> motion (or the tendency to move).',
        'F ≤ μR, where μ is the <b>coefficient of friction</b> and R is the normal reaction.',
        'When the particle is <b>moving</b> or about to move (limiting equilibrium), <b>F = μR</b>.',
        'On a plane inclined at θ: the weight has components <b>mg sin θ down the plane</b> and <b>mg cos θ into the plane</b>.',
        'Resolve <b>parallel</b> and <b>perpendicular</b> to the plane, not horizontally and vertically.',
        'On a smooth plane the acceleration down the slope is g sin θ.'
      ],
        figInc + H('Method') + '<ol><li>Resolve perpendicular to the plane to find R (there is no acceleration in this direction).</li><li>Find friction: F = μR if the particle is sliding.</li><li>Apply F = ma along the plane, with friction opposing the motion.</li></ol>' +
        E('A block of mass 5 kg is pulled along a rough horizontal floor by a horizontal force of 30 N. The coefficient of friction is 0.4. Find the acceleration.', 'R = 5g = 49 N. F = 0.4 × 49 = 19.6 N.', '30 − 19.6 = 5a, so <b>a = 2.1 m s<sup>−2</sup></b> (2.08).') +
        E('The same block is now pulled by a 30 N force acting at 30° above the horizontal. Find the new acceleration.', 'Vertically: R + 30 sin 30° = 49, so R = 34 N. F = 0.4 × 34 = 13.6 N.', 'Horizontally: 30 cos 30° − 13.6 = 5a, so 25.98 − 13.6 = 5a and <b>a = 2.5 m s<sup>−2</sup></b> (2.48).', 'The acceleration is larger because the upward pull reduces R and so reduces the friction.') +
        E('A particle of mass 2 kg slides down a rough plane inclined at 30° to the horizontal. The coefficient of friction is 0.25. Find its acceleration.', 'Perpendicular: R = 2g cos 30° = 16.97 N. F = 0.25 × 16.97 = 4.24 N.', 'Down the plane: 2g sin 30° − 4.24 = 2a, so 9.8 − 4.24 = 2a and <b>a = 2.8 m s<sup>−2</sup></b> (2.78).') +
        E('The same particle is projected up the plane with speed 6 m s<sup>−1</sup>. Find how far it travels before coming to rest.', 'Going up, both friction and the weight component act down the plane.', '2g sin 30° + 4.24 = 2 × (deceleration), so deceleration = ' + f('9.8 + 4.24', '2') + ' = 7.02 m s<sup>−2</sup>.', '0 = 6² − 2(7.02)s, so <b>s = 2.6 m</b> (2.56).') +
        TP('If sin θ or tan θ is given as a fraction (for example tan θ = ¾), draw the 3-4-5 triangle and use exact values sin θ = 0.6 and cos θ = 0.8.') +
        TR('Friction changes direction when the motion changes direction. Going up the slope it acts down; coming down it acts up. The acceleration is different on each part.')),

      S('M1.4.3 Connected particles', [
        'Particles joined by a light inextensible string have the <b>same acceleration</b> and the string has the <b>same tension</b> throughout.',
        'Write <b>F = ma separately for each particle</b>, then solve the equations simultaneously (usually by adding).',
        'For a car and trailer moving in one line, you can also treat the <b>whole system</b> as one particle: the tension is internal and cancels.',
        'Force on a pulley from the string = the resultant of the two tensions. For two vertical parts it is <b>2T</b>.',
        'If the string goes slack or breaks, each particle then moves on its own (often freely under gravity).'
      ],
        figPul +
        E('Particles A (3 kg) and B (5 kg) hang at the ends of a light inextensible string over a smooth fixed pulley. The system is released from rest. Find the acceleration, the tension and the force on the pulley.', 'B (down): 5g − T = 5a. A (up): T − 3g = 3a.', 'Add: 2g = 8a, so <b>a = 2.45 m s<sup>−2</sup></b> (2.5 to 2 s.f.).', 'T = 3g + 3a = 29.4 + 7.35 = <b>36.75 N</b> (37 N).', 'Force on the pulley = 2T = <b>73.5 N</b> (74 N) downwards.') +
        E('In the system above, B hits the floor after falling 1.2 m and does not rebound. Find the further height that A rises.', 'Speed when B lands: v² = 2 × 2.45 × 1.2 = 5.88.', 'The string is now slack, so A moves under gravity alone: 0 = 5.88 − 2(9.8)h.', 'h = <b>0.30 m</b>.') + figTab +
        E('A particle A of mass 4 kg rests on a rough horizontal table (μ = 0.5). It is joined by a light inextensible string over a smooth pulley at the edge of the table to a particle B of mass 3 kg, which hangs freely. Find the acceleration and the tension.', 'For A: R = 4g, friction = 0.5 × 4g = 2g. T − 2g = 4a.', 'For B: 3g − T = 3a.', 'Add: g = 7a, so <b>a = 1.4 m s<sup>−2</sup></b>.', 'T = 3g − 3a = 29.4 − 4.2 = <b>25.2 N</b> (25 N).') +
        E('A car of mass 1200 kg tows a trailer of mass 400 kg along a level road. The driving force is 3200 N. The resistances are 600 N on the car and 200 N on the trailer. Find the acceleration and the tension in the tow-bar.', 'Whole system: 3200 − 600 − 200 = 1600a, so <b>a = 1.5 m s<sup>−2</sup></b>.', 'Trailer alone: T − 200 = 400 × 1.5, so <b>T = 800 N</b>.') +
        TP('To find the tension after finding a, use the particle with the simpler equation (fewest forces). Then check with the other particle.') +
        TR('The tension is not equal to the weight of the hanging particle. If it were, that particle would have no resultant force and would not accelerate.')),

      S('M1.4.4 Momentum and impulse', [
        '<b>Momentum</b> = mass × velocity (mv). It is a vector; unit N s or kg m s<sup>−1</sup>.',
        '<b>Impulse</b> = force × time = <b>change in momentum</b>: I = mv − mu.',
        '<b>Conservation of momentum</b>: total momentum before a collision = total momentum after, m<sub>1</sub>u<sub>1</sub> + m<sub>2</sub>u<sub>2</sub> = m<sub>1</sub>v<sub>1</sub> + m<sub>2</sub>v<sub>2</sub>.',
        'Choose a positive direction. Velocities in the opposite direction are <b>negative</b>.',
        'In a collision the impulses on the two particles are <b>equal in size and opposite in direction</b>.',
        'If particles <b>coalesce</b> (join) they move with one common velocity. The same applies when a string between two particles becomes taut.'
      ],
        figCol + H('Why momentum is conserved') + p('During a collision the force of A on B is equal and opposite to the force of B on A (Newton’s third law), and they act for the same time. So the impulses are equal and opposite, and the momentum gained by one particle equals the momentum lost by the other.') +
        E('A particle of mass 2 kg moving at 5 m s<sup>−1</sup> hits a stationary particle of mass 3 kg. They coalesce. Find their common speed.', '2 × 5 + 0 = (2 + 3)v, so <b>v = 2 m s<sup>−1</sup></b>.') +
        E('Particle A (0.4 kg) moves at 6 m s<sup>−1</sup> towards particle B (0.6 kg), which moves at 2 m s<sup>−1</sup> in the opposite direction. After the collision A moves back at 1.5 m s<sup>−1</sup>. Find the speed of B after the collision and the magnitude of the impulse on A.', 'Take the first direction of A as positive.', '0.4(6) + 0.6(−2) = 0.4(−1.5) + 0.6v, so 1.2 = −0.6 + 0.6v and <b>v = 3 m s<sup>−1</sup></b> (B has reversed direction).', 'Impulse on A = 0.4(−1.5) − 0.4(6) = −3. Magnitude <b>3 N s</b>.', 'Check with B: 0.6(3) − 0.6(−2) = +3 N s. Equal and opposite. Correct.') +
        E('A ball of mass 0.2 kg hits a wall at right angles with speed 12 m s<sup>−1</sup> and rebounds at 8 m s<sup>−1</sup>. Find the impulse from the wall. If the contact lasts 0.05 s, find the average force.', 'Take the direction away from the wall as positive: I = 0.2(8) − 0.2(−12) = <b>4 N s</b>.', 'Force = ' + f('4', '0.05') + ' = <b>80 N</b>.') +
        E('Particles P (2 kg) and Q (5 kg) are joined by a slack light inextensible string and rest on a smooth table. P is projected away from Q at 7 m s<sup>−1</sup>. Find the common speed just after the string becomes taut, and the impulse in the string.', '2 × 7 = (2 + 5)v, so <b>v = 2 m s<sup>−1</sup></b>.', 'Impulse on Q = 5 × 2 − 0 = <b>10 N s</b>.') +
        TP('Draw “before” and “after” diagrams with arrows. If you do not know the direction of a velocity after the collision, mark it in the positive direction; a negative answer means it goes the other way.') +
        TR('For a rebound, the change in velocity is the sum of the speeds, not the difference: from −12 to +8 is a change of 20 m s<sup>−1</sup>.'))
    ] },

    { g: 'M1 · WME01', n: 'Statics of a particle', s: [
      S('M1.5.1 Equilibrium of a particle', [
        'A particle is in <b>equilibrium</b> when the <b>resultant force is zero</b>: it is at rest or moving with constant velocity.',
        'Resolve in two perpendicular directions. In each direction the <b>forces balance</b>.',
        'In vector form: the sum of all the force vectors is 0i + 0j.',
        'For a particle on a slope, resolve <b>parallel and perpendicular to the slope</b>.',
        'Three forces in equilibrium can be drawn as a closed <b>triangle of forces</b>.'
      ],
        figStr +
        E('A particle of mass 4 kg hangs in equilibrium from two light strings. The strings make angles of 30° and 60° with the horizontal ceiling. Find the tension in each string.', 'Horizontally: T<sub>1</sub> cos 30° = T<sub>2</sub> cos 60°, so T<sub>2</sub> = √3 T<sub>1</sub>.', 'Vertically: T<sub>1</sub> sin 30° + T<sub>2</sub> sin 60° = 4g = 39.2.', '½T<sub>1</sub> + ' + f('√3', '2') + ' × √3 T<sub>1</sub> = 2T<sub>1</sub> = 39.2, so <b>T<sub>1</sub> = 19.6 N</b> and <b>T<sub>2</sub> = 33.9 N</b>.') +
        E('A particle of mass 2 kg is held at rest on a smooth plane inclined at 25° to the horizontal by a horizontal force P. Find P and the normal reaction.', 'Parallel to the plane: P cos 25° = 2g sin 25°, so P = 19.6 tan 25° = <b>9.1 N</b>.', 'Perpendicular to the plane: R = 2g cos 25° + P sin 25° = 17.76 + 3.86 = <b>22 N</b> (21.6).') +
        E('Forces (3i − 2j) N, (ai + 5j) N and (−7i + bj) N act on a particle in equilibrium. Find a and b.', 'i: 3 + a − 7 = 0, so <b>a = 4</b>. j: −2 + 5 + b = 0, so <b>b = −3</b>.') +
        E('A particle of weight 50 N is suspended by a string. A horizontal force of 20 N pulls it to one side. Find the tension and the angle the string makes with the vertical.', 'Vertically: T cos θ = 50. Horizontally: T sin θ = 20.', 'Divide: tan θ = 0.4, so <b>θ = 21.8°</b>. T = √(50² + 20²) = <b>53.9 N</b>.') +
        TP('Resolve in the direction that removes an unknown force. For example, resolving along the plane removes R from the equation.') +
        TR('A horizontal force on a slope has a component into the plane (P sin θ), so it increases the normal reaction. R is not simply mg cos θ in that case.')),

      S('M1.5.2 Friction and limiting equilibrium', [
        'For a particle at rest on a rough surface, friction takes whatever value is needed for equilibrium, <b>up to a maximum of μR</b>.',
        '<b>Limiting equilibrium</b>: the particle is on the point of moving, and F = μR.',
        'Friction acts in the direction <b>opposite to the way the particle would move</b>.',
        'A particle on a rough slope with no other force is about to slip when <b>tan θ = μ</b>.',
        'To test whether a particle stays at rest: find the friction needed, and compare it with μR.',
        'A force that is “just enough to stop it sliding down” has friction acting <b>up</b> the plane; one “about to move it up” has friction acting <b>down</b>.'
      ],
        H('Why tan θ = μ') + p('On a slope at angle θ with no other force: R = mg cos θ and the friction needed is F = mg sin θ. In limiting equilibrium F = μR, so mg sin θ = μmg cos θ, which gives μ = tan θ. If tan θ &gt; μ, the particle slides.') +
        E('A box of mass 6 kg rests on a rough horizontal floor. It is pulled by a string at 20° above the horizontal and is on the point of moving when μ = 0.3. Find the tension.', 'Vertically: R + T sin 20° = 6g = 58.8, so R = 58.8 − 0.342T.', 'Horizontally: T cos 20° = μR = 0.3(58.8 − 0.342T).', '0.9397T = 17.64 − 0.1026T, so 1.0423T = 17.64 and <b>T = 17 N</b> (16.9).') +
        E('A particle of mass 3 kg rests on a rough plane inclined at 35° to the horizontal, with μ = 0.4. A force P acts up the line of greatest slope. Find the range of values of P for which the particle stays at rest.', 'R = 3g cos 35° = 24.08 N, so maximum friction = 0.4 × 24.08 = 9.63 N. Weight component down the plane = 3g sin 35° = 16.86 N.', 'About to slide down (friction up): P + 9.63 = 16.86, so P = 7.23 N.', 'About to slide up (friction down): P = 16.86 + 9.63 = 26.49 N.', '<b>7.2 N ≤ P ≤ 26 N</b> (2 s.f.).') +
        E('A particle of mass 5 kg is placed on a rough plane inclined at 20°, with μ = 0.5. Determine whether it slides.', 'tan 20° = 0.364, which is less than μ = 0.5.', 'Friction needed = 5g sin 20° = 16.8 N. Maximum available = 0.5 × 5g cos 20° = 23.0 N.', 'The friction needed is less than the maximum, so <b>the particle stays at rest</b> (and the friction is 16.8 N, not 23.0 N).') +
        TP('State clearly “limiting equilibrium, so F = μR” before using it. If the particle is not about to move, you can only say F ≤ μR.') +
        TR('Friction is not always μR. When a particle is at rest and not about to move, friction equals the force needed for balance, which may be much less than μR.'))
    ] },

    { g: 'M1 · WME01', n: 'Moments', s: [
      S('M1.6.1 Moments and equilibrium of a rod', [
        '<b>Moment</b> of a force about a point = force × <b>perpendicular distance</b> from the point to the line of the force. Unit: N m.',
        'A moment has a sense: <b>clockwise</b> or <b>anticlockwise</b>.',
        'For a rod in equilibrium: (1) resultant force = 0; (2) <b>sum of clockwise moments = sum of anticlockwise moments</b> about any point.',
        'The weight of a <b>uniform</b> rod acts at its <b>midpoint</b>.',
        'Take moments about a point where an <b>unknown force</b> acts: its moment is zero, so it drops out.',
        'Supports give upward reactions; strings give upward tensions.'
      ],
        figBeam + H('Method') + '<ol><li>Draw the rod with all forces and all distances from one end.</li><li>Take moments about a support (or the end with an unknown force).</li><li>Resolve vertically to find the other unknown, or take moments about a second point.</li></ol>' +
        E('A uniform beam AB of length 6 m and mass 20 kg rests horizontally on supports at A and B. A load of mass 30 kg is placed 2 m from A. Find the reactions at A and B.', 'Moments about A: R<sub>B</sub> × 6 = 30g × 2 + 20g × 3 = 120g, so R<sub>B</sub> = 20g = <b>196 N</b>.', 'Vertically: R<sub>A</sub> + R<sub>B</sub> = 50g, so R<sub>A</sub> = 30g = <b>294 N</b>.', 'Check by moments about B: R<sub>A</sub> × 6 = 30g × 4 + 20g × 3 = 180g, so R<sub>A</sub> = 30g. Correct.') +
        E('A uniform rod AB of length 3 m and mass 8 kg is pivoted at C, where AC = 1 m. A particle of mass m kg is attached at A and the rod rests horizontally. Find m and the force on the pivot.', 'The weight of the rod acts 1.5 m from A, which is 0.5 m from C.', 'Moments about C: mg × 1 = 8g × 0.5, so <b>m = 4</b>.', 'Vertically: force at pivot = (4 + 8)g = <b>118 N</b> (117.6).') +
        E('A uniform plank AB of length 4 m and weight 200 N hangs horizontally from two vertical ropes attached at A and at C, where AC = 3 m. A painter of weight 700 N stands at a point 2.5 m from A. Find the tension in each rope.', 'Moments about A: T<sub>C</sub> × 3 = 200 × 2 + 700 × 2.5 = 2150, so T<sub>C</sub> = <b>717 N</b>.', 'Vertically: T<sub>A</sub> = 900 − 716.7 = <b>183 N</b>.') +
        TP('Mark every distance from the same end of the rod before you start. Then the distance from any pivot is a simple subtraction.') +
        TR('Do not forget the weight of the rod itself. Unless the rod is described as “light”, its weight must be included at the centre (if uniform).')),

      S('M1.6.2 Tilting and non-uniform rods', [
        'A rod on two supports is <b>on the point of tilting</b> about one support when the <b>reaction at the other support is zero</b>.',
        'The same idea applies to strings: a string is about to go slack when its tension is zero.',
        'For a <b>non-uniform</b> rod the centre of mass is at an unknown distance x from one end: find x by taking moments.',
        'A negative reaction in your working means the rod would not stay in equilibrium in that position.',
        'Modelling: a person on a plank is a particle; the plank is a rod; supports are smooth points.'
      ],
        H('Tilting') + p('As a load moves outwards beyond a support, the reaction at the far support gets smaller. When it reaches zero the rod is just about to lift off that support. Put that reaction equal to zero and take moments about the support that stays in contact.') +
        E('A uniform plank AB of length 6 m and mass 20 kg rests on supports at C and D, where AC = 1 m and AD = 4 m. A child of mass 30 kg walks from D towards B. Find how far beyond D the child can walk before the plank tilts.', 'The plank tilts about D when the reaction at C is zero.', 'The weight of the plank acts 3 m from A, which is 1 m from D on the side of C.', 'Moments about D: 20g × 1 = 30g × x, so x = ' + f('2', '3') + ' m.', 'The child can walk <b>0.67 m</b> beyond D.') +
        E('A non-uniform rod AB of length 4 m and mass 12 kg rests horizontally on supports at A and B. The reaction at A is 78.4 N. Find the distance of the centre of mass from A.', 'Total weight = 12g = 117.6 N, so R<sub>B</sub> = 117.6 − 78.4 = 39.2 N.', 'Moments about A: 117.6 × x = 39.2 × 4, so x = <b>1.33 m</b> (' + f('4', '3') + ' m).') +
        E('A non-uniform rod AB of length 5 m hangs horizontally from vertical strings at A and B. The tension at A is twice the tension at B. Find the distance of the centre of mass from A.', 'Let the tension at B be T, so the tension at A is 2T and the weight is W = 3T.', 'Moments about A: W × x = T × 5, so 3Tx = 5T and x = <b>' + f('5', '3') + ' m</b> ≈ 1.67 m.', 'The centre of mass is nearer to A, the end with the larger tension, as expected.') +
        E('A uniform beam AB of length 8 m and mass 50 kg rests on supports at C and D, where AC = 2 m and DB = 1 m. Find the largest mass that can be placed at A without the beam tilting.', 'Tilting about C: the reaction at D is zero. The centre of the beam is 4 m from A, so 2 m from C.', 'Moments about C: Mg × 2 = 50g × 2, so <b>M = 50 kg</b>.') +
        TP('State the key fact in words: “on the point of tilting about D, so the reaction at C is zero”. This sentence earns a mark and guides the rest of the working.') +
        TR('When the rod is about to tilt about D, take moments about D, not about the support that has lifted. Otherwise the unknown reaction at D stays in your equation.'))
    ] }
  ]);
})();
