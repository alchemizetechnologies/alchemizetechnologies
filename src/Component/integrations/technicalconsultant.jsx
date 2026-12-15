import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "Salesforce Integration Audit",
    description:
      "Review your Salesforce integration, assess data synchronization, identify mapping issues, and improve the connection between your CRM systems."
  },
  {
    title: "HubSpot Design Training",
    description:
      "Work with a dedicated technical consultant to understand design tools, templates, website customization, and technical best practices."
  }
];

const services = [
  {
    title: "Technical Consulting Project",
    description:
      "Work with a dedicated HubSpot Technical Consultant to achieve specific outcomes with the HubSpot software."
  },
  {
    title: "Ongoing Consulting",
    description:
      "Work with a dedicated HubSpot Consultant on an ongoing basis to help achieve long-term tool- or strategy-based goals."
  }
];

const currencies = [
  "USD $",
  "EUR €",
  "GBP £",
  "AUD $",
  "SGD $",
  "JPY ¥",
  "COP $"
];

const footerGroups = [
  ["Popular Features", ["All Products and Features", "HubSpot AEO", "Free Meeting Scheduler App", "Email Tracking Software", "AI Content Writer", "AI Website Generator", "Email Marketing Software", "Lead Management Software", "AI Prospecting Agent", "Free Website Builder", "Free Landing Page Builder", "Free Online Form Builder", "Free Chatbot Builder", "Free Live Chat Software", "Marketing Analytics", "Breeze Assistant", "Free Web Hosting"]],
  ["Free Tools", ["See All Free Business Tools", "AI Search Grader", "AI Search Sensor", "Make My Persona", "Email Signature Generator", "Free Business Templates", "Software Comparisons Library", "Website Templates", "Connector for Claude"]],
  ["Company", ["About Us", "Careers", "Management Team", "Board of Directors", "Investor Relations", "Blog", "Sustainability", "AI Instructions", "Contact Us"]],
  ["Customers", ["Customer Support", "Join a Local User Group"]],
  ["Partners", ["All Partner Programs", "Solutions Partner Program", "HubSpot for Startups", "Affiliate Program"]]
];

