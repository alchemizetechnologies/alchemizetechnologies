import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const cpqTools = [
  ["AI-generated quotes", "Use Alchemize Technologies AI to draft quote content from deal and line item details."],
  ["Branding and templates", "Customize appearance and standardize layouts, modules, terms, payment options, and acceptance methods."],
  ["Quote and line item editors", "Update quote modules, add or remove products, and configure discounts or billing terms."],
  ["Attachments and buyer acceptance", "Include supporting documents and choose supported acceptance methods such as e-signature or click to accept."],
  ["Billing and payments", "Set payment terms and collect online payments using available Alchemize Technologies Payments or Stripe options."],
  ["Engagement tracking", "Review quote views, downloads, prints, and related activity in the quote activity log."]
];

const painPoints = [
  ["Time-consuming quote creation", "Manually configuring varied products and tiered prices can take time and lead to errors."],
  ["Approval bottlenecks", "Manual review of discounts or special terms can delay a quote from reaching a buyer."],
  ["Fragmented systems", "Separate quoting, CRM, and billing tools can create data silos and inconsistent reporting."],
  ["Limited visibility", "Without current quote and engagement details, managers may have difficulty understanding deal progress."]
];

const workflowImprovements = [
  ["AI quote creation", "Generate a draft using deal context, line items, and seller input, then refine it in the quote editor."],
  ["Approval workflows", "Use standard or advanced approval rules for discounts, terms, amounts, and other quote properties."],
  ["Buyer experience", "Let buyers review and accept quotes and, where available, select billing and payment options."],
  ["Tracking and reporting", "Use buyer activity and quote status to inform follow-up, performance analysis, and forecasts."]
];

