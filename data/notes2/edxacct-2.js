/* EduVerse — Edexcel IAL Accounting (YAC11) detailed notes, part 2. Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var tb = function () { var a = arguments, h = '<table>', i, cell = function (i) { return function (c) { return (i ? '<td>' : '<th>') + c + (i ? '</td>' : '</th>'); }; }; for (i = 0; i < a.length; i++) { h += '<tr>' + a[i].split('|').map(cell(i)).join('') + '</tr>'; } return h + '</table>'; };
  var K = function () { return '<ul>' + [].map.call(arguments, function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; };
  var bx = function (x, y, w, h, s, c, tc) { return R(x, y, w, h, c) + T(x + w / 2, y + h / 2 + 4, s, 'middle', tc); };
  var U1 = 'Unit 1 · WAC11';
  N.part('alevel_edx/edx_acct_yac11', 2, [
    { g: U1, n: 'Year-end adjustments', s: [
      { t: '7.1 Accrued and prepaid expenses', b: K(
        `An <b>accrual</b> (accrued expense) is an expense used in the period but not yet paid. It is a <b>current liability</b>.`,
        `A <b>prepayment</b> is an amount paid in this period for a benefit in the next period. It is a <b>current asset</b>.`,
        `The expense in the income statement is the <b>amount that belongs to the year</b>, not the amount paid.`,
        `Formula: paid + opening prepaid − closing prepaid − opening accrued + closing accrued.`,
        `In the ledger the adjustment is carried down as a balance on the expense account.`) +
        `<h4>The idea</h4><p>The accruals concept says the income statement must show the expense <b>incurred</b> in the year, whatever was paid. So the cash paid is adjusted for amounts owing and amounts paid in advance at both ends of the year.</p>` +
        fig(400, 140, L(40, 60, 360, 60, 'd') + L(40, 50, 40, 70, 'd') + L(280, 30, 280, 110, 'd dash') + L(360, 50, 360, 70, 'd') + T(40, 88, '1 Oct paid', 'middle', 'sm') + T(280, 22, '31 Dec year end', 'middle', 'sm') + T(360, 88, '30 Sept', 'middle', 'sm') + R(40, 52, 80, 16, 'g fill') + T(80, 44, '3 months: expense £300', 'middle', 'g') + R(120, 52, 240, 16, 'b fillb') + T(240, 125, '9 months: prepayment £900 (asset)', 'middle', 'b'), 'Insurance of £1,200 paid on 1 October for one year. Only three months belong to this year.') +
        ex(`<p>Rent. On 1 January rent prepaid was £600. During the year £7,800 was paid. On 31 December rent prepaid was £650. Show the Rent account.</p>` +
          tb('Details|£|Details|£', 'Balance b/d (prepaid)|600|Income statement|7,750', 'Bank|7,800|Balance c/d (prepaid)|650', '|8,400||8,400', 'Balance b/d|650||') +
          `<p>Expense = 600 + 7,800 − 650 = <b>£7,750</b>.</p>`) +
        ex(`<p>Electricity. On 1 January £310 was owing. During the year £2,480 was paid. On 31 December £290 was owing. Show the account.</p>` +
          tb('Details|£|Details|£', 'Bank|2,480|Balance b/d (accrued)|310', 'Balance c/d (accrued)|290|Income statement|2,460', '|2,770||2,770', '||Balance b/d|290') +
          `<p>Expense = 2,480 − 310 + 290 = <b>£2,460</b>. Check: 310 + 2,460 = 2,770 = 2,480 + 290.</p>`) +
        `<h4>From a trial balance</h4><p>When the trial balance gives only the amount paid and a note of the closing adjustment: add a closing accrual to the expense; deduct a closing prepayment. Then show the accrual under current liabilities ("other payables") and the prepayment under current assets ("other receivables").</p>` +
        tip(`<p>Draw a quick time line when a payment covers months in two years. Count the months that fall in the current year and multiply.</p>`) +
        trap(`<p>Each year-end adjustment has <b>two</b> effects: one in the income statement and one in the statement of financial position. Forgetting the second one is why statements fail to balance.</p>`) },
      { t: '7.2 Income accrued and income received in advance', b: K(
        `<b>Accrued income</b>: income earned but not yet received. It is a <b>current asset</b>.`,
        `<b>Income received in advance</b> (deferred income): received before it is earned. It is a <b>current liability</b>.`,
        `Income accounts have credit entries for receipts, so the balances sit on the opposite sides to expense accounts.`,
        `Income for the year = received + opening in advance − closing in advance − opening accrued + closing accrued.`,
        `Typical items: rent receivable, commission receivable, interest receivable, club subscriptions.`) +
        `<h4>Ledger treatment</h4><p>A business sublets part of its building. The tenant sometimes pays late and sometimes early. The Rent receivable account collects the receipts on the credit side, and the amount transferred to the income statement is the rent <b>earned</b> in the year.</p>` +
        ex(`<p>On 1 January the tenant had paid £400 in advance. During the year £5,200 was received. On 31 December the tenant owed £300. Prepare the Rent receivable account.</p>` +
          tb('Details|£|Details|£', 'Income statement|5,900|Balance b/d (in advance)|400', '||Bank|5,200', '||Balance c/d (owing)|300', '|5,900||5,900', 'Balance b/d (accrued income)|300||') +
          `<p>Income = 400 + 5,200 + 300 = <b>£5,900</b>. The £300 owed is a debit balance: a current asset.</p>`) +
        ex(`<p>A trader receives commission. Opening accrued income £150. Received in the year £2,300. Closing accrued income £220. Find the income for the year.</p><p>2,300 − 150 + 220 = <b>£2,370</b>. The opening £150 was income of last year, so it is taken out.</p>`) +
        tb('Item|Balance b/d side|Statement of financial position',
          'Accrued expense|Credit|Current liability',
          'Prepaid expense|Debit|Current asset',
          'Accrued income|Debit|Current asset',
          'Income received in advance|Credit|Current liability') +
        `<h4>Combined accounts</h4><p>Sometimes one account is used for two similar items, such as "Rent and rates". It may then carry both a debit balance (rates prepaid) and a credit balance (rent accrued) at the same date. Bring both balances down separately. Never net them off.</p>` +
        tip(`<p>Ask "who owes whom at the year end?" If someone owes the business, it is an asset. If the business owes a service or money, it is a liability.</p>`) +
        trap(`<p>Do not treat income received in advance as extra income. It has to be deducted from receipts, because the business has not yet earned it.</p>`) },
      { t: '7.3 Depreciation: causes and methods', b: K(
        `<b>Depreciation</b> spreads the cost of a non-current asset, less residual value, over its useful life.`,
        `Causes: wear and tear, obsolescence, passage of time, depletion.`,
        `<b>Straight line</b>: ` + f('cost − residual value', 'useful life in years') + ` — the same charge each year.`,
        `<b>Reducing balance</b>: fixed % × net book value at the start of the year — a falling charge.`,
        `<b>Revaluation</b>: opening value + purchases − closing value — used for small tools and similar items.`,
        `Depreciation is a <b>non-cash</b> expense. It applies the accruals concept; it does not provide money for replacement.`) +
        `<h4>Why depreciate?</h4><p>A machine helps to earn income for several years. If the whole cost were charged in the year of purchase, that year would show a low profit and later years too high a profit. Matching part of the cost to each year gives a fair profit figure and a realistic asset value. Land normally has an unlimited life and is not depreciated.</p>` +
        ex(`<p>Straight line. A machine costs £22,000, has a life of 5 years and a residual value of £2,000.</p><p>Annual charge = (22,000 − 2,000) ÷ 5 = <b>£4,000</b>. As a percentage of cost this is 18.18%. Net book value after 3 years = 22,000 − 12,000 = £10,000.</p>`) +
        ex(`<p>Reducing balance. A vehicle costs £16,000 and is depreciated at 25% per year.</p>` +
          tb('Year|NBV at start £|Charge at 25% £|NBV at end £', '1|16,000|4,000|12,000', '2|12,000|3,000|9,000', '3|9,000|2,250|6,750') +
          `<p>Accumulated depreciation after three years = 4,000 + 3,000 + 2,250 = <b>£9,250</b>.</p>`) +
        ex(`<p>Revaluation. Loose tools were valued at £1,200 on 1 January. Tools costing £500 were bought in the year. On 31 December the tools were valued at £1,300.</p><p>Depreciation = 1,200 + 500 − 1,300 = <b>£400</b>.</p>`) +
        fig(380, 200, AX(50, 170, 35, 365, 15, 185, 'years', 'net book value') + plot(function (x) { return 16 - 3 * x; }, 0, 5, 50, 170, 58, 9, 'g') + plot(function (x) { return 16 * Math.pow(0.574, x); }, 0, 5, 50, 170, 58, 9, 'b') + T(215, 60, 'straight line', 'start', 'g') + T(120, 135, 'reducing balance', 'start', 'b') + T(44, 30, 'cost', 'end', 'sm') + T(340, 150, 'residual', 'middle', 'sm'), 'Straight line gives a constant fall. Reducing balance falls fast at first and then more slowly.') +
        tb('|Straight line|Reducing balance',
          'Charge each year|Equal|High early, low later',
          'Best for|Assets used evenly: buildings, fixtures, leases|Assets that lose value quickly: vehicles, computers',
          'Advantage|Simple; easy to compare years|Total of depreciation plus rising repairs is more even',
          'Net book value|Reaches residual value exactly|Never reaches zero') +
        `<h4>Part-year depreciation</h4><p>Read the policy in the question. Either "a full year in the year of purchase and none in the year of sale", or "month by month". Example: an asset costing £12,000 is bought on 1 October and depreciated at 20% straight line, month by month. Year to 31 December: 12,000 × 20% × 3 ÷ 12 = £600.</p>` +
        tip(`<p>Straight line percentages are applied to <b>cost</b>. Reducing balance percentages are applied to <b>cost less accumulated depreciation</b>. Underline the method in the question before you calculate.</p>`) +
        trap(`<p>"Depreciation saves cash for replacing the asset" is wrong. No cash moves. It only reduces reported profit, which may reduce drawings.</p>`) },
      { t: '7.4 Depreciation in the ledger and disposal of non-current assets', b: K(
        `The asset account stays at <b>cost</b>. Depreciation builds up in a separate <b>accumulated depreciation</b> (provision) account.`,
        `Yearly entry: debit Income statement, credit Accumulated depreciation.`,
        `<b>Net book value</b> (carrying amount) = cost − accumulated depreciation.`,
        `On sale, a <b>Disposal account</b> collects cost (debit), accumulated depreciation (credit) and proceeds (credit).`,
        `Proceeds &gt; NBV gives a <b>profit on disposal</b> (income). Proceeds &lt; NBV gives a <b>loss</b> (expense).`) +
        `<h4>Four steps on disposal</h4><ol><li>Debit Disposal, credit Asset at cost with the <b>cost</b>.</li><li>Debit Accumulated depreciation, credit Disposal with the <b>depreciation to date</b> on that asset.</li><li>Debit Bank (or the new asset account for a part-exchange), credit Disposal with the <b>proceeds</b>.</li><li>Balance the Disposal account. The difference goes to the income statement.</li></ol>` +
        ex(`<p>A machine cost £22,000 and is depreciated at £4,000 a year, with a full year charged in the year of purchase and none in the year of sale. It is sold in its fourth year for £9,500.</p><p>Accumulated depreciation = 3 × 4,000 = £12,000. NBV = £10,000. Proceeds £9,500. <b>Loss £500</b>.</p>` +
          tb('Disposal account: details|£|Details|£', 'Machinery at cost|22,000|Accumulated depreciation|12,000', '||Bank|9,500', '||Income statement (loss)|500', '|22,000||22,000')) +
        ex(`<p>Part-exchange. Instead of cash, the old machine above is traded in for a new machine with a price of £30,000. The supplier allows £9,500 for the old machine. How much is paid by cheque and what are the entries for the new machine?</p><p>Cheque = 30,000 − 9,500 = <b>£20,500</b>. Debit Machinery £30,000; credit Bank £20,500; credit Disposal £9,500 (the trade-in allowance is the "proceeds").</p>`) +
        `<h4>Showing non-current assets in the statement of financial position</h4>` +
        tb('|Cost £|Accumulated depreciation £|Carrying amount £', 'Equipment|40,000|16,000|24,000', 'Motor vehicles|16,000|9,250|6,750', '|56,000|25,250|30,750') +
        `<h4>What a profit or loss on disposal means</h4><p>A loss on disposal means too little depreciation was charged during the life of the asset. A profit means too much was charged. It is a correction of past estimates, not a trading gain.</p>` +
        ex(`<p>At 1 January vehicles at cost were £50,000 and accumulated depreciation was £18,000. During the year a vehicle that cost £10,000 (accumulated depreciation £6,000) was sold, and a new one was bought for £14,000. Depreciation is 20% on cost of vehicles held at the year end. Find the year-end figures.</p><p>Cost = 50,000 − 10,000 + 14,000 = £54,000. Charge = 20% × 54,000 = £10,800. Accumulated depreciation = 18,000 − 6,000 + 10,800 = £22,800. Carrying amount = 54,000 − 22,800 = <b>£31,200</b>.</p>`) +
        tip(`<p>Draw the three T accounts (cost, accumulated depreciation, disposal) even if the question asks only for one. It stops you forgetting to remove the old asset from both accounts.</p>`) +
        trap(`<p>The profit or loss on disposal is not proceeds minus cost. Always compare proceeds with <b>net book value</b>.</p>`) },
      { t: '7.5 Irrecoverable debts and the allowance for doubtful debts', b: K(
        `An <b>irrecoverable (bad) debt</b> is an amount that will definitely not be paid. Debit Irrecoverable debts, credit the customer.`,
        `An <b>allowance for doubtful debts</b> is an estimate of debts that may not be paid. No customer account is changed.`,
        `Only the <b>change</b> in the allowance goes to the income statement: an increase is an expense, a decrease is income.`,
        `Statement of financial position: trade receivables <b>less the whole allowance</b>.`,
        `Write off irrecoverable debts <b>first</b>, then calculate the allowance on what is left.`,
        `A debt recovered after being written off is income: debit Bank, credit Irrecoverable debts recovered.`) +
        `<h4>Why both are needed</h4><p>Prudence says assets must not be overstated. Receivables that will probably not pay should not be counted in full. Accruals says the loss should be charged in the year the sale was made, not the later year when the customer finally fails.</p>` +
        ex(`<p>Year 1. Trade receivables are £42,600. A debt of £600 is to be written off. The allowance is to be 5% of remaining receivables. The existing allowance is £1,800.</p><p>Receivables after write-off = 42,600 − 600 = £42,000. New allowance = 5% × 42,000 = £2,100. Increase = 2,100 − 1,800 = <b>£300</b>.</p><p>Income statement: irrecoverable debts £600; increase in allowance £300. Statement of financial position: 42,000 − 2,100 = <b>£39,900</b>.</p>` +
          tb('Allowance for doubtful debts: details|£|Details|£', 'Balance c/d|2,100|Balance b/d|1,800', '||Income statement|300', '|2,100||2,100')) +
        ex(`<p>Year 2. Receivables are £36,000 after write-offs. The rate stays at 5%.</p><p>New allowance = £1,800. Decrease = 2,100 − 1,800 = <b>£300</b>, added to gross profit as income. Statement of financial position: 36,000 − 1,800 = £34,200.</p>`) +
        `<h4>Ways of estimating the allowance</h4><ul><li>A fixed percentage of total receivables, based on experience.</li><li>A <b>specific</b> allowance for named doubtful customers plus a <b>general</b> percentage on the rest.</li><li>An <b>ageing schedule</b>: higher percentages for older debts, for example 1% under 30 days, 5% for 30 to 60 days, 20% over 60 days.</li></ul>` +
        ex(`<p>Receivables are £30,000. A specific allowance is needed for one debt of £2,000 in full, and a general allowance of 4% on the remainder.</p><p>General = 4% × (30,000 − 2,000) = £1,120. Total allowance = 2,000 + 1,120 = <b>£3,120</b>.</p>`) +
        `<h4>Reducing the risk of irrecoverable debts</h4><p>Check references before giving credit, set credit limits, send statements promptly, offer cash discount, chase overdue accounts, stop supplying slow payers, and consider factoring or credit insurance.</p>` +
        tip(`<p>If the trial balance already lists "Irrecoverable debts" as a debit, the receivables figure has already been reduced. Only deduct write-offs that appear in the <b>notes</b> below the trial balance.</p>`) +
        trap(`<p>Do not charge the full new allowance to the income statement every year. Charge only the increase, or credit only the decrease.</p>`) },
      { t: '7.6 Valuation of inventory', b: K(
        `Inventory is valued at the <b>lower of cost and net realisable value</b> (IAS 2).`,
        `<b>Cost</b> includes purchase price plus carriage inwards and any cost of bringing goods to their present place and condition.`,
        `<b>Net realisable value</b> (NRV) = expected selling price − costs to complete and sell.`,
        `Compare cost and NRV for <b>each item or group</b> separately, not in total.`,
        `An error in closing inventory changes this year's profit by the same amount and next year's profit in the opposite direction.`) +
        `<h4>Applying the rule</h4>` +
        ex(`<p>A shop has three product lines at the year end.</p>` +
          tb('Line|Cost £|NRV £|Lower £', 'A|1,200|1,500|1,200', 'B|900|700|700', 'C|2,000|2,300|2,000', 'Total|4,100|4,500|3,900') +
          `<p>Inventory is valued at <b>£3,900</b>. Comparing totals (4,100 against 4,500) would give 4,100, which ignores the loss on line B. That is not prudent.</p>`) +
        ex(`<p>Ten damaged units cost £60 each. They can be sold for £75 each after repair costs of £20 each and selling commission of £5 each. Find the value.</p><p>NRV per unit = 75 − 20 − 5 = £50. This is below cost of £60. Value = 10 × 50 = <b>£500</b>.</p>`) +
        `<h4>Effect of inventory errors</h4><p>Cost of sales = opening inventory + purchases − closing inventory. If closing inventory is <b>overstated</b> by £1,000, cost of sales is £1,000 too low and profit is £1,000 too high. Next year that figure becomes opening inventory, so cost of sales is £1,000 too high and profit £1,000 too low. Over the two years the errors cancel, but each year on its own is wrong.</p>` +
        tb('Error in closing inventory|Profit this year|Profit next year', 'Overstated|Overstated|Understated', 'Understated|Understated|Overstated') +
        `<h4>Goods on sale or return and inventory counts after the year end</h4><p>Goods sent to a customer on sale or return still belong to the business until the customer accepts them. They are included in inventory at cost and are not yet sales. If inventory is counted some days after the year end, work back: add the cost of goods sold since the year end and deduct the cost of goods bought since then.</p>` +
        ex(`<p>Inventory counted on 4 January is £18,400 at cost. Between 1 and 4 January, purchases were £2,100 and sales were £3,000 at a mark-up of 25% on cost. Find inventory at 31 December.</p><p>Cost of goods sold = 3,000 × 100 ÷ 125 = £2,400. Inventory at 31 December = 18,400 − 2,100 + 2,400 = <b>£18,700</b>.</p>`) +
        tip(`<p>Selling price is never used directly to value inventory. If the question gives selling prices, it wants you to work out NRV or to remove the profit element.</p>`) +
        trap(`<p>Do not value inventory at NRV when NRV is higher than cost. That would count profit before the goods are sold, which breaks the realisation and prudence concepts.</p>`) }
    ] },
    { g: U1, n: 'Financial statements of sole traders', s: [
      { t: '8.1 The income statement: trading section', b: K(
        `<b>Revenue</b> = sales − sales returns.`,
        `<b>Cost of sales</b> = opening inventory + net purchases + carriage inwards − closing inventory.`,
        `Net purchases = purchases − purchases returns − goods taken by the owner.`,
        `<b>Gross profit</b> = revenue − cost of sales.`,
        `<b>Carriage inwards</b> is part of cost of sales. <b>Carriage outwards</b> is a selling expense.`) +
        `<h4>Layout</h4>` +
        ex(`<p>From these balances prepare the trading section: sales £180,000; sales returns £4,000; inventory at 1 January £14,000; purchases £98,000; carriage inwards £1,500; purchases returns £2,500; goods taken by the owner for own use £1,000; inventory at 31 December £16,000.</p>` +
          tb('|£|£', 'Revenue (180,000 − 4,000)||176,000', 'Opening inventory|14,000|', 'Purchases (98,000 − 2,500 − 1,000)|94,500|', 'Carriage inwards|1,500|', '|110,000|', 'Closing inventory|(16,000)|', 'Cost of sales||(94,000)', 'Gross profit||82,000') +
          `<p>Check: 14,000 + 94,500 + 1,500 = 110,000; 110,000 − 16,000 = 94,000; 176,000 − 94,000 = <b>82,000</b>.</p>`) +
        `<h4>Why each item is placed where it is</h4><p>Gross profit measures the profit on buying and selling goods before any running expenses. So everything needed to bring goods into a saleable state belongs in cost of sales. Carriage inwards increases the cost of goods bought. Carriage outwards is a cost of delivering to customers, which happens after the goods are ready to sell, so it is an expense in the second part of the statement.</p><p>Goods taken by the owner are not sold, so they are removed from purchases at cost and added to drawings. Entries: debit Drawings, credit Purchases.</p>` +
        `<h4>Service businesses</h4><p>A business that sells only services (a dentist, a consultant) has no trading section. Its income statement starts with fees or revenue and deducts all expenses to give profit for the year.</p>` +
        ex(`<p>Revenue is £90,000 and the gross profit margin is 30%. Opening inventory is £8,000 and purchases are £66,000. Find closing inventory.</p><p>Gross profit = 30% × 90,000 = £27,000. Cost of sales = 63,000. Closing inventory = 8,000 + 66,000 − 63,000 = <b>£11,000</b>.</p>`) +
        tip(`<p>Use an inner column for the cost of sales workings and an outer column for the main figures. Label "Cost of sales" and "Gross profit" in words; these labels carry marks.</p>`) +
        trap(`<p>Do not deduct discount received from purchases or discount allowed from sales. In this specification, discount received is added after gross profit as other income, and discount allowed is listed with expenses.</p>`) },
      { t: '8.2 The income statement: profit section, and the statement of financial position', b: K(
        `<b>Profit for the year</b> = gross profit + other income − expenses.`,
        `Other income: discount received, rent received, commission received, decrease in allowance for doubtful debts, profit on disposal.`,
        `Statement of financial position order: non-current assets, current assets, then capital, non-current liabilities, current liabilities.`,
        `<b>Current assets</b> in order of liquidity: inventory, trade receivables, other receivables (prepayments), bank, cash.`,
        `<b>Capital</b> section: opening capital + profit − drawings = closing capital.`,
        `Total assets must equal capital plus liabilities.`) +
        `<h4>Structure of the statement of financial position</h4>` +
        fig(400, 190, bx(20, 15, 160, 60, 'Non-current assets', 'g fill') + T(100, 62, 'cost − depreciation', 'middle', 'sm') + bx(20, 80, 160, 80, 'Current assets', 'g') + T(100, 138, 'inventory, receivables,', 'middle', 'sm') + T(100, 152, 'bank, cash', 'middle', 'sm') + bx(220, 15, 160, 75, 'Capital', 'b fillb') + T(300, 76, 'opening + profit − drawings', 'middle', 'sm') + bx(220, 95, 160, 30, 'Non-current liabilities', 'b') + bx(220, 130, 160, 30, 'Current liabilities', 'b') + T(100, 180, 'TOTAL ASSETS', 'middle', 'g') + T(200, 180, '=', 'middle') + T(300, 180, 'CAPITAL + LIABILITIES', 'middle', 'b'), 'The two halves of the statement of financial position have the same total.') +
        `<h4>Classifying liabilities</h4><p><b>Current liabilities</b> are due within twelve months: trade payables, accruals, bank overdraft, income received in advance, and the part of a loan repayable within a year. <b>Non-current liabilities</b> are due after more than twelve months: long-term bank loans and mortgages.</p>` +
        `<h4>Working capital</h4><p>Working capital (net current assets) = current assets − current liabilities. It is the money available for day-to-day operations. A business can be profitable and still fail if working capital is too low to pay debts on time.</p>` +
        ex(`<p>A trader has: opening capital £42,500; profit for the year £27,450; drawings £18,000. Non-current assets have a carrying amount of £30,750. Current assets are £44,100, current liabilities £12,900 and a long-term loan is £10,000. Show that the statement balances and find working capital.</p><p>Closing capital = 42,500 + 27,450 − 18,000 = £51,950. Total assets = 30,750 + 44,100 = £74,850. Capital and liabilities = 51,950 + 10,000 + 12,900 = <b>£74,850</b>. Working capital = 44,100 − 12,900 = <b>£31,200</b>.</p>`) +
        `<h4>Transferring balances at the year end</h4><p>Income and expense accounts are closed by transfer to the income statement, which is itself part of the double entry. The profit is then credited to the capital account and drawings are debited to it. Asset and liability balances are simply carried down. The statement of financial position is a list of those remaining balances and is not an account.</p>` +
        tip(`<p>If your statement does not balance, find the difference and look for that figure, half of it (an item on the wrong side) or a missing adjustment of that amount. If you still cannot find it, move on: most marks are for individual figures, not for agreement.</p>`) +
        trap(`<p>A bank overdraft is a current liability. Do not show it as a negative current asset.</p>`) },
      { t: '8.3 Full worked example: from trial balance to financial statements', b: K(
        `Work through the notes one at a time and mark both effects of each on the trial balance.`,
        `Depreciation: charge to the income statement and add to accumulated depreciation.`,
        `Accruals: add to the expense and list under current liabilities. Prepayments: deduct and list under current assets.`,
        `Loan interest for the full year is charged even if it has not been paid.`,
        `Finish with capital: opening + profit − drawings.`) +
        `<h4>The trial balance of T Ncube at 31 December</h4>` +
        tb('Account|Debit £|Credit £',
          'Sales||180,000', 'Sales returns|4,000|', 'Purchases|98,000|', 'Purchases returns||2,500', 'Carriage inwards|1,500|', 'Inventory at 1 January|14,000|', 'Wages|31,000|', 'Rent|9,600|', 'Electricity|3,100|', 'Carriage outwards|1,900|', 'Discount allowed|800|', 'Discount received||700', 'Irrecoverable debts|600|', 'Equipment at cost|40,000|', 'Accumulated depreciation: equipment||12,000', 'Motor vehicle at cost|16,000|', 'Accumulated depreciation: vehicle||7,000', 'Trade receivables|22,000|', 'Allowance for doubtful debts||800', 'Bank|6,400|', 'Trade payables||11,400', '6% bank loan (repayable in 5 years)||10,000', 'Drawings|18,000|', 'Capital||42,500', 'Totals|266,900|266,900') +
        `<p>Notes: (1) closing inventory £16,000; (2) wages accrued £900; (3) rent prepaid £800; (4) depreciate equipment at 10% on cost and the vehicle at 25% reducing balance; (5) the allowance is to be 5% of trade receivables; (6) loan interest for the year has not been paid.</p>` +
        `<h4>Workings</h4><p>Equipment depreciation 10% × 40,000 = 4,000. Vehicle 25% × (16,000 − 7,000) = 2,250. Allowance 5% × 22,000 = 1,100, an increase of 300. Loan interest 6% × 10,000 = 600.</p>` +
        ex(`<p><b>Income statement for the year ended 31 December</b></p>` +
          tb('|£|£', 'Revenue (180,000 − 4,000)||176,000', 'Opening inventory|14,000|', 'Purchases (98,000 − 2,500)|95,500|', 'Carriage inwards|1,500|', 'Closing inventory|(16,000)|', 'Cost of sales||(95,000)', 'Gross profit||81,000', 'Discount received||700', '||81,700', 'Wages (31,000 + 900)|31,900|', 'Rent (9,600 − 800)|8,800|', 'Electricity|3,100|', 'Carriage outwards|1,900|', 'Discount allowed|800|', 'Irrecoverable debts|600|', 'Increase in allowance for doubtful debts|300|', 'Depreciation: equipment|4,000|', 'Depreciation: vehicle|2,250|', 'Loan interest|600|', '||(54,250)', 'Profit for the year||27,450') +
          `<p><b>Statement of financial position at 31 December</b></p>` +
          tb('|£|£', 'Non-current assets||', 'Equipment (40,000 − 16,000)||24,000', 'Motor vehicle (16,000 − 9,250)||6,750', '||30,750', 'Current assets||', 'Inventory|16,000|', 'Trade receivables (22,000 − 1,100)|20,900|', 'Other receivables (prepayment)|800|', 'Bank|6,400|', '||44,100', 'Total assets||74,850', 'Capital||', 'Opening balance|42,500|', 'Profit for the year|27,450|', 'Drawings|(18,000)|', '||51,950', 'Non-current liabilities: bank loan||10,000', 'Current liabilities||', 'Trade payables|11,400|', 'Other payables (900 + 600)|1,500|', '||12,900', 'Total capital and liabilities||74,850')) +
        `<p>Checks. Cost of sales 14,000 + 95,500 + 1,500 − 16,000 = 95,000. Expenses total 54,250. Profit 81,700 − 54,250 = 27,450. Assets 30,750 + 44,100 = 74,850. Capital and liabilities 51,950 + 10,000 + 12,900 = 74,850.</p>` +
        tip(`<p>Show workings in brackets beside the label, as above. If the final figure is wrong, the examiner can still award marks for the correct part of the working.</p>`) +
        trap(`<p>The accumulated depreciation in the statement of financial position is the trial balance figure <b>plus</b> this year's charge. Using only this year's charge is a very common slip.</p>`) }
    ] },
    { g: U1, n: 'Partnerships', s: [
      { t: '9.1 Partnership agreements and the appropriation account', b: K(
        `A <b>partnership</b> is two or more people carrying on a business together with a view to profit.`,
        `The <b>partnership agreement</b> (deed) sets out capital, profit-sharing ratio, salaries, interest on capital, interest on drawings.`,
        `With no agreement, the <b>Partnership Act 1890</b> applies: profits shared <b>equally</b>, no salaries, no interest on capital or drawings, 5% interest on partner loans.`,
        `The <b>appropriation account</b> shows how the profit for the year is divided.`,
        `Interest on drawings is <b>added</b> to profit. Interest on capital and salaries are <b>deducted</b>. The remainder is shared in the profit-sharing ratio.`,
        `Interest on a <b>partner's loan</b> is an expense in the income statement, not an appropriation.`) +
        `<h4>Why each item exists</h4><ul><li><b>Interest on capital</b> rewards the partner who invested more.</li><li><b>Salary</b> rewards a partner who does more work or has special skills.</li><li><b>Interest on drawings</b> discourages partners from taking cash out early in the year.</li><li>The <b>profit share</b> rewards the risk taken.</li></ul>` +
        fig(400, 170, bx(130, 8, 140, 28, 'Profit for the year', 'g fill') + A(200, 36, 200, 50, 'd') + bx(110, 50, 180, 26, '+ interest on drawings', 'd') + A(200, 76, 200, 88, 'd') + bx(110, 88, 180, 26, '− interest on capital', 'd') + A(200, 114, 200, 124, 'd') + bx(110, 124, 180, 22, '− salaries', 'd') + A(200, 146, 120, 160, 'b') + A(200, 146, 280, 160, 'b') + T(80, 165, 'share to Ali', 'middle', 'b') + T(320, 165, 'share to Bea', 'middle', 'b'), 'The order of the appropriation account.') +
        ex(`<p>Ali and Bea share profits 3 : 2. Capital: Ali £80,000, Bea £40,000. Interest on capital is 5%. Bea has a salary of £12,000. Interest on drawings: Ali £600, Bea £400. Profit for the year is £60,000.</p>` +
          tb('Appropriation account|£|£', 'Profit for the year||60,000', 'Add interest on drawings: Ali|600|', 'Bea|400|1,000', '||61,000', 'Less interest on capital: Ali|4,000|', 'Bea|2,000|(6,000)', 'Less salary: Bea||(12,000)', 'Residual profit||43,000', 'Share of profit: Ali (3/5)|25,800|', 'Bea (2/5)|17,200|43,000') +
          `<p>Check: 61,000 − 6,000 − 12,000 = 43,000; 43,000 × 3 ÷ 5 = 25,800; 43,000 × 2 ÷ 5 = 17,200.</p>`) +
        ex(`<p>The same partners have no agreement. How is the £60,000 shared?</p><p>Under the Partnership Act 1890 it is shared equally: <b>£30,000 each</b>. No interest or salary is allowed.</p>`) +
        `<h4>If the remainder is negative</h4><p>If interest and salaries are greater than the profit, the remainder is a <b>loss</b>, which is shared in the same ratio and debited to the partners.</p>` +
        tip(`<p>A partner's salary is never an expense in the income statement. If the trial balance shows "Salary: Bea" it means it has been paid in cash: treat it as part of her drawings and still show the salary in the appropriation account.</p>`) +
        trap(`<p>Do not share the whole profit in the ratio first. Interest and salaries come out before the ratio is applied.</p>`) },
      { t: '9.2 Capital accounts and current accounts', b: K(
        `<b>Fixed capital accounts</b> change only when capital is introduced or withdrawn, or for goodwill and revaluation.`,
        `<b>Current accounts</b> record each partner's share of profit, salary and interest, less drawings and interest on drawings.`,
        `A <b>credit</b> balance on a current account: the business owes the partner. A <b>debit</b> balance: the partner has overdrawn.`,
        `Accounts are usually shown in <b>columnar</b> form, one column per partner.`,
        `Statement of financial position: capital accounts and current accounts are listed separately for each partner.`) +
        `<h4>Current accounts for the example in 9.1</h4><p>Opening balances: Ali £3,000 credit, Bea £1,500 debit. Drawings: Ali £24,000, Bea £26,000.</p>` +
        ex(tb('Details|Ali £|Bea £|Details|Ali £|Bea £', 'Balance b/d||1,500|Balance b/d|3,000|', 'Drawings|24,000|26,000|Interest on capital|4,000|2,000', 'Interest on drawings|600|400|Salary||12,000', 'Balance c/d|8,200|3,300|Share of profit|25,800|17,200', '|32,800|31,200||32,800|31,200', '|||Balance b/d|8,200|3,300') +
          `<p>Ali: 3,000 + 4,000 + 25,800 = 32,800; less 24,000 + 600 = 24,600; balance <b>£8,200 credit</b>. Bea: 2,000 + 12,000 + 17,200 = 31,200; less 1,500 + 26,000 + 400 = 27,900; balance <b>£3,300 credit</b>.</p><p>Overall check: opening net balance 1,500 credit + profit 60,000 − drawings 50,000 = 11,500 = 8,200 + 3,300.</p>`) +
        `<h4>Statement of financial position extract</h4>` +
        tb('|Ali £|Bea £|Total £', 'Capital accounts|80,000|40,000|120,000', 'Current accounts|8,200|3,300|11,500', '|||131,500') +
        `<h4>Why keep two accounts for each partner?</h4><p>If everything went through one capital account, the balance would move every year and interest on capital would be hard to calculate. With fixed capitals the agreed investment is clear, and the current account shows at once whether a partner is taking out more than their earnings.</p>` +
        `<h4>Partner loans</h4><p>A loan from a partner is shown as a non-current liability, separate from capital. The interest is debited to the income statement before the profit is appropriated, and credited to the partner's current account if it has not been paid in cash.</p>` +
        ex(`<p>Ali lends the firm £20,000 at 5% for the whole year. Profit before this interest was £61,000. What profit goes to the appropriation account?</p><p>Interest = £1,000. Profit for the year = 61,000 − 1,000 = <b>£60,000</b>. Ali's current account is credited with £1,000.</p>`) +
        tip(`<p>In a columnar account, add each partner's column separately. Then make the overall check shown above: it takes ten seconds and catches most errors.</p>`) +
        trap(`<p>Interest on drawings is debited to the current account (the partner pays it). Interest on capital is credited (the partner receives it). Do not mix the sides.</p>`) },
      { t: '9.3 Goodwill and the admission of a new partner', b: K(
        `<b>Goodwill</b> = value of the business as a whole − fair value of its separable net assets.`,
        `It comes from reputation, location, loyal customers, skilled staff and good supplier links.`,
        `When the partnership changes, goodwill is credited to the <b>old</b> partners in the <b>old</b> ratio.`,
        `If goodwill is not kept in the books, it is then written off: debited to the <b>new</b> partners in the <b>new</b> ratio.`,
        `<b>Inherent</b> (internally grown) goodwill is not kept in the books (IAS 38). Only <b>purchased</b> goodwill may be recorded.`,
        `A new partner brings capital, skills and contacts, but takes a share of future profit.`) +
        `<h4>Why an adjustment is needed</h4><p>The old partners built the reputation of the business. A new partner will share in the extra profits it brings. So the new partner must "pay" the old partners for the share of goodwill that he or she takes over. The adjustment is made through the capital accounts.</p>` +
        `<h4>Valuing goodwill</h4><p>Common methods: a number of years' purchase of average profit; a multiple of average weekly sales; or a number of years of <b>super profit</b> (profit above a normal return on capital). The value is always an estimate agreed between the partners.</p>` +
        ex(`<p>Profits of the last three years were £18,000, £22,000 and £20,000. Goodwill is valued at two years' purchase of average profit.</p><p>Average = 60,000 ÷ 3 = £20,000. Goodwill = 2 × 20,000 = <b>£40,000</b>.</p>`) +
        ex(`<p>Ali and Bea (capitals £80,000 and £40,000) share profits 3 : 2. Cal is admitted and pays £30,000 into the bank as capital. Goodwill is valued at £40,000 and is not to remain in the books. The new ratio is Ali 2 : Bea 2 : Cal 1.</p>` +
          tb('Capital accounts|Ali £|Bea £|Cal £', 'Balance b/d|80,000|40,000|', 'Bank||| 30,000', 'Goodwill created (3 : 2)|24,000|16,000|', 'Goodwill written off (2 : 2 : 1)|(16,000)|(16,000)|(8,000)', 'Balance c/d|88,000|40,000|22,000') +
          `<p>Net effect: Ali gains £8,000, Bea no change, Cal loses £8,000. Check: total capital = 88,000 + 40,000 + 22,000 = 150,000 = old 120,000 + cash 30,000.</p><p>Ali gave up the largest share of profit (from 3/5 to 2/5), so he is compensated. Bea's share stayed at 2/5, so her capital is unchanged.</p>`) +
        `<h4>Other ways the question may be set</h4><ul><li>The new partner pays a <b>premium</b> for goodwill in cash, which is credited to the old partners in the ratio of the share they give up.</li><li>A Goodwill account is opened (debit Goodwill, credit old partners) and then closed (credit Goodwill, debit new partners). The result is the same as the table above.</li></ul>` +
        tip(`<p>Remember the phrase "<b>created old, written off new</b>". Write the two ratios at the top of your answer before you start.</p>`) +
        trap(`<p>Goodwill adjustments go through the <b>capital</b> accounts, not the current accounts.</p>`) },
      { t: '9.4 Revaluation of assets and the retirement of a partner', b: K(
        `When a partner joins or leaves, assets are revalued so that each partner gets the gains or losses that arose while they were a partner.`,
        `<b>Revaluation account</b>: credit increases in asset values, debit decreases (and increases in liabilities or allowances).`,
        `The profit or loss on revaluation is shared between the <b>old</b> partners in the <b>old</b> ratio, through the capital accounts.`,
        `A retiring partner is owed: capital + current account balance + share of revaluation profit + share of goodwill.`,
        `The amount due is paid from the bank, or left in the business as a <b>loan</b>.`) +
        ex(`<p>Dev, Eli and Fay share profits 2 : 2 : 1. Capitals are £50,000, £40,000 and £30,000. Eli retires. Assets are revalued: premises from £60,000 to £75,000; inventory from £12,000 to £11,000; an allowance for doubtful debts of £500 is created. Goodwill is valued at £30,000 and will not stay in the books. Dev and Fay will share 2 : 1. Eli has a current account balance of £2,600 credit. He is paid £20,000 by cheque and leaves the rest as a loan.</p>` +
          tb('Revaluation account: details|£|Details|£', 'Inventory|1,000|Premises|15,000', 'Allowance for doubtful debts|500||', 'Profit: Dev (2/5)|5,400||', 'Profit: Eli (2/5)|5,400||', 'Profit: Fay (1/5)|2,700||', '|15,000||15,000') +
          `<p>Revaluation profit = 15,000 − 1,000 − 500 = £13,500.</p>` +
          tb('Capital accounts|Dev £|Eli £|Fay £', 'Balance b/d|50,000|40,000|30,000', 'Revaluation profit|5,400|5,400|2,700', 'Goodwill created (2 : 2 : 1)|12,000|12,000|6,000', 'Goodwill written off (2 : 1)|(20,000)||(10,000)', 'Current account transferred||2,600|', 'Bank||(20,000)|', 'Loan account||(40,000)|', 'Balance c/d|47,400|nil|28,700') +
          `<p>Eli is owed 40,000 + 5,400 + 12,000 + 2,600 = £60,000. Cheque £20,000; <b>loan £40,000</b>. Check: capital before 120,000 + 13,500 = 133,500; less Eli's capital share 57,400 = 76,100 = 47,400 + 28,700.</p>`) +
        `<h4>Effect of a retirement on the business</h4><ul><li>Paying out a retiring partner can remove a large amount of cash. A loan spreads the payment but adds interest costs.</li><li>The remaining partners take larger shares of profit but also more work and risk.</li><li>Skills and contacts of the retiring partner may be lost.</li></ul>` +
        tip(`<p>Do the steps in order: revaluation, goodwill in, goodwill out, transfer current account, settle. Tick each one as you finish.</p>`) +
        trap(`<p>A new allowance for doubtful debts or an increase in a liability is a <b>debit</b> in the Revaluation account, because it reduces the net assets.</p>`) },
      { t: '9.5 Changes during the year and evaluating partnerships', b: K(
        `If the agreement changes part-way through a year, the profit is <b>split by time</b> and a separate appropriation is made for each period.`,
        `Assume profit accrues evenly unless told otherwise.`,
        `Salaries and interest are for the <b>months</b> in each period only.`,
        `Advantages of a partnership over a sole trader: more capital, shared work and risk, wider skills, cover for illness.`,
        `Disadvantages: profit is shared, decisions take longer, disagreements, <b>unlimited liability</b> for the firm's debts, including those caused by another partner.`) +
        ex(`<p>Gul and Hana share profits equally. From 1 July the agreement changes: Hana receives a salary of £8,000 per year and the remaining profit is shared Gul 2 : Hana 1. Profit for the year to 31 December is £48,000, earned evenly.</p>` +
          tb('|Jan–June £|July–Dec £|Total £', 'Profit|24,000|24,000|48,000', 'Salary: Hana (6 months)||(4,000)|(4,000)', 'Residual profit|24,000|20,000|44,000', 'Gul|12,000|13,333|25,333', 'Hana|12,000|6,667|18,667') +
          `<p>Second half: 20,000 × 2 ÷ 3 = 13,333 and 20,000 ÷ 3 = 6,667. Hana receives in total 18,667 + 4,000 = £22,667. Check: 25,333 + 22,667 = <b>48,000</b>.</p>`) +
        `<h4>Evaluating whether to form a partnership</h4><p>A typical question: "A sole trader is thinking of taking a partner. Evaluate this proposal." Build the answer in three parts.</p>` +
        tb('For|Against',
          'Extra capital allows expansion without bank interest.|Profit must now be shared; the trader may earn less than before if profit does not grow enough.',
          'New skills and ideas; work and responsibility are shared.|Loss of full control; possible disputes.',
          'Holidays and illness can be covered.|Each partner is liable without limit for all debts of the firm.',
          'Losses are shared.|A partnership may end when a partner leaves or dies, which needs revaluation and may drain cash.') +
        `<p>Then give a <b>decision with a reason</b> that uses the facts of the case: for example, "Because the trader needs £40,000 for a second shop and has no security for a loan, a partner is the better choice, provided a written agreement is made."</p>` +
        ex(`<p>A sole trader earns £36,000 profit. A partner would bring capital that is expected to raise profit to £56,000, shared 3 : 2 in favour of the trader. Is the trader better off financially?</p><p>Share = 56,000 × 3 ÷ 5 = <b>£33,600</b>. This is £2,400 less than now. On figures alone the trader is worse off, unless profit grows further in later years. Non-financial benefits (shared workload, lower risk) must be weighed against this.</p>`) +
        tip(`<p>In evaluation questions, give points on both sides and finish with a clear judgement. A list of advantages only can reach about half marks at best.</p>`) +
        trap(`<p>Do not say partners have limited liability. In an ordinary partnership they do not. Limited liability belongs to shareholders of companies.</p>`) }
    ] }
  ]);
})();
