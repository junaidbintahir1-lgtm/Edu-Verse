/* EduVerse — Edexcel IAL Accounting (YAC11) detailed notes, part 7. Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var tb = function () { var a = arguments, h = '<table>', i, cell = function (i) { return function (c) { return (i ? '<td>' : '<th>') + c + (i ? '</td>' : '</th>'); }; }; for (i = 0; i < a.length; i++) { h += '<tr>' + a[i].split('|').map(cell(i)).join('') + '</tr>'; } return h + '</table>'; };
  var K = function () { return '<ul>' + [].map.call(arguments, function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; };
  var bx = function (x, y, w, h, s, c, tc) { return R(x, y, w, h, c) + T(x + w / 2, y + h / 2 + 4, s, 'middle', tc); };
  var U2 = 'Unit 2 · WAC12';
  N.part('alevel_edx/edx_acct_yac11', 7, [
    { g: U2, n: 'Standard costing and variance analysis', s: [
      { t: '26.1 Standard costs and how they are set', b: K(
        `A <b>standard cost</b> is a planned cost per unit, set in advance under stated working conditions.`,
        `It combines a standard <b>quantity</b> (kg, hours) with a standard <b>price</b> (£ per kg, £ per hour).`,
        `A <b>variance</b> is the difference between a standard cost and the actual cost.`,
        `<b>Favourable (F)</b>: actual cost is lower than standard. <b>Adverse (A)</b>: actual cost is higher.`,
        `Types of standard: <b>ideal</b> (perfect conditions), <b>attainable</b> (efficient but realistic), <b>current</b>, <b>basic</b> (unchanged for years).`,
        `Standard costing is a control technique used with budgeting; it works best for repetitive, mass-produced items.`) +
        `<h4>The standard cost card</h4>` +
        tb('Standard cost of one unit of product Z|£', 'Direct materials: 4 kg at £5 per kg|20', 'Direct labour: 2 hours at £10 per hour|20', 'Standard prime cost|40') +
        `<p>Each element is set by the people who know it best. The purchasing manager estimates material prices, allowing for expected price rises and bulk discounts. Engineers specify the quantity of material, with an allowance for normal waste. Work study gives the labour time. The personnel department supplies wage rates.</p>` +
        `<h4>Which type of standard?</h4>` +
        tb('Type|Description|Effect on staff',
          'Ideal|No waste, no idle time, no breakdowns|Always produces adverse variances; demotivating',
          'Attainable|Achievable with efficient working; allows normal losses|Challenging but fair; best for motivation and control',
          'Current|Based on present conditions|Easy to meet; gives no push to improve',
          'Basic|Kept unchanged for long periods to show trends|Quickly out of date; poor for control') +
        `<p>Most firms use <b>attainable</b> standards. A variance then has a clear meaning: something was better or worse than reasonable efficient performance.</p>` +
        ex(`<p>A standard allows 4 kg of material per finished unit. The purchasing manager expects to pay £5.20 per kg but to receive a 5% bulk discount. Normal labour time is 1.8 hours, and an allowance of 10% of working time is added for rest and idle time. The wage rate is £10 per hour. Build the standard cost.</p><p>Material price = 5.20 × 0.95 = £4.94 per kg; materials = 4 × 4.94 = <b>£19.76</b>. Labour time = 1.8 ÷ 0.90 = 2 hours (so that 10% of the 2 hours is idle); labour = 2 × 10 = <b>£20.00</b>. Standard prime cost = <b>£39.76</b>.</p>`) +
        `<h4>Uses of standard costing</h4><ul><li><b>Control</b>: variances point to where costs are out of line.</li><li><b>Budgeting</b>: standards are the building blocks of budgets.</li><li><b>Pricing</b>: quotations can be based on standard cost plus profit.</li><li><b>Inventory valuation</b>: all units are valued at one standard cost, which simplifies records.</li><li><b>Motivation</b>: staff have clear targets.</li></ul>` +
        ex(`<p>Budgeted output is 1,000 units and actual output is 1,100 units. Using the standard cost card above, what should the actual output have cost?</p><p>Standard cost of actual production = 1,100 × 40 = <b>£44,000</b>. Variances are always measured against this flexed figure, not against the original budget of £40,000.</p>`) +
        tip(`<p>The first step in every variance question is to find the <b>standard quantity for the actual output</b>. Write it down before anything else.</p>`) +
        trap(`<p>A standard is a cost <b>per unit</b>. A budget is a total for a period. Do not use the two words as if they meant the same thing.</p>`) },
      { t: '26.2 Material variances', b: K(
        `<b>Material price variance</b> = (standard price − actual price) × actual quantity.`,
        `<b>Material usage variance</b> = (standard quantity for actual output − actual quantity) × standard price.`,
        `<b>Total material variance</b> = standard material cost of actual output − actual material cost = price variance + usage variance.`,
        `A positive answer is <b>favourable</b>; a negative answer is <b>adverse</b>.`,
        `Price is the responsibility of the buyer; usage is the responsibility of the production manager.`) +
        `<h4>Data</h4><p>Standard: 4 kg at £5 per kg for each unit. Actual output 1,100 units. Actual materials used: 4,600 kg costing £21,620 (£4.70 per kg).</p>` +
        ex(`<p>Calculate the material variances.</p><p>Standard quantity for actual output = 1,100 × 4 = 4,400 kg.</p>` +
          tb('Variance|Working|£', 'Price|(5.00 − 4.70) × 4,600|1,380 F', 'Usage|(4,400 − 4,600) × 5|1,000 A', 'Total|(4,400 × 5) − 21,620 = 22,000 − 21,620|380 F') +
          `<p>Check: 1,380 F − 1,000 A = <b>380 F</b>. Another way to find the price variance: 4,600 kg should cost 4,600 × 5 = £23,000; they did cost £21,620; difference £1,380 F.</p>`) +
        `<h4>Why each variance uses those figures</h4><p>The price variance is calculated on the <b>actual quantity</b> bought, because the buyer is responsible for the price of everything purchased. The usage variance is valued at the <b>standard price</b>, so that the production manager is not affected by price changes outside his or her control. This keeps the two responsibilities separate.</p>` +
        tb('Variance|Possible causes of favourable|Possible causes of adverse',
          'Price|Cheaper supplier found; bulk discount; lower quality bought; fall in market price|Price rise or inflation; rush orders at premium prices; better quality bought; loss of discount; adverse exchange rate',
          'Usage|Better quality material; skilled workers; new efficient machines; good supervision|Poor quality material causing waste; untrained workers; machine faults; theft; careless handling') +
        ex(`<p>Suggest one explanation that links the two material variances in the example.</p><p>The buyer paid 30p per kg less than standard (favourable price variance). If the cheaper material was of <b>lower quality</b>, more of it would be wasted in production, causing the adverse usage variance of 200 kg. The price saving of £1,380 was larger than the usage loss of £1,000, so overall the decision saved £380, provided product quality did not suffer.</p>`) +
        ex(`<p>Second example. Standard: 3 litres at £8 per litre. Output 500 units. Actual: 1,450 litres costing £12,180. Calculate the variances.</p><p>Actual price = 12,180 ÷ 1,450 = £8.40. Standard quantity = 1,500 litres. Price = (8 − 8.40) × 1,450 = <b>£580 A</b>. Usage = (1,500 − 1,450) × 8 = <b>£400 F</b>. Total = 12,000 − 12,180 = <b>£180 A</b>. Check: 580 A − 400 F = 180 A.</p>`) +
        tip(`<p>Write the formulas as "standard minus actual". Then a positive answer is favourable for every cost variance and you never have to think about the sign.</p>`) +
        trap(`<p>Do not use the budgeted output (1,000 units) to find the standard quantity. Always flex to the <b>actual output</b> (1,100 units).</p>`) },
      { t: '26.3 Labour variances', b: K(
        `<b>Labour rate variance</b> = (standard rate − actual rate) × actual hours.`,
        `<b>Labour efficiency variance</b> = (standard hours for actual output − actual hours) × standard rate.`,
        `<b>Total labour variance</b> = standard labour cost of actual output − actual labour cost = rate variance + efficiency variance.`,
        `The rate variance is like the material price variance; the efficiency variance is like the usage variance.`,
        `Rate is mainly the responsibility of personnel management; efficiency is the responsibility of production supervisors.`) +
        `<h4>Data</h4><p>Standard: 2 hours at £10 per hour for each unit. Actual output 1,100 units. Actual hours worked 2,050, costing £21,525 (£10.50 per hour).</p>` +
        ex(`<p>Calculate the labour variances.</p><p>Standard hours for actual output = 1,100 × 2 = 2,200 hours.</p>` +
          tb('Variance|Working|£', 'Rate|(10.00 − 10.50) × 2,050|1,025 A', 'Efficiency|(2,200 − 2,050) × 10|1,500 F', 'Total|(2,200 × 10) − 21,525 = 22,000 − 21,525|475 F') +
          `<p>Check: 1,500 F − 1,025 A = <b>475 F</b>.</p>`) +
        fig(400, 170, bx(130, 5, 140, 26, 'Total cost variance', 'g fill') + A(170, 31, 100, 55, 'd') + A(230, 31, 300, 55, 'd') + bx(40, 55, 120, 26, 'Materials', 'b') + bx(240, 55, 120, 26, 'Labour', 'b') + A(80, 81, 50, 110, 'd') + A(120, 81, 150, 110, 'd') + A(280, 81, 250, 110, 'd') + A(320, 81, 350, 110, 'd') + bx(5, 110, 90, 26, 'Price', 'd') + bx(105, 110, 90, 26, 'Usage', 'd') + bx(205, 110, 90, 26, 'Rate', 'd') + bx(305, 110, 90, 26, 'Efficiency', 'd') + T(50, 152, '1,380 F', 'middle', 'g') + T(150, 152, '1,000 A', 'middle', 'sm') + T(250, 152, '1,025 A', 'middle', 'sm') + T(350, 152, '1,500 F', 'middle', 'g'), 'The variance tree: each total splits into a price-type variance and a quantity-type variance.') +
        tb('Variance|Possible causes of favourable|Possible causes of adverse',
          'Rate|Lower-grade or trainee workers used; less overtime than planned|Wage rise; more overtime at premium rates; higher-grade workers used; bonus payments',
          'Efficiency|Skilled, motivated workers; better machines or materials; good supervision; bonus scheme|Untrained workers; poor materials; machine breakdowns; idle time; low morale') +
        ex(`<p>Explain a likely link between the two labour variances in the example.</p><p>Workers were paid 50p per hour above standard. This may be because <b>more skilled workers</b> were used, or a productivity bonus was paid. They worked faster, saving 150 hours. The extra pay cost £1,025 but the time saved was worth £1,500, a net gain of £475.</p>`) +
        ex(`<p>Second example. Standard: 1.5 hours at £12 per hour. Output 800 units. Actual: 1,280 hours costing £14,720. Calculate the variances.</p><p>Actual rate = 14,720 ÷ 1,280 = £11.50. Standard hours = 1,200. Rate = (12 − 11.50) × 1,280 = <b>£640 F</b>. Efficiency = (1,200 − 1,280) × 12 = <b>£960 A</b>. Total = 14,400 − 14,720 = <b>£320 A</b>. A possible story: cheaper, less experienced staff were used and they took longer.</p>`) +
        `<h4>Links across materials and labour</h4><p>Variances should not be read one at a time. Poor material (favourable price) can slow workers down (adverse efficiency). Skilled, expensive workers (adverse rate) may waste less material (favourable usage). A good answer looks for these connections.</p>` +
        tip(`<p>If the question gives total actual cost and hours, you do not need the actual rate: rate variance = (actual hours × standard rate) − actual cost.</p>`) +
        trap(`<p>The efficiency variance is valued at the <b>standard</b> rate, not the actual rate. Using £10.50 instead of £10 is a common error.</p>`) },
      { t: '26.4 Reconciling standard cost with actual cost', b: K(
        `A <b>reconciliation statement</b> starts with the standard cost of actual production and adjusts for each variance to reach actual cost.`,
        `<b>Adverse</b> variances are <b>added</b> to standard cost; <b>favourable</b> variances are <b>deducted</b>.`,
        `Standard cost of actual production = actual units × standard cost per unit.`,
        `If the statement reconciles <b>profit</b>, the signs reverse: favourable variances are added to budgeted profit.`,
        `Management by exception: only significant variances are investigated.`) +
        ex(`<p>Use the data from 26.2 and 26.3. Reconcile the standard cost of 1,100 units with the actual cost.</p>` +
          tb('|Favourable £|Adverse £|£', 'Standard cost of actual production (1,100 × £40)|||44,000', 'Material price variance|1,380||', 'Material usage variance||1,000|', 'Labour rate variance||1,025|', 'Labour efficiency variance|1,500||', 'Totals|2,880|2,025|', 'Net favourable variance|||(855)', 'Actual cost|||43,145') +
          `<p>Check: actual materials 21,620 + actual labour 21,525 = <b>43,145</b>. 44,000 − 855 = 43,145.</p>`) +
        `<h4>Which variances should be investigated?</h4><p>Investigation costs time and money. Managers consider: the <b>size</b> of the variance (many firms set a limit such as 5% of standard); whether it is part of a <b>trend</b>; whether it is <b>controllable</b>; and the likely cost of investigating compared with the benefit. A small favourable variance still deserves attention if it hides two large opposite variances.</p>` +
        ex(`<p>Express each variance in the example as a percentage of the relevant standard cost (£22,000 each for materials and labour). The firm investigates anything over 5%.</p><p>Material price 1,380 ÷ 22,000 = 6.3% F. Usage 1,000 ÷ 22,000 = 4.5% A. Labour rate 1,025 ÷ 22,000 = 4.7% A. Efficiency 1,500 ÷ 22,000 = 6.8% F. The <b>material price</b> and <b>labour efficiency</b> variances pass the 5% limit and are investigated, even though both are favourable: the standard may be out of date, or quality may be at risk.</p>`) +
        `<h4>From variance to action</h4>` +
        tb('Finding|Possible action',
          'Material price is permanently lower|Revise the standard; consider reducing the selling price',
          'Usage is adverse because of poor material|Return to the original supplier; tighten inspection of deliveries',
          'Rate is adverse because of overtime|Recruit staff; plan production more evenly',
          'Efficiency is adverse because of breakdowns|Improve maintenance; replace old machines') +
        ex(`<p>Budgeted profit for the period, flexed to 1,100 units, is £11,000. Using the cost variances above and no sales variances, find actual profit.</p><p>Net cost variance is £855 favourable, so costs were lower than standard. Actual profit = 11,000 + 855 = <b>£11,855</b>. In a profit reconciliation, favourable variances are added.</p>`) +
        tip(`<p>Use two columns, F and A, as in the table. Total each column and take the difference. It is tidy and shows the examiner every step.</p>`) +
        trap(`<p>In a <b>cost</b> reconciliation, a favourable variance reduces cost, so it is deducted. Students often add it because "favourable" sounds positive.</p>`) },
      { t: '26.5 Evaluating standard costing', b: K(
        `Advantages: clear targets, detailed control information, management by exception, easier budgeting and inventory valuation, cost awareness.`,
        `Disadvantages: costly to set up and keep up to date; standards become outdated; unsuitable for non-repetitive work.`,
        `Variances show <b>where</b> to look, not <b>why</b> a cost changed. Investigation is still needed.`,
        `Variances may be <b>interdependent</b>: a favourable one may cause an adverse one.`,
        `Pressure to avoid adverse variances can cause poor decisions, such as buying low-quality material.`) +
        `<h4>Advantages in more detail</h4><ul><li><b>Control</b>: each variance is linked to a responsible manager, so problems are located quickly.</li><li><b>Planning</b>: setting standards forces a careful study of methods, materials and times, which often finds savings even before production starts.</li><li><b>Motivation</b>: attainable targets, especially with bonuses, encourage efficiency.</li><li><b>Simplicity</b>: inventory, issues and cost of sales are all recorded at standard cost.</li></ul>` +
        `<h4>Disadvantages in more detail</h4><ul><li><b>Cost</b>: specialists are needed to set and revise standards.</li><li><b>Change</b>: with fast-changing prices or technology, standards are soon wrong and variances lose meaning.</li><li><b>Narrow focus</b>: the system measures cost, not quality, delivery times or customer satisfaction.</li><li><b>Behaviour</b>: managers may manipulate results, hold back improvements to keep standards easy, or blame each other for linked variances.</li><li><b>Modern production</b>: with automation, labour is a small, nearly fixed cost, so labour variances tell managers little.</li></ul>` +
        ex(`<p>"Standard costing would improve cost control in any business." Evaluate this statement for (i) a factory making one type of plastic bottle in large quantities and (ii) a firm of architects designing individual buildings.</p><p><b>Model answer.</b> (i) The bottle factory repeats the same operation millions of times. A standard quantity of plastic and machine time per bottle can be measured accurately, and small percentage variances are worth large sums, so detailed variance reports would repay their cost. Standards also simplify inventory valuation. The main risk is that plastic prices change often, so standards must be revised regularly. (ii) Each building design is different, so there is no repeated "unit" to set a standard for. Estimating hours for each job (job costing with a budget per project) is more suitable. Quality of design matters more than minimising hours, and pressure to meet time standards could harm it. <i>Judgement:</i> the statement is too broad. Standard costing is highly effective for repetitive mass production, but it is of little use for unique, creative work, where project budgets and non-financial measures control performance better.</p>`) +
        `<h4>Standard costing and budgetary control compared</h4>` +
        tb('|Standard costing|Budgetary control',
          'Level|Cost per unit of product|Totals for departments and the whole business',
          'Scope|Mainly production costs|All income, costs, assets and cash',
          'Variances|Split into price and quantity causes|Usually total differences per budget line',
          'Link|Standards are used to build production cost budgets|Budgets give the activity levels to which standards are applied') +
        ex(`<p>A manager receives a bonus when no adverse variances are reported. Explain two problems this may cause.</p><p>(1) The manager may press for <b>loose standards</b> that are easy to beat, so real inefficiency is hidden. (2) The manager may take actions that look good in the short term but damage the business, such as buying cheap material that harms product quality or delaying maintenance to save labour hours.</p>`) +
        tip(`<p>In an evaluation of standard costing, apply every point to the type of business in the question: mass production or one-off jobs, stable or changing prices.</p>`) +
        trap(`<p>Do not say that an adverse variance proves a manager performed badly. The standard may have been unrealistic, or the cause may lie in another department.</p>`) }
    ] },
    { g: U2, n: 'Project (investment) appraisal', s: [
      { t: '27.1 Investment decisions and the payback method', b: K(
        `<b>Capital investment appraisal</b> judges whether a long-term project is worth its cost.`,
        `Methods: payback, average (accounting) rate of return, net present value, internal rate of return.`,
        `Payback, NPV and IRR use <b>cash flows</b>, not profits. Depreciation is not a cash flow.`,
        `<b>Payback period</b>: the time taken for net cash inflows to repay the initial investment.`,
        `Part-year: years before recovery + ` + f('amount still to recover', 'cash inflow in the recovery year') + ` (× 12 for months).`,
        `Shorter payback = lower risk and better liquidity. Decision rule: accept if payback is within the firm's target period.`) +
        `<h4>The project used in this chapter</h4><p>Project Alpha: a machine costs £100,000, paid now ("year 0"). It has a life of 4 years and no residual value. Net cash inflows (receipts less cash running costs) are expected to be: year 1 £30,000; year 2 £40,000; year 3 £40,000; year 4 £30,000.</p>` +
        ex(`<p>Calculate the payback period for Project Alpha.</p>` +
          tb('Year|Net cash flow £|Cumulative £', '0|(100,000)|(100,000)', '1|30,000|(70,000)', '2|40,000|(30,000)', '3|40,000|10,000', '4|30,000|40,000') +
          `<p>After 2 years £30,000 is still to be recovered. Year 3 brings in £40,000. Payback = 2 + 30,000 ÷ 40,000 = <b>2.75 years</b> = 2 years 9 months (assuming cash arrives evenly during the year).</p>`) +
        fig(400, 215, AX(50, 110, 35, 385, 15, 205, 'year', 'cumulative cash £000') + P('M50 190 L125 166 L200 134 L275 102 L350 78', 'g') + D(50, 190, 'g') + D(125, 166, 'g') + D(200, 134, 'g') + D(275, 102, 'g') + D(350, 78, 'g') + D(256, 110, 'b') + T(240, 98, 'payback 2.75 years', 'end', 'b') + T(46, 194, '−100', 'end', 'sm') + T(356, 72, '+40', 'start', 'sm') + T(125, 124, '1', 'middle', 'sm') + T(200, 124, '2', 'middle', 'sm') + T(275, 124, '3', 'middle', 'sm') + T(350, 124, '4', 'middle', 'sm'), 'Cumulative cash flow of Project Alpha. Payback is where the line crosses zero.') +
        tb('Advantages of payback|Disadvantages of payback',
          'Simple to calculate and understand.|Ignores cash flows after the payback date, so ignores total profitability.',
          'Favours projects that return cash quickly: good for firms short of cash.|Ignores the time value of money (unless discounted payback is used).',
          'Earlier cash flows are more certain, so it reduces risk, especially with fast-changing technology.|The target period is arbitrary.',
          'Uses cash, which is objective.|May reject projects that are slow to start but very profitable.') +
        ex(`<p>Project Beta also costs £100,000 and returns £50,000 in each of years 1 and 2 and nothing afterwards. Compare with Alpha using payback and comment.</p><p>Beta pays back in exactly <b>2 years</b>, faster than Alpha (2.75 years), so payback prefers Beta. But Beta makes no surplus at all (inflows £100,000 = cost), while Alpha has a surplus of £40,000. This shows the main weakness of payback: it ignores what happens after the payback date.</p>`) +
        tip(`<p>Always show the cumulative column. Convert the fraction of a year to months (× 12) or days (× 365) if the question asks.</p>`) +
        trap(`<p>If the question gives <b>profits</b> after depreciation, add the depreciation back to get cash flows before calculating payback.</p>`) },
      { t: '27.2 Average rate of return', b: K(
        `<b>Average rate of return (ARR)</b>, also called accounting rate of return, uses <b>profit</b>, not cash.`,
        `Average annual profit = ` + f('total net cash inflows − total depreciation', 'life in years') + `.`,
        `ARR = ` + f('average annual profit', 'average investment') + ` × 100, where average investment = ` + f('initial cost + residual value', '2') + `.`,
        `Some questions define ARR on the <b>initial</b> investment instead: use the definition given and state your formula.`,
        `Decision rule: accept if ARR is above the firm's target return; choose the project with the higher ARR.`) +
        ex(`<p>Calculate the ARR of Project Alpha (cost £100,000, no residual value, inflows 30,000 + 40,000 + 40,000 + 30,000).</p><p>Total inflows = £140,000. Total depreciation = £100,000. Total profit = £40,000. Average annual profit = 40,000 ÷ 4 = <b>£10,000</b>.</p><p>Average investment = (100,000 + 0) ÷ 2 = £50,000. ARR = 10,000 ÷ 50,000 = <b>20%</b>.</p><p>On initial investment the figure would be 10,000 ÷ 100,000 = 10%.</p>`) +
        ex(`<p>Project Gamma costs £80,000 and has a residual value of £8,000 after 5 years. Net cash inflows are £22,000 a year. Calculate ARR on average investment.</p><p>Depreciation in total = 80,000 − 8,000 = £72,000. Total profit = 5 × 22,000 − 72,000 = £38,000. Average profit = £7,600. Average investment = (80,000 + 8,000) ÷ 2 = £44,000. ARR = 7,600 ÷ 44,000 = <b>17.3%</b>.</p>`) +
        `<h4>Why "average investment"?</h4><p>The money tied up in the asset falls over its life as it is depreciated, from the cost at the start to the residual value at the end. On average, about half-way between the two is invested. Dividing by the average gives a return that can be compared with the firm's ROCE.</p>` +
        tb('Advantages of ARR|Disadvantages of ARR',
          'Uses profit, which managers and shareholders understand; comparable with ROCE.|Profit depends on accounting policies such as the depreciation method.',
          'Takes account of the whole life of the project.|Ignores the timing of returns: £1 in year 5 counts the same as £1 in year 1.',
          'Simple to calculate.|Ignores the time value of money.',
          'Gives a percentage, easy to compare with a target.|A percentage ignores the size of the project; there are several definitions, which causes confusion.') +
        ex(`<p>A firm's target ARR is 18% on average investment. Should it accept Alpha (20%) and Gamma (17.3%)?</p><p>Alpha exceeds the target: <b>accept</b>. Gamma is below the target: <b>reject</b> on this method. Before a final decision the firm should also look at NPV, because ARR ignores timing.</p>`) +
        tip(`<p>Write out the formula you are using. Because definitions differ, the examiner needs to see which one you applied.</p>`) +
        trap(`<p>Do not put total cash inflows on top of the fraction. ARR uses profit: deduct depreciation and divide by the number of years first.</p>`) },
      { t: '27.3 Net present value', b: K(
        `<b>Time value of money</b>: £1 received today is worth more than £1 received in the future, because it can be invested to earn interest and because the future is uncertain.`,
        `<b>Discounting</b> converts future cash flows to their <b>present value</b> using a discount factor: ` + f('1', '(1 + r)<sup>n</sup>') + `.`,
        `The discount rate is the firm's <b>cost of capital</b>.`,
        `<b>Net present value (NPV)</b> = total present value of inflows − initial investment.`,
        `Decision rule: <b>accept if NPV is positive</b>; between projects choose the higher NPV.`,
        `Cash flows are assumed to arise at the <b>end</b> of each year; the initial cost is at year 0 with factor 1.000.`) +
        `<h4>Why discount?</h4><p>If money can earn 10% a year, £100 today grows to £110 in one year. So £110 due in one year is worth only £100 today. Its present value is 110 × 0.909 = £100. A project is worthwhile only if the present value of what it brings in is greater than what it costs.</p>` +
        ex(`<p>Calculate the NPV of Project Alpha at a cost of capital of 10%.</p>` +
          tb('Year|Cash flow £|Discount factor at 10%|Present value £', '0|(100,000)|1.000|(100,000)', '1|30,000|0.909|27,270', '2|40,000|0.826|33,040', '3|40,000|0.751|30,040', '4|30,000|0.683|20,490', 'Net present value|||10,840') +
          `<p>Total present value of inflows = 27,270 + 33,040 + 30,040 + 20,490 = £110,840. NPV = 110,840 − 100,000 = <b>+£10,840</b>. The project earns more than the 10% cost of capital and increases the wealth of the owners by about £10,840 in today's money. <b>Accept.</b></p>`) +
        ex(`<p>Project Gamma (cost £80,000; inflows £22,000 for 5 years; residual value £8,000 received at the end of year 5). Calculate NPV at 10%. The year 5 factor is 0.621.</p><p>Present value of years 1 to 4: 22,000 × (0.909 + 0.826 + 0.751 + 0.683) = 22,000 × 3.169 = £69,718. Year 5: (22,000 + 8,000) × 0.621 = £18,630. Total = £88,348. NPV = 88,348 − 80,000 = <b>+£8,348</b>. Accept on NPV, although it failed the ARR target in 27.2.</p>`) +
        `<h4>Discounted payback</h4><p>Payback can be calculated on the discounted cash flows. For Alpha the cumulative present values are 27,270; 60,310; 90,350; 110,840. Recovery happens in year 4: 3 + (100,000 − 90,350) ÷ 20,490 = <b>3.47 years</b>, longer than the simple payback of 2.75 years.</p>` +
        tb('Advantages of NPV|Disadvantages of NPV',
          'Takes account of the time value of money.|More complex; harder for non-specialists to understand.',
          'Uses all cash flows over the whole life.|The result depends on the discount rate, which is hard to choose.',
          'Gives a clear decision rule linked to shareholder wealth.|Cash flows far in the future are very uncertain estimates.',
          'Uses cash, not profit, so is not affected by accounting policies.|Gives an absolute figure, which does not show return per £ invested.') +
        tip(`<p>Discount factors are given in the examination. Set out the four-column table exactly as above and keep the year 0 row.</p>`) +
        trap(`<p>Do not discount the initial investment made at the start: its factor is 1.000. And include residual value as a cash inflow in the final year.</p>`) },
      { t: '27.4 Internal rate of return', b: K(
        `The <b>internal rate of return (IRR)</b> is the discount rate at which NPV = 0.`,
        `It is the true percentage return earned by the project.`,
        `Decision rule: <b>accept if IRR is greater than the cost of capital</b>.`,
        `Estimate by <b>interpolation</b> between a rate giving a positive NPV and a rate giving a negative NPV.`,
        `IRR ≈ lower rate + ` + f('NPV at lower rate', 'NPV at lower rate − NPV at higher rate') + ` × (higher rate − lower rate).`) +
        ex(`<p>Find the IRR of Project Alpha. At 10% the NPV is +£10,840. Try 16%, using factors 0.862, 0.743, 0.641, 0.552.</p>` +
          tb('Year|Cash flow £|Factor at 16%|Present value £', '0|(100,000)|1.000|(100,000)', '1|30,000|0.862|25,860', '2|40,000|0.743|29,720', '3|40,000|0.641|25,640', '4|30,000|0.552|16,560', 'NPV|||(2,220)') +
          `<p>Total inflows at 16% = 25,860 + 29,720 + 25,640 + 16,560 = 97,780; NPV = −£2,220.</p><p>IRR ≈ 10 + [10,840 ÷ (10,840 + 2,220)] × (16 − 10) = 10 + 0.830 × 6 = <b>15.0%</b> (to one decimal place).</p><p>The IRR of about 15% is above the 10% cost of capital, so the project is acceptable. It also shows a safety margin: the cost of capital could rise by 5 percentage points before the project became unprofitable.</p>`) +
        fig(400, 210, AX(50, 130, 35, 385, 15, 195, 'discount rate %', 'NPV £000') + plot(function (x) { var r = 1 + x / 100; return -100 + 30 / r + 40 / (r * r) + 40 / (r * r * r) + 30 / (r * r * r * r); }, 0, 25, 50, 130, 12, 2.5, 'g') + D(170, 103, 'g') + T(176, 96, '+10.8 at 10%', 'start', 'sm') + D(242, 135.5, 'g') + T(250, 152, '−2.2 at 16%', 'start', 'sm') + D(229, 130, 'b') + T(228, 118, 'IRR ≈ 15%', 'middle', 'b') + T(46, 34, '40', 'end', 'sm') + T(170, 146, '10', 'middle', 'sm') + T(350, 146, '25', 'middle', 'sm'), 'NPV falls as the discount rate rises. The IRR is the rate at which the curve crosses zero.') +
        `<h4>Why interpolation is only an estimate</h4><p>The formula assumes the NPV line is straight between the two rates. The real line is a curve, as the figure shows. The estimate is more accurate when the two rates are close together and lie on either side of the true IRR.</p>` +
        tb('Advantages of IRR|Disadvantages of IRR',
          'Takes account of the time value of money and all cash flows.|Hardest method to calculate; found by trial and error.',
          'Gives a percentage that managers can compare with the cost of borrowing.|Ignores the size of the project: a high % on a small project may add less wealth than a lower % on a large one.',
          'No need to choose one exact discount rate in advance.|Can rank projects differently from NPV; NPV is then the more reliable guide.',
          'Shows the margin of safety over the cost of capital.|Unusual cash flow patterns can give more than one IRR.') +
        ex(`<p>A project has an NPV of +£4,000 at 8% and −£1,000 at 12%. Estimate the IRR and state whether the project should be accepted if capital costs 11%.</p><p>IRR ≈ 8 + [4,000 ÷ (4,000 + 1,000)] × 4 = 8 + 3.2 = <b>11.2%</b>. This is just above 11%, so accept, but the margin is very small: a slight error in the forecasts would reverse the decision.</p>`) +
        tip(`<p>In the denominator the two NPVs are effectively <b>added</b>, because subtracting a negative gives a plus: 10,840 − (−2,220) = 13,060.</p>`) +
        trap(`<p>IRR is not the same as ARR. ARR is an accounting profit percentage; IRR is a discounted cash flow rate.</p>`) },
      { t: '27.5 Comparing methods and making the decision', b: K(
        `No single method is complete. Good practice uses several together.`,
        `Payback measures <b>risk and liquidity</b>; ARR measures <b>accounting profitability</b>; NPV and IRR measure <b>wealth created</b>.`,
        `If methods disagree, <b>NPV</b> is usually given most weight, because it accounts for time, all cash flows and size.`,
        `All methods depend on <b>forecasts</b> of cost, cash flows, life and discount rate.`,
        `<b>Non-financial factors</b> matter: staff, environment, quality, image, legal requirements, fit with strategy.`) +
        `<h4>Summary for Project Alpha</h4>` +
        tb('Method|Result|Target|Decision', 'Payback|2.75 years|3 years|Accept', 'ARR (average investment)|20%|18%|Accept', 'NPV at 10%|+£10,840|Positive|Accept', 'IRR|about 15%|Above 10%|Accept') +
        ex(`<p>A company can afford only one of two machines. Machine P costs £100,000 and Machine Q costs £100,000. Cost of capital 10%.</p>` +
          tb('|Machine P|Machine Q', 'Net cash inflows years 1 to 4 (£)|30,000; 40,000; 40,000; 30,000|55,000; 45,000; 15,000; 10,000', 'Total inflows (£)|140,000|125,000', 'Payback|2.75 years|2 years', 'ARR on average investment|20%|12.5%', 'NPV at 10% (£)|+10,840|+5,260') +
          `<p>Workings for Q. Payback: 55,000 + 45,000 = 100,000 after exactly 2 years. ARR: profit 25,000 ÷ 4 = 6,250; 6,250 ÷ 50,000 = 12.5%. NPV: 55,000 × 0.909 = 49,995; 45,000 × 0.826 = 37,170; 15,000 × 0.751 = 11,265; 10,000 × 0.683 = 6,830; total 105,260; NPV +5,260.</p><p><b>Evaluation.</b> Q pays back nine months sooner, so it is safer and better for liquidity; this matters if the company is short of cash or the technology may soon be replaced. P is better on ARR (20% against 12.5%) and on NPV (£10,840 against £5,260): it creates about twice as much wealth. P's higher returns come later and are therefore less certain. <b>Recommendation:</b> choose <b>P</b>, because NPV is the most reliable measure and P is also acceptable on payback (under 3 years). If the company had a serious cash shortage in the next two years, Q could be justified.</p>`) +
        `<h4>Non-financial and other factors to mention</h4><ul><li>Will staff need training or will jobs be lost? How will the workforce react?</li><li>Is the new machine safer, quieter, less polluting?</li><li>Will quality and reliability of the product improve?</li><li>Is the supplier reliable for servicing and spare parts?</li><li>How will the project be financed, and what happens to gearing?</li><li>How reliable are the forecasts? What if sales are 10% lower (sensitivity)?</li><li>What are competitors doing?</li></ul>` +
        tb('|Payback|ARR|NPV|IRR', 'Uses cash flows|Yes|No (profit)|Yes|Yes', 'Time value of money|No|No|Yes|Yes', 'Whole life considered|No|Yes|Yes|Yes', 'Result|Years|%|£|%', 'Ease|Very easy|Easy|Moderate|Hardest') +
        tip(`<p>End with a clear recommendation that names the project and gives the deciding reason. Then add one condition under which you would change your mind.</p>`) +
        trap(`<p>Do not simply count how many methods favour each project. Weigh them: say which method matters most for this business and why.</p>`) }
    ] }
  ]);
})();
