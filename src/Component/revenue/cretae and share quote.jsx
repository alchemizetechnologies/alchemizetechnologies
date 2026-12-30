import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const contents = [
  ["Before you create a quote", "quote-start"],
  ["Create a quote", "quote-create"],
  ["Add products and terms", "quote-line-items"],
  ["Customize and review", "quote-customize"],
  ["Share and accept", "quote-share"],
  ["Approvals and tracking", "quote-approvals-tracking"],
  ["Related content", "quote-related"]
];

const quoteChecklist = [
  ["Customer and deal information", "Confirm the quote is connected to the correct customer and sales opportunity."],
  ["Products and pricing", "Select the appropriate products, quantities, billing terms, discounts, and payment details."],
  ["Buyer-ready content", "Review the cover letter, summary, terms, attachments, and acceptance method."],
  ["Access and approvals", "Check user seats and permissions, and make sure any required approval is complete."]
];

function CreateShareQuotes() {
  return (
    <>
      <main className="setup-invoices-page create-share-quotes-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/revenue">Revenue Hub</Link>
            <span aria-hidden="true">›</span>
            <Link to="/quote-software">Quote Software</Link>
            <span aria-hidden="true">›</span>
            <span>Create and share quotes</span>
          </div>
        </div>

        <header className="dl-article-header">
          <div className="pa-container">
            <p className="pa-eyebrow">KNOWLEDGE BASE · REVENUE · QUOTES</p>
            <h1>Create and share quotes</h1>
            <p className="dl-article-deck">
              Prepare branded quotes from deal and product information, review
              pricing and terms, and send them to buyers for acceptance and
              payment.
            </p>
            <div className="dl-article-meta">
              <span>Revenue Hub</span>
              <span>An assigned seat is required to create and edit quotes</span>
              <span>Some features require specific plans or permissions</span>
            </div>
          </div>
        </header>

        <div className="pa-container dl-article-layout setup-invoices-layout create-share-quotes-layout">
          <article className="dl-article">
            <p className="dl-article-lead">
              Alchemize Technologies quote tools help sales teams assemble products and
              services, create consistent proposals, and manage buyer
              acceptance. Quotes can use information from the deal, associated
              line items, and seller input, connecting quote creation with the
              wider sales and revenue workflow.
            </p>
            <p>
              Before creating quotes, confirm that your team has the required
              Revenue Hub seats and permissions. Some pricing, payment, and
              approval features depend on your subscription and account setup.
            </p>

            <nav aria-label="Quote guide contents">
              <ul className="product-library-jump-links">
                {contents.map(([label, id]) => (
                  <li key={id}><a href={`#${id}`}>{label}</a></li>
                ))}
              </ul>
            </nav>

            <section id="quote-start">
              <p className="pa-eyebrow">BEFORE YOU CREATE A QUOTE</p>
              <h2>Get products, access, and approvals ready.</h2>
              <div className="dl-example-grid">
                {quoteChecklist.map(([title, description]) => (
                  <article key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
              <p>
                The product library stores products and services that sellers
                can add to deals and quotes. Depending on your account, it can
                support flat-rate, stair-step, or tiered pricing and price
                books. Tiered pricing and price books require a Revenue Hub
                subscription, and a Revenue Hub seat is required to add
                tiered-priced products to quotes.
              </p>
            </section>

            <section id="quote-create">
              <p className="pa-eyebrow">QUOTE CREATION</p>
              <h2>Create a quote from the quote editor.</h2>
              <p>
                Start from the relevant sales workflow and use the quote editor
                to prepare a new quote. Associated deal line items can populate
                automatically. Review the customer and deal information, then
                add or edit the quote content and products.
              </p>
              <ol className="dl-steps">
                <li><span>1</span><div><h3>Open the relevant deal</h3><p>Confirm that the deal and associated customer records contain the information needed for the proposal.</p></div></li>
                <li><span>2</span><div><h3>Start a new quote</h3><p>Open the quote creation workflow and select a suitable template or begin with the available default layout.</p></div></li>
                <li><span>3</span><div><h3>Use deal details and AI where available</h3><p>Populate quote modules from deal and line item information, then review and edit AI-generated content before using it.</p></div></li>
                <li><span>4</span><div><h3>Save a draft and review it</h3><p>Check all sections, pricing, required approvals, and buyer-facing details before sharing.</p></div></li>
              </ol>
              <p>
                AI-generated quote content is a draft. Sellers should verify
                product details, pricing, terms, and any personalized content
                before sending it to a buyer.
              </p>
            </section>

            <section id="quote-line-items">
              <p className="pa-eyebrow">PRODUCTS, PRICING, AND TERMS</p>
              <h2>Add line items and configure the quote.</h2>
              <p>
                Use the line item editor to add, edit, or remove products and
                services. Confirm quantities, prices, discounts, billing
                terms, and any applicable pricing model. Line items can also
                be used in reporting and workflows.
              </p>
              <p>
                Add payment terms that match the agreement. Depending on
                availability, buyers may be able to pay online through Alchemize Technologies
                Payments or Stripe. Invoices and subscriptions can support
                ongoing billing workflows.
              </p>
              <div className="dl-callout">
                <strong>Check pricing and terms before sending.</strong>
                <p>
                  Confirm that products, quantities, discounts, billing
                  frequency, and payment terms match the approved commercial
                  offer.
                </p>
              </div>
            </section>

            <section id="quote-customize">
              <p className="pa-eyebrow">BRANDING AND REVIEW</p>
              <h2>Customize and review the buyer-facing quote.</h2>
              <p>
                Quote templates can standardize the layout and prefilled
                modules sellers use, including a cover letter, line items,
                terms, payment options, and acceptance method. Customize fonts,
                colors, layout, and styling to match your brand.
              </p>
              <p>
                The single-page quote editor can include a cover letter,
                executive summary, terms, and other customizable modules.
                Custom-coded modules can provide additional appearance,
                content, and logic options where available.
              </p>
              <p>
                Add relevant attachments to the signing envelope so buyers can
                review supporting documents during the acceptance process.
                Preview the complete quote and verify that it is clear and
                accurate.
              </p>
            </section>

            <section id="quote-share">
              <p className="pa-eyebrow">SEND TO THE BUYER</p>
              <h2>Share the quote and choose an acceptance method.</h2>
              <p>
                Once the quote is ready and any required approvals are
                complete, send it to the buyer using the available sharing
                workflow. Acceptance options can include print and sign,
                electronic signature, or click to accept without a signature.
                Add countersigners from your organization when needed.
              </p>
              <p>
                Buyers can review the quote, its terms, and attached documents.
                A closing agent (beta), when enabled, can answer questions
                based on the quote, attachments, and other documents uploaded
                in settings.
              </p>
            </section>

            <section id="quote-approvals-tracking">
              <p className="pa-eyebrow">APPROVALS AND ENGAGEMENT</p>
              <h2>Track approvals and buyer activity.</h2>
              <p>
                Quote approvals help teams apply consistent pricing and terms.
                Standard approvals can require any selected approver or all
                selected approvers. Advanced approval workflows can use quote
                properties such as discounts, amounts, and term lengths, and
                specify approver order.
              </p>
              <p>
                Super Admin permissions are required to turn on quote
                approvals. Configuring advanced approvals requires a Revenue
                Hub Enterprise subscription. Approvers receive notifications,
                and approval activity appears in the quote activity log.
              </p>
              <p>
                Quote rules can warn users or prevent publishing until
                requirements are met. After a quote is shared, sellers can
                review quote views, downloads, prints, and related activities
                to understand buyer engagement and inform follow-up.
              </p>
            </section>

            <section id="quote-related">
              <p className="pa-eyebrow">RELATED CONTENT</p>
              <h2>Continue with your quote workflow.</h2>
              <div className="dl-example-grid">
                <article>
                  <h3>Understand Alchemize Technologies CPQ</h3>
                  <p>Review product library, quote, and approval capabilities across the CPQ workflow.</p>
                  <Link to="/product-library">Read the CPQ guide →</Link>
                </article>
                <article>
                  <h3>Review and approve quotes</h3>
                  <p>Learn how approval requirements and quote rules can help standardize reviews.</p>
                  <Link to="/cpq-setup-guide">Explore quote approvals →</Link>
                </article>
                <article>
                  <h3>Explore quote software</h3>
                  <p>See how quotes, signatures, payments, and CRM data connect.</p>
                  <Link to="/quote-software">View Quote Software →</Link>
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

export default CreateShareQuotes;