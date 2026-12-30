import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const paymentFaq = [
  ["What are payment links?", "Payment links are shareable checkout links that let customers pay for a product, service, or subscription without a custom website checkout."],
  ["What makes payment links so popular?", "They are quick to create and can be shared in email, on a website, in forms, meetings, or other customer conversations."],
  ["How do I get access to payment links?", "Availability depends on your account, subscription, payment processor, and regional eligibility. Check your Revenue Hub account settings."],
  ["How do I handle financial reconciliation?", "Review payment and transaction records in your payment processor and reconcile them with the corresponding CRM and accounting records."],
  ["How can I begin using payment links with Alchemize Technologies?", "Connect an available payment processor, configure the products and payment options, then create and test a link before sharing it."],
  ["How do I collect recurring payments?", "Set a recurring billing frequency when creating a link for products or services that are billed on a recurring schedule."],
  ["Are payment links secure?", "Checkout uses the connected payment processor. Follow your processor's security and account configuration requirements and share links through trusted channels."],
  ["Can a U.S.-based business accept payments from buyers outside the U.S.?", "International payment availability depends on the processor, supported payment method, currency, and the countries enabled for your account."]
];

const benefits = [
  ["Create one-time or recurring links", "Set up a link for a single purchase or recurring billing, based on the way you sell."],
  ["Share it where customers are", "Add links to emails, websites, forms, meetings, and other customer touchpoints."],
  ["Collect payments with less friction", "Give customers a convenient checkout experience using payment methods available to your business."]
];

