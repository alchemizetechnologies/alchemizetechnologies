import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const benefits = [
  ["↻", "Automate payment collection to get paid faster"],
  ["◎", "Accept payments in 130+ currencies with secure checkout"],
  ["▤", "Manage all customer and revenue data in your unified CRM"],
];

const features = [
  {
    title: "Process payments with flexible choices.",
    text: "Choose how you want to process payments with Alchemize Technologies payments or Stripe payment processing. Give your teams complete visibility with unified payment data, customer interactions, and billing history — all within Alchemize Technologies. The reference describes a 0.5% platform fee for native payments and a 0.75% platform fee for Stripe processing, with availability for Starter+ customers in the US, UK, and Canada for native payments. Supported methods may include credit cards, bank debits (ACH, SEPA, BACS), Apple Pay, and Google Pay in 130+ currencies.",
    type: "payments",
  },
  {
    title: "Collect payments automatically.",
    text: "Turn on online payments across all Revenue Hub's billing tools — quotes, contracts, invoices, subscriptions, and payment links. Automatically charge customers on schedule and store their payment methods to streamline payment collections and reduce manual work. Embed payment links anywhere your customers are: emails, websites, forms, meetings, and Customer Agent. When a customer signals purchase intent, the agent can send a payment link. When a customer asks about an invoice, the agent can send the invoice with checkout built in. You control which links the agent can send.",
    type: "links",
  },
  {
    title: "Offer secure B2B checkout.",
    text: "Give customers a professional payment experience with mobile-optimized checkout, custom-branded checkout pages, and transparent pricing that builds customer trust. Fraud detection and dedicated chargeback support depend on the payment processor and account configuration.",
    type: "checkout",
  },
];

const processors = [
  {
    name: "Alchemize Technologies payments",
    points: ["Connect with a commerce expert for support.", "Save money with clear pricing and understand applicable billing, invoicing and integration fees.", "Protect your business with fraud detection and dedicated chargeback support where available."],
    methods: "Credit and debit cards, Apple Pay, Google Pay, ACH, PADs, SEPA Direct Debit",
    fee: "Reference platform fee: 0.5%. The reference also describes a limited-time first-year platform-fee waiver.",
    availability: "Reference availability: Starter, Professional and Enterprise subscriptions based in the United States, United Kingdom and Canada.",
  },
  {
    name: "Stripe",
    points: ["Keep your existing Stripe account.", "Keep your standard or negotiated payment processing fees, plus the applicable platform fee.", "Access Revenue Hub's invoicing, billing, reporting and integrations. Additional fees may apply."],
    methods: "Credit and debit cards, ACH, PADs, SEPA Direct Debit",
    fee: "Reference platform fee: 0.75%, in addition to applicable Stripe processing fees.",
    availability: "Reference availability: Free, Starter, Professional and Enterprise Hubs, subject to processor eligibility.",
  },
];

const resources = [
  { icon: "★", title: "Learn from payments customers", text: "Get inspired by businesses using payments to close deals and get paid faster. Learn their strategies for selling coaching, courses, subscriptions, and digital products.", action: "Visit payments hall of fame", to: "/payments-hall-of-fame" },
  { icon: "$", title: "Understanding payment processing pricing", text: "Learn more about processing fees, platform fees, and how to choose between Alchemize Technologies payments and Stripe payment processing.", action: "Read community post", to: "/payment-processing-pricing" },
  { icon: "⚙", title: "How to set up Alchemize Technologies payments", text: "Learn how to set up payments in your account. You'll need to apply, set up your bank account, and follow the steps to start collecting payments.", action: "Read Knowledge Base article", to: "/setup-payments" },
];

