import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/* ================= FEATURE DATA ================= */

const featureSections = [
  {
    title: "Empower your team with full business forecasting.",
    description:
      "With forecasting tools, reps and managers are armed with the insights they need, and leadership has a comprehensive view of team projections. Maintain control through forecast permissions and drive informed decision-making.",
    kind: "accuracy",
    image: "forecast-accuracy.webp"
  },
  {
    title: "Enhance decisions with complete forecasts.",
    description:
      "The team rollup view enables sales and service managers to quickly see a high-level forecast broken down by team. Managers can drill into team performance to set their teams up for success.",
    kind: "team",
    image: "ai-forecasting.webp"
  },
  {
    title: "Forecast across multiple pipelines.",
    description:
      "Simplify forecasting without exporting deal data to spreadsheets. Instantly view sales revenue by month or quarter, while service teams track renewals and upgrades in their own pipeline.",
    kind: "pipeline",
    image: "pipeline-forecasts.webp"
  },
  {
    title: "Leverage forecast reporting and analytics.",
    description:
      "Explore performance metrics and sales analytics for comprehensive team insights. Utilize forecast categories, weighted pipelines, historical snapshots, and customizable filters to enhance decision-making.",
    kind: "analytics",
    image: "forecast-analytics.webp"
  }
];

/* ================= TRUSTED BRANDS ================= */

const brands = [
  {
    name: "Frontify",
    image: "frontify-logo-1.webp",
    url: "https://www.frontify.com/"
  },
  {
    name: "Loom",
    image: "loom-logo-2.webp",
    url: "https://www.loom.com/"
  },
  {
    name: "Trello",
    image: "logo-gradient-blue-trello.webp",
    url: "https://trello.com/"
  },
  {
    name: "VMware",
    image: "partners-login-vmware-png-logo-10-1.webp",
    url: "https://www.vmware.com/"
  },
  {
    name: "Monday.com",
    image: "Monday.com Logo-1.webp",
    url: "https://monday.com/"
  },
  {
    name: "SurveyMonkey",
    image: "SurveyMonkey-Logo.webp",
    url: "https://www.surveymonkey.com/"
  }
];

/* ================= RELATED RESOURCES ================= */
const resources = [
  {
    title: "The Ultimate Guide to Sales Forecasting",
    description: "Learn how to create accurate sales forecasts for your sales team or business.",
    action: "Read this ultimate guide",
    image: "sales-forecasting-guide.webp",
    icon: "▤",
    route: "/ultimate-guide-sales-forecasting",
    content: "Define your forecasting period, review historical sales data, and evaluate active opportunities."
  },
  {
    title: "How to Do Sales Forecasting in Smart CRM",
    description: "Read this if you’ve struggled to forecast sales for your company.",
    action: "Learn how to do sales forecasting",
    image: "smart-crm-forecasting.webp",
    icon: "▥",
    route: "/sales-forecasting-crm",
    content: "Organize your deal pipelines, assign deal probabilities, define forecast categories, and configure revenue goals."
  },
  {
    title: "The Best Sales Forecasting Software",
    description: "Explore forecasting software that can help you predict, monitor, and optimize your deal pipeline.",
    action: "See the best forecasting software list",
    image: "best-forecasting-software.webp",
    icon: "↗",
    route: "/best-sales-forecasting",
    content: "Compare sales forecasting platforms according to reporting, CRM integrations, and forecasting capabilities."
  }
];

/* ================= FAQ DATA ================= */

const faqs = [
  {
    question: "What is forecasting software?",
    answer:
      "Forecasting software helps businesses estimate future revenue using historical sales data, active deals, pipeline probabilities and sales performance."
  },
  {
    question: "How is the forecast hierarchy set in the CRM?",
    answer:
      "Forecast hierarchies can be organized by users, managers and teams. Managers can review individual forecasts and roll them up into team-level revenue projections."
  },
  {
    question:
      "Is the forecasting tool built for sales teams? How do service teams use it?",
    answer:
      "Sales teams can forecast new revenue, while service teams can use forecasting to track renewals, upgrades, expansion opportunities and expected customer revenue."
  },
  {
    question: "Can I limit permissions in the forecasting tool?",
    answer:
      "Forecasting permissions can be configured according to user roles and responsibilities in a supported CRM implementation."
  },
  {
    question: "How accurate are revenue predictions?",
    answer:
      "Forecast accuracy depends on the quality of CRM data, deal probabilities, historical performance and how consistently opportunities are updated. Forecasts are estimates rather than guaranteed outcomes."
  },
  {
    question: "Can I customize forecasts for different use cases?",
    answer:
      "Forecasts can be customized using different pipelines, reporting periods, revenue goals, forecast categories and deal probabilities."
  }
];

