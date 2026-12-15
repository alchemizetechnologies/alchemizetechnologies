import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const accountingTypes = [
  ["Tax accounting", "Tracks taxes, tax rates, filings, and forms. It helps sales teams account for sales tax and VAT when selling across regions."],
  ["Financial accounting", "Follows generally accepted accounting principles and produces cash flow statements and balance sheets that show real profitability."],
  ["Management accounting", "Presents financial data to leaders and helps evaluate which products, services, prices, and investments make sense."],
  ["Forensic accounting", "Investigates financial information, compliance breaches, unusual transactions, or irregular contract and pricing terms."],
  ["Cost accounting", "Records costs incurred by a business and identifies redundancies or opportunities to reduce expenses and protect margins."],
  ["Auditing", "Reviews financial documents to confirm accuracy and compliance with laws, regulations, and accounting standards."],
  ["International accounting", "Addresses trade laws, foreign currencies, and accounting principles used by businesses operating in multiple countries."],
  ["Bookkeeping", "Records and organizes spending and revenue. A bookkeeper tracks transactions; an accountant advises leaders on the data."]
];

const accountingConcepts = [
  ["Debits and credits", "Debits record money coming into the business and certain expense or asset increases. Credits record money going out."],
  ["Accounts receivable", "Money customers owe for goods or services. Open invoices remain in accounts receivable until customers pay."],
  ["Accounts payable", "Money the business owes to suppliers or vendors. It is listed as a liability until the obligation is paid."],
  ["Accruals", "Revenue or expenses recorded before cash is actually received or paid, providing a more accurate real-time picture."],
  ["Assets", "Everything the business owns, including cash, equipment, software, intellectual property, and valuable resources."],
  ["Liabilities", "What the business owes to others, including unpaid invoices, loans, payroll obligations, taxes, and deferred revenue."],
  ["Equity", "The owner's residual interest in the business after liabilities are subtracted from assets."],
  ["Balance sheet", "Shows assets, liabilities, and equity at a specific point in time."],
  ["Cash flow", "The movement of money into and out of the business over a period of time."],
  ["Profit and loss statement", "Summarizes revenue, expenses, and net income over a period."],
  ["Depreciation", "The gradual reduction in an asset's value as it is used over time."],
  ["Cost of goods sold", "Direct costs associated with producing or delivering the goods or services sold."],
  ["Operating expenses", "Day-to-day costs such as rent, software, utilities, and administrative expenses."],
  ["SG&A", "Selling, general, and administrative expenses outside direct cost of goods sold."],
  ["Gross profit", "Revenue remaining after direct costs of producing or delivering an offer are subtracted."],
  ["Net profit", "Income remaining after operating costs, taxes, interest, and other expenses are subtracted."],
  ["Revenue recognition", "Determines when revenue is recorded, often when a contractual performance obligation is satisfied."],
  ["Working capital", "Current assets minus current liabilities, showing whether the business can meet short-term obligations."],
  ["Fixed costs", "Costs that remain relatively stable regardless of sales volume, such as rent and base salaries."],
  ["Variable costs", "Costs that rise or fall with sales volume or production activity, such as materials, shipping, and transaction fees."],
  ["Break-even point", "The sales level at which total revenue equals total costs and no profit or loss remains."],
  ["Burn rate", "The amount of cash a business spends over time, especially important for growing or venture-backed companies."],
  ["Liquidity", "How quickly and easily the business can convert assets into cash to meet obligations."],
  ["Inventory", "Products or materials held for sale or use in delivery; it is tracked as an asset until sold or consumed."],
  ["Audit trail", "Documented evidence of transactions, approvals, calculations, and changes used to verify financial records."]
];

const documents = [
  ["Profit and loss statement", "Summarizes income and expenses over a monthly, quarterly, or annual period. It helps review client profitability, seasonal trends, and estimated taxes."],
  ["Balance sheet", "A snapshot of assets, liabilities, and equity at a specific point in time, including retained earnings that have been reinvested in the business."],
  ["Cash flow statement", "Analyzes receiving and spending money across operating, financing, and investing activities to identify gaps between revenue and expenses."],
  ["Bank reconciliation", "Compares accounting records with cleared bank transactions to catch errors, missed payments, duplicate charges, or unrecorded activity."],
  ["Accounting journal", "Records individual financial transactions chronologically with their debits, credits, dates, and descriptions."],
  ["General ledger", "Organizes journal entries by account so the business can prepare reports and verify account balances."],
  ["Trial balance", "Lists all ledger account balances to confirm that total debits equal total credits before preparing reports."],
  ["Income statement", "Reports revenue and expenses for a specific period and shows gross and net profitability."],
  ["Accounts receivable aging report", "Shows unpaid customer invoices by age, such as current, 30, 60, or 90 days overdue."],
  ["Sales forecast", "Uses pipeline, historical conversion, revenue, and timing assumptions to estimate future sales performance."]
];

