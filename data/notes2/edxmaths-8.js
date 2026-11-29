/* EduVerse — Edexcel IAL Mathematics detailed notes, part 8 (S1 WST01 and S2 WST02). Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var S = function (t, k, b) { return { t: t, b: '<ul><li>' + k.join('</li><li>') + '</li></ul>' + b }; };
  var E = function () { return ex('<p>' + [].slice.call(arguments).join('</p><p>') + '</p>'); };
  var TP = function (s) { return tip('<p>' + s + '</p>'); }, TR = function (s) { return trap('<p>' + s + '</p>'); };
  var H = function (s) { return '<h4>' + s + '</h4>'; }, p = function (s) { return '<p>' + s + '</p>'; };
  var pts = function (fn, a, b, ox, oy, sx, sy) { var d = '', i, x; for (i = 0; i <= 40; i++) { x = a + (b - a) * i / 40; d += (i ? 'L' : 'M') + (ox + x * sx).toFixed(1) + ' ' + (oy - fn(x) * sy).toFixed(1); } return d; };
  var bell = function (x) { return Math.exp(-x * x / 2); };

  var figHist = fig(380, 215, AX(40, 185, 25, 376, 10, 205, 'min', 'frequency density') + [[0, 10, 0.8], [10, 15, 2.4], [15, 20, 3], [20, 30, 1], [30, 50, 0.25]].map(function (c) { return R(40 + c[0] * 6, 185 - c[2] * 50, (c[1] - c[0]) * 6, c[2] * 50, 'g fill'); }).join('') +
    [0, 10, 15, 20, 30, 50].map(function (v) { return T(40 + v * 6, 200, '' + v, 'middle', 'sm'); }).join('') + [1, 2, 3].map(function (v) { return L(36, 185 - v * 50, 40, 185 - v * 50, 'd') + T(32, 189 - v * 50, '' + v, 'end', 'sm'); }).join('') + T(250, 80, 'area ∝ frequency', 'start', 'sm'),
    'In a histogram the area of each bar is proportional to the frequency. Height = frequency density = frequency ÷ class width.');
  var bx = function (v) { return 30 + 4.5 * v; };
  var figBox = fig(380, 150, L(30, 110, 350, 110, 'd') + [0, 10, 20, 30, 40, 50, 60, 70].map(function (v) { return L(bx(v), 106, bx(v), 114, 'd') + T(bx(v), 130, '' + v, 'middle', 'sm'); }).join('') + R(bx(22), 40, bx(36) - bx(22), 40, 'g fill') + L(bx(30), 40, bx(30), 80, 'g') + L(bx(5), 60, bx(22), 60, 'g') + L(bx(36), 60, bx(55), 60, 'g') + L(bx(5), 50, bx(5), 70, 'g') + L(bx(55), 50, bx(55), 70, 'g') +
    L(bx(62) - 4, 56, bx(62) + 4, 64, 'b') + L(bx(62) - 4, 64, bx(62) + 4, 56, 'b') + T(bx(22), 32, 'Q₁', 'middle', 'sm') + T(bx(30), 32, 'Q₂', 'middle', 'sm') + T(bx(36) + 4, 32, 'Q₃', 'middle', 'sm') + T(bx(62), 46, 'outlier', 'middle', 'b'),
    'A box plot shows the quartiles, the lowest and highest values that are not outliers, and any outliers as separate crosses.');
  var figVenn = fig(340, 190, R(20, 12, 300, 166, 'd') + C(135, 95, 60, 'g') + C(205, 95, 60, 'b') + T(86, 44, 'A', 'end', 'g') + T(256, 44, 'B', 'start', 'b') + T(108, 100, '0.3', 'middle') + T(170, 100, '0.2', 'middle') + T(234, 100, '0.2', 'middle') + T(296, 166, '0.3', 'middle'),
    'Venn diagram for P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2. Fill in the intersection first and work outwards.');
  var figTree = fig(380, 210, L(30, 105, 140, 55, 'g') + L(30, 105, 140, 155, 'b') + L(160, 55, 270, 28, 'g') + L(160, 55, 270, 82, 'b') + L(160, 155, 270, 128, 'g') + L(160, 155, 270, 182, 'b') + T(150, 59, 'R', 'middle') + T(150, 159, 'B', 'middle') + T(282, 32, 'R', 'start') + T(282, 86, 'B', 'start') + T(282, 132, 'R', 'start') + T(282, 186, 'B', 'start') +
    T(78, 68, '5/8', 'end', 'sm') + T(78, 148, '3/8', 'end', 'sm') + T(212, 30, '4/7', 'middle', 'sm') + T(212, 84, '3/7', 'middle', 'sm') + T(212, 130, '5/7', 'middle', 'sm') + T(212, 184, '2/7', 'middle', 'sm') + T(304, 32, '20/56', 'start', 'sm') + T(304, 86, '15/56', 'start', 'sm') + T(304, 132, '15/56', 'start', 'sm') + T(304, 186, '6/56', 'start', 'sm'),
    'Tree diagram for drawing two counters without replacement. Multiply along the branches; add between different routes.');
  var figScat = fig(400, 215, AX(40, 190, 25, 388, 10, 205) + [[2, 5], [4, 8], [5, 9], [7, 13], [8, 14], [10, 19]].map(function (q) { return D(40 + q[0] * 30, 190 - q[1] * 8, 'g'); }).join('') + L(40, 181.6, 370, 31.1, 'b') + C(220, 99.3, 5, 'd') + T(228, 114, '(x̄, ȳ)', 'start', 'sm') + T(292, 106, 'y = a + bx', 'start', 'b'),
    'A scatter diagram with the least squares regression line of y on x. The line always passes through the mean point (x̄, ȳ).');
  var figNorm = fig(380, 200, L(20, 165, 360, 165, 'd') + P(pts(bell, -3.6, 1.25, 190, 165, 45, 120) + ' L246.3 165 L28 165 Z', 'g fill') + plot(bell, -3.6, 3.6, 190, 165, 45, 120, 'g', 100) + L(190, 45, 190, 165, 'd dash') + T(190, 182, 'μ', 'middle', 'sm') + T(246, 182, 'x', 'middle', 'sm') + T(150, 130, 'Φ(z)', 'middle') + T(300, 80, 'z = (x − μ)/σ', 'middle', 'sm'),
    'Normal distribution: the shaded area to the left of x is P(X &lt; x) = Φ(z), read from the table.');
  var pdf = function (x) { return 3 * x * (4 - x) / 32; };
  var figPdf = fig(360, 200, AX(40, 170, 25, 345, 10, 190, 'x', 'f(x)') + P(pts(pdf, 0, 1, 40, 170, 70, 320) + ' L110 170 Z', 'b fillb') + plot(pdf, 0, 4, 40, 170, 70, 320, 'g') + T(110, 186, '1', 'middle', 'sm') + T(180, 186, '2', 'middle', 'sm') + T(320, 186, '4', 'middle', 'sm') + L(180, 50, 180, 170, 'd dash') + T(50, 44, 'shaded: P(X &lt; 1)', 'start', 'b') + T(250, 60, 'total area = 1', 'start', 'sm'),
    'A probability density function. Probabilities are areas under the curve, and the total area is 1.');
  var figCR = fig(380, 190, L(30, 150, 360, 150, 'd') + [0.0008, 0.0068, 0.0278, 0.0716, 0.1304, 0.1789, 0.1916, 0.1643, 0.1144, 0.0654, 0.0308, 0.012, 0.0039, 0.001].map(function (q, i) { return R(40 + i * 22, 150 - q * 600, 16, q * 600, i >= 10 ? 'b fillb' : 'g fill'); }).join('') +
    [0, 2, 4, 6, 8, 10, 12].map(function (v) { return T(48 + v * 22, 166, '' + v, 'middle', 'sm'); }).join('') + T(300, 100, 'critical region', 'middle', 'b') + T(300, 116, 'X ≥ 10', 'middle', 'b') + T(120, 30, 'X ~ B(20, 0.3)', 'middle', 'sm') + T(195, 184, 'number of successes', 'middle', 'sm'),
    'One-tailed test of H₀: p = 0.3 against H₁: p &gt; 0.3. The critical region is the set of values in the tail with total probability below the significance level.');

  N.part('alevel_edx/edx_maths_yma01', 8, [
    { g: 'S1 · WST01', n: 'Mathematical models in probability and statistics', s: [
      S('S1.1.1 The modelling process', [
        'A <b>mathematical model</b> is a simplified description of a real-world situation.',
        'Models are <b>quicker and cheaper</b> than experiments, help us <b>understand</b> a situation and allow <b>predictions</b>.',
        'But a model <b>simplifies</b> reality, so it may not include every factor and may only work in a limited range.',
        'The <b>modelling cycle</b>: observe the real world, design a model, make predictions, collect data, <b>compare</b> predictions with data, <b>refine</b> the model.',
        'Statistical tests are used to decide how well the model fits the data.'
      ],
        H('The seven stages') + '<ol><li>A real-world problem is observed.</li><li>A mathematical model is devised.</li><li>The model is used to make predictions about the expected behaviour.</li><li>Experimental data are collected from the real world.</li><li>The predicted and observed outcomes are compared.</li><li>Statistical concepts are used to test how well the model describes the real-world problem.</li><li>The model is refined if necessary, and the cycle is repeated.</li></ol>' +
        H('Examples of statistical models') + p('A fair die is modelled by a discrete uniform distribution. Heights of adults are modelled by a normal distribution. The number of defective items in a batch is modelled by a binomial distribution (S2). In each case the model assigns probabilities to outcomes, and data are used to check whether these probabilities are reasonable.') +
        H('Advantages and disadvantages') + '<table><tr><th>Advantages</th><th>Disadvantages</th></tr><tr><td>Quick and cheap to produce</td><td>Gives only a partial description of reality</td></tr><tr><td>Simplifies a complex situation</td><td>Only works for a restricted range of values</td></tr><tr><td>Improves understanding of the real world</td><td>May ignore factors that matter</td></tr><tr><td>Allows predictions to be made</td><td>Predictions outside the data may be unreliable</td></tr><tr><td>Helps to provide control, for example in scheduling</td><td>Needs to be tested and refined</td></tr></table>' +
        E('A scientist models the mass of fish in a lake with a normal distribution. Describe how she could test and improve the model.', 'She uses the model to predict, for example, the proportion of fish heavier than 2 kg.', 'She collects a sample of fish and records their masses.', 'She compares the observed proportion with the predicted proportion, using a statistical test.', 'If they do not agree well, she <b>refines the model</b> (for example by changing the mean or standard deviation, or by choosing a different distribution) and repeats the process.') +
        E('Give one reason why a model for the growth of a population of rabbits might be unreliable after 50 years, even if it fits well for the first 5 years.', 'The model was built from data for a short period. Over 50 years other factors appear, such as lack of food, disease or predators, which the model does not include. <b>Predictions far outside the range of the data are unreliable.</b>') +
        TP('Learn the stages in order. A typical question gives some stages and asks you to write the missing ones in your own words.') +
        TR('Do not write only “models are easier”. Give a specific advantage, such as “cheaper than carrying out the experiment” or “allows predictions to be made”.'))
    ] },

    { g: 'S1 · WST01', n: 'Representation and summary of data', s: [
      S('S1.2.1 Types of data, stem and leaf diagrams and histograms', [
        '<b>Quantitative</b> data are numerical; <b>qualitative</b> data are non-numerical (colours, names).',
        '<b>Discrete</b> data take only certain values (often counts); <b>continuous</b> data can take any value in a range (measurements).',
        'A <b>stem and leaf diagram</b> keeps every data value, in order. It needs a <b>key</b>. Back-to-back diagrams compare two sets.',
        'A <b>histogram</b> is for continuous data. <b>Area ∝ frequency</b>.',
        '<b>Frequency density</b> = ' + f('frequency', 'class width') + ', plotted on the vertical axis.',
        'Class boundaries must be used: a class “10–14” for data rounded to the nearest unit runs from 9.5 to 14.5.'
      ],
        figHist +
        E('The table shows the times taken by 50 students to complete a task. Find the frequency densities.<table><tr><th>Time (min)</th><td>0–10</td><td>10–15</td><td>15–20</td><td>20–30</td><td>30–50</td></tr><tr><th>Frequency</th><td>8</td><td>12</td><td>15</td><td>10</td><td>5</td></tr></table>', 'Class widths: 10, 5, 5, 10, 20.', 'Frequency densities: ' + f('8', '10') + ' = <b>0.8</b>, ' + f('12', '5') + ' = <b>2.4</b>, ' + f('15', '5') + ' = <b>3.0</b>, ' + f('10', '10') + ' = <b>1.0</b>, ' + f('5', '20') + ' = <b>0.25</b>.') +
        E('In a histogram of these data the bar for 10–15 is 2 cm wide and 6 cm high. Find the width and height of the bar for 30–50.', 'Width: 5 minutes is 2 cm, so 20 minutes is <b>8 cm</b>.', 'The 10–15 bar has area 12 cm² and represents 12 students, so 1 cm² represents 1 student.', 'The 30–50 bar represents 5 students, so its area is 5 cm². Height = 5 ÷ 8 = <b>0.625 cm</b>.') +
        E('Use the histogram data to estimate the number of students who took between 12 and 25 minutes.', '12 to 15: ' + f('3', '5') + ' of the 10–15 class = 0.6 × 12 = 7.2.', '15 to 20: all 15. 20 to 25: half of the 20–30 class = 5.', 'Estimate = 7.2 + 15 + 5 = 27.2, about <b>27 students</b>.') +
        H('Reading a stem and leaf diagram') + p('With the key 3 | 4 = 34, the row “3 | 1 4 4 7” means the values 31, 34, 34 and 37. Because the leaves are in order, the median and quartiles are found by counting along the leaves.') +
        TP('When a question gives bar dimensions, first find what area represents one unit of frequency. All other bars follow from that.') +
        TR('The height of a histogram bar is not the frequency. If the classes have different widths, plotting frequency gives a misleading picture and loses the marks.')),

      S('S1.2.2 Measures of location: mean, median, mode and quartiles', [
        '<b>Mean</b>: x̄ = ' + f('Σx', 'n') + ', or ' + f('Σfx', 'Σf') + ' for a frequency table. For grouped data use the <b>class midpoints</b>.',
        '<b>Median</b> Q<sub>2</sub>: the middle value. <b>Quartiles</b> Q<sub>1</sub> and Q<sub>3</sub>: one quarter and three quarters of the way through the ordered data.',
        'Discrete (ungrouped) data: find ' + f('n', '2') + ' (or ' + f('n', '4') + ', ' + f('3n', '4') + '). If it is a whole number, take the mean of that value and the next. If not, round <b>up</b>.',
        'Grouped data: use <b>linear interpolation</b> for the ' + f('n', '2') + 'th value (no rounding and no “+1”).',
        '<b>Mode</b> / modal class: the value or class with the greatest frequency (greatest frequency density for unequal classes).',
        'Percentiles are found in the same way: the 90th percentile is the ' + f('90n', '100') + 'th value.'
      ],
        H('Linear interpolation') + p('Assume the values are spread evenly through the class. Median = lower boundary + ' + f('(position needed) − (cumulative frequency before the class)', 'frequency of the class') + ' × class width.') +
        E('Find the median and quartiles of these 11 values: 3, 5, 6, 8, 9, 11, 12, 15, 16, 20, 24.', f('n', '2') + ' = 5.5, round up: the 6th value. <b>Median = 11</b>.', f('n', '4') + ' = 2.75, round up: the 3rd value. <b>Q<sub>1</sub> = 6</b>. ' + f('3n', '4') + ' = 8.25, round up: the 9th value. <b>Q<sub>3</sub> = 16</b>.') +
        E('For the 50 students in section S1.2.1 (classes 0–10, 10–15, 15–20, 20–30, 30–50 with frequencies 8, 12, 15, 10, 5), estimate the mean time.', 'Midpoints: 5, 12.5, 17.5, 25, 40.', 'Σfx = 8(5) + 12(12.5) + 15(17.5) + 10(25) + 5(40) = 40 + 150 + 262.5 + 250 + 200 = 902.5.', 'Mean = ' + f('902.5', '50') + ' = <b>18.05 minutes</b>.') +
        E('For the same data, estimate the median and the quartiles.', 'Cumulative frequencies: 8, 20, 35, 45, 50.', 'Median: the 25th value is in the class 15–20. Q<sub>2</sub> = 15 + ' + f('25 − 20', '15') + ' × 5 = <b>16.7</b>.', 'Q<sub>1</sub>: the 12.5th value is in 10–15. Q<sub>1</sub> = 10 + ' + f('12.5 − 8', '12') + ' × 5 = <b>11.9</b>.', 'Q<sub>3</sub>: the 37.5th value is in 20–30. Q<sub>3</sub> = 20 + ' + f('37.5 − 35', '10') + ' × 10 = <b>22.5</b>.') +
        H('Which average?') + p('The mean uses every value but is affected by extreme values. The median is not affected by extreme values, so it is better for skewed data. The mode is the only average for qualitative data.') +
        TP('Say “estimate” for grouped data, because the actual values are unknown. And show the interpolation fraction clearly: it is where the method marks are.') +
        TR('For grouped continuous data use n/2, not (n + 1)/2, when interpolating. The “round up” rule is only for a list of separate values.')),

      S('S1.2.3 Measures of dispersion and coding', [
        '<b>Range</b> = largest − smallest. <b>Interquartile range</b> IQR = Q<sub>3</sub> − Q<sub>1</sub>.',
        '<b>Variance</b> σ² = ' + f('Σx²', 'n') + ' − x̄² = ' + f('S<sub>xx</sub>', 'n') + ', where S<sub>xx</sub> = Σx² − ' + f('(Σx)²', 'n') + '.',
        'For a frequency table: σ² = ' + f('Σfx²', 'Σf') + ' − (' + f('Σfx', 'Σf') + ')².',
        '<b>Standard deviation</b> σ = √variance. It has the same units as the data.',
        '<b>Coding</b> y = ' + f('x − a', 'b') + ': then x̄ = bȳ + a and σ<sub>x</sub> = bσ<sub>y</sub>.',
        'Adding a constant changes the mean but <b>not</b> the standard deviation. Multiplying by b multiplies both.'
      ],
        H('“Mean of the squares minus square of the mean”') + p('The variance measures the average squared distance from the mean. The formula above is the quickest way to calculate it. A small standard deviation means the data are close to the mean (consistent); a large one means they are spread out.') +
        E('Find the mean and standard deviation of 4, 7, 7, 8, 10, 12.', 'Σx = 48, Σx² = 16 + 49 + 49 + 64 + 100 + 144 = 422, n = 6.', 'Mean = 8. Variance = ' + f('422', '6') + ' − 8² = 70.33 − 64 = 6.33.', 'Standard deviation = √6.33 = <b>2.52</b>.') +
        E('For the 50 students of section S1.2.2 (Σfx = 902.5), estimate the standard deviation of the times.', 'Σfx² = 8(25) + 12(156.25) + 15(306.25) + 10(625) + 5(1600) = 200 + 1875 + 4593.75 + 6250 + 8000 = 20 918.75.', 'Variance = ' + f('20 918.75', '50') + ' − 18.05² = 418.375 − 325.8025 = 92.57.', 'Standard deviation = <b>9.62 minutes</b>.') +
        E('Data x are coded using y = ' + f('x − 100', '5') + '. The coded data have mean 3.2 and standard deviation 1.5. Find the mean and standard deviation of x.', 'x = 5y + 100.', 'Mean of x = 5 × 3.2 + 100 = <b>116</b>. Standard deviation of x = 5 × 1.5 = <b>7.5</b>.') +
        E('The mean of 20 values is 15 and their standard deviation is 3. Find Σx and Σx². One more value, 36, is added. Find the new mean.', 'Σx = 20 × 15 = <b>300</b>. Variance 9 = ' + f('Σx²', '20') + ' − 225, so Σx² = 20 × 234 = <b>4680</b>.', 'New mean = ' + f('300 + 36', '21') + ' = <b>16</b>.') +
        TP('Keep the mean to full calculator accuracy when you square it in the variance formula. Rounding the mean first can change the answer noticeably.') +
        TR('Σx² is not (Σx)². The first means square each value then add; the second means add then square.')),

      S('S1.2.4 Box plots, outliers, skewness and comparing distributions', [
        'A <b>box plot</b> shows the minimum, Q<sub>1</sub>, Q<sub>2</sub>, Q<sub>3</sub> and maximum on a scale, with <b>outliers</b> marked separately.',
        'An <b>outlier</b> is an extreme value. A common rule: greater than Q<sub>3</sub> + 1.5 × IQR or less than Q<sub>1</sub> − 1.5 × IQR. The rule to use is given in the question.',
        '<b>Positive skew</b>: long tail to the right; Q<sub>3</sub> − Q<sub>2</sub> &gt; Q<sub>2</sub> − Q<sub>1</sub>; mean &gt; median &gt; mode.',
        '<b>Negative skew</b>: long tail to the left; Q<sub>3</sub> − Q<sub>2</sub> &lt; Q<sub>2</sub> − Q<sub>1</sub>; mean &lt; median &lt; mode.',
        '<b>Symmetrical</b>: mean = median = mode and the quartiles are equally spaced.',
        'A measure of skewness: ' + f('3(mean − median)', 'standard deviation') + '.'
      ],
        figBox + H('Comparing two distributions') + p('Always compare a measure of <b>location</b> (median or mean) and a measure of <b>spread</b> (IQR, range or standard deviation), and say what each means <b>in context</b>. You may also compare skewness. Use the median with the IQR, or the mean with the standard deviation.') +
        E('A data set has Q<sub>1</sub> = 22, Q<sub>2</sub> = 30 and Q<sub>3</sub> = 36. The smallest values are 5 and 9; the largest are 55 and 62. Outliers are values more than 1.5 × IQR below Q<sub>1</sub> or above Q<sub>3</sub>. Find any outliers and describe the box plot.', 'IQR = 36 − 22 = 14, so 1.5 × IQR = 21.', 'Lower limit = 22 − 21 = 1. Upper limit = 36 + 21 = 57.', '5 is not below 1, so there are no low outliers. 62 is above 57, so <b>62 is an outlier</b>.', 'The box goes from 22 to 36 with the median line at 30. The whiskers go to 5 and to 55 (the largest value that is not an outlier). The value 62 is marked with a cross.') +
        E('Describe the skewness of the data in the previous example.', 'Q<sub>3</sub> − Q<sub>2</sub> = 6 and Q<sub>2</sub> − Q<sub>1</sub> = 8.', 'Since Q<sub>3</sub> − Q<sub>2</sub> &lt; Q<sub>2</sub> − Q<sub>1</sub>, the data are <b>negatively skewed</b>.') +
        E('The marks of class A have median 54 and IQR 20. The marks of class B have median 61 and IQR 11. Compare the two classes.', 'Class B has a higher median, so <b>on average class B scored higher marks</b>.', 'Class B has a smaller IQR, so <b>the marks of class B are less spread out (more consistent)</b>.') +
        E('A distribution has mean 48.2, median 45.0 and standard deviation 12.8. Calculate a measure of skewness and interpret it.', f('3(48.2 − 45.0)', '12.8') + ' = <b>0.75</b>. The value is positive, so the distribution has <b>positive skew</b>.') +
        TP('Give a reason with numbers for any statement about skewness: “positive skew because Q<sub>3</sub> − Q<sub>2</sub> &gt; Q<sub>2</sub> − Q<sub>1</sub> (9 &gt; 4)”.') +
        TR('When there is an outlier, the whisker does not extend to the outlier. It stops at the last value inside the limit (or at the limit itself, if the question says so).'))
    ] },

    { g: 'S1 · WST01', n: 'Probability', s: [
      S('S1.3.1 Probability, Venn diagrams and the addition rule', [
        'P(A′) = 1 − P(A), where A′ is the <b>complement</b> (“not A”).',
        'A ∩ B means A <b>and</b> B both happen; A ∪ B means A <b>or</b> B or both.',
        '<b>Addition rule</b>: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
        '<b>Mutually exclusive</b> events cannot happen together: P(A ∩ B) = 0, so P(A ∪ B) = P(A) + P(B).',
        '<b>Independent</b> events: P(A ∩ B) = P(A) × P(B).',
        'A <b>Venn diagram</b> shows the probabilities (or numbers) in each region. The total is 1.'
      ],
        figVenn +
        E('P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2. Find P(A ∪ B), P(A′ ∩ B′) and P(A ∩ B′). Are A and B independent?', 'P(A ∪ B) = 0.5 + 0.4 − 0.2 = <b>0.7</b>.', 'P(A′ ∩ B′) = 1 − 0.7 = <b>0.3</b> (neither happens).', 'P(A ∩ B′) = 0.5 − 0.2 = <b>0.3</b> (A only).', 'P(A) × P(B) = 0.5 × 0.4 = 0.2 = P(A ∩ B), so <b>A and B are independent</b>.') +
        E('In a class of 30 students, 18 study French, 15 study German and 6 study both. A student is chosen at random. Find the probability that the student studies (a) neither language, (b) exactly one of them.', 'French only: 18 − 6 = 12. German only: 15 − 6 = 9. Both: 6. Total in the circles: 27.', '(a) Neither: 30 − 27 = 3. Probability = ' + f('3', '30') + ' = <b>0.1</b>.', '(b) Exactly one: 12 + 9 = 21. Probability = ' + f('21', '30') + ' = <b>0.7</b>.') +
        E('Events C and D are mutually exclusive with P(C) = 0.3 and P(D) = 0.45. Find P(C ∪ D) and explain why C and D are not independent.', 'P(C ∪ D) = 0.3 + 0.45 = <b>0.75</b>.', 'P(C ∩ D) = 0, but P(C) × P(D) = 0.135. These are not equal, so <b>C and D are not independent</b>.') +
        E('P(A) = 0.6, P(B) = 0.3 and P(A ∪ B) = 0.72. Show that A and B are independent.', 'P(A ∩ B) = 0.6 + 0.3 − 0.72 = 0.18.', 'P(A) × P(B) = 0.18. They are equal, so <b>A and B are independent</b>.') +
        TP('Start a Venn diagram from the middle: write the intersection first, then subtract to get the “only” regions, then the outside.') +
        TR('Mutually exclusive and independent are different ideas. Mutually exclusive events (with non-zero probabilities) are never independent, because if one happens the other cannot.')),

      S('S1.3.2 Conditional probability and tree diagrams', [
        '<b>Conditional probability</b>: P(A | B) is the probability of A <b>given that</b> B has happened.',
        '<b>P(A | B) = ' + f('P(A ∩ B)', 'P(B)') + '</b>.',
        '<b>Multiplication rule</b>: P(A ∩ B) = P(A | B) × P(B) = P(B | A) × P(A).',
        'A and B are independent if P(A | B) = P(A).',
        'On a <b>tree diagram</b>, the second set of branches shows conditional probabilities. Multiply along branches; add the results for different routes.',
        '“Given that” questions: ' + f('probability of the routes that satisfy both', 'probability of all routes that satisfy the condition') + '.'
      ],
        figTree +
        E('A bag contains 5 red and 3 blue counters. Two counters are taken at random without replacement. Find the probability that (a) both are the same colour, (b) the first is red, given that the second is blue.', '(a) P(RR) + P(BB) = ' + f('5', '8') + ' × ' + f('4', '7') + ' + ' + f('3', '8') + ' × ' + f('2', '7') + ' = ' + f('20', '56') + ' + ' + f('6', '56') + ' = <b>' + f('13', '28') + '</b>.', '(b) P(second blue) = P(RB) + P(BB) = ' + f('15', '56') + ' + ' + f('6', '56') + ' = ' + f('21', '56') + '.', 'P(first red | second blue) = ' + f('15/56', '21/56') + ' = <b>' + f('5', '7') + '</b>.') +
        E('2% of a population have a disease. A test gives a positive result for 95% of people who have the disease and for 10% of people who do not. A person tests positive. Find the probability that the person has the disease.', 'P(positive) = 0.02 × 0.95 + 0.98 × 0.10 = 0.019 + 0.098 = 0.117.', 'P(disease | positive) = ' + f('0.019', '0.117') + ' = <b>0.162</b>.', 'Even after a positive test, the probability of having the disease is only about 16%, because the disease is rare.') +
        E('P(A) = 0.4, P(B | A) = 0.5 and P(B | A′) = 0.3. Find P(B) and P(A | B).', 'P(A ∩ B) = 0.4 × 0.5 = 0.2. P(A′ ∩ B) = 0.6 × 0.3 = 0.18.', 'P(B) = 0.2 + 0.18 = <b>0.38</b>.', 'P(A | B) = ' + f('0.2', '0.38') + ' = <b>0.526</b>.') +
        E('For the events in section S1.3.1 with P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2, find P(A | B′).', 'P(B′) = 0.6 and P(A ∩ B′) = 0.3.', 'P(A | B′) = ' + f('0.3', '0.6') + ' = <b>0.5</b>. This equals P(A), which confirms that A and B are independent.') +
        TP('Write the conditional probability formula with the correct events before putting in numbers. The event after the line “|” always goes in the denominator.') +
        TR('P(A | B) and P(B | A) are usually different. In the disease example, P(positive | disease) = 0.95 but P(disease | positive) = 0.162.'))
    ] },

    { g: 'S1 · WST01', n: 'Correlation and regression', s: [
      S('S1.4.1 Correlation and the product moment correlation coefficient', [
        'A <b>scatter diagram</b> shows <b>bivariate</b> data. <b>Positive correlation</b>: as x increases, y tends to increase. <b>Negative</b>: y tends to decrease.',
        'S<sub>xx</sub> = Σx² − ' + f('(Σx)²', 'n') + ', S<sub>yy</sub> = Σy² − ' + f('(Σy)²', 'n') + ', S<sub>xy</sub> = Σxy − ' + f('ΣxΣy', 'n') + '.',
        '<b>Product moment correlation coefficient</b>: r = ' + f('S<sub>xy</sub>', '√(S<sub>xx</sub>S<sub>yy</sub>)') + ', with −1 ≤ r ≤ 1.',
        'r = 1: perfect positive linear correlation. r = −1: perfect negative. r = 0: no linear correlation.',
        'r is <b>not changed by linear coding</b> of either variable (apart from its sign if one multiplier is negative).',
        'Correlation does not prove that one variable <b>causes</b> the other.'
      ],
        E('For six pairs of values: Σx = 36, Σy = 68, Σx² = 258, Σy² = 896, Σxy = 480. Calculate S<sub>xx</sub>, S<sub>yy</sub>, S<sub>xy</sub> and r.', 'S<sub>xx</sub> = 258 − ' + f('36²', '6') + ' = 258 − 216 = <b>42</b>.', 'S<sub>yy</sub> = 896 − ' + f('68²', '6') + ' = 896 − 770.67 = <b>125.33</b>.', 'S<sub>xy</sub> = 480 − ' + f('36 × 68', '6') + ' = 480 − 408 = <b>72</b>.', 'r = ' + f('72', '√(42 × 125.33)') + ' = ' + f('72', '72.55') + ' = <b>0.992</b>.') +
        E('Interpret the value r = 0.992 if x is the age of a plant in weeks and y is its height in centimetres.', 'r is very close to 1, so there is <b>strong positive linear correlation</b>: as the age of the plant increases, its height increases, and the points lie close to a straight line.') +
        E('The data are coded using p = x − 5 and q = ' + f('y', '2') + '. State the value of the correlation coefficient between p and q.', 'Linear coding does not change r, so it is still <b>0.992</b>.') +
        E('A study finds r = 0.85 between the number of ice creams sold each day and the number of people treated for sunburn. A student says that eating ice cream causes sunburn. Comment.', 'The correlation is strong, but it does not show cause. Both variables are affected by a third factor, the hot sunny weather. <b>Correlation does not imply causation.</b>') +
        H('Rough guide to interpreting r') + p('Values close to ±1 show strong linear correlation; values close to 0 show weak or no linear correlation. A value of r near zero does not mean there is no relationship: the points could lie on a curve.') +
        TP('Give r to 3 significant figures unless told otherwise, and always interpret it in the context of the two variables named in the question.') +
        TR('If your value of r is outside the interval −1 to 1 you have made an arithmetic error, usually in S<sub>xx</sub> or S<sub>yy</sub>. Check that you divided (Σx)² by n.')),

      S('S1.4.2 Linear regression', [
        'The <b>regression line of y on x</b> is y = a + bx, where <b>b = ' + f('S<sub>xy</sub>', 'S<sub>xx</sub>') + '</b> and <b>a = ȳ − bx̄</b>.',
        'x is the <b>independent (explanatory)</b> variable; y is the <b>dependent (response)</b> variable.',
        'The line minimises the sum of the squares of the vertical distances from the points (<b>least squares</b>). It passes through (x̄, ȳ).',
        '<b>b</b>: the change in y for each increase of 1 in x. <b>a</b>: the value of y when x = 0 (if that makes sense).',
        '<b>Interpolation</b> (predicting inside the range of the data) is reliable; <b>extrapolation</b> (outside the range) is not.',
        'With coded data, find the line for the coded variables, then substitute the coding to get the line for the original variables.'
      ],
        figScat +
        E('Using S<sub>xx</sub> = 42, S<sub>xy</sub> = 72, Σx = 36, Σy = 68 and n = 6, find the equation of the regression line of y on x.', 'b = ' + f('72', '42') + ' = 1.714.', 'x̄ = 6 and ȳ = 11.33. a = 11.33 − 1.714 × 6 = 1.048.', '<b>y = 1.05 + 1.71x</b>.') +
        E('Use the line to estimate y when x = 6 and when x = 25. The data had x between 2 and 10. Comment on the reliability of each estimate.', 'x = 6: y = 1.048 + 1.714 × 6 = <b>11.3</b>. This is interpolation (6 is inside the range 2 to 10), so it is <b>reliable</b>.', 'x = 25: y = 1.048 + 1.714 × 25 = <b>43.9</b>. This is extrapolation, far outside the range of the data, so it is <b>unreliable</b>: the linear pattern may not continue.') +
        E('In the same example x is the age of a plant in weeks and y is its height in cm. Interpret the values of a and b.', 'b = 1.71: the height increases by about <b>1.71 cm for each extra week</b>.', 'a = 1.05: the model gives a height of about <b>1.05 cm at age 0 weeks</b>.') +
        E('The variables were coded with x = t − 20 and y = ' + f('h', '10') + '. Find the regression line of h on t.', 'Substitute into y = 1.05 + 1.71x: ' + f('h', '10') + ' = 1.05 + 1.71(t − 20).', 'h = 10.5 + 17.1t − 342, so <b>h = 17.1t − 331.5</b>.') +
        TP('Use unrounded values of b and a in later calculations, and round only the final answer. Write the equation with the letters used in the question.') +
        TR('The regression line of y on x should only be used to estimate y from x. Using it to estimate x from a value of y is not valid (unless x was controlled in the experiment).'))
    ] },

    { g: 'S1 · WST01', n: 'Discrete random variables', s: [
      S('S1.5.1 Discrete random variables: distributions, expectation and variance', [
        'A <b>discrete random variable</b> X takes separate values, each with a probability. <b>ΣP(X = x) = 1</b>.',
        'The <b>probability function</b> p(x) = P(X = x). The <b>cumulative distribution function</b> F(x) = P(X ≤ x).',
        '<b>E(X) = ΣxP(X = x)</b> (the mean, μ). E(X²) = Σx²P(X = x).',
        '<b>Var(X) = E(X²) − [E(X)]²</b>.',
        '<b>E(aX + b) = aE(X) + b</b> and <b>Var(aX + b) = a²Var(X)</b>.',
        '<b>Discrete uniform</b> distribution on 1, 2, …, n: E(X) = ' + f('n + 1', '2') + ', Var(X) = ' + f('n² − 1', '12') + '.'
      ],
        E('The random variable X has P(X = x) = kx for x = 1, 2, 3, 4. Find k, E(X), Var(X), E(3X − 2) and Var(3X − 2).', 'k + 2k + 3k + 4k = 1, so <b>k = 0.1</b>.', 'E(X) = 0.1(1) + 0.2(2) + 0.3(3) + 0.4(4) = <b>3</b>.', 'E(X²) = 0.1(1) + 0.2(4) + 0.3(9) + 0.4(16) = 10. Var(X) = 10 − 3² = <b>1</b>.', 'E(3X − 2) = 3(3) − 2 = <b>7</b>. Var(3X − 2) = 9 × 1 = <b>9</b>.') +
        E('X has the distribution below and E(X) = 1.6. Find a and b, and Var(X).<table><tr><th>x</th><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th>P(X = x)</th><td>0.1</td><td>a</td><td>b</td><td>0.2</td></tr></table>', 'Total: a + b = 0.7. Mean: a + 2b + 0.6 = 1.6, so a + 2b = 1.0.', 'Subtract: <b>b = 0.3</b> and <b>a = 0.4</b>.', 'E(X²) = 0.4 + 4(0.3) + 9(0.2) = 3.4. Var(X) = 3.4 − 1.6² = <b>0.84</b>.') +
        E('The cumulative distribution function of X is F(x) = ' + f('x + k', '8') + ' for x = 1, 2, 3. Find k and the probability distribution of X.', 'F(3) = 1, so ' + f('3 + k', '8') + ' = 1 and <b>k = 5</b>.', 'F(1) = ' + f('6', '8') + ', F(2) = ' + f('7', '8') + ', F(3) = 1.', 'P(X = 1) = <b>' + f('6', '8') + '</b>, P(X = 2) = ' + f('7', '8') + ' − ' + f('6', '8') + ' = <b>' + f('1', '8') + '</b>, P(X = 3) = <b>' + f('1', '8') + '</b>.') +
        E('A fair six-sided die is thrown and the score is X. Find E(X) and Var(X). The prize in a game is $(4X − 5). Find the mean and standard deviation of the prize.', 'Discrete uniform with n = 6: E(X) = ' + f('7', '2') + ' = <b>3.5</b>, Var(X) = ' + f('35', '12') + ' = <b>2.92</b>.', 'Mean prize = 4(3.5) − 5 = <b>$9</b>. Variance = 16 × ' + f('35', '12') + ' = 46.67, so standard deviation = <b>$6.83</b>.') +
        TP('Set out a table with rows x, p, xp and x²p. The totals of the last two rows give E(X) and E(X²) directly.') +
        TR('Var(aX + b) = a²Var(X). The constant b does not affect the variance, and a must be squared. Var(3X − 2) is 9Var(X), not 3Var(X) − 2.'))
    ] },

    { g: 'S1 · WST01', n: 'The Normal distribution', s: [
      S('S1.6.1 The normal distribution and the standard normal table', [
        'X ~ N(μ, σ²) is a <b>continuous</b> distribution with a symmetrical bell-shaped curve, mean μ and variance σ².',
        'The total area under the curve is 1. Probability = <b>area</b>. Mean = median = mode.',
        '<b>Standardise</b>: Z = ' + f('X − μ', 'σ') + ', so Z ~ N(0, 1).',
        'The table gives <b>Φ(z) = P(Z &lt; z)</b> for z ≥ 0.',
        'P(Z &gt; z) = 1 − Φ(z). For negative values: <b>Φ(−z) = 1 − Φ(z)</b>.',
        'P(a &lt; Z &lt; b) = Φ(b) − Φ(a). For a continuous variable, &lt; and ≤ give the same probability.'
      ],
        figNorm + H('Method') + '<ol><li>Sketch the curve and shade the required area.</li><li>Standardise each value with z = (x − μ) ÷ σ. Use σ, not σ².</li><li>Use the table and symmetry to find the area.</li></ol>' +
        H('Useful facts') + p('About 68% of values lie within one standard deviation of the mean, about 95% within two, and nearly all (99.7%) within three. The curve has points of inflection at μ ± σ.') +
        E('X ~ N(50, 8²). Find P(X &lt; 60).', 'z = ' + f('60 − 50', '8') + ' = 1.25. P(X &lt; 60) = Φ(1.25) = <b>0.8944</b>.') +
        E('For the same X, find P(X &gt; 44).', 'z = ' + f('44 − 50', '8') + ' = −0.75.', 'P(Z &gt; −0.75) = Φ(0.75) = <b>0.7734</b>, by symmetry.') +
        E('For the same X, find P(42 &lt; X &lt; 60).', 'z<sub>1</sub> = ' + f('42 − 50', '8') + ' = −1 and z<sub>2</sub> = 1.25.', 'Φ(1.25) − Φ(−1) = 0.8944 − (1 − 0.8413) = 0.8944 − 0.1587 = <b>0.7357</b>.') +
        E('The masses of bags of flour are normally distributed with mean 1005 g and standard deviation 4 g. Find the probability that a bag has mass less than 1000 g. In a batch of 500 bags, how many would you expect to be under 1000 g?', 'z = ' + f('1000 − 1005', '4') + ' = −1.25. P(Z &lt; −1.25) = 1 − 0.8944 = <b>0.1056</b>.', 'Expected number = 500 × 0.1056 = <b>about 53 bags</b>.') +
        TP('Draw a sketch for every normal question. It shows whether your answer should be more or less than 0.5, which catches most errors with 1 − Φ(z).') +
        TR('N(50, 64) means the variance is 64, so the standard deviation is 8. Dividing by 64 instead of 8 is a very common mistake.')),

      S('S1.6.2 Finding values, means and standard deviations', [
        'To find x from a probability, work <b>backwards</b>: find z from the table, then x = μ + zσ.',
        'Use the <b>percentage points table</b> for common probabilities: P(Z &gt; z) = 0.10 gives z = 1.2816; 0.05 gives 1.6449; 0.025 gives 1.9600; 0.01 gives 2.3263.',
        'If the value is <b>below the mean</b> (probability less than 0.5 to its left), z is <b>negative</b>.',
        'To find an unknown μ or σ: write ' + f('x − μ', 'σ') + ' = z and solve.',
        'If both μ and σ are unknown, two probabilities give two <b>simultaneous equations</b>.'
      ],
        E('X ~ N(50, 8²). Find the value of a such that P(X &lt; a) = 0.9.', 'P(Z &gt; z) = 0.10 gives z = 1.2816.', 'a = 50 + 1.2816 × 8 = <b>60.3</b> (3 s.f.).') +
        E('X ~ N(20, σ²) and P(X &gt; 26) = 0.1151. Find σ.', 'P(X &lt; 26) = 0.8849, and Φ(1.20) = 0.8849, so z = 1.20.', f('26 − 20', 'σ') + ' = 1.20, so <b>σ = 5</b>.') +
        E('X ~ N(μ, σ²). Given that P(X &lt; 35) = 0.975 and P(X &lt; 20) = 0.10, find μ and σ.', '35 is above the mean: ' + f('35 − μ', 'σ') + ' = 1.96, so μ + 1.96σ = 35.', '20 is below the mean: ' + f('20 − μ', 'σ') + ' = −1.2816, so μ − 1.2816σ = 20.', 'Subtract: 3.2416σ = 15, so <b>σ = 4.63</b>.', 'μ = 20 + 1.2816 × 4.627 = <b>25.9</b>.') +
        E('The lengths of leaves are normally distributed with mean 12 cm. 20% of the leaves are longer than 14 cm. Find the standard deviation and the lower quartile of the lengths.', 'P(Z &lt; z) = 0.8 gives z = 0.8416. ' + f('14 − 12', 'σ') + ' = 0.8416, so <b>σ = 2.38 cm</b>.', 'Lower quartile: P(Z &lt; z) = 0.25 gives z = −0.6745 (since P(Z &gt; 0.6745) = 0.25).', 'Q<sub>1</sub> = 12 − 0.6745 × 2.376 = <b>10.4 cm</b>.') +
        TP('Use the percentage points table whenever the probability is one of those listed (0.5, 0.4, 0.3, 0.2, 0.15, 0.1, 0.05, 0.025, 0.01, 0.005 …). It gives z to 4 decimal places and the examiners expect this accuracy.') +
        TR('Forgetting the negative sign for a value below the mean gives a negative standard deviation or a mean on the wrong side. Check with a sketch.'))
    ] },

    { g: 'S2 · WST02', n: 'The Binomial and Poisson distributions', s: [
      S('S2.1.1 The binomial distribution', [
        'X ~ <b>B(n, p)</b> counts the number of successes in n trials.',
        'Conditions: a <b>fixed number</b> of trials; each trial has <b>two outcomes</b> (success or failure); the probability of success p is <b>constant</b>; the trials are <b>independent</b>.',
        '<b>P(X = r) = <sup>n</sup>C<sub>r</sub> p<sup>r</sup>(1 − p)<sup>n−r</sup></b>.',
        '<b>Mean = np</b>, <b>variance = np(1 − p)</b>.',
        'The tables give the <b>cumulative</b> probability P(X ≤ x). P(X ≥ x) = 1 − P(X ≤ x − 1); P(X = x) = P(X ≤ x) − P(X ≤ x − 1).',
        'The tables stop at p = 0.5. For p &gt; 0.5, count <b>failures</b>: Y = n − X ~ B(n, 1 − p).'
      ],
        H('Changing inequalities to “≤” form') + '<table><tr><th>Wanted</th><th>Use</th></tr><tr><td>P(X &lt; 5)</td><td>P(X ≤ 4)</td></tr><tr><td>P(X ≥ 5)</td><td>1 − P(X ≤ 4)</td></tr><tr><td>P(X &gt; 5)</td><td>1 − P(X ≤ 5)</td></tr><tr><td>P(3 ≤ X ≤ 7)</td><td>P(X ≤ 7) − P(X ≤ 2)</td></tr></table>' +
        E('X ~ B(10, 0.3). Find P(X = 3), P(X ≤ 2) and P(X ≥ 4). State the mean and variance.', 'P(X = 3) = <sup>10</sup>C<sub>3</sub>(0.3)³(0.7)<sup>7</sup> = 120 × 0.027 × 0.08235 = <b>0.2668</b>.', 'From tables: P(X ≤ 2) = <b>0.3828</b>.', 'P(X ≥ 4) = 1 − P(X ≤ 3) = 1 − 0.6496 = <b>0.3504</b>.', 'Mean = 10 × 0.3 = <b>3</b>. Variance = 10 × 0.3 × 0.7 = <b>2.1</b>.') +
        E('A basketball player scores with 70% of her shots. She takes 20 shots. Find the probability that she scores at least 15 times.', 'X ~ B(20, 0.7). Let Y be the number of misses: Y ~ B(20, 0.3).', 'X ≥ 15 is the same as Y ≤ 5. P(Y ≤ 5) = <b>0.4164</b>.') +
        E('A seed germinates with probability 0.2. Find the smallest number of seeds that must be planted so that the probability of at least one germinating is more than 0.95.', 'P(at least one) = 1 − 0.8<sup>n</sup> &gt; 0.95, so 0.8<sup>n</sup> &lt; 0.05.', 'n &gt; ' + f('log 0.05', 'log 0.8') + ' = 13.4 (the sign reverses because log 0.8 is negative).', 'The smallest number is <b>n = 14</b>.') +
        E('X ~ B(n, p) has mean 6 and variance 4.2. Find n and p.', 'np = 6 and np(1 − p) = 4.2. Divide: 1 − p = 0.7, so <b>p = 0.3</b> and <b>n = 20</b>.') +
        TP('When asked why a binomial model is suitable, state the conditions <b>in context</b>, for example “each seed either germinates or does not, and seeds germinate independently with the same probability 0.2”.') +
        TR('“At least 4” means X ≥ 4 = 1 − P(X ≤ 3), not 1 − P(X ≤ 4). Write the inequality in symbols first.')),

      S('S2.1.2 The Poisson distribution', [
        'X ~ <b>Po(λ)</b> counts events occurring in a fixed interval of time or space.',
        'Conditions: events occur <b>singly</b>, <b>independently</b>, at random and at a <b>constant average rate</b>.',
        '<b>P(X = r) = ' + f('e<sup>−λ</sup>λ<sup>r</sup>', 'r!') + '</b>, for r = 0, 1, 2, …',
        '<b>Mean = λ and variance = λ</b>. If the sample mean and variance are close, a Poisson model may be suitable.',
        'The parameter is <b>proportional to the interval</b>: 1.5 per hour means Po(6) for 4 hours.',
        'If X ~ Po(λ) and Y ~ Po(μ) are independent, then X + Y ~ Po(λ + μ).',
        '<b>Approximation</b>: B(n, p) ≈ Po(np) when n is large and p is small.'
      ],
        E('X ~ Po(3.5). Find P(X = 2), P(X ≤ 4) and P(X ≥ 3).', 'P(X = 2) = ' + f('e<sup>−3.5</sup> × 3.5²', '2!') + ' = 0.0302 × 6.125 = <b>0.1850</b>.', 'From tables: P(X ≤ 4) = <b>0.7254</b>.', 'P(X ≥ 3) = 1 − P(X ≤ 2) = 1 − 0.3208 = <b>0.6792</b>.') +
        E('Calls arrive at a call centre at an average rate of 1.5 per hour. Find the probability of more than 8 calls in a 4-hour period.', 'In 4 hours the mean is 6, so X ~ Po(6).', 'P(X &gt; 8) = 1 − P(X ≤ 8) = 1 − 0.8472 = <b>0.1528</b>.') +
        E('A factory makes items of which 2% are faulty. A box contains 200 items. Use a suitable approximation to find the probability that the box contains at most 2 faulty items.', 'X ~ B(200, 0.02). n is large and p is small, so X ≈ Po(200 × 0.02) = Po(4).', 'P(X ≤ 2) = <b>0.2381</b>.') +
        E('The number of cars passing a point in a minute has mean 2.4, and the number of lorries has mean 0.6, independently. Find the probability that exactly 3 vehicles pass in one minute.', 'Total ~ Po(2.4 + 0.6) = Po(3).', 'P(T = 3) = ' + f('e<sup>−3</sup> × 3³', '3!') + ' = 0.0498 × 4.5 = <b>0.2240</b>.') +
        E('Over 100 days the number of accidents per day has mean 1.3 and variance 1.25. Comment on whether a Poisson model is suitable.', 'For a Poisson distribution the mean and variance are equal. Here 1.3 and 1.25 are close, so <b>a Poisson model is suitable</b> (assuming accidents happen independently and at a constant rate).') +
        TP('Before calculating, write down the distribution with its new parameter for the interval in the question: “X = number in 4 hours, X ~ Po(6)”.') +
        TR('Do not use Po(1.5) for a 4-hour interval. Always scale λ to match the length of the interval asked about.'))
    ] },

    { g: 'S2 · WST02', n: 'Continuous random variables', s: [
      S('S2.2.1 Probability density functions and cumulative distribution functions', [
        'A continuous random variable X has a <b>probability density function</b> f(x), with f(x) ≥ 0.',
        '<b>Total area = 1</b>: the integral of f(x) over all x equals 1.',
        '<b>P(a &lt; X &lt; b) = the integral of f(x) from a to b</b>. P(X = a) = 0.',
        '<b>Cumulative distribution function</b>: F(x) = P(X ≤ x) = the integral of f(t) from the lowest value up to x.',
        '<b>f(x) = F′(x)</b>: differentiate the cdf to get the pdf.',
        'F is 0 below the range and 1 above it. For a pdf in several pieces, F must join up continuously.'
      ],
        figPdf +
        E('X has pdf f(x) = kx(4 − x) for 0 ≤ x ≤ 4 and 0 otherwise. Find k and P(X &lt; 1).', 'Integral of k(4x − x²) from 0 to 4 = k[2x² − ' + f('1', '3') + 'x³] = k(32 − ' + f('64', '3') + ') = ' + f('32k', '3') + ' = 1, so <b>k = ' + f('3', '32') + '</b>.', 'P(X &lt; 1) = ' + f('3', '32') + '[2x² − ' + f('1', '3') + 'x³] from 0 to 1 = ' + f('3', '32') + ' × ' + f('5', '3') + ' = <b>' + f('5', '32') + '</b> = 0.156.') +
        E('Find the cumulative distribution function of X in the previous example.', 'For 0 ≤ x ≤ 4: F(x) = ' + f('3', '32') + '(2x² − ' + f('1', '3') + 'x³) = ' + f('6x² − x³', '32') + '.', '<b>F(x) = 0 for x &lt; 0; F(x) = ' + f('6x² − x³', '32') + ' for 0 ≤ x ≤ 4; F(x) = 1 for x &gt; 4.</b>', 'Check: F(4) = ' + f('96 − 64', '32') + ' = 1. Correct.') +
        E('X has cdf F(x) = ' + f('x³ − 1', '7') + ' for 1 ≤ x ≤ 2 (0 below, 1 above). Find the pdf and P(X &gt; 1.5).', 'f(x) = F′(x) = <b>' + f('3x²', '7') + '</b> for 1 ≤ x ≤ 2, and 0 otherwise.', 'P(X &gt; 1.5) = 1 − F(1.5) = 1 − ' + f('3.375 − 1', '7') + ' = 1 − 0.3393 = <b>0.661</b>.') +
        E('X has pdf f(x) = ½x for 0 ≤ x &lt; 1, f(x) = ½ for 1 ≤ x ≤ 2.5, and 0 otherwise. Find F(x) and the median of X.', 'For 0 ≤ x &lt; 1: F(x) = integral of ½t from 0 to x = ¼x². So F(1) = ¼.', 'For 1 ≤ x ≤ 2.5: F(x) = ¼ + integral of ½ from 1 to x = ¼ + ½(x − 1) = ½x − ¼.', '<b>F(x) = 0 for x &lt; 0; ¼x² for 0 ≤ x &lt; 1; ½x − ¼ for 1 ≤ x ≤ 2.5; 1 for x &gt; 2.5.</b> Check: F(2.5) = 1.25 − 0.25 = 1. Correct.', 'Median: F(1) = ¼ is less than ½, so the median is in the second piece: ½m − ¼ = ½, so <b>m = 1.5</b>.') +
        TP('Always check that F at the top of the range equals 1 and that the pieces agree where they join. This quickly exposes errors in integration.') +
        TR('When finding F for the second piece of a pdf, you must add the probability from the earlier pieces. F is the total area up to x, not just the area in the current piece.')),

      S('S2.2.2 Mean, variance, median, quartiles and mode', [
        '<b>E(X) = the integral of xf(x) dx</b> over the range.',
        '<b>E(X²) = the integral of x²f(x) dx</b>, and <b>Var(X) = E(X²) − [E(X)]²</b>.',
        'E(aX + b) = aE(X) + b and Var(aX + b) = a²Var(X), as for discrete variables.',
        '<b>Median</b> m: F(m) = 0.5. <b>Quartiles</b>: F(Q<sub>1</sub>) = 0.25, F(Q<sub>3</sub>) = 0.75. Percentiles are found in the same way.',
        '<b>Mode</b>: the value of x where f(x) is greatest. Use a sketch, or differentiate f(x) if it has a turning point in the range.',
        'Skewness can be judged from the sketch or by comparing mean, median and mode.'
      ],
        E('X has pdf f(x) = ' + f('3', '32') + 'x(4 − x) for 0 ≤ x ≤ 4. Find E(X), Var(X) and the mode.', 'The pdf is symmetrical about x = 2, so <b>E(X) = 2</b> and the <b>mode is 2</b>.', 'E(X²) = ' + f('3', '32') + ' × integral of (4x³ − x<sup>4</sup>) from 0 to 4 = ' + f('3', '32') + '[x<sup>4</sup> − ' + f('1', '5') + 'x<sup>5</sup>] = ' + f('3', '32') + '(256 − 204.8) = 4.8.', 'Var(X) = 4.8 − 2² = <b>0.8</b>.') +
        E('X has pdf f(x) = ' + f('2x', '9') + ' for 0 ≤ x ≤ 3. Find the mean, variance, median, quartiles and mode.', 'E(X) = integral of ' + f('2x²', '9') + ' from 0 to 3 = [' + f('2x³', '27') + '] = <b>2</b>.', 'E(X²) = integral of ' + f('2x³', '9') + ' = [' + f('x<sup>4</sup>', '18') + '] = 4.5. Var(X) = 4.5 − 4 = <b>0.5</b>.', 'F(x) = ' + f('x²', '9') + '. Median: ' + f('m²', '9') + ' = 0.5, so m = √4.5 = <b>2.12</b>.', 'Q<sub>1</sub> = √2.25 = <b>1.5</b>. Q<sub>3</sub> = √6.75 = <b>2.60</b>.', 'f(x) increases through the range, so the mode is at the end: <b>mode = 3</b>.') +
        E('Describe the skewness of the distribution in the previous example.', 'Mean (2) &lt; median (2.12) &lt; mode (3), so the distribution has <b>negative skew</b>. The sketch of f(x) confirms this: the tail is on the left.') +
        E('X has pdf f(x) = ' + f('3', '4') + '(x² − 2x + 2) for 0 ≤ x ≤ 1, and 0 otherwise. Verify that the total area is 1 and find the mode.', 'Integral from 0 to 1 = ' + f('3', '4') + '[' + f('1', '3') + 'x³ − x² + 2x] = ' + f('3', '4') + ' × ' + f('4', '3') + ' = 1. Correct.', 'f′(x) = ' + f('3', '4') + '(2x − 2), which is negative for 0 ≤ x &lt; 1, so f is decreasing. The greatest value is at the left end: <b>mode = 0</b>.') +
        TP('To find the median of a piecewise distribution, first work out F at the joining point to see which piece contains 0.5.') +
        TR('The mode is not found by solving f(x) = 0 or F(x) = 0.5. It is where the pdf is highest, which may be at an end of the range.'))
    ] },

    { g: 'S2 · WST02', n: 'Continuous distributions', s: [
      S('S2.3.1 The continuous uniform (rectangular) distribution', [
        'X ~ <b>U[a, b]</b> has constant pdf f(x) = ' + f('1', 'b − a') + ' for a ≤ x ≤ b, and 0 otherwise.',
        '<b>E(X) = ' + f('a + b', '2') + '</b> and <b>Var(X) = ' + f('(b − a)²', '12') + '</b>.',
        'Cdf: F(x) = ' + f('x − a', 'b − a') + ' for a ≤ x ≤ b.',
        'Probability = ' + f('length of interval', 'b − a') + ', because the graph is a rectangle.',
        'Typical uses: rounding errors, waiting times when arrival is at a random moment, the position of a random cut.'
      ],
        H('Deriving the mean and variance') + p('E(X) = integral of ' + f('x', 'b − a') + ' from a to b = ' + f('b² − a²', '2(b − a)') + ' = ' + f('a + b', '2') + '. E(X²) = ' + f('b³ − a³', '3(b − a)') + ' = ' + f('a² + ab + b²', '3') + '. Subtracting the square of the mean gives ' + f('(b − a)²', '12') + '. You may be asked to prove these results by integration.') +
        E('X ~ U[2, 10]. Find E(X), Var(X) and P(3 &lt; X &lt; 7.5).', 'E(X) = ' + f('2 + 10', '2') + ' = <b>6</b>. Var(X) = ' + f('8²', '12') + ' = <b>5.33</b>.', 'P(3 &lt; X &lt; 7.5) = ' + f('7.5 − 3', '8') + ' = <b>0.5625</b>.') +
        E('Lengths are measured to the nearest centimetre. The rounding error E cm is modelled as U[−0.5, 0.5]. Find P(|E| &lt; 0.2) and the standard deviation of E.', 'P(−0.2 &lt; E &lt; 0.2) = ' + f('0.4', '1') + ' = <b>0.4</b>.', 'Var(E) = ' + f('1²', '12') + ', so the standard deviation is ' + f('1', '√12') + ' = <b>0.289 cm</b>.') +
        E('Buses arrive at a stop exactly every 12 minutes. A passenger arrives at a random time. Find the probability that she waits more than 9 minutes, and the mean waiting time. Given that she has already waited 6 minutes, find the probability that she waits at least 3 more minutes.', 'Waiting time T ~ U[0, 12]. P(T &gt; 9) = ' + f('3', '12') + ' = <b>0.25</b>. Mean = <b>6 minutes</b>.', 'P(T &gt; 9 | T &gt; 6) = ' + f('P(T &gt; 9)', 'P(T &gt; 6)') + ' = ' + f('0.25', '0.5') + ' = <b>0.5</b>.') +
        E('X ~ U[a, b] has mean 7 and variance 3. Find a and b.', 'a + b = 14 and (b − a)² = 36, so b − a = 6.', '<b>a = 4 and b = 10</b>.') +
        TP('Sketch the rectangle and shade the region. Most uniform distribution probabilities are then simple fractions of the base.') +
        TR('The variance uses (b − a)², divided by 12. Do not confuse it with the discrete uniform formula from S1, (n² − 1)/12.')),

      S('S2.3.2 Approximations with the normal distribution', [
        '<b>B(n, p) ≈ N(np, np(1 − p))</b> when n is <b>large</b> and p is <b>close to 0.5</b> (as a guide, np and n(1 − p) both greater than 5).',
        '<b>Po(λ) ≈ N(λ, λ)</b> when λ is <b>large</b> (as a guide, λ &gt; 10).',
        'A <b>continuity correction</b> is needed because a discrete variable is being approximated by a continuous one.',
        'P(X ≤ 30) → P(Y &lt; 30.5); P(X &lt; 30) → P(Y &lt; 29.5); P(X ≥ 30) → P(Y &gt; 29.5); P(X &gt; 30) → P(Y &gt; 30.5); P(X = 30) → P(29.5 &lt; Y &lt; 30.5).',
        'Choosing an approximation for B(n, p): n large and p small → Poisson; n large and p near 0.5 → normal.'
      ],
        H('The continuity correction') + p('The discrete value 30 is represented by the interval from 29.5 to 30.5 on the continuous scale. First write the probability with ≤ or ≥ so that you know whether 30 itself is included, then move half a unit in the direction that includes or excludes it correctly.') +
        E('X ~ B(100, 0.4). Use a normal approximation to find P(X ≥ 45).', 'np = 40 and np(1 − p) = 24, so Y ~ N(40, 24).', 'P(X ≥ 45) ≈ P(Y &gt; 44.5). z = ' + f('44.5 − 40', '√24') + ' = 0.92.', '1 − Φ(0.92) = 1 − 0.8212 = <b>0.1788</b>.') +
        E('X ~ Po(25). Use a normal approximation to find P(X ≤ 30) and P(X = 20).', 'Y ~ N(25, 25), standard deviation 5.', 'P(X ≤ 30) ≈ P(Y &lt; 30.5): z = ' + f('5.5', '5') + ' = 1.1, so the probability is Φ(1.1) = <b>0.8643</b>.', 'P(X = 20) ≈ P(19.5 &lt; Y &lt; 20.5): z = −1.1 and −0.9. Φ(1.1) − Φ(0.9) = 0.8643 − 0.8159 = <b>0.0484</b>.') +
        E('A website receives on average 3 orders per minute. Find, using a suitable approximation, the probability of more than 200 orders in an hour.', 'In one hour X ~ Po(180), approximated by Y ~ N(180, 180).', 'P(X &gt; 200) = P(X ≥ 201) ≈ P(Y &gt; 200.5). z = ' + f('20.5', '√180') + ' = 1.53.', '1 − Φ(1.53) = 1 − 0.9370 = <b>0.0630</b>.') +
        E('State, with a reason, a suitable approximation for (a) B(500, 0.01), (b) B(80, 0.45).', '(a) n is large and p is small: <b>Po(5)</b>.', '(b) n is large and p is close to 0.5: <b>N(36, 19.8)</b>.') +
        TP('State the approximating distribution with its parameters and the reason it is valid. These statements carry marks before any calculation.') +
        TR('The second parameter of N(μ, σ²) is the variance. For B(100, 0.4) the standard deviation is √24, not 24. And do not forget the continuity correction.'))
    ] },

    { g: 'S2 · WST02', n: 'Hypothesis tests', s: [
      S('S2.4.1 Populations, samples and sampling distributions', [
        'A <b>population</b> is the whole set of items of interest. A <b>census</b> observes every member; a <b>sample</b> is a selection.',
        '<b>Sampling units</b> are the individual members; the <b>sampling frame</b> is the list of all sampling units.',
        'Census: completely accurate, but slow, expensive and impossible if testing destroys the item. Sample: quicker and cheaper, but may not be representative.',
        'A <b>statistic</b> is a quantity calculated <b>only from the sample values</b>. It contains <b>no unknown parameters</b>.',
        'The <b>sampling distribution</b> of a statistic lists all its possible values with their probabilities.',
        'A <b>simple random sample</b> of size n: every possible sample of size n is equally likely.'
      ],
        E('X<sub>1</sub>, X<sub>2</sub>, …, X<sub>n</sub> is a random sample from a population with unknown mean μ. State which of these are statistics: (a) ' + f('ΣX<sub>i</sub>', 'n') + ', (b) ΣX<sub>i</sub> − nμ, (c) the largest value in the sample.', '(a) Yes: it uses only the sample values.', '(b) No: it contains the unknown parameter μ.', '(c) Yes. <b>(a) and (c) are statistics.</b>') +
        E('A large bag contains counters, 60% marked with the number 1 and 40% marked 2. A random sample of 2 counters is taken. Find the sampling distribution of the sample mean.', 'Possible samples: (1, 1) with probability 0.6² = 0.36; (1, 2) or (2, 1) with probability 2 × 0.6 × 0.4 = 0.48; (2, 2) with probability 0.4² = 0.16.', '<table><tr><th>Sample mean</th><td>1</td><td>1.5</td><td>2</td></tr><tr><th>Probability</th><td>0.36</td><td>0.48</td><td>0.16</td></tr></table>') +
        E('A random sample of 3 counters is taken from the same bag. Find the sampling distribution of the sample median.', 'The median is 1 if at least two of the three counters are 1s: 0.6³ + 3 × 0.6² × 0.4 = 0.216 + 0.432 = 0.648.', 'Otherwise the median is 2: probability 1 − 0.648 = 0.352.', '<b>P(median = 1) = 0.648, P(median = 2) = 0.352.</b>') +
        E('A factory tests the lifetime of its batteries. Explain why a census is not used, and suggest a sampling frame.', 'Testing a battery’s lifetime destroys it, so a census would leave no batteries to sell. <b>A sample must be used.</b>', 'A suitable sampling frame is the <b>list of serial numbers</b> of all batteries produced in the period.') +
        TP('For a sampling distribution, list every possible sample with its probability first (remember the different orders), then combine those that give the same value of the statistic.') +
        TR('In a “large” population the probabilities do not change between selections, so the choices are treated as independent. Do not reduce the probabilities as if sampling without replacement.')),

      S('S2.4.2 Hypothesis tests for a binomial proportion', [
        'The <b>null hypothesis H<sub>0</sub></b> gives a specific value of the parameter: H<sub>0</sub>: p = 0.3. It is assumed true during the test.',
        'The <b>alternative hypothesis H<sub>1</sub></b>: p &gt; 0.3 or p &lt; 0.3 (<b>one-tailed</b>) or p ≠ 0.3 (<b>two-tailed</b>).',
        'The <b>significance level</b> is the probability of rejecting H<sub>0</sub> when it is in fact true (for example 5%).',
        'Method 1: calculate the probability of a result <b>as extreme or more extreme</b> than the one observed. If it is less than the significance level, <b>reject H<sub>0</sub></b>.',
        'Method 2: find the <b>critical region</b>, the set of values that lead to rejection. The <b>critical value</b> is its boundary.',
        'For a <b>two-tailed</b> test, use <b>half</b> the significance level in each tail.',
        'The <b>actual significance level</b> is the true probability of the critical region.'
      ],
        figCR + H('Writing the conclusion') + p('State whether H<sub>0</sub> is rejected, then give a sentence in context that mentions the evidence: “There is evidence, at the 5% level, that the proportion of … has increased.” If H<sub>0</sub> is not rejected, say there is insufficient evidence. Never say that H<sub>0</sub> has been proved.') +
        E('A seed company claims that 30% of its seeds produce red flowers. A gardener believes the proportion is higher. She plants 20 seeds and 10 produce red flowers. Test her belief at the 5% significance level.', 'X = number of red flowers, X ~ B(20, p). H<sub>0</sub>: p = 0.3, H<sub>1</sub>: p &gt; 0.3.', 'Under H<sub>0</sub>: P(X ≥ 10) = 1 − P(X ≤ 9) = 1 − 0.9520 = 0.0480.', '0.0480 &lt; 0.05, so <b>reject H<sub>0</sub></b>. There is evidence at the 5% level that more than 30% of the seeds produce red flowers.') +
        E('Find the critical region for the test above and state the actual significance level.', 'P(X ≥ 9) = 1 − 0.8867 = 0.1133 (too big). P(X ≥ 10) = 0.0480 (less than 0.05).', 'Critical region: <b>X ≥ 10</b>. Actual significance level = <b>0.0480 (4.8%)</b>.') +
        E('A coin is thrown 20 times. Find the critical region for a two-tailed test of H<sub>0</sub>: p = 0.5 against H<sub>1</sub>: p ≠ 0.5 at the 5% level, where the probability in each tail is as close as possible to but not more than 2.5%.', 'X ~ B(20, 0.5). Lower tail: P(X ≤ 5) = 0.0207, P(X ≤ 6) = 0.0577. So X ≤ 5.', 'Upper tail: by symmetry P(X ≥ 15) = 0.0207. So X ≥ 15.', 'Critical region: <b>X ≤ 5 or X ≥ 15</b>. Actual significance level = 0.0207 + 0.0207 = <b>0.0414</b>.') +
        E('A drug is known to cure 40% of patients. A cheaper drug is tested on 25 patients and cures 5. Test at the 5% level whether the cheaper drug has a lower cure rate.', 'X ~ B(25, p). H<sub>0</sub>: p = 0.4, H<sub>1</sub>: p &lt; 0.4.', 'P(X ≤ 5) = 0.0294 &lt; 0.05, so <b>reject H<sub>0</sub></b>. There is evidence that the cheaper drug cures a smaller proportion of patients.') +
        TP('Read carefully how the question defines the critical region for a two-tailed test: “as close as possible to 2.5%” may allow a tail slightly above 2.5%, while “not more than 2.5%” does not.') +
        TR('The probability to calculate is P(X ≥ 10), not P(X = 10). A test always uses the tail: the observed value and everything more extreme.')),

      S('S2.4.3 Hypothesis tests for the mean of a Poisson distribution', [
        'The hypotheses are about the rate: H<sub>0</sub>: λ = 4, H<sub>1</sub>: λ &gt; 4, λ &lt; 4 or λ ≠ 4.',
        '<b>Scale λ</b> to match the interval over which the observation was made.',
        'Under H<sub>0</sub> the test statistic X ~ Po(λ). Find the tail probability or the critical region from the Poisson tables.',
        'If λ is large (or n is large for a binomial), use a <b>normal approximation</b> with a continuity correction to carry out the test.',
        'Conclusion: compare with the significance level, state whether H<sub>0</sub> is rejected, and write a sentence in context.'
      ],
        E('The number of breakdowns of a machine has averaged 4 per week. After a change in materials there are 9 breakdowns in one week. Test at the 5% level whether the rate has increased.', 'X ~ Po(λ). H<sub>0</sub>: λ = 4, H<sub>1</sub>: λ &gt; 4.', 'P(X ≥ 9) = 1 − P(X ≤ 8) = 1 − 0.9786 = 0.0214.', '0.0214 &lt; 0.05, so <b>reject H<sub>0</sub></b>. There is evidence that the rate of breakdowns has increased.') +
        E('Find the critical region for the test above.', 'P(X ≥ 8) = 1 − 0.9489 = 0.0511 (more than 0.05). P(X ≥ 9) = 0.0214.', 'Critical region: <b>X ≥ 9</b>, with actual significance level 2.14%.') +
        E('Faults in cloth occur at a rate of 2.5 per 10 metres. After a machine is serviced, a 40 metre length has 4 faults. Test at the 5% level whether the rate of faults has decreased.', 'For 40 m under H<sub>0</sub> the mean is 10. H<sub>0</sub>: λ = 10, H<sub>1</sub>: λ &lt; 10, with X ~ Po(10).', 'P(X ≤ 4) = 0.0293 &lt; 0.05, so <b>reject H<sub>0</sub></b>. There is evidence that the rate of faults has decreased.') +
        E('X ~ Po(8) under H<sub>0</sub>. Find the critical region for a two-tailed test at the 5% level with at most 2.5% in each tail.', 'Lower: P(X ≤ 2) = 0.0138, P(X ≤ 3) = 0.0424. So X ≤ 2.', 'Upper: P(X ≥ 14) = 1 − 0.9658 = 0.0342; P(X ≥ 15) = 1 − 0.9827 = 0.0173. So X ≥ 15.', 'Critical region: <b>X ≤ 2 or X ≥ 15</b>. Actual significance level = 0.0138 + 0.0173 = <b>0.0311</b>.') +
        E('A shop sells on average 1.2 phones per hour. During a 50-hour sale it sells 75 phones. Use a normal approximation to test at the 5% level whether the rate of sales was higher during the sale.', 'Under H<sub>0</sub>: X ~ Po(60) ≈ N(60, 60). H<sub>0</sub>: λ = 60, H<sub>1</sub>: λ &gt; 60.', 'P(X ≥ 75) ≈ P(Y &gt; 74.5). z = ' + f('14.5', '√60') + ' = 1.87. 1 − Φ(1.87) = 1 − 0.9693 = 0.0307.', '0.0307 &lt; 0.05, so <b>reject H<sub>0</sub></b>: there is evidence that the rate of sales increased.') +
        TP('Define the random variable in words and state its distribution under H<sub>0</sub> before any calculation. This line is usually worth a mark.') +
        TR('Hypotheses are written with the parameter (λ or p), never with X or with the sample result. “H<sub>0</sub>: X = 4” is wrong.'))
    ] }
  ]);
})();
