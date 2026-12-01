/* EduVerse — Edexcel IAL Accounting (YAC11) detailed notes, part 4. Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var tb = function () { var a = arguments, h = '<table>', i, cell = function (i) { return function (c) { return (i ? '<td>' : '<th>') + c + (i ? '</td>' : '</th>'); }; }; for (i = 0; i < a.length; i++) { h += '<tr>' + a[i].split('|').map(cell(i)).join('') + '</tr>'; } return h + '</table>'; };
  var K = function () { return '<ul>' + [].map.call(arguments, function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; };
  var bx = function (x, y, w, h, s, c, tc) { return R(x, y, w, h, c) + T(x + w / 2, y + h / 2 + 4, s, 'middle', tc); };
  var U1 = 'Unit 1 · WAC11';
  N.part('alevel_edx/edx_acct_yac11', 4, [
    { g: U1, n: 'Costing: materials and labour', s: [
      { t: '15.1 Classifying costs', b: K(
        `<b>Direct costs</b> can be traced to one product or job. <b>Indirect costs</b> (overheads) cannot.`,
        `<b>Fixed costs</b> stay the same in total when output changes (rent, salaries, insurance).`,
        `<b>Variable costs</b> change in total in proportion to output (materials, piece-work wages).`,
        `<b>Semi-variable costs</b> have a fixed part and a variable part (telephone, power).`,
        `<b>Stepped costs</b> are fixed over a range and then jump (a second supervisor, a second machine).`,
        `Per unit: variable cost is constant; fixed cost per unit <b>falls</b> as output rises.`) +
        `<h4>Why costing matters</h4><p>Financial accounts report the past for the whole business. Managers need more detail: what does one unit cost, which product earns most, what price should be quoted, what happens to profit if output changes? Cost accounting provides this. To answer those questions costs must be classified in two ways: by <b>traceability</b> (direct or indirect) and by <b>behaviour</b> (fixed or variable).</p>` +
        fig(420, 165, AX(20, 120, 12, 132, 12, 128, 'output', '£') + L(20, 70, 125, 70, 'g') + T(72, 156, 'Fixed', 'middle', 'g') + AX(160, 120, 152, 272, 12, 128, 'output', '£') + L(160, 120, 262, 35, 'g') + T(212, 156, 'Variable', 'middle', 'g') + AX(300, 120, 292, 412, 12, 128, 'output', '£') + L(300, 85, 402, 35, 'g') + L(300, 85, 402, 85, 'd dash') + T(352, 156, 'Semi-variable', 'middle', 'g'), 'Total cost behaviour: fixed, variable and semi-variable costs as output rises.') +
        tb('Output (units)|Total fixed cost £|Fixed cost per unit £|Total variable cost £|Variable cost per unit £',
          '1,000|20,000|20.00|6,000|6.00',
          '2,000|20,000|10.00|12,000|6.00',
          '4,000|20,000|5.00|24,000|6.00') +
        `<p>The table shows why higher output lowers the total cost per unit: the same fixed cost is spread over more units. Total unit cost falls from £26 to £16 to £11.</p>` +
        ex(`<p>Splitting a semi-variable cost (high–low method). At 4,000 units total power cost is £26,000. At 6,000 units it is £34,000. Find the variable cost per unit and the fixed cost.</p><p>Change in cost = 34,000 − 26,000 = £8,000. Change in output = 2,000 units. Variable cost = 8,000 ÷ 2,000 = <b>£4 per unit</b>. Fixed cost = 26,000 − (4,000 × 4) = <b>£10,000</b>. Check at 6,000 units: 10,000 + 24,000 = 34,000.</p>`) +
        ex(`<p>Classify each cost for a bakery: flour; baker paid per loaf; shop rent; delivery van fuel; manager salary.</p><p>Flour: direct, variable. Baker paid per loaf: direct, variable. Shop rent: indirect, fixed. Fuel: indirect, variable (roughly, with deliveries). Manager salary: indirect, fixed.</p>`) +
        tip(`<p>"Fixed" means fixed in relation to <b>output</b> in the short term. Fixed costs can still change over time, for example when the landlord raises the rent.</p>`) +
        trap(`<p>Direct does not always mean variable. A machine hired only for one contract is a direct cost but its hire charge may be fixed.</p>`) },
      { t: '15.2 Materials: inventory control and FIFO', b: K(
        `Materials issued to production and materials left in inventory must be given a value when purchase prices change.`,
        `<b>FIFO</b> (first in, first out): issues are priced at the <b>oldest</b> prices in inventory.`,
        `Closing inventory under FIFO is valued at the <b>most recent</b> prices.`,
        `FIFO is accepted by IAS 2. <b>LIFO is not accepted</b>.`,
        `A <b>perpetual</b> system updates the record after each movement. A <b>periodic</b> system values inventory only at the period end.`) +
        `<h4>Controlling materials</h4><p>Holding too much inventory ties up cash and costs money in storage, insurance and waste. Holding too little risks stopping production. Each purchase is ordered with a purchase order, checked on arrival against a goods received note, and issued to production against a signed requisition. The stores record (stores ledger card) shows receipts, issues and the balance.</p>` +
        `<h4>The data for this chapter</h4>` +
        tb('Date|Movement|Units|Price per unit £', '1 March|Opening inventory|100|10', '5 March|Receipt|200|12', '10 March|Issue|150|', '18 March|Receipt|100|13', '25 March|Issue|180|') +
        ex(`<p>Prepare the stores record using FIFO.</p>` +
          tb('Date|Receipts|Issues|Balance',
            '1 March|||100 @ £10 = £1,000',
            '5 March|200 @ £12 = £2,400||100 @ £10 + 200 @ £12 = £3,400',
            '10 March||100 @ £10 + 50 @ £12 = £1,600|150 @ £12 = £1,800',
            '18 March|100 @ £13 = £1,300||150 @ £12 + 100 @ £13 = £3,100',
            '25 March||150 @ £12 + 30 @ £13 = £2,190|70 @ £13 = £910') +
          `<p>Total issues = 1,600 + 2,190 = £3,790. Closing inventory = <b>£910</b>. Check: opening 1,000 + receipts 3,700 = 4,700 = issues 3,790 + closing 910.</p>`) +
        fig(400, 120, bx(20, 40, 70, 40, '13', 'b') + bx(95, 40, 70, 40, '12', 'b') + bx(170, 40, 70, 40, '10', 'g fill') + A(240, 60, 300, 60, 'g') + T(350, 56, 'issued', 'middle', 'g') + T(350, 72, 'first', 'middle', 'g') + A(-0 + 5, 60, 20, 60, 'd') + T(60, 100, 'newest', 'middle', 'sm') + T(205, 100, 'oldest', 'middle', 'sm') + T(130, 26, 'inventory layers by price (£ per unit)', 'middle', 'sm'), 'FIFO: the oldest layer leaves first, so what remains is valued at the newest prices.') +
        `<h4>Advantages and disadvantages of FIFO</h4>` +
        tb('Advantages|Disadvantages',
          'Logical: follows the physical flow of most goods, especially perishable ones.|Issues are charged at out-of-date prices, so cost of production lags behind current costs.',
          'Uses prices actually paid; no rounding.|When prices rise, profit is higher, which may mean more tax.',
          'Closing inventory is close to current cost.|Identical jobs may be charged different material costs.',
          'Accepted by IAS 2 and tax authorities.|Record keeping is detailed when there are many price layers.') +
        tip(`<p>Keep each price layer separate in the balance column. Cross out a layer when it is used up. Most errors come from losing track of how many units remain at each price.</p>`) +
        trap(`<p>FIFO is a method of <b>valuing</b>, not of physically moving goods. The storekeeper may hand out any unit; the accountant still prices the issue at the oldest cost.</p>`) },
      { t: '15.3 Materials: AVCO and comparing the methods', b: K(
        `<b>AVCO</b> (weighted average cost): issues are priced at the average cost of all units held at that time.`,
        `A new average is calculated <b>after each receipt</b>: ` + f('total value held', 'total units held') + `.`,
        `Issues do not change the average.`,
        `AVCO smooths out price changes. It is accepted by IAS 2.`,
        `With rising prices: FIFO gives higher closing inventory and higher profit than AVCO.`) +
        ex(`<p>Use the same data as 15.2 with AVCO (perpetual).</p>` +
          tb('Date|Receipts|Issues|Balance (units, value, average)',
            '1 March|||100 units, £1,000, £10.00',
            '5 March|200 @ £12 = £2,400||300 units, £3,400, £11.33',
            '10 March||150 @ £11.33 = £1,700|150 units, £1,700, £11.33',
            '18 March|100 @ £13 = £1,300||250 units, £3,000, £12.00',
            '25 March||180 @ £12.00 = £2,160|70 units, £840, £12.00') +
          `<p>Average on 5 March = 3,400 ÷ 300 = £11.333. Issue = 150 × 11.333 = £1,700. Average on 18 March = (1,700 + 1,300) ÷ 250 = £12.00. Total issues = 1,700 + 2,160 = £3,860. Closing inventory = <b>£840</b>. Check: 3,860 + 840 = 4,700.</p>`) +
        `<h4>Comparison</h4>` +
        tb('|FIFO|AVCO', 'Cost of materials issued|£3,790|£3,860', 'Closing inventory|£910|£840', 'Profit (prices rising)|Higher by £70|Lower by £70') +
        `<p>Over the whole life of a business the two methods give the same total profit, because all inventory is eventually used. The difference is only one of timing between periods. Under the consistency concept a business should keep to one method.</p>` +
        tb('Advantages of AVCO|Disadvantages of AVCO',
          'Smooths out price fluctuations; similar jobs get similar costs.|The average must be recalculated after every receipt.',
          'Fairer when identical units are mixed together (liquids, grain).|The issue price may not equal any price actually paid.',
          'Accepted by IAS 2.|Rounding differences can arise.',
          'Closing inventory value is between the old and new prices.|In rising prices closing inventory is below current cost.') +
        ex(`<p>Periodic AVCO. A shop values inventory only at the month end. Using the same data, find the closing inventory.</p><p>Total cost of goods available = £4,700 for 400 units. Average = 4,700 ÷ 400 = £11.75. Closing inventory = 70 × 11.75 = <b>£822.50</b>. This differs from the perpetual answer (£840), so read the question to see which is required. Stores record questions always need the perpetual method.</p>`) +
        ex(`<p>A trader changes from FIFO to AVCO because profit would be lower this year. Comment.</p><p>This breaks the <b>consistency</b> concept. Methods should only be changed if the new method gives a fairer view, and the effect of the change should be disclosed. Changing to reduce reported profit makes years impossible to compare.</p>`) +
        tip(`<p>Carry the average to at least two decimal places, but calculate issue values from the unrounded average or from "value ÷ units × units issued" to avoid rounding errors.</p>`) +
        trap(`<p>Do not recalculate the average after an issue. The issue removes units at the current average, so the average of the remainder stays the same.</p>`) },
      { t: '15.4 Labour costs and methods of remuneration', b: K(
        `<b>Time rate</b>: pay = hours worked × rate per hour.`,
        `<b>Overtime</b>: hours above the normal week are paid at a higher rate. The extra part is the <b>overtime premium</b>.`,
        `<b>Piece rate</b>: pay = units produced × rate per unit, often with a guaranteed minimum wage.`,
        `<b>Bonus schemes</b>: time rate plus a bonus for output above target or for time saved.`,
        `<b>Direct labour</b> works on the product. <b>Indirect labour</b> (supervisors, cleaners, storekeepers) is an overhead.`) +
        ex(`<p>Time rate with overtime. An employee is paid £9 per hour for a 40-hour week. Overtime is paid at time and a half. In one week she works 46 hours.</p><p>Basic: 40 × 9 = £360. Overtime: 6 × (9 × 1.5) = 6 × 13.50 = £81. Gross pay = <b>£441</b>. The overtime premium is 6 × 4.50 = £27.</p>`) +
        ex(`<p>Piece rate. A worker is paid £0.80 per good unit with a guaranteed minimum of £380 per week. In week 1 he makes 520 units and in week 2 he makes 450 units.</p><p>Week 1: 520 × 0.80 = <b>£416</b>. Week 2: 450 × 0.80 = £360, which is below the minimum, so he is paid <b>£380</b>.</p>`) +
        ex(`<p>Bonus scheme. The time allowed for a job is 50 hours. A worker paid £9 per hour finishes it in 42 hours. The bonus is 50% of the time saved, paid at the hourly rate.</p><p>Time saved = 8 hours. Bonus = 50% × 8 × 9 = £36. Pay = 42 × 9 + 36 = <b>£414</b>. Labour cost of the job falls from £450 (if 50 hours were taken) to £414, and the worker earns 414 ÷ 42 = £9.86 per hour. Both sides gain.</p>`) +
        tb('Method|Advantages|Disadvantages',
          'Time rate|Simple; pay is stable for workers; quality is not rushed.|No reward for effort; needs supervision; slow workers cost the same.',
          'Piece rate|Rewards effort; labour cost per unit is known and constant; less supervision of speed.|Quality may fall; needs inspection; pay is uncertain; disputes over rates.',
          'Bonus scheme|Encourages efficiency while keeping a basic wage; savings are shared.|Harder to calculate and explain; targets can cause disputes.') +
        `<h4>Evaluating a change of pay scheme</h4><p>A common question asks whether a firm should move from time rates to piece rates. Calculate the labour cost per unit under each method at the expected output. Then consider quality, the cost of inspection, staff morale, and whether demand exists for the extra output. Finish with a decision.</p>` +
        ex(`<p>Six workers each earn £360 for a 40-hour week and together make 2,400 units. Management proposes a piece rate of £0.85 per unit and expects output to rise to 2,900 units. Compare the labour cost per unit.</p><p>Now: 6 × 360 = £2,160; per unit 2,160 ÷ 2,400 = <b>£0.90</b>. Proposed: £0.85 per unit; total 2,900 × 0.85 = £2,465. Cost per unit falls by 5p and each worker earns about £411 instead of £360. The proposal is worthwhile if the extra 500 units can be sold and quality is maintained.</p>`) +
        tip(`<p>When overtime is worked because the factory is generally busy, the overtime premium is treated as an overhead. When a customer asks for a rush job, the premium is a direct cost of that job.</p>`) +
        trap(`<p>"Time and a half" means 1.5 × the basic rate for each overtime hour, not the basic rate plus a half-hour's pay for the whole week.</p>`) }
    ] },
    { g: U1, n: 'Overheads and absorption costing', s: [
      { t: '16.1 Allocation and apportionment of overheads', b: K(
        `<b>Absorption costing</b> charges every unit with a share of production overheads as well as its direct costs.`,
        `A <b>cost centre</b> is a department, machine or person to which costs are charged.`,
        `<b>Allocation</b>: charging a whole overhead to the one cost centre that caused it.`,
        `<b>Apportionment</b>: sharing an overhead between cost centres on a fair basis.`,
        `<b>Production departments</b> make the product. <b>Service departments</b> (maintenance, stores, canteen) support them.`,
        `Steps: allocate, apportion, re-apportion service departments, absorb.`) +
        `<h4>Choosing a basis of apportionment</h4>` +
        tb('Overhead|Fair basis',
          'Rent, rates, heating, lighting, buildings insurance|Floor area (m²)',
          'Depreciation and insurance of machinery|Cost or carrying amount of machinery',
          'Supervision, canteen, personnel costs|Number of employees',
          'Power for machines|Machine hours or kilowatt hours',
          'Stores costs|Number or value of requisitions') +
        fig(410, 170, bx(140, 8, 130, 26, 'Total overheads', 'd') + A(170, 34, 70, 70, 'd') + A(205, 34, 205, 70, 'd') + A(240, 34, 340, 70, 'd') + bx(15, 70, 110, 30, 'Machining', 'g fill') + bx(150, 70, 110, 30, 'Assembly', 'g fill') + bx(285, 70, 110, 30, 'Maintenance', 'b') + P('M340 100 L340 118 L100 118', 'b dash') + A(100, 118, 100, 102, 'b dash') + A(235, 118, 235, 102, 'b dash') + T(400, 134, 're-apportion service dept', 'end', 'sm') + A(50, 100, 50, 146, 'g') + A(185, 100, 185, 146, 'g') + T(70, 162, 'per machine hour', 'middle', 'g') + T(215, 162, 'per labour hour', 'middle', 'g'), 'The route of overheads: to cost centres, from service to production departments, then into units at an hourly rate.') +
        ex(`<p>Tembo Ltd has two production departments and a maintenance department. Budgeted overheads: rent £24,000; depreciation of machinery £18,000; supervision £15,000. Indirect wages are allocated: Machining £6,000, Assembly £4,300, Maintenance £8,700.</p>` +
          tb('|Machining|Assembly|Maintenance|Total', 'Floor area (m²)|500|300|200|1,000', 'Carrying amount of machinery (£)|60,000|20,000|10,000|90,000', 'Employees|10|15|5|30') +
          tb('Overhead|Basis|Machining £|Assembly £|Maintenance £|Total £', 'Indirect wages|Allocated|6,000|4,300|8,700|19,000', 'Rent|Area|12,000|7,200|4,800|24,000', 'Depreciation|Carrying amount|12,000|4,000|2,000|18,000', 'Supervision|Employees|5,000|7,500|2,500|15,000', 'Total||35,000|23,000|18,000|76,000') +
          `<p>Workings. Rent per m² = 24,000 ÷ 1,000 = £24. Depreciation = 18,000 × 60 ÷ 90 = 12,000, and so on. Supervision per employee = 15,000 ÷ 30 = £500. Check: 35,000 + 23,000 + 18,000 = <b>76,000</b>.</p>`) +
        `<h4>Why bother?</h4><p>Selling prices must cover all costs, not only direct ones. If overheads were ignored, quoted prices would be too low. Absorption costing also values inventory at full production cost, which IAS 2 requires for financial statements.</p>` +
        tip(`<p>Add across each row as well as down each column. The grand total must equal the total of the overheads given. This cross-check finds most arithmetic slips.</p>`) +
        trap(`<p>Allocation and apportionment are different words with different meanings. Use "allocate" only when the whole cost belongs to one cost centre.</p>`) },
      { t: '16.2 Re-apportioning service department overheads', b: K(
        `Service departments do not make products, so no units pass through them to absorb their costs.`,
        `Their overheads are <b>re-apportioned</b> to the production departments that use the service.`,
        `Basis: the use made of the service, for example maintenance hours, number of requisitions, number of employees.`,
        `After re-apportionment, service departments show <b>nil</b> and the total overhead is unchanged.`,
        `With two service departments, follow the order given in the question.`) +
        ex(`<p>Continue Tembo Ltd. Maintenance overheads of £18,000 are shared in the ratio of maintenance hours: Machining 2 : Assembly 1.</p>` +
          tb('|Machining £|Assembly £|Maintenance £|Total £', 'Totals from 16.1|35,000|23,000|18,000|76,000', 'Maintenance re-apportioned 2 : 1|12,000|6,000|(18,000)|nil', 'Total production overheads|47,000|29,000|nil|76,000') +
          `<p>Check: 47,000 + 29,000 = <b>76,000</b>.</p>`) +
        ex(`<p>Two service departments (elimination method). A factory has production departments P and Q and service departments Stores and Canteen. Overheads after apportionment: P £40,000; Q £30,000; Stores £12,000; Canteen £9,000. Canteen costs are shared by employees: P 20, Q 15, Stores 10. Stores costs are then shared by requisitions: P 600, Q 400.</p>` +
          tb('|P £|Q £|Stores £|Canteen £', 'Totals|40,000|30,000|12,000|9,000', 'Canteen (20 : 15 : 10)|4,000|3,000|2,000|(9,000)', '|44,000|33,000|14,000|nil', 'Stores (600 : 400)|8,400|5,600|(14,000)|', 'Total|52,400|38,600|nil|nil') +
          `<p>Canteen per employee = 9,000 ÷ 45 = £200. Stores per requisition = 14,000 ÷ 1,000 = £14. Check: 52,400 + 38,600 = 91,000 = 40,000 + 30,000 + 12,000 + 9,000.</p>`) +
        `<h4>Order matters</h4><p>In the second example the canteen serves the stores, so the canteen is cleared first. Once a service department is closed, nothing is sent back to it. Start with the department that serves the largest number of other departments.</p>` +
        `<h4>Judging the bases</h4><p>No basis is perfectly fair. Floor area ignores the fact that one department may need more heating than another. Number of employees ignores part-time staff. The aim is a reasonable share at reasonable cost of calculation. In an evaluation question you can point out that apportionment is always a matter of judgement, so "full cost" is an estimate, not a precise fact.</p>` +
        tip(`<p>Show the re-apportioned amount as a negative figure in the service department column, so that its total visibly becomes nil.</p>`) +
        trap(`<p>When clearing the canteen, do not count the canteen's own employees in the basis. A department cannot charge costs to itself.</p>`) },
      { t: '16.3 Overhead absorption rates and over- or under-absorption', b: K(
        `<b>Overhead absorption rate (OAR)</b> = ` + f('budgeted overheads of the department', 'budgeted activity') + `.`,
        `Common bases: per <b>machine hour</b> (machine-intensive departments), per <b>direct labour hour</b> (labour-intensive departments), per unit (one standard product).`,
        `Rates are set in advance from <b>budgets</b>, so that jobs can be costed and priced during the year.`,
        `Overhead absorbed = OAR × <b>actual</b> activity.`,
        `<b>Over-absorption</b>: absorbed &gt; actual overhead (added to profit). <b>Under-absorption</b>: absorbed &lt; actual overhead (deducted from profit).`) +
        ex(`<p>Tembo Ltd budgets 9,400 machine hours in Machining and 7,250 direct labour hours in Assembly. Calculate the rates, using the totals from 16.2.</p><p>Machining: 47,000 ÷ 9,400 = <b>£5.00 per machine hour</b>. Assembly: 29,000 ÷ 7,250 = <b>£4.00 per direct labour hour</b>.</p>`) +
        ex(`<p>Job 71 uses direct materials £86 and direct labour £54. It takes 3 machine hours in Machining and 2 labour hours in Assembly. Find its production cost.</p>` +
          tb('|£', 'Direct materials|86', 'Direct labour|54', 'Prime cost|140', 'Machining overhead (3 × £5)|15', 'Assembly overhead (2 × £4)|8', 'Production cost|163')) +
        ex(`<p>At the year end the actual results were: Machining 9,800 machine hours and overheads of £48,200; Assembly 7,000 labour hours and overheads of £29,500. Calculate the over- or under-absorption.</p>` +
          tb('|Machining £|Assembly £', 'Overhead absorbed (9,800 × 5; 7,000 × 4)|49,000|28,000', 'Actual overhead|48,200|29,500', 'Over / (under) absorbed|800|(1,500)') +
          `<p>Machining is <b>over-absorbed by £800</b>. Assembly is <b>under-absorbed by £1,500</b>. Net effect: profit is reduced by £700.</p>`) +
        `<h4>Why do differences arise?</h4><ul><li>Actual overheads were higher or lower than budget.</li><li>Actual activity (hours) was higher or lower than budget.</li><li>Both together.</li></ul><p>In Assembly, fewer hours were worked than budgeted (7,000 against 7,250), so fewer overheads were charged to jobs, and the actual cost was also above budget.</p>` +
        `<h4>Why not use one blanket rate for the whole factory?</h4><p>A single factory-wide rate is simpler, but it is unfair when departments are very different. A job that spends most of its time in an expensive machine department would be undercharged. Separate departmental rates give more accurate job costs and better pricing.</p>` +
        tip(`<p>Remember "absorbed minus actual". A positive answer is over-absorption (good for profit); a negative answer is under-absorption.</p>`) +
        trap(`<p>The rate is calculated from <b>budgeted</b> figures only. Do not divide actual overheads by actual hours to make a new rate at the year end.</p>`) }
    ] },
    { g: U1, n: 'Marginal costing and break-even analysis', s: [
      { t: '17.1 Contribution and marginal cost', b: K(
        `<b>Marginal cost</b> is the extra cost of making one more unit: the variable cost per unit.`,
        `<b>Contribution</b> = selling price − variable cost.`,
        `Total contribution − fixed costs = <b>profit</b>.`,
        `<b>Contribution to sales (C/S) ratio</b> = ` + f('contribution', 'sales') + ` × 100.`,
        `In marginal costing fixed costs are treated as <b>period costs</b> and are not shared between units.`) +
        `<h4>The idea of contribution</h4><p>Each unit sold brings in its selling price and causes its variable cost. The difference "contributes" first towards paying the fixed costs and, once they are covered, to profit. Fixed costs have to be paid whatever the output, so for short-term decisions they can be ignored and attention put on contribution.</p>` +
        fig(400, 150, bx(30, 20, 90, 110, '', 'd') + T(75, 14, 'Selling price £50', 'middle', 'sm') + bx(160, 64, 90, 66, 'Variable £30', 'b') + bx(160, 20, 90, 44, 'Contrib. £20', 'g fill') + A(250, 42, 290, 42, 'g') + bx(290, 20, 100, 26, 'Fixed costs', 'd') + T(340, 62, 'then', 'middle', 'sm') + bx(290, 70, 100, 26, 'PROFIT', 'g') + A(120, 75, 160, 75, 'd'), 'Selling price splits into variable cost and contribution. Contribution pays fixed costs first, then gives profit.') +
        `<h4>The data used in this chapter</h4><p>Nuru Ltd makes one product. Selling price £50. Variable costs per unit: materials £18, labour £9, variable overheads £3, total £30. Fixed costs £60,000 per year. Budgeted sales 4,000 units.</p>` +
        ex(`<p>Calculate contribution per unit, the C/S ratio, total contribution and profit at budgeted sales.</p><p>Contribution per unit = 50 − 30 = <b>£20</b>. C/S ratio = 20 ÷ 50 = <b>40%</b>. Total contribution = 4,000 × 20 = £80,000. Profit = 80,000 − 60,000 = <b>£20,000</b>.</p>`) +
        tb('Marginal cost statement at 4,000 units|£|£', 'Revenue (4,000 × £50)||200,000', 'Materials (4,000 × £18)|72,000|', 'Labour (4,000 × £9)|36,000|', 'Variable overheads (4,000 × £3)|12,000|', 'Total variable costs||(120,000)', 'Contribution||80,000', 'Fixed costs||(60,000)', 'Profit||20,000') +
        ex(`<p>What is the profit if sales are 5,000 units?</p><p>Extra 1,000 units × £20 = £20,000 extra contribution. Fixed costs do not change. Profit = 20,000 + 20,000 = <b>£40,000</b>. A 25% rise in sales has doubled profit. This is why volume matters so much when fixed costs are high.</p>`) +
        tip(`<p>Once you know contribution per unit, most questions need only one line: total contribution minus fixed costs.</p>`) +
        trap(`<p>Contribution is not profit. Never call £20 the "profit per unit": profit per unit changes with output because fixed cost per unit changes.</p>`) },
      { t: '17.2 Break-even calculations', b: K(
        `<b>Break-even point</b> (BEP): total revenue = total costs, so profit is nil.`,
        `BEP in units = ` + f('fixed costs', 'contribution per unit') + `.`,
        `BEP in revenue = BEP units × selling price, or ` + f('fixed costs', 'C/S ratio') + `.`,
        `<b>Margin of safety</b> = budgeted (or actual) sales − break-even sales; as a % of budgeted sales.`,
        `Units for a <b>target profit</b> = ` + f('fixed costs + target profit', 'contribution per unit') + `.`) +
        ex(`<p>Nuru Ltd: selling price £50, variable cost £30, fixed costs £60,000, budgeted sales 4,000 units. Find the break-even point and the margin of safety.</p><p>BEP = 60,000 ÷ 20 = <b>3,000 units</b>. In revenue: 3,000 × 50 = <b>£150,000</b> (or 60,000 ÷ 0.40 = 150,000).</p><p>Margin of safety = 4,000 − 3,000 = <b>1,000 units</b> = £50,000 of revenue = 1,000 ÷ 4,000 = <b>25%</b>. Sales can fall by a quarter before a loss is made.</p>`) +
        ex(`<p>How many units must be sold to earn a profit of £30,000?</p><p>(60,000 + 30,000) ÷ 20 = <b>4,500 units</b>. Check: 4,500 × 20 = 90,000 contribution; less 60,000 fixed = 30,000.</p>`) +
        ex(`<p>Changes. The directors consider cutting the price to £46 to raise sales to 5,000 units. Advertising would add £4,000 to fixed costs. Is this worthwhile compared with the budget (profit £20,000)?</p><p>New contribution = 46 − 30 = £16. Total contribution = 5,000 × 16 = £80,000. Fixed costs = £64,000. Profit = <b>£16,000</b>, which is £4,000 lower than budget. New BEP = 64,000 ÷ 16 = 4,000 units, so the margin of safety is 1,000 units = 20%. The proposal lowers profit and raises risk: reject it on these figures.</p>`) +
        `<h4>Quick profit check</h4><p>Profit = margin of safety in units × contribution per unit. For the budget: 1,000 × 20 = £20,000. This works because every unit above break-even adds its full contribution to profit.</p>` +
        ex(`<p>A firm has fixed costs of £84,000 and a C/S ratio of 35%. Find break-even revenue and the revenue needed for a profit of £21,000.</p><p>Break-even revenue = 84,000 ÷ 0.35 = <b>£240,000</b>. For the target: (84,000 + 21,000) ÷ 0.35 = <b>£300,000</b>.</p>`) +
        `<h4>Rounding</h4><p>If the break-even calculation gives a fraction, such as 2,857.1 units, round <b>up</b> to 2,858. At 2,857 units there would still be a very small loss.</p>` +
        tip(`<p>Write the formula first, then substitute. In "show your working" questions the formula line earns a mark even if a figure is wrong.</p>`) +
        trap(`<p>Do not divide fixed costs by selling price. The divisor is <b>contribution</b> per unit.</p>`) },
      { t: '17.3 The break-even chart', b: K(
        `Horizontal axis: output and sales in units. Vertical axis: costs and revenue in £.`,
        `<b>Fixed cost line</b>: horizontal. <b>Total cost line</b>: starts at fixed costs and rises by the variable cost per unit.`,
        `<b>Total revenue line</b>: starts at the origin.`,
        `The lines cross at the <b>break-even point</b>. Below it is the loss area; above it the profit area.`,
        `<b>Margin of safety</b>: the horizontal distance from break-even to budgeted sales.`) +
        fig(420, 270, AX(50, 230, 35, 400, 15, 245, 'units', '£000') + L(50, 182, 370, 182, 'd dash') + L(50, 182, 370, 62, 'b') + L(50, 230, 370, 30, 'g') + D(242, 110, 'g') + L(242, 110, 242, 230, 'd dash') + L(50, 110, 242, 110, 'd dash') + T(242, 246, '3,000', 'middle', 'sm') + T(46, 114, '150', 'end', 'sm') + T(46, 186, '60', 'end', 'sm') + T(306, 246, '4,000', 'middle', 'sm') + L(306, 230, 306, 70, 'd dash') + A(246, 222, 302, 222, 'g') + T(274, 214, 'safety', 'middle', 'sm') + T(322, 30, 'revenue', 'end', 'g') + T(412, 92, 'total cost', 'end', 'b') + T(376, 186, 'fixed', 'start', 'sm') + T(200, 98, 'BEP', 'end', 'g') + T(120, 168, 'loss', 'middle', 'sm'), 'Break-even chart for Nuru Ltd: fixed costs £60,000, break-even at 3,000 units and £150,000, budgeted sales 4,000 units. The profit area is the gap between the lines to the right of the break-even point.') +
        `<h4>Drawing the chart</h4><ol><li>Choose scales that use most of the graph paper. Go up to the maximum output.</li><li>Calculate two points for each line. Revenue: at 0 units £0; at 5,000 units £250,000. Total cost: at 0 units £60,000; at 5,000 units 60,000 + 150,000 = £210,000.</li><li>Draw the fixed cost line at £60,000.</li><li>Draw the lines with a ruler and label each one.</li><li>Mark the break-even point and drop lines to both axes. Label the margin of safety, profit area and loss area.</li><li>Give the chart a title.</li></ol>` +
        ex(`<p>From the chart, read the profit at 4,000 units and the loss at 2,000 units. Confirm by calculation.</p><p>At 4,000 units: revenue 200,000; total cost 60,000 + 120,000 = 180,000; profit <b>£20,000</b> (the vertical gap between the lines). At 2,000 units: revenue 100,000; total cost 60,000 + 60,000 = 120,000; loss <b>£20,000</b>.</p>`) +
        `<h4>Showing a change on the chart</h4><p>If fixed costs rise, the total cost line moves up parallel to itself and the break-even point moves right. If the selling price rises, the revenue line becomes steeper and break-even moves left. If variable cost per unit rises, the total cost line becomes steeper and break-even moves right.</p>` +
        ex(`<p>Fixed costs rise to £70,000 with no other change. Find the new break-even point and margin of safety at 4,000 units.</p><p>BEP = 70,000 ÷ 20 = <b>3,500 units</b>. Margin of safety = 500 units = 12.5%. Profit = 500 × 20 = £10,000.</p>`) +
        tip(`<p>Calculate the break-even point as well as reading it from your graph. If the two do not agree, one of your lines is drawn wrongly.</p>`) +
        trap(`<p>The total cost line must start at the fixed cost level on the vertical axis, not at the origin. Starting it at zero draws the variable cost line instead.</p>`) },
      { t: '17.4 Uses and limitations of break-even analysis', b: K(
        `Uses: shows the minimum sales needed, the margin of safety, and the profit at any level of output.`,
        `It supports <b>what-if</b> planning: changes in price, costs or volume.`,
        `It is easy for non-accountants to understand, especially as a chart.`,
        `Assumptions: costs are either fixed or variable; lines are <b>straight</b>; selling price is constant; all output is sold; one product or a constant mix.`,
        `Outside the <b>relevant range</b> of output the assumptions fail.`) +
        `<h4>Limitations in more detail</h4>` +
        tb('Assumption|Reality',
          'Fixed costs stay the same at all outputs|They are stepped: more output may need another supervisor or more space.',
          'Variable cost per unit is constant|Bulk discounts lower material cost; overtime raises labour cost.',
          'Selling price is constant|Higher volume may need lower prices or discounts.',
          'Production equals sales|Inventory may rise or fall.',
          'A single product|Most firms sell several products with different contributions.',
          'Costs can be split neatly|Semi-variable costs are hard to divide accurately.') +
        `<p>The figures are also forecasts. If the estimates of cost and demand are poor, so is the break-even point. And the analysis is purely financial: it says nothing about quality, competitors or the reaction of customers.</p>` +
        ex(`<p>"Break-even analysis is of limited use to a business." Evaluate this statement for a small firm launching one new product.</p><p><b>Model answer.</b> <i>Useful:</i> the firm sells one product, so the single-product assumption fits. The owner can see quickly that, say, 3,000 units are needed before any profit is made and can judge whether the market is large enough. The margin of safety measures risk, and the bank will expect this calculation in a business plan. What-if tests on price can be done in minutes. <i>Limited:</i> the costs are estimates for a new product and may be wrong. Price may have to be cut to reach higher volumes, so the revenue line is not straight. Fixed costs may step up if demand is strong. The analysis ignores cash flow timing. <i>Judgement:</i> for a new single-product firm the technique is valuable as a first planning tool, but it should be used together with a cash budget and updated when real cost data are known. So the statement is only partly true.</p>`) +
        `<h4>Marginal costing compared with absorption costing</h4><p>Absorption costing is needed for inventory valuation in financial statements and for setting long-run prices that cover all costs. Marginal costing is better for short-term decisions, because it shows how profit changes with volume. The two methods and their different profit figures are compared fully in Unit 2.</p>` +
        ex(`<p>A firm sells two products in a constant mix of 2 units of A (contribution £6 each) to 1 unit of B (contribution £9). Fixed costs are £42,000. Find break-even.</p><p>Contribution per "batch" of 2A + 1B = 12 + 9 = £21. Batches = 42,000 ÷ 21 = 2,000. Break-even = <b>4,000 units of A and 2,000 units of B</b>.</p>`) +
        tip(`<p>When asked for limitations, link each one to an assumption. "The model assumes X, but in practice Y, so the break-even point may be Z." That is a full chain of reasoning.</p>`) +
        trap(`<p>Do not write that break-even analysis "tells the firm how much it will sell". It tells the firm how much it <b>needs</b> to sell.</p>`) }
    ] },
    { g: U1, n: 'Job and batch costing', s: [
      { t: '18.1 Job costing', b: K(
        `<b>Job costing</b> is used when each order is different and made to a customer's requirements (printing, repairs, building work).`,
        `Each job has a <b>job cost sheet</b> collecting direct materials, direct labour, direct expenses and absorbed overheads.`,
        `Total cost + profit = selling price (quotation).`,
        `Profit may be set as a <b>mark-up on cost</b> or as a <b>margin on selling price</b>.`,
        `Comparing actual job cost with the estimate shows whether the job was profitable.`) +
        `<h4>Building a quotation</h4><ol><li>Estimate materials from the specification, at expected prices.</li><li>Estimate labour hours in each department × the hourly rate.</li><li>Add direct expenses, such as hire of special tools.</li><li>Add production overheads using the absorption rates.</li><li>Add a percentage for administration and selling overheads if the firm does so.</li><li>Add profit.</li></ol>` +
        ex(`<p>A printer is asked to quote for a job. Materials: paper £350 and ink £70. Labour: 12 hours at £15 per hour. Production overheads are absorbed at £10 per labour hour. The firm requires a profit margin of 20% on selling price.</p>` +
          tb('Job cost|£', 'Direct materials (350 + 70)|420', 'Direct labour (12 × £15)|180', 'Prime cost|600', 'Production overheads (12 × £10)|120', 'Total cost|720', 'Profit (20% of selling price = 25% of cost)|180', 'Quoted price|900') +
          `<p>A margin of 20% on price means cost is 80% of price. Price = 720 ÷ 0.80 = <b>£900</b>. Check: 180 ÷ 900 = 20%.</p>`) +
        ex(`<p>The job actually used paper costing £380 and took 14 hours. Calculate the actual profit.</p><p>Materials 380 + 70 = 450. Labour 14 × 15 = 210. Overheads 14 × 10 = 140. Total cost = £800. Profit = 900 − 800 = <b>£100</b>, a margin of 11.1% instead of 20%. Management should investigate the extra paper (waste or price rise?) and the extra two hours.</p>`) +
        fig(380, 150, bx(20, 15, 150, 120, '', 'd') + T(95, 32, 'JOB COST SHEET', 'middle', 'g') + L(30, 40, 160, 40, 'd') + T(30, 58, 'Materials', 'start', 'sm') + T(160, 58, '420', 'end') + T(30, 76, 'Labour', 'start', 'sm') + T(160, 76, '180', 'end') + T(30, 94, 'Overheads', 'start', 'sm') + T(160, 94, '120', 'end') + L(30, 102, 160, 102, 'd') + T(30, 120, 'Total cost', 'start', 'g') + T(160, 120, '720', 'end', 'g') + A(170, 75, 220, 75, 'g') + bx(220, 55, 60, 40, '+ profit', 'b') + A(280, 75, 310, 75, 'g') + bx(310, 55, 60, 40, '£900', 'g fill') + T(340, 110, 'quotation', 'middle', 'sm'), 'A job cost sheet collects all costs of one order; profit is added to give the price.') +
        `<h4>Benefits and problems of job costing</h4><p>Benefits: the profit or loss on every job is known; past jobs help to estimate future ones; inefficiency is located. Problems: a great deal of record keeping (time sheets, requisitions for each job); overhead absorption is only an estimate; a quotation that is too high loses the order and one that is too low loses money.</p>` +
        tip(`<p>Check whether profit is "on cost" or "on selling price". For a margin of m%, divide total cost by (100 − m)%.</p>`) +
        trap(`<p>Adding 20% to cost (720 × 1.2 = £864) gives a mark-up of 20%, not a margin of 20%. The margin would be only 16.7%.</p>`) },
      { t: '18.2 Batch costing', b: K(
        `<b>Batch costing</b> is used when a quantity of identical units is made together (bread, shoes, printed books, machine parts).`,
        `The batch is costed like a job; then cost per unit = ` + f('total batch cost', 'number of good units') + `.`,
        `<b>Set-up costs</b> (preparing the machines for the batch) are part of the batch cost.`,
        `Larger batches spread the set-up cost over more units, lowering unit cost.`,
        `Rejected units raise the cost per good unit.`) +
        ex(`<p>A factory makes a batch of 500 metal brackets. Materials £1,500. Labour 60 hours at £12. Machine set-up £180. Overheads are absorbed at £10 per labour hour. Calculate the cost per bracket.</p>` +
          tb('Batch cost|£', 'Direct materials|1,500', 'Direct labour (60 × £12)|720', 'Set-up cost|180', 'Overheads (60 × £10)|600', 'Total batch cost|3,000', 'Cost per unit (3,000 ÷ 500)|6.00')) +
        ex(`<p>On inspection, 20 brackets are rejected and have no scrap value. Find the cost per good unit and the selling price to give a mark-up of 40%.</p><p>Good units = 480. Cost per good unit = 3,000 ÷ 480 = <b>£6.25</b>. Price = 6.25 × 1.40 = <b>£8.75</b>.</p>`) +
        ex(`<p>Effect of batch size. For the same product, compare the unit cost of a batch of 250 with a batch of 1,000. Materials are £3 per unit, labour and overheads are £2.64 per unit, and the set-up cost is £180 per batch.</p><p>Batch of 250: 250 × 5.64 + 180 = £1,590; per unit <b>£6.36</b>. Batch of 1,000: 1,000 × 5.64 + 180 = £5,820; per unit <b>£5.82</b>. The larger batch is 54p per unit cheaper, but more finished inventory must be stored and financed, and there is a greater risk of obsolescence.</p>`) +
        `<h4>Job, batch and other costing methods compared</h4>` +
        tb('|Job costing|Batch costing',
          'Output|One unique order|A group of identical units',
          'Cost unit|The job|The batch, then each unit',
          'Typical users|Garage repairs, builders, designers|Bakeries, clothing, furniture, printing',
          'Key record|Job cost sheet|Batch cost sheet',
          'Main difficulty|Accurate estimating for each new job|Choosing batch size; rejects; set-up time') +
        `<h4>Decisions on batch size</h4><p>In the example, materials £3.00 plus labour and overheads £2.64 give £5.64 that varies with the number of units, while the set-up cost is fixed per batch. Deciding batch size means balancing lower unit cost against storage cost and the risk that the goods will not sell. A firm that works "just in time" accepts higher set-up costs in return for lower inventory.</p>` +
        tip(`<p>Divide by <b>good</b> units when there are rejects with no value. If rejects can be sold as scrap, deduct the scrap income from the batch cost first.</p>`) +
        trap(`<p>Do not forget the set-up cost. It is a cost of the batch even though it does not vary with the number of units in the batch.</p>`) }
    ] },
    { g: U1, n: 'Social and ethical accounting', s: [
      { t: '19.1 Ethics for accountants', b: K(
        `<b>Ethics</b> are moral principles about what is right and wrong in professional behaviour.`,
        `<b>Integrity</b>: be honest and straightforward.`,
        `<b>Objectivity</b>: do not let bias, conflict of interest or pressure from others override professional judgement.`,
        `<b>Professional competence and due care</b>: keep knowledge up to date and work carefully.`,
        `<b>Confidentiality</b>: do not disclose information without authority, or use it for personal gain.`,
        `<b>Professional behaviour</b>: obey laws and regulations and avoid actions that discredit the profession.`) +
        `<h4>Why ethics matter in accounting</h4><p>Owners, lenders, employees and the tax authorities rely on accounts they cannot check for themselves. If accountants are willing to bend the figures, nobody can trust any accounts, and investment and lending become riskier and more expensive for everyone. Accounting standards reduce the room for manipulation, but they cannot remove judgement, so the honesty of the person preparing the figures is essential.</p>` +
        fig(400, 160, C(200, 82, 44, 'g fill') + T(200, 78, 'Ethical', 'middle', 'g') + T(200, 94, 'accountant', 'middle', 'g') + bx(5, 12, 110, 26, 'Integrity', 'b') + bx(285, 12, 110, 26, 'Objectivity', 'b') + bx(5, 126, 120, 26, 'Confidentiality', 'b') + bx(275, 126, 120, 26, 'Prof. behaviour', 'b') + bx(125, 2, 150, 24, 'Competence + care', 'b') + L(115, 34, 162, 60, 'd') + L(285, 34, 238, 60, 'd') + L(125, 130, 163, 106, 'd') + L(275, 130, 237, 106, 'd') + L(200, 26, 200, 38, 'd'), 'The five fundamental principles of professional ethics.') +
        tb('Situation|Principle at risk|Proper action',
          'The owner asks the accountant to leave out an unpaid supplier invoice so that profit looks higher for the bank.|Integrity|Refuse; include the liability; explain that the accounts would be misleading.',
          'The accountant is asked to value shares in a company owned by a close relative.|Objectivity|Declare the conflict of interest and step aside.',
          'A junior is asked to prepare a complex tax computation with no training.|Competence and due care|Say so; ask for supervision or training.',
          'A friend asks which customers of the firm are in financial difficulty.|Confidentiality|Decline to give any information.',
          'A manager suggests paying staff in cash to avoid payroll tax.|Professional behaviour|Refuse; this is illegal.') +
        ex(`<p>A sales director will receive a bonus if profit reaches £500,000. Draft profit is £492,000. She asks the accountant to count £10,000 of goods delivered in the first week of next year as this year's sales. Explain how the accountant should respond.</p><p>The request breaks the <b>realisation</b> and <b>accruals</b> concepts: the revenue belongs to next year. Agreeing would breach <b>integrity</b> (the accounts would be false) and <b>objectivity</b> (giving in to pressure). The accountant should refuse, explain the reasons, and, if pressure continues, report the matter to a senior director or the audit committee. Keeping a written note of the discussion is sensible.</p>`) +
        tip(`<p>In ethics questions: (1) name the principle, (2) explain why the situation threatens it, (3) say what the accountant should do. Three steps, three marks.</p>`) +
        trap(`<p>"The manager told me to do it" is not a defence. An accountant is personally responsible for acting ethically.</p>`) },
      { t: '19.2 Social accounting', b: K(
        `<b>Social accounting</b> considers the effect of business decisions on people and the environment, not only on profit.`,
        `<b>Stakeholders</b>: owners, employees, customers, suppliers, lenders, the local community, government, the environment.`,
        `Social <b>costs</b>: pollution, redundancy, congestion, noise. Social <b>benefits</b>: jobs, training, safer products, community support.`,
        `Traditional accounts record only items with a money value to the business (money measurement concept).`,
        `Decisions that are best financially may have high social costs, and the reverse. Good answers weigh both.`) +
        `<h4>Why businesses consider social factors</h4><ul><li><b>Reputation</b>: customers and investors increasingly avoid firms that behave badly.</li><li><b>Law</b>: regulations on pollution, health and safety, and minimum wages carry fines.</li><li><b>Staff</b>: a firm that treats employees well finds it easier to recruit and keep them.</li><li><b>Long-term profit</b>: ignoring social costs can bring boycotts, legal claims and loss of licences.</li></ul>` +
        fig(400, 150, bx(150, 55, 100, 40, 'Business', 'g fill') + bx(10, 10, 100, 26, 'Owners', 'b') + bx(150, 5, 100, 26, 'Employees', 'b') + bx(290, 10, 100, 26, 'Customers', 'b') + bx(10, 114, 100, 26, 'Community', 'b') + bx(150, 119, 100, 26, 'Environment', 'b') + bx(290, 114, 100, 26, 'Government', 'b') + L(110, 30, 150, 58, 'd') + L(200, 31, 200, 55, 'd') + L(290, 30, 250, 58, 'd') + L(110, 120, 150, 92, 'd') + L(200, 119, 200, 95, 'd') + L(290, 120, 250, 92, 'd'), 'A decision by the business affects many stakeholder groups.') +
        `<h4>Typical decisions with social effects</h4>` +
        tb('Decision|Financial effect|Social effect',
          'Move production to a country with lower wages|Lower costs, higher profit|Redundancies at home; jobs created abroad; possible poor working conditions',
          'Replace workers with machines|Lower labour cost; more consistent quality|Job losses; remaining staff may need retraining',
          'Buy cheaper, non-recyclable packaging|Lower material cost|More waste; damage to image',
          'Install filters to cut factory emissions|Capital cost and running cost|Cleaner air; better health locally; good publicity',
          'Close an unprofitable branch in a small town|Losses avoided|Loss of local jobs and service') +
        ex(`<p>A company can save £120,000 a year by closing its factory canteen and ending free staff transport. Evaluate the proposal.</p><p><b>For:</b> profit rises by £120,000, which could fund investment or dividends; the canteen is not part of the core business. <b>Against:</b> staff lose real benefits, so morale and productivity may fall and good workers may leave; recruiting and training replacements costs money; without transport, lateness and absence may rise; the local community may view the firm as a poor employer. <b>Judgement:</b> the saving is certain but the costs are hard to measure. If labour turnover rose only a little, the saving could be lost. A compromise, such as a subsidised rather than free canteen, may keep most of the saving with less damage. The decision should not be made on the £120,000 alone.</p>`) +
        `<h4>Limits of social accounting</h4><p>Social costs and benefits are difficult to measure in money, so reports are subjective and hard to compare. There is no single required format. Some firms publish only the good news. Even so, considering stakeholders leads to better long-term decisions.</p>` +
        tip(`<p>Whenever a costing or investment question ends with "evaluate", add at least one non-financial or social point. It shows the examiner you can see beyond the calculation.</p>`) +
        trap(`<p>Do not conclude that the business must always choose the socially best option. A business that makes losses cannot employ anyone. Balance the two sides.</p>`) }
    ] }
  ]);
})();
