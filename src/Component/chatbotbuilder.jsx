
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const signupUrl = "https://app.hubspot.com/signup";

/* ================= IMAGE PATHS ================= */

const images = { hero: "", overview: "", customize: "", personalize: "", support: "", liveChat: "", topBots: "", createBot: "" };

/* ================= FEATURE DATA ================= */

const features = [
  {
    "title": "Use chatbots to connect with website visitors at scale.",
    "description": "Your website visitors, prospects, and customers expect to connect with you in real time via live chat on your website. But for most companies, supporting one-to-one conversations at scale can be a challenge.\n\nWith HubSpot’s free chatbot builder software, you can easily create messenger bots that help you qualify leads, book meetings, provide answers to common customer support questions, and more — so your team has more time to focus on the conversations that demand the most attention.",
    "image": images.overview,
    "imageTitle": "Chatbot modal example"
  },
  {
    "title": "Easily create and customize chatbots.",
    "description": "HubSpot’s templates and intuitive chatbot builder make it easy to get started, no coding skills required. Choose a template based on your bot’s goal. Then, use the visual editor to customize the conversation to match your brand, and add your own unique questions and copy.",
    "image": images.customize,
    "imageTitle": "Chatflow builder qualifying lead"
  },
  {
    "title": "Give your chatbots a human touch.",
    "description": "HubSpot’s free chatbot software is seamlessly integrated with your Smart CRM, so your bots can deliver friendly, personalized messages based on existing contact data. And any information collected by your chatbots will also get synced back to your CRM, giving you a complete view of every engagement.",
    "image": images.personalize,
    "imageTitle": "Chatbot personalization"
  },
  {
    "title": "Lighten the load for your customer support team.",
    "description": "Configure your HubSpot chatbot to handle the bulk of your customer questions. Then, it can hand the conversation over to a live agent once qualified. You can also automate tasks such as creating support tickets, adding users to lists and workflows, and more.",
    "image": images.support,
    "imageTitle": "Ticket pipeline overview bot created ticket"
  }
];

/* ================= RELATED RESOURCES ================= */

const resources = [
  {
    "title": "What Is Live Chat?",
    "description": "Read our blog post to learn all about what live chat is and why your customers need it.",
    "linkText": "Read the blog on live chat",
    "image": images.liveChat,
    "path": "/livechat"
  },
  {
    "title": "The Top Chatbots for Marketers",
    "description": "Discover the top 14 chatbots for marketers and what makes them unique.",
    "linkText": "Read the blog article",
    "image": images.topBots,
    "path": "/chatbotmarketers"
  },
  {
    "title": "Create a Bot",
    "description": "Read the knowledge base article to learn how to create a chatflow with a bot to answer your visitors’ questions.",
    "linkText": "Get started with a chatbot",
    "image": images.createBot,
    "path": "/createbot"
  }
];

/* ================= FAQ DATA ================= */

const faqs = [
  {
    "question": "What is a chatbot builder?",
    "answer": "A chatbot builder is a tool for creating automated conversations that answer questions, collect information, and route visitors to the appropriate team."
  },
  {
    "question": "How much does HubSpot's chatbot builder cost?",
    "answer": "Free and premium features are available. Advanced automation may require a paid subscription."
  },
  {
    "question": "What makes HubSpot's chatbot builder popular?",
    "answer": "Its visual editor, templates, CRM integration, and automated lead qualification make it easy to build conversations without coding."
  },
  {
    "question": "How can a chatbot builder help my business?",
    "answer": "Chatbots can answer common questions, qualify leads, book meetings, and route complex requests to human agents."
  },
  {
    "question": "How much time does it take to implement the chatbot builder?",
    "answer": "Setup time depends on the number of conversation flows, integrations, and testing requirements. A basic template can help you get started quickly."
  },
  {
    "question": "Can HubSpot chatbot simulate conversations?",
    "answer": "A chatbot can guide visitors through configured conversation flows. Test your chatflow before publishing to verify that responses and routing work as expected."
  }
];