const setupSteps = [
  ["Open a business bank account", "Separate business and personal finances and connect a clean account to payment channels and sales tools."],
  ["Track every selling expense", "Record CRM subscriptions, prospecting tools, travel, proposal software, marketing, and client meal costs."],
  ["Adhere to taxes", "Stay current with income, employment, sales, excise, local, and international tax obligations."],
  ["Set up payroll", "Create a repeatable payroll process for employees, contractors, commissions, deferred payouts, and payroll taxes."],
  ["Choose the right payment gateway", "Select a processor that supports the required payment methods, currencies, fees, integrations, and refund process."],
  ["Understand tax obligations", "Review filing dates, sales tax, VAT, deductions, payment schedules, and tax forms relevant to the business."],
  ["Review financial processes regularly", "Reconcile accounts, update forecasts, review margins, and investigate invoices or expenses that are outside expectations."],
  ["Consider a CPA or professional service", "Use expert help for tax preparation, audits, complex reporting, entity structure, or changing regulations."]
];

const gaapPrinciples = [
  ["Principle of regularity", "Follow established accounting rules and regulations consistently."],
  ["Principle of consistency", "Record and report financial information using the same methods throughout comparable periods."],
  ["Principle of sincerity", "Provide an accurate and complete picture of the company's finances."],
  ["Principle of permanence of methods", "Keep financial reporting methods consistent over time."],
  ["Principle of non-compensation", "Disclose both gains and losses rather than hiding setbacks by offsetting them against wins."],
  ["Principle of prudence", "Present facts rather than speculation and do not count a deal before it is closed and collected as defined."],
  ["Principle of continuity", "Assume the business will continue operating and make decisions with long-term sustainability in mind."],
  ["Principle of periodicity", "Report entries in the time period in which they occur, such as monthly, quarterly, or annually."],
  ["Principle of materiality", "Provide meaningful detail while avoiding insignificant transactions that add no decision-making value."],
  ["Principle of utmost good faith", "All parties in a financial agreement should act honestly and disclose relevant information."]
];

const salesAccountingSkills = [
  ["Listening", "Understand how the business operates, where costs come from, what revenue goals apply, and what the financial data is saying."],
  ["Time management", "Complete monthly reviews, reconciliations, forecasts, tax estimates, invoice follow-up, and reporting on schedule."],
  ["Organization", "Keep receipts, commission records, expense evidence, contracts, payment documents, and tax forms accessible."],
  ["Communication", "Explain financial and operational implications clearly to buyers, finance teams, leadership, and account owners."],
  ["Attention to detail", "Verify invoice amounts, taxes, payment terms, customer details, currencies, due dates, and accounting classifications."],
  ["Financial analysis", "Use margins, cash flow, cost-to-serve, customer profitability, and pipeline data to evaluate decisions."],
  ["Technology skills", "Use accounting software, CRM integrations, expense tools, spreadsheets, forecasting tools, and reporting dashboards."]
];

