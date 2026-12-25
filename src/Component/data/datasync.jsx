import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

/* ================= BENEFITS ================= */

const benefits = [
  "Keep your tools connected with easy, code-free setup",
  "Sync updates across your tools automatically",
  "Easily monitor and manage your integrations"
];

/* ================= INTEGRATION LOGOS ================= */

const integrations = [
  ["Google Contacts", ""],
  ["Microsoft 365", ""],
  ["Airtable", ""],
  ["NetSuite", ""],
  ["Shopify", ""]
];

/* ================= FEATURES ================= */

const features = [
  {
    title: "Keep tools connected",
    description:
      "Stop juggling disconnected systems that create data gaps and manual work. Set up integrations between HubSpot and your essential tools in minutes, with no coding or technical expertise required. Your customer data flows seamlessly between platforms, eliminating the silos that slow down your teams.",
    image: "",
    label: "App Integrations",
    reverse: false
  },
  {
    title: "Sync updates automatically",
    description:
      "Keep your customer data consistent across all your tools without manual exports or imports. When a contact updates their information or a deal changes stage, those updates sync automatically across your connected systems. Your teams - and your AI - always have the information they need, wherever they need it.",
    image: "",
    label: "Auto Sync",
    reverse: true
  },
  {
    title: "Easily manage integrations",
    description:
      "Stay confident that your data is flowing correctly with clear visibility into all your syncs. Easily see which records are syncing successfully, identify any issues before they impact your work, and resolve problems with guided troubleshooting. Your integrations work reliably in the background while you focus on growth.",
    image: "",
    label: "App Summary",
    reverse: false
  }
];

/* ================= RELATED RESOURCES ================= */

const resources = [
  {
    title: "What is Data Sync?",
    description:
      "Learn more about setting up data sync in HubSpot.",
    action: "Read the data sync article",
    image: "",
    path: "/whatdatasync"
  },
  {
    title: "Integration Library",
    description:
      "Check out our complete library of data sync integrations.",
    action: "View data sync integrations",
    image: "",
    path: "/app-marketplace"
  },
  {
    title: "Data Hub Training",
    description:
      "Watch how Data Hub combines and enhances your data to make it more actionable.",
    action: "Start the Data Hub lesson",
    image: "",
    path: "/datatraining"
  }
];

/* ================= FAQ ================= */

const faqs = [
  [
    "What data can I sync between HubSpot and other apps?",
    "Depending on the integration, you can synchronize supported customer records such as contacts, companies, deals, products, and other business information between connected applications."
  ],
  [
    "What HubSpot subscription do I need for data sync?",
    "Data sync availability depends on the integration and your subscription. Advanced field mappings and additional functionality may require a paid plan."
  ],
  [
    "Can I control which data sync between apps?",
    "Supported integrations allow you to configure synchronization direction, filters, field mappings, and the records that should be synchronized."
  ],
  [
    "Which apps can I connect with data sync?",
    "Data sync supports a range of business applications, including Google Contacts, Microsoft 365, Airtable, NetSuite, and Shopify. Available capabilities depend on each integration."
  ],
  [
    "Do I need coding skills to set up data sync?",
    "No. Supported data sync integrations provide a code-free setup experience that helps you connect applications and configure synchronization rules."
  ]
];

/* ================= POPULAR FEATURES ================= */

const popularFeatures = [
  [
    "Data Quality Software",
    "Keep data clean with data quality software that does the heavy lifting for you.",
    null
  ],
  [
    "Datasets",
    "Curate data into collections to save your ops team time and enable easy reporting.",
    null
  ],
  [
    "Programmable Automation",
    "Create custom programmable automation using JavaScript for every business process.",
    null
  ]
];

/* ================= IMAGE COMPONENT ================= */

function SyncImage({
  src = "",
  label,
  className = ""
}) {
  return (
    <div className={`ds-image ${className}`}>
      {src ? (
        <img src={src} alt={label} />
      ) : (
        <div
          className="ds-placeholder"
          role="img"
          aria-label={label}
        >
          {/* Add your image here */}
        </div>
      )}
    </div>
  );
}

/* ================= MAIN COMPONENT ================= */

