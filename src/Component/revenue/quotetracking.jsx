import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const quoteCapabilities = [
  ["AI-generated quotes", "Generate quotes with Alchemize Technologies AI based on deal and line item information."],
  ["Branding", "Customize fonts, colors, layout, and styling."],
  ["Templates", "Create and edit reusable quote templates with standard cover letters, line items, terms, payment options, and acceptance methods."],
  ["Quote editor", "Update a quote in a single-page editor with cover letters, executive summaries, terms, and customizable modules."],
  ["Line item editor", "Add, edit, or remove products and services. Set discounts and billing terms and use line items in reporting and workflows."],
  ["Attachments", "Add attachments to the signing envelope so buyers can review supporting documents during the acceptance process."],
  ["Closing agent (BETA)", "Let buyers ask the agent questions based on the quote, its attachments, and documents uploaded to settings."],
  ["Acceptance", "Choose print and sign, e-sign, or click to accept. Add organization countersigners when required."],
  ["Billing and payments", "Adjust payment terms, manage invoices and subscriptions, and accept online payments through Alchemize Technologies Payments or Stripe."],
  ["Engagement tracking", "Track quote views, downloads, prints, and related activity in the quote activity log."]
];

const painPoints = [
  ["Time-consuming quote creation", "Sales representatives spend time manually configuring quotes, especially when products and tiered pricing are varied, often leading to errors."],
  ["Bottlenecks in approvals", "Obtaining approvals for discounts or specific terms involves multiple manual steps and can delay deals."],
  ["Fragmented systems", "Disconnected quoting, CRM, and billing tools can create data silos, inconsistent reporting, and additional training work."],
  ["Limited visibility", "Managers can lack real-time insight into quote status, buyer engagement, and deal progress."]
];

const cpqBenefits = [
  ["AI quote creation", "Generate a draft quote using deal information and automatically populate line items and personalized content such as cover letters and executive summaries."],
  ["Approval workflows", "Use standard or advanced approvals and logic-based rules for discounts or terms. Sales teams can see what triggers an approval and receive notifications."],
  ["Buyer experience", "Buyers can digitally sign quotes and choose billing and payment methods directly in the quote interface."],
  ["Tracking and reporting", "Track buyer engagement, including views, downloads, and prints, and receive notifications about activity. Managers can monitor performance and forecast revenue."]
];

