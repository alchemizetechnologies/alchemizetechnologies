import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const benefits = [
  {
    title: "Configure products with confidence",
    description:
      "Keep products and pricing options organized so reps can prepare accurate quotes without relying on scattered spreadsheets."
  },
  {
    title: "Apply pricing rules and approvals",
    description:
      "Support flat or tiered pricing, discounts, and taxes while routing exceptions through the right approval process."
  },
  {
    title: "Create polished quotes quickly",
    description:
      "Bring customer details, configured products, and dynamic pricing together in reusable quote templates."
  },
  {
    title: "Connect signed quotes to revenue work",
    description:
      "Carry accepted quotes into contract records and keep amendments and renewals visible after the deal closes."
  }
];

const resources = [
  {
    icon: "Q",
    eyebrow: "CPQ SETUP GUIDE",
    title: "Set Up and Use Alchemize Technologies CPQ",
    description:
      "Follow a practical walkthrough for configuring CPQ, preparing quotes, and tracking them through your sales process.",
    href: "/cpq-setup-guide",
    action: "Read the setup guide"
  },
  {
    icon: "$",
    eyebrow: "PRODUCT PRICING",
    title: "How to Price a Product That Your Sales Team Can Sell",
    description:
      "Explore ways to shape product pricing that support your sales team's targets and keep opportunities moving.",
    href: "/pricing-product",
    action: "See pricing tips"
  },
  {
    icon: "↗",
    eyebrow: "QUOTE TRACKING",
    title: "How to Track Quotes and Close Deals Faster",
    description:
      "Learn how buyer engagement with quotes can inform timely follow-up and help sellers understand what to do next.",
    href: "/quote-tracking",
    action: "Read the article"
  }
];

const questions = [
  [
    "What does CPQ mean?",
    "CPQ stands for configure, price, and quote. CPQ software helps teams select products, apply pricing rules, and prepare customer-ready quotes."
  ],
  [
    "How does CPQ help sales teams?",
    "A connected CPQ workflow can reduce repetitive quote work, support consistent pricing, and make it easier to follow the approval process."
  ],
  [
    "Can CPQ support different pricing models?",
    "Pricing capabilities depend on the product and account setup. Common workflows include flat or tiered pricing, discounts, and taxes."
  ],
  [
    "How do quotes connect to contracts?",
    "When the customer accepts a quote, connected revenue workflows can carry key details into contract records and support later changes or renewals."
  ],
  [
    "How does CPQ work with Sales Hub?",
    "CPQ can use deal and customer context from sales workflows, helping reps prepare quotes without losing sight of the opportunity."
  ]
];

