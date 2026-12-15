import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/* ================= USE CASES DATA ================= */

const useCases = [
  {
    category: "Data Studio",
    connection: true,
    title: "Report on Financial Data",
    description:
      "Create revenue reports using data from external systems without syncing it to the CRM.",
  },
  {
    category: "Data Studio",
    title: "Create a Segment Filtered by Engagement Signals",
    description:
      "Better target your marketing activities to create personalized experiences.",
  },
  {
    category: "Data Studio",
    connection: true,
    title: "Automate Email Campaigns Based on External Data",
    description:
      "Create tailored customer journeys without creating custom properties.",
  },
  {
    category: "Data Studio",
    title: "Import Data from Any Source via Google Sheets",
    description:
      "Unlock data from your sheets and custom apps.",
  },
  {
    category: "Data Studio",
    connection: true,
    title: "Integrate Subscription Data from Recurly",
    description:
      "Drive revenue activity across your business by leveraging subscription data from Recurly.",
  },
  {
    category: "Data Studio",
    title: "Clean and Transform External Data",
    description:
      "Apply data cleaning operations, such as removing extra whitespace or extracting text, to prepare the data for reporting or another activation.",
  },
  {
    category: "Data Studio",
    connection: true,
    title: "Unlock Cloud Storage Data Without Impacting your CRM",
    description:
      "Bring data from your cloud storage apps to Alchemize Technologies -- removing the need for manual work and API calls. Provide data access to sales and marketing teams without inundating your CRM.",
  },
  {
    category: "Data Studio",
    connection: true,
    title: "Combine Your Stripe and Alchemize Technologies Data for Targeted Upsell and Retention",
    description:
      "Bring subscription data from Stripe into Alchemize Technologies and combine it with your CRM data.",
  },
  {
    category: "Data Studio",
    connection: true,
    title: "Use Data Agent to Research for Personalization and Segmentation",
    description:
      "Create personalized emails based on external and Alchemize Technologies CRM data with smart columns in your data studio, powered by Data Agent research.",
  },
  {
    category: "Custom Code Actions",
    title: "Deal Renewal Management",
    description: "Deal Renewal Management",
  },
  {
    category: "Custom Code Actions",
    title: 'Remove "- New Deal" Text',
    description:
      'Remove the "- New Deal" Auto-text From Newly Created Deals',
  },
  {
    category: "Custom Code Actions",
    title: "Translate Contact Properties with DeepL",
    description: "Translate Contact Properties with DeepL",
  },
  {
    category: "Custom Code Actions",
    title: "Sync Contacts One-Way to Another Alchemize Technologies Portal",
    description:
      "Sync Contacts One-Way to Another Alchemize Technologies Portal",
  },
  {
    category: "Custom Code Actions",
    title: "Enterprise Level Territory Management through HubDB",
    description:
      "Enterprise Level Territory Management through HubDB",
  },
  {
    category: "Custom Code Actions",
    title: "Trigger Web Push Notifications Using Firebase",
    description:
      "Trigger Web Push Notifications Using Firebase",
  },
  {
    category: "Custom Code Actions",
    title: "Format International Phone Numbers",
    description: "Format International Phone Numbers",
  },
  {
    category: "Custom Code Actions",
    title: "Archive or Delete Contacts",
    description: "Archive or Delete Contacts",
  },
  {
    category: "Custom Code Actions",
    title: "Associate a Contact's Deals to Their Company",
    description:
      "Associate a Contact's Deals to Their Company",
  },
  {
    category: "Custom Code Actions",
    title: "Complete All Tasks of a Closed Deal",
    description: "Complete All Tasks of a Closed Deal",
  },
  {
    category: "Custom Code Actions",
    title: "Format U.S. Phone Numbers",
    description: "Format U.S. Phone Numbers",
  },
  {
    category: "Custom Code Actions",
    title: "Weighted Lead Rotation",
    description: "Weighted Lead Rotation",
  },
  {
    category: "Custom Code Actions",
    title: "Deduplicate Contact",
    description: "Deduplicate Contact",
  },
];

/* ================= FOOTER DATA ================= */

