import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";


/* ================= APP DATA ================= */

const appData = [
  ["Aircall : AI-powered calling and SMS", "Aircall", "16K", "Customer Communications, Evolved. Where intelligent automation meets human connection."],

  ["Fireflies.ai Call Transcripts", "Fireflies.ai", "12K", "Send meeting recordings, notes & transcripts directly to Alchemize Technologies CRM"],

  ["RingEX by RingCentral", "RingCentral", "8K", "Streamline workflows with RingCentral's integration for Alchemize Technologies."],

  ["Quo", "Quo", "6K", "The phone system that helps businesses build personal customer relationships at scale."],

  ["Zoom Phone for Alchemize Technologies", "Zoom Video Communications", "5K", "Enhance your Alchemize Technologies experience and streamline your workflows."],

  ["CallRail", "CallRail", "5K", "An analytics platform for those who rely on calls and inbound leads."],

  ["Dialpad", "Dialpad, Inc.", "5K", "Connect your business phone system with Alchemize Technologies and automate activity."],

  ["JustCall", "SaaS Labs", "3K", "AI-Powered Communication Suite to turn Conversations into Conversions."],

  ["CloudTalk", "CloudTalk.io Inc.", "3K", "Native cloud phone system with AI Voice Agents, SMS automation, and AI Sales Dialer."],

  ["Salesmsg SMS Texting & Calling", "SalesMessage, Inc.", "3K", "Best-in-class SMS, 2-way texting & calling for your Alchemize Technologies contacts."],

  ["Kixie PowerCall & SMS", "Kixie", "3K", "Ultra-reliable, easily automated calling & texting for Alchemize Technologies."],

  ["Nooks", "Nooks", "2K", "The Agent Workspace for intelligent outbound."],

  ["Orum", "Orum", "2K", "Boost Sales Activity & Revenue with Orum's AI Conversation Platform."],

  ["Ringover", "Ringover", "2K", "Calls, Video, SMS, WhatsApp and Conversation Analysis in Alchemize Technologies."],

  ["sipgate App", "sipgate GmbH", "1K", "The better phone for your teams."],

  ["Tactiq", "Tactiq", "1K", "Access meeting transcripts from Google Meet, Zoom, MS Teams and Webex."],

  ["Allo", "The Mobile-First Company", "900+", "Dial from Alchemize Technologies. AI logs every detail."],

  ["Zadarma Calling, SMS, AI", "Zadarma", "900+", "Phone & SMS solutions with call tracking and AI voice analytics."],

  ["Aloware Cloud Contact Center", "Aloware, Inc.", "800+", "Native integration for calling, SMS/MMS, and automation."],

  ["Vonage Integration Suite", "Vonage", "800+", "Flexibility Without the Complexity."],

  ["8x8 for Alchemize Technologies", "8x8", "700+", "Combine 8x8 and Alchemize Technologies into one platform."],

  ["CTM", "CTM", "600+", "Conversation analytics to drive data-backed advertising strategies."],

  ["Aircall - AI Voice & Messaging Agents", "Aircall", "600+", "Automate inbound and outbound calls with AI Voice & Messaging Agents."],

  ["PhoneBurner", "PhoneBurner", "600+", "Easily dial contacts up to 4x faster from any phone."],

  ["Krisp", "Krisp", "600+", "Boost productivity by sending meeting insights to Alchemize Technologies."],

  ["Synthflow AI Phone Calling", "Synthflow AI", "500+", "Automate inbound and outbound phone calling with Enterprise Voice AI Agents."],

  ["Noota", "Noota", "500+", "Sync customer notes directly to Alchemize Technologies CRM."],

  ["PhoneBurner", "Alchemize Technologies", "500+", "Sync data between PhoneBurner and Alchemize Technologies."],

  ["CallHippo for Calling and SMS", "CallHippo", "500+", "AI-Powered Communication Platform for Calls, SMS and Support."],

  ["Meetgeek", "AIVISION PRODUCTS", "400+", "Enrich Alchemize Technologies deals with video meeting notes and highlights."],

  ["Placetel", "Cisco Systems Inc.", "400+", "Die Placetel Telefonie-Integration für Alchemize Technologies."],

  ["Salesfinity", "Salesfinity, Inc.", "400+", "AI-Powered Parallel Dialer for B2B Sales Teams."],

  ["Bubble", "Red Cactus B.V.", "400+", "Connect almost every phone system to Alchemize Technologies."],

  ["Koncert", "Koncert LLC", "400+", "Accelerate Sales Success with AI-Enhanced Dialing."],

  ["RingCentral RingCX", "RingCentral", "400+", "Effortless customer experiences, powered by AI."],

  ["Onoff Business", "Onoff Telecom", "400+", "Log all your mobile interactions automatically in Alchemize Technologies."],

  ["ConnectAndSell", "ConnectAndSell", "300+", "The End of Dialing."],

  ["Zoom Contact Center", "Zoom Video Communications", "300+", "Advanced CTI integration with Zoom Contact Center."],

  ["Ring.io Sales Engagement", "Ring.io", "300+", "Parallel dialing with an AI agent handoff."],

  ["Retell AI", "Retell AI", "300+", "Human-like AI Voice Agents that automate calls and qualify leads."],

  ["Minari", "Minari", "300+", "AI-Powered parallel dialer for B2B sales teams."],

  ["Telavox", "Telavox", "300+", "Great workdays. Happy customers."],

  ["PhoneMondo", "Scavix Software", "300+", "How to Make Phone Calls More Effectively."],

  ["KrispCall", "KrispCall", "200+", "Calling & SMS Right Inside Alchemize Technologies."],

  ["Salestrail", "Liid Oy", "200+", "Tracking and recording SIM and WhatsApp calls."],

  ["Bluedot AI note taker", "Twiso Inc.", "200+", "Sync custom AI-generated meeting notes with Alchemize Technologies records."],

  ["AnswerConnect", "AnswerConnect", "200+", "24/7 live answering service."],

  ["Maqsam", "Maqsam", "200+", "Arabic AI Contact Center Software in MENA."],

  ["MiiTel Phone for Alchemize Technologies", "RevComm", "200+", "Cloud-based AI voice analysis and business calling."],

  ["Wildix Calling Assistant", "Wildix", "200+", "Make calls via Alchemize Technologies."],

  ["Ooma Office", "Ooma, Inc.", "200+", "Personalize your business communications."],

  ["API4COM - API de Voz", "API4COM", "200+", "Voice API integrated with your CRM."],

  ["Call Loop SMS, Voice, Ringless", "Call Loop, Inc.", "200+", "SMS Marketing, Voice Broadcasts and Ringless Voicemail."],

  ["Toky", "Toky Inc.", "200+", "Use your virtual phone system and CRM as one single tool."],

  ["Sendblue", "Sendblue", "200+", "Send and sync iMessages directly in Alchemize Technologies."],

  ["FreJun", "FreJun India Private Limited", "100+", "Call automation platform."],

  ["Beside", "Interface, Inc.", "100+", "Capture every conversation. Convert every opportunity."],

  ["Drop Cowboy", "Drop Cowboy", "100+", "Engage your contacts with Ringless Voicemail & Text Messaging."],

  ["SMS, Voice & IVR with 360nrs", "Link Mobility", "100+", "SMS, voice calls, and IVR through workflows."],

  ["VoiceDrop - Ringless Voicemail", "AI Group", "100+", "AI-powered automated ringless voicemail."]
];

