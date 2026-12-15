import { useEffect } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

// ================= FAQ DATA =================

const faqs = [
  [
    "What is quote software?",
    "Quote software helps sales teams prepare, send, and manage customer proposals, including products, pricing, terms, and acceptance.",
  ],
  [
    "What makes Alchemize Technologies' quote software popular?",
    "It connects quote creation with deal and customer information in Smart CRM, with tools for branded templates, approvals, buyer acceptance, and payment.",
  ],
  [
    "How much does Alchemize Technologies' quote software cost?",
    "Availability and pricing depend on the current Revenue Hub subscription, seats, and the specific quote features your team needs. Review your account's current plan details.",
  ],
  [
    "How much time does it take to implement quote software?",
    "Implementation time depends on your product catalog, quote templates, approval rules, and integrations. Start with a representative sales workflow and test it before wider rollout.",
  ],
  [
    "What should I include in a sales quote?",
    "A quote commonly includes customer and seller details, products or services, quantities, pricing, discounts, payment terms, expiration details, and acceptance instructions.",
  ],
  [
    "Can I customize my quote?",
    "Quote templates can support customized branding and reusable modules. Available styling and custom-coded options depend on account capabilities.",
  ],
  [
    "What is the difference between quote software and CPQ?",
    "Quote software focuses on preparing and managing quotes. CPQ—configure, price, quote—also supports configuring products and applying pricing logic as part of the quoting workflow.",
  ],
  [
    "Can I collect payments and e-signatures on a quote?",
    "Depending on your account configuration, a quote can include supported electronic acceptance and payment options so buyers can complete next steps from the quote experience.",
  ],
];

// ================= RELATED RESOURCES =================

const resources = [
  {
    icon: "P",
    eyebrow: "PRODUCT LIBRARY",
    title: "Understand the CPQ product library",
    description:
      "Learn how products, pricing models, seats, and quote tools work together in Alchemize Technologies CPQ.",
    href: "/product-library",
    action: "Read the CPQ guide",
  },
  {
    icon: "Q",
    eyebrow: "QUOTE CREATION",
    title: "Create and share quotes",
    description:
      "Learn how products, templates, and buyer details come together in a customer-ready quote.",
    href: "/create-share-quotes",
    action: "Read the quote guide",
  },
  {
    icon: "✓",
    eyebrow: "APPROVALS",
    title: "Review and approve quotes",
    description:
      "See how quote permissions and approval rules help teams review pricing before sending.",
    href: "/quote-approvals",
    action: "Learn about quote approvals",
  },
];

// ================= MAIN COMPONENT =================

