import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/* ================= TABLE OF CONTENTS ================= */

const contents = [
  ["srd-definition", "What is a sales reporting dashboard?"],
  ["srd-principles", "Sales Reporting Dashboard Principles That Drive Action"],
  ["srd-metrics", "Sales Reporting Dashboard Metrics to Track"],
  ["srd-examples", "Sales Reporting Dashboard Examples by Use Case"],
  ["srd-roles", "Role-Based Sales Reporting Dashboards"],
  ["srd-ai", "From Reporting to Action With AI"],
  ["srd-build", "How to Build a Sales Reporting Dashboard"],
  ["srd-governance", "Driving Adoption and Governance"],
  ["srd-faq", "Frequently Asked Questions About Sales Reporting Dashboards"],
  ["srd-conclusion", "Build a sales reporting dashboard that your team actually uses."]
];

/* ================= DASHBOARD PRINCIPLES ================= */

const principles = [
  ["Real-Time Data", "Use regularly refreshed CRM data to ensure that dashboard metrics remain relevant and trustworthy."],
  ["Role-Based Views", "Create customized dashboards for revenue leaders, managers, RevOps teams, and sales representatives."],
  ["Standardized Metrics", "Maintain consistent definitions for pipeline value, win rate, active opportunities, and forecast categories."],
  ["Clear Targets and Thresholds", "Assign every KPI an owner, a measurable target, and a threshold for taking action."],
  ["Focus on Exceptions", "Highlight stalled deals, declining activity, and representatives who need additional support."]
];

/* ================= KPI METRICS ================= */

const metrics = [
  ["Pipeline Coverage Ratio", "Open pipeline value divided by remaining sales quota."],
  ["Win Rate", "Percentage of closed opportunities that were successfully won."],
  ["Average Deal Size", "Total closed-won revenue divided by the number of won deals."],
  ["Sales Cycle Time", "Average time required to close a sales opportunity."],
  ["Quota Attainment", "Actual sales revenue compared with the assigned revenue target."],
  ["Forecast Accuracy", "Comparison of previously forecast revenue against actual revenue."],
  ["Sales Velocity", "Opportunities × win rate × average deal size ÷ sales cycle length."],
  ["Activity Leading Indicators", "Meetings booked, discovery calls completed, and proposals delivered."]
];

/* ================= DASHBOARD EXAMPLES ================= */

const dashboards = [
  {
    name: "Pipeline",
    title: "Sales Pipeline Dashboard",
    user: "Sales Manager, RevOps",
    metrics: "Stage distribution, coverage, velocity, stalled deals",
    purpose: "Where to intervene and when to reforecast",
    description: "Track deal movement across pipeline stages, identify stalled opportunities, and monitor coverage against remaining sales quota.",
    tip: "Prioritize stalled deals and opportunities without a clearly defined next step.",
    route: "/deal-pipeline",
    image: "sales-pipeline-dashboard.webp"
  },
  {
    name: "Performance",
    title: "Sales Performance Dashboard",
    user: "Sales Manager, CRO",
    metrics: "Quota attainment, win rate, ramp time, coaching signals",
    purpose: "Identify coaching and development opportunities",
    description: "Review individual representative performance and use measurable insights to support coaching conversations.",
    tip: "Combine sales outcomes with conversation intelligence to understand how representatives are selling.",
    route: "/conversation-intelligence",
    image: "sales-performance-dashboard.webp"
  },
  {
    name: "Activity",
    title: "Sales Activity Dashboard",
    user: "Sales Rep, Sales Manager",
    metrics: "Calls, emails, meetings, tasks logged",
    purpose: "Monitor whether daily activities are on track",
    description: "Monitor sales activities that contribute to pipeline generation, including calls, emails, meetings, and completed tasks.",
    tip: "Use activity trends to identify potential pipeline problems before they affect revenue.",
    route: "/call-tracking",
    image: "sales-activity-dashboard.webp"
  },
  {
    name: "Revenue",
    title: "Revenue Dashboard",
    user: "CRO, Finance, CEO",
    metrics: "Booked revenue, ARR, MRR, expansion revenue",
    purpose: "Determine whether revenue targets will be met",
    description: "Monitor booked revenue, recurring revenue, customer expansion, and overall progress against business targets.",
    tip: "Separate new business revenue from expansion revenue.",
    route: "/revenue",
    image: "revenue-dashboard.webp"
  },
  {
    name: "Forecasting",
    title: "Revenue and Forecasting Dashboard",
    user: "CRO, RevOps, Finance",
    metrics: "Weighted pipeline, commit, best case, gap to plan",
    purpose: "Support investment and resource planning",
    description: "Compare representative forecasts, manager adjustments, weighted pipeline values, and progress toward revenue goals.",
    tip: "Display different forecast sources side by side and compare their historical accuracy.",
    route: "/forecasting-software",
    image: "forecasting-dashboard.webp"
  }
];

/* ================= ROLE-BASED DASHBOARDS ================= */

