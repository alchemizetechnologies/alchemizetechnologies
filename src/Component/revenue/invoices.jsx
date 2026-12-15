import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const invoiceFaq = [
  ["What is invoice software?", "Invoice software helps businesses create, send, track, and manage professional invoices, payment status, and billing records."],
  ["How do I get access to invoices?", "Invoice availability may depend on your Revenue Hub subscription and account settings."],
  ["What makes Alchemize Technologies invoices different from basic invoicing tools?", "Invoices can stay connected to CRM customer data, deals, quotes, contracts, payments, and revenue reporting."],
  ["Does Alchemize Technologies invoicing work with QuickBooks and my accounting team?", "Supported accounting integrations can help accounting teams sync invoice and payment information with Alchemize Technologies."],
  ["What makes invoices in Alchemize Technologies popular?", "Teams can create branded invoices, collect embedded payments, and keep invoice activity visible alongside customer records."],
  ["How much do invoices in Alchemize Technologies cost?", "Pricing depends on your selected Revenue Hub subscription and available product features."],
  ["Can I edit an invoice after it's been paid?", "Use the account's invoice controls and accounting workflows to manage paid invoice corrections or follow-up adjustments."],
  ["What reporting is available for my invoices?", "Invoice data can be combined with deals, contracts, payments, and revenue activity for a more complete reporting view."]
];

const relatedResources = [
  ["REVENUE AGENT", "Collect the Revenue", "Use Revenue Agent to monitor open invoices, send personalized reminders, and follow up with customers.", "/revenue"],
  ["INVOICING GUIDE", "Create an Invoicing Process", "Learn the fundamentals of invoicing terms, invoice creation, and invoice quality checks.", "/invoicing-process"],
  ["SETUP TUTORIAL", "Learn How to Set Up Invoices", "Send invoices and quickly set up your team's built-in invoice workflow.", "/setup-invoices"]
];