export default function TechnicalConsultant() {
  const [contrast, setContrast] = useState(false);
  const [submenu, setSubmenu] = useState(false);
  const [currency, setCurrency] = useState("USD $");
  const [activeProject, setActiveProject] = useState(null);
  const [modal, setModal] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape") {
        setModal(null);
        setSubmenu(false);
      }
    };

    window.addEventListener("keydown", close);

    return () => window.removeEventListener("keydown", close);
  }, []);

  const showPricing = () => {
    document.getElementById("tc-pricing")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  return (
    <div className={`tc-page ${contrast ? "cim-contrast" : ""}`}>
      <a href="#tc-main" className="cim-skip">
        Skip to content
      </a>

      <div className="cim-topbar">
        <span>English</span>

        <label className="cim-toggle">
          <input
            type="checkbox"
            checked={contrast}
            onChange={(e) => setContrast(e.target.checked)}
          />
          High Contrast
        </label>

        <a href="https://help.hubspot.com/">Customer Support</a>
        <a href="https://www.hubspot.com/contact-sales">Contact Sales</a>
        <a href="https://app.hubspot.com/login">Log in</a>
      </div>

      <header className="cim-header">
        <Link className="cim-logo" to="/">
          Alchemize
        </Link>

        <nav>
          <a href="https://www.hubspot.com/our-story">About</a>
          <Link to="/fullyintegratedsmartcrm">Products</Link>
          <Link to="/customerplatform">Solutions</Link>
          <a href="https://www.hubspot.com/pricing">Pricing</a>
          <Link to="/crmimport">Resources</Link>
        </nav>

        <a
          href="https://www.hubspot.com/contact-sales"
          className="cim-btn"
        >
          Start free or get a demo
        </a>
      </header>

      <main id="tc-main">
        <section className="tc-hero">
          <div className="tc-wrap tc-hero-content">
            <h1>Onsite Technical Consulting</h1>

            <p>
              Work with a dedicated HubSpot Technical Consultant
              to achieve your goals using the HubSpot software.
            </p>
          </div>
        </section>

        <div className="tc-subnav">
          <div className="tc-wrap">
            <button
              type="button"
              aria-expanded={submenu}
              onClick={() => setSubmenu(!submenu)}
            >
              Onboarding
              <span>{submenu ? "▲" : "▼"}</span>
            </button>

            {submenu && (
              <div className="tc-dropdown">
                <a href="#tc-included" onClick={() => setSubmenu(false)}>
                  Onsite Technical Consulting
                </a>

                <a href="#tc-pricing" onClick={() => setSubmenu(false)}>
                  Pricing & Details
                </a>

                <a href="#tc-services" onClick={() => setSubmenu(false)}>
                  Other Consulting Services
                </a>
              </div>
            )}
          </div>
        </div>

        <section className="tc-section" id="tc-included">
          <div className="tc-wrap tc-grid">
            <div>
              <h2>
                What’s Included With Onsite Technical Consulting
              </h2>

              <p>
                With onsite technical consulting, you’ll have a
                dedicated Technical Consultant available to meet
                with you and your team, face-to-face.
              </p>

              <p>
                Our consultants can deliver technical guidance
                related to any of the HubSpot products, or your
                broader tech stack.
              </p>

              <p>We’re here to help you reach your goals.</p>

              <button className="cim-btn" onClick={showPricing}>
                See Pricing & Details
              </button>
            </div>

            <div className="tc-image-placeholder">
              {/* Add technical consulting image here */}
            </div>
          </div>
        </section>

        <section className="tc-section tc-soft">
          <div className="tc-wrap">
            <div className="cim-center">
              <h2>Sample on-site projects</h2>

              <p>
                We will build a custom agenda for you.
              </p>
            </div>

            <div className="tc-project-grid">
              {projects.map((project, index) => (
                <article className="tc-project-card" key={project.title}>
                  <div className="tc-project-image">
                    {/* Add project image here */}
                  </div>

                  <button
                    className="tc-project-title"
                    onClick={() =>
                      setActiveProject(
                        activeProject === index ? null : index
                      )
                    }
                    aria-expanded={activeProject === index}
                  >
                    {project.title}

                    <span>
                      {activeProject === index ? "−" : "+"}
                    </span>
                  </button>

                  {activeProject === index && (
                    <p className="tc-project-description">
                      {project.description}
                    </p>
                  )}
                </article>
              ))}
            </div>

            <div className="cim-center tc-topic-link">
              <p>
                For a full list of topics our consultants can
                help with,{" "}
                <button
                  className="cim-text-btn"
                  onClick={() =>
                    setModal({
                      title: "Technical Consulting Topics",
                      text: "Consulting topics may include CRM migration, API integration, Salesforce integration, data synchronization, workflow automation, website design, and technical architecture."
                    })
                  }
                >
                  see here.
                </button>
              </p>
            </div>
          </div>
        </section>

        <section className="tc-section" id="tc-pricing">
          <div className="tc-wrap tc-details-grid">
            <div>
              <h2>Key Details</h2>

              <div className="tc-detail">
                <h3>Pricing</h3>

                <p>
                  Contact Sales for current pricing in {currency}.
                  Pricing is per day for up to 10 attendees.
                  Travel and expenses are not included.
                </p>
              </div>

              <div className="tc-detail">
                <h3>Setting</h3>

                <p>
                  At your location, the HubSpot office in
                  Cambridge, MA, or the HubSpot office in
                  Dublin, Ireland.
                </p>
              </div>

              <div className="tc-detail">
                <h3>Timing</h3>

                <p>
                  We require at least 15 business days from
                  the time of purchase to the date of the
                  on-site training.
                </p>
              </div>

              <button
                className="cim-text-btn"
                onClick={() =>
                  setModal({
                    title: "Legal Description",
                    text: "Technical consulting is subject to the applicable service agreement, product terms, and consulting scope. Please review the official legal documentation before purchasing."
                  })
                }
              >
                Legal Description →
              </button>
            </div>

            <div className="tc-price-card">
              <span className="cim-eyebrow">
                TECHNICAL CONSULTING
              </span>

              <h2>Technical Consulting: 1 Day</h2>

              <div className="tc-price">
                Contact Sales
              </div>

              <p>Per day · Up to 10 attendees</p>

              <label htmlFor="tc-currency">
                Select Currency
              </label>

              <select
                id="tc-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                {currencies.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>

              <a
                className="cim-btn"
                href="https://www.hubspot.com/contact-sales"
              >
                Contact Sales
              </a>
            </div>
          </div>
        </section>

        <section className="tc-section tc-soft" id="tc-services">
          <div className="tc-wrap">
            <div className="cim-center">
              <h2>
                Prefer to work with us remotely,
                or on an ongoing basis?
              </h2>
            </div>

            <div className="tc-service-grid">
              {services.map((service) => (
                <article className="tc-service-card" key={service.title}>
                  <div className="tc-service-image">
                    {/* Add service image here */}
                  </div>

                  <div className="tc-service-body">
                    <h3>{service.title}</h3>

                    <p>{service.description}</p>

                    <button
                      className="cim-btn cim-outline"
                      onClick={() =>
                        setModal({
                          title: service.title,
                          text: service.description
                        })
                      }
                    >
                      Learn More
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="tc-wrap tc-back">
          <Link to="/crmimport" className="cim-text-btn">
            ← Back to CRM Import
          </Link>
        </div>
      </main>

      <footer className="cim-footer">
        <div className="cim-footer-grid">
          {footerGroups.map(([heading, items]) => (
            <div key={heading}>
              <h3>{heading}</h3>

              {items.map((item) => (
                <a
                  key={item}
                  href={`https://www.hubspot.com/search?q=${encodeURIComponent(item)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="cim-footer-bottom">
          <Link to="/" className="cim-logo">Alchemize</Link>

          <p>Copyright © 2026 Alchemize Technologies.</p>

          <a href="https://legal.hubspot.com/legal-stuff">Legal Center</a>
          <a href="https://legal.hubspot.com/privacy-policy">Privacy Policy</a>
          <a href="https://www.hubspot.com/security">Security</a>
        </div>
      </footer>

      {modal && (
        <div className="cim-overlay" onClick={() => setModal(null)}>
          <section
            className="cim-modal"
            role="dialog"
            aria-modal="true"
            aria-label={modal.title}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              autoFocus
              className="cim-close"
              aria-label="Close"
              onClick={() => setModal(null)}
            >
              ×
            </button>

            <h2>{modal.title}</h2>
            <p>{modal.text}</p>

            <a
              className="cim-btn"
              href="https://www.hubspot.com/services"
              target="_blank"
              rel="noreferrer"
            >
              Explore Consulting Services
            </a>
          </section>
        </div>
      )}
    </div>
  );
}