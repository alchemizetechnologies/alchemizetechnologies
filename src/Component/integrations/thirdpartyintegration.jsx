import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const trendingApps = [
  ["SurveyMonkey", "HubSpot", "13K", "Take action on your SurveyMonkey data in HubSpot.", "S", "#00bf6f", "App"],
  ["Zoom", "HubSpot", "90K", "Use Zoom with HubSpot meetings, workflows, contact records and more.", "Z", "#2d8cff", "App"],
  ["Microsoft SharePoint & OneDrive", "HubSpot", "400+", "Link files and folders to CRM records and automate file management through workflows.", "M", "#0078d4", "App"],
  ["Slack", "HubSpot", "79K", "Manage CRM records, get AI-powered assistance and collaborate with your team.", "S", "#611f69", "App"],
  ["Microsoft Teams", "HubSpot", "66K", "Use Microsoft Teams and HubSpot for meetings and conversations.", "T", "#6264a7", "App"],
  ["Google Chat", "HubSpot", "6K", "Get notifications and collaborate on customer tickets and messages.", "G", "#34a853", "App"],
  ["Dialpad", "Dialpad, Inc.", "5K", "Connect your business phone system with HubSpot and automate activity.", "D", "#6945d4", "App"]
];

const newApps = [
  ["Finale Backstage", "Hubs Help", "<10", "Bulk schema markup, SEO tags and AI search tools for HubSpot CMS.", "F", "#7655c5", "App"],
  ["Resvp - Resend to Non-Openers", "Etsuly", "<10", "Give every marketing email a second chance by resending it to non-openers.", "R", "#ff7043", "App"],
  ["Atlas Revenue AI", "Atlas Revenue", "<10", "Make faster, smarter and more profitable decisions.", "A", "#213343", "App"],
  ["Sequence Migrator", "Datawarehouse.io", "<10", "Replicate sequences and message templates across HubSpot portals.", "S", "#0087a8", "App"],
  ["Identyca", "IDENTYCA PTE LTD", "<10", "Import CRM contacts into your events and send event leads back to HubSpot.", "I", "#5b6ce1", "App"],
  ["Ln2CRM Assistant", "Ln2CRM", "<10", "Access CRM history, notes, tasks, deals and AI follow-ups in Chrome.", "L", "#148d83", "App"],
  ["帳票スタジオ", "Creative Hope", "<10", "Create quotes, invoices, delivery notes and receipts from CRM deals.", "C", "#e57238", "App"]
];

const popularApps = [
  ["Gmail", "HubSpot", "522K", "Bring HubSpot to your inbox with the Gmail integration.", "M", "#ea4335", "App"],
  ["Google Calendar", "HubSpot", "338K", "Book meetings quickly and easily with HubSpot and Google Calendar.", "31", "#4285f4", "App"],
  ["HubSpot connector for Claude", "HubSpot", "287K", "Get personalized insights and take action directly in Claude.", "C", "#c27b58", "Connector"],
  ["Outlook", "HubSpot", "245K", "Bring HubSpot to your Outlook inbox.", "O", "#0078d4", "App"],
  ["Zapier", "Zapier", "166K", "Automate workflows and connect HubSpot to thousands of applications.", "Z", "#ff4f00", "App"],
  ["HubSpot for WordPress", "HubSpot", "163K", "Integrate lead capture and contact management with WordPress.", "W", "#21759b", "App"],
  ["HubSpot connector for ChatGPT", "HubSpot", "158K", "Get AI-powered insights from your HubSpot context in ChatGPT.", "AI", "#198754", "Connector"]
];

const collections = [
  "Calendly",
  "Microsoft SharePoint & OneDrive",
  "HubSpot connector for Gemini",
  "TikTok Ads",
  "Snapchat Ads"
];

const allApps = [
  ...trendingApps,
  ...newApps,
  ...popularApps
];

const footerGroups = [
  ["Popular Features", ["All Products and Features", "HubSpot AEO", "Free Meeting Scheduler App", "Email Tracking Software", "AI Content Writer", "AI Website Generator", "Email Marketing Software", "Lead Management Software", "AI Prospecting Agent", "Free Website Builder", "Free Landing Page Builder", "Free Online Form Builder", "Free Chatbot Builder", "Free Live Chat Software", "Marketing Analytics", "Breeze Assistant", "Free Web Hosting"]],
  ["Free Tools", ["See All Free Business Tools", "AI Search Grader", "AI Search Sensor", "Make My Persona", "Email Signature Generator", "Free Business Templates", "Software Comparisons Library", "Website Templates", "Connector for Claude"]],
  ["Company", ["About Us", "Careers", "Management Team", "Board of Directors", "Investor Relations", "Blog", "Sustainability", "Contact Us"]],
  ["Customers", ["Customer Support", "Join a Local User Group"]],
  ["Partners", ["All Partner Programs", "Solutions Partner Program", "HubSpot for Startups", "Affiliate Program"]]
];