function CpqRevenueHub() {
  return (
    <>
      <main className="cpq-revenue-page">
        <div className="cpq-announcement">
          <div className="pa-container">
            <strong>Revenue Hub insight</strong>
            <span>See how modern CPQ connects product configuration, pricing, and quoting.</span>
          </div>
        </div>

        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/revenue">Revenue Hub</Link>
            <span aria-hidden="true">›</span>
            <span>Configure, Price, and Quote</span>
          </div>
        </div>

        <section className="cpq-hero">
          <div className="pa-container cpq-hero-layout">
            <div className="cpq-hero-copy">
              <p className="pa-eyebrow">REVENUE HUB · CPQ SOFTWARE</p>
              <h1>Close deals faster with connected CPQ.</h1>
              <p>
                Bring product configuration, pricing approvals, and quote
                creation together so your team can move from buyer interest
                to a clear proposal with less friction.
              </p>
              <div className="pa-actions">
                <Link className="pa-button pa-button-primary" to="/demo">Get a demo</Link>
                <Link className="pa-button pa-button-secondary" to="/revenue">Start a 14-day free trial</Link>
              </div>
            </div>
            <div className="cpq-hero-visual" aria-label="Example sales quote preview">
              <div className="cpq-quote-window">
                <div className="cpq-window-bar"><span /><span /><span /><b>Quote preview</b></div>
                <div className="cpq-quote-heading">
                  <div><small>PROPOSAL FOR</small><strong>Northstar Analytics</strong></div>
                  <span>Draft</span>
                </div>
                <div className="cpq-quote-line cpq-quote-line-head"><span>PRODUCT</span><span>QTY</span><span>PRICE</span></div>
                <div className="cpq-quote-line"><span>Business platform</span><span>1</span><b>$4,800</b></div>
                <div className="cpq-quote-line"><span>Implementation package</span><span>1</span><b>$1,200</b></div>
                <div className="cpq-quote-total"><span>Estimated total</span><strong>$6,000</strong></div>
                <div className="cpq-quote-status"><span>✓</span> Pricing rules checked <b>Ready for review</b></div>
              </div>
              <div className="cpq-hero-chip">Products · Pricing · Approvals · Quotes</div>
            </div>
          </div>
        </section>

        <section className="cpq-benefit-band" aria-label="CPQ benefits">
          <div className="pa-container cpq-benefit-grid">
            <div><strong>One connected workflow</strong><span>Move from deal context to a customer-ready quote.</span></div>
            <div><strong>Guided pricing</strong><span>Apply pricing rules and review exceptions in context.</span></div>
            <div><strong>Clear next steps</strong><span>Keep quote activity connected to the buyer relationship.</span></div>
          </div>
        </section>

        <section className="cpq-intro">
          <div className="pa-container cpq-intro-layout">
            <p className="pa-eyebrow">QUOTE WITH LESS FRICTION</p>
            <div>
              <h2>Turn quoting from a bottleneck into a connected sales step.</h2>
              <p>
                Manual data entry and disconnected pricing tools can slow down
                a promising opportunity. CPQ helps bring products, deal details,
                and quote preparation into a more consistent process.
              </p>
              <p>
                Reps can focus on the customer conversation while teams gain
                better control over pricing decisions and the handoff after a
                quote is accepted.
              </p>
            </div>
          </div>
        </section>

        <section className="cpq-features">
          <div className="pa-container">
            <div className="cpq-section-heading">
              <p className="pa-eyebrow">A MORE CONNECTED QUOTE PROCESS</p>
              <h2>From product selection to accepted quote.</h2>
            </div>

            <article className="cpq-feature" id="cpq-product-configuration">
              <div className="cpq-feature-visual">
                <div className="cpq-product-panel">
                  <div className="cpq-panel-heading"><span>PRODUCT CATALOG</span><b>+ Add product</b></div>
                  <div className="cpq-product-row"><span className="cpq-product-icon">P</span><div><strong>Business platform</strong><small>Annual subscription · Active</small></div><b>$4,800</b></div>
                  <div className="cpq-product-row"><span className="cpq-product-icon cpq-product-icon-alt">S</span><div><strong>Implementation package</strong><small>One-time service · Available</small></div><b>$1,200</b></div>
                  <div className="cpq-panel-total"><span>2 items selected</span><strong>Review configuration →</strong></div>
                </div>
              </div>
              <div className="cpq-feature-copy">
                <p className="pa-eyebrow">PRODUCT CONFIGURATION</p>
                <h2>Build accurate quotes from organized product data.</h2>
                <p>{benefits[0].description}</p>
                <ul>
                  <li>Keep products and pricing options together.</li>
                  <li>Prepare customer-ready quotes from a consistent catalog.</li>
                  <li>Reduce manual copying between sales tools and spreadsheets.</li>
                </ul>
              </div>
            </article>

            <article className="cpq-feature cpq-feature-reverse" id="cpq-pricing">
              <div className="cpq-feature-visual">
                <div className="cpq-approval-panel">
                  <div className="cpq-panel-heading"><span>PRICING REVIEW</span><span className="cpq-approved">IN POLICY</span></div>
                  <div className="cpq-pricing-line"><span>Subscription</span><strong>$4,800 / year</strong></div>
                  <div className="cpq-pricing-line"><span>Discount</span><strong>10%</strong></div>
                  <div className="cpq-pricing-rule"><span>✓</span><div><strong>Approval rules checked</strong><small>Pricing is within the configured range.</small></div></div>
                  <div className="cpq-review-button">Submit for review</div>
                </div>
              </div>
              <div className="cpq-feature-copy">
                <p className="pa-eyebrow">SMART PRICING MANAGEMENT</p>
                <h2>Give reps flexibility with clear approval guardrails.</h2>
                <p>{benefits[1].description}</p>
                <ul>
                  <li>Support common pricing structures and quote adjustments.</li>
                  <li>Trigger approvals when configured conditions are met.</li>
                  <li>Show reps when a quote needs attention before it is sent.</li>
                </ul>
              </div>
            </article>

            <article className="cpq-feature" id="cpq-quote-editor">
              <div className="cpq-feature-visual">
                <div className="cpq-editor-panel">
                  <div className="cpq-panel-heading"><span>QUOTE EDITOR</span><span>Saved just now</span></div>
                  <div className="cpq-editor-title"><small>QUOTE TEMPLATE</small><strong>Northstar proposal</strong></div>
                  <div className="cpq-editor-block"><span>Customer details</span><i>Deal and contact information</i><b>Connected</b></div>
                  <div className="cpq-editor-block"><span>Products and pricing</span><i>2 configured items</i><b>Added</b></div>
                  <div className="cpq-editor-actions"><span>Preview quote</span><strong>Send for review →</strong></div>
                </div>
              </div>
              <div className="cpq-feature-copy">
                <p className="pa-eyebrow">QUOTE TEMPLATE EDITOR</p>
                <h2>Create polished proposals without rebuilding every quote.</h2>
                <p>{benefits[2].description}</p>
                <ul>
                  <li>Reuse templates that match your team's quoting process.</li>
                  <li>Bring CRM details and configured items into the proposal.</li>
                  <li>Keep the quote ready for buyer review and approval.</li>
                </ul>
              </div>
            </article>

            <article className="cpq-feature cpq-feature-reverse" id="cpq-contracts">
              <div className="cpq-feature-visual">
                <div className="cpq-contract-panel">
                  <div className="cpq-contract-icon">✓</div>
                  <small>QUOTE ACCEPTED</small>
                  <strong>Contract record created</strong>
                  <span>Quote details connected to the customer record.</span>
                  <div><b>Contract history</b><i>Amendments and renewals in view</i></div>
                </div>
              </div>
              <div className="cpq-feature-copy">
                <p className="pa-eyebrow">AFTER THE QUOTE IS SIGNED</p>
                <h2>Keep revenue work moving after buyer acceptance.</h2>
                <p>{benefits[3].description}</p>
                <ul>
                  <li>Reduce manual handoffs when quotes are accepted.</li>
                  <li>Keep contract changes and renewals easier to follow.</li>
                  <li>Connect quote details with downstream revenue work.</li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        <section className="cpq-resources">
          <div className="pa-container">
            <div className="cpq-section-heading">
              <p className="pa-eyebrow">RELATED RESOURCES</p>
              <h2>Learn more about CPQ and quote management.</h2>
            </div>
            <div className="cpq-resource-grid">
              {resources.map((resource) => {
                const cardContent = (
                  <>
                    <div className="cpq-resource-icon" aria-hidden="true">{resource.icon}</div>
                    <span>{resource.eyebrow}</span>
                    <h3>{resource.title}</h3>
                    <p>{resource.description}</p>
                    <b>{resource.action} <span aria-hidden="true">→</span></b>
                  </>
                );

                if (resource.href.startsWith("/")) {
                  return (
                    <Link className="cpq-resource-card" to={resource.href} key={resource.eyebrow}>
                      {cardContent}
                    </Link>
                  );
                }

                return (
                  <a
                    className="cpq-resource-card"
                    href={resource.href}
                    key={resource.eyebrow}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {cardContent}
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="cpq-faq">
          <div className="pa-container cpq-faq-layout">
            <div>
              <p className="pa-eyebrow">FAQ</p>
              <h2>Questions about CPQ software?</h2>
              <p>Learn how configure, price, and quote workflows fit into your revenue process.</p>
            </div>
            <div className="cpq-faq-list">
              {questions.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="cpq-popular">
          <div className="pa-container">
            <div className="cpq-section-heading">
              <p className="pa-eyebrow">POPULAR REVENUE FEATURES</p>
              <h2>Build on a connected revenue platform.</h2>
            </div>
            <div className="cpq-popular-grid">
              <Link to="/invoices"><span>01</span><h3>Invoices</h3><p>Create customer invoices connected to your revenue workflow.</p><b>Explore invoices →</b></Link>
              <Link to="/payment-links"><span>02</span><h3>Payment links</h3><p>Give buyers a convenient way to complete payments.</p><b>Explore payment links →</b></Link>
              <Link to="/deal-plans"><span>03</span><h3>Deal Plans</h3><p>Give each opportunity a shared path with milestones and owners.</p><b>Explore Deal Plans →</b></Link>
            </div>
          </div>
        </section>

        <section className="cpq-contact">
          <div className="pa-container">
            <h2>Have questions? Let’s talk about your quote process.</h2>
            <p>Connect your quoting workflow with the way your team manages deals and revenue.</p>
            <Link className="pa-button pa-button-primary" to="/demo">Get a demo</Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default CpqRevenueHub;