/* EduVerse — Edexcel IAL Accounting (YAC11) detailed notes, part 3. Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var tb = function () { var a = arguments, h = '<table>', i, cell = function (i) { return function (c) { return (i ? '<td>' : '<th>') + c + (i ? '</td>' : '</th>'); }; }; for (i = 0; i < a.length; i++) { h += '<tr>' + a[i].split('|').map(cell(i)).join('') + '</tr>'; } return h + '</table>'; };
  var K = function () { return '<ul>' + [].map.call(arguments, function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; };
  var bx = function (x, y, w, h, s, c, tc) { return R(x, y, w, h, c) + T(x + w / 2, y + h / 2 + 4, s, 'middle', tc); };
  var U1 = 'Unit 1 · WAC11';
  N.part('alevel_edx/edx_acct_yac11', 3, [
    { g: U1, n: 'Clubs and non-profit organisations', s: [
      { t: '10.1 Records of clubs and the accumulated fund', b: K(
        `A club or society exists to serve its members, not to make profit.`,
        `<b>Receipts and payments account</b>: a summary of the cash book for the year. It shows only cash and ignores accruals and depreciation.`,
        `<b>Income and expenditure account</b>: the club's income statement, prepared on the accruals basis.`,
        `<b>Surplus</b> replaces profit. <b>Deficit</b> replaces loss.`,
        `<b>Accumulated fund</b> replaces capital: accumulated fund = assets − liabilities.`,
        `Closing accumulated fund = opening fund + surplus (or − deficit).`) +
        `<h4>Different words, same ideas</h4>` +
        tb('Business|Club',
          'Income statement|Income and expenditure account',
          'Profit / loss for the year|Surplus / deficit for the year',
          'Capital|Accumulated fund',
          'Cash book summary|Receipts and payments account',
          'Owner|Members (no drawings)') +
        `<h4>Why a receipts and payments account is not enough</h4><p>The treasurer of a small club often gives members only a list of cash received and paid. This is easy to prepare, but it mixes capital and revenue items, ignores amounts owing, ignores depreciation and does not show assets and liabilities. Members cannot tell whether subscriptions are high enough to cover the true running costs. The income and expenditure account and a statement of financial position solve this.</p>` +
        ex(`<p>On 1 January a sports club has: clubhouse £50,000; equipment £6,000; bank £2,400; subscriptions in arrears £300; subscriptions received in advance £200; bar inventory £1,500; amounts owed to bar suppliers £700. Calculate the accumulated fund.</p>` +
          tb('|£|£', 'Clubhouse|50,000|', 'Equipment|6,000|', 'Bar inventory|1,500|', 'Subscriptions in arrears|300|', 'Bank|2,400|', 'Total assets||60,200', 'Subscriptions in advance|200|', 'Bar payables|700|', 'Total liabilities||(900)', 'Accumulated fund at 1 January||59,300')) +
        `<h4>Capital receipts of a club</h4><p>Donations for a special purpose (for example a building fund), legacies and <b>life membership fees</b> are usually not treated as income of one year. A large donation or legacy is added directly to the accumulated fund or to a separate fund. Life membership fees are held in a Life membership fund and released to income over a number of years, following the club's policy. Small general donations are treated as income.</p>` +
        ex(`<p>A club receives £3,000 in life membership fees this year. Its policy is to transfer fees to income over ten years. How much is income this year and what is in the statement of financial position?</p><p>Income = 3,000 ÷ 10 = <b>£300</b>. The remaining £2,700 is shown as a long-term balance (Life membership fund).</p>`) +
        tip(`<p>Nearly every club question starts with a hidden step: calculate the opening accumulated fund. List every opening asset and liability given anywhere in the question.</p>`) +
        trap(`<p>Do not include the purchase of equipment in the income and expenditure account. It is capital expenditure; only its depreciation is an expense.</p>`) },
      { t: '10.2 The subscriptions account', b: K(
        `Subscription income for the year is the amount <b>due for this year</b>, whether or not received.`,
        `<b>Subscriptions in arrears</b> (owed by members) are a current asset: debit balance.`,
        `<b>Subscriptions in advance</b> are a current liability: credit balance.`,
        `Income = received + opening advance − closing advance − opening arrears + closing arrears.`,
        `Arrears that will never be paid are written off as an expense.`) +
        `<h4>The account</h4><p>The Subscriptions account is an income account. Opening arrears are a debit balance b/d and opening advances a credit balance b/d. Cash received is credited. The balancing figure is the income for the year.</p>` +
        ex(`<p>Opening balances: arrears £300, in advance £200. Received in the year £9,400. Closing balances: arrears £500, in advance £350.</p>` +
          tb('Details|£|Details|£', 'Balance b/d (arrears)|300|Balance b/d (in advance)|200', 'Income and expenditure|9,450|Bank|9,400', 'Balance c/d (in advance)|350|Balance c/d (arrears)|500', '|10,100||10,100', 'Balance b/d (arrears)|500|Balance b/d (in advance)|350') +
          `<p>Income = 9,400 + 200 − 350 − 300 + 500 = <b>£9,450</b>. Check: 300 + 9,450 + 350 = 10,100 = 200 + 9,400 + 500.</p>`) +
        fig(400, 130, L(140, 20, 140, 110, 'd dash') + L(280, 20, 280, 110, 'd dash') + T(210, 16, 'this year', 'middle', 'sm') + T(70, 16, 'last year', 'middle', 'sm') + T(340, 16, 'next year', 'middle', 'sm') + bx(150, 48, 120, 30, 'income £9,450', 'g fill') + A(70, 100, 150, 78, 'b') + T(70, 114, 'paid last year: +200', 'middle', 'sm') + A(210, 48, 110, 40, 'b') + T(66, 44, 'for last year: −300', 'middle', 'sm') + A(340, 100, 270, 78, 'b') + T(340, 114, 'to come: +500', 'middle', 'sm') + A(210, 48, 300, 40, 'b') + T(342, 44, 'for next: −350', 'middle', 'sm'), 'Adjusting cash received (£9,400) to find the subscriptions that belong to this year.') +
        ex(`<p>Writing off arrears. Of the £300 opening arrears, £60 will never be received because the member has left. The cash received of £9,400 does not include it, and closing arrears of £500 relate only to the current year. How is the £60 treated?</p><p>Credit Subscriptions £60 and debit Income and expenditure (subscriptions written off) £60. Subscription income becomes 9,450 + 60 = £9,510 and the write-off of £60 appears as expenditure. The surplus is unchanged in total, but the account now shows the event clearly.</p>`) +
        `<h4>Prudence and arrears</h4><p>Some clubs have a policy of ignoring arrears completely, on the grounds that a member who has not paid may never pay. If the question states this policy, do not carry down any closing arrears. Always follow the policy given.</p>` +
        ex(`<p>A club has 200 members and the annual subscription is £40. At the start of the year 5 members had paid in advance and none were in arrears. At the end of the year 8 members had not paid. All other members paid for the current year only. How much cash was received?</p><p>Income for the year = 200 × 40 = £8,000. Already received last year: 5 × 40 = £200. Still owed: 8 × 40 = £320. Cash received = 8,000 − 200 − 320 = <b>£7,480</b>.</p>`) +
        tip(`<p>Put the four balances into the T account first (two at the top, two at the bottom, diagonally opposite). Then enter the bank figure. The missing figure is your answer.</p>`) +
        trap(`<p>Opening arrears are on the <b>debit</b> side and opening advances on the <b>credit</b> side. Reversing them changes the income by twice the amount.</p>`) },
      { t: '10.3 Trading activities and the income and expenditure account', b: K(
        `A club may run a bar, café or shop to raise funds. A separate <b>trading account</b> shows its profit.`,
        `Only the <b>profit or loss</b> on the bar goes into the income and expenditure account.`,
        `Events (dances, raffles, competitions) are shown <b>net</b>: ticket sales less costs.`,
        `Purchases = payments to suppliers − opening payables + closing payables.`,
        `Expenditure includes depreciation and all accrued running costs.`) +
        `<h4>Continuing the sports club example</h4><p>Receipts in the year: subscriptions £9,400; bar sales £18,000; dinner dance tickets £2,200. Payments: bar suppliers £10,600; bar wages £3,000; dinner dance costs £1,500; groundsman's wages £6,000; repairs £1,100; secretary's expenses £650; new equipment £2,000. At 31 December: bar inventory £1,800; bar payables £900. Equipment is depreciated at 10% on cost held at the year end.</p>` +
        ex(`<p><b>Bar trading account</b></p>` +
          tb('|£|£', 'Bar sales||18,000', 'Opening inventory|1,500|', 'Purchases (10,600 − 700 + 900)|10,800|', 'Closing inventory|(1,800)|', 'Cost of sales||(10,500)', 'Gross profit||7,500', 'Bar wages||(3,000)', 'Bar profit||4,500') +
          `<p><b>Income and expenditure account for the year</b></p>` +
          tb('|£|£', 'Income||', 'Subscriptions||9,450', 'Bar profit||4,500', 'Dinner dance (2,200 − 1,500)||700', '||14,650', 'Expenditure||', 'Groundsman wages|6,000|', 'Repairs|1,100|', 'Secretary expenses|650|', 'Depreciation of equipment (10% × 8,000)|800|', '||(8,550)', 'Surplus for the year||6,100')) +
        ex(`<p><b>Statement of financial position at 31 December</b></p><p>Bank: 2,400 + receipts 29,600 − payments 24,850 = £7,150.</p>` +
          tb('|£|£', 'Non-current assets||', 'Clubhouse||50,000', 'Equipment (8,000 − 800)||7,200', '||57,200', 'Current assets||', 'Bar inventory|1,800|', 'Subscriptions in arrears|500|', 'Bank|7,150|', '||9,450', 'Total assets||66,650', 'Accumulated fund||', 'Balance at 1 January|59,300|', 'Surplus for the year|6,100|', '||65,400', 'Current liabilities||', 'Bar payables|900|', 'Subscriptions in advance|350|', '||1,250', 'Total fund and liabilities||66,650') +
          `<p>Checks: receipts 9,400 + 18,000 + 2,200 = 29,600. Payments 10,600 + 3,000 + 1,500 + 6,000 + 1,100 + 650 + 2,000 = 24,850. Assets 57,200 + 9,450 = 66,650. 65,400 + 1,250 = 66,650.</p>`) +
        `<h4>Commenting on the results</h4><p>Members may ask how the club can improve its finances. Useful points: raise subscriptions, recruit members, chase arrears, raise bar prices or cut bar costs (the bar gross margin here is 7,500 ÷ 18,000 = 41.7%), hold more events, seek sponsorship or donations, and cut expenses. Each point should be weighed: higher subscriptions may cause members to leave.</p>` +
        tip(`<p>Prepare the workings in this order: accumulated fund, subscriptions account, bar purchases, bar trading account, then the main account. Each is a separate block of marks.</p>`) +
        trap(`<p>Do not put bar sales and bar purchases directly into the income and expenditure account. Show the trading account first and carry only the bar profit.</p>`) }
    ] },
    { g: U1, n: 'Manufacturing accounts', s: [
      { t: '11.1 The structure of a manufacturing account', b: K(
        `A manufacturing account calculates the <b>cost of production</b> of goods completed in the year.`,
        `<b>Direct costs</b> can be traced to a unit: direct materials, direct labour, direct expenses (royalties, hire of special equipment).`,
        `<b>Prime cost</b> = total of direct costs.`,
        `<b>Factory overheads</b> are indirect production costs: factory rent, supervisor wages, depreciation of machinery, factory power.`,
        `Production cost of goods completed = prime cost + factory overheads + opening work in progress − closing work in progress.`,
        `A manufacturer has <b>three inventories</b>: raw materials, work in progress, finished goods.`) +
        fig(400, 200, bx(20, 150, 120, 30, 'Direct materials', 'g fill') + bx(20, 115, 120, 30, 'Direct labour', 'g fill') + bx(20, 80, 120, 30, 'Direct expenses', 'g fill') + L(150, 80, 150, 180, 'g') + T(160, 134, 'PRIME COST', 'start', 'g') + bx(20, 40, 120, 34, 'Factory overheads', 'b fillb') + L(260, 40, 260, 180, 'b') + T(270, 100, 'adjust for WIP', 'start', 'sm') + T(270, 116, 'PRODUCTION', 'start', 'b') + T(270, 132, 'COST', 'start', 'b') + T(80, 22, 'costs build upwards', 'middle', 'sm'), 'How production cost is built up from direct costs and factory overheads.') +
        `<h4>Direct or indirect?</h4>` +
        tb('Cost|Classification',
          'Wood used to make tables|Direct material',
          'Wages of machine operators|Direct labour',
          'Royalty paid per unit made|Direct expense',
          'Wages of factory supervisor and cleaners|Factory overhead (indirect labour)',
          'Lubricating oil, cleaning materials|Factory overhead (indirect materials)',
          'Depreciation of factory machinery|Factory overhead',
          'Office salaries, delivery van costs|Not in the manufacturing account: income statement expenses') +
        `<h4>Shared costs</h4><p>Some costs cover both the factory and the offices, for example rent, insurance or heating. The question gives a basis for sharing, such as "3/4 factory, 1/4 office". The factory part goes into the manufacturing account as overhead. The office part is an expense in the income statement. Remember to adjust for accruals and prepayments <b>before</b> splitting.</p>` +
        ex(`<p>Rent paid in the year is £15,000 and £1,000 is owing at the year end. Rent is shared factory 3/4, office 1/4. Find each part.</p><p>Rent for the year = 15,000 + 1,000 = £16,000. Factory = 16,000 × 3 ÷ 4 = <b>£12,000</b>. Office = <b>£4,000</b>.</p>`) +
        `<h4>Work in progress</h4><p>Work in progress (WIP) is partly finished goods. Opening WIP was finished this year, so its cost is added. Closing WIP is not finished, so its cost is deducted. The adjustment normally comes after factory overheads, because WIP is valued at production cost.</p>` +
        tip(`<p>Learn the order: raw materials consumed, direct labour, direct expenses, <b>prime cost</b>, overheads, WIP adjustment, <b>production cost</b>. The two labels in bold must be written.</p>`) +
        trap(`<p>Royalties paid for the right to manufacture are a <b>direct expense</b> and belong in prime cost, not in overheads.</p>`) },
      { t: '11.2 Worked manufacturing account', b: K(
        `Raw materials consumed = opening inventory + purchases + carriage inwards − purchases returns − closing inventory.`,
        `Carriage inwards on raw materials is part of the cost of raw materials.`,
        `Depreciation of factory assets is a factory overhead; depreciation of office assets is an expense in the income statement.`,
        `The production cost is transferred to the trading section in place of "purchases".`,
        `Unit production cost = production cost ÷ units completed.`) +
        ex(`<p>Kalu Furniture provides this information for the year. Raw materials: opening inventory £8,000, purchases £62,000, carriage inwards £1,000, closing inventory £9,000. Direct wages £45,000. Royalties £3,000. Indirect factory wages £12,000. Rent for the year £16,000 (3/4 factory). Depreciation of machinery £8,000. Factory power £6,000. Work in progress: opening £5,000, closing £7,000.</p>` +
          tb('Manufacturing account for the year|£|£', 'Opening inventory of raw materials|8,000|', 'Purchases of raw materials|62,000|', 'Carriage inwards|1,000|', '|71,000|', 'Closing inventory of raw materials|(9,000)|', 'Raw materials consumed||62,000', 'Direct wages||45,000', 'Royalties||3,000', 'Prime cost||110,000', 'Factory overheads:||', 'Indirect wages|12,000|', 'Rent (3/4 × 16,000)|12,000|', 'Depreciation of machinery|8,000|', 'Factory power|6,000|', '||38,000', '||148,000', 'Opening work in progress||5,000', 'Closing work in progress||(7,000)', 'Production cost of goods completed||146,000') +
          `<p>Checks: 8,000 + 62,000 + 1,000 − 9,000 = 62,000. Prime cost 62,000 + 45,000 + 3,000 = 110,000. Overheads 12,000 + 12,000 + 8,000 + 6,000 = 38,000. 148,000 + 5,000 − 7,000 = <b>146,000</b>.</p>`) +
        ex(`<p>Kalu completed 7,300 tables in the year. Find the production cost per table. A supplier offers to sell identical tables at £21 each. Comment.</p><p>Unit cost = 146,000 ÷ 7,300 = <b>£20</b>. Making is £1 per unit cheaper than buying, a saving of £7,300 a year. Kalu should continue to make, unless quality, reliability of supply or other uses for the factory change the picture. This kind of comparison is developed in the make-or-buy topic in Unit 2.</p>`) +
        `<h4>The trading section of a manufacturer</h4><p>After the manufacturing account, the income statement continues as usual, but with <b>finished goods</b> inventories and with production cost in place of purchases:</p>` +
        tb('|£|£', 'Revenue||240,000', 'Opening inventory of finished goods|20,000|', 'Production cost of goods completed|146,000|', 'Closing inventory of finished goods|(25,000)|', 'Cost of sales||(141,000)', 'Gross profit||99,000') +
        `<p>Check: 20,000 + 146,000 − 25,000 = 141,000; 240,000 − 141,000 = 99,000. If the business also buys some finished goods from outside, those purchases are added in the trading section.</p>` +
        tip(`<p>Before you start, mark every cost in the question with M (manufacturing account), I (income statement) or S (split). This avoids putting office costs into production cost.</p>`) +
        trap(`<p>Do not put finished goods inventory in the manufacturing account. It belongs in the trading section. Only raw materials and work in progress appear in the manufacturing account.</p>`) },
      { t: '11.3 Factory profit and the provision for unrealised profit', b: K(
        `Some firms transfer goods from factory to warehouse at <b>cost plus a percentage</b>, to show a <b>factory (manufacturing) profit</b>.`,
        `Factory profit is added to production cost in the manufacturing account and added back as income in the income statement.`,
        `Total profit is unchanged, except for the profit included in unsold finished goods.`,
        `Unsold finished goods valued at transfer price include <b>unrealised profit</b>. A provision removes it.`,
        `Unrealised profit = finished goods at transfer price × ` + f('mark-up %', '100 + mark-up %') + `.`,
        `Only the <b>change</b> in the provision goes to the income statement; the whole provision is deducted from inventory in the statement of financial position.`) +
        `<h4>Why add a factory profit?</h4><p>It lets the owners see how much of the total profit comes from manufacturing and how much from selling. If the transfer price is set at the price an outside supplier would charge, a factory loss tells managers that buying in would be cheaper. It also allows the factory to be treated as a profit centre, which can motivate the production manager.</p>` +
        ex(`<p>Use Kalu Furniture from 11.2 (production cost £146,000). Goods are transferred at cost plus 10%. Finished goods at transfer price: opening £22,000, closing £27,500. Revenue £240,000. Selling and administration expenses £40,000.</p><p>Factory profit = 10% × 146,000 = £14,600. Transfer price = £160,600.</p><p>Provision for unrealised profit: opening 22,000 × 10 ÷ 110 = £2,000; closing 27,500 × 10 ÷ 110 = £2,500; increase £500.</p>` +
          tb('Income statement|£|£', 'Revenue||240,000', 'Opening inventory of finished goods|22,000|', 'Transfer from factory|160,600|', 'Closing inventory of finished goods|(27,500)|', 'Cost of sales||(155,100)', 'Gross profit||84,900', 'Factory profit||14,600', 'Increase in provision for unrealised profit||(500)', '||99,000', 'Expenses||(40,000)', 'Profit for the year||59,000') +
          `<p>Check against 11.2: with finished goods at cost (20,000 and 25,000) gross profit was 99,000. Here 84,900 + 14,600 − 500 = <b>99,000</b>. The same.</p><p>Statement of financial position: finished goods 27,500 − 2,500 = <b>£25,000</b> (cost).</p>`) +
        `<h4>Why the provision is needed</h4><p>Profit is realised only when goods are sold to a customer outside the business. Finished goods still in the warehouse have not been sold. Under prudence and realisation, the factory profit added to them cannot be counted. Inventory must appear at cost (IAS 2).</p>` +
        ex(`<p>Next year closing finished goods at transfer price fall to £24,200. What is the entry?</p><p>New provision = 24,200 × 10 ÷ 110 = £2,200. Decrease = 2,500 − 2,200 = <b>£300</b>, which is <b>added</b> to profit.</p>`) +
        tip(`<p>The fraction uses the mark-up over 100 plus the mark-up: 10/110, 20/120, 25/125. Test it: £110 of inventory at cost plus 10% contains £10 profit.</p>`) +
        trap(`<p>Do not take 10% of the transfer price. 10% of 27,500 is 2,750, which is wrong. The profit is 10% of <b>cost</b>, which is 10/110 of the transfer price.</p>`) }
    ] },
    { g: U1, n: 'Incomplete records', s: [
      { t: '12.1 Statements of affairs and profit from changes in capital', b: K(
        `<b>Incomplete records</b>: the trader does not keep full double entry books.`,
        `A <b>statement of affairs</b> lists assets and liabilities at a date to find capital. It is a statement of financial position prepared from whatever information exists.`,
        `Profit = closing capital − opening capital + drawings − capital introduced.`,
        `This method gives one figure for profit but no detail of income and expenses.`,
        `It is used when there are almost no records, for example after a fire or theft of the books.`) +
        `<h4>Why the formula works</h4><p>Capital changes for only three reasons: profit (or loss), drawings and new capital. If we know the opening and closing capital and two of the three reasons, the third can be found.</p>` +
        fig(400, 120, bx(10, 40, 80, 40, 'Opening', 'd') + T(50, 96, 'capital', 'middle', 'sm') + T(102, 64, '+', 'middle') + bx(114, 40, 76, 40, 'Capital in', 'b') + T(202, 64, '+', 'middle') + bx(214, 40, 60, 40, 'PROFIT', 'g fill') + T(286, 64, '−', 'middle') + bx(298, 40, 44, 40, 'Draw.', 'b') + T(354, 64, '=', 'middle') + T(385, 58, 'Closing', 'end', 'g') + T(385, 74, 'capital', 'end', 'g') + T(244, 28, 'the unknown', 'middle', 'sm'), 'The capital equation used to find a missing profit figure.') +
        ex(`<p>Mrs Zulu keeps few records. On 1 January her capital was £24,500. On 31 December she has: van £7,500; inventory £7,200; trade receivables £5,100; bank £9,300; trade payables £3,600; loan from her brother £2,000. During the year she took drawings of £15,000 and paid in £4,000 from a personal savings account.</p>` +
          tb('Statement of affairs at 31 December|£|£', 'Van|7,500|', 'Inventory|7,200|', 'Trade receivables|5,100|', 'Bank|9,300|', 'Total assets||29,100', 'Trade payables|3,600|', 'Loan|2,000|', 'Total liabilities||(5,600)', 'Capital at 31 December||23,500') +
          tb('Calculation of profit|£', 'Closing capital|23,500', 'Less opening capital|(24,500)', 'Decrease in capital|(1,000)', 'Add drawings|15,000', 'Less capital introduced|(4,000)', 'Profit for the year|10,000') +
          `<p>Check: 24,500 + 4,000 + 10,000 − 15,000 = <b>23,500</b>.</p>`) +
        `<h4>Adjustments inside the statement of affairs</h4><p>Apply the normal rules when valuing the closing position: deduct depreciation from non-current assets, deduct an allowance for doubtful debts, include accruals as liabilities and prepayments as assets. Each adjustment changes closing capital and so changes profit.</p>` +
        ex(`<p>In the example above, the van should be depreciated by a further £500 and an electricity bill of £200 is unpaid. What is the revised profit?</p><p>Closing capital falls by 700 to £22,800. Profit = 10,000 − 700 = <b>£9,300</b>.</p>`) +
        `<h4>Disadvantages of not keeping full records</h4><ul><li>No detail of income and expenses, so the trader cannot control costs.</li><li>No trial balance to check accuracy; errors and theft are harder to detect.</li><li>Receivables and payables are not known accurately, so debts may be forgotten.</li><li>Banks and tax authorities trust the figures less.</li></ul>` +
        tip(`<p>Drawings include cash taken, goods taken, and private bills paid from the business bank account. Add them all together.</p>`) +
        trap(`<p>A fall in capital does not mean a loss. In the example capital fell by £1,000 but there was a profit of £10,000, because drawings were large.</p>`) },
      { t: '12.2 Finding sales, purchases and other missing figures', b: K(
        `When cash and bank records exist, missing figures are found by rebuilding <b>control accounts</b>.`,
        `Credit sales = receipts from customers + discount allowed + irrecoverable debts + closing receivables − opening receivables.`,
        `Credit purchases = payments to suppliers + discount received + closing payables − opening payables.`,
        `A <b>cash account</b> finds missing cash sales, cash drawings or cash stolen.`,
        `An expense for the year = paid, adjusted for opening and closing accruals and prepayments.`) +
        ex(`<p>Trade receivables: opening £4,000, closing £5,100. Receipts from credit customers £68,500. Discount allowed £500. Irrecoverable debts £300. Find credit sales.</p>` +
          tb('Receivables control: details|£|Details|£', 'Balance b/d|4,000|Bank|68,500', 'Credit sales (balancing figure)|70,400|Discount allowed|500', '||Irrecoverable debts|300', '||Balance c/d|5,100', '|74,400||74,400') +
          `<p>Credit sales = 68,500 + 500 + 300 + 5,100 − 4,000 = <b>£70,400</b>.</p>`) +
        ex(`<p>Trade payables: opening £3,100, closing £3,600. Payments to suppliers £47,200. Discount received £400. Find credit purchases.</p>` +
          tb('Payables control: details|£|Details|£', 'Bank|47,200|Balance b/d|3,100', 'Discount received|400|Credit purchases (balancing figure)|48,100', 'Balance c/d|3,600||', '|51,200||51,200') +
          `<p>Credit purchases = 47,200 + 400 + 3,600 − 3,100 = <b>£48,100</b>.</p>`) +
        ex(`<p>Cash in the till: opening £200, closing £300. Cash sales were £26,000. Cash banked was £21,000 and wages of £3,000 were paid in cash. The owner took the rest as drawings. Find cash drawings.</p>` +
          tb('Cash account: details|£|Details|£', 'Balance b/d|200|Bank|21,000', 'Cash sales|26,000|Wages|3,000', '||Drawings (balancing figure)|1,900', '||Balance c/d|300', '|26,200||26,200') +
          `<p>Drawings = 200 + 26,000 − 21,000 − 3,000 − 300 = <b>£1,900</b>. Total sales for the year = 70,400 + 26,000 = £96,400.</p>`) +
        `<h4>The full method for a long question</h4><ol><li>Opening statement of affairs to find opening capital.</li><li>Cash and bank summary to find the closing bank balance or a missing cash item.</li><li>Control accounts for sales and purchases.</li><li>Adjust expenses for accruals and prepayments; calculate depreciation.</li><li>Income statement.</li><li>Statement of financial position, with capital = opening + profit − drawings.</li></ol>` +
        tip(`<p>You can use the formula or the T account. The T account is safer, because you can see which side each item belongs on and the totals prove the answer.</p>`) +
        trap(`<p>Receipts from customers are not the same as sales. Sales are what was <b>earned</b>; receipts are what was <b>collected</b>. Always adjust for the opening and closing balances.</p>`) },
      { t: '12.3 Mark-up, margin and missing inventory', b: K(
        `<b>Mark-up</b> = ` + f('gross profit', 'cost of sales') + ` × 100.`,
        `<b>Margin</b> = ` + f('gross profit', 'revenue') + ` × 100.`,
        `If mark-up is ` + f('a', 'b') + `, margin is ` + f('a', 'a + b') + `. If margin is ` + f('a', 'b') + `, mark-up is ` + f('a', 'b − a') + `.`,
        `Use the ratios to find missing sales, purchases or closing inventory.`,
        `Inventory lost in a fire or theft = inventory that should be there − inventory actually there.`) +
        `<h4>Converting between mark-up and margin</h4>` +
        tb('Mark-up on cost|Margin on sales|Cost : Profit : Sales',
          '25% (1/4)|20% (1/5)|100 : 25 : 125',
          '33⅓% (1/3)|25% (1/4)|75 : 25 : 100',
          '50% (1/2)|33⅓% (1/3)|100 : 50 : 150',
          '100% (1/1)|50% (1/2)|100 : 100 : 200',
          '20% (1/5)|16⅔% (1/6)|100 : 20 : 120') +
        `<p>The safest method is to set up the "cost : profit : sales" line. For a mark-up, cost is 100. For a margin, sales is 100. Then scale to the figure you know.</p>` +
        ex(`<p>A trader uses a mark-up of 25%. Cost of sales for the year is £72,000. Find revenue and gross profit.</p><p>Cost 100 : profit 25 : sales 125. Gross profit = 72,000 × 25 ÷ 100 = <b>£18,000</b>. Revenue = <b>£90,000</b>. Margin = 18,000 ÷ 90,000 = 20%.</p>`) +
        ex(`<p>Fire loss. On the night of 30 June a fire destroyed most of the inventory. Inventory at 1 January was £10,000. Purchases to 30 June were £48,000 and sales were £60,000. The gross margin is always 25%. Inventory worth £2,000 was saved. The insurer agrees to pay £9,000. Calculate the cost of inventory destroyed and the loss to be charged in the income statement.</p>` +
          tb('|£', 'Sales|60,000', 'Gross profit at 25% of sales|(15,000)', 'Cost of sales|45,000', 'Opening inventory + purchases (10,000 + 48,000)|58,000', 'Inventory that should be held (58,000 − 45,000)|13,000', 'Inventory saved|(2,000)', 'Inventory destroyed|11,000', 'Insurance claim agreed|(9,000)', 'Loss charged to the income statement|2,000')) +
        `<h4>How the loss is recorded</h4><p>The inventory destroyed (£11,000) is removed from cost of sales so that gross profit is not distorted. The insurance claim of £9,000 is a receivable until paid. The uninsured £2,000 is an expense.</p>` +
        ex(`<p>A shop owner suspects that an assistant is stealing cash. Sales recorded are £76,000. Cost of sales is £64,000 and all goods are sold at a mark-up of 25%. Estimate the cash missing.</p><p>Expected sales = 64,000 × 125 ÷ 100 = £80,000. Missing = 80,000 − 76,000 = <b>£4,000</b>.</p>`) +
        tip(`<p>Read carefully whether the percentage is "on cost" (mark-up) or "on sales" (margin). Circle the word in the question.</p>`) +
        trap(`<p>A 25% mark-up is not a 25% margin. Taking 25% of sales when the question gives a mark-up overstates profit.</p>`) }
    ] },
    { g: U1, n: 'Introduction to limited companies', s: [
      { t: '13.1 Features of limited companies and types of share', b: K(
        `A company is a <b>separate legal entity</b>: it can own assets, owe debts, sue and be sued in its own name.`,
        `Shareholders have <b>limited liability</b>: they can lose only the amount they invested (or agreed to invest).`,
        `<b>Private limited company (Ltd)</b>: shares cannot be offered to the public. <b>Public limited company (plc)</b>: shares can be sold to the public, often on a stock exchange.`,
        `<b>Ordinary shares</b>: voting rights, variable dividend, paid last. They carry the main risk and reward.`,
        `<b>Preference shares</b>: fixed dividend paid before ordinary dividends, usually no vote.`,
        `<b>Debentures</b> (loan notes) are long-term loans with fixed interest. Holders are payables, not owners.`) +
        `<h4>Ownership and control</h4><p>Shareholders own the company. They elect <b>directors</b> to run it. In a small private company the same people are often both. In a public company thousands of shareholders rely on the directors, which is why company accounts are regulated and often audited.</p>` +
        fig(400, 150, bx(130, 10, 140, 30, 'Shareholders (owners)', 'b') + A(200, 40, 200, 60, 'd') + T(210, 54, 'elect', 'start', 'sm') + bx(130, 60, 140, 30, 'Directors (managers)', 'g') + A(200, 90, 200, 110, 'd') + T(210, 104, 'run', 'start', 'sm') + bx(110, 110, 180, 30, 'The company (legal person)', 'g fill') + A(110, 125, 60, 125, 'd') + T(8, 118, 'owes', 'start', 'sm') + T(8, 134, 'lenders', 'start', 'sm') + P('M290 125 L340 125 L340 25', 'd dash') + A(340, 25, 272, 25, 'd dash') + T(346, 80, 'dividends', 'start', 'sm'), 'Ownership and control in a limited company.') +
        tb('|Sole trader / partnership|Limited company',
          'Legal status|Not separate from owners|Separate legal entity',
          'Liability of owners|Unlimited|Limited to the investment',
          'Capital|Capital accounts|Share capital and reserves',
          'Reward to owners|Drawings|Dividends',
          'Management|Owners|Directors',
          'Tax on profit|Paid personally by owners|Corporation tax is an expense of the company',
          'Continuity|May end when an owner leaves or dies|Continues despite changes of shareholders',
          'Accounts|Private|Must be filed and follow company law and accounting standards') +
        `<h4>Share capital terms</h4><ul><li><b>Authorised share capital</b>: the maximum the company may issue (where stated).</li><li><b>Issued share capital</b>: shares actually issued to shareholders.</li><li><b>Nominal (par) value</b>: the face value of a share, for example £1 or 50p. Dividends expressed as a percentage are based on this.</li><li><b>Market value</b>: the price at which the share is traded. It does not appear in the accounts.</li></ul>` +
        ex(`<p>A company has issued 200,000 ordinary shares of 50p each. It declares a dividend of 6p per share. Find the issued share capital and the total dividend.</p><p>Share capital = 200,000 × £0.50 = <b>£100,000</b>. Dividend = 200,000 × £0.06 = <b>£12,000</b>.</p>`) +
        tip(`<p>When a question says "ordinary shares of 50p, total £100,000", the number of shares is 200,000. Always find the <b>number</b> of shares before calculating dividends per share.</p>`) +
        trap(`<p>Debenture interest must be paid whether or not there is a profit, and it is an <b>expense</b>. Dividends are paid only if the directors decide, and are an <b>appropriation</b> of profit.</p>`) },
      { t: '13.2 Simple company income statements and equity', b: K(
        `Company income statement ends: profit from operations − finance costs = profit before tax − tax = <b>profit for the year</b>.`,
        `<b>Dividends paid</b> are deducted from retained earnings, not shown as an expense.`,
        `<b>Retained earnings</b>: profits kept in the company over the years. Closing = opening + profit for the year − dividends paid.`,
        `<b>Share premium</b>: the amount received for shares above nominal value.`,
        `<b>Equity</b> = share capital + reserves (share premium, retained earnings, others).`,
        `Tax owed at the year end is a current liability.`) +
        ex(`<p>Lotus Ltd has issued 200,000 ordinary shares of £1 (issued at £1.15) and 40,000 5% preference shares of £1. It has £50,000 of 8% debentures. Profit from operations is £90,000. Tax for the year is £18,000. During the year it paid the preference dividend and an ordinary dividend of 8p per share. Retained earnings at the start were £35,000.</p>` +
          tb('Income statement (extract)|£', 'Profit from operations|90,000', 'Finance costs (8% × 50,000)|(4,000)', 'Profit before tax|86,000', 'Tax|(18,000)', 'Profit for the year|68,000') +
          `<p>Dividends paid: preference 5% × 40,000 = £2,000; ordinary 200,000 × £0.08 = £16,000; total £18,000.</p>` +
          tb('Retained earnings|£', 'Balance at start of year|35,000', 'Profit for the year|68,000', 'Dividends paid|(18,000)', 'Balance at end of year|85,000') +
          tb('Equity in the statement of financial position|£', 'Ordinary shares of £1|200,000', '5% preference shares of £1|40,000', 'Share premium (200,000 × £0.15)|30,000', 'Retained earnings|85,000', 'Total equity|355,000') +
          `<p>Checks: 90,000 − 4,000 − 18,000 = 68,000. 35,000 + 68,000 − 18,000 = 85,000. 200,000 + 40,000 + 30,000 + 85,000 = <b>355,000</b>.</p>`) +
        `<h4>Reserves</h4><p>Reserves are the part of equity that is not share capital. <b>Revenue reserves</b> (retained earnings, general reserve) come from trading profits and can be used to pay dividends. <b>Capital reserves</b> (share premium, revaluation reserve) do not come from trading and cannot be paid out as cash dividends. Reserves are not cash: the profits kept have already been invested in assets of all kinds.</p>` +
        `<h4>Why a company keeps profits</h4><p>Retaining profit is the cheapest source of finance for growth. It avoids interest and does not dilute control. But shareholders may want income, so directors balance dividends against retention.</p>` +
        ex(`<p>A sole trader making £50,000 profit considers forming a limited company. Give two benefits and two drawbacks.</p><p>Benefits: limited liability protects personal assets; easier to raise capital by issuing shares. Drawbacks: legal formalities and costs (annual accounts must be filed and may need an audit); less privacy, since accounts are public. A judgement would depend on the level of risk in the business and on plans to expand.</p>`) +
        tip(`<p>Unit 1 questions on companies are short. Know the bottom half of the income statement and the equity section. The full published formats are examined in Unit 2.</p>`) +
        trap(`<p>Dividends are calculated on the <b>nominal value</b> or the number of shares, never on the market price or on the amount including share premium.</p>`) }
    ] },
    { g: U1, n: 'Analysis and interpretation: ratios', s: [
      { t: '14.1 Profitability ratios', b: K(
        `<b>Gross profit margin</b> = ` + f('gross profit', 'revenue') + ` × 100.`,
        `<b>Mark-up</b> = ` + f('gross profit', 'cost of sales') + ` × 100.`,
        `<b>Profit margin</b> = ` + f('profit for the year', 'revenue') + ` × 100.`,
        `<b>Return on capital employed (ROCE)</b> = ` + f('profit for the year', 'capital employed') + ` × 100, with profit taken before interest where there are long-term loans.`,
        `<b>Expenses to revenue</b> = ` + f('expenses', 'revenue') + ` × 100.`,
        `A ratio means something only when <b>compared</b>: with last year, with a competitor, with the industry average or with a target.`) +
        `<h4>The data used in this chapter</h4>` +
        tb('Dako Traders|Year 2 £|Year 1 £', 'Revenue (all on credit)|400,000|360,000', 'Cost of sales|280,000|241,200', 'Gross profit|120,000|118,800', 'Expenses|80,000|75,600', 'Profit for the year|40,000|43,200', 'Capital employed|250,000|240,000') +
        ex(`<p>Calculate the profitability ratios for both years.</p>` +
          tb('Ratio|Year 2|Year 1', 'Gross profit margin|120,000 ÷ 400,000 = 30.0%|118,800 ÷ 360,000 = 33.0%', 'Mark-up|120,000 ÷ 280,000 = 42.9%|118,800 ÷ 241,200 = 49.3%', 'Profit margin|40,000 ÷ 400,000 = 10.0%|43,200 ÷ 360,000 = 12.0%', 'Expenses to revenue|80,000 ÷ 400,000 = 20.0%|75,600 ÷ 360,000 = 21.0%', 'ROCE|40,000 ÷ 250,000 = 16.0%|43,200 ÷ 240,000 = 18.0%')) +
        `<h4>Interpreting the results</h4><p>Revenue rose by 11.1% but profit fell. The <b>gross margin</b> fell from 33% to 30%. Possible causes: selling prices were cut to win sales, suppliers raised prices and the increase was not passed on, the sales mix moved to low-margin goods, or inventory was lost or stolen. <b>Expenses</b> were controlled a little better (20% of revenue against 21%), so the fall in profit margin from 12% to 10% is caused by the trading margin, not by overheads. <b>ROCE</b> fell from 18% to 16%: each £100 invested now earns £16. This should be compared with the return on a safe investment such as a bank deposit, and with the risk taken.</p>` +
        `<h4>Capital employed</h4><p>For a sole trader, capital employed is usually closing capital plus non-current liabilities (or total assets less current liabilities). Some questions use opening or average capital: follow the definition the question gives. If long-term loans are included in capital employed, use profit <b>before interest</b> so that the numerator and denominator match.</p>` +
        ex(`<p>A trader has capital of £80,000 and a long-term loan of £20,000 at 5%. Profit for the year after interest is £14,000. Calculate ROCE.</p><p>Profit before interest = 14,000 + 1,000 = £15,000. Capital employed = £100,000. ROCE = <b>15%</b>.</p>`) +
        tip(`<p>Always state the formula, show the figures, and give the answer with its unit (%, : 1, days, times). Round to two decimal places unless told otherwise.</p>`) +
        trap(`<p>An increase in gross <b>profit</b> in pounds does not mean the gross <b>margin</b> improved. In the example gross profit rose by £1,200 but the margin fell.</p>`) },
      { t: '14.2 Liquidity ratios', b: K(
        `<b>Liquidity</b> is the ability to pay short-term debts when they fall due.`,
        `<b>Current ratio</b> = ` + f('current assets', 'current liabilities') + `, written as x : 1.`,
        `<b>Liquid (acid test) ratio</b> = ` + f('current assets − inventory', 'current liabilities') + `, written as x : 1.`,
        `Rough guides: current ratio 1.5 : 1 to 2 : 1; acid test about 1 : 1. The right level depends on the type of business.`,
        `Too low: risk of not paying debts. Too high: resources are idle in inventory, receivables or cash.`) +
        `<h4>Data</h4>` +
        tb('Dako Traders at year end|Year 2 £|Year 1 £', 'Inventory|35,000|28,000', 'Trade receivables|40,000|30,000', 'Bank|5,000|14,000', 'Current assets|80,000|72,000', 'Trade payables|30,000|22,000', 'Other payables|10,000|8,000', 'Current liabilities|40,000|30,000') +
        ex(`<p>Calculate the two liquidity ratios for each year.</p>` +
          tb('Ratio|Year 2|Year 1', 'Current ratio|80,000 ÷ 40,000 = 2.00 : 1|72,000 ÷ 30,000 = 2.40 : 1', 'Acid test|(80,000 − 35,000) ÷ 40,000 = 1.13 : 1|(72,000 − 28,000) ÷ 30,000 = 1.47 : 1')) +
        `<h4>Interpretation</h4><p>Both ratios have fallen but are still at safe levels. The bank balance fell from £14,000 to £5,000 while inventory and receivables rose. Cash is being tied up in working capital. If the trend continues the business may need an overdraft. The acid test is the stricter test, because inventory is the slowest current asset to turn into cash and may not sell at full value.</p>` +
        `<h4>Why inventory is excluded</h4><p>Inventory must first be sold, usually on credit, and then the customer must pay. That takes time. Some of it may be damaged or out of fashion. Receivables and bank are much closer to cash.</p>` +
        `<h4>Ways to improve liquidity</h4><ul><li>Introduce more capital or take a long-term loan.</li><li>Sell unused non-current assets.</li><li>Reduce drawings.</li><li>Collect receivables faster; hold less inventory.</li><li>Delay buying non-current assets or lease them instead.</li></ul><p>Note that paying a supplier from the bank reduces current assets and current liabilities by the same amount. If the current ratio is above 1 : 1 this raises the ratio, but it does not create any new cash.</p>` +
        ex(`<p>A business has current assets of £60,000 and current liabilities of £40,000. It pays £10,000 to suppliers. What happens to the current ratio?</p><p>Before: 60,000 ÷ 40,000 = 1.50 : 1. After: 50,000 ÷ 30,000 = <b>1.67 : 1</b>. The ratio improves although the business has less cash.</p>`) +
        tip(`<p>A supermarket can operate safely with a current ratio below 1 : 1 because it sells for cash and buys on credit. Mention the <b>type of business</b> when you judge a liquidity ratio.</p>`) +
        trap(`<p>Profit and liquidity are different. A business can be very profitable and still run out of cash, for example by expanding too quickly (overtrading).</p>`) },
      { t: '14.3 Efficiency ratios and the working capital cycle', b: K(
        `<b>Rate of inventory turnover</b> = ` + f('cost of sales', 'average inventory') + ` times per year. In days: ` + f('average inventory', 'cost of sales') + ` × 365.`,
        `<b>Trade receivables collection period</b> = ` + f('trade receivables', 'credit sales') + ` × 365 days.`,
        `<b>Trade payables payment period</b> = ` + f('trade payables', 'credit purchases') + ` × 365 days.`,
        `<b>Working capital cycle</b> = inventory days + receivables days − payables days.`,
        `A shorter cycle means cash returns to the business more quickly.`) +
        ex(`<p>Dako Traders, year 2: cost of sales £280,000; opening inventory £28,000 and closing inventory £35,000; receivables £40,000; credit sales £400,000; payables £30,000; credit purchases £287,000 (280,000 + 35,000 − 28,000).</p><p>Average inventory = (28,000 + 35,000) ÷ 2 = £31,500. Inventory turnover = 280,000 ÷ 31,500 = <b>8.89 times</b>, or 365 ÷ 8.89 = <b>41.1 days</b>.</p><p>Receivables period = 40,000 ÷ 400,000 × 365 = <b>36.5 days</b>.</p><p>Payables period = 30,000 ÷ 287,000 × 365 = <b>38.2 days</b>.</p><p>Working capital cycle = 41.1 + 36.5 − 38.2 = <b>39.4 days</b>.</p>`) +
        fig(400, 180, bx(150, 10, 100, 30, 'Cash', 'g fill') + bx(280, 75, 100, 30, 'Inventory', 'b') + bx(150, 140, 100, 30, 'Receivables', 'b') + bx(20, 75, 100, 30, 'Payables', 'd') + A(250, 25, 330, 75, 'g') + A(330, 105, 250, 155, 'g') + A(150, 155, 70, 105, 'g dash') + A(150, 155, 185, 42, 'g') + A(70, 75, 150, 25, 'd dash') + T(330, 48, 'buy goods', 'middle', 'sm') + T(338, 135, 'sell on credit', 'middle', 'sm') + T(238, 95, 'customers pay', 'middle', 'sm') + T(68, 48, 'credit taken', 'middle', 'sm'), 'The working capital cycle: cash is tied up from paying suppliers until customers pay.') +
        `<h4>Interpretation</h4><ul><li><b>Inventory turnover</b>: a higher rate (fewer days) is usually better. It means goods are selling quickly and less cash is tied up. A fall may mean slow-moving or obsolete inventory. The right rate depends on the product: a baker turns inventory over daily, a jeweller a few times a year.</li><li><b>Receivables period</b>: compare with the credit terms given. If terms are 30 days and customers take 36.5 days, credit control is weak and the risk of irrecoverable debts is rising.</li><li><b>Payables period</b>: a longer period helps cash flow, because suppliers are financing the business. Too long may mean lost cash discounts, damaged relations with suppliers and refusal of further credit.</li></ul>` +
        ex(`<p>In year 1 the receivables period was 30.4 days and the payables period was 35.0 days. Comment on the change.</p><p>Customers are taking about 6 days longer to pay, while Dako is paying suppliers about 3 days later. More cash is tied up in receivables. This agrees with the fall in the bank balance seen in 14.2. Management should tighten credit control, for example by sending statements earlier or offering cash discount.</p>`) +
        tip(`<p>If opening inventory is not given, use closing inventory instead of the average and say so. If credit sales or credit purchases are not given separately, use total sales or purchases.</p>`) +
        trap(`<p>Use <b>cost of sales</b> (not revenue) for inventory turnover, because inventory is valued at cost. Use <b>purchases</b> (not cost of sales) for the payables period where purchases can be found.</p>`) },
      { t: '14.4 Evaluating performance and the limits of ratio analysis', b: K(
        `Interpretation means explaining <b>what</b> changed, <b>why</b> it may have changed and <b>what should be done</b>.`,
        `Compare like with like: same industry, similar size, same accounting policies, same period length.`,
        `Ratios are based on <b>past</b> data and on figures at <b>one date</b>, which may not be typical.`,
        `Ratios ignore <b>non-financial</b> factors: staff skill, reputation, the state of the economy, new competitors.`,
        `Evaluation answers need points <b>for and against</b> and a <b>supported conclusion</b>.`) +
        `<h4>Limitations in more detail</h4><ul><li><b>Historic cost</b>: assets bought long ago are shown at old prices, so ROCE may look too high. Inflation distorts comparison between years.</li><li><b>Different policies</b>: one business may use straight line depreciation and another reducing balance; one may own premises and another rent.</li><li><b>Year-end figures</b>: inventory and receivables at the year end may be unusually high or low (seasonal trade), so the ratios may not reflect the whole year.</li><li><b>Window dressing</b>: a business may delay payments or rush sales just before the year end to improve the figures.</li><li><b>Sole trader profit</b> is before any charge for the owner's own work, so it cannot be compared directly with a company's profit after directors' salaries.</li></ul>` +
        `<h4>How to write an evaluation answer</h4><p>Longer questions in this specification end with a command word such as <b>evaluate</b> or <b>assess</b>. Marks are given for knowledge, application to the case, analysis (developed reasoning) and evaluation (judgement). A reliable structure is:</p><ol><li><b>Points in favour</b>: two or three, each with a figure from the case and a "because… so…" chain.</li><li><b>Points against</b>: two or three in the same way.</li><li><b>Other factors</b>: non-financial points or missing information.</li><li><b>Conclusion</b>: a clear decision that follows from the points, with the main reason and any condition ("provided that…").</li></ol>` +
        ex(`<p>Using the ratios of Dako Traders from 14.1 to 14.3, evaluate the performance of the business in year 2.</p><p><b>Model answer.</b> <i>Positive:</i> revenue grew by 11.1%, which suggests the business is gaining customers. Expenses fell from 21% to 20% of revenue, so overheads are well controlled. Liquidity is still sound, with a current ratio of 2 : 1 and an acid test above 1 : 1, so short-term debts can be paid. <i>Negative:</i> the gross margin fell from 33% to 30%, so each £1 of sales earns less; as a result profit fell by £3,200 although sales rose. ROCE fell from 18% to 16%, so the owner's investment is working less hard. The bank balance fell by £9,000 because inventory and receivables increased and customers are paying more slowly. <i>Conclusion:</i> overall, performance has weakened. Growth in sales was bought by lower margins and looser credit, and it did not increase profit. The owner should review selling prices and supplier costs and tighten credit control. If the lower prices were a deliberate short-term plan to win market share, the judgement could be more favourable next year.</p>`) +
        tip(`<p>Use the figures. "The margin fell from 33% to 30%" earns application marks. "The margin got worse" does not.</p>`) +
        trap(`<p>Do not just describe each ratio in turn and stop. Without a final judgement that weighs the points, the top band of marks cannot be reached.</p>`) }
    ] }
  ]);
})();