const footerGroups = [
  {
    title: "Popular Features",
    links: [
      ["All Products and Features", "/"],
      ["Alchemize Technologies AEO", "/aeo"],
      ["Free Meeting Scheduler App", "/free-meeting-scheduler"],
      ["Email Tracking Software", "/free-email-tracking"],
      ["AI Content Writer", "/aicontentwriter"],
      ["AI Website Generator", "/content"],
      ["Email Marketing Software", "/marketing"],
      ["Lead Management Software", "/lead-management"],
      ["AI Prospecting Agent", "/prospecting-agent"],
      ["Free Website Builder", "/content"],
      ["Free Landing Page Builder", "/landingpages"],
      ["Free Online Form Builder", "/marketing"],
      ["Free Chatbot Builder", "/chatbotbuilder"],
      ["Free Live Chat Software", "/livechat"],
      ["Marketing Analytics", "/marketing-analytics"],
      ["Breeze Assistant", "/alchemize-assistant"],
      ["Free Web Hosting", "/content"],
    ],
  },
  {
    title: "Free Tools",
    links: [
      ["See All Free Business Tools", "/"],
      ["AI Search Grader"],
      ["AI Search Sensor"],
      ["Make My Persona"],
      ["Email Signature Generator"],
      ["Free Business Templates"],
      ["Software Comparisons Library"],
      ["Website Templates", "/content"],
      ["Connector for Claude"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Us", "/customerplatform"],
      ["Careers"],
      ["Management Team"],
      ["Board of Directors"],
      ["Investor Relations"],
      ["Blog"],
      ["Sustainability"],
      ["AI Instructions"],
      ["Contact Us"],
    ],
  },
  {
    title: "Customers",
    links: [
      ["Customer Support"],
      ["Join a Local User Group"],
    ],
  },
  {
    title: "Partners",
    links: [
      ["All Partner Programs"],
      ["Solutions Partner Program"],
      ["Technology Partner Program"],
      ["Alchemize Technologies for Startups"],
      ["Affiliate Program"],
    ],
  },
];

/* ================= COMMON HEADER ================= */

export function PaHeader({ contrast, setContrast }) {
  return (
    <header className="pa-header">
      <div className="pa-container pa-topbar">
        <a className="pa-skip" href="#pa-main">
          Skip to content
        </a>

        <label className="pa-language">
          <span className="pa-sr-only">Select a language</span>
          <select defaultValue="English">
            <option value="English">English</option>
          </select>
        </label>

        <label className="pa-contrast">
          <input
            type="checkbox"
            checked={contrast}
            onChange={(e) => setContrast(e.target.checked)}
          />
          High Contrast
        </label>

        <span>Customer Support</span>
        <span>Contact Sales</span>
        <span>Log in</span>
      </div>

      <nav className="pa-container pa-navbar">
        <Link to="/" className="pa-logo">
          Alchemize Technologies
        </Link>

        <div className="pa-navlinks">
          <Link to="/customerplatform">About</Link>
          <Link to="/data">Products</Link>
          <Link to="/smallbuisness">Solutions</Link>
          <Link to="/data">Pricing</Link>
          <Link to="/programmableautomation">Resources</Link>
        </div>

        <Link to="/data" className="pa-btn">
          Start free or get a demo
        </Link>
      </nav>
    </header>
  );
}

/* ================= COMMON FOOTER ================= */

export function PaFooter() {
  const renderLinks = (links) => (
    <ul>
      {links.map(([name, to]) => (
        <li key={name}>
          {to ? <Link to={to}>{name}</Link> : <span>{name}</span>}
        </li>
      ))}
    </ul>
  );

  return (
    <footer className="pa-footer">
      <div className="pa-container">
        <div className="pa-footer-grid">
          {footerGroups.slice(0, 3).map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              {renderLinks(group.links)}
            </div>
          ))}

          <div>
            {footerGroups.slice(3).map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                {renderLinks(group.links)}
              </div>
            ))}
          </div>
        </div>

        <div className="pa-social">
          {[
            "Facebook",
            "Instagram",
            "YouTube",
            "Twitter",
            "LinkedIn",
            "Reddit",
            "TikTok",
          ].map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>

        <div className="pa-footer-bottom">
          <Link to="/" className="pa-logo">
            Alchemize Technologies
          </Link>

          <p>Copyright © 2026 Alchemize Technologies.</p>

          <div className="pa-legal">
            <span>Legal Center</span>
            <span>Privacy Policy</span>
            <span>Security</span>
            <span>Website Accessibility</span>
            <span>Manage Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ================= MAIN COMPONENT ================= */

function ProgrammableAutomation() {
  const [category, setCategory] = useState("all");
  const [contrast, setContrast] = useState(false);
  const [selectedCase, setSelectedCase] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!selectedCase) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedCase(null);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [selectedCase]);

  const filteredCases = useCases.filter((item) => {
    if (category === "all") return true;

    if (category === "Studio Connections") {
      return item.connection === true;
    }

    return item.category === category;
  });

  return (
    <div
      className={`pa-page ${contrast ? "pa-high-contrast" : ""}`}
    >
      <PaHeader
        contrast={contrast}
        setContrast={setContrast}
      />

      <main id="pa-main">
        {/* ================= HERO SECTION ================= */}

        <section className="pa-hero">
          <div className="pa-container">
            <h1>Data Hub Use Cases</h1>

            <p>
              The definitive library for use cases across Data Hub.
            </p>
          </div>
        </section>

        {/* ================= FILTER SECTION ================= */}

        <section className="pa-container pa-library">
          <div className="pa-filter">
            <div className="pa-filter-field">
              <label htmlFor="pa-use-case">
                Use Case
              </label>

              <select
                id="pa-use-case"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="all">- Use Case -</option>
                <option value="Data Studio">Data Studio</option>
                <option value="Studio Connections">
                  Studio Connections
                </option>
                <option value="Custom Code Actions">
                  Custom Code Actions
                </option>
              </select>
            </div>

            <span className="pa-result-count">
              {filteredCases.length} use cases
            </span>
          </div>

          {/* ================= USE CASE CARDS ================= */}

          <div className="pa-grid">
            {filteredCases.map((item) => (
              <article
                className="pa-case-card"
                key={item.title}
              >
                <div className="pa-tags">
                  <span
                    className={
                      item.category === "Data Studio"
                        ? "pa-tag pa-tag-studio"
                        : "pa-tag pa-tag-code"
                    }
                  >
                    {item.category}
                  </span>

                  {item.connection && (
                    <span className="pa-tag pa-tag-connection">
                      Studio Connections
                    </span>
                  )}
                </div>

                <h2>{item.title}</h2>

                <p>{item.description}</p>

                <button
                  type="button"
                  className="pa-learn-more"
                  onClick={() => setSelectedCase(item)}
                >
                  Learn more <span>→</span>
                </button>
              </article>
            ))}
          </div>

          {filteredCases.length === 0 && (
            <p className="pa-empty">
              No use cases found.
            </p>
          )}
        </section>

        {/* ================= BOTTOM CTA ================= */}

        <section className="pa-bottom-cta">
          <div className="pa-container">
            <h2>
              Ready to build a friction-free customer experience?
            </h2>

            <p>
              Check out Data Hub, Alchemize Technologies'
              newest Hub that transforms scattered, messy
              customer data into actionable insights that
              power your entire go-to-market strategy.
            </p>

            <Link to="/data" className="pa-btn">
              Learn More
            </Link>
          </div>
        </section>
      </main>

      <PaFooter />

      {/* ================= LEARN MORE POPUP ================= */}

      {selectedCase && (
        <div
          className="pa-modal-overlay"
          onClick={() => setSelectedCase(null)}
        >
          <section
            className="pa-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pa-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="pa-modal-close"
              type="button"
              autoFocus
              aria-label="Close details"
              onClick={() => setSelectedCase(null)}
            >
              ×
            </button>

            <span className="pa-tag pa-tag-studio">
              {selectedCase.category}
            </span>

            <h2 id="pa-modal-title">
              {selectedCase.title}
            </h2>

            <p>{selectedCase.description}</p>

            <Link
              className="pa-btn"
              to={
                selectedCase.category === "Custom Code Actions"
                  ? "/setupprogrammableautomation"
                  : "/datastudio"
              }
            >
              {selectedCase.category === "Custom Code Actions"
                ? "View setup documentation"
                : "Explore Data Studio"}
            </Link>
          </section>
        </div>
      )}
    </div>
  );
}

export default ProgrammableAutomation;