/* ================= CONFIGURATION ================= */

const CONVERSATION_ROUTE = "/conversation-intelligence";

const PAGE_SIZE = 18;

const initialApps = appData.map(
  ([name, vendor, installs, description], index) => ({
    id: index + 1,
    name,
    vendor,
    installs,
    description,
  })
);

/* ================= INSTALL COUNT ================= */

const getInstallCount = (value) => {

  const text = String(value ?? "0")
    .replace(/,/g, "")
    .trim()
    .toUpperCase();

  const number = parseFloat(text) || 0;

  if (text.includes("K")) {
    return number * 1000;
  }

  if (text.includes("M")) {
    return number * 1000000;
  }

  return number;
};

/* ================= FOOTER DATA ================= */

const footerData = {

  "Popular Features": [
    ["Conversation Intelligence", CONVERSATION_ROUTE],
    ["Free Meeting Scheduler", "/free-meeting-scheduler"],
    ["Email Tracking Software", "/free-email-tracking"],
    ["Lead Management Software", "/lead-management"],
    ["Sales Automation Tools", "/sales-automation"],
    ["Deal Scoring", "/deal-scoring"],
    ["Sales Analytics & Reporting", "/sales-analytics-report"],
    ["Sales Methodology Scoring", "/sales-methodology-scoring"]
  ],

  "Free Tools": [
    ["AI Search Grader", null],
    ["Email Signature Generator", null],
    ["Business Templates", null],
    ["Website Templates", null]
  ],

  "Company": [
    ["About Us", null],
    ["Careers", null],
    ["Blog", null],
    ["Contact Us", null]
  ],

  "Customers": [
    ["Customer Support", null],
    ["Customer Community", null]
  ],

  "Partners": [
    ["Solutions Partner Program", null],
    ["Technology Partner Program", null]
  ]

};