export default function DataSync() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [slide, setSlide] = useState(0);
  const [visible, setVisible] = useState(3);
  const [modal, setModal] = useState(null);
  const [contrast, setContrast] = useState(false);
  const [language, setLanguage] = useState("English");

  /* ================= SCROLL TO TOP ================= */

  useEffect(() => {
    window.scrollTo(0, 0);

    const resize = () => {
      setVisible(
        window.innerWidth < 600
          ? 1
          : window.innerWidth < 900
          ? 2
          : 3
      );

      setSlide(0);
    };

    resize();

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  /* ================= CLOSE MODAL ================= */

  useEffect(() => {
    if (!modal) return;

    const handleEscape = event => {
      if (event.key === "Escape") {
        setModal(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [modal]);

  /* ================= MODAL FUNCTIONS ================= */

  const unavailable = title => {
    setModal({
      title,
      text: "This destination has not been connected yet."
    });
  };

  const preview = (title, image = "") => {
    setModal({
      title,
      image,
      preview: true
    });
  };

  /* ================= CAROUSEL FUNCTIONS ================= */

  const previousSlide = () => {
    setSlide(previous =>
      previous === 0
        ? popularFeatures.length - 1
        : previous - 1
    );
  };

  const nextSlide = () => {
    setSlide(previous =>
      (previous + 1) % popularFeatures.length
    );
  };

  const displayedFeatures = Array.from(
    { length: visible },
    (_, index) =>
      popularFeatures[
        (slide + index) % popularFeatures.length
      ]
  );

  /* ================= COMMON BUTTON ================= */

  const freeButton = (
    <button
      type="button"
      className="ds-btn ds-primary"
      onClick={() => window.location.assign("/signup")}
    >
      Get started free
    </button>
  );

  return (
    <div
      className={`ds-page ${
        contrast ? "ds-contrast" : ""
      }`}
    >
      <a className="ds-skip" href="#ds-main">
        Skip to content
      </a>

      {/* ================= HEADER ================= */}

      <header className="ds-header">

        <div className="ds-wrap ds-topbar">

          <select
            aria-label="Select a language"
            value={language}
            onChange={event => {
              setLanguage(event.target.value);

              if (event.target.value !== "English") {
                setModal({
                  title: "Language selection",
                  text:
                    "Translation is not available yet. This page currently displays English content."
                });
              }
            }}
          >
            <option>English</option>
            <option>Deutsch</option>
            <option>Español</option>
            <option>Français</option>
            <option>Português</option>
            <option>日本語</option>
          </select>

          <button
            type="button"
            aria-pressed={contrast}
            onClick={() =>
              setContrast(previous => !previous)
            }
          >
            High Contrast
          </button>

          <button
            type="button"
            onClick={() =>
              unavailable("Customer Support")
            }
          >
            Customer Support
          </button>

          <button
            type="button"
            onClick={() =>
              unavailable("Contact Sales")
            }
          >
            Contact Sales
          </button>

          <button
            type="button"
            onClick={() => unavailable("Log in")}
          >
            Log in
          </button>

        </div>

        {/* ================= MAIN NAVIGATION ================= */}

        <nav className="ds-wrap ds-nav">

          <Link to="/" className="ds-logo">
            Alchemize
          </Link>

          <button
            type="button"
            onClick={() => unavailable("About")}
          >
            About
          </button>

          <Link to="/fullyintegratedsmartcrm">
            Products
          </Link>

          <Link to="/customerplatform">
            Solutions
          </Link>

          <button
            type="button"
            onClick={() => unavailable("Pricing")}
          >
            Pricing
          </button>

          <a href="#ds-resources">
            Resources
          </a>

          <div className="ds-nav-actions">
            {freeButton}
          </div>

        </nav>

      </header>

      <main id="ds-main">

        {/* ================= BREADCRUMB ================= */}

        <nav
          className="ds-wrap ds-breadcrumb"
          aria-label="Breadcrumb"
        >
          <Link to="/data">Data Hub</Link>

          <span aria-hidden="true">›</span>

          <span>Data Sync</span>
        </nav>

        {/* ================= HERO SECTION ================= */}

        <section className="ds-hero">

          <div className="ds-wrap ds-grid">

            <div className="ds-hero-content">

              <p className="ds-eyebrow">
                Data Sync
              </p>

              <h1>Data Sync</h1>

              <p>
                Connect your favorite business tools and
                keep all your customer information updated
                everywhere, automatically.
              </p>

              <div className="ds-actions">
                {freeButton}
              </div>

            </div>

            <SyncImage
              className="ds-hero-image"
              label="Data Sync dashboard"
            />

          </div>

        </section>

        {/* ================= BENEFITS ================= */}

        <section className="ds-wrap ds-benefits">

          {benefits.map(text => (
            <div className="ds-benefit" key={text}>

              <span
                className="ds-check"
                aria-hidden="true"
              >
                ✓
              </span>

              <p>{text}</p>

            </div>
          ))}

        </section>

        {/* ================= INTRODUCTION ================= */}

        <section className="ds-section ds-soft">

          <div className="ds-wrap ds-grid">

            <div className="ds-visual">

              <SyncImage
                className="ds-feature-image"
                label="Connect your business applications"
              />

              <button
                type="button"
                className="ds-text-btn"
                onClick={() =>
                  preview("Connect your business applications")
                }
              >
                Click to enlarge ↗
              </button>

            </div>

            <div className="ds-copy">

              <h2>
                Connect your apps. Empower your business.
              </h2>

              <p>
                As businesses grow, so does complexity.
                Teams get their own tools, information gets
                scattered, disconnect ensues – and your
                customers suffer.
              </p>

              <p>
                Data sync makes it simple for all your
                business tools to work together. Connect
                your apps and keep information updated
                automatically across your entire business —
                no technical expertise required.
              </p>

              <p>
                Create connections between your favorite
                apps, all in a simple, code-free experience.
                Your teams will stay aligned with accurate
                information, and you'll have an efficient,
                adaptable business that delivers a
                friction-free customer experience.
              </p>

            </div>

          </div>

        </section>

        {/* ================= INTEGRATION LOGOS ================= */}

        <section className="ds-integrations">

          <div className="ds-wrap">

            <h3>
              Data sync powers over 100 integrations,
              including:
            </h3>

            <div className="ds-logo-grid">

              {integrations.map(([name, image]) => (

                <div
                  className="ds-integration-logo"
                  key={name}
                >
                  {image ? (
                    <img src={image} alt={name} />
                  ) : (
                    <span>{name}</span>
                  )}
                </div>

              ))}

            </div>

          </div>

        </section>

        {/* ================= FEATURES ================= */}

        {features.map((feature, index) => (

          <section
            className={`ds-section ${
              index % 2 ? "ds-soft" : ""
            }`}
            key={feature.title}
          >

            <div
              className={`ds-wrap ds-grid ${
                feature.reverse ? "ds-reverse" : ""
              }`}
            >

              <div className="ds-copy">

                <h2>{feature.title}</h2>

                <p>{feature.description}</p>

              </div>

              <div className="ds-visual">

                <SyncImage
                  src={feature.image}
                  className="ds-feature-image"
                  label={feature.label}
                />

                <button
                  type="button"
                  className="ds-text-btn"
                  onClick={() =>
                    preview(
                      feature.label,
                      feature.image
                    )
                  }
                >
                  Click to enlarge ↗
                </button>

              </div>

            </div>

          </section>

        ))}

        {/* ================= CONTACT SECTION ================= */}

        <section className="ds-section ds-dark">

          <div className="ds-wrap ds-center">

            <h2>
              Have questions? Give us a call and we'll
              walk you through it.
            </h2>

            <a
              href="tel:+18884827768"
              className="ds-phone"
            >
              +1 888 482 7768
            </a>

          </div>

        </section>

        {/* ================= RELATED RESOURCES ================= */}

        <section
          className="ds-section"
          id="ds-resources"
        >

          <div className="ds-wrap">

            <div className="ds-heading">

              <h2>Related Resources</h2>

              <p>
                If you’re interested in data sync, these
                related resources may help.
              </p>

            </div>

            <div className="ds-three">

              {resources.map(resource => (

                <article
                  className="ds-card"
                  key={resource.title}
                >

                  {resource.path ? (

                    <Link
                      to={resource.path}
                      aria-label={resource.title}
                    >
                      <SyncImage
                        className="ds-resource-image"
                        src={resource.image}
                        label={resource.title}
                      />
                    </Link>

                  ) : (

                    <SyncImage
                      className="ds-resource-image"
                      src={resource.image}
                      label={resource.title}
                    />

                  )}

                  <div className="ds-card-body">

                    <h3>

                      {resource.path ? (

                        <Link to={resource.path}>
                          {resource.title}
                        </Link>

                      ) : (

                        <button
                          type="button"
                          className="ds-title-btn"
                          onClick={() =>
                            unavailable(resource.title)
                          }
                        >
                          {resource.title}
                        </button>

                      )}

                    </h3>

                    <p>{resource.description}</p>

                    {resource.path ? (

                      <Link
                        className="ds-text-btn"
                        to={resource.path}
                      >
                        {resource.action} →
                      </Link>

                    ) : (

                      <button
                        type="button"
                        className="ds-text-btn"
                        onClick={() =>
                          unavailable(resource.title)
                        }
                      >
                        {resource.action} →
                      </button>

                    )}

                  </div>

                </article>

              ))}

            </div>

          </div>

        </section>

        {/* ================= FAQ SECTION ================= */}

        <section className="ds-section ds-soft">

          <div className="ds-wrap">

            <div className="ds-heading">
              <h2>Frequently Asked Questions</h2>
            </div>

            <div className="ds-faq">

              {faqs.map(
                ([question, answer], index) => (

                  <article
                    className="ds-faq-item"
                    key={question}
                  >

                    <button
                      type="button"
                      aria-expanded={activeFaq === index}
                      aria-controls={`ds-answer-${index}`}
                      onClick={() =>
                        setActiveFaq(previous =>
                          previous === index
                            ? null
                            : index
                        )
                      }
                    >

                      {question}

                      <span aria-hidden="true">
                        {activeFaq === index ? "−" : "+"}
                      </span>

                    </button>

                    <div
                      id={`ds-answer-${index}`}
                      hidden={activeFaq !== index}
                    >
                      <p>{answer}</p>
                    </div>

                  </article>

                )
              )}

            </div>

          </div>

        </section>

        {/* ================= POPULAR FEATURES ================= */}

        <section className="ds-section">

          <div className="ds-wrap">

            <div className="ds-heading">

              <h2>Popular Features in Data Hub</h2>

              <p>
                Data sync is available in Data Hub.
                Explore additional Data Hub features below.
              </p>

            </div>

            <div className="ds-controls">

              <button
                type="button"
                aria-label="Previous features"
                onClick={previousSlide}
              >
                ← Previous
              </button>

              <button
                type="button"
                aria-label="Next features"
                onClick={nextSlide}
              >
                Next →
              </button>

            </div>

            <div
              className="ds-popular-grid"
              style={{
                gridTemplateColumns:
                  `repeat(${visible}, minmax(0, 1fr))`
              }}
            >

              {displayedFeatures.map(
                ([title, description, path]) => (

                  path ? (

                    <Link
                      key={title}
                      className="ds-card ds-popular"
                      to={path}
                    >

                      <h3>{title}</h3>

                      <p>{description}</p>

                      <strong>Learn more →</strong>

                    </Link>

                  ) : (

                    <button
                      type="button"
                      className="ds-card ds-popular"
                      key={title}
                      onClick={() => unavailable(title)}
                    >

                      <h3>{title}</h3>

                      <p>{description}</p>

                      <strong>Learn more →</strong>

                    </button>

                  )

                )
              )}

            </div>

            {/* ================= CAROUSEL DOTS ================= */}

            <div className="ds-dots">

              {popularFeatures.map((feature, index) => (

                <button
                  type="button"
                  key={feature[0]}
                  className={
                    slide === index
                      ? "ds-dot ds-dot-active"
                      : "ds-dot"
                  }
                  aria-label={`Show feature ${index + 1}`}
                  aria-current={slide === index}
                  onClick={() => setSlide(index)}
                />

              ))}

            </div>

          </div>

        </section>

        {/* ================= BACK BUTTONS ================= */}

        <section className="ds-bottom">

          <div className="ds-wrap ds-center ds-back-links">

            <Link
              className="ds-btn ds-secondary"
              to="/fullyintegratedsmartcrm"
            >
              ← Back to Smart CRM
            </Link>

            <Link
              className="ds-btn ds-secondary"
              to="/data"
            >
              Back to Data Hub →
            </Link>

          </div>

        </section>

      </main>

      {/* ================= COMMON FOOTER ================= */}

      <MarketingFooter />

      {/* ================= MODAL ================= */}

      {modal && (

        <div
          className="ds-overlay"
          onClick={() => setModal(null)}
        >

          <section
            className={`ds-modal ${
              modal.preview ? "ds-modal-large" : ""
            }`}
            role="dialog"
            aria-modal="true"
            aria-label={modal.title}
            onClick={event => event.stopPropagation()}
          >

            <button
              type="button"
              className="ds-close"
              aria-label="Close modal"
              autoFocus
              onClick={() => setModal(null)}
            >
              ×
            </button>

            <h2>{modal.title}</h2>

            {modal.preview ? (

              <>
                <SyncImage
                  src={modal.image}
                  className="ds-modal-image"
                  label={modal.title}
                />

                {!modal.image && (
                  <p>Image placeholder</p>
                )}
              </>

            ) : (

              <p>{modal.text}</p>

            )}

            <button
              type="button"
              className="ds-btn ds-primary"
              onClick={() => setModal(null)}
            >
              Close
            </button>

          </section>

        </div>

      )}

    </div>
  );
}