function QuoteSoftware() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <main className="cpq-revenue-page quote-software-page">

        {/* ================= ANNOUNCEMENT ================= */}

        <div className="cpq-announcement">
          <div className="pa-container">
            <strong>
              Revenue Hub · Quote Software
            </strong>

            <span>
              Create, customize, and manage your sales
              quotes in one connected platform.
            </span>
          </div>
        </div>

        {/* ================= BREADCRUMB ================= */}

        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>

            <span aria-hidden="true">›</span>

            <Link to="/revenue">
              Revenue Hub
            </Link>

            <span aria-hidden="true">›</span>

            <span>Quote Software</span>
          </div>
        </div>

        {/* ================= HERO SECTION ================= */}

        <section className="cpq-hero">
          <div className="pa-container cpq-hero-layout">
            <div className="cpq-hero-copy">
              <p className="pa-eyebrow">
                REVENUE HUB · QUOTE SOFTWARE
              </p>

              <h1>
                Create and manage sales quotes from one place.
              </h1>

              <p>
                Create and send sales quotes, collect e-signatures,
                and receive payments alongside the customer and
                deal information your team already manages.
              </p>

              <div className="pa-actions">
                <Link
                  className="pa-button pa-button-primary"
                  to="/sales"
                >
                  Get a demo
                </Link>

                <Link
                  className="pa-button pa-button-secondary"
                  to="/revenue"
                >
                  Start a 14-day free trial
                </Link>
              </div>
            </div>

            {/* ================= QUOTE PREVIEW ================= */}

            <div
              className="cpq-hero-visual"
              aria-label="Example branded sales quote"
            >
              <div className="cpq-quote-window">
                <div className="cpq-window-bar">
                  <span />
                  <span />
                  <span />

                  <b>Quote preview</b>
                </div>

                <div className="cpq-quote-heading">
                  <div>
                    <small>PROPOSAL FOR</small>

                    <strong>
                      Northstar Analytics
                    </strong>
                  </div>

                  <span>Ready to review</span>
                </div>

                <div className="cpq-quote-line cpq-quote-line-head">
                  <span>PRODUCT</span>
                  <span>QTY</span>
                  <span>PRICE</span>
                </div>

                <div className="cpq-quote-line">
                  <span>Business platform</span>
                  <span>1</span>
                  <b>$4,800</b>
                </div>

                <div className="cpq-quote-line">
                  <span>Implementation package</span>
                  <span>1</span>
                  <b>$1,200</b>
                </div>

                <div className="cpq-quote-total">
                  <span>Estimated total</span>
                  <strong>$6,000</strong>
                </div>

                <div className="cpq-quote-status">
                  <span>✓</span>

                  Quote details reviewed

                  <b>Send to buyer</b>
                </div>
              </div>

              <div className="cpq-hero-chip">
                AI quotes · Approvals · E-signatures · Payments
              </div>
            </div>
          </div>
        </section>

        {/* ================= BENEFITS ================= */}

        <section
          className="cpq-benefit-band"
          aria-label="Quote software benefits"
        >
          <div className="pa-container cpq-benefit-grid">
            <div>
              <strong>
                AI-assisted quote creation
              </strong>

              <span>
                Prepare branded drafts with deal and
                line item context.
              </span>
            </div>

            <div>
              <strong>
                Approvals with context
              </strong>

              <span>
                Route quotes based on pricing and
                discount rules.
              </span>
            </div>

            <div>
              <strong>
                One buyer experience
              </strong>

              <span>
                Review, accept, and pay from a
                connected quote.
              </span>
            </div>
          </div>
        </section>

        {/* ================= INTRODUCTION ================= */}

        <section className="cpq-intro">
          <div className="pa-container cpq-intro-layout">
            <p className="pa-eyebrow">
              QUOTE WITH LESS FRICTION
            </p>

            <div>
              <h2>
                Generate AI-powered quotes instantly.
              </h2>

              <p>
                Traditional quoting can slow deals and frustrate
                sales representatives. AI-powered quote creation
                can use deal and line item information from
                Smart CRM to draft polished, branded proposals
                without repeated copy-and-paste.
              </p>

              <p>
                Give buyers a single-page quote they can review
                and accept, with payment options available in
                the quote workflow. Keep customer, sales,
                marketing, and service data connected on one
                platform.
              </p>
            </div>
          </div>
        </section>

        {/* ================= QUOTE FEATURES ================= */}

        <section className="cpq-features">
          <div className="pa-container">
            <div className="cpq-section-heading">
              <p className="pa-eyebrow">
                QUOTE SOFTWARE FEATURES
              </p>

              <h2>
                Win more deals with professional,
                flexible quotes.
              </h2>
            </div>

            {/* ================= BRANDED QUOTE TEMPLATES ================= */}

            <article
              className="cpq-feature"
              id="quote-branding"
            >
              <div className="cpq-feature-visual">
                <div className="cpq-editor-panel">
                  <div className="cpq-panel-heading">
                    <span>QUOTE TEMPLATE</span>

                    <span>Brand style applied</span>
                  </div>

                  <div className="cpq-editor-title">
                    <small>PROPOSAL FOR</small>

                    <strong>
                      Northstar Analytics
                    </strong>
                  </div>

                  <div className="cpq-editor-block">
                    <span>Cover letter</span>

                    <i>Personalized for this deal</i>

                    <b>Ready</b>
                  </div>

                  <div className="cpq-editor-block">
                    <span>Products and terms</span>

                    <i>Reusable quote modules</i>

                    <b>Added</b>
                  </div>

                  <div className="cpq-editor-actions">
                    <span>Preview quote</span>

                    <strong>Save template →</strong>
                  </div>
                </div>
              </div>

              <div className="cpq-feature-copy">
                <p className="pa-eyebrow">
                  BRANDED QUOTE TEMPLATES
                </p>

                <h2>
                  Make every proposal feel like your brand.
                </h2>

                <p>
                  Build reusable templates that sales
                  representatives can use and buyers can
                  navigate. Customize fonts, colors, logos,
                  images, videos, and standard quote sections.
                </p>

                <ul>
                  <li>
                    Give your team repeatable layouts and
                    standard modules.
                  </li>

                  <li>
                    Adapt quote content to the deal and
                    customer.
                  </li>

                  <li>
                    Use custom-coded modules where supported
                    for more tailored workflows.
                  </li>
                </ul>
              </div>
            </article>

            {/* ================= QUOTE APPROVALS ================= */}

            <article
              className="cpq-feature cpq-feature-reverse"
              id="quote-approvals"
            >
              <div className="cpq-feature-visual">
                <div className="cpq-approval-panel">
                  <div className="cpq-panel-heading">
                    <span>QUOTE APPROVAL</span>

                    <span className="cpq-approved">
                      RULE CHECK
                    </span>
                  </div>

                  <div className="cpq-pricing-line">
                    <span>Quote amount</span>

                    <strong>$6,000</strong>
                  </div>

                  <div className="cpq-pricing-line">
                    <span>Discount</span>

                    <strong>10%</strong>
                  </div>

                  <div className="cpq-pricing-rule">
                    <span>✓</span>

                    <div>
                      <strong>
                        Approval route selected
                      </strong>

                      <small>
                        Pricing reviewed against team rules.
                      </small>
                    </div>
                  </div>

                  <div className="cpq-review-button">
                    Submit for approval
                  </div>
                </div>
              </div>

              <div className="cpq-feature-copy">
                <p className="pa-eyebrow">
                  CUSTOM, FLEXIBLE APPROVALS
                </p>

                <h2>
                  Route quotes to the right approvers.
                </h2>

                <p>
                  Quote approval workflows can route proposals
                  to reviewers using criteria such as pricing
                  or discount thresholds. Sellers receive
                  feedback about rule violations so they can
                  make changes before sending a quote.
                </p>

                <ul>
                  <li>
                    Set review requirements for quotes that
                    meet your criteria.
                  </li>

                  <li>
                    Give approvers relevant quote context
                    in the workflow.
                  </li>

                  <li>
                    Help sales teams resolve issues before
                    the buyer sees the quote.
                  </li>
                </ul>
              </div>
            </article>

            {/* ================= QUOTE TRACKING ================= */}

            <article
              className="cpq-feature"
              id="quote-tracking"
            >
              <div className="cpq-feature-visual">
                <div className="cpq-contract-panel">
                  <div className="cpq-contract-icon">
                    ✓
                  </div>

                  <small>BUYER ACTIVITY</small>

                  <strong>
                    Quote viewed · Terms accepted
                  </strong>

                  <span>
                    Quote engagement and status connected
                    to the deal.
                  </span>

                  <div>
                    <b>Next step</b>

                    <i>Payment details submitted</i>
                  </div>
                </div>
              </div>

              <div className="cpq-feature-copy">
                <p className="pa-eyebrow">
                  QUOTE TRACKING AND REPORTING
                </p>

                <h2>
                  See buyer engagement and keep deals moving.
                </h2>

                <p>
                  Give buyers a branded page to review terms,
                  accept the quote, and submit billing and
                  payment details. Reps can see quote status,
                  buyer engagement, and forecasting information
                  to guide timely follow-up.
                </p>

                <ul>
                  <li>
                    Track quote activity and status in the
                    sales workflow.
                  </li>

                  <li>
                    Make acceptance and payment steps
                    straightforward for buyers.
                  </li>

                  <li>
                    Accepted quotes can convert to contract
                    records (beta), where available.
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        {/* ================= RELATED RESOURCES ================= */}

        <section className="cpq-resources">
          <div className="pa-container">
            <div className="cpq-section-heading">
              <p className="pa-eyebrow">
                RELATED RESOURCES
              </p>

              <h2>
                Get more from your quote workflow.
              </h2>
            </div>

            <div className="cpq-resource-grid">
              {resources.map((resource) => (
                <Link
                  className="cpq-resource-card"
                  to={resource.href}
                  key={resource.eyebrow}
                >
                  <div
                    className="cpq-resource-icon"
                    aria-hidden="true"
                  >
                    {resource.icon}
                  </div>

                  <span>{resource.eyebrow}</span>

                  <h3>{resource.title}</h3>

                  <p>{resource.description}</p>

                  <b>
                    {resource.action}{" "}
                    <span aria-hidden="true">→</span>
                  </b>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FAQ SECTION ================= */}

        <section className="cpq-faq">
          <div className="pa-container cpq-faq-layout">
            <div>
              <p className="pa-eyebrow">FAQ</p>

              <h2>
                Questions about quote software?
              </h2>

              <p>
                Find answers about quoting, pricing,
                buyer acceptance, and access.
              </p>
            </div>

            <div className="cpq-faq-list">
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>

                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ================= POPULAR FEATURES ================= */}

        <section className="cpq-popular">
          <div className="pa-container">
            <div className="cpq-section-heading">
              <p className="pa-eyebrow">
                POPULAR FEATURES IN REVENUE HUB
              </p>

              <h2>
                Connect quotes with the rest of your
                revenue process.
              </h2>
            </div>

            <div className="cpq-popular-grid">
              <Link to="/invoices">
                <span>01</span>

                <h3>Invoices</h3>

                <p>
                  Create professional invoices with
                  embedded payment options.
                </p>

                <b>Explore invoices →</b>
              </Link>

              <Link to="/payment-links">
                <span>02</span>

                <h3>Payment Links</h3>

                <p>
                  Share one-time or recurring payment
                  links with customers.
                </p>

                <b>Explore payment links →</b>
              </Link>

              <Link to="/cpq-revenue-hub">
                <span>03</span>

                <h3>CPQ</h3>

                <p>
                  Connect product configuration,
                  pricing, and quoting.
                </p>

                <b>Explore CPQ →</b>
              </Link>
            </div>
          </div>
        </section>

        {/* ================= CONTACT SECTION ================= */}

        <section className="cpq-contact">
          <div className="pa-container">
            <h2>
              Bring your quoting workflow together.
            </h2>

            <p>
              Explore quote software for creating, sharing,
              and managing customer-ready sales quotes.
            </p>

            <Link
              className="pa-button pa-button-primary"
              to="/sales"
            >
              Get a demo
            </Link>
          </div>
        </section>
      </main>

      {/* ================= COMMON FOOTER ================= */}

      <MarketingFooter />
    </>
  );
}

export default QuoteSoftware;