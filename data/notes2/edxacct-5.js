/* EduVerse — Edexcel IAL Accounting (YAC11) detailed notes, part 5. Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var tb = function () { var a = arguments, h = '<table>', i, cell = function (i) { return function (c) { return (i ? '<td>' : '<th>') + c + (i ? '</td>' : '</th>'); }; }; for (i = 0; i < a.length; i++) { h += '<tr>' + a[i].split('|').map(cell(i)).join('') + '</tr>'; } return h + '</table>'; };
  var K = function () { return '<ul>' + [].map.call(arguments, function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; };
  var bx = function (x, y, w, h, s, c, tc) { return R(x, y, w, h, c) + T(x + w / 2, y + h / 2 + 4, s, 'middle', tc); };
  var U2 = 'Unit 2 · WAC12';
  N.part('alevel_edx/edx_acct_yac11', 5, [
    { g: U2, n: 'Limited company accounts and published statements', s: [
      { t: '20.1 Issuing shares: at a premium, rights issues and bonus issues', b: K(
        `Shares issued above nominal value: the excess is credited to <b>share premium</b>.`,
        `A <b>rights issue</b> offers existing shareholders new shares for cash, in proportion to their holdings, usually below market price.`,
        `A <b>bonus (scrip) issue</b> gives existing shareholders free shares by converting reserves into share capital. <b>No cash</b> is received.`,
        `Bonus issues normally use capital reserves first (share premium, revaluation reserve) to keep retained earnings available for dividends.`,
        `Both keep each shareholder's percentage holding the same, if rights are taken up.`,
        `Total equity rises with a rights issue; it is <b>unchanged</b> by a bonus issue.`) +
        ex(`<p>Mopane plc has 400,000 ordinary shares of £1, share premium £60,000 and retained earnings £190,000. It makes a rights issue of 1 new share for every 4 held at £1.60, fully taken up. It then makes a bonus issue of 1 for 5, using share premium.</p><p>Rights issue: 400,000 ÷ 4 = 100,000 shares. Cash = 100,000 × 1.60 = £160,000. Share capital +£100,000; share premium +£60,000.</p><p>Bonus issue: 500,000 ÷ 5 = 100,000 shares of £1 = £100,000 moved from share premium to share capital.</p>` +
          tb('|Before £|After rights £|After bonus £', 'Ordinary shares of £1|400,000|500,000|600,000', 'Share premium|60,000|120,000|20,000', 'Retained earnings|190,000|190,000|190,000', 'Total equity|650,000|810,000|810,000') +
          `<p>Journal for the rights issue: Dr Bank 160,000; Cr Ordinary share capital 100,000; Cr Share premium 60,000. Journal for the bonus issue: Dr Share premium 100,000; Cr Ordinary share capital 100,000.</p>`) +
        fig(400, 170, R(40, 70, 60, 80, 'b') + R(40, 40, 60, 30, 'g fill') + T(70, 165, 'before', 'middle', 'sm') + R(170, 50, 60, 100, 'b') + R(170, 14, 60, 36, 'g fill') + T(200, 165, 'after rights', 'middle', 'sm') + R(300, 30, 60, 120, 'b') + R(300, 14, 60, 16, 'g fill') + T(330, 165, 'after bonus', 'middle', 'sm') + L(20, 150, 380, 150, 'd') + T(108, 115, 'shares', 'start', 'b') + T(108, 58, 'reserves', 'start', 'g') + A(110, 30, 165, 20, 'd') + T(134, 12, '+ cash', 'middle', 'sm') + A(238, 14, 295, 14, 'd') + T(266, 30, 'no cash', 'middle', 'sm'), 'A rights issue adds to total equity. A bonus issue only moves reserves into share capital.') +
        tb('|Rights issue|Bonus issue',
          'Cash raised|Yes|No',
          'Purpose|Finance expansion or repay debt|Bring share capital into line with assets; reduce a high share price; reward shareholders without using cash',
          'Effect on reserves|Share premium rises if issued above nominal value|Reserves fall',
          'Market price per share|Falls a little (new shares are discounted)|Falls in proportion (same value over more shares)',
          'Cost|Cheaper than a public issue; no new shareholders needed|Administrative cost only') +
        `<h4>Why a rights issue rather than a public issue?</h4><p>It is cheaper (no prospectus to the general public, lower fees), it is usually successful because the price is attractive, and control is not diluted if shareholders take up their rights. A shareholder who does not want the shares can sell the rights.</p>` +
        tip(`<p>For "1 for 4", divide the existing number of shares by 4. Work in <b>number of shares</b> first, then convert to pounds using the nominal value.</p>`) +
        trap(`<p>A bonus issue does not make shareholders richer and does not bring in cash. Never debit Bank for a bonus issue.</p>`) },
      { t: '20.2 Reserves, dividends and loan capital', b: K(
        `<b>Capital reserves</b>: share premium, revaluation reserve. Not available for cash dividends.`,
        `<b>Revenue reserves</b>: retained earnings, general reserve. Available for dividends.`,
        `A <b>revaluation reserve</b> arises when a non-current asset is revalued upward: an unrealised gain.`,
        `<b>Interim dividend</b>: paid during the year. <b>Final dividend</b>: proposed by directors and approved by shareholders after the year end.`,
        `Only dividends <b>paid</b> in the year (or declared before the year end) are recognised. A dividend proposed after the year end is disclosed in a note.`,
        `<b>Debentures</b> are non-current liabilities; the interest is a finance cost.`) +
        `<h4>Revaluation</h4><p>Land and buildings often rise in value. A company may show them at fair value so that the statement of financial position is more realistic. The gain is not realised (the asset has not been sold), so it cannot go through the income statement to retained earnings. It is credited to a revaluation reserve.</p>` +
        ex(`<p>Land held at cost £200,000 is revalued to £260,000. Show the entry.</p><p>Dr Land £60,000; Cr Revaluation reserve £60,000. Total assets and total equity both rise by £60,000. Profit for the year is unchanged.</p>`) +
        `<h4>Transfers to general reserve</h4><p>Directors may move part of retained earnings to a general reserve to signal that those profits are being kept for the long term. The entry is Dr Retained earnings, Cr General reserve. Total equity does not change. The transfer appears in the statement of changes in equity.</p>` +
        ex(`<p>A company has 600,000 ordinary shares of 50p and £100,000 of 6% preference shares. It paid an interim ordinary dividend of 2p per share and the full preference dividend. After the year end the directors propose a final ordinary dividend of 3p per share. What is recognised this year?</p><p>Interim: 600,000 × £0.02 = £12,000. Preference: 6% × 100,000 = £6,000. Recognised = <b>£18,000</b>. The proposed final dividend of 600,000 × £0.03 = £18,000 is only a <b>note</b>, because at the year end there was no obligation to pay it (IAS 10).</p>`) +
        tb('|Ordinary shares|Preference shares|Debentures',
          'Status of holder|Owner|Owner (limited rights)|Lender',
          'Return|Variable dividend|Fixed dividend|Fixed interest',
          'Must the company pay?|No|Only if profits allow|Yes, always',
          'Votes|Yes|Usually no|No',
          'Treatment of return|Deducted from retained earnings|Deducted from retained earnings|Finance cost in the income statement',
          'On winding up|Paid last|Paid before ordinary shares|Paid before all shareholders; often secured on assets',
          'Tax effect|None|None|Interest reduces taxable profit') +
        `<h4>Reserves are not cash</h4><p>A company can have large retained earnings and an overdraft. Reserves show where the finance <b>came from</b>. The assets side shows what it was <b>spent on</b>. To pay a dividend a company needs both distributable reserves and cash.</p>` +
        tip(`<p>When debenture interest is paid half-yearly and only one payment is in the trial balance, accrue the other half as a current liability.</p>`) +
        trap(`<p>A revaluation gain is not profit for the year. Do not add it to the income statement profit.</p>`) },
      { t: '20.3 The income statement in IAS 1 format', b: K(
        `Published format: revenue, cost of sales, <b>gross profit</b>, distribution costs, administrative expenses, <b>profit from operations</b>, finance costs, <b>profit before tax</b>, tax, <b>profit for the year</b>.`,
        `Expenses are analysed by <b>function</b>, so each cost must be allocated to cost of sales, distribution or administration.`,
        `<b>Distribution costs</b>: selling and delivery (sales staff pay, advertising, vehicle costs, warehouse costs).`,
        `<b>Administrative expenses</b>: running the organisation (office salaries, directors' pay, audit fee, office depreciation, irrecoverable debts).`,
        `<b>Finance costs</b>: interest on debentures, loans and overdrafts.`,
        `Dividends do not appear in the income statement.`) +
        fig(400, 190, bx(120, 5, 160, 22, 'Revenue', 'g') + bx(120, 33, 160, 22, '− Cost of sales', 'd') + bx(120, 61, 160, 22, '= Gross profit', 'g fill') + bx(120, 89, 160, 22, '− Distribution, admin', 'd') + bx(120, 117, 160, 22, '= Profit from operations', 'g fill') + bx(120, 145, 160, 22, '− Finance costs, tax', 'd') + T(200, 184, '= Profit for the year', 'middle', 'g') + A(200, 27, 200, 33, 'd') + A(200, 55, 200, 61, 'd') + A(200, 83, 200, 89, 'd') + A(200, 111, 200, 117, 'd') + A(200, 139, 200, 145, 'd') + A(200, 167, 200, 174, 'd'), 'The steps of a published income statement.') +
        ex(`<p>Baobab plc: revenue £900,000; opening inventory £60,000; purchases £520,000; closing inventory £70,000; wages and salaries £150,000 (40% distribution, 60% administration); depreciation of buildings £8,000 (administration) and of vehicles £25,000 (distribution); other distribution costs £30,000; other administrative expenses £45,000; £100,000 of 6% debentures; tax for the year £21,000.</p>` +
          tb('Income statement for the year|£', 'Revenue|900,000', 'Cost of sales (60,000 + 520,000 − 70,000)|(510,000)', 'Gross profit|390,000', 'Distribution costs (60,000 + 25,000 + 30,000)|(115,000)', 'Administrative expenses (90,000 + 8,000 + 45,000)|(143,000)', 'Profit from operations|132,000', 'Finance costs (6% × 100,000)|(6,000)', 'Profit before tax|126,000', 'Tax|(21,000)', 'Profit for the year|105,000') +
          `<p>Checks: 390,000 − 115,000 − 143,000 = 132,000; 132,000 − 6,000 = 126,000; 126,000 − 21,000 = <b>105,000</b>.</p>`) +
        `<h4>Why this format?</h4><p>All companies using international standards present the same headings, so users can compare one company with another. Detail such as individual expense accounts is confidential and useful to competitors, so it is kept for internal accounts. The published statement gives enough to judge performance without revealing everything.</p>` +
        `<h4>Tax</h4><p>The tax charge is an estimate of corporation tax on the year's profit. It is debited in the income statement and shown as a current liability until paid, usually in the following year.</p>` +
        tip(`<p>Make a three-column working (cost of sales, distribution, administration) and enter every expense in it as you read the question. Then transfer the three totals.</p>`) +
        trap(`<p>"Profit from operations" is before interest and tax. Do not deduct debenture interest among administrative expenses.</p>`) },
      { t: '20.4 The statement of changes in equity', b: K(
        `The <b>statement of changes in equity</b> (SOCE) reconciles each part of equity from the start to the end of the year.`,
        `Columns: share capital, share premium, revaluation reserve, general reserve, retained earnings, total.`,
        `Rows: opening balance, share issues, revaluation, profit for the year, dividends paid, transfers, closing balance.`,
        `Profit for the year comes from the income statement and is added to <b>retained earnings</b>.`,
        `Dividends <b>paid</b> are deducted from retained earnings.`) +
        ex(`<p>Baobab plc had at the start of the year: 500,000 ordinary shares of £1; share premium £50,000; retained earnings £140,000. During the year it issued 100,000 shares at £1.40, revalued land upward by £80,000, made the profit of £105,000 calculated in 20.3 and paid dividends of £45,000.</p>` +
          tb('|Share capital £|Share premium £|Revaluation reserve £|Retained earnings £|Total £', 'Balance at start|500,000|50,000|–|140,000|690,000', 'Issue of shares|100,000|40,000|||140,000', 'Revaluation of land|||80,000||80,000', 'Profit for the year||||105,000|105,000', 'Dividends paid||||(45,000)|(45,000)', 'Balance at end|600,000|90,000|80,000|200,000|970,000') +
          `<p>Checks: retained earnings 140,000 + 105,000 − 45,000 = 200,000. Total 690,000 + 140,000 + 80,000 + 105,000 − 45,000 = <b>970,000</b> = 600,000 + 90,000 + 80,000 + 200,000.</p>`) +
        `<h4>Why the statement is useful</h4><p>The income statement shows only realised profit. Equity can also change because of share issues, revaluations and dividends. The SOCE gathers all of these in one place so that shareholders can see exactly why their total stake in the company has changed.</p>` +
        ex(`<p>A bonus issue of 1 for 6 is then made from share premium. Show the extra row.</p><p>600,000 ÷ 6 = 100,000 shares of £1. Row: share capital +100,000; share premium (100,000). Share premium would become 90,000 − 100,000, which is negative. This is not allowed, so the question would require the balance to come from another reserve: for example £90,000 from share premium and £10,000 from the revaluation reserve or retained earnings. Always check that a reserve is large enough.</p>`) +
        `<h4>Total comprehensive income</h4><p>IAS 1 uses the phrase "total comprehensive income" for profit for the year plus other gains taken straight to equity, such as revaluation surpluses. For Baobab this is 105,000 + 80,000 = £185,000. In most questions you only need to place the revaluation in its own column as shown.</p>` +
        tip(`<p>Add each row across and each column down. The bottom right figure is checked twice and must equal total equity in the statement of financial position.</p>`) +
        trap(`<p>Do not put a proposed final dividend into the SOCE unless it was declared before the year end.</p>`) },
      { t: '20.5 The statement of financial position in IAS 1 format', b: K(
        `Order: non-current assets, current assets, <b>total assets</b>; then equity, non-current liabilities, current liabilities, <b>total equity and liabilities</b>.`,
        `Non-current assets: <b>intangible</b> (goodwill, development costs) and <b>tangible</b> (property, plant and equipment).`,
        `Current assets: inventories, trade and other receivables, cash and cash equivalents.`,
        `Equity: share capital, share premium, other reserves, retained earnings.`,
        `Current liabilities: trade and other payables, tax payable, bank overdraft, short-term loans.`) +
        ex(`<p>Baobab plc at the year end: property, plant and equipment carrying amount £950,000; goodwill £30,000; inventories £70,000; trade receivables £84,000; cash £26,000; trade payables £62,000; other payables £7,000; tax payable £21,000; 6% debentures £100,000. Equity is as in 20.4.</p>` +
          tb('Statement of financial position|£|£', 'Non-current assets||', 'Intangible: goodwill|30,000|', 'Property, plant and equipment|950,000|', '||980,000', 'Current assets||', 'Inventories|70,000|', 'Trade receivables|84,000|', 'Cash and cash equivalents|26,000|', '||180,000', 'Total assets||1,160,000', 'Equity||', 'Ordinary shares of £1|600,000|', 'Share premium|90,000|', 'Revaluation reserve|80,000|', 'Retained earnings|200,000|', '||970,000', 'Non-current liabilities||', '6% debentures||100,000', 'Current liabilities||', 'Trade and other payables (62,000 + 7,000)|69,000|', 'Tax payable|21,000|', '||90,000', 'Total equity and liabilities||1,160,000') +
          `<p>Checks: 980,000 + 180,000 = 1,160,000. 970,000 + 100,000 + 90,000 = <b>1,160,000</b>.</p>`) +
        `<h4>The property, plant and equipment note</h4><p>The face of the statement shows one figure. A note gives the movement during the year for each class of asset:</p>` +
        tb('|Land and buildings £|Vehicles £|Total £', 'Cost or valuation at start|520,000|400,000|920,000', 'Additions|–|150,000|150,000', 'Revaluation|80,000|–|80,000', 'Disposals|–|(40,000)|(40,000)', 'Cost or valuation at end|600,000|510,000|1,110,000', 'Depreciation at start|40,000|117,000|157,000', 'Charge for the year|8,000|25,000|33,000', 'Disposals|–|(30,000)|(30,000)', 'Depreciation at end|48,000|112,000|160,000', 'Carrying amount at end|552,000|398,000|950,000') +
        `<p>Checks: cost 920,000 + 150,000 + 80,000 − 40,000 = 1,110,000. Depreciation 157,000 + 33,000 − 30,000 = 160,000. 1,110,000 − 160,000 = <b>950,000</b>.</p>` +
        tip(`<p>Learn the headings in order. In the exam, write all the headings first with spaces, then fill in the figures as you calculate them.</p>`) +
        trap(`<p>Debentures repayable within twelve months of the year end move to <b>current</b> liabilities. Check the redemption date.</p>`) },
      { t: '20.6 The annual report, directors and auditors', b: K(
        `A company's <b>annual report</b> contains the financial statements, notes, directors' report and auditors' report.`,
        `IAS 1 financial statements: statement of financial position, income statement (statement of profit or loss and other comprehensive income), statement of changes in equity, statement of cash flows, notes including accounting policies.`,
        `<b>Directors</b> are responsible for preparing accounts that give a true and fair view. This duty is called <b>stewardship</b>.`,
        `The <b>directors' report</b> reviews the year, names the directors, states proposed dividends and comments on future developments.`,
        `<b>Auditors</b> are independent accountants appointed by the shareholders. They report whether the accounts give a <b>true and fair view</b> and comply with the law.`,
        `Published accounts follow <b>company law</b> and <b>International Accounting Standards</b>.`) +
        `<h4>Why regulation is needed</h4><p>In a public company the owners (shareholders) do not run the business. The directors control the records and might be tempted to show results in the best light, since their pay and jobs depend on them. This separation of ownership and control creates a need for rules (standards), for disclosure, and for an independent check (audit).</p>` +
        tb('Document|Prepared by|Purpose',
          'Financial statements and notes|Directors|Show performance, position and cash flows',
          'Directors\' report|Directors|Explain the business review, dividends, future plans, key risks',
          'Auditors\' report|External auditors|Give an independent opinion on the financial statements',
          'Statement of accounting policies|Directors|Explain the methods used, for example depreciation and inventory valuation') +
        `<h4>The auditors' report</h4><p>An <b>unqualified</b> (unmodified) opinion says the statements give a true and fair view. A <b>qualified</b> opinion warns of a specific problem, such as disagreement with an accounting treatment or lack of evidence. Auditors do not prepare the accounts, do not check every transaction, and do not guarantee that there is no fraud. They give reasonable assurance, based on tests.</p>` +
        ex(`<p>Explain two reasons why shareholders benefit from an audit.</p><p>(1) <b>Credibility</b>: an independent expert has examined the accounts, so shareholders, lenders and potential investors can rely on them when making decisions. (2) <b>Deterrence and control</b>: staff and directors know their work will be checked, which discourages error and fraud, and the auditors often recommend improvements to internal controls.</p>`) +
        `<h4>Limitations of published accounts for users</h4><ul><li>They are historical and published months after the year end.</li><li>They are summarised; much detail is not disclosed.</li><li>Some assets are at historical cost, others at valuation.</li><li>They contain estimates (depreciation, provisions).</li><li>They do not show non-financial strengths such as brand loyalty or staff skill, unless purchased.</li></ul>` +
        ex(`<p>State who appoints the auditors and to whom they report, and why this matters.</p><p>The <b>shareholders</b> appoint them (at the annual general meeting) and the report is addressed to the shareholders. This matters because the auditors must be independent of the directors whose work they are checking.</p>`) +
        tip(`<p>"True and fair" is the key phrase for audit questions. "True" means in line with the facts; "fair" means free from bias and following the standards.</p>`) +
        trap(`<p>Do not write that auditors "prepare" or "correct" the accounts, or that they certify them as 100% accurate. They express an opinion.</p>`) }
    ] },
    { g: U2, n: 'International Accounting Standards', s: [
      { t: '21.1 IAS 1 Presentation of financial statements, and why standards exist', b: K(
        `Accounting standards are rules for how items are measured, presented and disclosed.`,
        `Aims: <b>comparability</b>, consistency, reliability, and less scope for manipulation.`,
        `<b>IAS 1</b> sets the components of a full set of financial statements and their minimum content.`,
        `IAS 1 requires: <b>going concern</b>, <b>accruals</b> basis, <b>consistency</b> of presentation, <b>materiality</b> and aggregation, <b>no offsetting</b> of assets and liabilities or income and expenses, and <b>comparative figures</b> for the previous period.`,
        `Statements must be clearly identified (name of company, period covered, currency) and prepared at least <b>annually</b>.`,
        `Qualitative characteristics: relevance and faithful representation; enhanced by comparability, verifiability, timeliness and understandability.`) +
        `<h4>Why have international standards?</h4><p>Investors now buy shares in companies all over the world. If each country used different rules, the same company could report different profits in different places. A single set of standards lets users compare companies across borders, lowers the cost of preparing accounts for multinational groups and raises confidence in financial reporting.</p>` +
        tb('IAS 1 requirement|Meaning|Example',
          'Going concern|Prepare accounts on the basis that the entity will continue, unless management intends to close it or has no real alternative.|If going concern does not apply, assets are valued at sale values and this is disclosed.',
          'Accruals|Recognise items when they occur, not when cash moves.|Accrued expenses and prepayments.',
          'Consistency|Keep the same presentation and classification from year to year.|Do not move an expense from distribution to administration without reason.',
          'Materiality|Present each material class of items separately.|A large one-off loss is shown on its own line.',
          'Offsetting|Do not net off unless a standard permits.|A bank overdraft is not deducted from a positive balance at another bank.',
          'Comparatives|Show last year beside this year.|Two columns in every statement.') +
        ex(`<p>A company has a bank deposit of £80,000 with Bank A and an overdraft of £30,000 with Bank B. A director wants to show "Cash £50,000". Is this acceptable?</p><p>No. IAS 1 does not allow <b>offsetting</b>. Show cash £80,000 under current assets and overdraft £30,000 under current liabilities. Netting would hide the fact that the company has borrowed and would distort the liquidity ratios.</p>`) +
        `<h4>Current and non-current</h4><p>IAS 1 requires assets and liabilities to be split between current and non-current. An asset is current if it is expected to be realised within twelve months or within the normal operating cycle, or is cash. A liability is current if it is due to be settled within twelve months.</p>` +
        ex(`<p>Why does IAS 1 require comparative figures?</p><p>One year's figures alone say little. With the previous year alongside, users can see trends in revenue, profit and financial position and calculate changes in ratios. This supports the characteristic of <b>comparability</b>.</p>`) +
        tip(`<p>For any standard, be ready to give: its number and name, its purpose in one sentence, the main rule, and one application with figures.</p>`) +
        trap(`<p>Standards do not remove all judgement. Estimates of useful life, impairment and provisions still depend on management, so two companies can report different figures for similar events.</p>`) },
      { t: '21.2 IAS 2 Inventories and IAS 8 Accounting policies, estimates and errors', b: K(
        `<b>IAS 2</b>: inventories are measured at the <b>lower of cost and net realisable value</b>, item by item or by groups of similar items.`,
        `Cost = purchase cost + conversion costs (direct labour and production overheads) + costs to bring to present location and condition.`,
        `Permitted cost formulas: <b>FIFO</b> and <b>weighted average (AVCO)</b>. LIFO is not permitted.`,
        `Excluded from cost: abnormal waste, storage of finished goods, selling costs, general administration.`,
        `<b>IAS 8</b>: accounting <b>policies</b> are applied consistently; a change of policy is applied <b>retrospectively</b>; a change in an <b>estimate</b> is applied <b>prospectively</b>; material prior period <b>errors</b> are corrected retrospectively.`) +
        ex(`<p>A manufacturer has 1,000 finished units. Per unit: direct materials £12, direct labour £8, production overheads (based on normal output) £5, selling costs £3, share of head office costs £2. The units can be sold for £30 each. Value the inventory.</p><p>Cost under IAS 2 = 12 + 8 + 5 = £25 per unit. NRV = 30 − 3 = £27. Lower is cost. Inventory = 1,000 × 25 = <b>£25,000</b>. Selling and head office costs are excluded from cost.</p>`) +
        ex(`<p>The selling price of the same goods then falls to £26. What is the value now?</p><p>NRV = 26 − 3 = £23, which is below cost of £25. Inventory = 1,000 × 23 = <b>£23,000</b>. The write-down of £2,000 is an expense of the period.</p>`) +
        `<h4>IAS 8: three ideas kept apart</h4>` +
        tb('Item|Meaning|Example|Treatment',
          'Accounting policy|The principles and methods chosen to prepare the statements|FIFO or AVCO; cost model or revaluation model|Change only if a standard requires it or it gives more relevant and reliable information. Apply retrospectively: restate comparatives.',
          'Accounting estimate|A judgement about an uncertain amount|Useful life of a machine; allowance for doubtful debts|Change when new information arrives. Apply prospectively: this year and future years only.',
          'Prior period error|An omission or misstatement in earlier accounts|Inventory miscounted last year; fraud discovered|If material, correct retrospectively: restate opening balances and comparatives.') +
        ex(`<p>A machine cost £60,000 and was being depreciated over 10 years, straight line, no residual value. After 4 years the remaining life is re-estimated at 3 years. What is the charge from now on?</p><p>Carrying amount = 60,000 − 4 × 6,000 = £36,000. New charge = 36,000 ÷ 3 = <b>£12,000</b> per year. This is a change of <b>estimate</b>: earlier years are not altered.</p>`) +
        ex(`<p>A company changes from AVCO to FIFO. Is this a change of estimate or of policy, and how is it treated?</p><p>It is a change of <b>accounting policy</b>. The comparative figures are restated as if FIFO had always been used, and the reason for and effect of the change are disclosed.</p>`) +
        tip(`<p>A change in <b>depreciation method</b> or useful life is treated as a change of estimate. A change in the <b>measurement basis</b> (for example cost model to revaluation model) is a change of policy.</p>`) +
        trap(`<p>Production overheads are included in inventory cost on the basis of <b>normal</b> output. Overheads of an idle factory cannot be loaded onto the few units made.</p>`) },
      { t: '21.3 IAS 10 Events after the reporting period', b: K(
        `Events after the reporting period happen between the <b>year end</b> and the date the accounts are <b>authorised for issue</b>.`,
        `<b>Adjusting events</b> give evidence of conditions that <b>existed at</b> the year end. The figures in the accounts are changed.`,
        `<b>Non-adjusting events</b> relate to conditions that <b>arose after</b> the year end. The figures are not changed; if material they are disclosed in a note.`,
        `Dividends declared after the year end are <b>not</b> a liability at the year end.`,
        `If an event shows the company is no longer a <b>going concern</b>, the whole basis of the accounts changes.`) +
        fig(400, 140, L(20, 70, 380, 70, 'd') + L(130, 50, 130, 90, 'g') + L(310, 50, 310, 90, 'g') + T(130, 40, 'year end', 'middle', 'g') + T(310, 40, 'accounts authorised', 'middle', 'g') + R(130, 62, 180, 16, 'g fill') + T(220, 108, 'IAS 10 period', 'middle', 'sm') + T(70, 108, 'the year', 'middle', 'sm') + T(220, 126, 'Did the condition exist at the year end?', 'middle', 'b'), 'The period covered by IAS 10 runs from the year end to the date the directors authorise the accounts.') +
        tb('Adjusting events (change the figures)|Non-adjusting events (note only, if material)',
          'A customer who owed money at the year end becomes insolvent.|A fire or flood destroys assets after the year end.',
          'Inventory held at the year end is sold below cost.|A major share issue after the year end.',
          'A court case that existed at the year end is settled.|Purchase or sale of a major business or asset after the year end.',
          'Discovery of fraud or errors showing the accounts were wrong.|A fall in the market value of investments after the year end.',
          'The price of an asset bought before the year end is agreed.|Dividends proposed or declared after the year end.') +
        ex(`<p>A company's year end is 31 December. The accounts are authorised on 15 March. For each event state the treatment: (a) on 20 January a customer owing £18,000 at 31 December is declared bankrupt; (b) on 2 February a warehouse fire destroys inventory costing £90,000; (c) on 10 February inventory included at cost £12,000 is sold for £7,000; (d) on 1 March the directors propose a dividend of £40,000.</p><p>(a) <b>Adjusting</b>: write off £18,000; the debt was already doubtful at the year end. (b) <b>Non-adjusting</b>: the inventory existed and was undamaged at 31 December; disclose in a note if material. (c) <b>Adjusting</b>: evidence that NRV was below cost; reduce inventory by £5,000. (d) <b>Non-adjusting</b>: no obligation existed at the year end; disclose in a note.</p>`) +
        `<h4>The test</h4><p>Ask one question: "Did the condition exist at the reporting date?" The bankrupt customer was already in difficulty; the later event simply confirms it. The fire had not happened. If the answer is yes, adjust. If no, consider a note.</p>` +
        ex(`<p>The fire in (b) was so serious that the company cannot continue trading. What changes?</p><p>The going concern assumption no longer holds. Even though the fire is a non-adjusting event in itself, IAS 10 requires that the accounts are <b>not</b> prepared on a going concern basis. Assets would be restated at the amounts expected on sale.</p>`) +
        tip(`<p>Give the classification, the reason (existed or did not exist at the year end) and the accounting effect with the figure. All three are needed for full marks.</p>`) +
        trap(`<p>An event after the date the accounts are authorised for issue is outside IAS 10 and belongs to the next year's accounts.</p>`) },
      { t: '21.4 IAS 16 Property, plant and equipment', b: K(
        `<b>Property, plant and equipment</b> (PPE): tangible assets held for use in production, supply or administration and expected to be used for more than one period.`,
        `Recognise when future economic benefits are <b>probable</b> and cost can be <b>measured reliably</b>.`,
        `Initial measurement at <b>cost</b>: purchase price plus costs directly attributable to bringing the asset into working condition.`,
        `After recognition choose the <b>cost model</b> (cost − depreciation − impairment) or the <b>revaluation model</b> (fair value − later depreciation), applied to a whole class of assets.`,
        `<b>Depreciation</b>: the systematic allocation of the depreciable amount over useful life. Land is not depreciated. Review life, residual value and method each year.`,
        `Disclose: measurement bases, depreciation methods and rates, and a reconciliation of opening and closing amounts.`) +
        `<h4>What is included in cost?</h4>` +
        tb('Include|Exclude',
          'Purchase price after trade discount; import duties|General administration costs',
          'Delivery and handling|Staff training',
          'Site preparation, installation and assembly|Costs of opening a new facility or advertising',
          'Testing; professional fees (architect, engineer)|Initial operating losses',
          'Estimated cost of dismantling, if there is an obligation|Repairs and maintenance after the asset is in use') +
        ex(`<p>A company buys a machine: list price £100,000 less 5% trade discount; delivery £2,000; installation £4,000; testing £1,500; training of operators £3,000; one-year maintenance contract £2,500. Find the cost under IAS 16.</p><p>95,000 + 2,000 + 4,000 + 1,500 = <b>£102,500</b>. Training (£3,000) and maintenance (£2,500) are expenses.</p>`) +
        ex(`<p>Revaluation. A building cost £400,000 and has accumulated depreciation of £80,000. It is revalued to £500,000 and now has a remaining life of 40 years. Show the effect.</p><p>Carrying amount = £320,000. Surplus = 500,000 − 320,000 = <b>£180,000</b>, credited to the revaluation reserve. Entries: Dr Building 100,000 (to bring cost to valuation), Dr Accumulated depreciation 80,000 (cleared), Cr Revaluation reserve 180,000. New depreciation = 500,000 ÷ 40 = <b>£12,500</b> per year.</p>`) +
        `<h4>Rules for the revaluation model</h4><ul><li>The whole class must be revalued (all buildings, not only the ones that have gained).</li><li>Valuations must be kept up to date.</li><li>A surplus goes to the revaluation reserve (not profit). A deficit is an expense, unless it reverses an earlier surplus on the same asset.</li><li>Depreciation is then based on the revalued amount, so the annual charge rises.</li></ul>` +
        ex(`<p>Give one advantage and one disadvantage of revaluing property.</p><p>Advantage: the statement of financial position shows a current, more relevant value, which strengthens equity and lowers gearing, making borrowing easier. Disadvantage: valuation fees must be paid regularly, the higher depreciation charge reduces reported profit, and ROCE falls because capital employed is larger.</p>`) +
        tip(`<p>When an asset is revalued, remember three effects: asset to valuation, accumulated depreciation to nil, difference to revaluation reserve.</p>`) +
        trap(`<p>Do not credit a revaluation surplus to the income statement. It is unrealised and goes to the revaluation reserve through the statement of changes in equity.</p>`) },
      { t: '21.5 IAS 36 Impairment of assets and IAS 38 Intangible assets', b: K(
        `<b>Impairment</b>: an asset's carrying amount is greater than its <b>recoverable amount</b>.`,
        `Recoverable amount = the <b>higher</b> of fair value less costs of disposal and <b>value in use</b> (present value of future cash flows from the asset).`,
        `Impairment loss = carrying amount − recoverable amount. It is an expense (or reduces a revaluation reserve for that asset first).`,
        `<b>Intangible asset</b> (IAS 38): an identifiable non-monetary asset without physical substance (patents, licences, software, brands, development costs).`,
        `<b>Research</b> spending is always an expense. <b>Development</b> spending is capitalised only if strict criteria are met.`,
        `<b>Internally generated goodwill and brands are not recognised</b>. Purchased goodwill is recognised and tested for impairment each year, not amortised.`) +
        fig(400, 170, bx(130, 5, 140, 28, 'Carrying amount', 'd') + T(200, 52, 'compare with', 'middle', 'sm') + bx(110, 60, 180, 28, 'Recoverable amount', 'g fill') + T(200, 104, 'the HIGHER of', 'middle', 'g') + bx(20, 118, 170, 34, 'Fair value − costs to sell', 'b') + bx(220, 118, 160, 34, 'Value in use', 'b') + L(200, 88, 200, 94, 'd') + L(105, 118, 180, 108, 'd') + L(300, 118, 222, 108, 'd'), 'The impairment test under IAS 36.') +
        ex(`<p>A machine has a carrying amount of £90,000. It could be sold for £72,000 with selling costs of £2,000. The present value of the cash it will generate if kept is £78,000. Is it impaired?</p><p>Fair value less costs = £70,000. Value in use = £78,000. Recoverable amount = higher = <b>£78,000</b>. Impairment loss = 90,000 − 78,000 = <b>£12,000</b>. Dr Income statement (impairment), Cr Machine (accumulated impairment). The asset is now carried at £78,000 and depreciated from that figure.</p>`) +
        `<h4>Indicators of impairment</h4><p>External: a large fall in market value; adverse changes in technology, markets or laws; a rise in interest rates. Internal: physical damage; obsolescence; the asset is idle or part of an operation to be closed; performance is worse than expected. Most assets are tested only when there is an indicator. Goodwill is tested every year.</p>` +
        `<h4>Development costs</h4><p>Development costs may be capitalised as an intangible asset only when the company can show all of these: the project is technically feasible; it intends to complete and use or sell it; it is able to do so; it will generate probable future economic benefits; it has adequate resources to complete it; and the cost can be measured reliably. Capitalised costs are then <b>amortised</b> over the period of benefit.</p>` +
        ex(`<p>A company spends £200,000 on research into new materials and £350,000 developing a product that meets all the IAS 38 criteria. Sales start next year and are expected to last 5 years. State the treatment.</p><p>Research £200,000: <b>expense</b> this year. Development £350,000: <b>intangible asset</b>. From next year amortise 350,000 ÷ 5 = £70,000 per year.</p>`) +
        ex(`<p>A company's own brand is thought to be worth £2 million. Can it be shown as an asset?</p><p>No. It was generated internally and its cost cannot be measured reliably, so IAS 38 forbids recognition. If the company bought a brand from another business for £2 million, that purchased brand would be recognised at cost.</p>`) +
        tip(`<p>The word to remember for recoverable amount is "<b>higher</b>". A rational owner would choose whichever of selling or keeping gives more.</p>`) +
        trap(`<p>Do not amortise purchased goodwill over a fixed number of years under international standards. It is tested annually for impairment.</p>`) },
      { t: '21.6 IAS 37 Provisions, contingent liabilities and contingent assets; revenue and earnings per share', b: K(
        `A <b>provision</b> is a liability of uncertain timing or amount.`,
        `Recognise a provision when there is a <b>present obligation</b> from a past event, an outflow is <b>probable</b> (more likely than not), and the amount can be <b>estimated reliably</b>.`,
        `A <b>contingent liability</b> is a possible obligation, or one that is not probable or cannot be measured. It is <b>disclosed in a note</b>, not recognised, unless remote.`,
        `A <b>contingent asset</b> is a possible inflow. It is disclosed only if <b>probable</b>, and recognised only when <b>virtually certain</b>.`,
        `<b>Revenue</b> is recognised when goods or services have been transferred to the customer and the amount can be measured reliably.`,
        `<b>Earnings per share</b> (IAS 33) = ` + f('profit for the year − preference dividends', 'number of ordinary shares in issue') + `.`) +
        tb('Likelihood|Outflow (liability)|Inflow (asset)',
          'Virtually certain|Recognise a liability|Recognise an asset',
          'Probable (over 50%)|Recognise a provision|Disclose in a note',
          'Possible|Disclose in a note (contingent liability)|Do nothing',
          'Remote|Do nothing|Do nothing') +
        `<p>The table shows that IAS 37 is deliberately not symmetrical. Liabilities are recognised earlier than assets. This is the prudence idea written into a standard.</p>` +
        ex(`<p>At the year end a company faces three matters. (a) A customer is suing for £60,000 for a faulty product; lawyers say the company will probably lose. (b) An employee claims £25,000 for unfair dismissal; lawyers say there is a 20% chance the company will lose. (c) The company is suing a supplier for £40,000 and will probably win.</p><p>(a) Probable outflow: recognise a <b>provision of £60,000</b> (Dr expense, Cr provision). (b) Possible but not probable: <b>contingent liability</b>, disclosed in a note with its nature and estimated amount. (c) Probable inflow: <b>contingent asset</b>, disclosed in a note, not recognised.</p>`) +
        ex(`<p>A retailer gives a one-year warranty. Past experience shows 3% of items sold are returned for repair at an average cost of £40. It sold 20,000 items this year. What provision is needed?</p><p>Expected repairs = 3% × 20,000 = 600 items × £40 = <b>£24,000</b>. There is a present obligation from past sales, so a provision is recognised.</p>`) +
        `<h4>Why IAS 37 was needed</h4><p>Before the standard, companies could create large "provisions" in good years and release them in bad years to smooth profits. IAS 37 stops this by requiring a real obligation at the year end. A provision cannot be made for future operating losses or simply because management intends to spend money.</p>` +
        `<h4>Revenue recognition</h4><p>Revenue is not recognised when an order is received or when cash is received in advance. It is recognised when the business has done what it promised: goods delivered or services performed. A deposit received before delivery is a liability (deferred income).</p>` +
        ex(`<p>In December a company receives £12,000 for a one-year service contract starting 1 December. Its year ends on 31 December. How much revenue is recognised?</p><p>One month has been performed: 12,000 ÷ 12 = <b>£1,000</b>. The other £11,000 is deferred income, a current liability.</p>`) +
        tip(`<p>For IAS 37 questions use the two words <b>probable</b> and <b>possible</b> precisely. They lead to different treatments.</p>`) +
        trap(`<p>The allowance for doubtful debts and accumulated depreciation are not "provisions" under IAS 37. They are adjustments to the carrying amounts of assets.</p>`) }
    ] },
    { g: U2, n: 'Statement of cash flows (IAS 7)', s: [
      { t: '22.1 Purpose and structure of the statement of cash flows', b: K(
        `<b>IAS 7</b> requires a statement showing the movement in <b>cash and cash equivalents</b> during the year.`,
        `Cash equivalents: short-term, highly liquid investments (normally within three months of maturity); bank overdrafts repayable on demand are deducted.`,
        `Three headings: <b>operating</b>, <b>investing</b> and <b>financing</b> activities.`,
        `<b>Profit is not cash</b>: profit includes non-cash items and ignores capital flows.`,
        `The statement helps users judge liquidity, solvency and the ability to pay dividends and finance investment.`) +
        fig(400, 180, bx(10, 20, 115, 34, 'Operating', 'g fill') + T(67, 70, 'trading; interest;', 'middle', 'sm') + T(67, 84, 'tax paid', 'middle', 'sm') + bx(142, 20, 115, 34, 'Investing', 'b') + T(200, 70, 'buying and selling', 'middle', 'sm') + T(200, 84, 'non-current assets', 'middle', 'sm') + bx(275, 20, 115, 34, 'Financing', 'b') + T(332, 70, 'shares; loans;', 'middle', 'sm') + T(332, 84, 'dividends paid', 'middle', 'sm') + A(67, 92, 170, 125, 'd') + A(200, 92, 200, 125, 'd') + A(332, 92, 230, 125, 'd') + bx(100, 125, 200, 30, 'Net change in cash', 'g') + T(200, 172, 'opening cash + change = closing cash', 'middle', 'sm'), 'The three sections of a statement of cash flows add up to the change in cash for the year.') +
        `<h4>Why profit and cash differ</h4>` +
        tb('Item|Effect on profit|Effect on cash',
          'Depreciation, impairment|Reduces profit|None',
          'Credit sale not yet paid|Increases profit|None yet',
          'Purchase of a non-current asset|Only the depreciation|Full outflow now',
          'Issue of shares or a new loan|None|Inflow',
          'Repayment of a loan|None (only interest)|Outflow',
          'Dividends paid|None (not an expense)|Outflow',
          'Increase in inventory|None until sold|Outflow when paid for') +
        `<p>A company can therefore report a good profit and still run out of cash, for example if it is growing fast, giving long credit and buying new assets. Many failed businesses were profitable on paper. The statement of cash flows shows whether the company is generating cash from its normal trade or surviving on borrowing and asset sales.</p>` +
        `<h4>Where each item goes</h4><ul><li><b>Operating</b>: cash generated from operations, interest paid, tax paid.</li><li><b>Investing</b>: payments to acquire property, plant and equipment and intangibles; proceeds from selling them; purchase and sale of investments; interest and dividends received.</li><li><b>Financing</b>: proceeds of share issues; new loans and debentures; repayment of loans; dividends paid.</li></ul><p>IAS 7 allows some choice for interest and dividends. These notes use the placement normally expected in this specification: interest paid in operating, dividends paid in financing.</p>` +
        ex(`<p>Classify each: (a) purchase of a patent; (b) redemption of debentures; (c) payment of corporation tax; (d) bonus issue of shares; (e) proceeds from selling a vehicle.</p><p>(a) Investing outflow. (b) Financing outflow. (c) Operating outflow. (d) <b>Not shown</b>: no cash moves. (e) Investing inflow.</p>`) +
        tip(`<p>Show outflows in brackets and give each section a subtotal labelled "Net cash from (used in) … activities". The labels and brackets carry marks.</p>`) +
        trap(`<p>Revaluations, bonus issues, depreciation and transfers between reserves involve no cash. None of them appears as a cash flow (depreciation appears only as an adjustment to profit).</p>`) },
      { t: '22.2 Cash flows from operating activities: the indirect method', b: K(
        `Start with <b>profit from operations</b> (profit before interest and tax).`,
        `<b>Add back</b> non-cash expenses: depreciation, amortisation, impairment, loss on disposal.`,
        `<b>Deduct</b> profit on disposal (the proceeds are shown under investing).`,
        `Working capital: increase in inventory or receivables is <b>deducted</b>; increase in payables is <b>added</b> (and the reverse for decreases).`,
        `The result is <b>cash generated from operations</b>. Then deduct <b>interest paid</b> and <b>tax paid</b>.`) +
        `<h4>The logic of each adjustment</h4><p>Depreciation was deducted to reach profit, but no cash left the business, so it is added back. A profit on disposal is in the profit figure, but it is not cash from operations: the full sale proceeds are reported under investing, so the profit is removed to avoid counting it twice. If receivables rose, some of this year's sales have not been collected, so cash received is less than revenue. If payables rose, some purchases have not been paid for, so cash paid is less than the expense.</p>` +
        tb('Change in the year|Adjustment to profit|Reason',
          'Inventory increased|Deduct|Cash spent on goods not yet sold',
          'Inventory decreased|Add|Goods sold from old inventory without new spending',
          'Trade receivables increased|Deduct|Sales not yet collected',
          'Trade receivables decreased|Add|Old debts collected',
          'Trade payables increased|Add|Costs not yet paid',
          'Trade payables decreased|Deduct|Old debts paid off') +
        ex(`<p>A company has profit from operations of £80,000 after charging depreciation of £22,000 and a loss on disposal of £3,000. During the year inventory fell by £4,000, receivables rose by £9,000 and payables fell by £5,000. Calculate cash generated from operations.</p>` +
          tb('|£', 'Profit from operations|80,000', 'Depreciation|22,000', 'Loss on disposal|3,000', 'Decrease in inventory|4,000', 'Increase in trade receivables|(9,000)', 'Decrease in trade payables|(5,000)', 'Cash generated from operations|95,000') +
          `<p>Check: 80,000 + 22,000 + 3,000 + 4,000 − 9,000 − 5,000 = <b>95,000</b>.</p>`) +
        `<h4>Finding tax paid and interest paid</h4><p>The income statement shows the tax <b>charge</b>. The cash paid is found from the liability account: tax paid = opening tax payable + charge for the year − closing tax payable. The same method works for interest when there are accruals.</p>` +
        ex(`<p>Tax payable was £25,000 at the start and £35,000 at the end of the year. The tax charge in the income statement is £36,000. Find tax paid.</p>` +
          tb('Tax payable: details|£|Details|£', 'Bank (tax paid)|26,000|Balance b/d|25,000', 'Balance c/d|35,000|Income statement|36,000', '|61,000||61,000') +
          `<p>Tax paid = 25,000 + 36,000 − 35,000 = <b>£26,000</b>.</p>`) +
        ex(`<p>If only profit for the year (after tax) of £72,000 is given, with tax £36,000 and finance costs £10,000, find profit from operations.</p><p>Work back up the income statement: 72,000 + 36,000 + 10,000 = <b>£118,000</b>.</p>`) +
        tip(`<p>Memory aid for working capital: an increase in an <b>asset</b> uses cash (deduct); an increase in a <b>liability</b> provides cash (add).</p>`) +
        trap(`<p>Use the changes in <b>trade</b> receivables and payables only. Tax payable and accrued interest are dealt with through tax paid and interest paid, not in the working capital adjustments.</p>`) },
      { t: '22.3 Investing and financing activities', b: K(
        `<b>Investing</b>: payments for non-current assets (outflow) and proceeds of disposals (inflow).`,
        `Missing figures are found by rebuilding the non-current asset accounts.`,
        `Carrying amount: opening + additions + revaluation − depreciation − carrying amount of disposals = closing.`,
        `<b>Financing</b>: share issue proceeds = increase in share capital + increase in share premium (excluding bonus issues).`,
        `<b>Dividends paid</b> = opening retained earnings + profit for the year − closing retained earnings (if no other movements).`) +
        ex(`<p>Property, plant and equipment had a carrying amount of £430,000 at the start of the year and £520,000 at the end. Depreciation for the year was £60,000. An asset that cost £50,000 with accumulated depreciation of £30,000 was sold for £26,000. There were no revaluations. Find the additions and the profit on disposal.</p><p>Carrying amount of disposal = 50,000 − 30,000 = £20,000. Profit on disposal = 26,000 − 20,000 = <b>£6,000</b>.</p>` +
          tb('PPE at carrying amount: details|£|Details|£', 'Balance b/d|430,000|Depreciation|60,000', 'Additions (balancing figure)|170,000|Disposal (carrying amount)|20,000', '||Balance c/d|520,000', '|600,000||600,000') +
          `<p>Additions = 520,000 + 60,000 + 20,000 − 430,000 = <b>£170,000</b>.</p>` +
          tb('Cash flows from investing activities|£', 'Purchase of property, plant and equipment|(170,000)', 'Proceeds from sale of property, plant and equipment|26,000', 'Net cash used in investing activities|(144,000)')) +
        ex(`<p>Share capital rose from £250,000 to £300,000 and share premium from £20,000 to £45,000. Debentures fell from £140,000 to £100,000. Retained earnings rose from £135,000 to £175,000 and profit for the year was £72,000. Prepare the financing section.</p><p>Share issue = 50,000 + 25,000 = £75,000. Debentures repaid = £40,000. Dividends paid = 135,000 + 72,000 − 175,000 = £32,000.</p>` +
          tb('Cash flows from financing activities|£', 'Proceeds from issue of shares|75,000', 'Repayment of debentures|(40,000)', 'Dividends paid|(32,000)', 'Net cash from financing activities|3,000')) +
        `<h4>Complications to watch for</h4><ul><li><b>Revaluation</b>: an upward revaluation increases the asset without cash. Add it on the debit side of the asset working, so it is not mistaken for a purchase.</li><li><b>Bonus issue</b>: share capital rises and a reserve falls, with no cash. Exclude it from share issue proceeds.</li><li><b>Cost and depreciation given separately</b>: build two accounts, one for cost and one for accumulated depreciation; the depreciation charge is often the balancing figure of the second.</li></ul>` +
        ex(`<p>Accumulated depreciation was £150,000 at the start and £168,000 at the end. Depreciation on assets sold during the year was £30,000. Find the charge for the year.</p><p>150,000 − 30,000 + charge = 168,000. Charge = <b>£48,000</b>.</p>`) +
        tip(`<p>Set out a T account or a short reconciliation for every missing figure and label it "W1", "W2". Workings earn method marks even when the final statement has an error.</p>`) +
        trap(`<p>The cash flow from a disposal is the <b>proceeds</b>, not the profit and not the carrying amount.</p>`) },
      { t: '22.4 Full worked statement of cash flows', b: K(
        `Step 1: operating activities from profit from operations.`,
        `Step 2: interest paid and tax paid.`,
        `Step 3: investing activities, with asset workings.`,
        `Step 4: financing activities.`,
        `Step 5: net change in cash must equal the change in cash and cash equivalents in the two statements of financial position.`) +
        `<h4>Cedar plc</h4>` +
        tb('Statements of financial position|Year 2 £|Year 1 £', 'Property, plant and equipment|520,000|430,000', 'Inventories|90,000|75,000', 'Trade receivables|110,000|95,000', 'Cash and cash equivalents|15,000|40,000', 'Total assets|735,000|640,000', 'Ordinary shares of £1|300,000|250,000', 'Share premium|45,000|20,000', 'Retained earnings|175,000|135,000', '8% debentures|100,000|140,000', 'Trade payables|80,000|70,000', 'Tax payable|35,000|25,000', 'Total equity and liabilities|735,000|640,000') +
        `<p>Income statement for year 2: profit from operations £118,000; finance costs (all paid) £10,000; profit before tax £108,000; tax £36,000; profit for the year £72,000. Depreciation for the year was £60,000. An asset with a carrying amount of £20,000 was sold for £26,000.</p>` +
        ex(`<p><b>Cedar plc: statement of cash flows for year 2</b></p>` +
          tb('|£|£', 'Cash flows from operating activities||', 'Profit from operations|118,000|', 'Depreciation|60,000|', 'Profit on disposal|(6,000)|', 'Increase in inventories|(15,000)|', 'Increase in trade receivables|(15,000)|', 'Increase in trade payables|10,000|', 'Cash generated from operations|152,000|', 'Interest paid|(10,000)|', 'Tax paid (25,000 + 36,000 − 35,000)|(26,000)|', 'Net cash from operating activities||116,000', 'Cash flows from investing activities||', 'Purchase of property, plant and equipment|(170,000)|', 'Proceeds from sale of property, plant and equipment|26,000|', 'Net cash used in investing activities||(144,000)', 'Cash flows from financing activities||', 'Proceeds from issue of shares|75,000|', 'Repayment of debentures|(40,000)|', 'Dividends paid|(32,000)|', 'Net cash from financing activities||3,000', 'Net decrease in cash and cash equivalents||(25,000)', 'Cash and cash equivalents at start of year||40,000', 'Cash and cash equivalents at end of year||15,000') +
          `<p>Checks: 118,000 + 60,000 − 6,000 − 15,000 − 15,000 + 10,000 = 152,000. 152,000 − 10,000 − 26,000 = 116,000. 116,000 − 144,000 + 3,000 = <b>−25,000</b>. 40,000 − 25,000 = 15,000, which agrees with the statement of financial position.</p>`) +
        `<h4>If there is an overdraft</h4><p>Cash and cash equivalents are net of bank overdrafts. If a company had cash of £8,000 at the start and an overdraft of £12,000 at the end, the net decrease is £20,000, and the closing figure is shown as (12,000).</p>` +
        tip(`<p>If your net change does not agree with the movement in cash, do not spend a long time searching. Check the signs of the working capital changes first: that is where most errors are.</p>`) +
        trap(`<p>The statement starts with profit from <b>operations</b>. Starting with profit for the year without adding back tax and interest is a frequent error.</p>`) },
      { t: '22.5 Interpreting a statement of cash flows', b: K(
        `Healthy sign: <b>positive cash from operations</b>, large enough to cover interest, tax, dividends and part of the investment.`,
        `Investing outflows usually mean <b>growth</b>; inflows may mean the company is selling assets to survive.`,
        `Look at how investment was <b>financed</b>: from operations, shares, loans or by running down cash.`,
        `Compare cash generated from operations with profit from operations: a large gap points to working capital problems.`,
        `One year's statement is limited: compare with earlier years and with plans.`) +
        ex(`<p>Evaluate the cash position of Cedar plc using the statement in 22.4.</p><p><b>Model answer.</b> <i>Strengths:</i> the company generated £152,000 of cash from operations, more than its profit from operations of £118,000, so its profits are backed by cash. This comfortably covered interest and tax (£36,000) and the dividend (£32,000). The company invested £170,000 in new non-current assets, which should raise future capacity and profit. It repaid £40,000 of debentures, which lowers future interest costs and gearing, and shareholders supported a £75,000 share issue. <i>Weaknesses:</i> cash fell by £25,000 to £15,000, a drop of 62.5%. Inventory and receivables each rose by £15,000, tying up £30,000; if this is poor control and not growth, it is a concern. The investment programme was larger than operating cash flow, so the company relied on shareholders and its own cash balance. <i>Judgement:</i> the fall in cash was caused by expansion and debt repayment, not by trading weakness, so the position is acceptable. However, the cash balance is now low compared with current liabilities of £115,000. The company should avoid further large outflows next year, tighten working capital control, or arrange an overdraft facility.</p>`) +
        `<h4>Questions to ask of any statement</h4><ol><li>Is cash from operations positive and growing?</li><li>Are working capital movements reasonable for the change in sales?</li><li>Is the company investing? In what?</li><li>Are dividends covered by operating cash after interest and tax?</li><li>Is borrowing rising or falling? What does that mean for gearing and risk?</li><li>What is the closing cash balance compared with short-term liabilities?</li></ol>` +
        ex(`<p>A company reports profit from operations of £200,000 but cash generated from operations of only £40,000. Suggest reasons.</p><p>Likely causes: a large increase in receivables (sales made on long credit), a large build-up of inventory, or payment of suppliers faster than before. It may be overtrading: growing sales faster than its working capital can support. A large profit on disposal included in operating profit would also reduce the cash figure.</p>`) +
        `<h4>Benefits and limits of the statement</h4>` +
        tb('Benefits|Limits',
          'Cash is a fact; it is hard to manipulate with accounting policies.|It is historical and does not forecast future cash.',
          'Shows liquidity and how activities were financed.|Year-end balances can be managed by delaying payments.',
          'Helps to compare companies with different depreciation policies.|It does not show profitability; a firm can have rising cash and falling profit.',
          'Explains the difference between profit and cash.|Non-cash transactions, such as bonus issues, are not shown.') +
        tip(`<p>Quote figures from the statement and calculate simple comparisons (percent fall in cash, dividends as a share of operating cash). Then judge.</p>`) +
        trap(`<p>A fall in cash is not automatically bad, and a rise is not automatically good. A company can raise its cash by borrowing heavily or selling its factory. Always look at the cause.</p>`) }
    ] }
  ]);
})();