function QuoteTracking() {
  return (
    <>
      <main className="quote-tracking-page">
        <header className="dl-article-header">
          <div className="pa-container">
            <p className="pa-eyebrow">KNOWLEDGE BASE · REVENUE · CPQ</p>
            <h1>Understand Alchemize Technologies CPQ</h1>
            <p className="dl-article-deck">
              Configure products and services and create, manage, track, and
              approve quotes throughout the sales process.
            </p>
            <div className="dl-article-meta">
              <span>Last updated: October 12, 2026</span>
              <span>Revenue Hub Professional or Enterprise</span>
              <span>Seats required for certain features</span>
            </div>
          </div>
        </header>

        <div className="pa-container dl-article-layout pricing-product-layout">
          <article className="dl-article">
            <p className="dl-article-lead">
              Alchemize Technologies CPQ, or Configure, Price, Quote, is a set of tools for
              configuring products and services and creating, managing, and
              approving quotes. Your sales team can build standardized quotes
              and send them to buyers for review, acceptance, and payment within
              Alchemize Technologies.
            </p>

            <div className="dl-callout">
              <strong>Manage the full revenue journey.</strong>
              <p>
                Use CPQ with deal management, billing, approvals, engagement
                tracking, and reporting to connect quoting with the rest of the
                revenue process.
              </p>
            </div>

            <section id="before-you-get-started">
              <p className="pa-eyebrow">GET STARTED</p>
              <h2>Before you get started</h2>
              <p>
                Confirm the Revenue Hub subscription and assigned seats available
                in your account. Some product library and quote features require
                Revenue Hub Professional or Enterprise, and certain tools require
                an assigned Revenue Hub seat.
              </p>
              <p>
                Developer resources are available for teams that need custom
                solutions using the Quotes API.
              </p>
            </section>

            <section id="cpq-tools">
              <p className="pa-eyebrow">Alchemize Technologies CPQ TOOLS</p>
              <h2>Product library</h2>
              <div className="dl-callout">
                <strong>Subscription required</strong>
                <p>
                  A Revenue Hub subscription is required to use tiered pricing
                  and price books. A Revenue Hub seat is required to add
                  tiered-priced products to quotes.
                </p>
              </div>
              <p>
                The product library stores the products and services your
                business sells. Sellers add library items as deal and quote line
                items so buyers understand what they are purchasing.
              </p>
              <p>
                Products can use flat-rate, stair-step, tiered pricing, and
                regional or customer-specific price books. This helps sales teams
                apply consistent products and prices during the sales process.
              </p>
              <div className="dl-example-grid">
                <article>
                  <h3>Tiered subscriptions</h3>
                  <p>Apply tiered pricing and regional price books for regional sales teams.</p>
                </article>
                <article>
                  <h3>Implementation services</h3>
                  <p>Configure services at a flat rate alongside recurring usage-based packages.</p>
                </article>
              </div>
            </section>

            <section id="quotes">
              <p className="pa-eyebrow">QUOTE CREATION</p>
              <h2>Quotes</h2>
              <p>
                An assigned Revenue Hub seat is required to create and edit
                quotes. Create branded quotes in the quote editor, add your
                own information, or use AI to populate modules based on deal,
                line item, and custom input.
              </p>
              <div className="dl-capability-list">
                {quoteCapabilities.map(([title, description], index) => (
                  <article key={title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="quote-approvals">
              <p className="pa-eyebrow">CONTROL AND APPROVALS</p>
              <h2>Quote approvals</h2>
              <p>
                Super Admin permissions are required to turn on quote approvals.
                A Revenue Hub Enterprise subscription is required to configure
                advanced approvals.
              </p>
              <p>
                Use quote approvals and rules to standardize pricing and terms.
                Approval workflows can be triggered by Alchemize Technologies users:
              </p>
              <div className="dl-choice-grid">
                <article>
                  <span>STANDARD APPROVALS</span>
                  <h3>Flexible approvers</h3>
                  <p>Allow quotes to be approved by any approver or by all selected approvers.</p>
                </article>
                <article>
                  <span>ADVANCED APPROVALS</span>
                  <h3>Rule-based workflows</h3>
                  <p>Set rules based on discounts, amounts, term lengths, quote properties, and approver order.</p>
                </article>
              </div>
              <p>
                Approvers receive notifications and approval activity is recorded
                in the quote activity log. Quote rules can display warnings,
                require changes, or prevent publishing until requirements are met.
              </p>
            </section>

            <section id="cpq-use-case">
              <p className="pa-eyebrow">Alchemize Technologies CPQ USE CASE</p>
              <h2>Deal and quote management for sales teams</h2>
              <p>
                Growing sales organizations can experience friction from manual
                quoting and complex approval processes. This can delay deals,
                create inconsistent pricing, and reduce visibility into sales
                performance.
              </p>

              <h3>Pain points</h3>
              <div className="dl-example-grid">
                {painPoints.map(([title, description]) => (
                  <article key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>

              <h3>How Alchemize Technologies CPQ can help</h3>
              <div className="dl-capability-list">
                {cpqBenefits.map(([title, description], index) => (
                  <article key={title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="dl-article-cta">
              <p className="pa-eyebrow">NEXT STEP</p>
              <h2>Bring quoting and revenue work into one workflow.</h2>
              <p>
                Configure products, apply approval rules, and track buyer
                engagement from the sales workspace.
              </p>
              <Link className="pa-button pa-button-primary" to="/cpq-revenue-hub">
                Explore Revenue Hub CPQ
              </Link>
            </section>
          </article>
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}

export default QuoteTracking;