/* ================= POPULAR FEATURES ================= */

const popularFeatures = [
  {
    title: "Free Meeting Scheduler",
    description:
      "Add a meeting scheduler link to your website and emails to book more appointments.",
    route: "/free-meeting-scheduler",
    icon: "◷"
  },
  {
    title: "Free Email Tracking Software",
    description:
      "Get notified when leads open your emails so you can close more deals with timely follow-ups.",
    route: "/free-email-tracking",
    icon: "✉"
  },
  {
    title: "Sales Automation Tools",
    description:
      "Automate lead rotation, follow-ups, and more with workflows and sequences.",
    route: "/sales-automation",
    icon: "⚙"
  },
  {
    title: "Conversation Intelligence",
    description:
      "Improve sales coaching with insights from customer conversations.",
    route: "/conversation-intelligence",
    icon: "◉"
  },
  {
    title: "Deal Scoring",
    description:
      "Prioritize high-value deals and identify the best sales opportunities.",
    route: "/deal-scoring",
    icon: "◎"
  },
  {
    title: "Sales Analytics & Reporting",
    description:
      "Track sales performance and make better business decisions.",
    route: "/sales-analytics-report",
    icon: "▥"
  },
  {
    title: "Deal Pipeline",
    description:
      "Manage your deals throughout the complete sales process.",
    route: "/deal-pipeline",
    icon: "▤"
  },
  {
    title: "Sales Methodology Scoring",
    description:
      "Standardize your sales framework and improve deal execution.",
    route: "/sales-methodology-scoring",
    icon: "✓"
  },
  {
    title: "Lead Management Software",
    description:
      "Organize, manage and prioritize your sales leads.",
    route: "/lead-management",
    icon: "♧"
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

/* ================= IMAGE PATH ================= */

const imagePath = (name) =>
  `${import.meta.env.BASE_URL}Forecasting Software/${name}`;

/* ================= SAMPLE DASHBOARD ================= */

function ForecastDashboard({ kind = "pipeline" }) {
  const [period, setPeriod] = useState("quarter");
  const [pipeline, setPipeline] = useState("sales");

  const multiplier =
    (period === "month" ? 0.33 : period === "year" ? 4 : 1) *
    (pipeline === "service" ? 0.6 : pipeline === "renewal" ? 0.8 : 1);

  const formatMoney = (amount) =>
    "$" + Math.round(amount * multiplier).toLocaleString("en-US");

  const headings = {
    hero: "Sales Forecast",
    overview: "Forecast overview",
    accuracy: "Forecast accuracy",
    team: "Team forecast",
    pipeline: "Pipeline forecast",
    analytics: "Forecast analytics"
  };

  const rows = [
    ["Sales Team A", 85000, 68000, 80],
    ["Sales Team B", 75000, 63000, 84],
    ["Sales Team C", 95000, 79000, 83],
    ["Sales Team D", 65000, 52000, 80]
  ];

  return (
    <div className="fs-dashboard">

      <div className="fs-dashboard-header">

        <div>
          <span className="fs-dashboard-brand">
            Alchemize CRM
          </span>

          <h3>{headings[kind] || "Forecast"}</h3>
        </div>

        <span className="fs-live">
          Demo workspace
        </span>

      </div>

      <div className="fs-dashboard-filters">

        <label>
          Pipeline

          <select
            value={pipeline}
            onChange={(e) => setPipeline(e.target.value)}
          >
            <option value="sales">Sales Pipeline</option>
            <option value="service">Service Pipeline</option>
            <option value="renewal">Renewal Pipeline</option>
          </select>
        </label>

        <label>
          Time frame

          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option value="month">This month</option>
            <option value="quarter">This quarter</option>
            <option value="year">This year</option>
          </select>
        </label>

      </div>

      <div className="fs-dashboard-kpis">

        <div>
          <small>Revenue goal</small>
          <strong>{formatMoney(320000)}</strong>
        </div>

        <div>
          <small>Closed revenue</small>
          <strong>{formatMoney(262000)}</strong>
        </div>

        <div>
          <small>Weighted pipeline</small>
          <strong>{formatMoney(348000)}</strong>
        </div>

      </div>

      {kind === "team" || kind === "pipeline" ? (

        <div className="fs-table-wrap">

          <table className="fs-dashboard-table">

            <thead>
              <tr>
                <th>Team</th>
                <th>Revenue goal</th>
                <th>Closed revenue</th>
                <th>Progress</th>
              </tr>
            </thead>

            <tbody>

              {rows.map(([name, goal, revenue, progress]) => (

                <tr key={name}>

                  <td>
                    {pipeline === "sales"
                      ? name
                      : name.replace(
                          "Sales",
                          pipeline === "service" ? "Service" : "Renewal"
                        )}
                  </td>

                  <td>{formatMoney(goal)}</td>
                  <td>{formatMoney(revenue)}</td>

                  <td>

                    <div className="fs-progress">

                      <i style={{ width: `${progress}%` }} />

                    </div>

                    <small>{progress}%</small>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      ) : (

        <div className="fs-chart-section">

          <div className="fs-chart-heading">
            <b>
              {kind === "accuracy"
                ? "Forecast vs actual revenue"
                : "Revenue performance"}
            </b>

            <small>
              <span className="fs-dot" />
              Forecast
            </small>
          </div>

          <div className="fs-chart">

            {[42, 58, 48, 75, 65, 89].map((height, index) => (

              <div className="fs-chart-column" key={index}>

                <div className="fs-chart-bars">

                  <i style={{ height: `${height}%` }} />

                  <i
                    style={{
                      height: `${Math.max(10, height - 13)}%`
                    }}
                  />

                </div>

                <small>
                  {period === "month"
                    ? `W${index + 1}`
                    : ["Jan", "Feb", "Mar", "Apr", "May", "Jun"][index]}
                </small>

              </div>

            ))}

          </div>

        </div>

      )}

      <div className="fs-dashboard-note">
        Illustrative forecasting data — not live CRM results.
      </div>

    </div>
  );
}

/* ================= DASHBOARD IMAGE ================= */

function ForecastVisual({ image, kind, onEnlarge }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [image]);

  return (
    <div className="fs-visual">

      {image && !failed ? (

        <button
          type="button"
          className="fs-image-button"
          onClick={onEnlarge}
          aria-label="Enlarge forecasting preview"
        >

          <img
            src={imagePath(image)}
            alt="Forecasting software dashboard"
            loading="lazy"
            onError={() => setFailed(true)}
          />

        </button>

      ) : (

        <ForecastDashboard kind={kind} />

      )}

      <button
        type="button"
        className="fs-enlarge"
        onClick={onEnlarge}
      >
        Click to enlarge ↗
      </button>

    </div>
  );
}

/* ================= BRAND LOGO ================= */

function BrandLogo({ brand }) {
  const [failed, setFailed] = useState(false);

  return (
    <a
      href={brand.url}
      target="_blank"
      rel="noopener noreferrer"
      className="fs-brand-card"
      aria-label={`Visit ${brand.name}`}
    >

      {!failed ? (

        <img
          src={imagePath(brand.image)}
          alt={brand.name}
          loading="lazy"
          onError={() => setFailed(true)}
        />

      ) : (

        <strong>{brand.name}</strong>

      )}

    </a>
  );
}

/* ================= RESOURCE IMAGE ================= */

function ResourceImage({ resource }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="fs-resource-image">

      {!failed ? (

        <img
          src={imagePath(resource.image)}
          alt={resource.title}
          loading="lazy"
          onError={() => setFailed(true)}
        />

      ) : (

        <div className="fs-resource-placeholder">
          <span>{resource.icon}</span>
          <small>Sales Forecasting</small>
        </div>

      )}

    </div>
  );
}

/* ================= ENLARGED IMAGE ================= */

function EnlargedPreview({ preview }) {
  const [failed, setFailed] = useState(false);

  return preview.image && !failed ? (

    <img
      className="fs-expanded-image"
      src={imagePath(preview.image)}
      alt="Expanded forecasting dashboard"
      onError={() => setFailed(true)}
    />

  ) : (

    <ForecastDashboard kind={preview.kind} />

  );
}

/* ================= MAIN COMPONENT ================= */

export default function ForecastingSoftware() {

  const [language, setLanguage] = useState("English");
  const [contrast, setContrast] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);
  const [slide, setSlide] = useState(0);

  const [preview, setPreview] = useState(null);
  const [selectedResource, setSelectedResource] = useState(null);
  const [info, setInfo] = useState(null);
  const [cookiesOpen, setCookiesOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);

  const [demoName, setDemoName] = useState("");
  const [demoEmail, setDemoEmail] = useState("");
  const [demoCompany, setDemoCompany] = useState("");
  const [demoMessage, setDemoMessage] = useState("");

  const [optionalCookies, setOptionalCookies] = useState(() => {
    try {
      return localStorage.getItem("fs-cookie-preferences") === "all";
    } catch {
      return false;
    }
  });

  /* ================= PAGE LOAD ================= */

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setPreview(null);
        setSelectedResource(null);
        setInfo(null);
        setCookiesOpen(false);
        setDemoOpen(false);
        setActiveMenu(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  /* ================= MODAL SCROLL LOCK ================= */

  const modalOpen = Boolean(
    preview ||
    selectedResource ||
    info ||
    cookiesOpen ||
    demoOpen
  );

  useEffect(() => {
    if (!modalOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [modalOpen]);

  /* ================= MODAL FUNCTIONS ================= */

  const closeModal = () => {
    setPreview(null);
    setSelectedResource(null);
    setInfo(null);
    setCookiesOpen(false);
    setDemoOpen(false);
  };

  const showInfo = (
    title,
    description = "This destination has not been connected yet."
  ) => {
    closeModal();
    setActiveMenu(null);
    setInfo({ title, description });
  };

  const openPreview = (image, kind) => {
    closeModal();
    setPreview({ image, kind });
  };

  const openResource = (resource) => {
    closeModal();
    setSelectedResource(resource);
  };

  const openDemo = () => {
    closeModal();
    setDemoMessage("");
    setDemoOpen(true);
  };

  /* ================= DEMO FORM ================= */

  const handleDemoSubmit = (event) => {
    event.preventDefault();

    if (
      !demoName.trim() ||
      !demoEmail.trim() ||
      !demoCompany.trim()
    ) {
      setDemoMessage("Please complete all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(demoEmail.trim())) {
      setDemoMessage("Please enter a valid email address.");
      return;
    }

    setDemoMessage(
      "Your details are ready. A backend connection is required to submit this demo request."
    );
  };

  /* ================= COOKIE SETTINGS ================= */

  const saveCookies = () => {
    try {
      localStorage.setItem(
        "fs-cookie-preferences",
        optionalCookies ? "all" : "necessary"
      );
    } catch {
      // Local storage may be unavailable.
    }

    setCookiesOpen(false);
  };

  /* ================= NAVIGATION DATA ================= */

  const menus = {
    About: [
      ["About Alchemize", null],
      ["Our Company", null],
      ["Contact Us", null]
    ],

    Products: [
      ["Marketing Hub", "/marketing"],
      ["Sales Hub", "/sales"],
      ["Service Hub", "/service"],
      ["Content Hub", "/content"],
      ["Data Hub", "/data"],
      ["Revenue Hub", "/revenue"],
      ["Smart CRM", "/smartcrm"],
      ["Agent Hub", "/agent"]
    ],

    Solutions: [
      ["Small Business", "/smallbuisness"],
      ["Customer Platform", "/customerplatform"],
      ["Sales Automation", "/sales-automation"],
      ["Lead Management", "/lead-management"],
      ["Forecasting Software", "/forecasting-software"]
    ],

    Resources: [
      ["Related Resources", "#fs-resources"],
      ["Frequently Asked Questions", "#fs-faq"],
      ["Sales Hub Academy", "/sales-hub-academy"],
      ["Conversation Intelligence", "/conversation-intelligence"],
      ["Customer Service Metrics", "/customer-service-metrics"]
    ]
  };

  return (
    <div
      className={`fs-page ${contrast ? "fs-high-contrast" : ""}`}
    >

      <a href="#fs-main" className="fs-skip">
        Skip to content
      </a>

      {/* ================= HEADER ================= */}

      <header className="fs-header">

        <div className="fs-container fs-topbar">

          <div className="fs-top-left">

            <select
              aria-label="Select a language"
              value={language}
              onChange={(e) => {
                setLanguage(e.target.value);

                if (e.target.value !== "English") {
                  showInfo(
                    "Language",
                    "This page is currently available in English."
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

            <label className="fs-contrast-control">

              <input
                type="checkbox"
                checked={contrast}
                onChange={(e) => setContrast(e.target.checked)}
              />

              <span className="fs-switch" />

              High Contrast

            </label>

          </div>

          <div className="fs-top-right">

            <button
              type="button"
              onClick={() => showInfo("Customer Support")}
            >
              Customer Support
            </button>

            <button type="button" onClick={openDemo}>
              Contact Sales
            </button>

            <button
              type="button"
              onClick={() =>
                showInfo(
                  "Log in",
                  "Login authentication has not been connected yet."
                )
              }
            >
              Log in
            </button>

          </div>

        </div>

        {/* ================= NAVBAR ================= */}

        <div className="fs-nav-border">

          <nav className="fs-container fs-navbar">

            <Link to="/" className="fs-logo">
              Alchemize<span>✦</span>
            </Link>

            <div className="fs-nav-links">

              {Object.entries(menus).map(([name, items]) => (

                <div className="fs-dropdown" key={name}>

                  <button
                    type="button"
                    aria-expanded={activeMenu === name}
                    onClick={() =>
                      setActiveMenu(
                        activeMenu === name ? null : name
                      )
                    }
                  >

                    {name}

                    <span>⌄</span>

                  </button>

                  {activeMenu === name && (

                    <div className="fs-dropdown-menu">

                      {items.map(([label, path]) => (

                        !path ? (

                          <button
                            type="button"
                            key={label}
                            onClick={() => showInfo(label)}
                          >
                            {label}
                          </button>

                        ) : path.startsWith("#") ? (

                          <a
                            key={label}
                            href={path}
                            onClick={() => setActiveMenu(null)}
                          >
                            {label}
                          </a>

                        ) : (

                          <Link
                            key={label}
                            to={path}
                            onClick={() => setActiveMenu(null)}
                          >
                            {label}
                          </Link>

                        )

                      ))}

                    </div>

                  )}

                </div>

              ))}

              <Link to="/sales">Pricing</Link>

            </div>

            <button
              type="button"
              className="fs-btn fs-btn-orange"
              onClick={() => window.location.assign("/demo")}
            >
              Get a demo
            </button>

          </nav>

        </div>

      </header>

      <main id="fs-main">

        {/* ================= BREADCRUMB ================= */}

        <div className="fs-container fs-breadcrumb">

          <Link to="/">All Products</Link>

          <span>›</span>

          <Link to="/sales">Sales Hub</Link>

          <span>›</span>

          <span>Forecasting Software</span>

        </div>

        {/* ================= HERO SECTION ================= */}

        <section className="fs-hero">

          <div className="fs-container fs-hero-layout">

            <div className="fs-hero-content">

              <p className="fs-eyebrow">
                SALES HUB
              </p>

              <h1>Forecasting Software</h1>

              <p>
                Sales forecasting software that turns pipeline
                data into reliable revenue predictions so you
                can consistently work toward your quarterly targets.
              </p>

              <button
                type="button"
                className="fs-btn fs-btn-orange fs-hero-btn"
                onClick={() => window.location.assign("/demo")}
              >
                Get a demo
              </button>

            </div>

            <ForecastVisual
              image="forecast-hero.webp"
              kind="hero"
              onEnlarge={() =>
                openPreview("forecast-hero.webp", "hero")
              }
            />

          </div>

        </section>

        {/* ================= BENEFITS ================= */}

        <section className="fs-container fs-benefits">

          {[
            "Turn pipeline data into accurate revenue predictions",
            "Eliminate spreadsheet forecasting with an easy-to-use projection interface",
            "Power more productive 1:1s with rep-specific performance insights"
          ].map((benefit) => (

            <div key={benefit} className="fs-benefit">

              <span className="fs-check">✓</span>

              <p>{benefit}</p>

            </div>

          ))}

        </section>

        {/* ================= INTRODUCTION ================= */}

        <section className="fs-container fs-intro">

          <ForecastVisual
            image="forecast-overview.webp"
            kind="overview"
            onEnlarge={() =>
              openPreview("forecast-overview.webp", "overview")
            }
          />

          <div className="fs-feature-content">

            <h2>Powerful and easy forecasting software.</h2>

            <p>
              Whether you’re checking progress toward your goal,
              estimating where you’ll end up this quarter, or
              looking for a home base for your one-on-one meetings,
              forecasting tools help sales and service teams
              plan their revenue.
            </p>

            <p>
              With customizable forecast categories and models,
              you can tailor the forecasting process to match
              your business needs.
            </p>

          </div>

        </section>

        {/* ================= TRUSTED BRANDS ================= */}

        <section className="fs-trusted">

          <div className="fs-container">

            <p>TRUSTED BY</p>

            <div className="fs-brand-grid">

              {brands.map((brand) => (
                <BrandLogo key={brand.name} brand={brand} />
              ))}

            </div>

            <small className="fs-brand-note">
              Reference brands from the original HubSpot page.
            </small>

          </div>

        </section>

        {/* ================= FEATURE SECTIONS ================= */}

        <section className="fs-container fs-features">

          {featureSections.map((feature, index) => (

            <article
              className={`fs-feature-section ${
                index % 2 === 0 ? "fs-reverse" : ""
              }`}
              key={feature.title}
            >

              <ForecastVisual
                image={feature.image}
                kind={feature.kind}
                onEnlarge={() =>
                  openPreview(feature.image, feature.kind)
                }
              />

              <div className="fs-feature-content">

                <h2>{feature.title}</h2>

                <p>{feature.description}</p>

              </div>

            </article>

          ))}

        </section>

        {/* ================= CONTACT SECTION ================= */}

        <section className="fs-contact">

          <div className="fs-container">

            <h2>
              Have questions? Give us a call and we'll walk you through it.
            </h2>

            <button
              type="button"
              className="fs-btn fs-btn-outline"
              onClick={openDemo}
            >
              <span aria-hidden="true">☎</span>
              Contact Sales
            </button>

          </div>

        </section>

        {/* ================= RELATED RESOURCES ================= */}

        <section
          className="fs-container fs-resources"
          id="fs-resources"
        >
        
          <div className="fs-section-heading">
        
            <h2>Related Resources</h2>
        
            <p>
              If you’re interested in forecasting software,
              these related resources may help.
            </p>
        
          </div>
        
          <div className="fs-resource-grid">
        
            {resources.map((resource) => (
        
              <article
                key={resource.title}
                className="fs-resource-card"
              >
        
                {/* ================= CLICKABLE IMAGE ================= */}
        
                {resource.route ? (
        
                  <Link
                    to={resource.route}
                    className="fs-resource-image-button"
                    aria-label={resource.title}
                  >
                    <ResourceImage resource={resource} />
                  </Link>
        
                ) : (
        
                  <button
                    type="button"
                    className="fs-resource-image-button"
                    aria-label={resource.title}
                    onClick={() => openResource(resource)}
                  >
                    <ResourceImage resource={resource} />
                  </button>
        
                )}
        
                {/* ================= RESOURCE CONTENT ================= */}
        
                <div className="fs-resource-content">
        
                  <h3>
        
                    {resource.route ? (
        
                      <Link
                        to={resource.route}
                        className="fs-title-button"
                      >
                        {resource.title}
                      </Link>
        
                    ) : (
        
                      <button
                        type="button"
                        className="fs-title-button"
                        onClick={() => openResource(resource)}
                      >
                        {resource.title}
                      </button>
        
                    )}
        
                  </h3>
        
                  <p>
                    {resource.description}
                  </p>
        
                  {/* ================= READ MORE LINK ================= */}
        
                  {resource.route ? (
        
                    <Link
                      to={resource.route}
                      className="fs-resource-link"
                    >
                      {resource.action} →
                    </Link>
        
                  ) : (
        
                    <button
                      type="button"
                      className="fs-resource-link"
                      onClick={() => openResource(resource)}
                    >
                      {resource.action} →
                    </button>
        
                  )}
        
                </div>
        
              </article>
        
            ))}
        
          </div>
        
        </section>

        {/* ================= FREQUENTLY ASKED QUESTIONS ================= */}

        <section className="fs-faq-section" id="fs-faq">

          <div className="fs-container">

            <div className="fs-section-heading">

              <h2>Frequently Asked Questions</h2>

              <p>
                Find quick answers to common questions about
                forecasting software.
              </p>

            </div>

            <div className="fs-faq-grid">

              {faqs.map((faq, index) => (

                <div
                  key={faq.question}
                  className={`fs-faq-item ${
                    activeFaq === index ? "fs-faq-active" : ""
                  }`}
                >

                  <button
                    type="button"
                    className="fs-faq-question"
                    aria-expanded={activeFaq === index}
                    aria-controls={`fs-answer-${index}`}
                    onClick={() =>
                      setActiveFaq(
                        activeFaq === index ? null : index
                      )
                    }
                  >

                    <span>{faq.question}</span>

                    <span className="fs-faq-icon">
                      {activeFaq === index ? "−" : "+"}
                    </span>

                  </button>

                  <div
                    id={`fs-answer-${index}`}
                    className="fs-faq-answer"
                    hidden={activeFaq !== index}
                  >

                    <p>{faq.answer}</p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* ================= POPULAR FEATURES CAROUSEL ================= */}

        <section className="fs-container fs-popular">

          <div className="fs-section-heading">

            <h2>Popular Features in Alchemize</h2>

            <p>
              Explore forecasting functionality alongside Sales Hub
              and Service Hub features.
            </p>

          </div>

          <div className="fs-carousel-controls">

            <button
              type="button"
              aria-label="Previous features"
              onClick={() =>
                setSlide(
                  (previous) =>
                    (previous + popularFeatures.length - 1) %
                    popularFeatures.length
                )
              }
            >
              ← Previous
            </button>

            <button
              type="button"
              aria-label="Next features"
              onClick={() =>
                setSlide(
                  (previous) =>
                    (previous + 1) % popularFeatures.length
                )
              }
            >
              Next →
            </button>

          </div>

          <div className="fs-popular-grid">

            {[0, 1, 2].map((index) => {

              const feature =
                popularFeatures[
                  (slide + index) % popularFeatures.length
                ];

              return (

                <Link
                  key={feature.route}
                  to={feature.route}
                  className="fs-popular-card"
                >

                  <span className="fs-popular-icon">
                    {feature.icon}
                  </span>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                  <strong>Explore feature →</strong>

                </Link>

              );

            })}

          </div>

          <div className="fs-carousel-dots">

            {popularFeatures.map((feature, index) => (

              <button
                type="button"
                key={feature.route}
                aria-label={`Show ${feature.title}`}
                aria-current={slide === index ? "true" : undefined}
                className={slide === index ? "fs-dot-active" : ""}
                onClick={() => setSlide(index)}
              />

            ))}

          </div>

        </section>

        {/* ================= BOTTOM CTA ================= */}

        <section className="fs-bottom-cta">

          <div className="fs-container">

            <h2>Start forecasting your sales with confidence.</h2>

            <p>
              Turn your pipeline insights into better revenue decisions.
            </p>

            <button
              type="button"
              className="fs-btn fs-btn-orange"
              onClick={() => window.location.assign("/demo")}
            >
              Get a demo
            </button>

            <Link to="/sales" className="fs-btn fs-btn-outline">
              ← Back to Sales Hub
            </Link>

          </div>

        </section>

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="fs-footer">

        <div className="fs-container">

          <div className="fs-footer-grid">

            {Object.entries(footerData).map(([title, items]) => (

              <div key={title} className="fs-footer-column">

                <h3>{title}</h3>

                {items.map(([label, path]) => (

                  path ? (

                    <Link key={label} to={path}>
                      {label}
                    </Link>

                  ) : (

                    <button
                      type="button"
                      key={label}
                      onClick={() => showInfo(label)}
                    >
                      {label}
                    </button>

                  )

                ))}

              </div>

            ))}

          </div>

          {/* ================= SOCIAL LINKS ================= */}

          <div className="fs-social">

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
                type="button"
                key={name}
                aria-label={name}
                title={name}
                onClick={() =>
                  showInfo(
                    name,
                    "The official social media profile has not been connected yet."
                  )
                }
              >
                {symbol}
              </button>

            ))}

          </div>

          <div className="fs-footer-bottom">

            <Link to="/" className="fs-footer-logo">
              Alchemize<span>✦</span>
            </Link>

            <p>
              Copyright © {new Date().getFullYear()} Alchemize Technologies.
            </p>

            <div className="fs-legal-links">

              {[
                "Legal Center",
                "Privacy Policy",
                "Security",
                "Website Accessibility"
              ].map((name) => (

                <button
                  type="button"
                  key={name}
                  onClick={() => showInfo(name)}
                >
                  {name}
                </button>

              ))}

              <button
                type="button"
                onClick={() => {
                  closeModal();
                  setCookiesOpen(true);
                }}
              >
                Manage Cookies
              </button>

            </div>

          </div>

        </div>

      </footer>

      {/* ================= COMMON MODAL ================= */}

      {modalOpen && (

        <div
          className="fs-overlay"
          onClick={closeModal}
        >

          <section
            className={`fs-modal ${preview ? "fs-modal-wide" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-label={
              preview
                ? "Forecasting preview"
                : selectedResource?.title ||
                  info?.title ||
                  (demoOpen ? "Request a demo" : "Cookie preferences")
            }
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              className="fs-modal-close"
              aria-label="Close"
              autoFocus
              onClick={closeModal}
            >
              ×
            </button>

            {/* ================= PREVIEW MODAL ================= */}

            {preview ? (

              <>

                <h2>Forecasting Software Preview</h2>

                <EnlargedPreview
                  key={preview.image || preview.kind}
                  preview={preview}
                />

              </>

            ) : selectedResource ? (

              /* ================= RESOURCE MODAL ================= */

              <>

                <ResourceImage resource={selectedResource} />

                <h2>{selectedResource.title}</h2>

                <p>{selectedResource.description}</p>

                <p>{selectedResource.content}</p>

                <small>
                  Educational preview. Full resource page is not connected yet.
                </small>

                <button
                  type="button"
                  className="fs-btn fs-btn-orange fs-modal-action"
                  onClick={closeModal}
                >
                  Back to Resources
                </button>

              </>

            ) : demoOpen ? (

              /* ================= DEMO FORM MODAL ================= */

              <>

                <h2>Get a demo of Forecasting Software</h2>

                <p>
                  Discover how forecasting can help your sales team.
                </p>

                <form
                  className="fs-demo-form"
                  onSubmit={handleDemoSubmit}
                >

                  <label>

                    Full name *

                    <input
                      type="text"
                      placeholder="Your full name"
                      value={demoName}
                      onChange={(e) => setDemoName(e.target.value)}
                      required
                    />

                  </label>

                  <label>

                    Business email *

                    <input
                      type="email"
                      placeholder="name@company.com"
                      value={demoEmail}
                      onChange={(e) => setDemoEmail(e.target.value)}
                      required
                    />

                  </label>

                  <label>

                    Company name *

                    <input
                      type="text"
                      placeholder="Company name"
                      value={demoCompany}
                      onChange={(e) => setDemoCompany(e.target.value)}
                      required
                    />

                  </label>

                  <button
                    type="submit"
                    className="fs-btn fs-btn-orange"
                  >
                    Request a demo
                  </button>

                  {demoMessage && (

                    <p className="fs-form-message" role="status">
                      {demoMessage}
                    </p>

                  )}

                </form>

              </>

            ) : cookiesOpen ? (

              /* ================= COOKIE MODAL ================= */

              <>

                <h2>Cookie preferences</h2>

                <p>
                  Necessary cookies are always enabled.
                  Manage your optional cookie preference below.
                </p>

                <label className="fs-cookie-row">

                  Necessary cookies

                  <input type="checkbox" checked disabled />

                </label>

                <label className="fs-cookie-row">

                  Optional cookies

                  <input
                    type="checkbox"
                    checked={optionalCookies}
                    onChange={(e) =>
                      setOptionalCookies(e.target.checked)
                    }
                  />

                </label>

                <button
                  type="button"
                  className="fs-btn fs-btn-orange fs-modal-action"
                  onClick={saveCookies}
                >
                  Save preferences
                </button>

              </>

            ) : info ? (

              /* ================= INFORMATION MODAL ================= */

              <>

                <h2>{info.title}</h2>

                <p>{info.description}</p>

                <button
                  type="button"
                  className="fs-btn fs-btn-orange"
                  onClick={closeModal}
                >
                  Close
                </button>

              </>

            ) : null}

          </section>

        </div>

      )}

    </div>
  );
}