function Invoices() {
  return (
    <>
      <main className="invoices-page">
        <section className="invoices-hero">
          <div className="pa-container invoices-hero-layout">
            <div className="invoices-hero-copy">
              <p className="pa-eyebrow">FREE INVOICES</p>
              <h1>Free invoices with Alchemize Technologies' customer platform</h1>
              <p>Create, send, and track professional invoices while keeping customer, deal, payment, and revenue information in one place.</p>
              <div className="pa-actions">
                <Link className="pa-button pa-button-primary" to="/revenue">Get started free</Link>
                <Link className="pa-button pa-button-secondary" to="/sales">Get a demo</Link>
              </div>
            </div>
            <div className="invoices-hero-visual" aria-label="Invoice preview">
              <div className="invoice-window">
                <div className="invoice-window-bar"><b>INVOICE</b><span>Open</span></div>
                <div className="invoice-parties">
                  <div><small>FROM</small><strong>Your company</strong></div>
                  <div><small>BILL TO</small><strong>Northstar Analytics</strong></div>
                </div>
                <div className="invoice-lines">
                  <div><b>Platform subscription</b><span>1</span><strong>$4,800</strong></div>
                  <div><b>Implementation services</b><span>1</span><strong>$1,200</strong></div>
                </div>
                <div className="invoice-total"><span>Total due</span><strong>$6,000</strong></div>
                <div className="invoice-payment"><span>Secure payment link</span><b>Pay invoice</b></div>
              </div>
            </div>
          </div>
        </section>

        <section className="invoices-intro">
          <div className="pa-container invoices-intro-grid">
            <div><p className="pa-eyebrow">INVOICING MADE EASY</p><h2>Tired of all the steps between "deal closed" and "paid"?</h2></div>
            <div>
              <p>Send an invoice and reduce the time it takes to request payment from buyers. Create digital invoices directly from quotes and deals, and remove excess tools and tabs from the billing process.</p>
              <p>Revenue Hub invoices help you build a billing process that works for your team and your customers.</p>
            </div>
          </div>
        </section>

        <section className="invoices-automate">
          <div className="pa-container invoices-feature-layout">
            <div className="invoices-feature-copy">
              <p className="pa-eyebrow">AUTOMATE THE MANUAL WORK</p>
              <h2>Focus collections work on the right accounts.</h2>
              <p>Breeze Assistant can help surface invoices to prioritize, while Revenue Agent can track open invoices, develop personalized collection plans, and follow up with customers.</p>
            </div>
            <div className="invoices-agent-visual">
              <div className="invoices-agent-header"><b>Collections workspace</b><span>Today</span></div>
              <div className="invoices-account"><div><span>NA</span><strong>Northstar Analytics</strong></div><b>$6,000 due</b></div>
              <div className="invoices-agent-task"><span>Recommended next step</span><strong>Send a personalized payment reminder</strong></div>
              <button type="button">Create follow-up</button>
            </div>
          </div>
        </section>

        <section className="invoices-platform">
          <div className="pa-container">
            <div className="invoices-section-heading"><p className="pa-eyebrow">ONE CONNECTED PLATFORM</p><h2>Combine your revenue tools in one customer platform.</h2></div>
            <div className="invoices-feature-grid">
              <article>
                <div className="invoices-feature-visual"><div className="invoice-mini"><b>Accepted quote</b><span>Quote creates contract</span><strong>Invoice ready →</strong></div></div>
                <h3>Send branded invoices and collect payment</h3>
                <p>Send professional invoices and collect payment directly through a supported payment processing option.</p>
              </article>
              <article>
                <div className="invoices-feature-visual"><div className="invoice-mini"><b>Contract record</b><span>Invoice linked to customer</span><strong>Payment status synced</strong></div></div>
                <h3>Start billing without a manual handoff</h3>
                <p>When a quote is accepted, invoices can be created automatically and connected to a central contract record.</p>
              </article>
              <article>
                <div className="invoices-feature-visual"><div className="invoice-mini"><b>Revenue view</b><span>Quotes · Contracts · Invoices</span><strong>Payments at a glance</strong></div></div>
                <h3>Put revenue reporting on autopilot</h3>
                <p>Bring quoting, contracts, invoices, and payments together for a complete view of revenue data.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="invoices-testimonial">
          <div className="pa-container">
            <div className="invoices-testimonial-card">
              <p>"Having invoices in the CRM has helped us to easily identify when invoices are paid and communicate more efficiently with clients. It saves our staff time and keeps information readily accessible."</p>
              <div><strong>Amber Sabir</strong><span>Accounting Administrator · Bay Valley Roofing</span></div>
            </div>
          </div>
        </section>

        <section className="invoices-resources">
          <div className="pa-container">
            <div className="invoices-section-heading"><p className="pa-eyebrow">RELATED RESOURCES</p><h2>Learn more about invoices and collections.</h2></div>
            <div className="invoices-resource-grid">
              {relatedResources.map(([eyebrow, title, description, link]) => (
                <Link to={link} key={title}><span>{eyebrow}</span><h3>{title}</h3><p>{description}</p><b>Learn more →</b></Link>
              ))}
            </div>
          </div>
        </section>

        <section className="invoices-faq">
          <div className="pa-container invoices-faq-layout">
            <div><p className="pa-eyebrow">FAQ</p><h2>Frequently asked questions</h2><p>Get quick answers to common questions about invoice software.</p></div>
            <div className="invoices-faq-list">
              {invoiceFaq.map(([question, answer]) => (
                <details key={question}><summary>{question}</summary><p>{answer}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="invoices-popular">
          <div className="pa-container">
            <div className="invoices-section-heading"><p className="pa-eyebrow">POPULAR FEATURES IN REVENUE HUB</p><h2>Build a complete, connected revenue process.</h2></div>
            <div className="invoices-popular-grid">
              <Link to="/invoices"><span>01</span><h3>Invoices</h3><p>Create professional invoices with embedded payment links.</p><b>Explore invoices →</b></Link>
              <Link to="/revenue"><span>02</span><h3>Payment links</h3><p>Transform your buying experience with CRM-powered payments.</p><b>Explore payments →</b></Link>
              <Link to="/cpq-revenue-hub"><span>03</span><h3>Quote software</h3><p>Create and send quotes and collect signatures and payments.</p><b>Explore quote software →</b></Link>
            </div>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default Invoices;