function AppCard({ app, onSelect }) {
  const [name, company, installs, description, icon, color, type] = app;

  return (
    <button
      type="button"
      className="tpi-app-card"
      onClick={() => onSelect(app)}
    >
      <div className="tpi-app-top">
        <div
          className="tpi-app-icon"
          style={{ backgroundColor: color }}
        >
          {icon}
        </div>

        <div>
          <h3>{name}</h3>
          <span>By {company}</span>
        </div>
      </div>

      <p className="tpi-installs">{installs} installs</p>

      <p>{description}</p>

      <span className="tpi-app-type">{type}</span>
    </button>
  );
}

export default function ThirdPartyIntegration() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Home");
  const [selectedApp, setSelectedApp] = useState(null);
  const [showCollection, setShowCollection] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const close = (event) => {
      if (event.key === "Escape") {
        setSelectedApp(null);
        setShowCollection(false);
      }
    };

    window.addEventListener("keydown", close);

    return () => window.removeEventListener("keydown", close);
  }, []);

  const filteredApps = allApps.filter((app) => {
    const matchesSearch = app
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase().trim());

    const matchesCategory =
      category === "Home" ||
      category === "Apps" ||
      (category === "Connectors" && app[6] === "Connector");

    return matchesSearch && matchesCategory;
  });

  const renderApps = (title, apps) => (
    <section className="tpi-section">
      <div className="tpi-wrap">
        <h2>{title}</h2>

        <div className="tpi-app-grid">
          {apps.map((app) => (
            <AppCard
              key={app[0]}
              app={app}
              onSelect={setSelectedApp}
            />
          ))}
        </div>
      </div>
    </section>
  );

  const exploreApps = () => {
    setCategory("Apps");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="tpi-page">
      <a className="cim-skip" href="#tpi-main">
        Skip to content
      </a>

      <div className="cim-topbar">
        <span>English</span>
        <a href="https://help.hubspot.com/">Customer Support</a>
        <a href="https://www.hubspot.com/contact-sales">Contact Sales</a>
        <a href="https://app.hubspot.com/login">Log in</a>
      </div>

      <header className="cim-header">
        <Link to="/" className="cim-logo">Alchemize</Link>

        <nav>
          <a href="https://www.hubspot.com/our-story">About</a>
          <Link to="/fullyintegratedsmartcrm">Products</Link>
          <Link to="/customerplatform">Solutions</Link>
          <a href="https://www.hubspot.com/pricing">Pricing</a>
          <Link to="/crmimport">Resources</Link>
        </nav>
      </header>

      <div className="tpi-market-header">
        <div className="tpi-wrap tpi-market-top">
          <h2>Marketplace</h2>

          <input
            type="search"
            value={search}
            placeholder="Search Marketplace"
            aria-label="Search Marketplace"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <nav className="tpi-wrap tpi-tabs">
          {["Home", "Apps", "Connectors"].map((item) => (
            <button
              type="button"
              className={category === item ? "tpi-active" : ""}
              key={item}
              onClick={() => {
                setCategory(item);
                setSearch("");
              }}
            >
              {item}
            </button>
          ))}

          {["Agents", "Workflows", "Templates", "Solutions Partners", "Build"].map((item) => (
            <a
              key={item}
              href="https://ecosystem.hubspot.com/marketplace"
              target="_blank"
              rel="noreferrer"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>

      <main id="tpi-main">
        {search.trim() || category !== "Home" ? (
          <section className="tpi-section">
            <div className="tpi-wrap">
              <h2>
                {search.trim()
                  ? `Search results for "${search}"`
                  : category}
              </h2>

              <p>{filteredApps.length} results found</p>

              <div className="tpi-app-grid">
                {filteredApps.map((app) => (
                  <AppCard
                    key={app[0]}
                    app={app}
                    onSelect={setSelectedApp}
                  />
                ))}
              </div>

              {!filteredApps.length && (
                <div className="tpi-empty">
                  <h3>No apps found</h3>
                  <p>Try searching using another keyword.</p>
                </div>
              )}
            </div>
          </section>
        ) : (
          <>
            <section className="tpi-hero">
              <div className="tpi-wrap tpi-hero-grid">
                <div>
                  <span className="cim-eyebrow">FEATURED CONNECTOR</span>

                  <h1>
                    HubSpot Connector for ChatGPT:
                    Know what to do next
                  </h1>

                  <p>
                    Same connector. A whole new way to work.
                    Open HubSpot in your ChatGPT sidebar to see
                    who’s waiting on a reply and what needs your attention.
                    First-time users get a $25 credit.
                  </p>

                  <button
                    className="cim-btn"
                    onClick={() => setSelectedApp(popularApps[6])}
                  >
                    Get started
                  </button>
                </div>

                <div className="tpi-hero-visual">
                  {/* Add Marketplace hero image here */}

                  <div className="tpi-hero-logo">AI</div>
                  <span className="tpi-plus">+</span>
                  <div className="tpi-hub-logo">H</div>

                  <h3>Connect your CRM with AI</h3>
                </div>
              </div>
            </section>

            {renderApps("Getting attention today", trendingApps)}

            <section className="tpi-section tpi-soft">
              <div className="tpi-wrap">
                <div className="tpi-section-heading">
                  <h2>Explore collections to help you get started</h2>

                  <button
                    className="cim-text-btn"
                    onClick={() => setShowCollection(true)}
                  >
                    View all collections →
                  </button>
                </div>

                <div className="tpi-collection">
                  <div>
                    <h2>Recently Updated HubSpot Apps</h2>

                    <p>
                      Browse 21+ fresh app updates and discover
                      what’s new in the HubSpot Marketplace.
                    </p>

                    <button
                      className="cim-btn cim-outline"
                      onClick={() => setShowCollection(true)}
                    >
                      View collection
                    </button>
                  </div>

                  <div className="tpi-collection-apps">
                    {collections.map((name, index) => (
                      <div key={name}>
                        <span className="tpi-mini-icon">
                          {name.charAt(0)}
                        </span>
                        {name}
                      </div>
                    ))}

                    <strong>+17 more</strong>
                  </div>
                </div>
              </div>
            </section>

            {renderApps("New arrivals", newApps)}

            {renderApps("Most popular", popularApps)}

            <section className="tpi-explore">
              <div className="tpi-wrap cim-center">
                <h2>Explore all apps</h2>

                <p>
                  Discover apps to automate workflows, analyze
                  data, and enhance your HubSpot experience.
                </p>

                <button className="cim-btn" onClick={exploreApps}>
                  Explore more apps
                </button>
              </div>
            </section>
          </>
        )}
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

          <Link to="/crmimport">Back to CRM Import</Link>

          <a href="https://legal.hubspot.com/legal-stuff">Legal Center</a>
          <a href="https://legal.hubspot.com/privacy-policy">Privacy Policy</a>
        </div>
      </footer>

      {selectedApp && (
        <div
          className="cim-overlay"
          onClick={() => setSelectedApp(null)}
        >
          <section
            className="cim-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selectedApp[0]}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              autoFocus
              className="cim-close"
              onClick={() => setSelectedApp(null)}
              aria-label="Close"
            >
              ×
            </button>

            <div
              className="tpi-app-icon"
              style={{ backgroundColor: selectedApp[5] }}
            >
              {selectedApp[4]}
            </div>

            <h2>{selectedApp[0]}</h2>

            <p>By {selectedApp[1]}</p>
            <p>{selectedApp[2]} installs</p>
            <p>{selectedApp[3]}</p>

            <a
              className="cim-btn"
              href={`https://ecosystem.hubspot.com/marketplace/apps`}
              target="_blank"
              rel="noreferrer"
            >
              View in Marketplace
            </a>
          </section>
        </div>
      )}

      {showCollection && (
        <div
          className="cim-overlay"
          onClick={() => setShowCollection(false)}
        >
          <section
            className="cim-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Recently Updated HubSpot Apps"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              autoFocus
              className="cim-close"
              onClick={() => setShowCollection(false)}
              aria-label="Close"
            >
              ×
            </button>

            <h2>Recently Updated HubSpot Apps</h2>

            {collections.map((name) => (
              <p key={name}>✓ {name}</p>
            ))}

            <a
              className="cim-btn"
              href="https://ecosystem.hubspot.com/marketplace"
              target="_blank"
              rel="noreferrer"
            >
              Explore full collection
            </a>
          </section>
        </div>
      )}
    </div>
  );
}