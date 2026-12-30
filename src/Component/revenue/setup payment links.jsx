import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const contents = [
  ["Before you get started", "payment-setup-start"],
  ["Create payment links", "payment-create"],
  ["Configure payment links", "payment-configure"],
  ["Add line items", "payment-line-items"],
  ["Add taxes, discounts, and fees", "payment-adjustments"],
  ["Share and test payment links", "payment-share"],
  ["Manage payment links", "payment-manage"],
  ["Use payment link data", "payment-data"],
  ["Next steps", "payment-next-steps"]
];

const useCases = [
  ["Professional services", "Collect payment for consultations, training, meetings, and other services."],
  ["Recurring offers", "Bill recurring membership dues, software subscriptions, and retainers."],
  ["Project packages", "Collect payment for one-time or ongoing project work such as construction, website redesigns, or audits."],
  ["Fundraising", "Collect one-time or recurring donations."]
];

function SetupPaymentLinks() {
  return (
    <>
      <main className="setup-invoices-page setup-payment-links-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/revenue">Revenue</Link>
            <span aria-hidden="true">›</span>
            <Link to="/payment-links">Payment Links</Link>
            <span aria-hidden="true">›</span>
            <span>Create and share payment links</span>
          </div>
        </div>

        <header className="dl-article-header">
          <div className="pa-container">
            <p className="pa-eyebrow">KNOWLEDGE BASE · REVENUE · PAYMENT LINKS</p>
            <h1>Create and share payment links</h1>
            <p className="dl-article-deck">
              Set up one-time or recurring payment links, share them with buyers,
              and track payment activity in Alchemize Technologies.
            </p>
            <div className="dl-article-meta">
              <span>Last updated: November 23, 2026</span>
              <span>All products and plans</span>
              <span>Some payment features require specific subscriptions</span>
            </div>
          </div>
        </header>

        <div className="pa-container dl-article-layout setup-invoices-layout">
          <article className="dl-article">
            <div className="setup-invoices-availability">
              <strong>Payment processor setup is required</strong>
              <span>
                Super Admin or Manage payment links permissions are required.
                Alchemize Technologies Payments requires a Starter, Professional, or Enterprise
                subscription; Stripe payment processing is available across plans.
              </span>
            </div>

            <p className="dl-article-lead">
              Create payment links for one-time or recurring payments for
              products and services. Buyers can open the link, review the
              purchase, and complete payment through a checkout page.
            </p>

            <section id="payment-setup-start">
              <p className="pa-eyebrow">BEFORE YOU GET STARTED</p>
              <h2>Choose a payment processor and plan your checkout.</h2>
              <p>
                Connect Alchemize Technologies Payments or Stripe before creating a payment link.
                Alchemize Technologies Payments requires a qualifying subscription, while Stripe
                payment processing is available on all Alchemize Technologies subscriptions.
              </p>
              <p>Payment links can support a range of sales activities:</p>
              <div className="dl-choice-grid">
                {useCases.map(([title, description]) => (
                  <article key={title}><h3>{title}</h3><p>{description}</p></article>
                ))}
              </div>
            </section>

            <section id="payment-create">
              <p className="pa-eyebrow">CREATE PAYMENT LINKS</p>
              <h2>Create from the payment links page, a CRM record, or Breeze Assistant.</h2>
              <h3>From the payment links index</h3>
              <ol className="dl-steps">
                <li><span>1</span><div><h3>Open Payment Links</h3><p>In Alchemize Technologies, go to Revenue and choose Payment Links.</p></div></li>
                <li><span>2</span><div><h3>Start a new link</h3><p>Select Create payment link, then start with a blank link or choose a template.</p></div></li>
                <li><span>3</span><div><h3>Add the initial details</h3><p>If you choose a template, select it, continue, enter the line item information, and save.</p></div></li>
                <li><span>4</span><div><h3>Continue to configure</h3><p>Review the link name, products, prices, and checkout settings before sharing.</p></div></li>
              </ol>
              <h3>From a contact, company, or deal</h3>
              <p>
                Open a CRM record and use its Payment Links card to convert
                associated deal line items into a link, create a new blank link,
                or associate an existing link. Payments and subscriptions are
                associated with the record from which the link was created.
              </p>
              <p>
                Links created from CRM records are one-time use by default so the
                purchase remains associated with the originating record. Turn off
                the One-time use option if the link should remain active after a
                purchase.
              </p>
              <h3>Using Breeze Assistant</h3>
              <p>
                You can ask Breeze Assistant to prepare a payment link. Include
                the products or services, prices, payment frequency, and other
                relevant details in your request, then review the resulting link
                carefully before sharing it.
              </p>
            </section>

            <section id="payment-configure">
              <p className="pa-eyebrow">CONFIGURE THE LINK</p>
              <h2>Set the link details and checkout experience.</h2>
              <p>
                Give the link an internal name so your team can identify it.
                Assign a brand, when available, to apply its logo and colors to
                checkout and related customer communications.
              </p>
              <p>
                Links created from the index usually remain active until turned
                off. Use the one-time-use setting when a link should stop
                accepting payments after its first successful purchase.
              </p>
              <p>
                Review checkout settings and the information requested from
                buyers. Match the configuration to the product, payment schedule,
                and customer experience you intend to provide.
              </p>
            </section>

            <section id="payment-line-items">
              <p className="pa-eyebrow">ADD PRODUCTS AND SERVICES</p>
              <h2>Add line items to the payment link.</h2>
              <p>
                Select a currency, then add a product from the product library or
                create a custom line item for this link. A custom item can include
                its own description, price, billing frequency, and quantity.
              </p>
              <div className="dl-choice-grid">
                <article><span>PRODUCT LIBRARY</span><h3>Use an existing product</h3><p>Search by product name, description, or SKU and add the needed item without changing the product library entry.</p></article>
                <article><span>CUSTOM LINE ITEM</span><h3>Configure a link-specific offer</h3><p>Enter details for an item used only on this payment link, or optionally save it to the product library.</p></article>
              </div>
              <p>
                Choose the pricing model and billing frequency, and set unit
                price and quantity. Where supported, you can allow buyers to
                adjust quantity, set a quantity range, make a line item optional,
                or let customers enter a price. Review each line item before saving.
              </p>
            </section>

            <section id="payment-adjustments">
              <p className="pa-eyebrow">PRICING ADJUSTMENTS</p>
              <h2>Add taxes, discounts, and fees.</h2>
              <p>
                Depending on the link settings and account availability, taxes
                can be calculated automatically at checkout, applied from the
                tax library to individual line items, or added as a one-time
                amount. Automated sales tax may require a qualifying Revenue Hub
                subscription and assigned seat.
              </p>
              <p>
                One-time discounts, fees, and taxes can be added to the subtotal
                when supported. These adjustments are not available alongside
                automated sales tax. Consult your legal and accounting teams for
                advice on tax and fee compliance.
              </p>
              <div className="dl-callout">
                <strong>Review tax settings before publishing.</strong>
                <p>
                  Confirm tax categories, shipping items, currencies, and
                  discounts with your finance team. Incorrect settings can affect
                  customer totals and reporting.
                </p>
              </div>
            </section>

            <section id="payment-share">
              <p className="pa-eyebrow">PREVIEW AND SHARE</p>
              <h2>Test the checkout before sending the link.</h2>
              <p>
                Preview the buyer checkout or perform a test transaction to
                confirm the products, prices, payment methods, and checkout
                details are correct.
              </p>
              <p>
                Copy the payment link URL and share it directly by email, chat,
                or quote. You can also add it to a website, form, call to action,
                or meeting scheduling page, or use a QR code where supported.
              </p>
              <div className="dl-callout">
                <strong>Copy the original payment link, not an active checkout URL.</strong>
                <p>
                  Opening a payment link creates a unique checkout session. Use
                  the link's Copy link action when sharing with multiple buyers;
                  do not reuse a session URL from an open checkout.
                </p>
              </div>
            </section>

            <section id="payment-manage">
              <p className="pa-eyebrow">MANAGE PAYMENT LINKS</p>
              <h2>Review activity and update links.</h2>
              <p>
                Users with Super Admin or Manage payment links permissions can
                view, clone, edit, preview, or delete links from the index. They
                can also display QR codes, get embed code, and turn links on or off.
              </p>
              <p>
                Use view counts, checkout counts, and the view-to-checkout rate
                to understand link engagement. A turned-off link cannot collect
                payments, but can be reactivated when appropriate.
              </p>
              <h3>Common troubleshooting checks</h3>
              <ul>
                <li>For links created from a CRM record, confirm the purchase was made through that link and the correct record association is present.</li>
                <li>For other links, payment association is generally based on the email address entered at checkout; users can review and update associations from the record.</li>
                <li>If the Payment Links card is missing from a CRM record, check whether the record sidebar needs to be customized.</li>
              </ul>
            </section>

            <section id="payment-data">
              <p className="pa-eyebrow">USE PAYMENT LINK DATA</p>
              <h2>Organize and automate follow-up.</h2>
              <p>
                With the required subscription and permissions, payment link
                properties can be used in segments, workflows, and reports. For
                example, create a contact segment based on the link used, then
                tailor follow-up to the associated purchase or event type.
              </p>
            </section>

            <section id="payment-next-steps">
              <p className="pa-eyebrow">NEXT STEPS</p>
              <h2>Continue managing payments and revenue.</h2>
              <div className="dl-example-grid">
                <article><h3>Manage payments</h3><p>Review transactions, payment fees, failed payments, and payment method updates.</p></article>
                <article><h3>Review invoices</h3><p>Learn how invoice records can support billing and payment follow-up.</p></article>
                <article><h3>Analyze payment revenue</h3><p>Use payment and revenue reports to understand collection performance.</p></article>
              </div>
            </section>

            <section className="dl-article-cta">
              <p className="pa-eyebrow">RELATED AREA</p>
              <h2>Explore Revenue Hub Payment Links.</h2>
              <p>Return to the product overview for payment link benefits and customer checkout features.</p>
              <Link className="pa-button pa-button-primary" to="/payment-links">Explore Payment Links</Link>
            </section>
          </article>

          <aside className="setup-invoices-toc">
            <strong>Table of contents</strong>
            <nav aria-label="Article contents">
              {contents.map(([label, id]) => (
                <a href={`#${id}`} key={id}>{label}</a>
              ))}
            </nav>
          </aside>
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}

export default SetupPaymentLinks;