/* EduVerse — Edexcel IAL Accounting (YAC11) detailed notes, part 1. Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var tb = function () { var a = arguments, h = '<table>', i, cell = function (i) { return function (c) { return (i ? '<td>' : '<th>') + c + (i ? '</td>' : '</th>'); }; }; for (i = 0; i < a.length; i++) { h += '<tr>' + a[i].split('|').map(cell(i)).join('') + '</tr>'; } return h + '</table>'; };
  var K = function () { return '<ul>' + [].map.call(arguments, function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; };
  var bx = function (x, y, w, h, s, c, tc) { return R(x, y, w, h, c) + T(x + w / 2, y + h / 2 + 4, s, 'middle', tc); };
  var U1 = 'Unit 1 · WAC11';
  N.part('alevel_edx/edx_acct_yac11', 1, [
    { g: U1, n: 'Principles and concepts of accounting', s: [
      { t: '1.1 The purpose of accounting and the users of accounts', b: K(
        `<b>Book-keeping</b> is the recording of transactions. <b>Accounting</b> also classifies, summarises, reports and interprets them.`,
        `Accounts show <b>profit or loss</b> for a period (income statement) and <b>financial position</b> at a date (statement of financial position).`,
        `<b>Internal users</b>: owners, managers, employees. <b>External users</b>: lenders, suppliers, customers, tax authorities, investors.`,
        `<b>Financial accounting</b> reports the past to outsiders. <b>Management accounting</b> (costing, budgets) helps managers plan and control.`,
        `Good information is <b>relevant, reliable, comparable and understandable</b>.`) +
        `<h4>Why businesses keep accounts</h4><p>A business makes thousands of transactions in a year. Without records the owner cannot know whether the business made a profit, who owes money to it, or how much it owes to others. Accounting turns the raw records into two main statements. The <b>income statement</b> compares income with expenses for a period, usually one year. The <b>statement of financial position</b> lists the assets, liabilities and capital on the last day of that period.</p>` +
        `<h4>Who uses the accounts and why</h4>` +
        tb('User|What the user wants to know',
          'Owner or shareholders|Is the business profitable? Is my investment safe? How much can I withdraw?',
          'Managers|Which costs are rising? Are targets met? What should we plan for next year?',
          'Bank and other lenders|Can the business pay interest and repay the loan? Is there security?',
          'Trade suppliers|Will the business pay its invoices on time? Should credit be given?',
          'Employees|Is my job safe? Can the business afford a pay rise?',
          'Tax authorities|What profit must be taxed?',
          'Potential investors|Is this a better investment than others?') +
        `<p>Unit 1 covers the recording system, financial statements of smaller organisations and basic costing. Unit 2 covers company accounts and the management accounting tools used for planning, control and decisions.</p>` +
        ex(`<p>A sole trader asks her bank for a loan of £20,000. State two things the bank will look for in her accounts.</p><p>The bank will look at <b>profit</b> (is there enough profit to pay the interest each year?) and at <b>liquidity</b> (are current assets greater than current liabilities, so that repayments can be made when due?). It may also look at non-current assets that could be used as security.</p>`) +
        tip(`<p>When a question asks why a user needs accounts, always link the user to a <b>decision</b>: "the supplier decides whether to give credit". A bare list of users earns few marks.</p>`) +
        trap(`<p>Do not say that the statement of financial position shows profit for the year in detail, or that it covers a period. It is a picture at <b>one date</b>. The income statement covers a <b>period</b>.</p>`) },
      { t: '1.2 Accounting concepts', b: K(
        `<b>Business entity</b>: the business is separate from its owner. <b>Money measurement</b>: only items with a money value are recorded.`,
        `<b>Going concern</b>: assume the business will continue for the foreseeable future.`,
        `<b>Accruals (matching)</b>: income and expenses are recorded in the period they relate to, not when cash moves.`,
        `<b>Prudence</b>: do not overstate assets or profit; recognise losses as soon as they are foreseen.`,
        `<b>Consistency</b>: use the same methods each year. <b>Materiality</b>: small items need not be treated strictly.`,
        `<b>Historical cost</b>: record assets at cost. <b>Realisation</b>: recognise revenue when goods pass to the customer. <b>Duality</b>: every transaction has two effects.`) +
        `<h4>Why concepts are needed</h4><p>If every accountant used private rules, nobody could compare two businesses or two years. Concepts are the agreed rules. In the exam you must be able to <b>name</b> a concept, <b>explain</b> it and <b>apply</b> it to a situation.</p>` +
        tb('Concept|Meaning|Example of use',
          'Business entity|Records are kept from the point of view of the business only.|Owner takes £200 for private use: recorded as drawings, not as an expense.',
          'Going concern|Assets are valued as if the business will keep using them.|Machinery is shown at cost less depreciation, not at a forced sale price.',
          'Accruals|Match expenses with the income they helped to earn.|Electricity used in December but paid in January is an expense of December.',
          'Prudence|Be cautious when there is doubt.|Inventory valued at the lower of cost and net realisable value; allowance for doubtful debts.',
          'Consistency|Same policy from year to year.|Do not switch between depreciation methods to improve profit.',
          'Materiality|An item is material if leaving it out would mislead a user.|A £5 stapler is written off as an expense although it lasts five years.',
          'Historical cost|Assets are recorded at the price paid.|Land bought for £80,000 stays at £80,000 unless formally revalued.',
          'Realisation|Revenue is earned when legal title passes.|Goods sent on credit count as sales now, even though cash comes later.',
          'Money measurement|Only items measurable in money appear.|Staff skill and loyalty are not in the accounts.',
          'Duality|Two aspects to each transaction.|Buying a van by cheque: van increases, bank decreases.') +
        ex(`<p>At the year end a trader has inventory that cost £4,000. Because of damage it can be sold for only £3,100 after spending £200 on repairs. Which value is used and which concept applies?</p><p>Net realisable value = 3,100 − 200 = £2,900. This is lower than cost, so inventory is shown at <b>£2,900</b>. The concept is <b>prudence</b>: the expected loss of £1,100 is recognised now.</p>`) +
        ex(`<p>A trader pays £1,200 on 1 October for one year of insurance. Her year ends on 31 December. How much is an expense of this year and which concept applies?</p><p>Three months belong to this year: 1,200 × 3 ÷ 12 = <b>£300</b>. The other £900 is a prepayment (an asset). The concept is <b>accruals</b>.</p>`) +
        tip(`<p>Concept questions are usually "explain how the concept applies to this item". Write three parts: name the concept, define it in one line, then use the figures from the question.</p>`) +
        trap(`<p>Prudence does not mean making profit as low as possible. Creating deliberately large allowances to hide profit is wrong. Prudence is about caution under <b>uncertainty</b>.</p>`) },
      { t: '1.3 Capital and revenue expenditure and income', b: K(
        `<b>Capital expenditure</b>: money spent to buy, improve or bring into use a non-current asset. It goes to the statement of financial position.`,
        `<b>Revenue expenditure</b>: day-to-day running costs. It goes to the income statement.`,
        `Cost of a non-current asset includes purchase price, delivery, installation, legal fees and testing.`,
        `<b>Capital receipts</b>: loans, new capital, sale of non-current assets. <b>Revenue receipts</b>: sales, rent received, commission.`,
        `Wrong classification changes <b>both</b> profit and asset values.`) +
        `<h4>Deciding which type</h4><p>Ask: does the spending give benefit for <b>more than one year</b> and add to the earning power of the business? If yes, it is capital. If it only keeps an asset in working order, or is used up within the year, it is revenue. Painting a new building before first use is capital. Repainting it five years later is revenue.</p>` +
        tb('Item|Type|Reason',
          'Purchase of a delivery van|Capital|Used for several years',
          'Fuel and road tax for the van|Revenue|Used up within the year',
          'Fitting shelves into the van before use|Capital|Makes the asset ready for use',
          'Replacing a worn tyre|Revenue|Maintains, does not improve',
          'Extension to the factory|Capital|Improves earning capacity',
          'Wages of own staff who built the extension|Capital|Part of the cost of the asset',
          'Interest on a loan used to buy the van|Revenue|A finance cost of the period') +
        ex(`<p>A business buys a machine. List price £20,000, delivery £500, installation £1,500, first year maintenance contract £800, repair of damage caused after installation £300. Find the capital cost.</p><p>Capital = 20,000 + 500 + 1,500 = <b>£22,000</b>. Revenue = 800 + 300 = <b>£1,100</b>.</p>`) +
        ex(`<p>In error, the £300 repair was debited to the Machinery account. State the effect on profit and on the statement of financial position (ignore depreciation).</p><p>Expenses are understated by £300, so <b>profit is overstated by £300</b>. Non-current assets are <b>overstated by £300</b>. Capital is overstated by £300 too, so the statement still balances. This is an error of principle.</p>`) +
        tip(`<p>For "effect of the error" questions use a small three-line answer: effect on expenses, effect on profit, effect on assets. State the direction (overstated or understated) and the amount.</p>`) +
        trap(`<p>Do not treat all spending on non-current assets as capital. Repairs, servicing, insurance and licences are revenue expenditure even though they relate to a non-current asset.</p>`) },
      { t: '1.4 The accounting equation', b: K(
        `<b>Assets = Capital + Liabilities</b>.`,
        `<b>Assets</b>: resources owned or controlled by the business. <b>Liabilities</b>: amounts owed to outsiders. <b>Capital</b>: amount owed to the owner.`,
        `Closing capital = Opening capital + Capital introduced + Profit − Drawings.`,
        `Every transaction changes the equation in two ways and it always stays in balance.`,
        `Non-current assets are kept for use for more than one year. Current assets are cash or will become cash within one year.`) +
        `<h4>Meaning</h4><p>Everything the business owns was paid for by someone. Either the owner provided the money (capital) or an outsider did (liabilities). So the two sides must be equal. The statement of financial position is simply this equation written out in detail.</p>` +
        fig(400, 150, bx(15, 30, 120, 70, 'ASSETS', 'g fill') + T(75, 118, 'what the business owns', 'middle', 'sm') + T(155, 70, '=', 'middle') + bx(175, 30, 100, 70, 'CAPITAL', 'b fillb') + T(225, 118, 'owed to owner', 'middle', 'sm') + T(292, 70, '+', 'middle') + bx(308, 30, 82, 70, 'LIABILITIES', 'b') + T(349, 118, 'owed to others', 'middle', 'sm'), 'The accounting equation. The left side always equals the right side.') +
        `<h4>How transactions change the equation</h4>` +
        tb('Transaction|Assets|Capital|Liabilities',
          'Owner pays £30,000 into the business bank account|+30,000 bank|+30,000|',
          'Buy equipment £8,000 by cheque|+8,000 equipment, −8,000 bank||',
          'Buy goods £5,000 on credit|+5,000 inventory||+5,000 payables',
          'Sell goods that cost £2,000 for £3,200 cash|+3,200 cash, −2,000 inventory|+1,200 profit|',
          'Owner withdraws £500 cash|−500 cash|−500 drawings|',
          'Totals after all five|35,700|30,700|5,000') +
        `<p>Check the totals. Assets: bank 22,000 + equipment 8,000 + inventory 3,000 + cash 2,700 = £35,700. Capital: 30,000 + 1,200 − 500 = £30,700. Liabilities: £5,000. 30,700 + 5,000 = £35,700, so the equation holds after every transaction. Notice that the sale changed capital, because profit belongs to the owner.</p>` +
        ex(`<p>On 1 January capital was £42,000. During the year the owner introduced £5,000 and took drawings of £14,000. On 31 December assets were £78,000 and liabilities £21,000. Calculate the profit for the year.</p><p>Closing capital = 78,000 − 21,000 = £57,000. Profit = closing capital − opening capital − capital introduced + drawings = 57,000 − 42,000 − 5,000 + 14,000 = <b>£24,000</b>.</p><p>Check: 42,000 + 5,000 + 24,000 − 14,000 = 57,000.</p>`) +
        tip(`<p>The formula "profit = increase in capital + drawings − capital introduced" is the key to incomplete records questions later. Learn it now.</p>`) +
        trap(`<p>Drawings are not an expense. They reduce capital directly and never appear in the income statement.</p>`) }
    ] },
    { g: U1, n: 'Double entry and the books of original entry', s: [
      { t: '2.1 The rules of double entry', b: K(
        `Every transaction is entered twice: once on the <b>debit</b> (left) side of one account and once on the <b>credit</b> (right) side of another.`,
        `<b>Debit</b>: increases in assets, expenses and drawings. <b>Credit</b>: increases in liabilities, capital and income.`,
        `Decreases are entered on the opposite side.`,
        `Memory aid <b>DEAD CLIC</b>: Debit Expenses, Assets, Drawings; Credit Liabilities, Income, Capital.`,
        `Total debits always equal total credits.`) +
        `<h4>The T account</h4><p>Each account has a name, a debit side and a credit side. The entry in each account names the <b>other</b> account, so that anyone can trace the double entry.</p>` +
        fig(380, 150, T(190, 20, 'Bank account', 'middle', 'g') + L(30, 30, 350, 30, 'g') + L(190, 30, 190, 135, 'g') + T(40, 48, 'DEBIT (Dr)', 'start', 'b') + T(340, 48, 'CREDIT (Cr)', 'end', 'b') + T(40, 72, 'money coming in', 'start', 'sm') + T(340, 72, 'money going out', 'end', 'sm') + T(40, 96, 'Capital   30,000', 'start') + T(340, 96, 'Equipment   8,000', 'end') + T(40, 118, 'Sales   3,200', 'start') + T(340, 118, 'Rent   900', 'end'), 'A T account. For an asset account such as Bank, debits increase the balance and credits reduce it.') +
        `<h4>Working out the entries</h4><ol><li>Name the two accounts affected.</li><li>Decide the type of each account (asset, expense, liability, income, capital).</li><li>Decide whether each one increases or decreases.</li><li>Apply the rule.</li></ol>` +
        tb('Transaction|Debit|Credit',
          'Owner puts £30,000 in the bank|Bank (asset up)|Capital (capital up)',
          'Bought goods on credit from Lee £4,000|Purchases (expense up)|Lee (liability up)',
          'Sold goods on credit to Khan £2,500|Khan (asset up)|Sales (income up)',
          'Paid rent £900 by cheque|Rent (expense up)|Bank (asset down)',
          'Khan returned goods £300|Sales returns|Khan (asset down)',
          'Paid Lee £3,900 by cheque, discount received £100|Lee £4,000|Bank £3,900 and Discount received £100',
          'Owner took goods costing £150 for own use|Drawings|Purchases') +
        `<h4>Inventory is not recorded day by day</h4><p>Goods bought for resale are debited to <b>Purchases</b>. Goods sold are credited to <b>Sales</b>. Returns have their own accounts. The Inventory account is only used at the year end, when closing inventory is counted and valued.</p>` +
        ex(`<p>Show the entries when a trader buys a van for £12,000, paying £2,000 by cheque and taking a five-year loan for the rest.</p><p>Debit Motor vehicles £12,000. Credit Bank £2,000. Credit Loan £10,000. Debits 12,000 = credits 2,000 + 10,000.</p>`) +
        tip(`<p>If you cannot decide the side, think about the Bank account first. Money in is a debit, money out is a credit. The other account takes the opposite side.</p>`) +
        trap(`<p>Your bank statement shows money you have in the bank as a credit. That is the bank's view (it owes you the money). In your own books, cash in the bank is a <b>debit</b> balance.</p>`) },
      { t: '2.2 Source documents and the books of original entry', b: K(
        `A <b>source document</b> is the evidence for a transaction: invoice, credit note, cheque counterfoil, paying-in slip, receipt, bank statement.`,
        `Transactions are first listed in a <b>book of original (prime) entry</b>, then posted to the ledger.`,
        `Six books: sales day book, purchases day book, sales returns day book, purchases returns day book, cash book, journal (plus petty cash book).`,
        `Day books are <b>lists</b>, not accounts. The cash book is both a book of original entry and part of the ledger.`,
        `Posting totals instead of single items saves time and reduces errors in the general ledger.`) +
        `<h4>The flow of information</h4>` +
        fig(420, 130, bx(5, 40, 80, 46, 'Source', 'd') + T(45, 78, 'documents', 'middle', 'sm') + A(85, 63, 108, 63, 'd') + bx(108, 40, 80, 46, 'Books of', 'g') + T(148, 78, 'original entry', 'middle', 'sm') + A(188, 63, 211, 63, 'd') + bx(211, 40, 62, 46, 'Ledgers', 'g') + A(273, 63, 294, 63, 'd') + bx(294, 40, 52, 46, 'Trial', 'b') + T(320, 78, 'balance', 'middle', 'sm') + A(346, 63, 364, 63, 'd') + bx(364, 40, 52, 46, 'Final', 'b') + T(390, 78, 'accounts', 'middle', 'sm') + T(210, 115, 'Each stage is checked before moving to the next', 'middle', 'sm'), 'The accounting system from document to financial statements.') +
        tb('Document|Issued when|Book of original entry',
          'Sales invoice (copy kept)|Goods sold on credit|Sales day book',
          'Purchase invoice (received)|Goods bought on credit|Purchases day book',
          'Credit note issued|Customer returns goods or was overcharged|Sales returns day book',
          'Credit note received|Goods returned to supplier|Purchases returns day book',
          'Cheque counterfoil, paying-in slip, bank statement|Money paid or received through the bank|Cash book',
          'Petty cash voucher|Small cash payment|Petty cash book',
          'No routine document (memo, letter)|Unusual items, corrections, transfers|Journal') +
        `<p>A <b>statement of account</b> is sent to credit customers each month. It lists invoices, credit notes and payments and shows the balance due. It is a reminder, not a source for entries. A <b>debit note</b> may be sent by a customer to request a credit note.</p>` +
        ex(`<p>Name the source document and book of original entry for each: (a) goods returned by a credit customer, (b) cash sales paid into the bank, (c) purchase of a computer on credit for office use.</p><p>(a) Credit note issued; <b>sales returns day book</b>. (b) Till roll or paying-in slip; <b>cash book</b>. (c) Purchase invoice; <b>the journal</b>, because it is a non-current asset and not goods for resale.</p>`) +
        tip(`<p>Only <b>credit</b> transactions in goods go to the four day books. Anything paid at once goes to the cash book. Everything else goes to the journal.</p>`) +
        trap(`<p>A purchase of a non-current asset on credit must not be put in the purchases day book. That book is for goods bought to sell again.</p>`) },
      { t: '2.3 Day books, trade discount and cash discount', b: K(
        `<b>Trade discount</b>: a reduction in list price given to trade customers. It is deducted on the invoice and <b>never recorded</b> in the ledger.`,
        `<b>Cash (settlement) discount</b>: a reduction for paying early. It is recorded as discount allowed (expense) or discount received (income).`,
        `Each invoice is posted to the personal account. The day book <b>total</b> is posted to the general ledger.`,
        `Sales day book total: credit Sales. Purchases day book total: debit Purchases.`,
        `Returns day book totals go to the Sales returns (debit) and Purchases returns (credit) accounts.`) +
        `<h4>Posting a day book</h4><p>Suppose the sales day book for March contains three invoices.</p>` +
        tb('Date|Customer|Invoice|£',
          '3 March|R Khan|501|1,600',
          '12 March|S Mensah|502|940',
          '25 March|R Khan|503|460',
          '31 March|Total for month||3,000') +
        `<p>Postings: debit R Khan £1,600 and £460, debit S Mensah £940 (sales ledger). Credit Sales account £3,000 (general ledger). Debits 1,600 + 460 + 940 = 3,000 = credit.</p>` +
        ex(`<p>Goods with a list price of £2,000 are sold to R Khan less 20% trade discount. Terms: 2.5% cash discount if paid within 14 days. Khan pays in 10 days. Show the amounts.</p><p>Trade discount = 20% × 2,000 = £400. Invoice total = <b>£1,600</b> (this is the amount in the sales day book). Cash discount = 2.5% × 1,600 = £40. Khan pays <b>£1,560</b>.</p><p>Entries on payment: debit Bank £1,560, debit Discount allowed £40, credit R Khan £1,600.</p>`) +
        ex(`<p>Khan returns goods with a list price of £250 from the same invoice. What is the value of the credit note?</p><p>The goods were sold less 20% trade discount, so the credit note is 250 × 80% = <b>£200</b>. Debit Sales returns, credit R Khan.</p>`) +
        tb('|Trade discount|Cash discount',
          'Reason|Encourage bulk or trade buying|Encourage quick payment',
          'When given|At the time of sale|At the time of payment, only if paid in time',
          'Shown on invoice?|Yes, deducted|Offered as terms only',
          'In the ledger?|No|Yes',
          'In the income statement?|No|Yes: allowed is an expense, received is income') +
        tip(`<p>Discount <b>allowed</b> is given by the business to customers (expense). Discount <b>received</b> comes from suppliers (income). Think of who benefits.</p>`) +
        trap(`<p>Do not calculate cash discount on the list price. It is always calculated on the invoice amount after trade discount.</p>`) },
      { t: '2.4 The cash book and the petty cash book', b: K(
        `The <b>three-column cash book</b> has discount, cash and bank columns on each side.`,
        `Debit side: receipts and discount allowed. Credit side: payments and discount received.`,
        `A <b>contra</b> entry moves money between cash and bank. It appears on both sides and is marked "C".`,
        `Cash and bank columns are <b>balanced</b>. Discount columns are only <b>totalled</b> and posted to the discount accounts.`,
        `Petty cash uses the <b>imprest system</b>: the float is restored to a fixed amount at the end of each period.`) +
        `<h4>Three-column cash book for May</h4>` +
        tb('Date|Details|Disc £|Cash £|Bank £|Date|Details|Disc £|Cash £|Bank £',
          '1 May|Balances b/d||150|2,400|6 May|T Lee|30||1,170',
          '4 May|R Khan|20||780|12 May|Wages||200|',
          '10 May|Sales||620||15 May|Bank (C)||500|',
          '15 May|Cash (C)|||500|20 May|Rent|||600',
          '|||||31 May|Balances c/d||70|1,910',
          '||20|770|3,680|||30|770|3,680',
          '1 June|Balances b/d||70|1,910|||||') +
        `<p>Check. Cash: 150 + 620 = 770; payments 200 + 500 = 700; balance 70. Bank: 2,400 + 780 + 500 = 3,680; payments 1,170 + 600 = 1,770; balance 1,910.</p><p>Postings: Khan is credited with £800 (780 + 20). Lee is debited with £1,200 (1,170 + 30). The total of £20 is debited to Discount allowed. The total of £30 is credited to Discount received.</p><p>The cash column can never have a credit balance, because you cannot pay out more cash than you hold. The bank column can have a credit balance: this is a <b>bank overdraft</b>.</p>` +
        `<h4>Petty cash and the imprest system</h4><p>Small payments such as postage, cleaning and travel are made from a cash float kept by a junior member of staff. Each payment needs a signed <b>voucher</b>. At the end of the period the chief cashier gives back exactly the amount spent, so the float returns to the fixed <b>imprest</b> amount. The analysis columns are totalled and each total is debited to its expense account.</p>` +
        ex(`<p>The imprest is £100. During the week the petty cashier pays postage £18.40, cleaning £30.00, travel £22.50 and stationery £5.50. How much is needed to restore the imprest and what is the balance before it is restored?</p><p>Spent = 18.40 + 30.00 + 22.50 + 5.50 = <b>£76.40</b>. Balance left = 100 − 76.40 = £23.60. Cash needed to restore = <b>£76.40</b>.</p>`) +
        tip(`<p>Advantages of the imprest system: the main cashier is relieved of small items, spending is controlled because the float is fixed, and at any time cash + vouchers should equal the imprest, which makes checking easy.</p>`) +
        trap(`<p>A contra item is not posted to any other ledger account. Both sides of its double entry are already in the cash book.</p>`) },
      { t: '2.5 The journal', b: K(
        `The <b>journal</b> is the book of original entry for transactions that do not fit the other books.`,
        `Uses: opening entries, purchase and sale of non-current assets on credit, correction of errors, year-end transfers and adjustments, writing off irrecoverable debts.`,
        `Layout: date, account to be debited (first), account to be credited (second, often indented), amounts.`,
        `Each entry has a <b>narrative</b>: a short explanation.`,
        `The journal is not part of the double entry. It is an instruction for the ledger postings.`) +
        `<h4>Layout</h4>` +
        tb('Date|Details|Debit £|Credit £',
          '1 June|Office equipment|3,600|',
          '|&nbsp;&nbsp;&nbsp;Tech Supplies Ltd||3,600',
          '|Purchase of computer on credit, invoice 884||',
          '9 June|Irrecoverable debts|420|',
          '|&nbsp;&nbsp;&nbsp;J Otieno||420',
          '|Debt written off; customer bankrupt||') +
        `<h4>Opening journal entry</h4><p>When a business first starts keeping double entry records, the assets, liabilities and capital are listed in an opening entry. Capital is the balancing figure, found from the accounting equation.</p>` +
        ex(`<p>On 1 January a trader has: premises £60,000, inventory £7,500, trade receivables £4,200, bank £3,300, trade payables £5,000, bank loan £20,000. Prepare the opening journal entry.</p>` +
          tb('Details|Debit £|Credit £', 'Premises|60,000|', 'Inventory|7,500|', 'Trade receivables|4,200|', 'Bank|3,300|', 'Trade payables||5,000', 'Bank loan||20,000', 'Capital (balancing figure)||50,000', 'Totals|75,000|75,000') +
          `<p>Assets = 60,000 + 7,500 + 4,200 + 3,300 = 75,000. Liabilities = 25,000. Capital = <b>£50,000</b>.</p>`) +
        `<h4>Why use a journal?</h4><ul><li>It gives a record of unusual items with an explanation, so less risk of fraud.</li><li>It reduces the chance of forgetting one half of the double entry.</li><li>It can be signed as authorised by a manager.</li></ul>` +
        tip(`<p>In journal questions marks are given for the correct account names on the correct sides. If the question says "narratives are not required", do not waste time writing them.</p>`) +
        trap(`<p>Do not use the journal for ordinary credit sales or purchases of goods. Those belong in the day books.</p>`) }
    ] },
    { g: U1, n: 'Ledgers and the trial balance', s: [
      { t: '3.1 Division of the ledger and balancing accounts', b: K(
        `<b>Sales ledger</b>: personal accounts of credit customers (trade receivables).`,
        `<b>Purchases ledger</b>: personal accounts of credit suppliers (trade payables).`,
        `<b>General (nominal) ledger</b>: all other accounts: assets, liabilities, capital, income, expenses.`,
        `The <b>cash book</b> holds the cash and bank accounts.`,
        `To balance an account: total both sides, put the difference on the smaller side as <b>balance c/d</b>, then bring it down on the opposite side as <b>balance b/d</b>.`) +
        `<h4>Why divide the ledger?</h4><p>In a business with hundreds of customers one ledger would be too large for one person. Division lets several clerks work at once, lets work be checked section by section with control accounts, and helps prevent fraud because no one person records every part of a transaction.</p>` +
        `<h4>Balancing an account</h4>` +
        tb('Date|Details|£|Date|Details|£',
          '1 April|Balance b/d|800|9 April|Sales returns|150',
          '6 April|Sales|1,450|20 April|Bank|780',
          '18 April|Sales|600|20 April|Discount allowed|20',
          '|||30 April|Balance c/d|1,900',
          '||2,850|||2,850',
          '1 May|Balance b/d|1,900|||') +
        `<p>This is the account of a credit customer, R Khan. Debit total 800 + 1,450 + 600 = 2,850. Credits before balancing 150 + 780 + 20 = 950. Balance = 2,850 − 950 = £1,900. A debit balance b/d means Khan owes the business £1,900.</p>` +
        tb('Type of account|Normal balance|At the year end',
          'Asset|Debit|Carried down to next year',
          'Liability, capital|Credit|Carried down to next year',
          'Expense|Debit|Transferred to the income statement',
          'Income|Credit|Transferred to the income statement',
          'Drawings|Debit|Transferred to the capital account') +
        ex(`<p>A supplier account shows: balance b/d £2,100 credit; purchases £3,400; purchases returns £250; bank £2,050; discount received £50. Find the closing balance.</p><p>Credits = 2,100 + 3,400 = 5,500. Debits = 250 + 2,050 + 50 = 2,350. Balance = 5,500 − 2,350 = <b>£3,150 credit</b>. The business owes this supplier £3,150.</p>`) +
        tip(`<p>Always write "Balance c/d" above the totals and "Balance b/d" below them with the first day of the next period as the date. Examiners give a mark for the brought-down balance.</p>`) +
        trap(`<p>The balance c/d sits on the side with the smaller total, which is the opposite of the true nature of the balance. Describe the balance by the side of the <b>b/d</b> figure.</p>`) },
      { t: '3.2 The trial balance', b: K(
        `A <b>trial balance</b> is a list of all ledger balances at a date, in debit and credit columns.`,
        `It checks the <b>arithmetical accuracy</b> of the double entry: total debits should equal total credits.`,
        `It is not an account and not part of the double entry.`,
        `It is the starting point for preparing the financial statements.`,
        `A trial balance that agrees can still contain errors (see chapter 6).`) +
        `<h4>Example</h4>` +
        tb('Account|Debit £|Credit £',
          'Capital||30,000',
          'Bank|4,200|',
          'Equipment|18,000|',
          'Inventory at 1 January|5,000|',
          'Trade receivables|6,300|',
          'Trade payables||4,100',
          'Sales||62,000',
          'Purchases|38,000|',
          'Wages|12,600|',
          'Rent|7,000|',
          'Drawings|5,000|',
          'Totals|96,100|96,100') +
        `<p>Check: debits 4,200 + 18,000 + 5,000 + 6,300 + 38,000 + 12,600 + 7,000 + 5,000 = 96,100. Credits 30,000 + 4,100 + 62,000 = 96,100.</p>` +
        `<h4>Which column?</h4><p>Debit column: assets, expenses, drawings, sales returns, discount allowed, carriage, opening inventory, bank (if money in the bank). Credit column: liabilities, capital, sales, purchases returns, discount received, other income, allowance for doubtful debts, accumulated depreciation, bank overdraft.</p>` +
        ex(`<p>A trial balance has debit total £84,300 and credit total £83,900. It is found that the Rent received account balance of £400 was left out. Does this explain the difference?</p><p>Rent received is income, a credit balance. Adding £400 to credits gives 84,300. <b>Yes</b>, the totals now agree.</p>`) +
        `<h4>Uses and limits</h4><ul><li>Use: finds errors that break the double entry, such as a one-sided entry or an addition error.</li><li>Use: gives a tidy list of balances for the final accounts.</li><li>Limit: it does not prove that the right accounts were used or that the amounts were right.</li><li>Limit: it does not show transactions that were never recorded.</li></ul>` +
        tip(`<p>Closing inventory is not in the trial balance, because it is valued after the year end. It appears as a note below. Opening inventory is in the debit column.</p>`) +
        trap(`<p>Carriage inwards and carriage outwards are <b>both</b> debit balances. Students often put carriage outwards on the credit side because of the word "out".</p>`) }
    ] },
    { g: U1, n: 'Control accounts', s: [
      { t: '4.1 Sales and purchases ledger control accounts', b: K(
        `A <b>control account</b> holds in total what the personal accounts hold in detail.`,
        `The <b>sales ledger control account</b> (SLCA) normally has a debit balance = total trade receivables.`,
        `The <b>purchases ledger control account</b> (PLCA) normally has a credit balance = total trade payables.`,
        `Figures come from <b>totals</b> of the books of original entry, not from the personal accounts.`,
        `<b>Cash</b> sales, cash purchases and changes in the allowance for doubtful debts never appear in control accounts.`,
        `A <b>contra</b> (set-off) is debited in the PLCA and credited in the SLCA.`) +
        `<h4>Sales ledger control account</h4>` +
        tb('Details|£|Details|£',
          'Balance b/d|12,400|Bank (receipts from customers)|79,300',
          'Credit sales|86,000|Discount allowed|1,700',
          'Dishonoured cheque|600|Sales returns|2,300',
          'Interest charged on overdue account|50|Irrecoverable debts|900',
          '||Contra (purchases ledger)|1,250',
          '||Balance c/d|13,600',
          '|99,050||99,050') +
        `<p>Check: debit side 12,400 + 86,000 + 600 + 50 = 99,050. Credits before balance 79,300 + 1,700 + 2,300 + 900 + 1,250 = 85,450. Balance 99,050 − 85,450 = £13,600.</p>` +
        `<h4>Purchases ledger control account</h4>` +
        tb('Details|£|Details|£',
          'Bank (payments to suppliers)|49,200|Balance b/d|8,900',
          'Discount received|1,100|Credit purchases|54,000',
          'Purchases returns|1,400||',
          'Contra (sales ledger)|1,250||',
          'Balance c/d|9,950||',
          '|62,900||62,900') +
        `<p>Check: 8,900 + 54,000 = 62,900. Debits 49,200 + 1,100 + 1,400 + 1,250 = 52,950. Balance = £9,950.</p>` +
        fig(400, 150, bx(10, 15, 110, 28, 'Sales day book', 'd') + bx(10, 55, 110, 28, 'Returns day book', 'd') + bx(10, 95, 110, 28, 'Cash book', 'd') + A(120, 29, 165, 60, 'g') + A(120, 69, 165, 69, 'g') + A(120, 109, 165, 78, 'g') + bx(165, 50, 90, 38, 'SLCA', 'g fill') + T(210, 104, 'totals', 'middle', 'sm') + A(120, 22, 290, 22, 'b dash') + A(120, 116, 290, 116, 'b dash') + bx(290, 50, 100, 38, 'Sales ledger', 'b') + L(290, 22, 340, 22, 'b dash') + A(340, 22, 340, 50, 'b dash') + L(290, 116, 340, 116, 'b dash') + A(340, 116, 340, 88, 'b dash') + T(340, 104, 'single items', 'middle', 'sm') + T(272, 73, '=', 'middle'), 'Totals go to the control account. Single items go to the personal accounts. The two should agree.') +
        `<h4>Unusual balances</h4><p>A customer account can have a <b>credit</b> balance if the customer overpaid, paid in advance, or returned goods after paying. In that case the SLCA shows a small credit balance b/d as well as the main debit balance. In the statement of financial position, credit balances in the sales ledger are shown with trade payables, not deducted from receivables.</p>` +
        ex(`<p>Explain a contra entry of £1,250.</p><p>A person is both a customer (owes the business £3,000) and a supplier (is owed £1,250). Instead of two payments, the smaller amount is set off. Debit PLCA £1,250, credit SLCA £1,250. The customer now owes £1,750 and nothing is owed to them.</p>`) +
        tip(`<p>Benefits of control accounts: they locate errors in one ledger, give the totals of receivables and payables quickly for the trial balance, and help prevent fraud because the control account is kept by a different person from the ledger clerk.</p>`) +
        trap(`<p>Leave out the items that are not in the personal accounts: cash sales, cash purchases, and the allowance for doubtful debts. Including them is the most common way to lose marks.</p>`) },
      { t: '4.2 Reconciling a control account with the ledger balances', b: K(
        `If the control balance and the total of the list of personal balances differ, there are errors to find.`,
        `Errors in a <b>day book total</b> affect only the control account.`,
        `Errors in <b>one personal account</b> or in the <b>list</b> affect only the list total.`,
        `Errors in an <b>original document or day book entry</b> affect both.`,
        `An item put on the wrong side changes the balance by <b>twice</b> its amount.`) +
        `<h4>Method</h4><ol><li>Take each error in turn and ask: was the day book total wrong, or only a single posting?</li><li>Correct the control account balance.</li><li>Correct the total of the list of balances.</li><li>The two corrected figures should agree.</li></ol>` +
        ex(`<p>The SLCA balance is £15,480. The list of sales ledger balances totals £15,110. The following are found:</p><ol><li>The sales day book was overcast by £300.</li><li>A debit balance of £430 was left out of the list.</li><li>A contra of £180 was entered in the personal account but not in the control account.</li><li>A receipt of £270 was entered on the debit side of a customer account.</li></ol>` +
          tb('Corrected control account|£', 'Balance as given|15,480', '(1) Sales day book overcast|(300)', '(3) Contra omitted|(180)', 'Corrected balance|15,000') +
          tb('Corrected list of balances|£', 'Total as given|15,110', '(2) Balance omitted|430', '(4) Receipt on wrong side: 2 × 270|(540)', 'Corrected total|15,000') +
          `<p>Check: 15,480 − 300 − 180 = 15,000 and 15,110 + 430 − 540 = <b>15,000</b>. The two agree.</p>`) +
        `<h4>Why item 4 is doubled</h4><p>The receipt should have reduced the customer balance by £270. Instead it increased it by £270. The balance is therefore £540 too high. To correct, remove the wrong £270 and then enter the right £270.</p>` +
        ex(`<p>An invoice for £760 was entered in the purchases day book as £670. Which total is affected?</p><p>The day book entry is the source for <b>both</b> the supplier account and the monthly total. Both the PLCA and the list of balances are understated by £90. Each must be increased by £90.</p>`) +
        `<h4>Limitations of control accounts</h4><p>Agreement does not prove that the ledger is correct. Errors of omission, original entry, commission (posting to the wrong customer) and compensating errors are not revealed. A control account also costs staff time to prepare.</p>` +
        tip(`<p>Set the answer out as two short statements like the ones above. Show brackets for deductions and label each line with the error number so the examiner can follow your working.</p>`) +
        trap(`<p>Do not adjust both figures for every error. Most errors affect only one of them. Decide carefully which.</p>`) }
    ] },
    { g: U1, n: 'Bank reconciliation', s: [
      { t: '5.1 Why the cash book and bank statement differ', b: K(
        `The bank column of the cash book and the bank statement record the same money from two points of view, so their sides are reversed.`,
        `<b>Timing differences</b>: unpresented cheques and outstanding lodgements (deposits not yet credited by the bank).`,
        `<b>Items only on the statement</b>: bank charges, interest, direct debits, standing orders, credit transfers, dishonoured cheques.`,
        `<b>Errors</b> by the business or by the bank.`,
        `Step 1: update the cash book. Step 2: prepare the reconciliation statement.`) +
        `<h4>Timing differences</h4><p>When the business writes a cheque it credits the cash book at once. The supplier may take several days to pay it in and the bank needs time to clear it. Until then it is an <b>unpresented cheque</b>: the bank statement balance is higher than the cash book. When the business pays takings into the bank late on the last day, the cash book is debited but the bank records the deposit next day. This is an <b>outstanding lodgement</b>: the statement balance is lower than the cash book.</p>` +
        fig(400, 140, L(30, 70, 370, 70, 'd') + D(90, 70, 'g') + D(300, 70, 'b') + L(200, 25, 200, 115, 'd dash') + T(200, 18, 'year end', 'middle', 'sm') + T(90, 55, 'cheque written', 'middle', 'g') + T(90, 90, 'in cash book', 'middle', 'sm') + T(300, 55, 'cheque cleared', 'middle', 'b') + T(300, 90, 'on bank statement', 'middle', 'sm') + A(110, 70, 280, 70, 'g') + T(200, 132, 'unpresented at the year end', 'middle', 'sm'), 'A timing difference. The cheque is in the cash book before the year end but reaches the bank statement after it.') +
        `<h4>Updating the cash book</h4><p>Compare the two records and tick the items that appear in both. Unticked items on the <b>bank statement</b> are entered in the cash book.</p>` +
        tb('Item on the statement only|Cash book entry',
          'Bank charges and overdraft interest|Credit',
          'Standing orders and direct debits paid|Credit',
          'Dishonoured cheque from a customer|Credit (and debit the customer)',
          'Credit transfer received from a customer|Debit',
          'Interest or dividends received|Debit') +
        ex(`<p>The cash book shows a debit balance of £3,250. The statement shows these items not yet in the cash book: bank charges £45, credit transfer from a customer £620, dishonoured cheque £280, standing order for insurance £150. Find the updated cash book balance.</p><p>3,250 + 620 − 45 − 280 − 150 = <b>£3,395</b>. This is the figure for the statement of financial position.</p>`) +
        tip(`<p>The figure that goes in the statement of financial position is the <b>updated cash book balance</b>, never the bank statement balance.</p>`) +
        trap(`<p>Do not put unpresented cheques or outstanding lodgements in the cash book. They are already there. They belong only in the reconciliation statement.</p>`) },
      { t: '5.2 Preparing the bank reconciliation statement', b: K(
        `Start with the <b>balance per bank statement</b> (or the updated cash book balance) and work to the other.`,
        `From the statement balance: <b>deduct unpresented cheques</b>, <b>add outstanding lodgements</b>.`,
        `Adjust for any <b>bank errors</b> in the statement.`,
        `The result must equal the <b>updated cash book</b> balance.`,
        `For an <b>overdraft</b>, treat the balance as negative and apply the same rules.`) +
        ex(`<p>Continue the example in 5.1. Updated cash book balance £3,395 debit. Bank statement balance £4,115 credit. Unpresented cheques total £1,480. Outstanding lodgements total £760.</p>` +
          tb('Bank reconciliation statement at 31 December|£', 'Balance per bank statement|4,115', 'Less unpresented cheques|(1,480)', '|2,635', 'Add outstanding lodgements|760', 'Balance per updated cash book|3,395') +
          `<p>Check: 4,115 − 1,480 = 2,635; 2,635 + 760 = <b>3,395</b>.</p>`) +
        ex(`<p>Overdraft. The updated cash book shows a <b>credit</b> balance of £820 (overdrawn). Unpresented cheques are £400 and outstanding lodgements are £650. What balance does the bank statement show?</p>` +
          tb('|£', 'Balance per cash book (overdrawn)|(820)', 'Add unpresented cheques|400', '|(420)', 'Less outstanding lodgements|(650)', 'Balance per bank statement (overdrawn)|(1,070)') +
          `<p>Starting from the cash book the signs reverse: add unpresented cheques, deduct lodgements. The statement shows an overdraft of <b>£1,070</b>. Check from the other direction: −1,070 − 400 + 650 = −820.</p>`) +
        `<h4>Bank errors</h4><p>If the bank has wrongly debited the account with another customer's cheque of £90, the statement balance is £90 too low. In the reconciliation, add £90 to the statement balance. Do not enter it in the cash book, because the business has made no error.</p>` +
        `<h4>Why reconcile?</h4><ul><li>It finds errors and omissions in the cash book.</li><li>It finds bank errors.</li><li>It discovers items the business did not know about, such as charges or dishonoured cheques.</li><li>It gives a correct bank figure for the financial statements.</li><li>It helps to detect fraud, because the bank statement is independent evidence.</li><li>It identifies old unpresented cheques that may need to be cancelled.</li></ul>` +
        tip(`<p>Give the statement a full title with the date, and label the last line. One mark is often given for the heading and one for the final label.</p>`) +
        trap(`<p>A favourable balance on the bank statement is called a <b>credit</b> balance. Do not let that word make you treat it as an overdraft.</p>`) }
    ] },
    { g: U1, n: 'Correction of errors and suspense accounts', s: [
      { t: '6.1 Errors that do not affect the trial balance', b: K(
        `<b>Omission</b>: a transaction is left out completely.`,
        `<b>Commission</b>: correct type of account, wrong account (for example the wrong customer).`,
        `<b>Principle</b>: wrong class of account (for example an expense treated as an asset).`,
        `<b>Original entry</b>: wrong amount entered in the book of original entry, so both sides are wrong.`,
        `<b>Complete reversal</b>: correct accounts and amount, but debit and credit swapped.`,
        `<b>Compensating</b>: two separate errors that cancel each other.`) +
        `<h4>Why the trial balance still agrees</h4><p>In each of these six cases the debit entry equals the credit entry (or nothing was entered at all), so the totals are still equal. The trial balance is correct arithmetically but the accounts are wrong. Corrections are made through the <b>journal</b> and need no suspense account.</p>` +
        tb('Error|Example|Correcting journal entry',
          'Omission|Purchase invoice £500 from Lee not recorded|Dr Purchases 500; Cr Lee 500',
          'Commission|Sale £300 to A Khan debited to R Khan|Dr A Khan 300; Cr R Khan 300',
          'Principle|Motor repairs £350 debited to Motor vehicles|Dr Motor expenses 350; Cr Motor vehicles 350',
          'Original entry|Sales invoice £960 entered in day book as £690|Dr Customer 270; Cr Sales 270',
          'Complete reversal|Cash sale £200: Dr Sales, Cr Cash|Dr Cash 400; Cr Sales 400',
          'Compensating|Wages overcast £100 and Sales overcast £100|Dr Sales 100; Cr Wages 100') +
        `<p>A <b>transposition</b> error swaps two digits (960 written as 690). The difference is always divisible by 9, which helps to find it. A reversal is corrected with <b>double</b> the amount: half cancels the wrong entry and half makes the right one.</p>` +
        ex(`<p>Rent received of £600 was credited to the Commission received account. Name the error and give the journal entry.</p><p>The amount is on the correct side (credit) and in the correct class of account (income), but in the wrong account. This is an error of <b>commission</b>. Correction: Dr Commission received £600; Cr Rent received £600. Profit is unchanged, because total income was correct.</p>`) +
        tip(`<p>Memory aid for the six types: <b>CROPOC</b> — Commission, Reversal, Omission, Principle, Original entry, Compensating.</p>`) +
        trap(`<p>An error of commission does not change profit when both accounts are of the same class. An error of principle usually does change profit. Check before you answer "effect on profit".</p>`) },
      { t: '6.2 The suspense account', b: K(
        `If the trial balance totals differ, the difference is placed in a <b>suspense account</b> on the smaller side.`,
        `Errors that affect the trial balance: single-sided entries, different amounts on each side, two entries on the same side, casting (addition) errors, balance left out of the trial balance.`,
        `These are corrected with one entry in the affected account and the opposite entry in <b>Suspense</b>.`,
        `When all errors are corrected, the suspense account balance is <b>nil</b>.`,
        `A suspense balance still left at the year end is shown in the statement of financial position: debit as an asset, credit as a liability.`) +
        `<h4>Method for each error</h4><ol><li>What was done?</li><li>What should have been done?</li><li>What entry puts it right? If that entry has only one side, the other side is Suspense.</li></ol>` +
        fig(400, 130, bx(10, 20, 150, 34, 'Dr total 148,300', 'd') + bx(10, 70, 150, 34, 'Cr total 147,640', 'd') + A(160, 37, 225, 55, 'g') + A(160, 87, 225, 69, 'g') + bx(225, 42, 165, 40, 'Suspense: Cr 660', 'g fill') + T(307, 100, 'difference goes on the', 'middle', 'sm') + T(307, 114, 'smaller (credit) side', 'middle', 'sm'), 'Opening a suspense account. The credit side is £660 short, so the suspense account starts with a credit balance.') +
        ex(`<p>A trial balance shows debits £148,300 and credits £147,640. A suspense account is opened with a credit balance of £660. These errors are found:</p><ol><li>The sales day book was undercast by £900.</li><li>Discount allowed of £120 was posted to the credit side of the Discount allowed account.</li><li>Motor repairs of £350 were debited to Motor vehicles.</li></ol><p>Journal entries:</p>` +
          tb('Details|Debit £|Credit £', '(1) Suspense|900|', '&nbsp;&nbsp;&nbsp;Sales||900', '(2) Discount allowed|240|', '&nbsp;&nbsp;&nbsp;Suspense||240', '(3) Motor expenses|350|', '&nbsp;&nbsp;&nbsp;Motor vehicles||350') +
          `<p>Suspense account:</p>` +
          tb('Details|£|Details|£', 'Sales (1)|900|Difference in trial balance|660', '||Discount allowed (2)|240', '|900||900') +
          `<p>Check: 660 + 240 = 900. The account is closed. Error 3 is an error of principle and does not pass through Suspense.</p>`) +
        `<h4>Reasoning for error 2</h4><p>Discount allowed is an expense and should be debited £120. It was credited £120. The account is £240 too low on the debit side. One debit of £240 corrects it. The customer account and the cash book were correct, so the other side of the correction is Suspense.</p>` +
        tip(`<p>Before starting, decide for every error: "does this error make the trial balance disagree?" Only those errors use the suspense account.</p>`) +
        trap(`<p>When a day book is undercast, the personal accounts are still correct because single invoices were posted properly. Only the total posted to Sales or Purchases is wrong. Do not correct the customer accounts.</p>`) },
      { t: '6.3 Effect of errors on profit and the statement of financial position', b: K(
        `After correcting errors, a <b>statement of corrected profit</b> starts with the draft profit and adds or deducts each correction.`,
        `Income understated or expense overstated: <b>add</b> to profit.`,
        `Income overstated or expense understated: <b>deduct</b> from profit.`,
        `Errors only between statement of financial position accounts have <b>no effect</b> on profit.`,
        `Every change in profit also changes capital in the statement of financial position.`) +
        ex(`<p>Use the three errors in 6.2. Draft profit for the year was £21,400. Calculate the corrected profit.</p>` +
          tb('Statement of corrected profit|£', 'Draft profit for the year|21,400', '(1) Sales undercast|900', '(2) Discount allowed understated|(240)', '(3) Motor expenses understated|(350)', 'Corrected profit for the year|21,710') +
          `<p>Check: 21,400 + 900 = 22,300; 22,300 − 240 = 22,060; 22,060 − 350 = <b>21,710</b>.</p>`) +
        `<h4>Effect on the statement of financial position</h4><p>In the example, motor vehicles fall by £350. The suspense balance of £660 disappears. Capital rises by the increase in profit, 21,710 − 21,400 = £310. Check: on the asset side the change is −350. On the capital and liabilities side, a credit suspense balance of 660 is removed (−660) and profit is added (+310), a net change of −350. Both sides fall by £350, so the statement still balances.</p>` +
        ex(`<p>State the effect on profit of each error: (a) a purchase of office furniture £800 was debited to Purchases; (b) drawings of £500 were debited to Wages; (c) a payment of £700 to a supplier was debited to the wrong supplier.</p><p>(a) Purchases overstated, so cost of sales too high: profit <b>understated by £800</b>. Add £800. (b) Wages overstated: profit <b>understated by £500</b>. Add £500. (c) Both accounts are trade payables: <b>no effect</b> on profit.</p>`) +
        tb('Error|Effect on profit|Effect on statement of financial position',
          'Closing inventory overvalued by £1,000|Overstated £1,000|Current assets and capital overstated £1,000',
          'Accrued expense £300 omitted|Overstated £300|Current liabilities understated, capital overstated',
          'Non-current asset £5,000 treated as expense|Understated £5,000|Non-current assets and capital understated',
          'Cash sale £200 not recorded|Understated £200|Cash and capital understated') +
        tip(`<p>If a question gives depreciation on an asset that was wrongly classified, remember the second step: once the asset is moved to the correct account, depreciation must be charged on it, which reduces profit.</p>`) +
        trap(`<p>Students often get the direction backwards. Say to yourself: "expense too high means profit too low, so I add it back".</p>`) }
    ] }
  ]);
})();