function PaymentLinks() {
  return (
    <>
      <main className="invoices-page payment-links-page">
        <section className="invoices-hero">
          <div className="pa-container invoices-hero-layout">
            <div className="invoices-hero-copy">
              <p className="pa-eyebrow">REVENUE HUB · PAYMENT LINKS</p>
              <h1>Payment links</h1>
              <p className="payment-links-deck">
                Create and share payment links to get paid faster in just a few
                clicks. No coding or website required.
              </p>
              <div className="pa-actions">
                <Link className="pa-button pa-button-primary" to="/signup">Get started free</Link>
                <Link className="pa-button pa-button-secondary" to="/demo">Get a demo</Link>
              </div>
            </div>
            <div className="invoices-hero-visual payment-links-preview" aria-label="Payment link checkout preview">
              <div className="payment-checkout-card">
                <div className="payment-checkout-brand"><span>AC</span><strong>Acme Consulting</strong></div>
                <small>SECURE CHECKOUT</small>
                <h2>Strategy session</h2>
                <p>One-time payment</p>
                <div className="payment-checkout-amount"><span>Total</span><strong>$250.00</strong></div>
                <div className="payment-method"><span>Card</span><b>•••• 4242</b></div>
                <div className="payment-method"><span>Express checkout</span><b>Apple Pay</b></div>
                <button type="button">Pay $250.00</button>
                <div className="payment-secure-note">Secure payment processing</div>
              </div>
            </div>
          </div>
        </section>

        <section className="payment-links-benefits">
          <div className="pa-container payment-links-benefit-grid">
            {benefits.map(([title, description], index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <div><h2>{title}</h2><p>{description}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="invoices-intro" id="how-it-works">
          <div className="pa-container invoices-intro-grid">
            <div>
              <p className="pa-eyebrow">PAYMENT LINKS MADE EASY</p>
              <h2>Collecting payments has never been easier.</h2>
            </div>
            <div>
              <p>
                Getting paid should be fast and easy. Payment links let you
                collect credit, debit, or ACH payments directly from customers
                using the payment options available in your account.
              </p>
              <p>
                Create a link for a one-time or recurring payment, share it
                directly with customers or embed it in your website, forms,
                emails, or calls to action, and let customers check out.
              </p>
              <ol className="payment-links-how-steps">
                <li><span>1</span><p>Create a payment link for a one-time or recurring payment.</p></li>
                <li><span>2</span><p>Share or embed it where your customers already engage with you.</p></li>
                <li><span>3</span><p>Customers open the checkout page and submit their payment.</p></li>
              </ol>
            </div>
          </div>
        </section>

        <section className="invoices-automate">
          <div className="pa-container invoices-feature-layout">
            <div className="invoices-feature-copy">
              <p className="pa-eyebrow">CREATE A PAYMENT LINK · IN SECONDS</p>
              <h2>Make it simple for customers to pay you.</h2>
              <p>
                Create and share secure one-time or recurring payment links
                directly with customers. Choose to process payments using an
                available Stripe account or Alchemize Technologies Payments.
              </p>
              <p>
                Add a link to emails, your website, forms, meetings, or other
                customer communications to reduce friction in the payment process.
              </p>
            </div>
            <div className="payment-link-builder">
              <div className="payment-builder-heading"><b>Create payment link</b><span>Draft</span></div>
              <div className="payment-builder-field"><small>PRODUCT OR SERVICE</small><strong>Strategy session</strong></div>
              <div className="payment-builder-row"><div><small>PRICE</small><strong>$250.00</strong></div><div><small>PAYMENT TYPE</small><strong>One-time</strong></div></div>
              <div className="payment-builder-field"><small>PAYMENT PROCESSOR</small><strong>Connected account</strong></div>
              <div className="payment-builder-url"><span>Payment link</span><b>Copy link</b></div>
              <p>Share by email, form, website, or meeting.</p>
            </div>
          </div>
        </section>

        <section className="invoices-platform" id="checkout-experience">
          <div className="pa-container">
            <div className="invoices-section-heading">
              <p className="pa-eyebrow">A SIMPLE CHECKOUT EXPERIENCE</p>
              <h2>Give customers a convenient way to complete a payment.</h2>
            </div>
            <div className="invoices-feature-grid">
              <article>
                <div className="invoices-feature-visual payment-method-visual">
                  <div className="payment-method-list"><b>Payment methods</b><span>Credit or debit card</span><span>ACH bank payment</span><span>Digital wallets, where available</span></div>
                </div>
                <h3>Offer available payment methods</h3>
                <p>
                  Customers can choose supported methods such as credit or debit
                  cards, ACH, Apple Pay, Google Pay, and other options enabled for
                  the account.
                </p>
              </article>
              <article>
                <div className="invoices-feature-visual payment-email-visual">
                  <div className="payment-email-card"><small>PAYMENT REQUEST</small><b>Your invoice is ready</b><span>Review details and pay securely.</span><strong>Complete payment →</strong></div>
                </div>
                <h3>Share links in the right place</h3>
                <p>
                  Include links in emails, websites, forms, meetings, or other
                  customer interactions, without building a custom checkout page.
                </p>
              </article>
              <article>
                <div className="invoices-feature-visual payment-crm-visual">
                  <div className="payment-crm-card"><b>Customer record</b><span>Payment link created</span><strong>Payment status connected</strong></div>
                </div>
                <h3>Centralize revenue on the customer platform</h3>
                <p>
                  Keep commerce activity and customer data together in Smart CRM
                  to reduce switching between tabs, tools, and systems.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="invoices-testimonial">
          <div className="pa-container">
            <div className="invoices-testimonial-card">
              <p>
                “It’s super easy to create the payment links that people need to
                pay. It opens up a lot of possibilities. The checkout page looks
                professional and reliable.”
              </p>
              <div><strong>Angela Florez</strong><span>Apps Without Code</span></div>
            </div>
          </div>
        </section>

        <section className="invoices-resources">
          <div className="pa-container">
            <div className="invoices-section-heading">
              <p className="pa-eyebrow">RELATED RESOURCES</p>
              <h2>Learn more about payment links.</h2>
            </div>
            <div className="invoices-resource-grid">
              <Link to="/setup-payment-links">
                <span>SETUP TUTORIAL</span><h3>Learn How to Set Up Payment Links</h3>
                <p>Learn how you and your team can create payment links to get paid faster.</p>
                <b>Read the payment links tutorial →</b>
              </Link>
              <Link to="/smoother-payment-experience">
                <span>CUSTOMER STORY</span><h3>Create a smoother payment experience</h3>
                <p>See how Instrumental Group streamlined billing, saved time, and grew revenue with Alchemize Technologies payments.</p>
                <b>Read the customer story →</b>
              </Link>
              <Link to="/payment-guide">
                <span>PAYMENT GUIDE</span><h3>Payment links: how to use them</h3>
                <p>Learn how payment links work, how to evaluate their safety, and how to choose a provider.</p>
                <b>Read the payment guide →</b>
              </Link>
            </div>
          </div>
        </section>

        <section className="invoices-faq" id="payment-links-faq">
          <div className="pa-container invoices-faq-layout">
            <div>
              <p className="pa-eyebrow">FAQ</p>
              <h2>Frequently asked questions</h2>
              <p>Quick answers about payment links and checkout.</p>
            </div>
            <div className="invoices-faq-list">
              {paymentFaq.map(([question, answer]) => (
                <details key={question}><summary>{question}</summary><p>{answer}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="invoices-popular">
          <div className="pa-container">
            <div className="invoices-section-heading">
              <p className="pa-eyebrow">POPULAR FEATURES IN REVENUE HUB</p>
              <h2>Build a connected revenue workflow.</h2>
            </div>
            <div className="invoices-popular-grid">
              <Link to="/invoices"><span>01</span><h3>Invoices</h3><p>Create professional invoices with embedded payment links.</p><b>Explore invoices →</b></Link>
              <Link to="/payment-links"><span>02</span><h3>Payment Links</h3><p>Transform the buying experience with CRM-powered payments.</p><b>Explore payment links →</b></Link>
              <Link to="/quote-software"><span>03</span><h3>Quote Software</h3><p>Create and send quotes, collect signatures, and receive payments.</p><b>Explore quote software →</b></Link>
            </div>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default PaymentLinks;