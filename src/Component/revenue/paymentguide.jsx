import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const providers = [
  {
    name: "Alchemize Technologies Payments",
    description:
      "Connect payment links with CRM records and commerce tools to keep payment activity and customer context together.",
    methods: "Payment methods and eligibility depend on account availability."
  },
  {
    name: "Stripe Payment Links",
    description:
      "Create hosted payment pages and customize the checkout experience with supported branding and payment options.",
    methods: "Payment methods depend on country and Stripe account settings."
  },
  {
    name: "Square Online Checkout",
    description:
      "Create shareable checkout links through Square, including options for sellers who do not operate a full online store.",
    methods: "Available methods depend on location and Square account."
  },
  {
    name: "PayPal",
    description:
      "Use PayPal payment links to direct buyers to a payment flow connected to a PayPal account.",
    methods: "Options and buyer experience depend on the PayPal product and region."
  },
  {
    name: "QuickBooks Payments",
    description:
      "For businesses already using QuickBooks, payment requests can fit into an accounting and invoice workflow.",
    methods: "Features and methods depend on the QuickBooks plan and region."
  }
];

function PaymentGuide() {
  return (
    <>
      <main className="setup-invoices-page payment-guide-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/payment-links">Payment Links</Link>
            <span aria-hidden="true">›</span>
            <span>Payment guide</span>
          </div>
        </div>

        <header className="dl-article-header">
          <div className="pa-container">
            <p className="pa-eyebrow">PAYMENTS GUIDE · REVENUE HUB</p>
            <h1>Payment links: how to use them and choose a provider</h1>
            <p className="dl-article-deck">
              Understand payment links, evaluate a link before you pay, and
              compare common provider options for your business.
            </p>
            <div className="dl-article-meta">
              <span>Payments</span>
              <span>Customer checkout</span>
              <span>Provider features and pricing can change</span>
            </div>
          </div>
        </header>

        <div className="pa-container dl-article-layout setup-invoices-layout payment-guide-layout">
          <article className="dl-article">
            <p className="dl-article-lead">
              A payment link takes a customer directly to an online checkout
              page with the purchase details already prepared. Instead of
              searching a website for a payment form, the customer can open the
              link, review the details, and complete payment.
            </p>
            <p>
              Links can be shared in email, text messages, chats, invoices, and
              quotes. Some providers also let businesses create QR codes or
              reusable links for a product, service, or subscription.
            </p>

            <section id="what-is-a-payment-link">
              <p className="pa-eyebrow">THE BASICS</p>
              <h2>What is a payment link?</h2>
              <p>
                A payment link is a URL or QR code that opens a payment
                experience. The checkout can be preloaded with a product,
                service, price, or billing schedule, so the customer can enter
                their payment details and submit the transaction.
              </p>
              <p>
                Depending on the provider, a link may be intended for one
                transaction or reusable by multiple buyers. It may also be
                personalized for a customer, limited to a single use, or set
                up for recurring payments. That flexibility makes payment links
                useful for subscriptions, invoices, quotes, and one-time
                purchases.
              </p>
              <div className="dl-choice-grid">
                <article><h3>Send directly</h3><p>Share a link in an email, message, chat, or quote.</p></article>
                <article><h3>Embed online</h3><p>Place a link on a website, form, or call to action.</p></article>
                <article><h3>Use a QR code</h3><p>Where supported, let customers scan from printed materials or an in-person display.</p></article>
              </div>
            </section>

            <section id="are-payment-links-safe">
              <p className="pa-eyebrow">SAFETY AND SECURITY</p>
              <h2>Are payment links safe?</h2>
              <p>
                Legitimate payment links lead to checkout pages operated by a
                business and its payment processor. Providers use security
                controls to protect payment information, but a link alone does
                not prove that a payment request is genuine. Verify that the
                request is expected and comes from a business you trust.
              </p>
              <h3>How to assess a payment link</h3>
              <ul className="payment-guide-safety-list">
                <li>Only open payment links you expected to receive or have independently confirmed.</li>
                <li>Check the destination domain carefully; HTTPS by itself does not guarantee a request is legitimate.</li>
                <li>When in doubt, contact the business through a known phone number or website rather than replying to the message.</li>
                <li>Avoid entering payment details over public Wi-Fi when a trusted connection is available.</li>
                <li>Businesses should choose reputable processors and follow their current security and compliance guidance.</li>
              </ul>
              <div className="dl-callout">
                <strong>Pause if the request seems unusual.</strong>
                <p>
                  Unexpected urgency, unfamiliar sender addresses, mismatched
                  domains, or requests for extra personal information are
                  reasons to verify the payment request before continuing.
                </p>
              </div>
            </section>

            <section id="create-a-payment-link">
              <p className="pa-eyebrow">GET STARTED</p>
              <h2>How can I create a payment link?</h2>
              <p>
                The exact process varies by provider. In general, a business
                selects a payment service provider, configures the product or
                payment request, and shares the resulting checkout link.
              </p>
              <ol className="dl-steps">
                <li><span>1</span><div><h3>Set up a provider account</h3><p>Complete account setup and any required verification or underwriting before you need to accept payments.</p></div></li>
                <li><span>2</span><div><h3>Configure the checkout details</h3><p>Add or select the product or service, price, currency, and one-time or recurring billing terms.</p></div></li>
                <li><span>3</span><div><h3>Create and review the link</h3><p>Set any availability or customer-access options, then preview the checkout details before publishing.</p></div></li>
                <li><span>4</span><div><h3>Share it with the customer</h3><p>Send the published link through a trusted channel or add it to a supported website, quote, or message.</p></div></li>
              </ol>
              <p>
                For Alchemize Technologies-specific setup steps, see the{" "}
                <Link to="/setup-payment-links">payment links setup tutorial</Link>.
              </p>
            </section>

            <section id="choose-a-provider">
              <p className="pa-eyebrow">PROVIDER OVERVIEW</p>
              <h2>Payment link providers to consider</h2>
              <p>
                Compare how each option fits your existing systems, customer
                experience, locations, and transaction needs. Payment methods,
                account eligibility, and fees can vary by region and change
                over time; check each provider’s current terms and pricing
                before making a decision.
              </p>
              <div className="payment-guide-provider-grid">
                {providers.map((provider) => (
                  <article key={provider.name}>
                    <h3>{provider.name}</h3>
                    <p>{provider.description}</p>
                    <strong>{provider.methods}</strong>
                  </article>
                ))}
              </div>
              <h3>What to compare</h3>
              <ul>
                <li>Supported payment methods, currencies, and customer locations.</li>
                <li>Transaction fees, payout timing, and any additional account costs.</li>
                <li>Whether checkout can be branded and how the payment page works on mobile devices.</li>
                <li>How payment records connect to your CRM, accounting software, invoices, and reporting.</li>
                <li>Available controls for recurring billing, refunds, disputes, and fraud prevention.</li>
              </ul>
            </section>

            <section id="next-steps">
              <p className="pa-eyebrow">NEXT STEPS</p>
              <h2>Make checkout easier for your customers.</h2>
              <p>
                Payment links can reduce the steps between a purchase decision
                and a completed payment. Choose a provider that suits your
                operations, confirm the checkout details, and share links
                through channels your customers recognize.
              </p>
              <div className="dl-article-cta">
                <p className="pa-eyebrow">RELATED RESOURCE</p>
                <h2>Explore Revenue Hub Payment Links.</h2>
                <p>Learn how payment links fit into a connected revenue workflow.</p>
                <Link className="pa-button pa-button-primary" to="/payment-links">
                  Explore Payment Links
                </Link>
              </div>
            </section>
          </article>
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}

export default PaymentGuide;