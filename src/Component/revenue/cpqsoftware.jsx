import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

/* ================= BENEFITS ================= */

const benefits = [
  [
    "✓",
    "Close deals faster with quotes, smart approvals, and buyer insights",
  ],
  [
    "⇄",
    "Streamline quote to cash in one unified customer platform",
  ],
  [
    "▥",
    "Gain control and visibility with powerful automation and reporting",
  ],
];

/* ================= FEATURES ================= */

const features = [
  {
    title: "Implement fast product configuration.",
    paragraphs: [
      "Eliminate spreadsheet chaos with Alchemize Technologies' CPQ software, which simplifies product management and pricing in one intuitive interface.",
      "Your team can generate accurate, professional quotes that accelerate deals when customer interest is at its peak.",
    ],
    label: "Product List",
    type: "products",
  },
  {
    title: "Execute smart pricing management.",
    paragraphs: [
      "Say goodbye to pricing headaches and stalled approvals that halt momentum. Alchemize Technologies' CPQ supports flat or tiered pricing, discounts, and tax rates at the line-item level.",
      "Your reps can tailor pricing to match the buyer’s needs, with built-in approval workflows triggered by pricing or discount rules. If a quote violates approval criteria, reps can receive feedback and adjust it before sending.",
    ],
    label: "Price Configuration",
    type: "pricing",
  },
  {
    title: "Create quotes in minutes.",
    paragraphs: [
      "The quote template editor sits at the heart of Alchemize Technologies CPQ. Users can build and manage templates with no-code or custom-coded modules.",
      "With data from Smart CRM, teams can combine customer details, custom product configurations, and dynamic pricing with polished layouts to create standout quote presentations.",
    ],
    label: "Quotes Custom Code Template",
    type: "template",
  },
  {
    title: "Automatically convert accepted quotes into contracts.",
    paragraphs: [
      "Don't lose momentum after the quote is signed. When a buyer accepts, a connected workflow can automatically create a contract record to manage revenue without a manual handoff.",
      "Manage mid-cycle amendments and renewals with a complete visual history of every change, so nothing falls through the cracks once the deal is closed.",
    ],
    label: "Revenue Hub Contracts Overview",
    type: "contracts",
  },
];

/* ================= RELATED RESOURCES ================= */

const resources = [
  {
    icon: "▤",
    title: "Set Up and Use Alchemize Technologies CPQ",
    description:
      "Create, manage, and track sales quotes more easily and efficiently in Alchemize Technologies.",
    action: "Learn more about CPQ",
    to: "/cpq-setup-guide",
  },
  {
    icon: "$",
    title: "How to Price a Product That Your Sales Team Can Sell",
    description:
      "Here are some tips that you can use to get your team the deal flow they’ll need to hit their numbers.",
    action: "See tips that you can use",
    to: "/pricing-product",
  },
  {
    icon: "↗",
    title: "How to Track Quotes and Close Deals Faster",
    description:
      "Track key buyer activity to gain visibility into how buyers are interacting with your quotes.",
    action: "Read the article",
    to: "/quote-tracking",
  },
];

/* ================= FAQ ================= */

const faqs = [
  [
    "What is CPQ software?",
    "Configure, price, and quote software helps sales teams configure products, apply pricing rules, and generate accurate customer quotes.",
  ],
  [
    "How does Alchemize Technologies CPQ collect payment?",
    "A connected quote can include payment options when the appropriate payment integration and account settings are configured.",
  ],
  [
    "What’s the difference between CPQ and quoting?",
    "Quoting prepares a customer proposal. CPQ additionally helps configure products and apply pricing and approval rules.",
  ],
  [
    "Do Alchemize Technologies' CPQ tools require training?",
    "Training needs depend on the complexity of your product catalog, templates, and approval workflows.",
  ],
  [
    "How does CPQ work with Sales Hub?",
    "A connected CPQ workflow can use customer and deal information from the CRM to help representatives prepare quotes.",
  ],
  [
    "How do I access CPQ?",
    "Contact your account administrator to confirm your Revenue Hub subscription, permissions, and enabled features.",
  ],
  [
    "What makes Alchemize Technologies CPQ popular?",
    "A unified quoting experience can reduce manual work by connecting product configuration, pricing, approvals, and customer information.",
  ],
];