/* ================= POPULAR FEATURES ================= */

const popularFeatures = [
  {
    "title": "Free Live Chat Software",
    "description": "Connect with website visitors in real time to convert leads, close deals, and provide support",
    "path": ""
  },
  {
    "title": "Contact Management Software",
    "description": "Keep your CRM records up to date with ease. Add contacts and log activity with a single click.",
    "path": "/contactmanagement"
  },
  {
    "title": "Free Pipeline Management Software",
    "description": "Visualize your entire sales cycle in an easy-to-follow pipeline to prioritize leads and close more deals.",
    "path": "/deals"
  },
  {
    "title": "Help Desk Software",
    "description": "Manage customer requests in one connected workspace.",
    "path": "/helpdesk"
  },
  {
    "title": "Free Meeting Scheduler App",
    "description": "Let prospects book meetings with your team.",
    "path": "/free-meeting-scheduler"
  },
  {
    "title": "AI Content Writer",
    "description": "Generate engaging content with AI.",
    "path": "/aicontentwriter"
  }
];

/* ================= FOOTER DATA ================= */

const footerGroups = [
  {
    title: "Popular Features",
    items: [
      ["All Products and Features", "/fullyintegratedsmartcrm"],
      ["HubSpot AEO", "/aeo"],
      ["Free Meeting Scheduler App", "/free-meeting-scheduler"],
      ["Email Tracking Software", "/free-email-tracking"],
      ["AI Content Writer", "/aicontentwriter"],
      ["AI Website Generator", ""],
      ["Email Marketing Software", ""],
      ["Lead Management Software", "/lead-management"],
      ["AI Prospecting Agent", "/prospecting-agent"],
      ["Free Website Builder", ""],
      ["Free Landing Page Builder", ""],
      ["Free Online Form Builder", ""],
      ["Free Chatbot Builder", "/chatbotbuilder"],
      ["Free Live Chat Software", ""],
      ["Marketing Analytics", "/marketing-analytics"],
      ["Breeze Assistant", "/alchemize-assistant"],
      ["Free Web Hosting", ""],
    ],
  },
  {
    title: "Free Tools",
    items: [
      ["See All Free Business Tools", ""],
      ["AI Search Grader", ""],
      ["AI Search Sensor", ""],
      ["Make My Persona", ""],
      ["Email Signature Generator", ""],
      ["Free Business Templates", ""],
      ["Software Comparisons Library", ""],
      ["Website Templates", ""],
      ["Connector for Claude", ""],
    ],
  },
  {
    title: "Company",
    items: [
      ["About Us", ""],
      ["Careers", ""],
      ["Management Team", ""],
      ["Board of Directors", ""],
      ["Investor Relations", ""],
      ["Blog", ""],
      ["Sustainability", ""],
      ["Contact Us", ""],
    ],
  },
  {
    title: "Customers",
    items: [
      ["Customer Support", ""],
      ["Join a Local User Group", ""],
    ],
  },
  {
    title: "Partners",
    items: [
      ["All Partner Programs", ""],
      ["Solutions Partner Program", ""],
      ["Technology Partner Program", ""],
      ["HubSpot for Startups", ""],
      ["Affiliate Program", ""],
    ],
  },
];

/* ================= IMAGE COMPONENT ================= */

