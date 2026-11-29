/* EduVerse — Edexcel IAL Mathematics detailed notes, part 9 (S3 WST03 and D1 WDM11). Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var S = function (t, k, b) { return { t: t, b: '<ul><li>' + k.join('</li><li>') + '</li></ul>' + b }; };
  var E = function () { return ex('<p>' + [].slice.call(arguments).join('</p><p>') + '</p>'); };
  var TP = function (s) { return tip('<p>' + s + '</p>'); }, TR = function (s) { return trap('<p>' + s + '</p>'); };
  var H = function (s) { return '<h4>' + s + '</h4>'; }, p = function (s) { return '<p>' + s + '</p>'; };

  var figMean = fig(380, 200, L(20, 170, 360, 170, 'd') + plot(function (x) { return Math.exp(-x * x / 2); }, -3.6, 3.6, 190, 170, 45, 55, 'b', 100) + plot(function (x) { return 2.5 * Math.exp(-x * x / 0.32); }, -1.6, 1.6, 190, 170, 45, 55, 'g', 100) + L(190, 28, 190, 170, 'd dash') + T(190, 186, 'μ', 'middle', 'sm') +
    T(70, 130, 'X: variance σ²', 'middle', 'b') + T(262, 60, 'X̄: variance σ²/n', 'start', 'g'),
    'The sample mean X̄ has the same mean μ as X but a smaller variance, σ²/n, so its distribution is narrower.');
  var V = { A: [50, 110], B: [140, 40], C: [140, 180], D: [250, 40], E: [250, 180], F: [340, 110] };
  var edge = function (a, b, w, c, dx, dy) { var p1 = V[a], p2 = V[b]; return L(p1[0], p1[1], p2[0], p2[1], c) + T((p1[0] + p2[0]) / 2 + dx, (p1[1] + p2[1]) / 2 + dy, '' + w, 'middle', c === 'g' ? 'g' : 'sm'); };
  var figNet = fig(390, 220, edge('A', 'B', 6, 'g', -10, -4) + edge('A', 'C', 9, 'd', -10, 14) + edge('B', 'C', 4, 'g', -10, 4) + edge('B', 'D', 9, 'd', 0, -8) + edge('C', 'D', 7, 'g', -12, -4) + edge('C', 'E', 12, 'd', 0, 16) + edge('D', 'E', 5, 'g', 12, 4) + edge('D', 'F', 11, 'd', 12, -4) + edge('E', 'F', 8, 'g', 12, 14) +
    ['A', 'B', 'C', 'D', 'E', 'F'].map(function (k) { return D(V[k][0], V[k][1]) + T(V[k][0] + (k === 'A' ? -12 : k === 'F' ? 12 : 0), V[k][1] + (k === 'B' || k === 'D' ? -12 : k === 'C' || k === 'E' ? 22 : 4), k, 'middle'); }).join(''),
    'A network with six vertices. The gold edges form the minimum spanning tree, of total weight 30.');
  var ev = function (x, y, e, l) { return C(x, y, 16, 'g') + T(x, y + 4, e + '|' + l, 'middle', 'sm'); };
  var act = function (x1, y1, x2, y2, s, dx, dy, c) { var a = Math.atan2(y2 - y1, x2 - x1); return A(x1 + 16 * Math.cos(a), y1 + 16 * Math.sin(a), x2 - 16 * Math.cos(a), y2 - 16 * Math.sin(a), c) + T((x1 + x2) / 2 + dx, (y1 + y2) / 2 + dy, s, 'middle', c === 'g' ? 'g' : ''); };
  var figCPA = fig(420, 220, act(36, 110, 120, 50, 'A(3)', -16, -6, 'g') + act(36, 110, 180, 170, 'B(5)', -12, 18, '') + act(120, 50, 180, 170, 'C(4)', 20, 0, '') + act(120, 50, 230, 34, 'D(6)', 0, -12, 'g') + act(180, 170, 270, 170, 'E(2)', 0, -8, '') + act(230, 34, 330, 100, 'F(7)', 22, -8, 'g') + act(270, 170, 330, 100, 'G(4)', 24, 12, '') + act(330, 100, 398, 100, 'H(3)', 0, -10, 'g') +
    ev(36, 110, 0, 0) + ev(120, 50, 3, 3) + ev(180, 170, 7, 10) + ev(230, 34, 9, 9) + ev(270, 170, 9, 12) + ev(330, 100, 16, 16) + ev(398, 100, 19, 19) + T(210, 212, 'each event shows earliest | latest time', 'middle', 'sm'),
    'Activity network (activity on arc). The critical path A–D–F–H, in gold, joins events whose earliest and latest times are equal.');
  var gx = function (t) { return 46 + t * 17; };
  var bar = function (y, s, e, fl, name, c) { return R(gx(s), y, gx(e) - gx(s), 16, c) + T((gx(s) + gx(e)) / 2, y + 12, name, 'middle', 'sm') + (fl > e ? L(gx(e), y + 8, gx(fl), y + 8, 'd dash') + L(gx(fl), y + 2, gx(fl), y + 14, 'd') : ''); };
  var figGantt = fig(400, 185, L(gx(0), 150, gx(19), 150, 'd') + [0, 2, 4, 6, 8, 10, 12, 14, 16, 18].map(function (t) { return L(gx(t), 146, gx(t), 154, 'd') + T(gx(t), 168, '' + t, 'middle', 'sm'); }).join('') + bar(14, 0, 3, 0, 'A', 'g fill') + bar(14, 3, 9, 0, 'D', 'g fill') + bar(14, 9, 16, 0, 'F', 'g fill') + bar(14, 16, 19, 0, 'H', 'g fill') +
    bar(40, 0, 5, 10, 'B', 'b fillb') + bar(66, 3, 7, 10, 'C', 'b fillb') + bar(92, 7, 9, 12, 'E', 'b fillb') + bar(118, 9, 13, 16, 'G', 'b fillb') + T(gx(19) + 4, 182, 'time', 'end', 'sm'),
    'Gantt (cascade) chart. Critical activities are on the top row; the dashed lines show the total float of the other activities.');
  var lx = function (x) { return 40 + x * 16; }, ly = function (y) { return 222 - y * 16; };
  var figLP = fig(360, 245, AX(40, 222, 25, 348, 10, 236) + P('M' + lx(0) + ' ' + ly(0) + ' L' + lx(6) + ' ' + ly(0) + ' L' + lx(4) + ' ' + ly(4) + ' L' + lx(3) + ' ' + ly(5) + ' L' + lx(0) + ' ' + ly(6) + ' Z', 'g fill') + L(lx(8), ly(0), lx(0), ly(8), 'b') + L(lx(6), ly(0), lx(0), ly(12), 'b') + L(lx(18), ly(0), lx(0), ly(6), 'b') + L(lx(2), ly(0), lx(0), ly(3), 'd dash') + D(lx(4), ly(4)) +
    T(lx(5), ly(5.3), '(4, 4)', 'start') + T(lx(2.6), ly(2), 'R', 'middle') + T(lx(0) + 8, ly(12) + 4, '2x + y = 12', 'start', 'sm') + T(lx(7.4), ly(1.4), 'x + y = 8', 'start', 'sm') + T(lx(13), ly(2.4), 'x + 3y = 18', 'start', 'sm') + T(lx(6), ly(0) + 14, '6', 'middle', 'sm') + T(lx(0) - 6, ly(6) + 4, '6', 'end', 'sm') + T(lx(9.5), ly(9), 'dashed: 3x + 2y = 6', 'start', 'sm') + T(lx(9.5), ly(8), '(objective line)', 'start', 'sm'),
    'Feasible region R for three constraints. Sliding the objective line 3x + 2y = k away from the origin, the last vertex it touches is (4, 4).');

  N.part('alevel_edx/edx_maths_yma01', 9, [
    { g: 'S3 · WST03', n: 'Combinations of random variables', s: [
      S('S3.1.1 Linear combinations of independent normal variables', [
        'For any random variables: <b>E(aX ± bY) = aE(X) ± bE(Y)</b>.',
        'For <b>independent</b> X and Y: <b>Var(aX ± bY) = a²Var(X) + b²Var(Y)</b>. The variances are always <b>added</b>.',
        'A linear combination of independent <b>normal</b> variables is also <b>normal</b>.',
        'X − Y ~ N(μ<sub>X</sub> − μ<sub>Y</sub>, σ<sub>X</sub>² + σ<sub>Y</sub>²).',
        'The <b>sum of n independent observations</b> X<sub>1</sub> + … + X<sub>n</sub> ~ N(nμ, nσ²). This is different from <b>nX</b> ~ N(nμ, n²σ²).',
        'To compare variables, form a single new variable such as X − Y or X − 2Y and find the probability that it is positive.'
      ],
        H('Sum of n observations or n times one observation?') + p('“The total mass of 6 bottles” is the sum of six different, independent values: variance 6σ². “Six times the mass of one bottle” multiplies a single value by 6: variance 36σ². Read the wording carefully to decide which is meant.') +
        E('X ~ N(50, 4²) and Y ~ N(30, 3²) are independent. Find the distribution of 2X + 3Y, and find P(X − Y &gt; 25).', 'E(2X + 3Y) = 100 + 90 = 190. Var(2X + 3Y) = 4(16) + 9(9) = 145. <b>2X + 3Y ~ N(190, 145)</b>.', 'X − Y ~ N(20, 16 + 9) = N(20, 25). P(X − Y &gt; 25) = P(Z &gt; ' + f('25 − 20', '5') + ') = 1 − Φ(1) = <b>0.1587</b>.') +
        E('The volume of drink in a bottle is normally distributed with mean 500 ml and standard deviation 5 ml. Find the probability that the total volume in a pack of 6 bottles is less than 2980 ml.', 'T = X<sub>1</sub> + … + X<sub>6</sub> ~ N(3000, 6 × 25) = N(3000, 150).', 'z = ' + f('2980 − 3000', '√150') + ' = −1.63. P(T &lt; 2980) = 1 − Φ(1.63) = 1 − 0.9484 = <b>0.0516</b>.') +
        E('With X ~ N(50, 16) and Y ~ N(30, 9) independent, find the probability that X is more than twice Y.', 'Let W = X − 2Y. E(W) = 50 − 60 = −10. Var(W) = 16 + 4(9) = 52.', 'P(W &gt; 0) = P(Z &gt; ' + f('0 − (−10)', '√52') + ') = P(Z &gt; 1.39) = 1 − 0.9177 = <b>0.0823</b>.') +
        E('The masses of large eggs are N(68, 3²) g and of small eggs N(48, 2²) g. Find the probability that the total mass of 3 small eggs is greater than the total mass of 2 large eggs.', 'Let W = S<sub>1</sub> + S<sub>2</sub> + S<sub>3</sub> − L<sub>1</sub> − L<sub>2</sub>.', 'E(W) = 144 − 136 = 8. Var(W) = 3(4) + 2(9) = 30.', 'P(W &gt; 0) = P(Z &gt; ' + f('−8', '√30') + ') = P(Z &gt; −1.46) = Φ(1.46) = <b>0.9279</b>.') +
        TP('Write down the new variable, its mean and its variance on separate lines before standardising. The variance line is where most marks are lost.') +
        TR('Var(X − Y) = Var(X) + Var(Y). Never subtract variances. And the coefficients are squared: Var(2Y) = 4Var(Y).'))
    ] },

    { g: 'S3 · WST03', n: 'Sampling', s: [
      S('S3.2.1 Methods of sampling', [
        '<b>Simple random sampling</b>: every sample of size n has an equal chance of selection. Number the sampling frame and use random numbers.',
        '<b>Systematic sampling</b>: choose every kth item from an ordered list, where k = ' + f('population size', 'sample size') + ', starting at a random item among the first k.',
        '<b>Stratified sampling</b>: divide the population into groups (<b>strata</b>) and take a <b>random</b> sample from each in <b>proportion</b> to its size.',
        '<b>Quota sampling</b>: an interviewer chooses people to fill a fixed number (quota) in each group. It is <b>non-random</b>.',
        'Random, systematic and stratified sampling need a <b>sampling frame</b>; quota sampling does not.',
        'Number from each stratum = ' + f('size of stratum', 'size of population') + ' × sample size.'
      ],
        H('Advantages and disadvantages') + '<table><tr><th>Method</th><th>Advantages</th><th>Disadvantages</th></tr><tr><td>Simple random</td><td>Free of bias; each item has a known equal chance; simple for small populations</td><td>Needs a sampling frame; not suitable when the population is large; may miss some groups</td></tr><tr><td>Systematic</td><td>Simple and quick; suitable for large samples</td><td>Needs a sampling frame; can be biased if the list has a periodic pattern</td></tr><tr><td>Stratified</td><td>Reflects the structure of the population; gives estimates for each stratum</td><td>Population must be classified into clear strata; needs a sampling frame for each stratum</td></tr><tr><td>Quota</td><td>No sampling frame needed; quick and cheap; allows a small sample to represent the groups</td><td>Not random, so may be biased; non-responses are not recorded; the interviewer chooses the people</td></tr></table>' +
        E('A school has 240 students in Year 10, 210 in Year 11 and 150 in Year 12. A stratified sample of 40 students is required. Find the number to be taken from each year and describe how the sample is chosen.', 'Total = 600. Year 10: ' + f('240', '600') + ' × 40 = <b>16</b>. Year 11: ' + f('210', '600') + ' × 40 = <b>14</b>. Year 12: ' + f('150', '600') + ' × 40 = <b>10</b>.', 'Within each year, number the students and use random numbers to select the required number, ignoring repeats.') +
        E('Describe how to take a systematic sample of 50 from a list of 2000 customers.', 'k = ' + f('2000', '50') + ' = 40. Number the customers 1 to 2000.', 'Choose a random number between 1 and 40 as the starting point, then take every 40th customer after it. For example, if the start is 17, take 17, 57, 97, …') +
        E('Explain how to use the random numbers 073, 541, 916, 220, 073, 389 to select a simple random sample of 4 from a list of 600 people numbered 001 to 600.', '073 is selected. 541 is selected. 916 is larger than 600, so it is ignored. 220 is selected. 073 is a repeat, so it is ignored. 389 is selected.', 'The sample is the people numbered <b>073, 541, 220 and 389</b>.') +
        E('A researcher wants the opinions of shoppers in a town centre about parking. Explain why quota sampling is appropriate and describe how it would be done.', 'There is no list of all shoppers, so no sampling frame exists and random sampling is not possible.', 'Decide the groups (for example by age and gender) and the number wanted in each, in proportion to the population. The interviewer then asks shoppers until each quota is filled, and ignores people from a group whose quota is already full.') +
        TP('When asked to describe a method, give the practical steps: number the list, how the random start or random numbers are used, and what to do with repeats or numbers out of range.') +
        TR('Stratified sampling uses random selection inside each stratum; quota sampling does not. This is the key difference, and questions often ask for it.'))
    ] },

    { g: 'S3 · WST03', n: 'Estimation, confidence intervals and tests', s: [
      S('S3.3.1 Estimators, bias and standard error', [
        'A <b>statistic</b> used to estimate a population parameter is called an <b>estimator</b>; its value from a particular sample is an <b>estimate</b>.',
        'An estimator T is <b>unbiased</b> for a parameter θ if E(T) = θ. <b>Bias</b> = E(T) − θ.',
        'The sample mean <b>X̄</b> is an unbiased estimator of μ.',
        '<b>S² = ' + f('Σ(x − x̄)²', 'n − 1') + ' = ' + f('Σx² − n x̄²', 'n − 1') + '</b> is an unbiased estimator of σ².',
        'The <b>standard error</b> of the mean is ' + f('σ', '√n') + ' (or ' + f('s', '√n') + ' when σ is estimated).',
        'Between two unbiased estimators, the one with the <b>smaller variance</b> is better.'
      ],
        H('Why divide by n − 1?') + p('Dividing Σ(x − x̄)² by n gives a value that is, on average, slightly too small, because the sample values are closer to their own mean x̄ than to the true mean μ. Dividing by n − 1 corrects this, so that E(S²) = σ².') +
        E('A random sample gives the values 12, 15, 11, 14, 18, 14. Find unbiased estimates of the population mean and variance, and the standard error of the mean.', 'Σx = 84, so x̄ = <b>14</b>. Σx² = 144 + 225 + 121 + 196 + 324 + 196 = 1206.', 's² = ' + f('1206 − 6 × 14²', '5') + ' = ' + f('30', '5') + ' = <b>6</b>.', 'Standard error = ' + f('√6', '√6') + ' = <b>1</b>.') +
        E('A sample of 50 observations has Σx = 1240 and Σx² = 31 500. Find unbiased estimates of the mean and variance.', 'x̄ = ' + f('1240', '50') + ' = <b>24.8</b>.', 's² = ' + f('31 500 − 50 × 24.8²', '49') + ' = ' + f('31 500 − 30 752', '49') + ' = ' + f('748', '49') + ' = <b>15.3</b>.') +
        E('X<sub>1</sub> and X<sub>2</sub> are independent observations from a population with mean μ and variance σ². Show that T = ' + f('X<sub>1</sub> + 2X<sub>2</sub>', '3') + ' is an unbiased estimator of μ, and explain why the sample mean is a better estimator.', 'E(T) = ' + f('μ + 2μ', '3') + ' = μ, so <b>T is unbiased</b>.', 'Var(T) = ' + f('σ² + 4σ²', '9') + ' = ' + f('5σ²', '9') + '. Var(X̄) = ' + f('σ²', '2') + '.', 'Since ' + f('1', '2') + ' &lt; ' + f('5', '9') + ', <b>the sample mean has the smaller variance, so it is the better estimator</b>.') +
        E('A random sample of size n is taken from a population with mean μ. The statistic Y = ' + f('ΣX', 'n + 1') + ' is used to estimate μ. Find the bias.', 'E(Y) = ' + f('nμ', 'n + 1') + '. Bias = ' + f('nμ', 'n + 1') + ' − μ = <b>−' + f('μ', 'n + 1') + '</b>. The estimator is biased, but the bias tends to 0 as n increases.') +
        TP('Calculators give two standard deviations. For an unbiased estimate of the population variance use the one with divisor n − 1 (often labelled s or σ<sub>n−1</sub>) and square it.') +
        TR('In S1 the variance formula divides by n. In S3, when estimating a population variance from a sample, divide by n − 1. Using n here loses the accuracy marks.')),

      S('S3.3.2 The distribution of the sample mean and the Central Limit Theorem', [
        'If X ~ N(μ, σ²), then for a sample of any size n: <b>X̄ ~ N(μ, ' + f('σ²', 'n') + ')</b> exactly.',
        '<b>Central Limit Theorem</b>: for a random sample of <b>large</b> size n from <b>any</b> distribution with mean μ and variance σ², X̄ is <b>approximately</b> N(μ, ' + f('σ²', 'n') + ').',
        'The approximation improves as n increases; n ≥ 30 is usually taken as large.',
        'Standardise with Z = ' + f('X̄ − μ', 'σ/√n') + '.',
        'If the population is already normal, the Central Limit Theorem is <b>not needed</b>.'
      ],
        figMean +
        E('A population has mean 20 and variance 36. A random sample of 100 is taken. Find the probability that the sample mean is greater than 21.', 'By the Central Limit Theorem, X̄ ≈ N(20, ' + f('36', '100') + ') = N(20, 0.6²).', 'P(X̄ &gt; 21) = P(Z &gt; ' + f('21 − 20', '0.6') + ') = P(Z &gt; 1.67) = 1 − 0.9525 = <b>0.0475</b>.') +
        E('A fair die is thrown 60 times. Find the probability that the mean score is less than 3.2.', 'One throw has mean 3.5 and variance ' + f('35', '12') + '. X̄ ≈ N(3.5, ' + f('35', '12 × 60') + ') = N(3.5, 0.0486), standard deviation 0.2205.', 'z = ' + f('3.2 − 3.5', '0.2205') + ' = −1.36. P(X̄ &lt; 3.2) = 1 − Φ(1.36) = 1 − 0.9131 = <b>0.0869</b>.') +
        E('A variable has standard deviation 6. Find the smallest sample size needed so that the probability that the sample mean is within 1 unit of the population mean is at least 0.95.', 'Need P(|X̄ − μ| &lt; 1) ≥ 0.95, so 1.96 × ' + f('6', '√n') + ' ≤ 1.', '√n ≥ 11.76, so n ≥ 138.3. The smallest sample size is <b>139</b>.') +
        E('The mass of a tablet is normally distributed with mean 250 mg and standard deviation 4 mg. A sample of 16 tablets is taken. State the distribution of the sample mean and explain whether the Central Limit Theorem was used.', 'X̄ ~ <b>N(250, 1)</b>, since ' + f('16', '16') + ' = 1.', 'The Central Limit Theorem was <b>not</b> used, because the population itself is normal, so the sample mean is exactly normal for any sample size.') +
        TP('If a question asks where the Central Limit Theorem was used, answer: “to assume that the sample mean is normally distributed, because the sample is large and the population distribution is unknown (or not normal)”.') +
        TR('The standard deviation of X̄ is σ/√n, not σ/n. Divide the variance by n, then take the square root.')),

      S('S3.3.3 Confidence intervals for a population mean', [
        'A <b>confidence interval</b> for μ: <b>x̄ ± z × ' + f('σ', '√n') + '</b>.',
        'z = 1.6449 for 90%, <b>1.9600 for 95%</b>, 2.3263 for 98%, 2.5758 for 99%.',
        'It applies when the population is normal with known σ, or when n is large (use the Central Limit Theorem, and s in place of σ if σ is unknown).',
        '<b>Width</b> = 2z' + f('σ', '√n') + '. A larger sample gives a narrower interval; a higher confidence level gives a wider one.',
        'Meaning of 95%: if many samples were taken and an interval calculated from each, about 95% of the intervals would contain μ.',
        'If a claimed value of μ lies <b>outside</b> the interval, there is evidence against the claim.'
      ],
        E('A random sample of 40 items from a population with standard deviation 8 has mean 72.5. Find a 95% confidence interval for the population mean.', '72.5 ± 1.96 × ' + f('8', '√40') + ' = 72.5 ± 2.48.', '<b>(70.0, 75.0)</b>, more precisely (70.02, 74.98).') +
        E('For the sample of 50 in section S3.3.1 (x̄ = 24.8, s² = 15.27), find a 90% confidence interval for μ. State any assumption.', 's = 3.907. 24.8 ± 1.6449 × ' + f('3.907', '√50') + ' = 24.8 ± 0.909.', '<b>(23.9, 25.7)</b>.', 'Assumption: the sample is large, so by the Central Limit Theorem the sample mean is approximately normal, and s is a good estimate of σ.') +
        E('With σ = 8, find the smallest sample size for which the width of a 95% confidence interval is less than 2.', '2 × 1.96 × ' + f('8', '√n') + ' &lt; 2, so √n &gt; 15.68 and n &gt; 245.9.', 'The smallest sample size is <b>246</b>.') +
        E('A manufacturer claims that the mean lifetime of a battery is 76 hours. Use the interval (70.0, 75.0) from the first example to comment on this claim.', '76 is <b>outside</b> the 95% confidence interval, so <b>there is evidence that the claim is not correct</b> (the mean appears to be less than 76).') +
        E('Twenty different 95% confidence intervals are calculated from independent samples. Find the probability that all of them contain μ.', 'Each contains μ with probability 0.95. P(all 20) = 0.95<sup>20</sup> = <b>0.358</b>.') +
        TP('Use the 4-decimal-place z values from the percentage points table. Give the interval as two numbers in brackets, rounded sensibly (3 significant figures is usual).') +
        TR('A 95% confidence interval does not mean “95% of the data lie in this interval”. It is a statement about where the population mean is likely to be.')),

      S('S3.3.4 Hypothesis tests for a mean and for the difference between two means', [
        'Test statistic for one mean: <b>Z = ' + f('X̄ − μ', 'σ/√n') + '</b>, compared with N(0, 1) critical values.',
        'Critical values: one-tailed 5%: 1.6449; two-tailed 5%: ±1.9600; one-tailed 1%: 2.3263; two-tailed 1%: ±2.5758.',
        'For two independent samples: <b>Z = ' + f('(X̄<sub>1</sub> − X̄<sub>2</sub>) − (μ<sub>1</sub> − μ<sub>2</sub>)', '√(σ<sub>1</sub>²/n<sub>1</sub> + σ<sub>2</sub>²/n<sub>2</sub>)') + '</b>.',
        'Usually H<sub>0</sub>: μ<sub>1</sub> = μ<sub>2</sub>, so the term (μ<sub>1</sub> − μ<sub>2</sub>) is 0.',
        'For large samples with unknown variances, use s<sub>1</sub>² and s<sub>2</sub>² in place of σ<sub>1</sub>² and σ<sub>2</sub>² (Central Limit Theorem).',
        'Conclusion: compare z with the critical value, state whether H<sub>0</sub> is rejected, and interpret in context.'
      ],
        E('A machine is set to fill bags with a mean of 500 g. The standard deviation is known to be 5 g. A sample of 36 bags has mean 498.2 g. Test at the 5% level whether the mean is less than 500 g.', 'H<sub>0</sub>: μ = 500, H<sub>1</sub>: μ &lt; 500.', 'z = ' + f('498.2 − 500', '5/√36') + ' = ' + f('−1.8', '0.8333') + ' = −2.16.', 'Critical value −1.6449. Since −2.16 &lt; −1.6449, <b>reject H<sub>0</sub></b>. There is evidence that the mean mass is less than 500 g.') +
        E('A sample of 50 plants grown with fertiliser A has mean height 52.6 cm; the population variance is 16. A sample of 60 plants grown with fertiliser B has mean height 50.6 cm; the population variance is 25. Test at the 5% level whether there is a difference between the mean heights.', 'H<sub>0</sub>: μ<sub>A</sub> = μ<sub>B</sub>, H<sub>1</sub>: μ<sub>A</sub> ≠ μ<sub>B</sub> (two-tailed).', 'z = ' + f('52.6 − 50.6', '√(16/50 + 25/60)') + ' = ' + f('2.0', '√0.7367') + ' = ' + f('2.0', '0.8583') + ' = 2.33.', 'Critical values ±1.96. Since 2.33 &gt; 1.96, <b>reject H<sub>0</sub></b>. There is evidence of a difference between the mean heights for the two fertilisers.') +
        E('For the plants above, test at the 5% level whether the mean for A exceeds the mean for B by more than 0.5 cm.', 'H<sub>0</sub>: μ<sub>A</sub> − μ<sub>B</sub> = 0.5, H<sub>1</sub>: μ<sub>A</sub> − μ<sub>B</sub> &gt; 0.5.', 'z = ' + f('2.0 − 0.5', '0.8583') + ' = 1.75. Critical value 1.6449.', '1.75 &gt; 1.6449, so <b>reject H<sub>0</sub></b>: there is evidence that the difference is more than 0.5 cm.') +
        E('State two assumptions made in the test of the difference between two means when the variances are estimated from large samples.', '1. The two samples are random and <b>independent</b> of each other.', '2. The samples are large enough for the <b>Central Limit Theorem</b> to apply, so the sample means are approximately normal and s² ≈ σ² for each sample.') +
        TP('Write the hypotheses in terms of μ, state the test statistic formula, and show the value of the standard error. Then compare with the critical value on a sketch of N(0, 1).') +
        TR('For a two-tailed test at 5% the critical value is 1.96, not 1.6449. Decide whether the test is one- or two-tailed from the wording: “a difference” or “changed” means two-tailed.'))
    ] },

    { g: 'S3 · WST03', n: 'Goodness of fit and contingency tables', s: [
      S('S3.4.1 Goodness of fit and the χ² test', [
        'Test statistic: <b>X² = Σ' + f('(O − E)²', 'E') + '</b>, where O = observed and E = expected frequencies. It is approximately χ².',
        'H<sub>0</sub>: the given distribution is a suitable model. H<sub>1</sub>: it is not suitable.',
        'Expected frequency = total frequency × probability from the model.',
        'Every expected frequency should be <b>at least 5</b>: <b>combine</b> neighbouring classes if not.',
        '<b>Degrees of freedom ν = (number of classes after combining) − (number of constraints)</b>. One constraint is that the totals agree; each parameter <b>estimated from the data</b> adds another.',
        'Reject H<sub>0</sub> if X² is <b>greater</b> than the critical value. The test is always one-tailed (upper tail).'
      ],
        H('Degrees of freedom for common models') + '<table><tr><th>Model</th><th>Degrees of freedom (n classes after combining)</th></tr><tr><td>Discrete uniform, or given ratios</td><td>n − 1</td></tr><tr><td>Binomial, p given</td><td>n − 1</td></tr><tr><td>Binomial, p estimated</td><td>n − 2</td></tr><tr><td>Poisson, λ given</td><td>n − 1</td></tr><tr><td>Poisson, λ estimated</td><td>n − 2</td></tr><tr><td>Normal, μ and σ given</td><td>n − 1</td></tr><tr><td>Normal, μ and σ estimated</td><td>n − 3</td></tr><tr><td>Continuous uniform</td><td>n − 1</td></tr></table>' +
        E('A die is thrown 120 times. The scores 1 to 6 occur 15, 24, 18, 26, 14 and 23 times. Test at the 5% level whether the die is fair.', 'H<sub>0</sub>: a discrete uniform distribution is a suitable model (the die is fair). H<sub>1</sub>: it is not.', 'Each expected frequency is 20. X² = ' + f('25 + 16 + 4 + 36 + 36 + 9', '20') + ' = ' + f('126', '20') + ' = 6.3.', 'ν = 6 − 1 = 5. Critical value χ²<sub>5</sub>(5%) = 11.070.', '6.3 &lt; 11.070, so <b>do not reject H<sub>0</sub></b>. There is no evidence that the die is unfair.') +
        E('The number of calls per minute to an office was recorded for 100 minutes.<table><tr><th>Calls</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4 or more</td></tr><tr><th>Frequency</th><td>22</td><td>35</td><td>24</td><td>12</td><td>7</td></tr></table>Test at the 5% level whether a Po(1.5) distribution is a suitable model.', 'Probabilities from Po(1.5): 0.2231, 0.3347, 0.2510, 0.1255 and (by subtraction) 0.0656.', 'Expected frequencies: 22.31, 33.47, 25.10, 12.55, 6.56. All are at least 5.', 'X² = 0.004 + 0.070 + 0.048 + 0.024 + 0.029 = 0.176.', 'ν = 5 − 1 = 4 (λ was given, not estimated). Critical value 9.488.', '0.176 &lt; 9.488, so <b>do not reject H<sub>0</sub></b>: Po(1.5) is a suitable model.') +
        E('In the previous example, suppose λ had instead been estimated from the data. State the number of degrees of freedom and the critical value.', 'One more constraint: ν = 5 − 2 = <b>3</b>. Critical value χ²<sub>3</sub>(5%) = <b>7.815</b>.') +
        E('Heights of 200 plants are grouped into 8 classes and a normal distribution is fitted using the sample mean and variance. Two classes at one end have to be combined. State the degrees of freedom.', 'Classes after combining: 7. Constraints: total, mean and variance = 3.', 'ν = 7 − 3 = <b>4</b>.') +
        TP('For a continuous model, find the probability of each class with the normal table (using class boundaries), and make the first and last classes open-ended so the probabilities add to 1.') +
        TR('Combine classes <b>before</b> counting the degrees of freedom. Using the original number of classes gives the wrong critical value.')),

      S('S3.4.2 Contingency tables', [
        'A <b>contingency table</b> shows frequencies classified by two factors.',
        'H<sub>0</sub>: the two factors are <b>independent</b> (no association). H<sub>1</sub>: they are not independent (there is an association).',
        '<b>Expected frequency = ' + f('row total × column total', 'grand total') + '</b>.',
        'X² = Σ' + f('(O − E)²', 'E') + ' as before.',
        '<b>Degrees of freedom ν = (rows − 1)(columns − 1)</b>.',
        'If an expected frequency is below 5, combine rows or columns (in a sensible way) and recalculate ν.'
      ],
        E('140 people were asked which of three products A, B, C they preferred.<table><tr><th></th><th>A</th><th>B</th><th>C</th><th>Total</th></tr><tr><th>Male</th><td>30</td><td>20</td><td>10</td><td>60</td></tr><tr><th>Female</th><td>20</td><td>30</td><td>30</td><td>80</td></tr><tr><th>Total</th><td>50</td><td>50</td><td>40</td><td>140</td></tr></table>Test at the 5% level whether preference is independent of gender.', 'H<sub>0</sub>: preference and gender are independent. H<sub>1</sub>: they are not independent.', 'Expected, male: ' + f('60 × 50', '140') + ' = 21.43, 21.43, ' + f('60 × 40', '140') + ' = 17.14. Female: 28.57, 28.57, 22.86.', 'X² = ' + f('8.57²', '21.43') + ' + ' + f('1.43²', '21.43') + ' + ' + f('7.14²', '17.14') + ' + ' + f('8.57²', '28.57') + ' + ' + f('1.43²', '28.57') + ' + ' + f('7.14²', '22.86') + '', '= 3.429 + 0.095 + 2.976 + 2.571 + 0.071 + 2.232 = 11.37.', 'ν = (2 − 1)(3 − 1) = 2. Critical value 5.991.', '11.37 &gt; 5.991, so <b>reject H<sub>0</sub></b>. There is evidence of an association between gender and preference.') +
        E('In the table above, which cells contribute most to X², and what does this show?', 'The largest contributions are from Male–A (3.429), Male–C (2.976) and Female–A (2.571).', 'More males than expected prefer A and fewer males than expected prefer C. <b>These are the main reasons for the association.</b>') +
        E('A 3 × 4 contingency table has one column with expected frequencies below 5, which is combined with the next column. State the degrees of freedom used.', 'After combining there are 3 rows and 3 columns. ν = (3 − 1)(3 − 1) = <b>4</b>.') +
        E('Explain why the expected frequency is found from (row total × column total) ÷ grand total.', 'If the factors are independent, P(row and column) = P(row) × P(column) = ' + f('row total', 'N') + ' × ' + f('column total', 'N') + '.', 'Expected frequency = N × this probability = ' + f('row total × column total', 'N') + '.') +
        TP('Set out a table of O, E and (O − E)²/E for every cell. In each row and column, the expected frequencies must add to the same totals as the observed ones: use this as a check.') +
        TR('The hypotheses must mention both factors in context. “H<sub>0</sub>: there is no difference” is too vague; write “H<sub>0</sub>: preference is independent of gender”.'))
    ] },

    { g: 'S3 · WST03', n: 'Regression and correlation', s: [
      S('S3.5.1 Spearman’s rank correlation coefficient', [
        '<b>Spearman’s rank correlation coefficient</b> measures how well two sets of <b>ranks</b> agree.',
        '<b>r<sub>s</sub> = 1 − ' + f('6Σd²', 'n(n² − 1)') + '</b>, where d is the difference between the two ranks of each item.',
        'r<sub>s</sub> = 1: the rankings agree completely. r<sub>s</sub> = −1: they are exactly reversed. r<sub>s</sub> ≈ 0: no agreement.',
        'Use Spearman when the data are ranks or grades, when the relationship is <b>not linear</b> but always increasing or decreasing, or when the data are <b>not normally distributed</b>.',
        'For <b>tied</b> values, give each the mean of the ranks they would have occupied. With ties, use the product moment formula on the ranks.',
        'Check: Σd = 0.'
      ],
        H('Method') + '<ol><li>Rank each variable separately (1 for the largest, or 1 for the smallest; be consistent).</li><li>Find d for each pair, then d².</li><li>Add to get Σd² and substitute into the formula.</li></ol>' +
        E('Two judges rank 8 competitors. Judge A gives ranks 1, 2, 3, 4, 5, 6, 7, 8 and judge B gives the same competitors ranks 2, 1, 4, 3, 6, 8, 5, 7. Calculate Spearman’s rank correlation coefficient.', 'd: −1, 1, −1, 1, −1, −2, 2, 1. (Sum = 0. Correct.)', 'd²: 1, 1, 1, 1, 1, 4, 4, 1. Σd² = 14.', 'r<sub>s</sub> = 1 − ' + f('6 × 14', '8 × 63') + ' = 1 − ' + f('84', '504') + ' = <b>0.833</b>.', 'There is strong agreement between the two judges.') +
        E('The marks of 6 students in two tests are: Maths 72, 58, 91, 65, 80, 47; Physics 68, 60, 85, 55, 90, 50. Calculate r<sub>s</sub>.', 'Rank 1 = highest. Maths ranks: 3, 5, 1, 4, 2, 6. Physics ranks: 3, 4, 2, 5, 1, 6.', 'd: 0, 1, −1, −1, 1, 0. Σd² = 4.', 'r<sub>s</sub> = 1 − ' + f('6 × 4', '6 × 35') + ' = 1 − ' + f('24', '210') + ' = <b>0.886</b>.') +
        E('Two values share 3rd and 4th place in a ranking. What rank is given to each?', 'Each is given the mean of the ranks they share: ' + f('3 + 4', '2') + ' = <b>3.5</b>. The next value is ranked 5.') +
        E('A scatter diagram shows points lying close to a curve that rises steeply at first and then levels off. Explain which correlation coefficient is more suitable.', 'The relationship is not linear, so the product moment correlation coefficient would understate the strength of the relationship. The curve is always increasing, so the ranks agree closely. <b>Spearman’s rank correlation coefficient is more suitable.</b>') +
        TP('Show the ranks, d and d² in a table. If Σd is not zero, a rank is wrong: check before going further.') +
        TR('The formula has n(n² − 1) in the denominator, with n the number of pairs. A common slip is to forget the “1 −” at the front.')),

      S('S3.5.2 Hypothesis tests for correlation coefficients', [
        'For the <b>product moment correlation coefficient</b>: H<sub>0</sub>: ρ = 0 against H<sub>1</sub>: ρ &gt; 0, ρ &lt; 0 or ρ ≠ 0, where ρ is the population correlation coefficient.',
        'For <b>Spearman’s</b>: H<sub>0</sub>: ρ<sub>s</sub> = 0, with the same types of alternative.',
        'Compare the calculated r (or r<sub>s</sub>) with the <b>critical value from the table</b> for the sample size n and significance level.',
        'For a <b>two-tailed</b> test, use the column for <b>half</b> the significance level.',
        'Reject H<sub>0</sub> if the calculated value is <b>further from zero</b> than the critical value.',
        'The test for the product moment coefficient assumes both variables are <b>normally distributed</b>; the Spearman test does not.'
      ],
        E('For a sample of 10 pairs, the product moment correlation coefficient is r = 0.72. Test at the 1% level whether there is positive correlation.', 'H<sub>0</sub>: ρ = 0, H<sub>1</sub>: ρ &gt; 0.', 'Critical value for n = 10 at the 1% level (one tail) = 0.7155.', '0.72 &gt; 0.7155, so <b>reject H<sub>0</sub></b>. There is evidence of positive correlation.') +
        E('For the two judges in section S3.5.1 (n = 8, r<sub>s</sub> = 0.833), test at the 5% level whether the judges are in agreement.', 'H<sub>0</sub>: ρ<sub>s</sub> = 0, H<sub>1</sub>: ρ<sub>s</sub> &gt; 0.', 'Critical value for n = 8 at 5% (one tail) = 0.6429.', '0.833 &gt; 0.6429, so <b>reject H<sub>0</sub></b>. There is evidence that the judges agree.') +
        E('For a sample of 10 pairs, r = −0.60. Test at the 5% level whether there is any correlation.', 'H<sub>0</sub>: ρ = 0, H<sub>1</sub>: ρ ≠ 0 (two-tailed, 2.5% in each tail).', 'Critical values for n = 10: ±0.6319.', '−0.60 is not beyond −0.6319, so <b>do not reject H<sub>0</sub></b>. There is insufficient evidence of correlation.') +
        E('A student calculates r = 0.45 from 30 pairs of values and says “0.45 is small, so there is no correlation”. The 5% one-tailed critical value for n = 30 is 0.3061. Comment.', '0.45 &gt; 0.3061, so the result is significant: <b>there is evidence of positive correlation</b>. With a large sample even a moderate value of r is significant, because it is unlikely to arise by chance when ρ = 0.') +
        TP('State the hypotheses with ρ (not r), quote the critical value with n and the level, and finish with a conclusion in context.') +
        TR('The sample size n is the number of <b>pairs</b>. Do not use degrees of freedom or n − 2 with these tables.'))
    ] },

    { g: 'D1 · WDM11', n: 'Algorithms', s: [
      S('D1.1.1 Algorithms, flow charts and the bubble sort', [
        'An <b>algorithm</b> is a finite sequence of precise step-by-step instructions that solves a problem.',
        'Algorithms may be given in words, as numbered steps, or as a <b>flow chart</b> (oval = start/end, rectangle = instruction, diamond = decision).',
        'Work through an algorithm with a <b>trace table</b>: one column per variable, a new row each time a value changes.',
        '<b>Bubble sort</b>: compare adjacent items and <b>swap</b> them if they are in the wrong order. One run through the list is a <b>pass</b>.',
        'After the first pass the last item is in its final position, so each pass needs one fewer comparison.',
        'Stop when a pass has <b>no swaps</b>. Maximum number of comparisons for n items: ' + f('n(n − 1)', '2') + '.'
      ],
        H('Following an algorithm') + p('Do exactly what the instructions say, even if you can see a quicker way. Record every value. Questions often ask what the algorithm does (for example “finds the highest common factor”) and what the output is.') +
        E('An algorithm is: Step 1: input A and B. Step 2: if A = B go to step 5. Step 3: if A &gt; B replace A by A − B; otherwise replace B by B − A. Step 4: go to step 2. Step 5: output A. Apply it to A = 42, B = 30 and state what it does.', '<table><tr><th>A</th><th>B</th></tr><tr><td>42</td><td>30</td></tr><tr><td>12</td><td>30</td></tr><tr><td>12</td><td>18</td></tr><tr><td>12</td><td>6</td></tr><tr><td>6</td><td>6</td></tr></table>', 'Output <b>6</b>. The algorithm finds the <b>highest common factor</b> of A and B.') +
        E('Use a bubble sort to arrange 7, 3, 9, 4, 6 in ascending order. State the number of comparisons and swaps in each pass.', 'Pass 1: compare 7, 3 swap → 3 7 9 4 6; 7, 9 no swap; 9, 4 swap → 3 7 4 9 6; 9, 6 swap → <b>3 7 4 6 9</b>. (4 comparisons, 3 swaps)', 'Pass 2: 3, 7 no swap; 7, 4 swap → 3 4 7 6 9; 7, 6 swap → <b>3 4 6 7 9</b>. (3 comparisons, 2 swaps)', 'Pass 3: 3, 4 no; 4, 6 no. (2 comparisons, 0 swaps.) No swaps, so the list is in order: <b>3, 4, 6, 7, 9</b>.') +
        E('Find the maximum number of comparisons needed to sort a list of 12 items with a bubble sort. When does this happen?', f('12 × 11', '2') + ' = <b>66</b>. This happens when the list starts in reverse order (so that every pass is needed).') +
        H('Order of an algorithm') + p('The number of comparisons in a bubble sort is roughly proportional to n². We say it has quadratic order. If the size of the problem doubles, the time taken is multiplied by about 2² = 4.') +
        TP('Write out the list at the end of every pass, and say clearly why you stop: “no swaps in pass 3, so the list is sorted”.') +
        TR('Check whether the question wants ascending or descending order. Sorting the wrong way loses most of the marks.')),

      S('D1.1.2 Quick sort', [
        '<b>Quick sort</b> splits a list around a <b>pivot</b>.',
        'Choose the pivot as the <b>middle item</b>. If there are two middle items, take the one on the <b>right</b>. (For n items it is item number ' + f('n + 1', '2') + ', rounded up.)',
        'Write all items <b>less than</b> the pivot on its left and all items <b>greater</b> on its right, <b>keeping their original order</b>.',
        'The pivot is now in its final position. Repeat for each sub-list with more than one item.',
        'Sub-lists of one item are already in position.',
        'Show each pass clearly, marking the pivots chosen.'
      ],
        E('Use a quick sort to arrange 21, 8, 15, 30, 12, 25, 5, 18 in ascending order.', 'Pass 1: 8 items, pivot is the 5th item, <b>12</b>. Result: 8, 5, <b>[12]</b>, 21, 15, 30, 25, 18.', 'Pass 2: left sub-list (8, 5): pivot 5 → <b>[5]</b>, 8. Right sub-list (21, 15, 30, 25, 18): pivot 30 → 21, 15, 25, 18, <b>[30]</b>.', 'Pass 3: (8) is fixed. Sub-list (21, 15, 25, 18): pivot 25 → 21, 15, 18, <b>[25]</b>.', 'Pass 4: (21, 15, 18): pivot 15 → <b>[15]</b>, 21, 18.', 'Pass 5: (21, 18): pivot 18 → <b>[18]</b>, 21.', 'Sorted list: <b>5, 8, 12, 15, 18, 21, 25, 30</b>.') +
        E('Use a quick sort to arrange the letters M, C, T, A, R, F, K into alphabetical order.', 'Pass 1: 7 items, pivot is the 4th, <b>A</b>. Result: <b>[A]</b>, M, C, T, R, F, K.', 'Pass 2: (M, C, T, R, F, K): 6 items, pivot the 4th, <b>R</b>. Result: M, C, F, K, <b>[R]</b>, T.', 'Pass 3: (M, C, F, K): pivot the 3rd, <b>F</b>. Result: C, <b>[F]</b>, M, K. (T) is fixed.', 'Pass 4: (M, K): pivot K → <b>[K]</b>, M.', 'Sorted: <b>A, C, F, K, M, R, T</b>.') +
        E('To sort into descending order, what changes?', 'Items <b>greater</b> than the pivot are written on the left and items <b>less</b> than the pivot on the right. Everything else is the same.') +
        H('Comparing the sorting algorithms') + p('Quick sort is usually much faster than bubble sort for long lists, because each pass splits the problem into smaller parts. Bubble sort is easy to carry out but slow: it needs up to ½n(n − 1) comparisons.') +
        TP('Mark each pivot with a box or a ring as you choose it, and carry down items that are already fixed. The examiner must be able to see every pivot.') +
        TR('Do not reorder the items within the sub-lists. They must stay in the order in which they appeared in the previous line.')),

      S('D1.1.3 Bin packing', [
        'Bin packing puts items of different sizes into the <b>smallest number of bins</b> of fixed capacity.',
        '<b>Lower bound</b> = ' + f('total size of all items', 'bin capacity') + ', rounded <b>up</b>.',
        '<b>First-fit</b>: take the items in the order given; put each in the <b>first bin</b> that has room.',
        '<b>First-fit decreasing</b>: sort the items into <b>descending order</b> first, then apply first-fit.',
        '<b>Full-bin</b>: look for combinations of items that <b>fill a bin exactly</b>; pack these first, then use first-fit for the rest.',
        'These are <b>heuristic</b> algorithms: they give a good solution but not always the optimal one.'
      ],
        H('Comparison') + '<table><tr><th>Algorithm</th><th>Advantage</th><th>Disadvantage</th></tr><tr><td>First-fit</td><td>Quick to do</td><td>Unlikely to give a good solution</td></tr><tr><td>First-fit decreasing</td><td>Usually gives a fairly good solution; easy to do</td><td>May not be optimal</td></tr><tr><td>Full-bin</td><td>Usually gives a good solution</td><td>Hard to do with many or awkward numbers</td></tr></table>' +
        E('Items of size 8, 7, 14, 9, 6, 9, 5, 15, 6, 7, 8 are to be packed into bins of capacity 20. Find a lower bound for the number of bins.', 'Total = 94. ' + f('94', '20') + ' = 4.7, so at least <b>5 bins</b> are needed.') +
        E('Use the first-fit algorithm on the items in the order given.', 'Bin 1: 8, 7, then later 5 (total 20). Bin 2: 14, then 6 (total 20). Bin 3: 9, 9 (total 18).', 'Bin 4: 15. Bin 5: 6, 7 (total 13). Bin 6: 8.', 'In detail: 14 will not fit in bin 1 (15 + 14 &gt; 20); the second 6 will not fit in bins 1 to 4, so it starts bin 5; the last 8 will not fit anywhere, so it starts bin 6.', '<b>First-fit uses 6 bins.</b>') +
        E('Use the first-fit decreasing algorithm, and state whether the solution is optimal.', 'Sorted: 15, 14, 9, 9, 8, 8, 7, 7, 6, 6, 5.', 'Bin 1: 15, 5. Bin 2: 14, 6. Bin 3: 9, 9. Bin 4: 8, 8. Bin 5: 7, 7, 6.', '<b>5 bins.</b> This equals the lower bound, so <b>the solution is optimal</b>.') +
        E('Find a full-bin solution for items 11, 9, 8, 7, 6, 5, 4 with bins of capacity 25.', 'Total = 50, so the lower bound is 2.', 'Full bins: 11 + 9 + 5 = 25, and 8 + 7 + 6 + 4 = 25.', '<b>2 bins</b>, which is optimal.') +
        TP('For first-fit, always start checking from bin 1 for every item. Show the running total or the space left in each bin.') +
        TR('The lower bound is not always achievable. It only tells you that fewer bins is impossible. To prove a packing is optimal, show that the number of bins used equals the lower bound.'))
    ] },

    { g: 'D1 · WDM11', n: 'Algorithms on graphs', s: [
      S('D1.2.1 Graphs and networks: the vocabulary', [
        'A <b>graph</b> has <b>vertices</b> (nodes) joined by <b>edges</b> (arcs). A <b>network</b> (weighted graph) has a number (weight) on each edge.',
        'The <b>degree</b> (valency, order) of a vertex is the number of edges meeting it. <b>Sum of degrees = 2 × number of edges</b>, so the number of odd vertices is always <b>even</b>.',
        'A <b>path</b> is a sequence of edges in which no vertex is visited more than once. A <b>cycle</b> is a closed path.',
        'A graph is <b>connected</b> if there is a path between every pair of vertices. A <b>tree</b> is a connected graph with no cycles; a <b>spanning tree</b> includes every vertex and has n − 1 edges.',
        'A <b>simple</b> graph has no loops and no repeated edges. The <b>complete</b> graph K<sub>n</sub> has every pair of vertices joined: ½n(n − 1) edges.',
        '<b>Eulerian</b> graph: every vertex even, so it can be traversed using each edge once and returning to the start. <b>Semi-Eulerian</b>: exactly two odd vertices.'
      ],
        H('More terms') + '<table><tr><th>Term</th><th>Meaning</th></tr><tr><td>Subgraph</td><td>Part of a graph: some of its vertices and edges</td></tr><tr><td>Walk / trail</td><td>A route along edges; a trail uses no edge twice</td></tr><tr><td>Hamiltonian cycle</td><td>A cycle that visits every vertex exactly once and returns to the start</td></tr><tr><td>Digraph</td><td>A graph whose edges have directions</td></tr><tr><td>Bipartite graph</td><td>Two sets of vertices; edges only join a vertex in one set to a vertex in the other</td></tr><tr><td>Isomorphic graphs</td><td>Graphs showing the same information drawn differently</td></tr><tr><td>Planar graph</td><td>A graph that can be drawn in a plane with no edges crossing</td></tr><tr><td>Adjacency matrix</td><td>Entry = number of edges joining two vertices</td></tr><tr><td>Distance matrix</td><td>Entry = weight of the edge joining two vertices</td></tr></table>' +
        E('A graph has 6 vertices with degrees 2, 3, 4, 4, 3, 2. Find the number of edges and state whether the graph is Eulerian, semi-Eulerian or neither.', 'Sum of degrees = 18, so there are <b>9 edges</b>.', 'Exactly two vertices have odd degree, so the graph is <b>semi-Eulerian</b>: every edge can be traversed once, starting at one odd vertex and finishing at the other.') +
        E('Explain why there cannot be a graph with vertices of degree 1, 2, 2, 3, 3.', 'The sum of the degrees is 11, which is odd. But the sum must equal twice the number of edges, an even number. <b>So no such graph exists.</b> (Equivalently, there would be three odd vertices, and the number of odd vertices must be even.)') +
        E('Find the number of edges in K<sub>7</sub> and in a spanning tree of K<sub>7</sub>. How many edges of K<sub>7</sub> are in a Hamiltonian cycle?', 'K<sub>7</sub>: ½ × 7 × 6 = <b>21 edges</b>. Spanning tree: 7 − 1 = <b>6 edges</b>. Hamiltonian cycle: <b>7 edges</b> (one for each vertex visited).') +
        E('State the difference between a path and a cycle, and between a tree and a spanning tree.', 'A cycle is a path that finishes at the vertex where it started. A tree is any connected graph with no cycles; a spanning tree is a tree that contains <b>all</b> the vertices of the graph.') +
        TP('Definitions are asked for directly. Learn them word for word, especially path, cycle, tree, spanning tree and Hamiltonian cycle.') +
        TR('“Degree” counts edge ends. A loop adds 2 to the degree of its vertex.')),

      S('D1.2.2 Minimum spanning trees: Kruskal’s and Prim’s algorithms', [
        'A <b>minimum spanning tree</b> (minimum connector) joins all the vertices with the <b>least total weight</b>.',
        '<b>Kruskal</b>: sort the edges by weight. Take the smallest edge, then keep adding the next smallest edge <b>unless it makes a cycle</b>. Stop when n − 1 edges have been added.',
        '<b>Prim</b>: start at any vertex. Add the smallest edge joining a vertex <b>in the tree</b> to a vertex <b>not yet in the tree</b>. Repeat until all vertices are connected.',
        '<b>Prim on a distance matrix</b>: cross out the row of the start vertex and number its column; choose the smallest uncircled entry in the numbered columns; circle it, cross out its row and number its column; repeat.',
        'Kruskal looks at the whole network and may build separate pieces; Prim always grows one connected tree and needs no check for cycles.',
        'Both give a tree with the same minimum total weight.'
      ],
        figNet +
        E('Use Kruskal’s algorithm to find a minimum spanning tree for the network shown (AB 6, AC 9, BC 4, BD 9, CD 7, CE 12, DE 5, DF 11, EF 8). List the edges in the order considered.', 'Sorted: BC 4, DE 5, AB 6, CD 7, EF 8, AC 9, BD 9, DF 11, CE 12.', 'BC 4 add. DE 5 add. AB 6 add. CD 7 add. EF 8 add. Now 5 edges join 6 vertices, so the tree is complete.', '(AC, BD, DF and CE would each make a cycle and would be rejected.)', 'Tree: BC, DE, AB, CD, EF. Total weight = 4 + 5 + 6 + 7 + 8 = <b>30</b>.') +
        E('Use Prim’s algorithm starting at A for the same network.', 'From A: AB 6 (smaller than AC 9). Add <b>AB</b>.', 'From {A, B}: BC 4, AC 9, BD 9. Add <b>BC</b>.', 'From {A, B, C}: CD 7, BD 9, CE 12 (AC would make a cycle). Add <b>CD</b>.', 'From {A, B, C, D}: DE 5, DF 11, CE 12. Add <b>DE</b>.', 'From {A, B, C, D, E}: EF 8, DF 11. Add <b>EF</b>.', 'Order: AB, BC, CD, DE, EF. Total = <b>30</b>, as before.') +
        E('The table shows the distances between four towns. Use Prim’s algorithm on the matrix, starting at P, to find the minimum spanning tree.<table><tr><th></th><th>P</th><th>Q</th><th>R</th><th>S</th></tr><tr><th>P</th><td>–</td><td>12</td><td>9</td><td>15</td></tr><tr><th>Q</th><td>12</td><td>–</td><td>7</td><td>10</td></tr><tr><th>R</th><td>9</td><td>7</td><td>–</td><td>14</td></tr><tr><th>S</th><td>15</td><td>10</td><td>14</td><td>–</td></tr></table>', 'Cross out row P; number column P as 1. Smallest in column P: 9 (row R). Add <b>PR</b>; cross out row R; number column R as 2.', 'Smallest uncrossed entry in columns P and R: 7 (row Q, column R). Add <b>RQ</b>; cross out row Q; number column Q as 3.', 'Smallest uncrossed entry in columns P, R, Q: 10 (row S, column Q). Add <b>QS</b>.', 'Tree: PR, RQ, QS. Total = 9 + 7 + 10 = <b>26</b>.') +
        TP('For Kruskal, list every edge you consider and write “add” or “reject” beside it. For Prim, list the edges in the order they are added. The order is what the marks are for.') +
        TR('In Prim’s algorithm you must choose from edges that connect to <b>any</b> vertex already in the tree, not just the vertex added last.')),

      S('D1.2.3 Dijkstra’s algorithm for the shortest path', [
        '<b>Dijkstra’s algorithm</b> finds the shortest path from a start vertex to every other vertex in a network.',
        'Each vertex has a box with: the vertex letter, the <b>order of labelling</b>, the <b>final label</b>, and a list of <b>working values</b>.',
        'Give the start vertex final label 0 and order 1.',
        'From the vertex just given a final label, update the <b>working values</b> of all connected vertices without final labels: (final label + edge weight), written only if it is <b>smaller</b> than the current working value.',
        'Make the <b>smallest working value</b> a <b>final label</b>. Repeat until the destination has a final label.',
        'Find the route by working <b>backwards</b>: an edge is on the route if (final label of its end) − (final label of its start) = weight of the edge.'
      ],
        E('Use Dijkstra’s algorithm to find the shortest path from A to F in the network of section D1.2.2 (AB 6, AC 9, BC 4, BD 9, CD 7, CE 12, DE 5, DF 11, EF 8).', '<table><tr><th>Vertex</th><th>Order</th><th>Final label</th><th>Working values</th></tr><tr><td>A</td><td>1</td><td>0</td><td>0</td></tr><tr><td>B</td><td>2</td><td>6</td><td>6</td></tr><tr><td>C</td><td>3</td><td>9</td><td>9</td></tr><tr><td>D</td><td>4</td><td>15</td><td>15</td></tr><tr><td>E</td><td>5</td><td>20</td><td>21, 20</td></tr><tr><td>F</td><td>6</td><td>26</td><td>26</td></tr></table>', 'From A: B gets 6, C gets 9. Smallest is B (6). From B: C would be 10 (not smaller than 9, so not written); D gets 15. Smallest is C (9). From C: D would be 16 (not written); E gets 21. Smallest is D (15). From D: E gets 20; F gets 26. Smallest is E (20). From E: F would be 28 (not written). F is final at 26.', 'Shortest distance = <b>26</b>.') +
        E('Find the route for the shortest path in the previous example, showing your reasoning.', 'F: 26 − 11 = 15 = label of D, so DF is used.', 'D: 15 − 9 = 6 = label of B, so BD is used. (15 − 7 = 8 is not the label of C.)', 'B: 6 − 6 = 0 = label of A, so AB is used.', 'Route: <b>A – B – D – F</b>, length 26.') +
        E('The edge CD is closed. Use the final labels to find the new shortest distance from A to F, if possible, without repeating the whole algorithm.', 'The shortest route A–B–D–F does not use CD, so it is unchanged: <b>26</b>.') +
        E('In the same network, state the shortest distance from A to E and the route.', 'Final label of E is <b>20</b>. E: 20 − 5 = 15 = label of D. D came from B, and B from A.', 'Route: <b>A – B – D – E</b>.') +
        TP('Write working values in the order you find them and never cross them out. Replace a working value only when the new one is smaller. The examiner checks the working values and the order of labelling.') +
        TR('Do not give a vertex its final label just because it is next in the alphabet. The next final label is always the smallest working value among the vertices not yet finalised.'))
    ] },

    { g: 'D1 · WDM11', n: 'Algorithms on graphs II', s: [
      S('D1.3.1 The route inspection problem', [
        'The <b>route inspection</b> (Chinese postman) problem: find the shortest route that travels along <b>every edge at least once</b> and returns to the start.',
        'If all vertices are <b>even</b>, the graph is Eulerian and the length of the route is the <b>total weight</b> of the network.',
        'If there are odd vertices, some edges must be <b>repeated</b>. Pair the odd vertices so that the total of the shortest paths between the pairs is as small as possible.',
        'With <b>two</b> odd vertices: repeat the shortest path between them.',
        'With <b>four</b> odd vertices A, B, C, D there are <b>three pairings</b>: AB + CD, AC + BD, AD + BC. Choose the smallest total.',
        'Length of the route = total weight + weight of the repeated edges.'
      ],
        H('Method') + '<ol><li>Find the degree of every vertex and list the odd vertices.</li><li>Find the shortest path between each pair of odd vertices (by inspection).</li><li>List all the possible pairings and their totals.</li><li>Choose the pairing with the smallest total and repeat those edges.</li><li>Add this total to the weight of the network.</li></ol>' +
        E('Solve the route inspection problem for the network of section D1.2.2 (AB 6, AC 9, BC 4, BD 9, CD 7, CE 12, DE 5, DF 11, EF 8), starting and finishing at A.', 'Degrees: A 2, B 3, C 4, D 4, E 3, F 2. The odd vertices are <b>B and E</b>.', 'Shortest path from B to E: B–D–E = 9 + 5 = 14 (B–C–E is 16).', 'Repeat BD and DE. Total weight of network = 6 + 9 + 4 + 9 + 7 + 12 + 5 + 11 + 8 = 71.', 'Length of route = 71 + 14 = <b>85</b>. One possible route is A–B–D–E–D–B–C–D–F–E–C–A.') +
        E('A network has total weight 120 and four odd vertices P, Q, R and S. The shortest distances are PQ 7, PR 5, PS 8, QR 6, QS 12, RS 9. Find the length of the shortest inspection route and state which paths are repeated.', 'PQ + RS = 7 + 9 = 16. PR + QS = 5 + 12 = 17. PS + QR = 8 + 6 = 14.', 'The least is 14: repeat the shortest paths <b>PS and QR</b>.', 'Length = 120 + 14 = <b>134</b>.') +
        E('In the previous example, the inspector may now start at one vertex and finish at a different vertex. Find the shortest possible route and where it should start and finish.', 'If the route starts and finishes at two of the odd vertices, only the path between the <b>other two</b> must be repeated.', 'The shortest of the six distances is PR = 5. So repeat PR, and start and finish at <b>Q and S</b> (in either order).', 'Length = 120 + 5 = <b>125</b>.') +
        E('How many times does the route in the first example pass through vertex D?', 'With BD and DE repeated, D has degree 4 + 2 = 6. Each visit uses two edge ends, so the route passes through D <b>3 times</b>.') +
        TP('Write out all three pairings with their totals, even if one is obviously the smallest. The marks are given for the three totals.') +
        TR('The paths to compare are the <b>shortest paths</b> between the odd vertices, which may go through other vertices. They are not always single edges.')),

      S('D1.3.2 The travelling salesman problem', [
        'The <b>travelling salesman problem</b>: find a route of minimum length that visits <b>every vertex</b> and returns to the start.',
        '<b>Classical</b> problem: each vertex is visited <b>exactly once</b>. <b>Practical</b> problem: each vertex at least once. Convert practical to classical with a table of <b>least distances</b>.',
        'There is no efficient exact algorithm, so we find <b>upper and lower bounds</b> for the optimal length.',
        '<b>Initial upper bound</b> = 2 × (weight of the minimum spanning tree); improve it with <b>shortcuts</b>.',
        '<b>Nearest neighbour algorithm</b> (upper bound): from the start, go to the nearest unvisited vertex; repeat; return directly to the start.',
        '<b>Lower bound</b>: delete a vertex and its edges; find the minimum spanning tree of what remains; add the <b>two shortest</b> edges from the deleted vertex.',
        'The <b>best upper bound is the smallest</b>; the <b>best lower bound is the largest</b>. If they are equal, the tour is optimal.'
      ],
        H('The triangle inequality') + p('In a table of least distances, the direct distance between two vertices is never more than a route through a third vertex: AB ≤ AC + CB. This is why shortcuts can only reduce the length of a tour.') +
        E('The table shows the distances between five towns. Use the nearest neighbour algorithm starting at A to find an upper bound for the length of the salesman’s tour.<table><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr><tr><th>A</th><td>–</td><td>8</td><td>12</td><td>15</td><td>10</td></tr><tr><th>B</th><td>8</td><td>–</td><td>9</td><td>11</td><td>14</td></tr><tr><th>C</th><td>12</td><td>9</td><td>–</td><td>7</td><td>13</td></tr><tr><th>D</th><td>15</td><td>11</td><td>7</td><td>–</td><td>6</td></tr><tr><th>E</th><td>10</td><td>14</td><td>13</td><td>6</td><td>–</td></tr></table>', 'A → B (8), B → C (9), C → D (7), D → E (6), then E → A (10).', 'Tour A–B–C–D–E–A. Upper bound = 8 + 9 + 7 + 6 + 10 = <b>40</b>.') +
        E('Find the minimum spanning tree for the five towns and use it to give an initial upper bound.', 'Edges in order: DE 6, CD 7, AB 8, BC 9. Weight = 30.', 'Initial upper bound = 2 × 30 = <b>60</b>. The nearest neighbour tour (40) is a better upper bound because it is smaller.') +
        E('By deleting A, find a lower bound for the length of the tour. What can you conclude?', 'Remove A. Minimum spanning tree for B, C, D, E: DE 6, CD 7, BC 9, weight 22.', 'The two shortest edges from A are AB 8 and AE 10.', 'Lower bound = 22 + 8 + 10 = <b>40</b>.', 'So 40 ≤ optimal ≤ 40. <b>The tour A–B–C–D–E–A of length 40 is optimal.</b>') +
        E('In another problem the upper bounds found are 152, 147 and 160, and the lower bounds are 131, 138 and 126. Write down the smallest interval that must contain the optimal length.', 'Best upper bound = 147 (smallest). Best lower bound = 138 (largest).', '<b>138 ≤ optimal length ≤ 147</b>.') +
        TP('When using the nearest neighbour algorithm on a table, cross out the column of each vertex once you have visited it, so that you cannot return to it. Remember to add the final edge back to the start.') +
        TR('The lower bound found by deleting a vertex is usually not a tour, so it cannot be used as a route. A tour is only produced when the lower bound happens to form a cycle through every vertex.'))
    ] },

    { g: 'D1 · WDM11', n: 'Critical path analysis', s: [
      S('D1.4.1 Activity networks, event times and critical paths', [
        'A project is modelled by an <b>activity network</b> with <b>activities on the arcs</b> and <b>events</b> (nodes) at their ends. A <b>precedence table</b> lists what each activity depends on.',
        'A <b>dummy</b> (dotted arc, duration 0) is used (1) to show dependence when two activities share some but not all of their preceding activities, and (2) so that every activity is uniquely defined by its two events.',
        '<b>Early event time</b>: forward pass, taking the <b>largest</b> value where arcs meet.',
        '<b>Late event time</b>: backward pass from the end, taking the <b>smallest</b> value where arcs leave.',
        'A <b>critical activity</b> cannot be delayed without delaying the project. The <b>critical path</b> is the longest path from start to finish.',
        '<b>Total float</b> = latest finish time − earliest start time − duration. Critical activities have float 0.'
      ],
        figCPA +
        E('A project has the precedence table below. Draw the activity network (shown above) and find the early and late event times, the critical path and the minimum completion time.<table><tr><th>Activity</th><td>A</td><td>B</td><td>C</td><td>D</td><td>E</td><td>F</td><td>G</td><td>H</td></tr><tr><th>Duration (days)</th><td>3</td><td>5</td><td>4</td><td>6</td><td>2</td><td>7</td><td>4</td><td>3</td></tr><tr><th>Depends on</th><td>–</td><td>–</td><td>A</td><td>A</td><td>B, C</td><td>D</td><td>E</td><td>F, G</td></tr></table>', 'Forward pass: after A: 3. After B and C: max(5, 3 + 4) = 7. After D: 3 + 6 = 9. After E: 7 + 2 = 9. After F and G: max(9 + 7, 9 + 4) = 16. End: 16 + 3 = 19.', 'Backward pass: end 19. Before H: 16. Before G: 16 − 4 = 12. Before E: 12 − 2 = 10. Before F: 16 − 7 = 9. After A: min(9 − 6, 10 − 4) = 3. Start: min(3 − 3, 10 − 5) = 0.', 'Critical activities: <b>A, D, F, H</b>. Minimum completion time: <b>19 days</b>.') +
        E('Calculate the total float of each non-critical activity.', 'B: 10 − 0 − 5 = <b>5</b>. C: 10 − 3 − 4 = <b>3</b>. E: 12 − 7 − 2 = <b>3</b>. G: 16 − 9 − 4 = <b>3</b>.') +
        E('Activity C is delayed by 4 days. What is the effect on the project?', 'C has a total float of 3 days. A delay of 4 days is 1 more than the float, so <b>the project finishes 1 day late</b>, after 20 days.') +
        E('Activities P and Q have no predecessors. Activity R depends on P only. Activity S depends on P and Q. Explain why a dummy is needed.', 'R and S both depend on P, but only S also depends on Q. If P and Q ended at the same event, R would wrongly depend on Q as well.', 'So P and Q end at different events, R starts from the end of P, and <b>a dummy runs from the end of P to the end of Q</b> (where S starts) to show that S also depends on P.') +
        TP('On the diagram write the early time in the top box and the late time in the bottom box of every event. An activity is critical only if its float is zero: check the calculation, not just that it joins two critical events.') +
        TR('Total float uses the late time at the <b>end</b> event and the early time at the <b>start</b> event. Using the two times at the same event gives the event’s slack, not the activity’s float.')),

      S('D1.4.2 Gantt charts and scheduling', [
        'A <b>Gantt (cascade) chart</b> shows each activity as a bar on a time axis, starting at its earliest start time, with its <b>total float</b> shown as a dashed extension.',
        'Critical activities are drawn end to end on the top line: they have no float.',
        'To find which activities <b>must</b> be happening at a given time, draw a vertical line on the chart: an activity must be happening if the line passes through its bar wherever the bar is slid within its float.',
        '<b>Lower bound for the number of workers</b> = ' + f('sum of all activity durations', 'critical time') + ', rounded <b>up</b>.',
        '<b>Scheduling</b>: assign activities to workers so that every activity is done by one worker without a break, precedence is respected, and the project finishes on time with as few workers as possible.',
        'A <b>resource histogram</b> shows the number of workers needed at each time; <b>resource levelling</b> moves activities within their floats to reduce the peaks.'
      ],
        figGantt +
        E('For the project of section D1.4.1, find a lower bound for the number of workers needed to finish in 19 days, if each activity needs one worker.', 'Sum of durations = 3 + 5 + 4 + 6 + 2 + 7 + 4 + 3 = 34.', f('34', '19') + ' = 1.79, so at least <b>2 workers</b> are needed.') +
        E('Use the Gantt chart to state which activities must be happening at time 8.5 days.', 'D (critical, 3 to 9) must be happening.', 'E can run from 7 to 9 at the earliest, or as late as 10 to 12, so it need not be happening at 8.5. B and C can both be finished before 8.5 if they start at their earliest times, so they need not be happening either. G cannot start before 9.', 'Only <b>D</b> must be happening at time 8.5.') +
        E('Schedule the project for the minimum number of workers so that it finishes in 19 days.', 'Worker 1 does the critical activities: A (0–3), D (3–9), F (9–16), H (16–19).', 'Worker 2: B (0–5), then C (5–9: C needs A, finished at 3, and must end by 10), then E (9–11: needs B and C, must end by 12), then G (11–15: must end by 16).', 'All precedences and latest finish times are satisfied, so <b>2 workers</b> are enough. This equals the lower bound, so it is the minimum.') +
        E('In the schedule above, activity B is found to need 7 days instead of 5. Can the project still be completed in 19 days with 2 workers?', 'Worker 2 would do B (0–7), C (7–11). But C must finish by day 10 for the project to end on time.', 'Changing the order (C then B) gives C (3–7), B (7–14), which is far too late for E. So with 2 workers the project cannot finish in 19 days: <b>either a third worker is needed or the project is delayed</b>.') +
        TP('When scheduling, give the critical activities to the first worker. Then fit the other activities, in order of their latest finish times, onto as few extra workers as possible.') +
        TR('The lower bound for workers is only a lower bound. Precedence rules may force you to use more workers than this number.'))
    ] },

    { g: 'D1 · WDM11', n: 'Linear programming', s: [
      S('D1.5.1 Formulating and solving linear programming problems graphically', [
        'A linear programming problem has <b>decision variables</b> (x, y), an <b>objective function</b> to maximise or minimise, and <b>constraints</b> written as linear inequalities.',
        'Include the <b>non-negativity</b> constraints x ≥ 0, y ≥ 0.',
        'Draw each constraint as a line and <b>shade the region that is not wanted</b>. The unshaded <b>feasible region</b> contains all points that satisfy every constraint.',
        '<b>Objective line (ruler) method</b>: draw a line P = constant and slide it parallel to itself; the optimal point is the last point of the feasible region that it touches.',
        '<b>Vertex method</b>: find the coordinates of every vertex of the feasible region and evaluate the objective at each.',
        'If the variables must be <b>integers</b> and the optimal vertex is not an integer point, test the integer points near it <b>inside</b> the feasible region.'
      ],
        H('Formulating: the three steps') + '<ol><li>Define the variables precisely: “let x be the number of tables made each day”.</li><li>Write the objective: “maximise P = 3x + 2y”.</li><li>Write each constraint, simplifying where possible, and add x, y ≥ 0.</li></ol>' + figLP +
        E('A workshop makes x tables and y chairs each day. The profit is $30 per table and $20 per chair. The constraints from cutting, assembly and finishing time are x + y ≤ 8, 2x + y ≤ 12 and x + 3y ≤ 18. Formulate this as a linear programming problem and solve it by the vertex method.', 'Maximise P = 30x + 20y, or more simply maximise 3x + 2y (in units of $10), subject to x + y ≤ 8, 2x + y ≤ 12, x + 3y ≤ 18, x ≥ 0, y ≥ 0.', 'Vertices of the feasible region: (0, 0), (6, 0), (4, 4), (3, 5), (0, 6).', '(4, 4) is where x + y = 8 meets 2x + y = 12. (3, 5) is where x + y = 8 meets x + 3y = 18.', '3x + 2y at each vertex: 0, 18, <b>20</b>, 19, 12.', 'The maximum is at (4, 4): make <b>4 tables and 4 chairs</b>, with profit <b>$200</b>.') +
        E('For the same problem, explain how the objective line method gives the same answer.', 'Draw the line 3x + 2y = 6 through (2, 0) and (0, 3). Move a ruler parallel to this line away from the origin.', 'The last point of the feasible region that the ruler touches is the vertex <b>(4, 4)</b>. The gradient of the objective line (−1.5) lies between the gradients of x + y = 8 (−1) and 2x + y = 12 (−2), which confirms that this vertex is optimal.') +
        E('Maximise P = 5x + 4y subject to 6x + 4y ≤ 24, x + 2y ≤ 6, x ≥ 0, y ≥ 0, where x and y must be integers.', 'The lines meet where x = 6 − 2y: 36 − 12y + 4y = 24, so y = 1.5 and x = 3. P = 21 there, but this is not an integer point.', 'Test integer points near (3, 1.5) that satisfy both constraints: (3, 1): 22 ≤ 24 and 5 ≤ 6, P = 19. (2, 2): 20 ≤ 24 and 6 ≤ 6, P = 18. (4, 0): 24 ≤ 24 and 4 ≤ 6, P = 20. (3, 2) and (4, 1) are not feasible.', 'The best integer solution is <b>x = 4, y = 0 with P = 20</b>. Note that it is not the nearest point to the non-integer optimum.') +
        E('A constraint is described as “at least twice as many chairs as tables”. Write it as an inequality.', 'Chairs ≥ 2 × tables: <b>y ≥ 2x</b>. (Check with numbers: 2 tables and 5 chairs should be allowed, and 5 ≥ 4 is true.)') +
        TP('Label every line with its equation and label the feasible region R. If you use the objective line method, draw the objective line on the graph and label it.') +
        TR('Constraints with ratios are often written the wrong way round. Test your inequality with simple numbers that you know should be allowed.')),

      S('D1.5.2 The simplex algorithm', [
        'The <b>simplex algorithm</b> solves maximising problems with ≤ constraints algebraically, so it also works with more than two variables.',
        'Add a <b>slack variable</b> (r, s, t ≥ 0) to each constraint to turn it into an equation: x + y ≤ 8 becomes x + y + r = 8.',
        'Write the objective as P − 3x − 2y = 0 and put everything in a <b>tableau</b>.',
        '<b>Pivot column</b>: the most negative number in the objective row. <b>Pivot row</b>: the smallest positive ratio (value ÷ entry in the pivot column).',
        'Divide the pivot row by the pivot, then use row operations to make every other entry in the pivot column zero.',
        'The tableau is <b>optimal</b> when there are <b>no negative numbers in the objective row</b>. Basic variables take the values in the value column; all other variables are 0.'
      ],
        H('What the tableau means') + p('Each tableau represents a vertex of the feasible region. The basic variables (the row labels) are the ones that are non-zero at that vertex. Each iteration moves along an edge to a neighbouring vertex where P is larger. A slack variable equal to zero means that its constraint is “tight” (fully used).') +
        E('Use the simplex algorithm to maximise P = 3x + 2y subject to x + y ≤ 8, 2x + y ≤ 12, x + 3y ≤ 18, x, y ≥ 0. Write the initial tableau and carry out the first iteration.', 'Initial tableau:<table><tr><th>b.v.</th><th>x</th><th>y</th><th>r</th><th>s</th><th>t</th><th>Value</th></tr><tr><td>r</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>8</td></tr><tr><td>s</td><td>2</td><td>1</td><td>0</td><td>1</td><td>0</td><td>12</td></tr><tr><td>t</td><td>1</td><td>3</td><td>0</td><td>0</td><td>1</td><td>18</td></tr><tr><td>P</td><td>−3</td><td>−2</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></table>', 'Most negative: −3, so the pivot column is x. Ratios: 8 ÷ 1 = 8, 12 ÷ 2 = 6, 18 ÷ 1 = 18. Smallest is 6, so the pivot row is s and the pivot is 2.', 'New x row = s row ÷ 2. Then r row − x row; t row − x row; P row + 3 × x row:<table><tr><th>b.v.</th><th>x</th><th>y</th><th>r</th><th>s</th><th>t</th><th>Value</th></tr><tr><td>r</td><td>0</td><td>½</td><td>1</td><td>−½</td><td>0</td><td>2</td></tr><tr><td>x</td><td>1</td><td>½</td><td>0</td><td>½</td><td>0</td><td>6</td></tr><tr><td>t</td><td>0</td><td>2½</td><td>0</td><td>−½</td><td>1</td><td>12</td></tr><tr><td>P</td><td>0</td><td>−½</td><td>0</td><td>1½</td><td>0</td><td>18</td></tr></table>', 'This tableau represents the vertex (6, 0) with P = 18. There is still a negative in the P row, so it is not optimal.') +
        E('Carry out the second iteration and state the final values of all the variables.', 'Pivot column y. Ratios: 2 ÷ ½ = 4, 6 ÷ ½ = 12, 12 ÷ 2½ = 4.8. Smallest is 4, so the pivot row is r and the pivot is ½.', 'New y row = r row × 2. Then x row − ½ × y row; t row − 2½ × y row; P row + ½ × y row:<table><tr><th>b.v.</th><th>x</th><th>y</th><th>r</th><th>s</th><th>t</th><th>Value</th></tr><tr><td>y</td><td>0</td><td>1</td><td>2</td><td>−1</td><td>0</td><td>4</td></tr><tr><td>x</td><td>1</td><td>0</td><td>−1</td><td>1</td><td>0</td><td>4</td></tr><tr><td>t</td><td>0</td><td>0</td><td>−5</td><td>2</td><td>1</td><td>2</td></tr><tr><td>P</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>20</td></tr></table>', 'No negatives in the P row, so this is optimal.', '<b>P = 20, x = 4, y = 4, r = 0, s = 0, t = 2.</b> The first two constraints are fully used; the third has 2 units spare (4 + 12 = 16, which is 2 less than 18).') +
        E('Write down the equation given by the objective row of the final tableau and explain why it shows that P cannot be increased.', 'P + r + s = 20, so P = 20 − r − s.', 'Since r ≥ 0 and s ≥ 0, increasing either would reduce P. <b>So the maximum value of P is 20, when r = s = 0.</b>') +
        TP('State the row operations you use beside each row (for example “R1 − R2”). The examiner awards marks for correct operations even when there is an arithmetic slip.') +
        TR('Choose the pivot row with the smallest <b>positive</b> ratio. Ignore rows where the entry in the pivot column is zero or negative.'))
    ] }
  ]);
})();