const roles = [
  {
    title: "CRO Dashboard",
    description: "A strategic view of revenue performance, business risks, and investment opportunities.",
    metrics: "Team quota attainment, forecast accuracy, pipeline coverage, new business and expansion revenue.",
    cadence: "Weekly, with a monthly deep-dive.",
    bestFor: "Revenue leaders managing larger sales organizations."
  },
  {
    title: "RevOps Dashboard",
    description: "An operational view of the data quality and processes that support every other dashboard.",
    metrics: "CRM hygiene, funnel conversion, forecast accuracy, process compliance and SLA adherence.",
    cadence: "Continuous monitoring.",
    bestFor: "Revenue operations teams responsible for reporting quality."
  },
  {
    title: "Sales Manager Dashboard",
    description: "A coaching workspace that identifies representatives and opportunities requiring intervention.",
    metrics: "Individual quota attainment, stalled deals, pipeline coverage and activity indicators.",
    cadence: "Daily to weekly.",
    bestFor: "Front-line sales managers managing individual representatives."
  },
  {
    title: "Sales Representative Dashboard",
    description: "A personalized daily workspace for prioritizing deals and sales activities.",
    metrics: "Tasks due, quota progress, activity goals, active opportunities and next actions.",
    cadence: "Daily.",
    bestFor: "Sales representatives planning their workday."
  }
];

/* ================= BUILDING STEPS ================= */

const buildSteps = [
  ["Define the KPIs before opening the tool.", "Publish each KPI's definition, owner, target, and action threshold in a shared data dictionary."],
  ["Map each KPI to its source in the CRM.", "Connect every metric to a specific CRM object, property, or pipeline record."],
  ["Configure custom properties and objects.", "Create the additional CRM fields required for your organization's specialized reporting needs."],
  ["Set up the dashboard view.", "Use charts that support the intended decision. Keep the number of dashboard tiles manageable."],
  ["Configure permissions and filters.", "Define which users can access each dashboard and which data they are permitted to view."],
  ["Test on mobile.", "Check that charts, tables, and important metrics remain readable on smaller screens."],
  ["Ship, iterate, and retire.", "Review dashboard adoption, improve useful reports, and remove dashboards that no longer serve a purpose."]
];

/* ================= GOVERNANCE ================= */

const governance = [
  ["Ownership", "Assign one responsible owner to each dashboard who maintains its metrics, data quality, layout, and changes."],
  ["Metric Definitions", "Maintain a centralized data dictionary to prevent different dashboards from calculating the same metric differently."],
  ["Review Cadence", "Connect dashboard reviews with regular sales meetings, pipeline reviews, and leadership discussions."],
  ["Data Quality", "Maintain accurate CRM records and address missing, duplicated, or outdated information."],
  ["Enablement and Change Management", "Explain important dashboard changes through demonstrations, documentation, and team discussions."]
];

/* ================= FAQ ================= */

const faqs = [
  [
    "What is the difference between a sales dashboard and a sales report?",
    "A sales dashboard supports ongoing monitoring and operational decisions. A sales report preserves a periodic or historical summary for review and documentation."
  ],
  [
    "Which KPIs should a small sales team start with?",
    "Start with revenue, pipeline coverage, win rate, quota attainment, and important sales activity indicators."
  ],
  [
    "How do I keep data accurate so dashboards stay trustworthy?",
    "Maintain consistent metric definitions, regularly validate CRM records, and assign ownership for data quality."
  ],
  [
    "How often should we review dashboards as a team?",
    "Review activity dashboards daily, pipeline and performance dashboards weekly, and strategic revenue dashboards monthly or as required."
  ],
  [
    "Can I build these dashboards without a data analyst?",
    "Yes. CRM reporting tools can provide configurable reports and dashboard templates. Complex reporting may require additional technical expertise."
  ]
];

/* ================= RELATED ARTICLES ================= */

const relatedArticles = [
  {
    title: "Long sales cycle: How to diagnose and fix delays with data from your CRM",
    date: "Nov 30, 2026",
    image: "long-sales-cycle.webp",
    route: null,
    description: "Explore how CRM data can help identify bottlenecks and delays in the sales process."
  },
  {
    title: "Sales pipeline visibility problems (and how to fix them)",
    date: "Nov 10, 2026",
    image: "sales-pipeline.webp",
    route: null,
    description: "Explore how accurate CRM data and pipeline tracking can improve visibility."
  },
  {
    title: "Note taking for sales reps: How to spend more time selling and less time on admin",
    date: "Oct 08, 2026",
    image: "sales-notetaking.webp",
    route: null,
    description: "Learn how organized notes and automated summaries can reduce administrative work."
  }
];

/* ================= FOOTER DATA ================= */

