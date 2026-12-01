/* EduVerse — Edexcel IAL Accounting (YAC11) detailed notes, part 8. Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var tb = function () { var a = arguments, h = '<table>', i, cell = function (i) { return function (c) { return (i ? '<td>' : '<th>') + c + (i ? '</td>' : '</th>'); }; }; for (i = 0; i < a.length; i++) { h += '<tr>' + a[i].split('|').map(cell(i)).join('') + '</tr>'; } return h + '</table>'; };
  var K = function () { return '<ul>' + [].map.call(arguments, function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; };
  var bx = function (x, y, w, h, s, c, tc) { return R(x, y, w, h, c) + T(x + w / 2, y + h / 2 + 4, s, 'middle', tc); };
  var U2 = 'Unit 2 · WAC12';
  N.part('alevel_edx/edx_acct_yac11', 8, [
    { g: U2, n: 'Break-even and marginal costing decisions', s: [
      { t: '28.1 Marginal and absorption costing profit statements', b: K(
        `<b>Marginal costing</b>: inventory is valued at <b>variable</b> production cost; all fixed costs are charged in the period.`,
        `<b>Absorption costing</b>: inventory is valued at <b>full</b> production cost, including a share of fixed production overheads.`,
        `If inventory <b>rises</b>, absorption profit is <b>higher</b> than marginal profit. If inventory <b>falls</b>, absorption profit is lower.`,
        `Difference in profit = change in inventory (units) × fixed overhead absorption rate per unit.`,
        `If production equals sales, the two methods give the same profit.`,
        `Over the whole life of a business, total profit is the same under both.`) +
        ex(`<p>Zebu Ltd makes 10,000 units and sells 8,000 at £30 each. There is no opening inventory. Variable production cost is £12 per unit. Fixed production overheads are £80,000, absorbed at £8 per unit. Prepare both profit statements.</p>` +
          tb('Marginal costing|£|£', 'Revenue (8,000 × £30)||240,000', 'Variable cost of production (10,000 × £12)|120,000|', 'Closing inventory (2,000 × £12)|(24,000)|', 'Variable cost of sales||(96,000)', 'Contribution||144,000', 'Fixed production overheads||(80,000)', 'Profit||64,000') +
          tb('Absorption costing|£|£', 'Revenue||240,000', 'Full cost of production (10,000 × £20)|200,000|', 'Closing inventory (2,000 × £20)|(40,000)|', 'Cost of sales||(160,000)', 'Profit||80,000') +
          `<p>Difference = 80,000 − 64,000 = £16,000 = 2,000 units × £8. Under absorption costing, £16,000 of this year's fixed overheads is carried forward in closing inventory to next year.</p>`) +
        ex(`<p>Next year Zebu makes 9,000 units and sells 11,000 (using the 2,000 in inventory). Costs and price are unchanged; fixed overheads of £80,000 are still absorbed at £8 per unit on a normal output of 10,000 units, so £8,000 is under-absorbed. Find both profits.</p><p>Marginal: contribution 11,000 × (30 − 12) = 198,000; less fixed 80,000; profit <b>£118,000</b>.</p><p>Absorption: gross profit 11,000 × (30 − 20) = 110,000; less under-absorbed overhead (80,000 − 9,000 × 8) = 8,000; profit <b>£102,000</b>.</p><p>Difference = £16,000 again, this time with marginal higher, because inventory fell by 2,000 units. Over the two years both methods total £182,000.</p>`) +
        tb('|Marginal costing|Absorption costing',
          'Inventory value|Variable production cost|Full production cost',
          'Fixed production overheads|Period cost|Product cost, carried in inventory',
          'Key figure|Contribution|Gross profit',
          'Best use|Short-term decisions, break-even, control|External reporting (IAS 2), long-run pricing',
          'Weakness|May lead to prices that do not cover fixed costs|Profit can be raised by producing for inventory; apportionment is arbitrary') +
        `<h4>Why managers prefer marginal costing for decisions</h4><p>Under absorption costing, a manager could increase reported profit simply by producing more than is sold, because more fixed overhead is carried forward in inventory. Marginal profit depends only on sales, so it cannot be manipulated in this way and shows clearly how profit responds to volume.</p>` +
        tip(`<p>Check your two profits with the reconciliation: change in inventory × fixed overhead per unit. If it does not agree, one statement is wrong.</p>`) +
        trap(`<p>In the marginal statement the <b>whole</b> fixed overhead of the period is deducted, not just the part relating to units sold.</p>`) },
      { t: '28.2 Make or buy decisions', b: K(
        `Compare the <b>relevant cost</b> of making (usually the variable cost) with the purchase price from an outside supplier.`,
        `<b>Fixed costs that will not change</b> are irrelevant and must be ignored.`,
        `Fixed costs that are <b>avoidable</b> if production stops are relevant.`,
        `If buying frees capacity that can earn contribution elsewhere, that contribution is an <b>opportunity cost</b> of making.`,
        `Non-financial factors: quality, reliability of delivery, control, confidentiality, effect on staff.`) +
        ex(`<p>Impala Ltd makes 5,000 units a year of a component. Costs per unit: materials £8, labour £4, variable overheads £2, absorbed fixed overheads £5; total £19. A supplier offers the component at £16. The fixed overheads would not change. Should Impala make or buy?</p>` +
          tb('Per unit|Make £|Buy £', 'Materials|8|', 'Labour|4|', 'Variable overheads|2|', 'Purchase price||16', 'Relevant cost|14|16') +
          `<p>Making costs £2 less per unit. Annual saving from making = 5,000 × 2 = <b>£10,000</b>. <b>Continue to make.</b> The total cost of £19 is misleading: the £5 of fixed overhead would still be paid if the component were bought.</p>`) +
        ex(`<p>If Impala bought the component, the factory space could be used to make another product giving a contribution of £15,000 a year. Does this change the decision?</p><p>Buying costs an extra £10,000 but earns £15,000 in new contribution: net gain <b>£5,000</b>. On financial grounds Impala should now <b>buy</b>. Another way to see it: the true cost of making is 14 + (15,000 ÷ 5,000) = £17 per unit, which is above the £16 purchase price.</p>`) +
        ex(`<p>Avoidable fixed cost. Return to the first case, but suppose that stopping production would allow a supervisor costing £12,000 a year to be released. Decide.</p><p>Cost of making = 5,000 × 14 + 12,000 = £82,000. Cost of buying = 5,000 × 16 = £80,000. Buying is cheaper by <b>£2,000</b>. The margin is small, so non-financial factors will be decisive.</p>`) +
        tb('Reasons to keep making|Reasons to buy in',
          'Control over quality and timing|Supplier may have specialist skill and lower cost',
          'No dependence on a supplier who may raise prices or fail|Frees capacity, management time and capital',
          'Keeps skilled workers employed; protects morale|Converts fixed cost into variable cost, lowering break-even',
          'Protects confidential designs|Supplier carries the risk of obsolete equipment') +
        `<h4>Method</h4><ol><li>List the costs of making that would be <b>saved</b> by buying (variable costs and any avoidable fixed costs).</li><li>Compare with the purchase cost.</li><li>Add any opportunity cost or benefit from the freed capacity.</li><li>Consider non-financial factors and recommend.</li></ol>` +
        tip(`<p>State in words that general fixed overheads are ignored "because they are incurred whichever option is chosen". This sentence shows the examiner you understand relevance.</p>`) +
        trap(`<p>Do not compare the supplier's price with the full absorption cost (£19). That comparison wrongly suggests buying is cheaper.</p>`) },
      { t: '28.3 Special orders', b: K(
        `A <b>special order</b> is a one-off order at a price below the normal selling price.`,
        `If there is <b>spare capacity</b>, accept when the price is above the <b>marginal cost</b> of the order, so that it gives positive contribution.`,
        `Fixed costs are already covered by normal sales, so any extra contribution is extra profit.`,
        `Include any <b>extra costs</b> caused by the order (special packaging, delivery, a tool).`,
        `If there is no spare capacity, the contribution lost on displaced normal sales is an opportunity cost.`) +
        ex(`<p>Nuru Ltd (selling price £50, variable cost £30, fixed costs £60,000) has capacity for 5,000 units and budgeted sales of 4,000. An overseas customer offers to buy 500 units at £38 each. Special packaging will cost £1,000 in total. Should the order be accepted?</p>` +
          tb('Special order|£', 'Revenue (500 × £38)|19,000', 'Variable costs (500 × £30)|(15,000)', 'Special packaging|(1,000)', 'Additional contribution|3,000') +
          `<p>There is spare capacity of 1,000 units and fixed costs do not change, so profit rises by <b>£3,000</b>, from £20,000 to £23,000. <b>Accept</b>, subject to the non-financial points below. The full cost per unit at 4,000 units is 30 + 60,000 ÷ 4,000 = £45, which is above the £38 offered, but that comparison is not relevant here.</p>`) +
        ex(`<p>What is the lowest price Nuru could accept for this order without reducing profit?</p><p>Total relevant cost = 15,000 + 1,000 = £16,000. Minimum price = 16,000 ÷ 500 = <b>£32 per unit</b>.</p>`) +
        ex(`<p>Suppose the order were for 1,400 units at £38, with packaging of £1,000, and capacity is still 5,000 units. Decide.</p><p>Spare capacity is only 1,000 units, so 400 normal sales would be lost. Contribution from the order = 1,400 × (38 − 30) − 1,000 = £10,200. Contribution lost on normal sales = 400 × 20 = £8,000. Net gain = <b>£2,200</b>. Still worth accepting on the figures, but the gain is small and regular customers would be let down.</p>`) +
        `<h4>Non-financial factors</h4><ul><li>Will regular customers hear of the lower price and demand the same? This is less likely if the order is in a separate market, such as overseas.</li><li>Could the order lead to repeat business at better prices?</li><li>Is the customer creditworthy? Are there exchange rate risks?</li><li>Will it keep the workforce employed during a quiet period?</li><li>Is spare capacity really available, or will overtime be needed at premium rates?</li><li>Selling below full cost cannot be a long-term policy: in the long run prices must cover all costs.</li></ul>` +
        tb('Situation|Decision rule',
          'Spare capacity, no effect on normal sales|Accept if price exceeds variable cost plus any extra costs of the order',
          'No spare capacity|Accept only if the order\'s contribution exceeds the contribution lost on displaced sales',
          'Extra fixed costs needed (for example hiring a machine)|Deduct them from the order\'s contribution') +
        tip(`<p>Present the answer as "additional revenue less additional costs = additional contribution". Then state the new total profit.</p>`) +
        trap(`<p>Do not reject an order just because the price is below full cost. With spare capacity, what matters is whether it adds contribution.</p>`) },
      { t: '28.4 Limiting factors', b: K(
        `A <b>limiting factor</b> (key factor) is a resource in short supply that restricts output: labour hours, material, machine hours.`,
        `When one factor is limited, maximise profit by maximising <b>contribution per unit of the limiting factor</b>.`,
        `Steps: contribution per unit → contribution per unit of scarce resource → <b>rank</b> → allocate the resource in rank order up to maximum demand.`,
        `Fixed costs do not affect the ranking.`,
        `Ranking by contribution per unit or by profit per unit gives the wrong answer.`) +
        ex(`<p>Kudu Ltd makes three products. Only 4,500 skilled labour hours are available next month. Fixed costs are £40,000.</p>` +
          tb('|A|B|C', 'Contribution per unit (£)|24|30|18', 'Labour hours per unit|2|3|1', 'Maximum demand (units)|1,000|800|1,500', 'Contribution per labour hour (£)|12|10|18', 'Rank|2|3|1') +
          `<p>Hours needed for full demand = 2,000 + 2,400 + 1,500 = 5,900, which is more than 4,500, so labour is a limiting factor.</p>` +
          tb('Product (in rank order)|Units|Hours used|Contribution £', 'C|1,500|1,500|27,000', 'A|1,000|2,000|24,000', 'B|333|999|9,990', 'Total||4,499|60,990', 'Fixed costs|||(40,000)', 'Maximum profit|||20,990') +
          `<p>After C and A, 4,500 − 3,500 = 1,000 hours remain: 1,000 ÷ 3 = 333 complete units of B. Check: 27,000 + 24,000 + 9,990 = 60,990.</p>`) +
        fig(400, 150, bx(5, 20, 90, 34, 'Contribution', 'd') + T(50, 68, 'per unit', 'middle', 'sm') + A(95, 37, 110, 37, 'd') + bx(110, 20, 90, 34, '÷ scarce', 'd') + T(155, 68, 'resource per unit', 'middle', 'sm') + A(200, 37, 215, 37, 'd') + bx(215, 20, 70, 34, 'Rank', 'g fill') + A(285, 37, 300, 37, 'd') + bx(300, 20, 95, 34, 'Allocate', 'g') + T(347, 68, 'up to demand', 'middle', 'sm') + T(200, 110, 'B has the highest contribution per unit (£30)', 'middle', 'sm') + T(200, 128, 'but the lowest per hour (£10), so it is made last', 'middle', 'sm'), 'The four steps for a limiting factor problem.') +
        `<h4>Why contribution per unit is the wrong guide</h4><p>If Kudu made B first because it has the highest contribution per unit: B 800 units (2,400 hours, £24,000); then A 1,000 units (2,000 hours, £24,000); then C 100 units (100 hours, £1,800). Total contribution = £49,800, which is £11,190 less than the best plan. Each scarce hour must be used where it earns the most.</p>` +
        ex(`<p>Kudu could hire extra skilled labour at an overtime premium of £6 per hour above the normal rate. Is it worth doing to meet the unsatisfied demand for B?</p><p>B earns £10 contribution per hour at normal rates. With a premium of £6, the extra contribution is 10 − 6 = <b>£4 per hour</b>, which is still positive. Unsatisfied demand is 800 − 333 = 467 units, needing 1,401 hours: extra contribution about 1,401 × 4 = £5,604. Worth doing, if the workers are available and quality is maintained.</p>`) +
        `<h4>Other considerations</h4><p>Dropping or limiting a product may lose customers who buy the whole range. Contracts may require minimum quantities of some products: satisfy those first, then rank the rest. In the longer term the firm should remove the constraint by training staff, buying machines or finding another material supplier.</p>` +
        tip(`<p>First prove that there is a limiting factor by calculating the resource needed for full demand. This working is often worth a mark.</p>`) +
        trap(`<p>Round <b>down</b> the units of the last product. You cannot make part of a unit and you cannot use hours you do not have.</p>`) },
      { t: '28.5 Closing a department or discontinuing a product', b: K(
        `A product or department that shows a <b>loss</b> after apportioned fixed costs may still make a positive <b>contribution</b>.`,
        `If it is closed, its contribution is lost, but general fixed costs <b>remain</b> and must be carried by the others.`,
        `Decision rule: keep it if contribution exceeds the fixed costs that would be <b>avoided</b> by closing.`,
        `Consider effects on sales of other products (complementary goods) and on staff and customers.`,
        `Consider alternative uses of the freed resources.`) +
        ex(`<p>Oryx Stores has three departments. General fixed costs of £60,000 are shared equally. The directors want to close Z because it makes a loss.</p>` +
          tb('|X £|Y £|Z £|Total £', 'Revenue|100,000|80,000|60,000|240,000', 'Variable costs|(60,000)|(50,000)|(45,000)|(155,000)', 'Contribution|40,000|30,000|15,000|85,000', 'Apportioned fixed costs|(20,000)|(20,000)|(20,000)|(60,000)', 'Profit / (loss)|20,000|10,000|(5,000)|25,000') +
          `<p>If Z closes and no fixed costs are saved: contribution 40,000 + 30,000 = £70,000; fixed costs £60,000; profit <b>£10,000</b>. Profit falls by £15,000, which is exactly Z's contribution. <b>Do not close Z.</b></p>`) +
        ex(`<p>Suppose £8,000 of the fixed costs is the salary of Z's manager, who would leave if Z closed. Re-evaluate.</p><p>Closing loses contribution of £15,000 and saves £8,000: profit falls by <b>£7,000</b> to £18,000. Z should still be kept. Z would be worth closing only if avoidable fixed costs were more than £15,000, or if the space could earn more than £7,000 net in another use.</p>`) +
        ex(`<p>The space used by Z could be rented out for £18,000 a year, and the manager (£8,000) would leave. Decide.</p><p>Benefit of closing = 18,000 + 8,000 = £26,000. Cost of closing = lost contribution £15,000. Net gain = <b>£11,000</b>; profit would be £36,000. On these figures close Z, unless customers of X and Y also come to the store because of Z.</p>`) +
        `<h4>Why the departmental "loss" misleads</h4><p>The £20,000 charged to Z is only a share of costs such as rent and head office salaries, divided by an arbitrary rule. Those costs do not disappear with Z. The useful question is not "does Z cover its share?" but "what changes if Z goes?"</p>` +
        `<h4>Non-financial factors</h4><ul><li>Redundancies and the effect on the morale of remaining staff.</li><li>Customers may shop elsewhere if the range is reduced.</li><li>Damage to the reputation of the business in the community.</li><li>Could Z be made profitable instead: higher prices, lower variable costs, more promotion?</li></ul>` +
        ex(`<p>Summary evaluation. "A business should always stop selling a product that makes a loss." Evaluate.</p><p><b>Model answer.</b> The statement is too simple. A product showing a loss under absorption costing may still give a positive contribution towards fixed costs, as department Z did (£15,000); dropping it would lower total profit. It may also support sales of other products or be at an early stage of its life. On the other hand, if a product has a negative contribution, or if closing it saves avoidable fixed costs greater than its contribution, or frees resources for a better use, then stopping it raises profit. In the long run every product must help cover fixed costs. <b>Judgement:</b> the decision should be based on contribution, avoidable costs and alternative uses, not on the reported loss alone.</p>`) +
        tip(`<p>Set out a "before and after" comparison of total profit. It makes the effect of the closure obvious and is easy to mark.</p>`) +
        trap(`<p>Do not remove the apportioned fixed costs of the closed department unless the question says they are avoidable.</p>`) }
    ] },
    { g: U2, n: 'Information and communication technology in accounting', s: [
      { t: '29.1 How ICT is used in accounting', b: K(
        `<b>Accounting software</b> records transactions once and updates the ledgers, control accounts and reports automatically.`,
        `Integrated modules: sales ledger, purchases ledger, general ledger, inventory control, payroll, non-current assets.`,
        `<b>Spreadsheets</b> are used for budgets, cash flow forecasts, variance reports and what-if analysis.`,
        `Reports are produced on demand: trial balance, financial statements, aged receivables, inventory lists.`,
        `Other uses: online banking and payments, electronic invoicing, e-commerce, email, cloud storage and remote access.`,
        `Benefits: <b>speed, accuracy, up-to-date information, lower clerical cost, better control</b>.`) +
        fig(400, 170, bx(150, 65, 100, 40, 'General ledger', 'g fill') + bx(10, 10, 100, 28, 'Sales ledger', 'b') + bx(150, 5, 100, 28, 'Inventory', 'b') + bx(270, 10, 125, 28, 'Purchases ledger', 'b') + bx(10, 132, 100, 28, 'Payroll', 'b') + bx(270, 132, 125, 28, 'Asset register', 'b') + bx(150, 137, 100, 28, 'Reports', 'g') + L(110, 32, 150, 68, 'd') + L(200, 33, 200, 65, 'd') + L(270, 36, 250, 68, 'd') + L(110, 138, 150, 102, 'd') + L(270, 134, 250, 102, 'd') + A(200, 105, 200, 137, 'g'), 'An integrated accounting system: one entry updates every linked module.') +
        `<h4>One entry, many updates</h4><p>In a manual system a credit sale is written on an invoice, listed in the sales day book, posted to the customer's account, and later the day book total is posted to the Sales account and the control account. In an integrated computer system the invoice is entered once. The software then updates the customer's account, the Sales account, the control account and the inventory record at the same moment, and can print the invoice and the monthly statement.</p>` +
        tb('Task|How ICT helps',
          'Double entry|Entries are posted automatically; debits always equal credits',
          'Control accounts and trial balance|Always in agreement; produced instantly',
          'Credit control|Aged receivables report shows overdue debts; reminder letters are generated',
          'Inventory|Levels update with each sale and purchase; reorder alerts',
          'Payroll|Tax and other deductions are calculated; payslips printed; bank transfers made',
          'Budgeting|Spreadsheets recalculate at once when an assumption changes',
          'Year end|Financial statements produced directly from the ledger') +
        ex(`<p>Explain how a spreadsheet helps a manager prepare a cash budget.</p><p>The manager enters the assumptions (sales, credit terms, costs) once and builds formulas for receipts, payments and balances. If sales are then expected to be 10% lower, changing one cell recalculates every month in seconds. Several versions (best, expected, worst case) can be compared, and charts can be produced to show the bank the forecast. Doing this by hand would take hours and risk arithmetic errors.</p>`) +
        ex(`<p>State three errors that accounting software prevents and one type that it cannot prevent.</p><p>Prevented: (1) single-sided entries, because the program will not accept a debit without a credit; (2) addition (casting) errors; (3) transposition between the day book and the ledger, because nothing is copied by hand. Not prevented: entering the wrong amount or the wrong customer in the first place, or leaving out a transaction entirely. "Rubbish in, rubbish out."</p>`) +
        `<h4>Benefits for decision making</h4><p>Because information is current, managers can act quickly: stop supplying a customer over the credit limit, reorder a fast-selling line, or see halfway through the month that costs are above budget. Year-end accounts are available sooner, which helps owners, lenders and tax returns.</p>` +
        tip(`<p>When you list benefits of ICT, give an accounting example for each one. "Faster" earns less than "faster: the trial balance is available at any time without manual balancing".</p>`) +
        trap(`<p>Do not claim that computerised accounts are free of errors. They are free of <b>arithmetic and posting</b> errors only.</p>`) },
      { t: '29.2 Risks, costs and evaluation of computerised accounting', b: K(
        `Costs: hardware, software licences, installation, <b>staff training</b>, maintenance, upgrades.`,
        `Risks: system failure and loss of data, viruses and hacking, fraud, input errors, dependence on suppliers.`,
        `<b>Security</b> measures: passwords and access levels, regular backups kept off-site, anti-virus software, firewalls, encryption, audit trails.`,
        `Staff issues: fear of change, need for retraining, possible redundancies, health concerns from screen work.`,
        `<b>Data protection</b> law requires personal data to be kept secure and used only for proper purposes.`,
        `An evaluation weighs long-term savings and better information against set-up cost and risk.`) +
        tb('Advantages of computerised accounting|Disadvantages of computerised accounting',
          'Speed: large volumes processed quickly.|Initial cost of equipment, software and conversion.',
          'Accuracy: automatic calculations and double entry.|Training cost and time; staff resistance.',
          'Instant reports and up-to-date balances.|Breakdowns or power cuts stop all work.',
          'Lower clerical cost in the long run.|Risk of data loss, hacking, viruses.',
          'Improved credit and inventory control.|Errors in input are processed without question.',
          'Easy storage, backup and retrieval of records.|Software becomes outdated; upgrade and support fees.',
          'Professional documents; legal and tax reporting made easier.|Fraud can be harder to see without a paper trail.') +
        `<h4>Changing from a manual to a computerised system</h4><ol><li>Choose software that fits the size and type of business.</li><li>Train staff before the change.</li><li>Transfer opening balances and check them against the manual trial balance.</li><li>Run the two systems <b>in parallel</b> for a short period and compare results, or change over in stages.</li><li>Set up passwords, backups and access rights from the first day.</li></ol>` +
        ex(`<p>A wholesaler with 600 credit customers and 4 accounts clerks keeps manual records. The owner is considering an accounting package costing £15,000 to install, plus £3,000 a year for support. It is expected that one clerk's post (£18,000 a year) will no longer be needed. Evaluate the proposal.</p><p><b>Model answer.</b> <i>For:</i> annual saving of 18,000 − 3,000 = £15,000, so the £15,000 cost is recovered in about one year (payback 1 year). With 600 customers, automatic statements and an aged receivables report should speed up collection and reduce irrecoverable debts. Inventory records would update with each sale, reducing stock-outs and excess inventory. Month-end figures would be available at once for decisions. <i>Against:</i> the remaining staff need training and may resist; the redundancy may cost money and harm morale; data must be converted accurately; a system failure would stop invoicing; security measures and backups are essential; support fees may rise. <i>Judgement:</i> for a business of this size the benefits clearly outweigh the costs, and the investment pays back quickly. The change should go ahead, with parallel running at first, proper training and strict backup and password controls.</p>`) +
        ex(`<p>Describe two controls that reduce the risk of fraud in a computerised accounting system.</p><p>(1) <b>Access levels</b>: each user has a password and can use only the functions needed for the job. For example, the clerk who enters supplier invoices cannot also authorise payments. (2) <b>Audit trail</b>: the system logs who entered or changed each transaction and when, so unusual entries can be traced to a person.</p>`) +
        `<h4>Wider effects of ICT</h4><p>Online banking gives daily bank reconciliations instead of monthly ones. Cloud-based systems let the accountant and the owner see the same live figures from different places. Electronic payments reduce the handling of cash and cheques. But more sensitive data is held electronically, so the cost of security failures is higher.</p>` +
        tip(`<p>For "evaluate the introduction of ICT", include one short calculation if figures are given (payback or annual saving), then the non-financial points, then a judgement tied to the size of the business.</p>`) +
        trap(`<p>Do not write only about hardware and software costs. Training, conversion and security are the points that candidates most often forget.</p>`) }
    ] },
    { g: U2, n: 'Examination technique and evaluation questions', s: [
      { t: '30.1 How marks are earned in accounting questions', b: K(
        `Questions are built on a <b>scenario</b>. Calculations, statements and written parts all refer to it.`,
        `Numerical parts are marked figure by figure, with <b>own-figure</b> marks: a later answer based correctly on an earlier wrong figure still scores.`,
        `Marks are given for <b>labels, headings and formats</b> as well as figures.`,
        `Written parts test four skills: <b>knowledge</b>, <b>application</b>, <b>analysis</b> and <b>evaluation</b>.`,
        `Command words tell you the skill: state, calculate, prepare, explain, analyse, evaluate, assess.`,
        `Workings must be shown; a wrong total with visible correct workings still earns most of the marks.`) +
        tb('Command word|What to do|Typical answer length',
          'State / identify / name|Give the fact with no explanation|A word or a line',
          'Calculate|Formula, figures, answer with units|A few lines',
          'Prepare|Produce the account or statement in correct format|A full layout',
          'Explain|Give a point and its reason or effect ("because", "so")|Two or three sentences per point',
          'Analyse|Break down into causes and consequences, using the data|A paragraph',
          'Evaluate / assess / advise|Argue both sides with evidence and reach a supported judgement|Several paragraphs and a conclusion') +
        `<h4>The four skills</h4><ul><li><b>Knowledge</b>: correct definitions, formulas, formats and rules.</li><li><b>Application</b>: using the names and numbers of the business in the question.</li><li><b>Analysis</b>: a chain of reasoning: "X happened, which caused Y, so the effect on profit is Z".</li><li><b>Evaluation</b>: weighing the arguments, noting what the answer depends on, and making a decision.</li></ul>` +
        ex(`<p>Show the difference between a knowledge answer and an analysis answer to: "Explain one effect on a company of issuing debentures instead of shares."</p><p><b>Knowledge only:</b> "Gearing will increase."</p><p><b>With application and analysis:</b> "Issuing £500,000 of 8% debentures raises gearing, because fixed-interest capital increases while equity is unchanged. Interest of £40,000 must be paid every year whatever the profit, so if profits fall the company may struggle to pay it, which raises the risk for ordinary shareholders. However, no new shares are issued, so existing shareholders keep control and EPS is not diluted."</p>`) +
        `<h4>Presentation that earns marks</h4><ul><li>Give every account and statement a full title: name, type of statement, period or date.</li><li>Use the correct IAS terms: revenue, inventory, trade receivables, trade payables, non-current assets, profit for the year.</li><li>Write narratives in full: "Balance b/d", "Income statement", not "bal" or "P&amp;L".</li><li>Rule off totals and bring balances down with dates.</li><li>Label workings (W1, W2) and cross-reference them.</li><li>Use brackets for negative figures.</li></ul>` +
        `<h4>Managing time</h4><p>Divide the time by the marks and keep to it. Start each numerical question by reading the requirement first, then the data, marking each note as you use it. If a statement does not balance, leave it and move on: the remaining marks elsewhere are worth more than the one or two for agreement. Never leave a written part blank; a short structured answer always earns something.</p>` +
        tip(`<p>Before the exam, practise writing out blank formats from memory: income statement, statement of financial position, statement of changes in equity, statement of cash flows, cash budget, manufacturing account.</p>`) +
        trap(`<p>Do not cross out workings when you change your mind unless you have replaced them. Crossed-out work that is not replaced can still be marked.</p>`) },
      { t: '30.2 Writing evaluation answers', b: K(
        `An evaluation needs <b>arguments for</b>, <b>arguments against</b> and a <b>conclusion</b>.`,
        `Each argument should be a chain: point → evidence from the case → consequence.`,
        `Use <b>figures</b> you calculated earlier in the question.`,
        `Include at least one <b>non-financial</b> or wider point.`,
        `The conclusion must <b>choose</b> and <b>justify</b>, and can say what it depends on.`,
        `One-sided answers are limited to the lower levels of the mark scheme, however long they are.`) +
        fig(400, 160, bx(20, 10, 160, 30, 'Points FOR', 'g fill') + bx(220, 10, 160, 30, 'Points AGAINST', 'b fillb') + T(100, 58, 'point + figure + so…', 'middle', 'sm') + T(300, 58, 'point + figure + so…', 'middle', 'sm') + A(100, 66, 170, 100, 'd') + A(300, 66, 230, 100, 'd') + bx(120, 100, 160, 30, 'CONCLUSION', 'g') + T(200, 148, 'decision + main reason + "it depends on…"', 'middle', 'sm'), 'The shape of a full-mark evaluation answer.') +
        `<h4>A reusable plan</h4><ol><li><b>Opening line</b> (optional): restate the decision to be made.</li><li><b>Two or three points in favour</b>, each developed.</li><li><b>Two or three points against</b>, each developed.</li><li><b>Wider factors</b>: reliability of forecasts, stakeholders, the long term.</li><li><b>Conclusion</b>: "Overall, … should … because …. This depends on …".</li></ol>` +
        `<h4>Useful linking phrases</h4>` +
        tb('Purpose|Phrases',
          'Developing a point|"This means that…", "As a result…", "which leads to…"',
          'Using evidence|"The NPV of +£10,840 shows…", "Gearing would rise from 0% to…"',
          'Introducing the other side|"However…", "On the other hand…", "A drawback is…"',
          'Weighing|"The more important factor is… because…", "In the short term… but in the long term…"',
          'Concluding|"Overall…", "On balance…", "Therefore the company should…", "provided that…"') +
        ex(`<p>A company must choose between Machine P and Machine Q (see 27.5). Write only the conclusion paragraph.</p><p><b>Model conclusion.</b> "Overall, the company should buy Machine P. Although Q pays back nine months sooner, P produces more than twice the net present value (£10,840 compared with £5,260) and a higher average rate of return, so it adds more to shareholder wealth, which is the main aim of investment. P's payback of 2.75 years is still within the company's three-year limit. This recommendation depends on the later cash flows of P being reliable; if the company's cash position were weak or the technology likely to change within three years, Q would be the safer choice."</p><p>Notice the four features: a decision, the deciding evidence, an acknowledgement of the other side, and a condition.</p>`) +
        ex(`<p>Improve this weak answer: "The business should use budgets because they are good for planning and control. Budgets help the business a lot. So the business should use budgets."</p><p><b>Improved.</b> "A cash budget would show this business that its bank balance is expected to be £8,000 overdrawn in February, so the owner can arrange an overdraft in advance and avoid unpaid bills. Monthly comparison with actual results would reveal overspending early. However, the figures are estimates: if a major customer delays payment, the budget will be wrong, and preparing it takes time the owner could spend selling. On balance the business should prepare at least a cash budget, because the cost of running out of cash is far greater than the few hours needed, but it should update the budget each month."</p>`) +
        `<h4>Checklist before you finish an evaluation</h4><ul><li>Have I used the name of the business and its figures?</li><li>Have I given both sides?</li><li>Does each point say "so what"?</li><li>Have I included something beyond the numbers?</li><li>Have I made a decision and justified it?</li></ul>` +
        tip(`<p>Plan the two sides in a quick two-column list before writing. Thirty seconds of planning produces a balanced answer and stops repetition.</p>`) +
        trap(`<p>A conclusion that only repeats the points already made ("there are advantages and disadvantages") is not a judgement. You must come down on one side.</p>`) }
    ] }
  ]);
})();
