import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

/* ================= BENEFITS ================= */

const benefits = [
  [
    "◷",
    "Save time with automatic reminders for each customer",
  ],
  [
    "↻",
    "Easily update new and existing subscriptions as your business evolves",
  ],
  [
    "↗",
    "Spot expansion opportunities and risk signals",
  ],
];

/* ================= FEATURES ================= */

const features = [
  {
    title: "Create subscriptions and send recurring invoices.",
    text:
      "Start recurring billing quickly and easily with Alchemize Technologies' subscription management software. An accepted quote with recurring line items can create a subscription or contract record, depending on the configured billing workflow. Use a payment link to automatically charge a subscription or send recurring invoices to customers on their billing date.",
    type: "subscriptions",
  },
  {
    title: "Easily create, edit, and manage subscriptions.",
    text:
      "Managing subscriptions is simple and fast. View your recurring billing and edit details like price, quantity, and discounts. Update payment methods, due dates, and contact information with ease. Start, pause, or cancel subscriptions as supported by your billing configuration.",
    type: "retainer",
  },
  {
    title: "Save time through automated payment reminders.",
    text:
      "Missing payments and having to chase down customers for billing information is frustrating and time-consuming. Revenue Hub's automated payment reminders can help reduce manual follow-ups and keep transactions running smoothly.",
    type: "reminders",
  },
  {
    title: "Grow your business with reporting and recurring revenue.",
    text:
      "It's challenging to understand your financial performance without the right tools. Recurring revenue reporting offers valuable insights into your revenue streams, empowering you to make informed decisions that drive business growth.",
    type: "reporting",
  },
];

/* ================= SUBSCRIPTION PREVIEWS ================= */

const previews = {
  hero: {
    title: "Subscription management",
    rows: [
      ["Monthly recurring revenue", "$12,500"],
      ["Active subscriptions", "48"],
      ["Upcoming renewals", "8"],
    ],
    action: "Manage subscriptions",
  },

  subscriptions: {
    title: "Subscriptions",
    rows: [
      ["Monthly retainer", "Active"],
      ["Business platform", "Active"],
      ["Support plan", "Pending"],
    ],
    action: "Create subscription",
  },

  retainer: {
    title: "Monthly retainer service",
    rows: [
      ["Billing frequency", "Monthly"],
      ["Amount", "$1,200"],
      ["Next payment", "Scheduled"],
    ],
    action: "Edit subscription",
  },

  reminders: {
    title: "Payment reminders",
    rows: [
      ["Before due date", "Enabled"],
      ["On due date", "Enabled"],
      ["Overdue invoice", "Enabled"],
    ],
    action: "Reminder settings",
  },

  reporting: {
    title: "Subscriptions reporting",
    rows: [
      ["Recurring revenue", "$12,500"],
      ["New subscriptions", "12"],
      ["Renewals", "8"],
    ],
    action: "View report",
  },
};

/* ================= RELATED RESOURCES ================= */

const resources = [
  {
    icon: "↻",
    title: "Set Up a Recurring Payment",
    text:
      "Learn how subscriptions work and how to collect recurring payments.",
    action: "Read the article",
    to: "/setup-payment-links",
  },
  {
    icon: "$",
    title: "What is a subscription billing model?",
    text:
      "Learn why subscription business models are beneficial for many organizations.",
    action: "Read the blog",
    to: "/billingmodel",
  },
  {
    icon: "▥",
    title: "Best Subscription Billing Software",
    text:
      "Discover the capabilities to look for in subscription billing software for your business.",
    action: "Read the blog",
    to: "/billingsoftware",
  },
];

/* ================= FAQ ================= */

const faqs = [
  [
    "What is subscription management software?",
    "Software that helps businesses manage recurring billing, renewals, payment collection, and subscription records.",
  ],
  [
    "How can I access subscriptions?",
    "Check your account's Revenue Hub subscription, permissions, and billing configuration.",
  ],
  [
    "How much do subscriptions in Alchemize Technologies cost?",
    "Pricing depends on your plan and payment processing arrangements. Check the current Revenue Hub pricing and applicable fees.",
  ],
  [
    "How do I manage my subscriptions?",
    "A subscription management workflow lets you review recurring invoices, customer details, payment methods, and subscription status.",
  ],
  [
    "What makes subscriptions in Alchemize Technologies popular?",
    "Connected CRM and billing workflows can reduce manual work and improve visibility into recurring revenue.",
  ],
  [
    "What currencies can I collect subscriptions in?",
    "Supported currencies depend on your country, payment provider, and account configuration.",
  ],
];

/* ================= POPULAR FEATURES ================= */

const popular = [
  {
    icon: "▤",
    title: "Invoices",
    text:
      "Create professional invoices for you and your customers with embedded payment links.",
    to: "/invoices",
  },
  {
    icon: "◎",
    title: "Payment Links",
    text:
      "Transform your customers' buying experience with CRM-powered payments.",
    to: "/payment-links",
  },
  {
    icon: "✎",
    title: "Quote Software",
    text:
      "Create and send sales quotes, collect electronic signatures, and receive payments from the same place you manage your deals.",
    to: "/quote-software",
  },
];