/* ================= POPULAR FEATURES ================= */

const popular = [
  {
    icon: "▤",
    title: "Invoices",
    description:
      "Create professional invoices for you and your customers with embedded payment links.",
    to: "/invoices",
  },
  {
    icon: "◎",
    title: "Payment Links",
    description:
      "Transform your customers' buying experience with natively built, CRM-powered payments.",
    to: "/payment-links",
  },
  {
    icon: "✎",
    title: "Quote Software",
    description:
      "Create and send sales quotes, collect electronic signatures, and receive payments from the same place you manage your deals.",
    to: "/quote-software",
  },
];

/* ================= PREVIEW DATA ================= */

const previewData = {
  closing: {
    title: "Closing Agent",
    subtitle: "AI-assisted quote creation",
    rows: [
      ["Customer", "Northstar Analytics"],
      ["Deal", "Business platform"],
      ["Quote status", "Ready for review"],
    ],
    total: "Generate quote",
  },

  generate: {
    title: "Generate Quote",
    subtitle: "New sales proposal",
    rows: [
      ["Business platform", "$4,800"],
      ["Implementation package", "$1,200"],
      ["Estimated total", "$6,000"],
    ],
    total: "Review proposal",
  },

  products: {
    title: "Product List",
    subtitle: "Product library · 3 items",
    rows: [
      ["Business platform", "$4,800"],
      ["Implementation package", "$1,200"],
      ["Support plan", "$500"],
    ],
    total: "Add product",
  },

  pricing: {
    title: "Price Configuration",
    subtitle: "Configure line-item pricing",
    rows: [
      ["Pricing model", "Flat rate"],
      ["Discount", "10%"],
      ["Approval status", "Ready for review"],
    ],
    total: "Review pricing",
  },

  template: {
    title: "Quotes Custom Code Template",
    subtitle: "Quote template editor",
    rows: [
      ["Cover letter", "Added"],
      ["Product details", "Added"],
      ["Custom module", "Configured"],
    ],
    total: "Preview template",
  },

  contracts: {
    title: "Revenue Hub Contracts Overview",
    subtitle: "Customer contract history",
    rows: [
      ["Initial quote", "Accepted"],
      ["Contract record", "Active"],
      ["Next renewal", "Scheduled"],
    ],
    total: "View contract",
  },
};

/* ================= PREVIEW COMPONENT ================= */