const footerData = {
  "Popular Features": [
    ["All Products and Features", "/"],
    ["Alchemize AEO", "/aeo"],
    ["Free Meeting Scheduler App", "/free-meeting-scheduler"],
    ["Email Tracking Software", "/free-email-tracking"],
    ["AI Content Writer", "/content"],
    ["AI Website Generator", "/content"],
    ["Email Marketing Software", "/marketing"],
    ["Lead Management Software", "/lead-management"],
    ["AI Prospecting Agent", "/prospecting-agent"],
    ["Free Website Builder", "/content"],
    ["Free Landing Page Builder", "/marketing"],
    ["Free Online Form Builder", "/marketing"],
    ["Free Chatbot Builder", "/service"],
    ["Free Live Chat Software", "/service"],
    ["Marketing Analytics", "/marketing-analytics"],
    ["Breeze Assistant", "/alchemize-assistant"],
    ["Free Web Hosting", "/content"]
  ],
  "Free Tools": [
    ["See All Free Business Tools", null],
    ["AI Search Grader", null],
    ["AI Search Sensor", null],
    ["Make My Persona", null],
    ["Email Signature Generator", null],
    ["Free Business Templates", null],
    ["Software Comparisons Library", null],
    ["Website Templates", null],
    ["Connector for Claude", null]
  ],
  "Company": [
    ["About Us", null],
    ["Careers", null],
    ["Management Team", null],
    ["Board of Directors", null],
    ["Investor Relations", null],
    ["Blog", null],
    ["Sustainability", null],
    ["Contact Us", null]
  ],
  "Customers": [
    ["Customer Support", null],
    ["Join a Local User Group", null]
  ],
  "Partners": [
    ["All Partner Programs", null],
    ["Solutions Partner Program", null],
    ["Technology Partner Program", null],
    ["Alchemize for Startups", null],
    ["Affiliate Program", null]
  ]
};

/* ================= REUSABLE IMAGE ================= */