/* ================= PREVIEW COMPONENT ================= */

function Preview({ type }) {
  const item = previews[type];

  return (
    <div className="sb-preview">
      <div className="sb-window">
        <span>● ● ●</span>

        {item.title}
      </div>

      <div className="sb-preview-body">
        <small>Illustrative preview</small>

        {item.rows.map(([label, value]) => (
          <div
            className="sb-preview-row"
            key={label}
          >
            <span>{label}</span>

            <strong>{value}</strong>
          </div>
        ))}

        {type === "reporting" && (
          <div
            className="sb-bars"
            aria-hidden="true"
          >
            {[40, 58, 51, 75, 66, 95].map(
              (height, i) => (
                <i
                  key={i}
                  style={{
                    height: `${height}%`,
                  }}
                />
              )
            )}
          </div>
        )}

        <span className="sb-preview-action">
          {item.action} →
        </span>
      </div>
    </div>
  );
}

/* ================= MAIN COMPONENT ================= */

export default function SubscriptionBilling() {
  const [contrast, setContrast] = useState(false);

  const [openFaq, setOpenFaq] = useState(null);

  const [slide, setSlide] = useState(0);

  const [modal, setModal] = useState(null);

  const dialog = useRef(null);

  const { hash } = useLocation();

  useEffect(() => {
    if (hash === "#sb-resources") {
      document.getElementById("sb-resources")?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  useEffect(() => {
    if (
      modal &&
      dialog.current &&
      !dialog.current.open
    ) {
      dialog.current.showModal();
    }
  }, [modal]);

  /* ================= ACCOUNT ACCESS ================= */

  const account = () =>
    setModal({
      title: "Account access",
      detail:
        "Login and subscription activation require an authenticated account and billing integration. These are not connected in this frontend preview.",
    });

  /* ================= CTA BUTTONS ================= */

  const actions = () => (
    <div className="sb-actions">
      <button
        type="button"
        className="sb-btn"
        onClick={account}
      >
        Log in to try subscriptions
      </button>

      <Link
        className="sb-btn sb-outline"
        to="/revenue#pricing"
      >
        Get started free
      </Link>
    </div>
  );

  /* ================= CLICK TO ENLARGE ================= */

  const enlarge = (type) => (
    <button
      className="sb-enlarge"
      type="button"
      onClick={() =>
        setModal({
          title: previews[type].title,
          type,
        })
      }
    >
      <Preview type={type} />

      <span>
        {previews[type].title} · Click to enlarge ⤢
      </span>
    </button>
  );

  return (
    <div
      className={`sb-page ${
        contrast ? "sb-contrast" : ""
      }`}
    >

      {/* ================= HEADER ================= */}

      <header className="sb-header">
        <div className="sb-container sb-topbar">
          <a href="#sb-main">
            Skip to content
          </a>

          <select
            aria-label="Select a language"
            defaultValue="English"
          >
            <option>English</option>
          </select>

          <label>
            <input
              type="checkbox"
              checked={contrast}
              onChange={(e) =>
                setContrast(e.target.checked)
              }
            />

            {" "}High Contrast
          </label>

          <a href="#sb-contact">
            Customer Support
          </a>

          <a href="#sb-contact">
            Contact Sales
          </a>

          <button
            type="button"
            className="sb-text-button"
            onClick={account}
          >
            Log in
          </button>
        </div>

        {/* ================= MAIN NAVIGATION ================= */}

        <nav
          className="sb-container sb-nav"
          aria-label="Main navigation"
        >
          <Link
            className="sb-logo"
            to="/"
          >
            Alchemize Technologies
          </Link>

          <div className="sb-navlinks">
            <Link to="/customerplatform">
              About
            </Link>

            <Link to="/revenue">
              Products
            </Link>

            <Link to="/smallbuisness">
              Solutions
            </Link>

            <Link to="/revenue#pricing">
              Pricing
            </Link>

            <a href="#sb-resources">
              Resources
            </a>
          </div>

          {actions()}
        </nav>
      </header>

      <main id="sb-main">

        {/* ================= BREADCRUMB ================= */}

        <div className="sb-container sb-breadcrumb">
          <Link to="/revenue">
            Revenue Hub
          </Link>

          <span>›</span>

          <span>
            Subscription Management
          </span>
        </div>

        {/* ================= HERO SECTION ================= */}

        <section className="sb-hero">
          <div className="sb-container sb-two-col">
            <div>
              <small className="sb-eyebrow">
                REVENUE HUB
              </small>

              <h1>
                Subscription Management
              </h1>

              <p>
                Gain full visibility into your recurring
                revenue with automated subscription
                management and recurring billing from
                Revenue Hub.
              </p>

              {actions()}
            </div>

            {enlarge("hero")}
          </div>
        </section>

        {/* ================= BENEFITS ================= */}

        <section className="sb-container sb-benefits">
          {benefits.map(([icon, text]) => (
            <article key={text}>
              <span aria-hidden="true">
                {icon}
              </span>

              <h3>{text}</h3>
            </article>
          ))}
        </section>

        {/* ================= SUBSCRIPTION FEATURES ================= */}

        <section className="sb-container sb-features">
          {features.map((item, index) => (
            <article
              className={`sb-two-col sb-feature ${
                index % 2 === 0
                  ? "sb-reverse"
                  : ""
              }`}
              key={item.type}
            >
              <div>
                <h2>{item.title}</h2>

                <p>{item.text}</p>
              </div>

              {enlarge(item.type)}
            </article>
          ))}
        </section>

        {/* ================= CONTACT SECTION ================= */}

        <section
          id="sb-contact"
          className="sb-contact"
        >
          <div className="sb-container">
            <h2>
              Have questions? Give us a call and
              we'll walk you through it.
            </h2>

            <p>
              Support contact details will be
              available when your support channel
              is configured.
            </p>
          </div>
        </section>

        {/* ================= CUSTOMER TESTIMONIAL ================= */}

        <section className="sb-testimonial">
          <div className="sb-container">
            <small>
              Illustrative customer story adapted from the supplied reference; not a verified endorsement of Alchemize Technologies
            </small>

            <blockquote>
              “Managing our subscriptions through Alchemize Technologies
              has been a game-changer for our team.
              Now more than ever, we can rely on Alchemize Technologies
              to manage our entire sales process seamlessly.
              With the ability to automate our billings
              subscriptions, our team can focus our time
              on providing our clients with high-quality
              experiences rather than spending daunting
              hours managing our accounting processes
              and chasing down payments. Alchemize Technologies's CRM
              becomes that much more powerful having
              real-time revenue tracking all in one place!”
            </blockquote>

            <strong>
              Shana Steigerwalt
            </strong>

            <p>
              Original reference attribution: Founder/President · Modern Driven Media (not an Alchemize Technologies customer claim)
            </p>
          </div>
        </section>

        {/* ================= RELATED RESOURCES ================= */}

        <section
          id="sb-resources"
          className="sb-resources"
        >
          <div className="sb-container">
            <h2>
              Related Resources
            </h2>

            <p className="sb-centered">
              If you’re interested in subscription
              management, these related resources
              may help.
            </p>

            <div className="sb-grid">
              {resources.map((item) => {
                const content = (
                  <>
                    <div
                      className="sb-card-art"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </div>

                    <div className="sb-card-body">
                      <h3>{item.title}</h3>

                      <p>{item.text}</p>

                      <strong>
                        {item.action} →
                      </strong>
                    </div>
                  </>
                );

                return item.to ? (
                  <Link
                    className="sb-card"
                    key={item.title}
                    to={item.to}
                  >
                    {content}
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="sb-card"
                    key={item.title}
                    onClick={() =>
                      setModal({
                        title: item.title,
                        detail: item.detail,
                      })
                    }
                  >
                    {content}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= FAQ SECTION ================= */}

        <section className="sb-container sb-faq">
          <h2>
            Frequently Asked Questions
          </h2>

          {faqs.map(([question, answer], index) => (
            <div
              className="sb-faq-item"
              key={question}
            >
              <button
                type="button"
                aria-expanded={openFaq === index}
                aria-controls={`sb-faq-${index}`}
                onClick={() =>
                  setOpenFaq(
                    openFaq === index ? null : index
                  )
                }
              >
                {question}

                <span>
                  {openFaq === index ? "−" : "+"}
                </span>
              </button>

              <div
                id={`sb-faq-${index}`}
                hidden={openFaq !== index}
              >
                <p>{answer}</p>
              </div>
            </div>
          ))}
        </section>

        {/* ================= POPULAR FEATURES ================= */}

        <section className="sb-popular">
          <div className="sb-container">
            <h2>
              Popular Features in Revenue Hub
            </h2>

            <p className="sb-centered">
              Subscription management software is
              available in Revenue Hub. Explore
              additional features below.
            </p>

            {/* ================= CAROUSEL BUTTONS ================= */}

            <div className="sb-carousel">
              <button
                type="button"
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

            <div className="sb-grid">
              {popular
                .map(
                  (_, i) =>
                    popular[
                      (slide + i) % popular.length
                    ]
                )
                .map((item) => (
                  <Link
                    to={item.to}
                    key={item.title}
                    className="sb-card sb-popular-card"
                  >
                    <span aria-hidden="true">
                      {item.icon}
                    </span>

                    <h3>{item.title}</h3>

                    <p>{item.text}</p>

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

      {/* ================= POPUP MODAL ================= */}

      <dialog
        ref={dialog}
        className="sb-dialog"
        aria-label={modal?.title || "Details"}
        onClose={() => setModal(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            dialog.current.close();
          }
        }}
      >
        {modal && (
          <>
            <button
              type="button"
              className="sb-close"
              aria-label="Close"
              onClick={() =>
                dialog.current.close()
              }
            >
              ×
            </button>

            <h2>{modal.title}</h2>

            {modal.type ? (
              <Preview type={modal.type} />
            ) : (
              <p>{modal.detail}</p>
            )}
          </>
        )}
      </dialog>
    </div>
  );
}