function ChatbotImage({
  src,
  label,
  className = "",
}) {
  return (
    <div className={`cb-image-box ${className}`}>
      {src ? (
        <img src={src} alt={label} loading="lazy" />
      ) : (
        <div
          className="cb-image-placeholder"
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

export default function ChatbotBuilder() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [slide, setSlide] = useState(0);
  const [visible, setVisible] = useState(3);
  const [modal, setModal] = useState(null);
  const [highContrast, setHighContrast] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const handleResize = () => {
      setVisible(
        window.innerWidth <= 600
          ? 1
          : window.innerWidth <= 900
          ? 2
          : 3
      );

      setSlide(0);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () =>
      window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setModal(null);
        setActiveMenu(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () =>
      window.removeEventListener("keydown", handleEscape);
  }, []);

  const maxSlide = Math.max(
    0,
    popularFeatures.length - visible
  );

  const nextSlide = () => {
    setSlide((previous) =>
      previous >= maxSlide ? 0 : previous + 1
    );
  };

  const previousSlide = () => {
    setSlide((previous) =>
      previous === 0 ? maxSlide : previous - 1
    );
  };

  const showNotice = (title) => {
    setModal({
      title,
      message:
        "This destination has not been connected yet.",
    });
  };

  const showImage = (feature) => {
    setModal({
      title: feature.imageTitle,
      image: feature.image,
      isImage: true,
    });
  };

  const toggleFaq = (index) => {
    setActiveFaq((previous) =>
      previous === index ? null : index
    );
  };

  return (
    <main
      className={`cb-page ${
        highContrast ? "cb-high-contrast" : ""
      }`}
    >
      <a
        href="#cb-main-content"
        className="cb-skip-link"
      >
        Skip to content
      </a>

      {/* ================= TOP HEADER ================= */}

      <div className="cb-topbar">
        <div className="cb-container cb-topbar-inner">
          <div className="cb-top-left">
            <div className="cb-menu-wrapper">
              <button
                type="button"
                onClick={() =>
                  setActiveMenu(
                    activeMenu === "language"
                      ? null
                      : "language"
                  )
                }
              >
                ◎ English ▾
              </button>

              {activeMenu === "language" && (
                <div className="cb-dropdown">
                  <button
                    type="button"
                    onClick={() => setActiveMenu(null)}
                  >
                    English ✓
                  </button>
                </div>
              )}
            </div>

            <label className="cb-contrast">
              <input
                type="checkbox"
                checked={highContrast}
                onChange={(e) =>
                  setHighContrast(e.target.checked)
                }
              />
              High Contrast
            </label>
          </div>

          <div className="cb-top-right">
            <a href="https://help.hubspot.com/">
              Customer Support
            </a>

            <a href="tel:+18884827768">
              Contact Sales
            </a>

            <a href="https://app.hubspot.com/login">
              Log in
            </a>

            <button
              type="button"
              onClick={() => showNotice("About")}
            >
              About
            </button>
          </div>
        </div>
      </div>

      {/* ================= NAVBAR ================= */}

      <header className="cb-navbar">
        <div className="cb-container cb-nav-inner">
          <Link to="/" className="cb-brand">
            HubSp<span>o</span>t
          </Link>

          <nav className="cb-nav-links">
            <div className="cb-menu-wrapper">
              <button
                type="button"
                aria-expanded={activeMenu === "products"}
                onClick={() =>
                  setActiveMenu(
                    activeMenu === "products"
                      ? null
                      : "products"
                  )
                }
              >
                Products ▾
              </button>

              {activeMenu === "products" && (
                <div className="cb-dropdown">
                  <Link to="/marketing">
                    Marketing Hub
                  </Link>

                  <Link to="/sales">Sales Hub</Link>

                  <Link to="/service">Service Hub</Link>

                  <Link to="/content">Content Hub</Link>

                  <Link to="/data">Data Hub</Link>

                  <Link to="/fullyintegratedsmartcrm">
                    Smart CRM
                  </Link>
                </div>
              )}
            </div>

            <div className="cb-menu-wrapper">
              <button
                type="button"
                aria-expanded={activeMenu === "solutions"}
                onClick={() =>
                  setActiveMenu(
                    activeMenu === "solutions"
                      ? null
                      : "solutions"
                  )
                }
              >
                Solutions ▾
              </button>

              {activeMenu === "solutions" && (
                <div className="cb-dropdown">
                  <Link to="/smallbuisness">
                    Small Businesses
                  </Link>

                  <Link to="/customerplatform">
                    Customer Platform
                  </Link>

                  <Link to="/app-marketplace">
                    App Marketplace
                  </Link>
                </div>
              )}
            </div>

            <a href="https://www.hubspot.com/pricing">
              Pricing
            </a>

            <div className="cb-menu-wrapper">
              <button
                type="button"
                aria-expanded={activeMenu === "resources"}
                onClick={() =>
                  setActiveMenu(
                    activeMenu === "resources"
                      ? null
                      : "resources"
                  )
                }
              >
                Resources ▾
              </button>

              {activeMenu === "resources" && (
                <div className="cb-dropdown">
                  <a href="https://academy.hubspot.com/">
                    HubSpot Academy
                  </a>

                  <a href="https://www.hubspot.com/resources">
                    Free Resources
                  </a>

                  <a href="#cb-faq" onClick={() => setActiveMenu(null)}>
                    FAQs
                  </a>
                </div>
              )}
            </div>
          </nav>

          <a
            href={signupUrl}
            className="cb-btn cb-nav-btn"
          >
            Get started free
          </a>
        </div>
      </header>

      {/* ================= BREADCRUMB ================= */}

      <nav
        className="cb-container cb-breadcrumb"
        aria-label="Breadcrumb"
        id="cb-main-content"
      >
        <Link to="/fullyintegratedsmartcrm">
          All Products
        </Link>

        <span>›</span>

        <span>Chatbot Builder Software</span>
      </nav>

      {/* ================= HERO ================= */}

      <section className="cb-hero">
        <div className="cb-container cb-hero-grid">
          <div className="cb-hero-content">
            <p className="cb-eyebrow">
              HubSpot Customer Platform
            </p>

            <h1>
              Free Chatbot Builder Software{" "}
              <span className="cb-free-badge">
                Free
              </span>
            </h1>

            <p className="cb-hero-description">
              Qualify leads, book meetings, provide customer support, and scale your one-to-one conversations — all with chatbots.
            </p>

            <a href={signupUrl} className="cb-btn">
              Get started free
            </a>

            <small className="cb-note">
              No credit card required. Free and premium
              features available.
            </small>
          </div>

          <ChatbotImage
            src={images.hero}
            label="Chatbot builder overview"
            className="cb-hero-image"
          />
        </div>
      </section>

      {/* ================= BENEFITS ================= */}

      <section className="cb-benefits">
        <div className="cb-container cb-benefits-grid">
          <article>
            <span className="cb-check">✓</span>
            <p>
              Create chatbot sequences without any coding
            </p>
          </article>

          <article>
            <span className="cb-check">✓</span>
            <p>
              Qualify leads and trigger email campaigns after chatbot interactions
            </p>
          </article>

          <article>
            <span className="cb-check">✓</span>
            <p>
              Personalize chatbot replies with contact data pulled from your HubSpot Smart CRM
            </p>
          </article>
        </div>
      </section>

      {/* ================= FEATURE SECTIONS ================= */}

      {features.map((feature, index) => (
        <section
          key={feature.title}
          className={`cb-section ${
            index % 2 === 0 ? "cb-soft" : ""
          }`}
        >
          <div
            className={`cb-container cb-feature-grid ${
              index % 2 !== 0 ? "cb-reverse" : ""
            }`}
          >
            <div className="cb-feature-content">
              <h2>{feature.title}</h2>

              {feature.description.split("\n\n").map((paragraph, i) => <p key={i}>{paragraph}</p>)}
              {index === 0 && <a href={signupUrl} className="cb-btn">Get started free</a>}
            </div>

            <div className="cb-feature-media">
              <button
                type="button"
                className="cb-image-trigger"
                onClick={() => showImage(feature)}
                aria-label={`Enlarge ${feature.imageTitle}`}
              >
                <ChatbotImage
                  src={feature.image}
                  label={feature.imageTitle}
                  className="cb-feature-image"
                />
              </button>

              <button
                type="button"
                className="cb-enlarge"
                onClick={() => showImage(feature)}
              >
                ⊕ Click to enlarge
              </button>
            </div>
          </div>
        </section>
      ))}

      {/* ================= CONTACT SALES ================= */}

      <section className="cb-call-section">
        <div className="cb-container cb-center">
          <h2>
            Have questions? Give us a call and we'll walk
            you through it.
          </h2>

          <a
            href="tel:+18884827768"
            className="cb-call-button"
          >
            ☎ &nbsp; +1 888 482 7768
          </a>
        </div>
      </section>

      <section className="cb-section cb-enterprise">
        <div className="cb-container cb-center">
          <h2>Looking for enterprise features?</h2>
          <p>HubSpot’s customer platform offers enterprise software for marketing, sales, customer service, content management, and operations. Get premium versions of all our free features — and much more!</p>
          <a className="cb-btn" href="https://www.hubspot.com/products/get-demo">Get a demo</a>
        </div>
      </section>

      {/* ================= RELATED RESOURCES ================= */}

      <section className="cb-section cb-soft">
        <div className="cb-container">
          <div className="cb-center cb-heading">
            <h2>Related Resources</h2>

            <p>
              If you’re interested in the free chatbot builder,
              these related resources may help.
            </p>
          </div>

          <div className="cb-resource-grid">
            {resources.map((resource) => (
              <article
                className="cb-resource-card"
                key={resource.title}
              >
                <ChatbotImage
                  src={resource.image}
                  label={resource.title}
                  className="cb-resource-image"
                />

                <div className="cb-resource-body">
                  <h3><Link to={resource.path}>{resource.title}</Link></h3>

                  <p>{resource.description}</p>

                  {resource.path ? (
                    <Link
                      to={resource.path}
                      className="cb-text-link"
                    >
                      {resource.linkText} →
                    </Link>
                  ) : resource.url ? (
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cb-text-link"
                    >
                      {resource.linkText} →
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="cb-text-link"
                      onClick={() =>
                        showNotice(resource.title)
                      }
                    >
                      {resource.linkText} →
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}

      <section
        className="cb-section cb-faq-section"
        id="cb-faq"
      >
        <div className="cb-container">
          <h2 className="cb-center">
            Frequently Asked Questions
          </h2>

          <div className="cb-faq-list">
            {faqs.map((faq, index) => (
              <article
                key={faq.question}
                className={`cb-faq-item ${
                  activeFaq === index
                    ? "cb-faq-active"
                    : ""
                }`}
              >
                <button
                  type="button"
                  className="cb-faq-question"
                  aria-expanded={activeFaq === index}
                  aria-controls={`cb-answer-${index}`}
                  onClick={() => toggleFaq(index)}
                >
                  <span>{faq.question}</span>

                  <span className="cb-faq-icon">
                    {activeFaq === index ? "−" : "+"}
                  </span>
                </button>

                <div
                  className="cb-faq-answer"
                  id={`cb-answer-${index}`}
                  hidden={activeFaq !== index}
                >
                  <p>{faq.answer}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= POPULAR FEATURES ================= */}

      <section className="cb-section cb-soft">
        <div className="cb-container">
          <div className="cb-center cb-heading">
            <h2>Popular Features</h2>

            <p>
              Premium chatbot builder functionality is available in Marketing Hub, Sales Hub, Service Hub, and Content Hub. Explore additional HubSpot features below.
            </p>
          </div>

          <div className="cb-carousel">
            <button
              type="button"
              className="cb-carousel-arrow"
              onClick={previousSlide}
              aria-label="Previous"
            >
              ‹
            </button>

            <div className="cb-carousel-window">
              <div
                className="cb-carousel-track"
                style={{
                  transform: `translateX(-${
                    (slide * 100) / visible
                  }%)`,
                }}
              >
                {popularFeatures.map((feature) => (
                  <div
                    className="cb-carousel-slide"
                    key={feature.title}
                    style={{
                      flexBasis: `${100 / visible}%`,
                    }}
                  >
                    <article className="cb-popular-card">
                      <div className="cb-popular-icon">
                        ✦
                      </div>

                      <h3>
                        {feature.path ? (
                          <Link to={feature.path}>
                            {feature.title}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            className="cb-title-button"
                            onClick={() =>
                              showNotice(feature.title)
                            }
                          >
                            {feature.title}
                          </button>
                        )}
                      </h3>

                      <p>{feature.description}</p>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="cb-carousel-arrow"
              onClick={nextSlide}
              aria-label="Next"
            >
              ›
            </button>
          </div>

          <div className="cb-carousel-dots">
            {Array.from(
              { length: maxSlide + 1 },
              (_, index) => (
                <button
                  key={index}
                  type="button"
                  className={
                    slide === index ? "cb-dot-active" : ""
                  }
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={slide === index}
                  onClick={() => setSlide(index)}
                />
              )
            )}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="cb-footer">
        <div className="cb-container">
          <div className="cb-footer-grid">
            {footerGroups.map((group) => (
              <div
                className="cb-footer-column"
                key={group.title}
              >
                <h4>{group.title}</h4>

                {group.items.map(([title, path]) =>
                  path ? (
                    <Link key={title} to={path}>
                      {title}
                    </Link>
                  ) : (
                    <button
                      key={title}
                      type="button"
                      onClick={() => showNotice(title)}
                    >
                      {title}
                    </button>
                  )
                )}
              </div>
            ))}
          </div>

          <div className="cb-footer-social">
            {[
              ["Facebook", "https://www.facebook.com/hubspot"],
              ["Instagram", "https://www.instagram.com/hubspot/"],
              ["YouTube", "https://www.youtube.com/@HubSpot"],
              ["Twitter", "https://twitter.com/HubSpot"],
              ["LinkedIn", "https://www.linkedin.com/company/hubspot/"],
              ["Reddit", "https://www.reddit.com/r/hubspot/"],
              ["TikTok", "https://www.tiktok.com/@hubspot"],
            ].map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {name}
              </a>
            ))}
          </div>

          <div className="cb-footer-bottom">
            <Link to="/" className="cb-footer-brand">
              HubSpot
            </Link>

            <p>Copyright © 2026 HubSpot, Inc.</p>

            <div className="cb-legal-links">
              <a href="https://legal.hubspot.com/">
                Legal Center
              </a>

              <a href="https://legal.hubspot.com/privacy-policy">
                Privacy Policy
              </a>

              <a href="https://www.hubspot.com/security">
                Security
              </a>

              <button
                type="button"
                onClick={() =>
                  showNotice("Website Accessibility")
                }
              >
                Website Accessibility
              </button>

              <button
                type="button"
                onClick={() =>
                  showNotice("Manage Cookies")
                }
              >
                Manage Cookies
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* ================= MODAL ================= */}

      {modal && (
        <div
          className="cb-modal-overlay"
          onClick={() => setModal(null)}
        >
          <section
            className="cb-modal"
            role="dialog"
            aria-modal="true"
            aria-label={modal.title}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="cb-modal-close"
              aria-label="Close"
              autoFocus
              onClick={() => setModal(null)}
            >
              ×
            </button>

            <h3>{modal.title}</h3>

            {modal.isImage ? (
              modal.image ? (
                <img
                  src={modal.image}
                  alt={modal.title}
                  className="cb-modal-image"
                />
              ) : (
                <div className="cb-modal-placeholder">
                  Image has not been added yet.
                </div>
              )
            ) : (
              <p>{modal.message}</p>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