function ArticleImage({ file, alt }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [file]);

  return failed ? (
    <div className="srd-image-fallback">
      <span>▥</span>
      <strong>{alt}</strong>
      <small>Sales Reporting & Analytics</small>
    </div>
  ) : (
    <img
      src={`${import.meta.env.BASE_URL}Sales Reporting Dashboard/${file}`}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

/* ================= INTERACTIVE DASHBOARD ================= */

function DashboardPreview({ type = "Pipeline" }) {
  const [period, setPeriod] = useState("quarter");

  const multiplier =
    period === "month" ? 1 / 3 : period === "year" ? 4 : 1;

  const money = (value) =>
    "$" + Math.round(value * multiplier).toLocaleString("en-US");

  const values = {
    Pipeline: [45, 68, 55, 82, 72, 94],
    Performance: [62, 72, 58, 86, 78, 96],
    Activity: [30, 48, 63, 50, 87, 95],
    Revenue: [35, 45, 68, 74, 88, 98],
    Forecasting: [42, 57, 65, 78, 84, 92]
  };

  return (
    <div className="srd-dashboard">
      <div className="srd-dashboard-header">
        <div>
          <small>Alchemize CRM</small>
          <h3>{type} Dashboard</h3>
        </div>

        <select
          aria-label="Dashboard time period"
          value={period}
          onChange={(event) => setPeriod(event.target.value)}
        >
          <option value="month">This month</option>
          <option value="quarter">This quarter</option>
          <option value="year">This year</option>
        </select>
      </div>

      <div className="srd-kpi-grid">
        <div>
          <small>Revenue Goal</small>
          <strong>{money(320000)}</strong>
        </div>
        <div>
          <small>Closed Revenue</small>
          <strong>{money(262000)}</strong>
        </div>
        <div>
          <small>Open Pipeline</small>
          <strong>{money(348000)}</strong>
        </div>
      </div>

      <div className="srd-dashboard-chart">
        {(values[type] || values.Pipeline).map((height, index) => (
          <div className="srd-chart-column" key={index}>
            <div className="srd-chart-bars">
              <i style={{ height: `${height}%` }} />
              <i style={{ height: `${height * 0.8}%` }} />
            </div>
            <small>
              {period === "month"
                ? `P${index + 1}`
                : period === "year"
                ? `M${index * 2 + 1}–${index * 2 + 2}`
                : `P${index + 1}`}
            </small>
          </div>
        ))}
      </div>

      <p className="srd-demo-note">
        Illustrative dashboard data — not connected to live CRM.
      </p>
    </div>
  );
}

/* ================= SALES SOFTWARE BANNER ================= */

function SalesBanner() {
  return (
    <div className="srd-sales-banner">
      <div className="srd-banner-visual">
        <div className="srd-deal-card">
          <small>New deal</small>
          <strong>$14,000</strong>
        </div>
        <div className="srd-deal-card">
          <small>New deal</small>
          <strong>$700</strong>
        </div>
        <div className="srd-deal-card">
          <small>New deal</small>
          <strong>$28,500</strong>
        </div>
      </div>

      <div className="srd-banner-content">
        <h3>Free Sales Software</h3>
        <p>Built for productivity, powered by relevance.</p>

        <ul>
          <li>✓ Sales Automation</li>
          <li>✓ Call Tracking</li>
          <li>✓ Lead Prospecting</li>
          <li>✓ And More!</li>
        </ul>

        <Link to="/sales" className="srd-btn">
          Get Free Sales Software
        </Link>
      </div>
    </div>
  );
}

/* ================= REUSABLE HEADING ================= */

function Heading({ id, children }) {
  return (
    <h2 id={id} className="srd-article-heading">
      {children}
    </h2>
  );
}

/* ================= MAIN COMPONENT ================= */

export default function SalesReportingDashboard() {
  const [contrast, setContrast] = useState(false);
  const [language, setLanguage] = useState("English");
  const [activeMenu, setActiveMenu] = useState(null);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(contents[0][0]);
  const [activeFaq, setActiveFaq] = useState(null);
  const [allRows, setAllRows] = useState(false);
  const [slide, setSlide] = useState(0);
  const [modal, setModal] = useState(null);
  const [cookies, setCookies] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [optionalCookies, setOptionalCookies] = useState(() => {
    try {
      return localStorage.getItem("srd-cookies") === "all";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    const handleScroll = () => {
      setScrolled(window.scrollY > 500);

      const current = [...contents].reverse().find(([id]) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= 150;
      });

      setActiveSection(current ? current[0] : contents[0][0]);
    };

    const handleKey = (event) => {
      if (event.key === "Escape") {
        setModal(null);
        setCookies(false);
        setActiveMenu(null);
        setSearchOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKey);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  const dialogOpen = Boolean(modal || cookies);

  useEffect(() => {
    if (!dialogOpen) return;

    const oldOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = oldOverflow;
    };
  }, [dialogOpen]);

  const scrollToSection = (id) => {
    setActiveSection(id);
    setActiveMenu(null);
    setSearchOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  const showInfo = (
    title,
    description = "This destination has not been connected yet."
  ) => {
    setCookies(false);
    setActiveMenu(null);
    setModal({ title, description });
  };

  const closeModal = () => {
    setModal(null);
    setCookies(false);
  };

  const saveCookies = () => {
    try {
      localStorage.setItem(
        "srd-cookies",
        optionalCookies ? "all" : "necessary"
      );
    } catch {
      // Storage may be unavailable.
    }

    setCookies(false);
  };

  const searchResults = contents.filter(([, title]) =>
    title.toLowerCase().includes(search.trim().toLowerCase())
  );

  const menus = {
    Blogs: [
      ["Marketing", "/marketing"],
      ["Sales", "/sales"],
      ["Service", "/customer-service-metrics"],
      ["Website", "/content"]
    ],
    Topics: [
      ["Reporting and Analytics", "#srd-metrics"],
      ["Sales Forecasting", "/ultimate-guide-sales-forecasting"],
      ["Sales Hub", "/sales"]
    ],
    Insights: [
      ["Dashboard Examples", "#srd-examples"],
      ["Role-Based Dashboards", "#srd-roles"],
      ["AI Reporting", "#srd-ai"]
    ],
    Products: [
      ["Marketing Hub", "/marketing"],
      ["Sales Hub", "/sales"],
      ["Service Hub", "/service"],
      ["Content Hub", "/content"],
      ["Smart CRM", "/smartcrm"],
      ["Forecasting Software", "/forecasting-software"]
    ]
  };

  return (
    <div className={`srd-page ${contrast ? "srd-contrast" : ""}`}>

      <a href="#srd-main" className="srd-skip">
        Skip to content
      </a>

      {/* ================= HEADER ================= */}

      <header className="srd-header">

        <div className="srd-container srd-topbar">

          <div className="srd-top-left">
            <select
              aria-label="Select a language"
              value={language}
              onChange={(event) => {
                setLanguage(event.target.value);

                if (event.target.value !== "English") {
                  showInfo(
                    "Language",
                    "This article is currently available in English."
                  );
                }
              }}
            >
              <option>English</option>
              <option>Deutsch</option>
              <option>Español</option>
              <option>Français</option>
              <option>Português</option>
            </select>

            <label className="srd-contrast-control">
              <input
                type="checkbox"
                checked={contrast}
                onChange={(event) => setContrast(event.target.checked)}
              />

              <span className="srd-switch" />

              High Contrast
            </label>
          </div>

          <button
            type="button"
            className="srd-login"
            onClick={() =>
              showInfo("Log in", "Authentication has not been connected yet.")
            }
          >
            Log in
          </button>

        </div>

        <div className="srd-nav-border">
          <nav className="srd-container srd-navbar">

            <Link to="/" className="srd-logo">
              Alchemize<span>✦</span>
            </Link>

            <div className="srd-nav-links">

              {Object.entries(menus).map(([name, items]) => (
                <div className="srd-dropdown" key={name}>

                  <button
                    type="button"
                    aria-expanded={activeMenu === name}
                    onClick={() =>
                      setActiveMenu(activeMenu === name ? null : name)
                    }
                  >
                    {name} ⌄
                  </button>

                  {activeMenu === name && (
                    <div className="srd-dropdown-menu">

                      {items.map(([label, route]) =>
                        route.startsWith("#") ? (
                          <button
                            key={label}
                            type="button"
                            onClick={() => scrollToSection(route.slice(1))}
                          >
                            {label}
                          </button>
                        ) : (
                          <Link
                            key={label}
                            to={route}
                            onClick={() => setActiveMenu(null)}
                          >
                            {label}
                          </Link>
                        )
                      )}

                    </div>
                  )}

                </div>
              ))}

            </div>

            <div className="srd-search-wrapper">

              <div className="srd-search">

                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="10" cy="10" r="6" />
                  <path d="M15 15L21 21" />
                </svg>

                <input
                  type="search"
                  placeholder="Search this article"
                  aria-label="Search this article"
                  value={search}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setSearchOpen(true);
                  }}
                />
              </div>

              {searchOpen && search.trim() && (
                <div className="srd-search-results">

                  {searchResults.length ? (
                    searchResults.map(([id, title]) => (
                      <button
                        type="button"
                        key={id}
                        onClick={() => scrollToSection(id)}
                      >
                        {title}
                      </button>
                    ))
                  ) : (
                    <p>No matching sections found.</p>
                  )}

                </div>
              )}

            </div>

            <Link to="/signup" className="srd-btn">
              Get started free
            </Link>

          </nav>
        </div>

      </header>

      <main id="srd-main">

        {/* ================= BREADCRUMB ================= */}

        <div className="srd-container srd-breadcrumb">

          <Link to="/">Home</Link>

          <span>›</span>

          <Link to="/sales">Sales</Link>

          <span>›</span>

          <Link to="/ultimate-guide-sales-forecasting">
            Sales Forecasting
          </Link>

          <span>›</span>

          <span>Sales Reporting Dashboard</span>

        </div>

        {/* ================= ARTICLE HERO ================= */}

        <section className="srd-container srd-hero">

          <div className="srd-hero-content">

            <p className="srd-eyebrow">
              REPORTING AND ANALYTICS
            </p>

            <h1>
              Sales reporting dashboard: Metrics, examples, and what works
            </h1>

            <p className="srd-author">
              Original article by: <strong>Diego Mangabeira</strong>
            </p>

            <small>Adapted from the supplied HubSpot article.</small>

          </div>

          <aside className="srd-hero-promo">

            <div className="srd-hero-deals">
              {["$14,000", "$700", "$28,500"].map((amount, index) => (
                <div className="srd-hero-deal" key={amount}>
                  <span>{["JD", "AM", "SK"][index]}</span>
                  <div>
                    <small>New deal</small>
                    <strong>{amount}</strong>
                  </div>
                </div>
              ))}
            </div>

            <p className="srd-eyebrow">
              LEARN ABOUT SALES HUB
            </p>

            <h3>Sales Software to Eliminate Friction at Every Step</h3>

            <Link to="/sales" className="srd-btn">
              Learn More
            </Link>

          </aside>

        </section>

        {/* ================= ARTICLE LAYOUT ================= */}

        <div className="srd-container srd-reading-layout">

          <aside className="srd-sidebar">

            <div className="srd-sticky">

              <h3>Table of Contents</h3>

              <nav aria-label="Table of Contents">

                {contents.map(([id, title]) => (
                  <button
                    type="button"
                    key={id}
                    className={activeSection === id ? "srd-toc-active" : ""}
                    aria-current={activeSection === id ? "location" : undefined}
                    onClick={() => scrollToSection(id)}
                  >
                    {title}
                  </button>
                ))}

              </nav>

              <Link
                to="/ultimate-guide-sales-forecasting"
                className="srd-text-link"
              >
                ← Back to Sales Forecasting Guide
              </Link>

            </div>

          </aside>

          <article className="srd-article">

            <div className="srd-main-image">
              <ArticleImage
                file="sales-reporting-dashboard.webp"
                alt="Sales reporting dashboard"
              />
            </div>

            <p className="srd-updated">
              Updated: 11/24/26
            </p>

            <p>
              Trust in sales data determines whether teams actually use
              their dashboards. Inaccurate CRM records and static reporting
              can make revenue projections difficult to understand and defend.
            </p>

            <p>
              The research cited in the supplied article highlights
              challenges with data accuracy, administrative work, and
              the time sales representatives spend on selling activities.
            </p>

            <Link to="/sales" className="srd-text-link">
              Get Started with Sales Software for Free →
            </Link>

            <p>
              This guide explains the metrics, dashboard examples,
              role-based views, governance practices, and AI-assisted
              workflows that support effective sales reporting.
            </p>

            <details className="srd-mobile-toc">
              <summary>Table of Contents</summary>

              {contents.map(([id, title]) => (
                <button
                  type="button"
                  key={id}
                  onClick={() => scrollToSection(id)}
                >
                  {title}
                </button>
              ))}
            </details>

            {/* ================= DEFINITION ================= */}

            <Heading id="srd-definition">
              What is a sales reporting dashboard?
            </Heading>

            <p>
              A sales reporting dashboard is a visual workspace that
              converts CRM deal, activity, and revenue data into
              actionable insights for sales representatives, managers,
              and business leaders.
            </p>

            <h3>How Sales Reporting Dashboards Differ from Sales Reports</h3>

            <p>
              Dashboards support continuous monitoring and operational
              decisions. Sales reports provide historical or periodic
              summaries for documentation and retrospective analysis.
            </p>

            <h3>When to Use a Live Dashboard vs. a Sales Report</h3>

            <div className="srd-comparison">

              <div>
                <h4>Live Dashboard</h4>
                <ul>
                  <li>Pipeline coverage</li>
                  <li>Deal risk</li>
                  <li>Rep activity levels</li>
                  <li>Forecast movement</li>
                  <li>Quota attainment progress</li>
                </ul>
              </div>

              <div>
                <h4>Static Sales Report</h4>
                <ul>
                  <li>Quarterly business reviews</li>
                  <li>Board reporting</li>
                  <li>Compensation reconciliations</li>
                  <li>Audit trails</li>
                  <li>Historical trend analysis</li>
                </ul>
              </div>

            </div>

            <h3>Real-World Scenario: Recovering a Slipping Quarter</h3>

            <p>
              A manager notices pipeline coverage falling from 3.2x
              to 2.4x after several deals move to the next quarter.
              A live dashboard helps the manager identify the affected
              opportunities, update forecasts, and organize corrective actions.
            </p>

            <SalesBanner />

            {/* ================= PRINCIPLES ================= */}

            <Heading id="srd-principles">
              Sales Reporting Dashboard Principles That Drive Action
            </Heading>

            <ul className="srd-detailed-list">
              {principles.map(([title, description]) => (
                <li key={title}>
                  <strong>{title}:</strong> {description}
                </li>
              ))}
            </ul>

            {/* ================= METRICS ================= */}

            <Heading id="srd-metrics">
              Sales Reporting Dashboard Metrics to Track
            </Heading>

            <p>
              Choose metrics according to your sales model,
              business objectives, and the decisions your dashboard
              needs to support.
            </p>

            <div className="srd-table-wrap">

              <table className="srd-table">

                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>Definition</th>
                  </tr>
                </thead>

                <tbody>
                  {metrics.map(([name, definition]) => (
                    <tr key={name}>
                      <td><strong>{name}</strong></td>
                      <td>{definition}</td>
                    </tr>
                  ))}
                </tbody>

              </table>

            </div>

            <div className="srd-tip">
              <strong>Pro tip:</strong> Publish the definition,
              owner, target, and action threshold for every KPI.
            </div>

            {/* ================= DASHBOARD EXAMPLES ================= */}

            <Heading id="srd-examples">
              Sales Reporting Dashboard Examples by Use Case
            </Heading>

            <p>
              Organize dashboards according to the reporting purpose
              and the decisions they help stakeholders make.
            </p>

            <div className="srd-table-wrap">

              <table className="srd-table">

                <thead>
                  <tr>
                    <th>Dashboard</th>
                    <th>Primary User</th>
                    <th>Key Metrics</th>
                    <th>Decision Purpose</th>
                  </tr>
                </thead>

                <tbody>

                  {(allRows ? dashboards : dashboards.slice(0, 3))
                    .map((dashboard) => (
                      <tr key={dashboard.name}>
                        <td><strong>{dashboard.name}</strong></td>
                        <td>{dashboard.user}</td>
                        <td>{dashboard.metrics}</td>
                        <td>{dashboard.purpose}</td>
                      </tr>
                    ))}

                </tbody>

              </table>

            </div>

            <button
              type="button"
              className="srd-outline-btn"
              aria-expanded={allRows}
              onClick={() => setAllRows((value) => !value)}
            >
              {allRows ? "Show fewer rows ↑" : "View all rows ↓"}
            </button>

            {dashboards.map((dashboard) => (
              <section className="srd-dashboard-example" key={dashboard.name}>

                <h3>{dashboard.title}</h3>

                <p>{dashboard.description}</p>

                <DashboardPreview type={dashboard.name} />

                <button
                  type="button"
                  className="srd-enlarge"
                  onClick={() => {
                    setCookies(false);
                    setModal({
                      title: dashboard.title,
                      dashboard: dashboard.name
                    });
                  }}
                >
                  Click to enlarge ↗
                </button>

                <div className="srd-tip">
                  <strong>What we like:</strong> {dashboard.tip}
                </div>

                <Link to={dashboard.route} className="srd-text-link">
                  Explore related feature →
                </Link>

              </section>
            ))}

            <SalesBanner />

            {/* ================= ROLE-BASED DASHBOARDS ================= */}

            <Heading id="srd-roles">
              Role-Based Sales Reporting Dashboards
            </Heading>

            <p>
              A single reporting system can support different
              stakeholders through customized views, thresholds,
              and review schedules.
            </p>

            {roles.map((role) => (
              <section className="srd-role-card" key={role.title}>

                <h3>{role.title}</h3>

                <p>{role.description}</p>

                <p>
                  <strong>Key metrics:</strong> {role.metrics}
                </p>

                <p>
                  <strong>Cadence:</strong> {role.cadence}
                </p>

                <p>
                  <strong>Best for:</strong> {role.bestFor}
                </p>

              </section>
            ))}

            {/* ================= AI REPORTING ================= */}

            <Heading id="srd-ai">
              From Reporting to Action With AI
            </Heading>

            <p>
              AI-assisted reporting can transform dashboard signals
              into alerts, summaries, and suggested next actions.
            </p>

            <div className="srd-article-image">
              <ArticleImage
                file="ai-guided-selling.webp"
                alt="AI guided selling and reporting"
              />
            </div>

            <p>
              Sales assistants can help identify deal patterns,
              prepare customer follow-ups, and provide guidance
              based on CRM information.
            </p>

            <div className="srd-ai-links">

              {[
                ["Breeze Assistant", "/alchemize-assistant"],
                ["AI Guided Selling", "/ai-guided-selling"],
                ["Conversation Intelligence", "/conversation-intelligence"]
              ].map(([title, route]) => (
                <Link to={route} key={route}>
                  <span>✦</span>
                  <strong>{title}</strong>
                  <small>Explore feature →</small>
                </Link>
              ))}

            </div>

            {/* ================= BUILD DASHBOARD ================= */}

            <Heading id="srd-build">
              How to Build a Sales Reporting Dashboard
            </Heading>

            <p>
              Build dashboards using a consistent sequence of
              metric definition, CRM data mapping, reporting
              configuration, permissions, and usability testing.
            </p>

            <div className="srd-article-image">
              <ArticleImage
                file="build-sales-reporting.webp"
                alt="Building a sales reporting dashboard"
              />
            </div>

            {buildSteps.map(([title, description], index) => (
              <section className="srd-build-step" key={title}>

                <div className="srd-step-number">
                  {index + 1}
                </div>

                <div>
                  <h3>Step {index + 1}: {title}</h3>
                  <p>{description}</p>

                  {index === 1 && (
                    <Link to="/smartcrm" className="srd-text-link">
                      Explore Smart CRM →
                    </Link>
                  )}

                  {index === 3 && (
                    <Link to="/sales-analytics-report" className="srd-text-link">
                      Explore Sales Analytics & Reporting →
                    </Link>
                  )}
                </div>

              </section>
            ))}

            {/* ================= GOVERNANCE ================= */}

            <Heading id="srd-governance">
              Driving Adoption and Governance
            </Heading>

            <p>
              Reporting adoption depends on clear ownership,
              trusted data, regular reviews, and effective
              communication with dashboard users.
            </p>

            <ul className="srd-detailed-list">
              {governance.map(([title, description]) => (
                <li key={title}>
                  <strong>{title}.</strong> {description}
                </li>
              ))}
            </ul>

            {/* ================= FAQ ================= */}

            <Heading id="srd-faq">
              Frequently Asked Questions About Sales Reporting Dashboards
            </Heading>

            <div className="srd-faq-list">

              {faqs.map(([question, answer], index) => (
                <div className="srd-faq-item" key={question}>

                  <button
                    type="button"
                    className="srd-faq-question"
                    aria-expanded={activeFaq === index}
                    aria-controls={`srd-faq-answer-${index}`}
                    onClick={() =>
                      setActiveFaq(activeFaq === index ? null : index)
                    }
                  >
                    <span>{question}</span>
                    <span>{activeFaq === index ? "−" : "+"}</span>
                  </button>

                  <div
                    className="srd-faq-answer"
                    id={`srd-faq-answer-${index}`}
                    hidden={activeFaq !== index}
                  >
                    <p>{answer}</p>
                  </div>

                </div>
              ))}

            </div>

            {/* ================= CONCLUSION ================= */}

            <Heading id="srd-conclusion">
              Build a sales reporting dashboard that your team actually uses.
            </Heading>

            <p>
              Effective dashboards combine standardized metrics,
              reliable CRM information, appropriate role-based views,
              and a regular review process. Their value comes from
              the decisions and actions they help your team take.
            </p>

            <SalesBanner />

            {/* ================= TOPICS ================= */}

            <div className="srd-topics">

              <strong>Topics:</strong>

              <Link to="/sales-analytics-report">
                Reporting and Analytics
              </Link>

              <Link to="/ultimate-guide-sales-forecasting">
                Sales Forecasting
              </Link>

              <Link to="/sales">Sales Hub</Link>

            </div>

          </article>

        </div>

        {/* ================= RELATED ARTICLES ================= */}

        <section className="srd-related">

          <div className="srd-container">

            <div className="srd-related-heading">

              <h2>Related Articles</h2>

              <div className="srd-carousel-controls">

                <button
                  type="button"
                  aria-label="Previous article"
                  onClick={() =>
                    setSlide((value) =>
                      (value + relatedArticles.length - 1) %
                      relatedArticles.length
                    )
                  }
                >
                  ←
                </button>

                <button
                  type="button"
                  aria-label="Next article"
                  onClick={() =>
                    setSlide((value) =>
                      (value + 1) % relatedArticles.length
                    )
                  }
                >
                  →
                </button>

              </div>

            </div>

            <div className="srd-related-grid">

              {[0, 1, 2].map((index) => {

                const article =
                  relatedArticles[
                    (slide + index) % relatedArticles.length
                  ];

                const card = (
                  <>
                    <div className="srd-related-image">
                      <ArticleImage
                        file={article.image}
                        alt={article.title}
                      />
                    </div>

                    <div className="srd-related-content">
                      <h3>{article.title}</h3>
                      <small>{article.date}</small>
                      <strong>Read more →</strong>
                    </div>
                  </>
                );

                return article.route ? (
                  <Link
                    key={article.title}
                    to={article.route}
                    className="srd-related-card"
                  >
                    {card}
                  </Link>
                ) : (
                  <button
                    key={article.title}
                    type="button"
                    className="srd-related-card"
                    onClick={() =>
                      showInfo(article.title, article.description)
                    }
                  >
                    {card}
                  </button>
                );

              })}

            </div>

          </div>

        </section>

        <div className="srd-container srd-back">

          <Link
            to="/ultimate-guide-sales-forecasting"
            className="srd-outline-btn"
          >
            ← Back to Ultimate Guide to Sales Forecasting
          </Link>

        </div>

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="srd-footer">

        <div className="srd-container">

          <div className="srd-footer-grid">

            {Object.entries(footerData).map(([title, links]) => (
              <div className="srd-footer-column" key={title}>

                <h3>{title}</h3>

                {links.map(([label, route]) =>
                  route ? (
                    <Link key={label} to={route}>{label}</Link>
                  ) : (
                    <button
                      key={label}
                      type="button"
                      onClick={() => showInfo(label)}
                    >
                      {label}
                    </button>
                  )
                )}

              </div>
            ))}

          </div>

          <div className="srd-social">

            {[
              ["Facebook", "f"],
              ["Instagram", "◎"],
              ["YouTube", "▶"],
              ["Twitter", "𝕏"],
              ["LinkedIn", "in"],
              ["Reddit", "●"],
              ["TikTok", "♪"]
            ].map(([name, symbol]) => (
              <button
                key={name}
                type="button"
                aria-label={name}
                title={name}
                onClick={() =>
                  showInfo(
                    name,
                    "The official social profile has not been connected yet."
                  )
                }
              >
                {symbol}
              </button>
            ))}

          </div>

          <div className="srd-footer-bottom">

            <Link to="/" className="srd-footer-logo">
              Alchemize<span>✦</span>
            </Link>

            <p>
              Copyright © {new Date().getFullYear()} Alchemize Technologies.
            </p>

            <div className="srd-legal-links">

              {[
                "Legal Center",
                "Privacy Policy",
                "Security",
                "Website Accessibility"
              ].map((title) => (
                <button
                  key={title}
                  type="button"
                  onClick={() => showInfo(title)}
                >
                  {title}
                </button>
              ))}

              <button
                type="button"
                onClick={() => {
                  setModal(null);
                  setCookies(true);
                }}
              >
                Manage Cookies
              </button>

            </div>

          </div>

        </div>

      </footer>

      {/* ================= BACK TO TOP ================= */}

      {scrolled && !dialogOpen && (
        <button
          type="button"
          className="srd-back-top"
          aria-label="Back to top"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
        >
          ↑
        </button>
      )}

      {/* ================= MODAL ================= */}

      {dialogOpen && (
        <div className="srd-overlay" onClick={closeModal}>

          <section
            className={`srd-modal ${modal?.dashboard ? "srd-modal-wide" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-label={cookies ? "Cookie preferences" : modal?.title}
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              className="srd-close"
              aria-label="Close"
              autoFocus
              onClick={closeModal}
            >
              ×
            </button>

            {cookies ? (
              <>
                <h2>Manage Cookies</h2>

                <p>Choose your optional cookie preferences.</p>

                <label className="srd-cookie-row">
                  Necessary cookies
                  <input type="checkbox" checked disabled />
                </label>

                <label className="srd-cookie-row">
                  Optional cookies
                  <input
                    type="checkbox"
                    checked={optionalCookies}
                    onChange={(event) =>
                      setOptionalCookies(event.target.checked)
                    }
                  />
                </label>

                <button
                  type="button"
                  className="srd-btn"
                  onClick={saveCookies}
                >
                  Save preferences
                </button>
              </>
            ) : modal?.dashboard ? (
              <>
                <h2>{modal.title}</h2>

                <DashboardPreview type={modal.dashboard} />
              </>
            ) : (
              <>
                <h2>{modal?.title}</h2>

                <p>{modal?.description}</p>

                <button
                  type="button"
                  className="srd-btn"
                  onClick={closeModal}
                >
                  Close
                </button>
              </>
            )}

          </section>

        </div>
      )}

    </div>
  );
}