const faqs = [
  ["What is payment processing software?", "Payment processing software helps businesses accept, process, track and manage customer payments from online billing and checkout tools."],
  ["What are the differences between Alchemize Technologies payments and Stripe payment processing?", "The reference describes native payments and a connected Stripe account. Compare account eligibility, processing and platform fees, payment methods, and support before choosing."],
  ["What types of payments can I collect?", "Payment options can include cards, bank debits and digital wallets, depending on the payment processor, country and currency."],
  ["Does Revenue Hub support accepting payments globally?", "The reference describes 130+ currencies. Actual merchant eligibility and supported payment methods depend on country and provider."],
  ["Are custom rates available for Alchemize Technologies payments or Stripe payment processing?", "Rates depend on your provider, payment volume and account agreement. Confirm rates with your payment provider."],
  ["How does Revenue Hub integrate with accounting software?", "Supported integrations can connect invoice and payment information to accounting systems. Availability depends on your configuration."],
  ["How do I collect recurring payments?", "Create a subscription, define its billing schedule, and connect a supported payment method. Customers can then authorize recurring payments."],
];

const popular = [
  { icon: "▤", title: "Invoices", text: "Create professional invoices for you and your customers with embedded payment links.", to: "/invoices" },
  { icon: "◎", title: "Payment Links", text: "Transform your customers' buying experience with natively built, CRM-powered payments.", to: "/payment-links" },
  { icon: "✎", title: "Quote Software", text: "Create and send sales quotes, collect electronic signatures, and receive payments from the same place you manage your deals.", to: "/quote-software" },
];

const results = [
  { value: "29%", text: "increase in deals closed 12 months after enrolling in payments", note: "Historical figure from the supplied reference; not a verified Alchemize Technologies customer result." },
  { value: "One CRM", text: "Bring billing, payments and customer records together.", note: "Illustrative product workflow." },
];

function Preview({ type = "checkout" }) {
  return (
    <div className="pay-preview">
      <div className="pay-window"><span aria-hidden="true">● ● ●</span><strong>{type === "payments" ? "Payments" : type === "links" ? "Payment link" : "Checkout summary"}</strong></div>
      <div className="pay-preview-body">
        <small className="pay-preview-label">Illustrative preview</small>
        {type === "payments" ? (
          <>
            <div className="pay-preview-heading"><strong>All payments</strong><span>Status · Date ▾</span></div>
            <div className="pay-preview-table">
              <div><b>Customer</b><b>Amount</b><b>Status</b></div>
              {[["Northstar", "$480.00", "Succeeded"], ["Acme Studio", "$250.00", "Pending"], ["Atlas Co.", "$120.00", "Succeeded"]].map(([name, amount, status]) => <div key={name}><span>{name}</span><strong>{amount}</strong><span className={status === "Pending" ? "pay-pending" : "pay-success"}>{status}</span></div>)}
            </div>
          </>
        ) : type === "links" ? (
          <>
            <h3>Review line items</h3>
            <div className="pay-preview-table">
              <div><b>Item</b><b>Quantity</b><b>Price</b></div>
              <div><span>Platform plan</span><span>1</span><strong>$120.00</strong></div>
              <div><span>Support</span><span>1</span><strong>$30.00</strong></div>
            </div>
            <div className="pay-preview-row"><span>Billing frequency</span><strong>Monthly</strong></div>
            <div className="pay-preview-total"><span>Total</span><strong>$150.00</strong></div>
            <div className="pay-preview-button">Create payment link</div>
          </>
        ) : (
          <>
            <div className="pay-preview-heading"><strong>Alchemize Technologies</strong><span>Secure checkout</span></div>
            <div className="pay-preview-row"><span>Platform subscription</span><strong>$120.00</strong></div>
            <div className="pay-preview-row"><span>Implementation</span><strong>$30.00</strong></div>
            <div className="pay-preview-total"><span>Total due</span><strong>$150.00</strong></div>
            <div className="pay-card-mock">Card number •••• •••• •••• 4242</div>
            <div className="pay-preview-button">Pay $150.00</div>
          </>
        )}
      </div>
    </div>
  );
}