function InvoicingProcess() {
  return (
    <>
      <main className="invoicing-process-page">
        <header className="dl-article-header">
          <div className="pa-container">
            <p className="pa-eyebrow">BLOG · ACCOUNTING BASICS</p>
            <h1>Accounting basics that will help your business grow better</h1>
            <p className="dl-article-deck">
              Learn how accounting fundamentals, financial documents, and cash
              flow affect pricing, sales decisions, deal profitability, and growth.
            </p>
            <div className="dl-article-meta">
              <span>Written by Kiran Shahid</span>
              <span>Updated September 15, 2026</span>
            </div>
          </div>
        </header>

        <div className="pa-container dl-article-layout invoicing-process-layout">
          <article className="dl-article">
            <p className="dl-article-lead">
              Most sales professionals think their job ends when the deal is
              signed. But without understanding how deals affect the company's
              bottom line, sales decisions can become disconnected from profit,
              cash flow, and long-term growth.
            </p>

            <div className="dl-callout">
              <strong>You do not need a finance degree to sell smarter.</strong>
              <p>
                A grasp of profit margins, cash flow timing, cost structures,
                invoices, and financial reporting helps sales teams understand
                what a closed deal is truly worth.
              </p>
            </div>

            <section id="accounting-fundamentals">
              <p className="pa-eyebrow">ACCOUNTING FUNDAMENTALS</p>
              <h2>What is accounting?</h2>
              <p>
                Accounting is the process of systematically recording,
                organizing, interpreting, and reporting financial information.
                It summarizes spending, identifies where revenue comes from,
                and creates records for operators, leaders, regulators, agencies,
                and tax collectors.
              </p>
              <p>
                Accounting is the backbone of a successful business, especially
                for sales. It shows whether deals are profitable and whether the
                business is collecting payment quickly enough to maintain healthy
                cash flow. Raw financial data becomes actionable insight for
                pricing, commissions, forecasting, and sales strategy.
              </p>
              <h3>What is business accounting?</h3>
              <p>
                Business accounting involves recording transactions and analyzing
                finances to understand cash flow, profitability, and overall
                financial performance. It connects revenue targets with real
                outcomes and shows how payment terms affect reinvestment and growth.
              </p>
            </section>

            <section id="types-of-accounting">
              <p className="pa-eyebrow">THE DIFFERENT TYPES</p>
              <h2>Types of accounting</h2>
              <p>
                Accounting supports different areas of a business. Sales teams
                may use several types of accounting when they price deals,
                offer discounts, or evaluate customers.
              </p>
              <div className="dl-choice-grid">
                {accountingTypes.map(([title, description]) => (
                  <article key={title}><h3>{title}</h3><p>{description}</p></article>
                ))}
              </div>
            </section>

            <section id="setup-accounting-system">
              <p className="pa-eyebrow">HOW TO SET UP YOUR SMALL BUSINESS ACCOUNTING SYSTEM</p>
              <h2>Build a financial foundation for sales-driven growth</h2>
              <p>
                Closing a deal is only part of the equation. What happens after
                the sale, including invoicing, expense tracking, tax planning,
                reconciliation, and cash collections, determines whether revenue
                becomes a sustainable business.
              </p>
              <ol className="dl-steps">
                {setupSteps.map(([title, description], index) => (
                  <li key={title}>
                    <span>{index + 1}</span>
                    <div><h3>{title}</h3><p>{description}</p></div>
                  </li>
                ))}
              </ol>
              <div className="dl-callout">
                <strong>Keep the evidence.</strong>
                <p>
                  Retain receipts, bank and card statements, bills, canceled
                  checks, invoices, proof of payment, financial statements,
                  prior tax returns, and tax forms such as W-2, W-4, W-9, and
                  1099-MISC records.
                </p>
              </div>
            </section>

            <section id="accounting-in-sales">
              <p className="pa-eyebrow">THE IMPORTANCE OF ACCOUNTING IN SALES</p>
              <h2>How accounting shows up in sales</h2>
              <p>
                Sales directly affects margins, cash flow, and long-term
                profitability. Accounting knowledge helps sales teams evaluate
                deals strategically and avoid decisions that look successful on
                paper but weaken the business.
              </p>
              <ol className="dl-steps">
                <li><span>1</span><div><h3>Pricing deals</h3><p>Use unit costs and margins to avoid underpricing and protect profitability.</p></div></li>
                <li><span>2</span><div><h3>Structuring payment terms</h3><p>Net-30, upfront payment, deposits, and installments affect cash flow and working capital.</p></div></li>
                <li><span>3</span><div><h3>Planning commissions</h3><p>Commissions are expenses that must be recorded correctly, especially with tiered or deferred payouts.</p></div></li>
                <li><span>4</span><div><h3>Approving discounts</h3><p>Use accounting data to decide when a discount makes financial sense and when it cuts too deeply into margin.</p></div></li>
                <li><span>5</span><div><h3>Building forecasts</h3><p>Sales forecasts feed revenue projections that inform hiring, marketing, and inventory budgets.</p></div></li>
                <li><span>6</span><div><h3>Evaluating customers</h3><p>Accounts receivable data reveals payment patterns and helps sales prioritize reliable accounts.</p></div></li>
                <li><span>7</span><div><h3>Reviewing deals</h3><p>Finance and accounting teams can review large contract terms against financial goals before signing.</p></div></li>
              </ol>
            </section>

            <section id="essential-concepts">
              <p className="pa-eyebrow">ESSENTIAL ACCOUNTING CONCEPTS</p>
              <h2>Understand the language of business</h2>
              <p>
                Accounting tracks income and expenses, supports compliance with
                regulatory and tax requirements, and helps leaders make informed
                decisions. These concepts provide a foundation for pricing,
                forecasting, and deal evaluation.
              </p>
              <div className="dl-capability-list">
                {accountingConcepts.map(([title, description], index) => (
                  <article key={title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div><h3>{title}</h3><p>{description}</p></div>
                  </article>
                ))}
              </div>
            </section>

            <section id="sales-principles">
              <p className="pa-eyebrow">ACCOUNTING PRINCIPLES FOR SALES SUCCESS</p>
              <h2>Use accounting to make better sales decisions</h2>
              <p>
                The Generally Accepted Accounting Principles, or GAAP, are a
                U.S. reporting framework. Publicly traded companies must comply
                with them. Even when not required, these principles keep sales,
                revenue, and reporting consistent and credible.
              </p>
              <div className="dl-choice-grid">
                {gaapPrinciples.map(([title, description]) => (
                  <article key={title}><h3>{title}</h3><p>{description}</p></article>
                ))}
              </div>
              <p>
                For sales teams, this means using consistent closed-deal,
                commission, expense, and revenue methods; reporting wins and
                setbacks honestly; grounding forecasts in real data; and
                attributing results to the correct reporting period.
              </p>
            </section>

            <section id="financial-documents">
              <p className="pa-eyebrow">ESSENTIAL FINANCIAL DOCUMENTS</p>
              <h2>Documents every sales-led business should understand</h2>
              <p>
                Reading core financial documents helps you understand whether
                sales efforts translate into sustainable profit and enough cash.
                The documents show income and expenses, assets and liabilities,
                payment timing, transactions, and forecast quality.
              </p>
              <div className="dl-choice-grid">
                {documents.map(([title, description]) => (
                  <article key={title}><h3>{title}</h3><p>{description}</p></article>
                ))}
              </div>
              <p>
                Sales teams do not need to create every report themselves, but
                they should know how to read the numbers that explain deal
                profitability, cash position, and forecast quality.
              </p>
            </section>

            <section id="sales-skills">
              <p className="pa-eyebrow">ACCOUNTING SKILLS FOR SALES-LED PROFESSIONALS</p>
              <h2>Build a more strategic sales role</h2>
              <p>
                Strong sales accounting skills help you negotiate with context,
                price projects confidently, explain costs, understand payment
                terms, and calculate the real value of a yes.
              </p>
              <div className="dl-choice-grid">
                {salesAccountingSkills.map(([title, description]) => (
                  <article key={title}><h3>{title}</h3><p>{description}</p></article>
                ))}
              </div>
              <ol className="dl-steps">
                <li><span>1</span><div><h3>Learn your true cost to sell</h3><p>Include delivery time, tools, contractors, commissions, payment fees, discounts, reimbursements, and overhead.</p></div></li>
                <li><span>2</span><div><h3>Understand margin</h3><p>Separate revenue from gross profit and net profit before judging a deal as successful.</p></div></li>
                <li><span>3</span><div><h3>Know collection timing</h3><p>Track invoice age, average payment time, late-paying clients, and the impact of unpaid invoices on cash flow.</p></div></li>
                <li><span>4</span><div><h3>Review performance with finance</h3><p>Use the same numbers for deal reviews, forecast updates, commission changes, taxes, and growth planning.</p></div></li>
              </ol>
            </section>

            <section id="crm-integration">
              <p className="pa-eyebrow">HOW TO INTEGRATE ACCOUNTING WITH CRM</p>
              <h2>Connect sales and financial data</h2>
              <p>
                Connecting accounting and CRM systems bridges the gap between
                front-end sales activity and back-end financial tracking. It
                reduces missed invoices and duplicate entry, and gives sales
                teams real-time visibility into customer status, deal values,
                open invoices, payment activity, contracts, and forecast health.
              </p>
              <ol className="dl-steps">
                <li><span>1</span><div><h3>Choose tools that connect</h3><p>Confirm that the CRM and accounting platform support a native integration or supported third-party connector. Prioritize contact, invoice, deal value, and payment status sync.</p></div></li>
                <li><span>2</span><div><h3>Map workflows before connecting</h3><p>Decide whether closed-won deals create invoices, whether payment status appears in CRM, and whether overdue payments trigger follow-up.</p></div></li>
                <li><span>3</span><div><h3>Configure field mapping</h3><p>Map CRM deal value to invoice amount, contact email to client email, and closed date to invoice issue date. Keep currency and date formats consistent.</p></div></li>
                <li><span>4</span><div><h3>Test one deal or client</h3><p>Verify that closing creates the correct invoice, customer details remain accurate, and payment status appears in CRM before syncing the full database.</p></div></li>
                <li><span>5</span><div><h3>Automate collection follow-up</h3><p>Use payment status and invoice age to prompt reminders, account reviews, and responses when cash is overdue.</p></div></li>
                <li><span>6</span><div><h3>Review and reconcile regularly</h3><p>Compare CRM deal and invoice records with accounting reports. Investigate sync errors, duplicate records, missing payments, and revenue discrepancies.</p></div></li>
              </ol>
              <p>
                When CRM and accounting information agree, sales, finance, and
                leadership can evaluate opportunities using the same reliable data.
              </p>
            </section>

            <section className="dl-article-cta">
              <p className="pa-eyebrow">NEXT STEP</p>
              <h2>Create a clear invoicing process.</h2>
              <p>Turn accounting fundamentals into consistent invoices, payment terms, collection activities, and revenue visibility.</p>
              <Link className="pa-button pa-button-primary" to="/invoices">Explore Revenue Hub invoices</Link>
            </section>
          </article>
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}

export default InvoicingProcess;