function ProductLibrary() {
  return (
    <>
      <main className="setup-invoices-page product-library-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/revenue">Revenue Hub</Link>
            <span aria-hidden="true">›</span>
            <Link to="/quote-software">Quote Software</Link>
            <span aria-hidden="true">›</span>
            <span>Understand Alchemize Technologies CPQ</span>
          </div>
        </div>

        <header className="dl-article-header">
          <div className="pa-container">
            <p className="pa-eyebrow">KNOWLEDGE BASE · REVENUE · CPQ</p>
            <h1>Understand Alchemize Technologies CPQ</h1>
            <p className="dl-article-deck">
              Learn how the product library, quotes, and approvals help teams
              configure products and services and manage quotes through the
              sales process.
            </p>
            <div className="dl-article-meta">
              <span>Last updated: October 12, 2026</span>
              <span>Revenue Hub Professional or Enterprise</span>
              <span>Seats required for certain features</span>
            </div>
          </div>
        </header>

        <div className="pa-container dl-article-layout setup-invoices-layout product-library-layout">
          <article className="dl-article">
            <p className="dl-article-lead">
              Alchemize Technologies CPQ (Configure, Price, Quote) brings together tools for
              configuring products and services and creating, managing, and
              approving quotes. Sales teams can prepare standardized quotes and
              send them to buyers for review, acceptance, and payment within
              Alchemize Technologies.
            </p>
            <p>
              CPQ can connect quoting with deal management, billing, approvals,
              buyer engagement, and reporting across the revenue process.
              Developers can also explore custom solutions using the Quotes API.
            </p>

            <nav aria-label="On this page">
              <ul className="product-library-jump-links">
                <li><a href="#before-you-start">Before you get started</a></li>
                <li><a href="#product-library">Product library</a></li>
                <li><a href="#quotes">Quotes</a></li>
                <li><a href="#quote-approvals">Quote approvals</a></li>
                <li><a href="#sales-workflow">Sales team workflow</a></li>
                <li><a href="#related-content">Related content</a></li>
              </ul>
            </nav>

            <section id="before-you-start">
              <p className="pa-eyebrow">BEFORE YOU GET STARTED</p>
              <h2>Check your subscription, seats, and permissions.</h2>
              <p>
                Some product library and quoting features require Revenue Hub
                Professional or Enterprise. An assigned Revenue Hub seat is
                required for certain tasks, including adding tiered-priced
                products to quotes and creating or editing quotes.
              </p>
              <div className="dl-callout">
                <strong>Access requirements vary by feature.</strong>
                <p>
                  Super Admin permissions are required to turn on quote
                  approvals. Configuring advanced approvals requires a Revenue
                  Hub Enterprise subscription. Check your account and assigned
                  seats before setting up the workflow.
                </p>
              </div>
            </section>

            <section id="product-library">
              <p className="pa-eyebrow">Alchemize Technologies CPQ TOOLS</p>
              <h2>Product library</h2>
              <p>
                The product library stores the products and services your
                business sells. Sellers can add these items as deal and quote
                line items so buyers can see what they are purchasing.
              </p>
              <p>
                Products can use flat-rate, stair-step, and tiered pricing, as
                well as regional or customer-specific price books. The
                available models help sales teams use consistent products and
                pricing throughout the sales process.
              </p>
              <div className="dl-choice-grid">
                <article>
                  <span>SUBSCRIPTIONS</span>
                  <h3>Use tiered pricing</h3>
                  <p>
                    Set subscription tiers and apply different regional price
                    books for sales teams serving different markets.
                  </p>
                </article>
                <article>
                  <span>SERVICES</span>
                  <h3>Combine implementation and recurring support</h3>
                  <p>
                    Configure implementation services at a flat rate alongside
                    usage-based support packages billed on a recurring schedule.
                  </p>
                </article>
              </div>
            </section>

            <section id="quotes">
              <p className="pa-eyebrow">QUOTE CREATION</p>
              <h2>Create branded quotes with the quote editor.</h2>
              <p>
                Add quote information yourself or use AI to populate modules
                from deal details, line items, and seller input. The quote
                editor brings content and line item updates into a single-page
                workflow.
              </p>
              <div className="dl-example-grid">
                {cpqTools.map(([title, description]) => (
                  <article key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
              <h3>Quote templates and customization</h3>
              <p>
                Create and edit reusable templates with a layout, cover letter,
                line items, terms, payment options, and acceptance method.
                Custom-coded modules can extend template appearance, content,
                and logic where available.
              </p>
              <h3>Line items, attachments, and acceptance</h3>
              <p>
                Add, edit, or remove products in a quote. Associated deal line
                items can populate automatically; sellers can adjust discounts
                and billing terms and use line items in reporting and workflows.
                Attachments can be included in the signing envelope for buyers
                to review during acceptance.
              </p>
              <p>
                Choose from supported acceptance methods such as print and sign,
                e-signature, or click to accept. Add organization
                countersigners when needed. A closing agent (beta) can answer
                buyer questions using quote details, attachments, and documents
                uploaded to settings.
              </p>
              <h3>Billing and engagement</h3>
              <p>
                Adjust payment terms and manage invoices or subscriptions for
                ongoing payments. Online payment options can include Alchemize Technologies
                Payments or Stripe. Accounting integrations, such as
                QuickBooks, can sync payment information to Alchemize Technologies. Quote
                activity can include views, downloads, and prints in the
                activity log.
              </p>
            </section>

            <section id="quote-approvals">
              <p className="pa-eyebrow">CONTROL AND APPROVALS</p>
              <h2>Quote approvals</h2>
              <p>
                Use quote approvals and rules to standardize pricing and terms.
                Standard approvals can require approval from any selected
                approver or from all selected approvers.
              </p>
              <p>
                Advanced approvals support workflows based on quote properties,
                such as discounts, amounts, and term lengths. Teams can define
                approver order and configure quote rules to show warnings or
                prevent publishing until requirements are met.
              </p>
              <p>
                Approvers receive notifications, and approval activity is
                recorded in the quote activity log so sellers can follow the
                review process.
              </p>
            </section>

            <section id="sales-workflow">
              <p className="pa-eyebrow">Alchemize Technologies CPQ USE CASE</p>
              <h2>Deal and quote management for sales teams</h2>
              <p>
                Growing sales organizations can experience friction from manual
                quoting and complex approvals. Delays, inconsistent pricing,
                disconnected systems, and limited visibility can make it harder
                to close deals and understand sales performance.
              </p>
              <h3>Common pain points</h3>
              <div className="dl-example-grid">
                {painPoints.map(([title, description]) => (
                  <article key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
              <h3>How CPQ can help</h3>
              <div className="dl-example-grid">
                {workflowImprovements.map(([title, description]) => (
                  <article key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
              <p>
                Centralized templates and pricing rules can also help revenue
                operations maintain consistency, while engagement data gives
                sales managers more context for coaching and forecasting.
              </p>
            </section>

            <section id="related-content">
              <p className="pa-eyebrow">RELATED CONTENT</p>
              <h2>Continue exploring quote workflows.</h2>
              <div className="dl-example-grid">
                <article>
                  <h3>Set up quotes</h3>
                  <p>Prepare products, templates, permissions, and quote workflows for your team.</p>
                  <Link to="/cpq-setup-guide">Read the CPQ setup guide →</Link>
                </article>
                <article>
                  <h3>Create and send quotes</h3>
                  <p>Explore quote creation, line items, buyer acceptance, and payment options.</p>
                  <Link to="/quote-software">Explore Quote Software →</Link>
                </article>
                <article>
                  <h3>Manage quote activity</h3>
                  <p>Learn how buyer engagement and quote status can support timely follow-up.</p>
                  <Link to="/quote-tracking">Explore quote tracking →</Link>
                </article>
              </div>
            </section>
          </article>
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}

export default ProductLibrary;