function Preview({ type }) {
  const item = previewData[type];

  return (
    <div className="cpqs-preview">
      <div className="cpqs-window-bar">
        <i />
        <i />
        <i />
        <span>{item.title}</span>
      </div>

      <div className="cpqs-preview-body">
        <small>Illustrative preview</small>

        <h3>{item.subtitle}</h3>

        {item.rows.map(([label, value]) => (
          <div
            className="cpqs-preview-row"
            key={label}
          >
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}

        <span className="cpqs-preview-action">
          {item.total} →
        </span>
      </div>
    </div>
  );
}

/* ================= CTA BUTTONS ================= */

function CTAButtons() {
  return (
    <div className="cpqs-actions">
      <a
        href="#cpqs-contact"
        className="cpqs-btn"
      >
        Get a demo
      </a>

      <Link
        to="/revenue"
        className="cpqs-btn cpqs-outline"
      >
        Start 14-day free trial
      </Link>
    </div>
  );
}

/* ================= MAIN COMPONENT ================= */

function CpqSoftware() {
  const [contrast, setContrast] = useState(false);
  const [preview, setPreview] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [slide, setSlide] = useState(0);

  const dialogRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (
      preview &&
      dialogRef.current &&
      !dialogRef.current.open
    ) {
      dialogRef.current.showModal();
    }
  }, [preview]);

  const renderPreview = (type, label) => (
    <button
      type="button"
      className="cpqs-preview-button"
      onClick={() => setPreview({ type, label })}
      aria-label={`Enlarge ${label}`}
    >
      <Preview type={type} />

      <span>
        {label} · Click to enlarge ⤢
      </span>
    </button>
  );

  return (
    <div
      className={`cpqs-page ${
        contrast ? "cpqs-contrast" : ""
      }`}
    >

      {/* ================= HEADER ================= */}

      <header className="cpqs-header">
        <div className="cpqs-container cpqs-topbar">
          <a href="#cpqs-main">
            Skip to content
          </a>

          <label>
            <select
              aria-label="Select a language"
              defaultValue="English"
            >
              <option>English</option>
            </select>
          </label>

          <label>
            <input
              type="checkbox"
              checked={contrast}
              onChange={(e) =>
                setContrast(e.target.checked)
              }
            />

            High Contrast
          </label>

          <a href="#cpqs-contact">
            Customer Support
          </a>

          <a href="#cpqs-contact">
            Contact Sales
          </a>

          <span>Log in</span>
        </div>

        <nav
          className="cpqs-container cpqs-nav"
          aria-label="Main navigation"
        >
          <Link className="cpqs-logo" to="/">
            Alchemize Technologies
          </Link>

          <div className="cpqs-navlinks">
            <Link to="/customerplatform">About</Link>
            <Link to="/revenue">Products</Link>
            <Link to="/smallbuisness">Solutions</Link>
            <Link to="/revenue">Pricing</Link>

            <a href="#cpqs-resources">
              Resources
            </a>
          </div>

          <CTAButtons />
        </nav>
      </header>

      <main id="cpqs-main">

        {/* ================= ANNOUNCEMENT ================= */}

        <div className="cpqs-announcement">
          Configure, price, and quote from one
          connected revenue platform.
        </div>

        {/* ================= BREADCRUMB ================= */}

        <div className="cpqs-container cpqs-breadcrumb">
          <Link to="/revenue">
            Revenue Hub
          </Link>

          <span>›</span>

          <span>
            Configure, Price, and Quote (CPQ) Software
          </span>
        </div>

        {/* ================= HERO SECTION ================= */}

        <section className="cpqs-hero">
          <div className="cpqs-container cpqs-two-col">
            <div>
              <span className="cpqs-eyebrow">
                REVENUE HUB
              </span>

              <h1>
                Configure, Price, and Quote (CPQ) Software
              </h1>

              <p>
                AI-powered CPQ accelerates the quoting
                process from one unified platform.
              </p>

              <CTAButtons />
            </div>

            {renderPreview("closing", "Closing Agent")}
          </div>
        </section>

        {/* ================= BENEFITS ================= */}

        <section className="cpqs-container cpqs-benefits">
          {benefits.map(([icon, text]) => (
            <article key={text}>
              <span aria-hidden="true">
                {icon}
              </span>

              <h3>{text}</h3>
            </article>
          ))}
        </section>

        {/* ================= INTRODUCTION ================= */}

        <section className="cpqs-intro">
          <div className="cpqs-container cpqs-two-col">
            {renderPreview("generate", "Generate Quote")}

            <div>
              <h2>Close Deals Faster with CPQ</h2>

              <p>
                Legacy CPQ tools burden sales teams with
                manual data entry, creating friction that
                kills deals and momentum. While your reps
                struggle with complex systems, opportunities
                go cold and competitors move in.
              </p>

              <p>
                Alchemize Technologies' CPQ transforms quoting
                from bottleneck to breakthrough. The streamlined
                editor can draft personalized quotes using deal
                context, so your team spends time closing,
                not composing.
              </p>
            </div>
          </div>
        </section>

        {/* ================= REVENUE TEAMS ================= */}

        <section className="cpqs-trust cpqs-container">
          <h3>
            Connect sales, customer success, finance,
            and revenue operations.
          </h3>

          <div>
            {[
              "Sales",
              "Customer Success",
              "Finance",
              "RevOps",
            ].map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
        </section>

        {/* ================= FEATURES ================= */}

        <section className="cpqs-container cpqs-features">
          {features.map((feature, index) => (
            <article
              className={`cpqs-two-col cpqs-feature ${
                index % 2 ? "cpqs-reverse" : ""
              }`}
              key={feature.title}
            >
              <div>
                <h2>{feature.title}</h2>

                {feature.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              {renderPreview(
                feature.type,
                feature.label
              )}
            </article>
          ))}
        </section>

        {/* ================= CONTACT ================= */}

        <section
          id="cpqs-contact"
          className="cpqs-contact"
        >
          <div className="cpqs-container">
            <h2>
              Have questions? Give us a call and
              we'll walk you through it.
            </h2>

            <p>
              Contact details and demo booking will
              be available when your support channel
              is configured.
            </p>
          </div>
        </section>

        {/* ================= RELATED RESOURCES ================= */}

        <section
          id="cpqs-resources"
          className="cpqs-resources"
        >
          <div className="cpqs-container">
            <h2>Related Resources</h2>

            <p className="cpqs-centered">
              If you’re interested in CPQ software,
              these related resources may help.
            </p>

            <div className="cpqs-grid">
              {resources.map((item) => (
                <Link
                  to={item.to}
                  key={item.title}
                  className="cpqs-card"
                >
                  <div
                    className="cpqs-card-art"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </div>

                  <div className="cpqs-card-body">
                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <strong>
                      {item.action} →
                    </strong>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FAQ ================= */}

        <section className="cpqs-container cpqs-faq">
          <h2>Frequently Asked Questions</h2>

          {faqs.map(([question, answer], index) => (
            <div
              className="cpqs-faq-item"
              key={question}
            >
              <button
                type="button"
                aria-expanded={openFaq === index}
                aria-controls={`cpqs-faq-${index}`}
                onClick={() =>
                  setOpenFaq(
                    openFaq === index ? null : index
                  )
                }
              >
                {question}

                <span aria-hidden="true">
                  {openFaq === index ? "−" : "+"}
                </span>
              </button>

              <div
                id={`cpqs-faq-${index}`}
                hidden={openFaq !== index}
              >
                <p>{answer}</p>
              </div>
            </div>
          ))}
        </section>

        {/* ================= POPULAR FEATURES ================= */}

        <section className="cpqs-popular">
          <div className="cpqs-container">
            <h2>
              Popular Features in Revenue Hub
            </h2>

            <p className="cpqs-centered">
              If you’re interested in CPQ software,
              these related resources may help.
            </p>

            <div className="cpqs-carousel-controls">
              <button
                type="button"
                aria-label="Previous"
                onClick={() =>
                  setSlide(
                    (s) =>
                      (s + popular.length - 1) %
                      popular.length
                  )
                }
              >
                ‹ Previous
              </button>

              <button
                type="button"
                aria-label="Next"
                onClick={() =>
                  setSlide(
                    (s) =>
                      (s + 1) % popular.length
                  )
                }
              >
                Next ›
              </button>
            </div>

            <div className="cpqs-grid">
              {popular
                .map(
                  (_, index) =>
                    popular[
                      (slide + index) % popular.length
                    ]
                )
                .map((item) => (
                  <Link
                    to={item.to}
                    key={item.title}
                    className="cpqs-card cpqs-popular-card"
                  >
                    <span aria-hidden="true">
                      {item.icon}
                    </span>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <strong>
                      Learn more →
                    </strong>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </main>

      {/* ================= COMMON FOOTER ================= */}

      <MarketingFooter />

      {/* ================= ENLARGE POPUP ================= */}

      <dialog
        ref={dialogRef}
        className="cpqs-dialog"
        onClose={() => setPreview(null)}
        aria-label={preview?.label || "Preview"}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            dialogRef.current.close();
          }
        }}
      >
        {preview && (
          <>
            <button
              type="button"
              className="cpqs-close"
              aria-label="Close preview"
              onClick={() =>
                dialogRef.current.close()
              }
            >
              ×
            </button>

            <h2>{preview.label}</h2>

            <Preview type={preview.type} />
          </>
        )}
      </dialog>
    </div>
  );
}

export default CpqSoftware;