/* ================= APP LOGO COMPONENT ================= */

function AppLogo({ app }) {

  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [app.logo]);

  if (app.logo && !imageError) {

    return (
      <img
        src={app.logo}
        alt={`${app.name} logo`}
        className="amp-app-image"
        loading="lazy"
        onError={() => setImageError(true)}
      />
    );

  }

  return (

    <div
      className="amp-logo"
      aria-hidden="true"
    >
      {String(app.name || "App")
        .slice(0, 2)
        .toUpperCase()}
    </div>

  );

}

/* ================= MAIN COMPONENT ================= */

const AppMarketplace = ({ apps = initialApps }) => {

  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState("relevance");

  const [minimumInstalls, setMinimumInstalls] = useState("0");

  const [currentPage, setCurrentPage] = useState(1);

  const [selectedApp, setSelectedApp] = useState(null);

  const [selectedInfo, setSelectedInfo] = useState(null);

  /* ================= PAGE LOAD ================= */

  useEffect(() => {

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });

  }, []);

  /* ================= MODAL HANDLING ================= */

  const closeModal = () => {

    setSelectedApp(null);

    setSelectedInfo(null);

  };

  useEffect(() => {

    if (!selectedApp && !selectedInfo) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {

      if (event.key === "Escape") {

        setSelectedApp(null);

        setSelectedInfo(null);

      }

    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {

      document.body.style.overflow = previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

    };

  }, [selectedApp, selectedInfo]);

  /* ================= BACK NAVIGATION ================= */

  const goBack = () => {

    navigate(CONVERSATION_ROUTE);

  };

  /* ================= INFORMATION MODAL ================= */

  const showInfo = (title) => {

    setSelectedApp(null);

    setSelectedInfo({
      title,
      description:
        "This destination has not been connected yet."
    });

  };

  /* ================= FILTER AND SORT ================= */

  const filteredApps = useMemo(() => {

    const searchValue = search.trim().toLowerCase();

    const source = Array.isArray(apps) ? apps : [];

    const result = source.filter((app) => {

      const matchesSearch =
        `${app.name || ""} ${app.vendor || ""} ${app.description || ""}`
          .toLowerCase()
          .includes(searchValue);

      const matchesInstalls =
        getInstallCount(app.installs) >= Number(minimumInstalls);

      return matchesSearch && matchesInstalls;

    });

    switch (sortBy) {

      case "name":

        result.sort((a, b) =>
          String(a.name).localeCompare(String(b.name))
        );

        break;

      case "name-desc":

        result.sort((a, b) =>
          String(b.name).localeCompare(String(a.name))
        );

        break;

      case "installs":

        result.sort(
          (a, b) =>
            getInstallCount(b.installs) -
            getInstallCount(a.installs)
        );

        break;

      case "installs-low":

        result.sort(
          (a, b) =>
            getInstallCount(a.installs) -
            getInstallCount(b.installs)
        );

        break;

      default:
        break;

    }

    return result;

  }, [apps, search, sortBy, minimumInstalls]);

  /* ================= PAGINATION ================= */

  const totalPages = Math.max(
    1,
    Math.ceil(filteredApps.length / PAGE_SIZE)
  );

  const activePage = Math.min(
    currentPage,
    totalPages
  );

  const displayedApps = filteredApps.slice(
    (activePage - 1) * PAGE_SIZE,
    activePage * PAGE_SIZE
  );

  /* ================= CLEAR FILTERS ================= */

  const clearFilters = () => {

    setSearch("");

    setSortBy("relevance");

    setMinimumInstalls("0");

    setCurrentPage(1);

  };

  /* ================= PAGE CHANGE ================= */

  const changePage = (page) => {

    if (page < 1 || page > totalPages) {
      return;
    }

    setCurrentPage(page);

    document
      .getElementById("amp-results")
      ?.scrollIntoView({

        behavior: "smooth",

        block: "start"

      });

  };

  /* ================= OPEN APP ================= */

  const openApp = (app) => {

    setSelectedInfo(null);

    setSelectedApp(app);

  };

  return (

    <main className="amp">

      {/* ================= HEADER ================= */}

      <header className="amp-header">

        <div className="amp-wrap amp-top">

          <button
            type="button"
            onClick={goBack}
          >

            ← Back

          </button>

          <strong>
            App Marketplace
          </strong>

          <a href="#amp-results">

            Explore apps

          </a>

        </div>

      </header>

      {/* ================= HERO ================= */}

      <section className="amp-hero">

        <div className="amp-wrap">

          <div className="amp-breadcrumb">

            <button
              type="button"
              onClick={goBack}
            >

              Conversation Intelligence

            </button>

            <span> / </span>

            <span>App Marketplace</span>

            <span> / </span>

            <span>Calling Apps</span>

          </div>

          <h1>

            Calling Apps

          </h1>

          <div className="amp-search">

            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >

              <circle
                cx="11"
                cy="11"
                r="7"
              />

              <path d="M16 16L21 21" />

            </svg>

            <input
              type="text"
              placeholder="Search apps"
              aria-label="Search apps"
              value={search}
              onChange={(e) => {

                setSearch(e.target.value);

                setCurrentPage(1);

              }}
            />

            {search && (

              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {

                  setSearch("");

                  setCurrentPage(1);

                }}
              >

                ×

              </button>

            )}

          </div>

        </div>

      </section>

      {/* ================= MAIN CONTENT ================= */}

      <div
        className="amp-wrap amp-layout"
        id="amp-results"
      >

        {/* ================= FILTER SIDEBAR ================= */}

        <aside className="amp-filters">

          <div className="amp-filter-head">

            <h2>

              Filters

            </h2>

            <button
              type="button"
              onClick={clearFilters}
            >

              Clear all

            </button>

          </div>

          {/* ================= CATEGORY ================= */}

          <div className="amp-filter-section">

            <h3>

              Category

            </h3>

            <div className="amp-category">

              ✓ Calling Apps

            </div>

          </div>

          {/* ================= INSTALL FILTER ================= */}

          <div className="amp-filter-section">

            <h3>

              Installations

            </h3>

            {[

              ["0", "All apps"],

              ["100", "100+ installs"],

              ["500", "500+ installs"],

              ["1000", "1,000+ installs"],

              ["5000", "5,000+ installs"],

              ["10000", "10,000+ installs"]

            ].map(([value, label]) => (

              <label key={value}>

                <input
                  type="radio"
                  name="app-installs"
                  value={value}
                  checked={minimumInstalls === value}
                  onChange={() => {

                    setMinimumInstalls(value);

                    setCurrentPage(1);

                  }}
                />

                {label}

              </label>

            ))}

          </div>

        </aside>

        {/* ================= APPLICATIONS ================= */}

        <section className="amp-results">

          {/* ================= SORT TOOLBAR ================= */}

          <div className="amp-toolbar">

            <h2 aria-live="polite">

              {filteredApps.length}{" "}

              {filteredApps.length === 1
                ? "result"
                : "results"}{" "}

              for Apps

            </h2>

            <label className="amp-sort">

              Sort by:

              <select
                value={sortBy}
                onChange={(e) => {

                  setSortBy(e.target.value);

                  setCurrentPage(1);

                }}
              >

                <option value="relevance">

                  Relevance

                </option>

                <option value="name">

                  Name (A-Z)

                </option>

                <option value="name-desc">

                  Name (Z-A)

                </option>

                <option value="installs">

                  Most installs

                </option>

                <option value="installs-low">

                  Fewest installs

                </option>

              </select>

            </label>

          </div>

          {/* ================= APPLICATION GRID ================= */}

          <div className="amp-grid">

            {displayedApps.map((app) => (

              <button
                type="button"
                className="amp-card"
                key={app.id || `${app.name}-${app.vendor}`}
                onClick={() => openApp(app)}
                aria-label={`View details for ${app.name}`}
              >

                <div className="amp-card-top">

                  <AppLogo app={app} />

                  <div className="amp-card-heading">

                    <h3>

                      {app.name}

                    </h3>

                    <p>

                      By {app.vendor}

                    </p>

                    <span className="amp-install-count">

                      {app.installs != null
                        ? `${app.installs} installs`
                        : "Install count unavailable"}

                    </span>

                  </div>

                </div>

                <p className="amp-description">

                  {app.description}

                </p>

                <span className="amp-tag">

                  App

                </span>

              </button>

            ))}

          </div>

          {/* ================= EMPTY STATE ================= */}

          {filteredApps.length === 0 && (

            <div className="amp-empty">

              <svg
                width="55"
                height="55"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                aria-hidden="true"
              >

                <circle cx="10" cy="10" r="6" />

                <path d="M14.5 14.5L21 21" />

              </svg>

              <h3>

                No apps found

              </h3>

              <p>

                Try another search or clear your filters.

              </p>

              <button
                type="button"
                onClick={clearFilters}
              >

                Clear filters

              </button>

            </div>

          )}

          {/* ================= PAGINATION ================= */}

          {filteredApps.length > 0 && totalPages > 1 && (

            <nav
              className="amp-pagination"
              aria-label="Pagination"
            >

              <button
                type="button"
                disabled={activePage === 1}
                onClick={() => changePage(activePage - 1)}
              >

                ‹ Prev

              </button>

              {Array.from(

                { length: totalPages },

                (_, index) => index + 1

              ).map((page) => (

                <button
                  type="button"
                  key={page}
                  className={
                    activePage === page
                      ? "amp-active-page"
                      : ""
                  }
                  aria-current={
                    activePage === page
                      ? "page"
                      : undefined
                  }
                  onClick={() => changePage(page)}
                >

                  {page}

                </button>

              ))}

              <button
                type="button"
                disabled={activePage === totalPages}
                onClick={() => changePage(activePage + 1)}
              >

                Next ›

              </button>

            </nav>

          )}

          {/* ================= RESULT SUMMARY ================= */}

          {filteredApps.length > 0 && (

            <p
              style={{
                textAlign: "center",
                fontSize: "14px",
                color: "var(--muted)",
                marginTop: "20px"
              }}
            >

              Showing{" "}

              {(activePage - 1) * PAGE_SIZE + 1}

              {" "}-{" "}

              {Math.min(
                activePage * PAGE_SIZE,
                filteredApps.length
              )}

              {" "}of{" "}

              {filteredApps.length} apps

            </p>

          )}

        </section>

      </div>

      {/* ================= APP DETAILS MODAL ================= */}

      {selectedApp && (

        <div
          className="amp-overlay"
          onClick={closeModal}
        >

          <section
            className="amp-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={selectedApp.name}
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              className="amp-close"
              aria-label="Close"
              autoFocus
              onClick={closeModal}
            >

              ×

            </button>

            <div className="amp-modal-heading">

              <AppLogo app={selectedApp} />

              <div>

                <h2>

                  {selectedApp.name}

                </h2>

                <p>

                  By {selectedApp.vendor}

                </p>

                <span>

                  {selectedApp.installs != null
                    ? `${selectedApp.installs} installs`
                    : "Install count unavailable"}

                </span>

              </div>

            </div>

            <hr />

            <h3>

              Overview

            </h3>

            <p>

              {selectedApp.description}

            </p>

            <div className="amp-modal-info">

              <span>

                <strong>Category:</strong> Calling Apps

              </span>

              <span>

                <strong>Type:</strong> App Integration

              </span>

              <span>

                <strong>Developer:</strong>{" "}

                {selectedApp.vendor}

              </span>

            </div>

            {selectedApp.website &&
              /^https?:\/\//i.test(selectedApp.website) && (

              <a
                href={selectedApp.website}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "block",
                  marginBottom: "15px",
                  color: "var(--primary)",
                  fontWeight: "600"
                }}
              >

                Visit app website ↗

              </a>

            )}

            <button
              type="button"
              className="amp-primary-btn"
              onClick={closeModal}
            >

              Back to Marketplace

            </button>

          </section>

        </div>

      )}

      {/* ================= INFORMATION MODAL ================= */}

      {selectedInfo && (

        <div
          className="amp-overlay"
          onClick={closeModal}
        >

          <section
            className="amp-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={selectedInfo.title}
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              className="amp-close"
              aria-label="Close"
              autoFocus
              onClick={closeModal}
            >

              ×

            </button>

            <h2>

              {selectedInfo.title}

            </h2>

            <p>

              {selectedInfo.description}

            </p>

            <button
              type="button"
              className="amp-primary-btn"
              onClick={closeModal}
            >

              Close

            </button>

          </section>

        </div>

      )}

      {/* ================= FOOTER ================= */}

      <footer className="amp-footer">

        <div className="amp-wrap">

          <div className="amp-footer-grid">

            {Object.entries(footerData).map(
              ([title, items]) => (

                <div key={title}>

                  <h3>

                    {title}

                  </h3>

                  {items.map(([label, path]) => (

                    <p key={label}>

                      {path ? (

                        <Link
                          to={path}
                          style={{
                            color: "inherit",
                            textDecoration: "none"
                          }}
                        >

                          {label}

                        </Link>

                      ) : (

                        <button
                          type="button"
                          onClick={() => showInfo(label)}
                          style={{
                            border: "none",
                            padding: 0,
                            background: "transparent",
                            color: "inherit",
                            fontSize: "inherit",
                            textAlign: "left"
                          }}
                        >

                          {label}

                        </button>

                      )}

                    </p>

                  ))}

                </div>

              )
            )}

          </div>

          {/* ================= FOOTER BOTTOM ================= */}

          <div className="amp-footer-bottom">

            <Link
              to="/"
              style={{
                color: "var(--surface)",
                textDecoration: "none"
              }}
            >

              <h2>

                Alchemize ✦

              </h2>

            </Link>

            <p>

              Copyright © {new Date().getFullYear()}

              {" "}Alchemize Technologies.

              All rights reserved.

            </p>

            <button
              type="button"
              onClick={goBack}
            >

              ← Back to Conversation Intelligence

            </button>

            <button
              type="button"
              style={{ marginLeft: "10px" }}
              onClick={() => {

                window.scrollTo({

                  top: 0,

                  behavior: "smooth"

                });

              }}
            >

              Back to top ↑

            </button>

          </div>

        </div>

      </footer>

    </main>

  );

};

export default AppMarketplace;