export default function Payments() {
  const [contrast, setContrast] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [slide, setSlide] = useState(0);
  const [popularOffset, setPopularOffset] = useState(0);
  const [modal, setModal] = useState(null);
  const dialog = useRef(null);

  useEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => {
    if (modal && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [modal]);

  const account = () => setModal({ title: "Set up payments", detail: "Payment activation requires an authenticated account, a verified payment provider and backend integration. This page is a frontend preview and does not accept real payments." });
  const actions = () => (
    <div className="pay-actions">
      <button className="pay-btn" type="button" onClick={account}>Set up payments</button>
      <Link className="pay-btn pay-outline" to="/revenue#pricing">Get started free</Link>
    </div>
  );
  const enlarge = (type) => (
    <button type="button" className="pay-enlarge" onClick={() => setModal({ title: type === "payments" ? "Payments index" : type === "links" ? "Payment link" : "Branded checkout", type })}>
      <Preview type={type} />
      <span className="pay-enlarge-caption">Click to enlarge ⤢</span>
    </button>
  );
  const rotate = (setter, size, direction) => setter((old) => (old + direction + size) % size);

  return (
    <div className={`pay-page ${contrast ? "pay-contrast" : ""}`}>
      <header className="pay-header">
        <div className="pay-container pay-topbar">
          <a href="#pay-main">Skip to content</a>
          <select aria-label="Select a language" defaultValue="English"><option>English</option></select>
          <label><input type="checkbox" checked={contrast} onChange={(e) => setContrast(e.target.checked)} /> High Contrast</label>
          <a href="#pay-contact">Customer Support</a><a href="#pay-contact">Contact Sales</a>
          <button type="button" className="pay-text-button" onClick={account}>Log in</button>
        </div>
        <nav className="pay-container pay-nav" aria-label="Payment page navigation">
          <Link className="pay-logo" to="/">Alchemize Technologies</Link>
          <div className="pay-navlinks"><Link to="/customerplatform">About</Link><Link to="/revenue">Products</Link><Link to="/smallbuisness">Solutions</Link><Link to="/revenue#pricing">Pricing</Link><a href="#pay-resources">Resources</a></div>
          {actions()}
        </nav>
      </header>
      <main id="pay-main">
        <div className="pay-container pay-breadcrumb"><Link to="/revenue">Revenue Hub</Link><span>›</span><span>Payment Processing Software</span></div>
        <section className="pay-hero">
          <div className="pay-container pay-two-col">
            <div><p className="pay-eyebrow">REVENUE HUB</p><h1>Payment Processing Software</h1><p>Get paid faster with quick and easy online payment collection.</p>{actions()}</div>
            {enlarge("checkout")}
          </div>
        </section>
        <section className="pay-container pay-benefits">
          {benefits.map(([icon, text]) => <article key={text}><span aria-hidden="true">{icon}</span><h3>{text}</h3></article>)}
        </section>
        <section className="pay-intro pay-container">
          <h2>Quickly collect payments with Alchemize Technologies.</h2>
          <p>Collect payments from quotes, contracts, invoices, payment links, and subscriptions.</p>
          <p>Payment processing is described in the reference as available on all Revenue Hub plans with transaction-based pricing. Choose native payments or connect a Stripe account, subject to availability and fees.</p>
          <small>Product capabilities, fees, currencies and eligibility shown here are reference content, not verified live Alchemize Technologies offerings.</small>
        </section>
        <section className="pay-container pay-features">
          {features.map((feature, index) => <article key={feature.type} className={`pay-two-col pay-feature ${index % 2 === 0 ? "pay-reverse" : ""}`}><div><h2>{feature.title}</h2><p>{feature.text}</p></div>{enlarge(feature.type)}</article>)}
        </section>
        <section className="pay-contact" id="pay-contact"><div className="pay-container"><h2>Have questions? Give us a call and we'll walk you through it.</h2><p>Alchemize Technologies support contact details will be available when your support channel is configured.</p><button type="button" className="pay-btn" onClick={() => setModal({ title: "Contact sales", detail: "A sales contact channel has not yet been configured for this frontend." })}>Contact Sales</button></div></section>
        <section className="pay-results"><div className="pay-container pay-two-col"><div className="pay-stat-card" aria-live="polite"><strong>{results[slide].value}</strong><p>{results[slide].text}</p><small>{results[slide].note}</small><div className="pay-carousel-controls"><button type="button" aria-label="Previous result" onClick={() => rotate(setSlide, results.length, -1)}>←</button><span>{slide + 1} / {results.length}</span><button type="button" aria-label="Next result" onClick={() => rotate(setSlide, results.length, 1)}>→</button></div></div><div><h2>What results do payments customers see?</h2><p>The proof is in the numbers.</p><p className="pay-muted">The supplied reference includes historical statistics; supporting source links were not provided.</p></div></div></section>
        <section className="pay-compare pay-container"><h2>Two convenient payment processing choices.</h2><p className="pay-centered">You can process payments in two ways: native payments or Stripe payment processing. Compare features and choose the best one for your business.</p><div className="pay-compare-grid">{processors.map((item) => <article key={item.name} className="pay-processor"><h3>{item.name}</h3><ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul><h4>Payment methods:</h4><p>{item.methods}</p><p><strong>Currencies:</strong> 130+ in the reference.</p><p>{item.fee}</p><Link to="/revenue#pricing">Learn more about transaction fees on the pricing page →</Link><p className="pay-availability">{item.availability}</p></article>)}</div></section>
        <section className="pay-resources" id="pay-resources"><div className="pay-container"><h2>Related Resources</h2><p className="pay-centered">Everything you need to know to process payments using Alchemize Technologies.</p><div className="pay-card-grid">{resources.map((item) => <Link to={item.to} className="pay-resource-card pay-related-resource-link" key={item.title}><span className="pay-card-icon" aria-hidden="true">{item.icon}</span><h3>{item.title}</h3><p>{item.text}</p><span className="pay-text-button">{item.action} →</span></Link>)}</div></div></section>
        <section className="pay-container pay-faq"><div><h2>FAQs about Alchemize Technologies payments</h2><p>Get answers to questions about payment processing.</p></div><div className="pay-faq-list">{faqs.map(([question, answer], i) => <article key={question}><button type="button" aria-expanded={openFaq === i} aria-controls={`pay-faq-${i}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}>{question}<span aria-hidden="true">{openFaq === i ? "−" : "+"}</span></button><div id={`pay-faq-${i}`} hidden={openFaq !== i}><p>{answer}</p></div></article>)}</div></section>
        <section className="pay-popular"><div className="pay-container"><h2>Popular Features in Revenue Hub</h2><p className="pay-centered">Payment processing in Alchemize Technologies is part of the Revenue Hub reference. Explore additional features below.</p><div className="pay-carousel-controls"><button type="button" aria-label="Previous feature" onClick={() => rotate(setPopularOffset, popular.length, -1)}>←</button><button type="button" aria-label="Next feature" onClick={() => rotate(setPopularOffset, popular.length, 1)}>→</button></div><div className="pay-card-grid">{popular.map((_, index) => popular[(index + popularOffset) % popular.length]).map((item) => <Link className="pay-resource-card" key={item.title} to={item.to}><span className="pay-card-icon" aria-hidden="true">{item.icon}</span><h3>{item.title}</h3><p>{item.text}</p><strong>Learn more →</strong></Link>)}</div></div></section>
      </main>
      <MarketingFooter />
      <dialog ref={dialog} className="pay-dialog" onClose={() => setModal(null)} aria-labelledby="pay-dialog-title">
        {modal && <><div className="pay-dialog-header"><h2 id="pay-dialog-title">{modal.title}</h2><button type="button" aria-label="Close dialog" onClick={() => dialog.current.close()}>×</button></div>{modal.type ? <Preview type={modal.type} /> : <p>{modal.detail}</p>}</>}
      </dialog>
    </div>
  );
}
